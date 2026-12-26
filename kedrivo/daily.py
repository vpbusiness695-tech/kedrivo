"""Papír – denní graf (od 7. 12. 2026): stejná pravidla jako zpětný test „denní graf“, ale naživo.

Jednou denně, při prvním běhu po půlnoci UTC, se stáhnou uzavřené denní svíčky z OKX, spočítají se z nich
ukazatele (průměr 50 dní, RSI, ATR) a návrhy „jen z grafu“ stejnou funkcí jako ve zpětném testu
(chart_signals). Nové obchody se otevřou hned za aktuální cenu (= otevření nového dne). Stop-loss a cíle
pak hlídá běžná kontrola obchodů každých 10 minut; časový stop je 10 dní. Tobě se nic nenavrhuje.
"""
import requests

from . import config as cfg
from . import indicators, risk, signals, sizing, storage, trades
from .config import HTTP_USER_AGENT

BOOK = "papir_denni"
STATE_FILE = "denni_stav.json"
DAY = 86400
MAX_HOLD_H = 240               # časový stop 10 dní (hodinové účty 24 h)
WINDOW = 200                   # denních svíček pro ukazatele (stejně jako zpětný test)
MIN_HISTORY = 60               # dnů historie, než se mince začne obchodovat (stejně jako zpětný test)
OKX_BASE = "https://www.okx.com"


def okx_daily(sym, limit=WINDOW + 5):
    """Uzavřené denní svíčky SYM-USDT (UTC dny): [(ts_začátku, o, h, l, c, objem), ...]."""
    r = requests.get(OKX_BASE + "/api/v5/market/candles",
                     params={"instId": f"{sym}-USDT", "bar": "1Dutc", "limit": limit},
                     headers={"User-Agent": HTTP_USER_AGENT}, timeout=15)
    r.raise_for_status()
    j = r.json()
    if j.get("code") not in ("0", 0):
        raise RuntimeError(f"OKX {sym}: {j.get('msg')}")
    return sorted((int(x[0]) // 1000, float(x[1]), float(x[2]), float(x[3]), float(x[4]), float(x[5]))
                  for x in j.get("data", []) if len(x) < 9 or x[8] == "1")


def indicators_daily(rows, close_ts):
    """Ukazatele z denních svíček uzavřených do close_ts – stejný výpočet jako zpětný test (bar = den)."""
    rows = [r for r in rows if r[0] + DAY <= close_ts]
    if len(rows) < MIN_HISTORY + 1:
        return None
    i = len(rows) - 1
    h1 = [[r[0] + DAY, r[4]] for r in rows[max(0, i - WINDOW):i]]
    hc = [{"t": r[0], "o": r[1], "h": r[2], "l": r[3], "c": r[4]} for r in rows[max(0, i - 40):i + 1]]
    r = indicators.compute(h1, rows[i][4], close_ts, hc, None, None, cfg.SMA_PERIOD, cfg.RSI_PERIOD, cfg.ATR_PERIOD)
    if not r.get("ok"):
        return None
    if r.get("atr_h_pct"):
        # ATR je denní (stop-loss se počítá z něj); body za volatilitu a riziko trhu jsou nastavené na hodinové
        # ATR → převod na hodinový ekvivalent (÷ √24), stejně jako ve zpětném testu
        r["atr_h_pct"] = r["atr_h_pct"] / 24 ** 0.5
    return r


def chart_signals(ind_all, close_ts, book, fng, state, rctx=None, corr_factor=None, paused=None):
    """Návrhy „jen z grafu“ (bez zpráv) – společné pro zpětný test a živý denní účet.

    fng = {"value": .., "label": ..} nebo None; state = slovník kalibrace dávkování této knihy.
    Vrací (návrhy k otevření, ev, mrisk).
    """
    sent = {"overall": 0.0, "n": 0, "articles": [], "events": [], "pos_share": 0.0, "neg_share": 0.0,
            "coins": {s: {"score": 0.0, "n": 0, "top": None} for s in cfg.COINS}}
    mrisk = risk.market_risk(ind_all, sent, close_ts, [], {"fng": fng})
    limits = risk.account_limits(book, close_ts, "papír")
    table, _ = sizing.calibrate(book, state)
    guard = sizing.guard_active(book, limits)
    ev = signals.evaluate(ind_all, sent, mrisk, close_ts, limits["capital"], book,
                          limit_blocks=limits["blocks"], table=table, guard=guard, rctx=rctx, paused=paused)
    entries = signals.paper_entries(book, ev["valid"], limits, ev["market_blocks"], 1.0, close_ts,
                                    corr_factor=corr_factor)
    return entries, ev, mrisk


def run(book, ind_live, fng_now, now_s, warnings, fetch=okx_daily):
    """Jednou za UTC den: návrhy z denních svíček a otevření obchodů za aktuální cenu. Vrací nové obchody."""
    st = storage.load(STATE_FILE, {"last_day": 0, "calib": {}, "log": []})
    day = now_s // DAY * DAY
    if st["last_day"] >= day:
        return []
    rows, ind_all = {}, {}
    for sym in cfg.COINS:
        try:
            rows[sym] = fetch(sym)
        except Exception as exc:
            warnings.append(f"Denní svíčky {sym}: {exc}")
            continue
        r = indicators_daily(rows[sym], day)
        if r:
            ind_all[sym] = r
    if len(ind_all) < len(cfg.COINS) // 2:
        warnings.append("Papír – denní graf: málo denních svíček, zkusím to příští běh.")
        return []
    entries, ev, mrisk = chart_signals(ind_all, day, book, fng_now, st["calib"],
                                       corr_factor=cfg.DAILY_CORRELATED_SIZE_FACTOR,
                                       paused=cfg.paused_coins(now_s))
    opened = []
    for ps in entries:
        cur = (ind_live.get(ps["coin"]) or {}).get("price")
        if not cur:
            continue
        # vstup za aktuální cenu (otevření nového dne) – úrovně se posunou stejně jako ve zpětném testu
        shift = cur - ps["entry"]
        s2 = dict(ps)
        for k in ("entry", "sl", "tp1", "tp2", "tp"):
            if k in s2:
                s2[k] = ps[k] + shift
        s2["qty"] = sizing.qty_for_risk(ps["risk_usd"], s2["entry"], s2["sl"])
        s2["notional"] = s2["qty"] * s2["entry"]
        t = trades.new_trade(book, s2, now_s, BOOK)
        t["max_hold_h"] = MAX_HOLD_H
        t["timeframe"] = "1D"
        opened.append(t)
    st["last_day"] = day
    st["log"] = (st["log"] + [{"day": day, "valid": len(ev["valid"]), "opened": len(opened),
                               "risk": mrisk.get("label")}])[-60:]
    storage.save(STATE_FILE, st)
    return opened
