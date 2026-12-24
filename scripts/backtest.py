"""Zpětný test (verze 5): pravidla Kedriva přehraná na historických cenách.

Spuštění:  python -m scripts.backtest                (stáhne/doplní data z OKX a spustí test)
           python -m scripts.backtest --no-download  (jen přepočet nad uloženými daty)
           python -m scripts.backtest --grid SL_ATR_MULT=1.0,1.5,2.0   (předem zadaná mřížka, ukáže všechny varianty)
           python -m scripts.backtest --notify       (po doběhnutí krátké shrnutí na Telegram)

Co testuje: jen návrhy „jen z grafu“ – historické zprávy a jejich sentiment se zpětně spolehlivě získat
nedají. Výsledky zpráv ukazuje jen živý papírový účet.

Stejná logika jako naživo – nic není zkopírované: ukazatele (indicators.compute), riziko trhu
(risk.market_risk), skóre a návrhy (signals.evaluate), dávkování (sizing), výběr obchodů
(signals.paper_entries: korelace, celkové riziko, max. počet), limity ztrát a pauza (risk.account_limits),
výstupy, poplatky, skluz, funding a časový stop (trades.advance / apply_funding).

Bez pohledu do budoucnosti: simulace jde hodinu po hodině, signál vidí jen svíčky do své hodiny,
vstup je na otevírací ceně NÁSLEDUJÍCÍ svíčky. Když svíčka zasáhne stop-loss i cíl, počítá se stop-loss.

Ochrana proti přeladění: data se dělí na 8 měsíců vývoj + 4 měsíce ověření; rozhoduje ověření.
Skript sám nehledá „nejlepší“ parametry – mřížka (--grid) jen ukáže všechny předem zadané varianty.
Výsledky se NEMÍCHAJÍ do živé kalibrace dávkování (ta je jen z živých papírových obchodů).
"""
import argparse
import csv
import json
import sys
import time
from contextlib import contextmanager
from pathlib import Path

import requests

ROOT = Path(__file__).resolve().parent.parent
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))

from kedrivo import config as cfg  # noqa: E402
from kedrivo import indicators, results, risk, rules, signals, sizing, trades  # noqa: E402
from kedrivo.util import fmt_dt, num  # noqa: E402

BT_DIR = cfg.DATA_DIR / "backtest"
HOUR = 3600
DEV_MONTHS, VAL_MONTHS = 8, 4
H1_WINDOW = 24 * 30            # hodinová řada pro ukazatele (jako naživo: ~30 dní)
MIN_HISTORY = 60               # hodin historie, než se mince začne obchodovat
RELIABLE_N = 30
DAY = 86400
D1_WINDOW = 200                # denní svíčky pro ukazatele v denní variantě (~200 dní)
DAILY_MAX_HOLD_H = 240         # denní varianta: časový stop 10 dní (hodinová má 24 h)
DAILY_MIN_HOURS = 20           # den se použije, jen když má aspoň 20 hodinových svíček z 24
SENT_NEUTRAL = {"overall": 0.0, "n": 0, "events": [], "pos_share": 0.0, "neg_share": 0.0}


# ============================================================ data

def _okx(path, params, tries=4):
    last = None
    for a in range(tries):
        try:
            r = requests.get(cfg.OKX_BASE + path, params=params, headers={"User-Agent": cfg.HTTP_USER_AGENT},
                             timeout=20)
            if r.status_code == 429:
                time.sleep(2 + 2 * a)
                continue
            r.raise_for_status()
            j = r.json()
            if str(j.get("code")) != "0":
                raise RuntimeError(j.get("msg"))
            time.sleep(0.12)  # OKX: 20 dotazů / 2 s
            return j.get("data", [])
        except (requests.RequestException, ValueError, RuntimeError) as exc:
            last = exc
            time.sleep(1 + a)
    raise RuntimeError(f"OKX {path}: {last}")


def _csv_path(name):
    return BT_DIR / name


def load_candles(sym):
    """[(ts_začátku, open, high, low, close, objem), ...] seřazené podle času."""
    p = _csv_path(f"svicky_{sym}.csv")
    if not p.exists():
        return []
    out = []
    with open(p, encoding="utf-8") as f:
        for row in csv.DictReader(f):
            out.append((int(row["ts"]), float(row["open"]), float(row["high"]), float(row["low"]),
                        float(row["close"]), float(row["vol"])))
    return out


def save_candles(sym, rows):
    BT_DIR.mkdir(parents=True, exist_ok=True)
    with open(_csv_path(f"svicky_{sym}.csv"), "w", encoding="utf-8", newline="") as f:
        w = csv.writer(f)
        w.writerow(["ts", "open", "high", "low", "close", "vol"])
        for r in rows:
            w.writerow([r[0], f"{r[1]:.10g}", f"{r[2]:.10g}", f"{r[3]:.10g}", f"{r[4]:.10g}", f"{r[5]:.10g}"])


def download_candles(sym, months=12, log=print):
    """Hodinové svíčky SYM-USDT z OKX (history-candles, po 100). Doplní jen chybějící novější svíčky."""
    have = {r[0]: r for r in load_candles(sym)}
    now = int(time.time())
    start = now - months * 30.5 * 86400 - 3 * 86400
    newest = max(have) if have else 0
    oldest = min(have) if have else now
    after = None
    pages = 0
    while True:
        params = {"instId": f"{sym}-USDT", "bar": "1H", "limit": 100}
        if after:
            params["after"] = after
        data = _okx("/api/v5/market/history-candles", params)
        pages += 1
        if not data:
            break
        got_old = False
        for row in data:
            ts = int(row[0]) // 1000
            if len(row) > 8 and row[8] == "0":
                continue  # neuzavřená svíčka
            have[ts] = (ts, float(row[1]), float(row[2]), float(row[3]), float(row[4]), float(row[5]))
            if ts <= newest and newest and oldest <= start:
                got_old = True
        first = min(int(r[0]) // 1000 for r in data)
        after = first * 1000
        if got_old or first <= start or pages > 200:
            break
    rows = sorted(v for k, v in have.items() if k >= start)
    save_candles(sym, rows)
    log(f"  {sym}: {len(rows)} hodinových svíček ({pages} stránek)")
    return rows


def download_funding(sym, months=12):
    p = _csv_path(f"funding_{sym}.csv")
    have = {}
    if p.exists():
        with open(p, encoding="utf-8") as f:
            for row in csv.DictReader(f):
                have[int(row["ts"])] = float(row["rate"])
    start = time.time() - months * 30.5 * 86400 - 3 * 86400
    newest = max(have) if have else 0
    after = None
    for _ in range(60):
        params = {"instId": f"{sym}-USDT-SWAP", "limit": 100}
        if after:
            params["after"] = after
        data = _okx("/api/v5/public/funding-rate-history", params)
        if not data:
            break
        for row in data:
            have[int(row["fundingTime"]) // 1000] = float(row.get("realizedRate") or row["fundingRate"])
        first = min(int(r["fundingTime"]) // 1000 for r in data)
        after = first * 1000
        if first <= start or (newest and first <= newest):
            break
    with open(p, "w", encoding="utf-8", newline="") as f:
        w = csv.writer(f)
        w.writerow(["ts", "rate"])
        for ts in sorted(k for k in have if k >= start):
            w.writerow([ts, have[ts]])
    return have


def load_funding(sym):
    p = _csv_path(f"funding_{sym}.csv")
    out = {}
    if p.exists():
        with open(p, encoding="utf-8") as f:
            for row in csv.DictReader(f):
                out[int(row["ts"])] = float(row["rate"])
    return out


def download_fng():
    """Fear & Greed – denní historie (alternative.me), aby riziko trhu v backtestu znalo i tuto složku."""
    r = requests.get("https://api.alternative.me/fng/?limit=500", timeout=20,
                     headers={"User-Agent": cfg.HTTP_USER_AGENT})
    r.raise_for_status()
    data = {int(d["timestamp"]): int(d["value"]) for d in r.json()["data"]}
    (BT_DIR / "fng.json").write_text(json.dumps(data), encoding="utf-8")
    return data


def load_fng():
    p = BT_DIR / "fng.json"
    return {int(k): v for k, v in json.loads(p.read_text(encoding="utf-8")).items()} if p.exists() else {}


def find_gaps(candles):
    """Chybějící hodiny: [(od, do, počet)] – nic se nedoplňuje vymyšlenými hodnotami."""
    gaps = []
    for a, b in zip(candles, candles[1:]):
        if b[0] - a[0] > HOUR:
            gaps.append((a[0] + HOUR, b[0] - HOUR, (b[0] - a[0]) // HOUR - 1))
    return gaps


# ============================================================ parametry (mřížka, pravidla v6)

RULES = [("A1", "TRAILING_ENABLED", "posuvný stop-loss po cíli 1"),
         ("A2", "HTF_FILTER_ENABLED", "filtr vyššího (denního) trendu"),
         ("A3", "BTC_LEADER_ENABLED", "bitcoin jako vůdce"),
         ("A4", "PRICE_CONFIRM_ENABLED", "potvrzení reakce ceny")]

@contextmanager
def patched(params):
    """Dočasně změní parametry v config i v modulech, které je importovaly (mřížka variant)."""
    import importlib
    mods = [cfg] + [importlib.import_module(f"kedrivo.{m}") for m in
                    ("signals", "sizing", "trades", "risk", "indicators", "results", "prices", "rules")]
    saved = []
    for name, val in (params or {}).items():
        for m in mods:
            if hasattr(m, name):
                saved.append((m, name, getattr(m, name)))
                setattr(m, name, val)
    try:
        yield
    finally:
        for m, name, val in reversed(saved):
            setattr(m, name, val)


# ============================================================ simulace

def _fng_at(fng, ts):
    if not fng:
        return None
    day = ts // 86400 * 86400
    v = fng.get(day) or fng.get(day - 86400)
    if v is None:
        return None
    return {"value": v, "label": ""}


def _book(capital):
    return {"start_capital": capital, "open": [], "closed": [], "equity": [], "next_id": 1,
            "streak_reset": 0, "pause_until": 0}


def default_signals(ind_all, close_ts, book, fng, rctx=None, hist=None, corr_factor=None):
    """Návrhy přesně jako naživo – jen bez zpráv (sentiment neutrální → návrhy „jen z grafu“).

    Stejná funkce (kedrivo.daily.chart_signals) obchoduje naživo účet „Papír – denní graf“.
    Verze 6: rctx = data pro pravidla A2/A3 (stejná funkce rules.check jako naživo); hist = svíčky do T pro A4.
    """
    from kedrivo import daily
    state = book.setdefault("_calib_state", {})
    entries, ev, mrisk = daily.chart_signals(ind_all, close_ts, book, _fng_at(fng, close_ts), state, rctx=rctx,
                                             corr_factor=corr_factor)
    if cfg.PRICE_CONFIRM_ENABLED:
        # A4: v backtestu nejsou zprávy, proto se potvrzení zkouší na grafových návrzích (stejná logika jako naživo)
        limits = risk.account_limits(book, close_ts, "papír")
        store = book.setdefault("_a4", {"pending": {}})
        pend = {p["coin"] for p in store["pending"].values() if p["status"] is None}
        rules.a4_update(store, {s: (hist or {}).get(s, []) for s in pend}, close_ts)
        valid = [s for s in ev["valid"] if rules.a4_gate(store, s, close_ts)[0] == "allow"]
        entries = signals.paper_entries(book, valid, limits, ev["market_blocks"], 1.0, close_ts,
                                        corr_factor=corr_factor)
    return entries, ev, mrisk


def simulate(candles, funding=None, fng=None, capital=cfg.START_CAPITAL, start=None, end=None,
             signal_fn=None, record=True, bar=HOUR):
    """Simulace hodinu po hodině.

    candles: {mince: [(ts_začátku, o, h, l, c, objem), ...]}
    funding: {mince: {ts: sazba}}; fng: {den_ts: hodnota}
    signal_fn(ind_all, close_ts, book, fng) → (seznam návrhů k otevření, ev, mrisk); výchozí = jako naživo.
    bar: délka svíčky v sekundách (HOUR = jako naživo, DAY = denní varianta; svíčky z to_daily).
    Vrací dict: book, log signálů, časová osa.
    """
    daily = bar >= DAY
    window = D1_WINDOW if daily else H1_WINDOW
    signal_fn = signal_fn or default_signals
    funding = funding or {}
    idx = {s: {c[0]: i for i, c in enumerate(rows)} for s, rows in candles.items()}
    timeline = sorted({c[0] for rows in candles.values() for c in rows})
    if start:
        timeline = [t for t in timeline if t >= start]
    if end:
        timeline = [t for t in timeline if t < end]
    book = _book(capital)
    pending = []
    log = []

    def rate_fn(sym, ts):
        f = funding.get(sym) or {}
        return f.get(ts)

    for T in timeline:
        close_ts = T + bar
        # 1) vstupy naplánované na otevření této svíčky (signál z konce předchozí hodiny)
        for ps in pending:
            i = idx.get(ps["coin"], {}).get(T)
            if i is None:
                continue  # chybí svíčka → obchod se neotevře (nic se nevymýšlí)
            entry = candles[ps["coin"]][i][1]
            shift = entry - ps["entry"]
            s2 = dict(ps)
            for k in ("entry", "sl", "tp1", "tp2", "tp"):
                if k in s2:
                    s2[k] = ps[k] + shift
            s2["qty"] = sizing.qty_for_risk(ps["risk_usd"], s2["entry"], s2["sl"])
            s2["notional"] = s2["qty"] * s2["entry"]
            t = trades.new_trade(book, s2, T, "backtest")
            t["checked"] = T - 1  # svíčka T už po vstupu běží
            t["signal_ts"] = ps["ts"]
        pending = []
        # 2) otevřené obchody: svíčka T (high/low), funding, časový stop
        still = []
        for t in book["open"]:
            i = idx.get(t["coin"], {}).get(T)
            if i is not None:
                _, o, h, lo, c, _v = candles[t["coin"]][i]
                trades.advance(t, [[T, h, lo, c, close_ts]], now_s=close_ts)
                if t.get("costs"):
                    trades.apply_funding(t, t.get("exit_ts", close_ts), rate_fn)
                    if "exit_ts" in t:
                        trades._net(t)
                    else:
                        sign = 1 if t["direction"] == "long" else -1
                        lp = t.get("last_price", t["entry"])
                        t["unrealized"] = round(t["partial_pnl"] + (lp - t["entry"]) * t["qty_open"] * sign
                                                - trades.costs_total(t), 2)
            (book["closed"] if "exit_ts" in t else still).append(t)
        book["open"] = still
        # 3) ukazatele a signály na konci hodiny T – jen data do T
        ind_all, h1_all, hist = {}, {}, {}
        for sym, rows in candles.items():
            i = idx[sym].get(T)
            if i is None or i < MIN_HISTORY:
                continue
            lo_i = max(0, i - window)
            h1 = [[r[0] + bar, r[4]] for r in rows[lo_i:i]]  # body = zavírací cena na konci svíčky
            hc = [{"t": r[0], "o": r[1], "h": r[2], "l": r[3], "c": r[4]} for r in rows[max(0, i - 40):i + 1]]
            price = rows[i][4]
            # denní varianta: „změna za hodinu“ nemá smysl (riziko trhu by denní pohyb bralo jako hodinový)
            p1h = None if daily else (rows[i - 1][4] if rows[i - 1][0] == T - HOUR else None)
            r = indicators.compute(h1, price, close_ts, hc, p1h, None,
                                   signals_sma(), cfg.RSI_PERIOD, cfg.ATR_PERIOD)
            if r.get("ok") and daily and r.get("atr_h_pct"):
                # ATR je tu denní (stop-loss se počítá z něj); body za volatilitu a riziko trhu jsou ale
                # nastavené na hodinové ATR → převod na hodinový ekvivalent (÷ √24)
                r["atr_h_pct"] = r["atr_h_pct"] / 24 ** 0.5
            if r.get("ok"):
                ind_all[sym] = r
                h1_all[sym] = h1 + [[close_ts, price]]
                hist[sym] = rows[max(0, i - 25):i + 1]
        if ind_all:
            rctx = {"h1": h1_all, "btc": {"price": (ind_all.get("BTC") or {}).get("price"),
                                          "atr": (ind_all.get("BTC") or {}).get("atr_h")}}
            entries, ev, mrisk = signal_fn(ind_all, close_ts, book, fng, rctx=rctx, hist=hist)
            pending = entries
            if record:
                for s in ev.get("valid", []):
                    log.append((close_ts, s["coin"], s["direction"], s["quality"], round(s["entry"], 8)))
        # 4) křivka kapitálu (každou svíčku)
        eq = capital + sum(t["pnl"] for t in book["closed"]) + sum(t.get("unrealized", 0) for t in book["open"])
        book["equity"].append([close_ts, round(eq, 2)])
    book.pop("_calib_state", None)
    book.pop("_a4", None)
    return {"book": book, "log": log, "timeline": timeline}


def to_daily(candles):
    """Hodinové svíčky → denní (UTC 00:00–24:00). Neúplné dny (méně než DAILY_MIN_HOURS hodin) se vynechají."""
    out = {}
    for sym, rows in candles.items():
        days = {}
        for r in rows:
            days.setdefault(r[0] // DAY * DAY, []).append(r)
        lst = []
        for d in sorted(days):
            hs = sorted(days[d])
            if len(hs) < DAILY_MIN_HOURS:
                continue
            lst.append((d, hs[0][1], max(h[2] for h in hs), min(h[3] for h in hs), hs[-1][4], sum(h[5] for h in hs)))
        out[sym] = lst
    return out


def signals_sma():
    return cfg.SMA_PERIOD


# ============================================================ vyhodnocení

def _sub_book(book, t0, t1, start_cap, bar=HOUR):
    closed = [t for t in book["closed"] if t0 <= t["entry_ts"] < t1]
    eq = [e for e in book["equity"] if t0 <= e[0] < t1 + bar]
    return {"start_capital": start_cap, "open": [], "closed": closed, "equity": eq}


def _btc_hold(candles, t0, t1, capital):
    rows = [r for r in candles.get("BTC", []) if t0 <= r[0] < t1]
    if len(rows) < 2:
        return None
    a, b = rows[0][1], rows[-1][4]
    return {"start_price": a, "end_price": b, "pnl": round(capital * (b / a - 1), 2),
            "pct": round((b / a - 1) * 100, 2)}


def _verdict(st):
    n = st["n"]
    if n < RELIABLE_N:
        return f"Málo obchodů na ověřovacích datech ({n}), nelze rozhodnout."
    r_pos, usd_pos = (st["avg_r"] or 0) > 0, (st["pnl_total"] or 0) > 0
    word = "vydělávají" if r_pos and usd_pos else "nevydělávají"
    txt = (f"Pravidla na ověřovacích datech {word} ({n} obchodů, průměr {num(st['avg_r'], 2, True)} R, "
           f"výsledek {num(st['pnl_total'], 2, True)} $).")
    if r_pos != usd_pos:
        # průměrné R počítá každý obchod stejně; limit celkového rizika ale zmenšuje obchody otevřené
        # vedle jiných → rozhodují dolary
        txt += " Průměrné R a dolary nesouhlasí, protože obchody mají různou velikost; rozhoduje výsledek v dolarech."
    return txt


def _slim(st):
    drop = ("equity_curve", "drawdown")
    return {k: v for k, v in st.items() if k not in drop}


def evaluate_run(sim, candles, bar=HOUR):
    book = sim["book"]
    tl = sim["timeline"]
    if not tl:
        return {"error": "žádná data"}
    t_start, t_end = tl[0], tl[-1] + bar
    split = t_end - VAL_MONTHS * 30.5 * 86400
    split = int(split // bar * bar)
    eq_at_split = next((v for ts, v in book["equity"] if ts >= split), book["start_capital"])
    parts = {"vyvoj": (t_start, split, book["start_capital"]), "overeni": (split, t_end, eq_at_split)}
    out = {"period": {"start": t_start, "split": split, "end": t_end}}
    for name, (a, b, cap) in parts.items():
        sb = _sub_book(book, a, b, cap, bar)
        st = results.book_results(sb)
        st["btc_hold"] = _btc_hold(candles, a, b, cap)
        st["pnl_vs_btc"] = None if not st["btc_hold"] else round(st["pnl_total"] - st["btc_hold"]["pnl"], 2)
        out[name] = _slim(st)
    full = results.book_results({"start_capital": book["start_capital"], "open": book["open"],
                                 "closed": book["closed"], "equity": book["equity"]})
    out["celkem"] = _slim(full)
    out["celkem"]["btc_hold"] = _btc_hold(candles, t_start, t_end, book["start_capital"])
    # křivka: každý 4. bod (hodinová řada za rok je zbytečně dlouhá), s označením části
    step = 4 if bar == HOUR else 1
    out["equity"] = [[ts, v, "vyvoj" if ts < split + bar else "overeni"] for ts, v in book["equity"][::step]]
    out["drawdown"] = results.drawdown_series(book["equity"][::step], book["start_capital"])
    btc = [r for r in candles.get("BTC", []) if t_start <= r[0] < t_end][::step]
    if btc:
        out["btc_curve"] = [[r[0] + bar, round(book["start_capital"] * r[4] / btc[0][4], 2)] for r in btc]
    out["verdict"] = _verdict(out["overeni"])
    # úspěšnost podle pásma skóre (pro stránku Dávkování – jen pro porovnání, do kalibrace se nemíchá)
    groups = {}
    for t in book["closed"]:
        k = sizing.group_key(t.get("quality"), t.get("signal_type", "graf"))
        if k:
            groups.setdefault(k, []).append(t)
    out["buckets"] = {k: {"n": len(v), "winrate": round(sum(1 for t in v if t["pnl"] > 0) / len(v) * 100, 1),
                          "avg_r": round(sum(t["r"] for t in v) / len(v), 2)} for k, v in groups.items()}
    return out


# ============================================================ hlavní běh

def load_all():
    candles = {s: load_candles(s) for s in cfg.COINS}
    candles = {s: c for s, c in candles.items() if c}
    funding = {s: load_funding(s) for s in candles}
    return candles, funding, load_fng()


def run(download=True, grid=None, notify_tg=False, months=12, log=print):
    BT_DIR.mkdir(parents=True, exist_ok=True)
    t0 = time.time()
    warnings = []
    if download:
        log("Stahuji data z OKX …")
        for sym in cfg.COINS:
            try:
                download_candles(sym, months, log)
            except Exception as exc:
                warnings.append(f"{sym} svíčky: {exc}")
            try:
                download_funding(sym, months)
            except Exception as exc:
                warnings.append(f"{sym} funding: {exc}")
        try:
            download_fng()
        except Exception as exc:
            warnings.append(f"Fear & Greed: {exc}")
    candles, funding, fng = load_all()
    if not candles:
        raise SystemExit("Žádná data – spusť bez --no-download.")
    gaps = {s: find_gaps(c) for s, c in candles.items()}
    # OKX dává historii fundingu jen ~3 měsíce zpět – starší obchody funding nemají (nic se nevymýšlí);
    # uložená data se každý týden doplňují, takže pokrytí roste.
    f_start = [min(f) for f in funding.values() if f]
    c_start = min(c[0][0] for c in candles.values())
    if not f_start:
        warnings.append("Historie fundingu chybí – výsledky jsou bez fundingu.")
    elif min(f_start) > c_start + 86400:
        warnings.append(f"Funding z OKX je jen od {fmt_dt(min(f_start))} (OKX dává ~3 měsíce zpět); "
                        "obchody před tímto datem jsou bez fundingu.")
    log(f"Simulace ({len(candles)} mincí) …")
    sim = simulate(candles, funding, fng)
    res = evaluate_run(sim, candles)
    res.update({
        "generated": int(time.time()), "generated_text": fmt_dt(int(time.time())),
        "config_version": cfg.CONFIG_VERSION, "coins": sorted(candles), "months": months,
        "split": {"vyvoj_mesicu": DEV_MONTHS, "overeni_mesicu": VAL_MONTHS},
        "gaps": {s: {"pocet": sum(g[2] for g in gl), "useky": [[a, b, n] for a, b, n in gl[:20]]}
                 for s, gl in gaps.items()},
        "warnings": warnings, "variants": [], "rule_variants": [],
        "base": _brief(res["overeni"]),
        "rules": {"sl_atr": cfg.SL_ATR_MULT, "tp1_r": cfg.TP1_R, "tp2_r": cfg.TP2_R, "risk": cfg.RISK_PER_TRADE,
                  "fee": cfg.FEE_RATE, "slippage": cfg.SLIPPAGE_RATE, "max_hold_h": cfg.MAX_HOLD_H,
                  "min_quality_chart": cfg.MIN_QUALITY_CHART_ONLY},
        "note": "Testují se jen návrhy „jen z grafu“ – historické zprávy se zpětně spolehlivě získat nedají.",
    })
    # předem zadaná mřížka – ukáže všechny varianty vedle sebe (žádné hledání vítěze)
    for name, values in (grid or {}).items():
        for v in values:
            with patched({name: v}):
                s2 = simulate(candles, funding, fng, record=False)
                r2 = evaluate_run(s2, candles)
            res["variants"].append({"param": name, "value": v, "current": v == getattr(cfg, name),
                                    "overeni": _brief(r2["overeni"]), "vyvoj": _brief(r2["vyvoj"])})
    # verze 6 / A: každé pravidlo zapnuté vs. současné nastavení (ověřovací data rozhodují)
    base_v = res["overeni"]
    for code, flag, name in RULES:
        with patched({flag: True}):
            s2 = simulate(candles, funding, fng, record=False)
            r2 = evaluate_run(s2, candles)
        v2 = r2["overeni"]
        r_new = -9.0 if v2["avg_r"] is None else v2["avg_r"]      # pozor: 0,0 R je platná hodnota
        r_base = -9.0 if base_v["avg_r"] is None else base_v["avg_r"]
        ok_r = r_new > r_base
        ok_dd = v2["max_dd_pct"] <= base_v["max_dd_pct"] * (1 + cfg.RULE_MAX_DD_WORSE) + 1e-9
        res["rule_variants"].append({
            "code": code, "flag": flag, "name": name, "enabled_now": bool(getattr(cfg, flag)),
            "overeni": _brief(v2), "vyvoj": _brief(r2["vyvoj"]),
            "better_r": ok_r, "dd_ok": ok_dd, "allowed": ok_r and ok_dd and v2["n"] >= RELIABLE_N,
        })
        log(f"  {code} {name}: ověření {v2['n']} obch., průměr {v2['avg_r']} R, max. propad {v2['max_dd_pct']} %"
            f" → {'smí se zapnout' if res['rule_variants'][-1]['allowed'] else 'nezapínat'}")
    # denní varianta (manuál: méně obchodů, nižší náklady) – stejná pravidla na denních svíčkách
    res["denni"] = run_daily(candles, funding, fng, log)
    trades.write_journal("backtest", sim["book"], path=BT_DIR / "obchody.csv")
    (BT_DIR / "vysledky.json").write_text(json.dumps(res, ensure_ascii=False, indent=0, separators=(",", ":")),
                                          encoding="utf-8")
    log(f"Hotovo za {time.time() - t0:.0f} s. {res['verdict']}")
    if notify_tg:
        _notify(res)
    return res


def run_daily(candles, funding, fng, log=print):
    """Stejná pravidla a funkce jako hodinová verze, jen na denních svíčkách; časový stop 10 dní.

    Jen pro porovnání na stránce Zpětný test – živý běh se nemění.
    """
    dc = to_daily(candles)
    if not any(len(r) > MIN_HISTORY for r in dc.values()):
        return {"error": "málo denních svíček"}
    # v6.1: denní účet má vlastní faktor korelace (stejně jako naživo)
    fn = lambda *a, **kw: default_signals(*a, corr_factor=cfg.DAILY_CORRELATED_SIZE_FACTOR, **kw)  # noqa: E731
    with patched({"MAX_HOLD_H": DAILY_MAX_HOLD_H}):
        sim = simulate(dc, funding, fng, bar=DAY, signal_fn=fn)
        r = evaluate_run(sim, dc, bar=DAY)
    days = max(1, (r["period"]["end"] - r["period"]["start"]) / DAY)
    out = {k: r[k] for k in ("period", "equity", "drawdown", "btc_curve", "verdict") if k in r}
    out.update({"overeni": _brief(r["overeni"]) | {"costs": r["overeni"].get("costs"),
                                                    "avg_hold_h": r["overeni"].get("avg_hold_h"),
                                                    "exits": r["overeni"].get("exits")},
                "vyvoj": _brief(r["vyvoj"]) | {"costs": r["vyvoj"].get("costs")},
                "celkem": _brief(r["celkem"]) | {"costs": r["celkem"].get("costs")},
                "btc_hold": r["overeni"].get("btc_hold"),
                "trades_per_year": round(r["celkem"]["n"] / days * 365),
                "min_history_days": MIN_HISTORY, "max_hold_days": DAILY_MAX_HOLD_H // 24,
                "sma_days": cfg.SMA_PERIOD, "corr_factor": cfg.DAILY_CORRELATED_SIZE_FACTOR})
    v = r["overeni"]
    log(f"  Denní graf: ověření {v['n']} obch., průměr {v['avg_r']} R, max. propad {v['max_dd_pct']} %, "
        f"~{out['trades_per_year']} obchodů/rok")
    return out


def _brief(st):
    return {k: st.get(k) for k in ("n", "winrate", "avg_r", "profit_factor", "max_dd_pct", "pnl_total", "pnl_pct")}


def _notify(res):
    from kedrivo import notify
    from kedrivo.__main__ import dashboard_url
    v, d = res["overeni"], res["vyvoj"]
    url = dashboard_url()

    def line(name, st):
        wr = "–" if st["winrate"] is None else f"{num(st['winrate'], 0)} %"
        ar = "–" if st["avg_r"] is None else f"{num(st['avg_r'], 2, True)} R"
        return f"{name}: {st['n']} obchodů · úspěšnost {wr} · průměr {ar} · max. propad {num(st['max_dd_pct'], 1)} %"
    lines = ["<b>🧪 Týdenní zpětný test</b>", notify.e(res["verdict"]), "",
             notify.e(line("Ověření (4 měsíce)", v)), notify.e(line("Vývoj (8 měsíců)", d))]
    if url:
        lines.append(f'<a href="{notify.e(url)}backtest.html">Otevřít stránku Zpětný test</a>')
    notify.send("\n".join(lines))


def _parse_grid(items):
    grid = {}
    for it in items or []:
        name, _, vals = it.partition("=")
        out = []
        for v in vals.split(","):
            v = v.strip()
            if v.lower() in ("true", "false"):
                out.append(v.lower() == "true")
            else:
                out.append(float(v) if "." in v else int(v))
        grid[name.strip()] = out
    return grid


def main(argv=None):
    ap = argparse.ArgumentParser(description="Kedrivo – zpětný test (verze 5)")
    ap.add_argument("--no-download", action="store_true", help="nestahovat, jen přepočítat")
    ap.add_argument("--grid", action="append", help="mřížka parametru, např. SL_ATR_MULT=1.0,1.5,2.0")
    ap.add_argument("--notify", action="store_true", help="poslat shrnutí na Telegram")
    ap.add_argument("--months", type=int, default=12)
    a = ap.parse_args(argv)
    run(download=not a.no_download, grid=_parse_grid(a.grid), notify_tg=a.notify, months=a.months)


if __name__ == "__main__":
    main()
