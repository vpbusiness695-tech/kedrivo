"""Verze 6 / A: pravidla obchodování – každé má přepínač v config.py a je VYPNUTÉ.

Dokud je pravidlo vypnuté, počítá se „ve stínu“: u návrhu se uloží, jak by rozhodlo (`shadow_rules`),
a výsledky ukážou, jak dopadly obchody, které by pravidlo zablokovalo nebo změnilo.
Zapnout se smí jen když ho podpoří zpětný test (lepší průměrné R na ověření a max. propad horší nejvýš o 20 %),
vždy jen jedno najednou a s novou CONFIG_VERSION.

A1 posuvný stop-loss po cíli 1 – logika je v trades.advance (t["trailing"]); stín = kopie obchodu v knize
   „stin_posuvny“.
A2 filtr vyššího trendu – long jen nad denním průměrem HTF_SMA_DAYS, short jen pod ním.
A3 bitcoin jako vůdce – altcoin neshortovat po prudkém růstu BTC za BTC_LEADER_HOURS h, nelongovat po pádu.
A4 potvrzení reakce ceny – návrh ze zprávy čeká až PRICE_CONFIRM_WAIT_H h na průraz svíčky s vyšším objemem.

Pozn.: denní svíčky se počítají z hodinových (živě CoinGecko, ve zpětném testu OKX) stejnou funkcí.
"""
from . import config as cfg
from .indicators import candles_from_points


# ------------------------------------------------------------------ A2

def daily_closes(h1, now_s):
    """Zavírací ceny UZAVŘENÝCH dnů z hodinové řady."""
    day0 = int(now_s // 86400 * 86400)
    return [c["c"] for c in candles_from_points([p for p in h1 if p[0] < day0], 86400)]


def htf_check(direction, h1, now_s):
    closes = daily_closes(h1, now_s)
    n = cfg.HTF_SMA_DAYS
    if len(closes) < n:
        return None, f"málo denních dat ({len(closes)}/{n})"
    sma = sum(closes[-n:]) / n
    last = closes[-1]
    ok = last > sma if direction == "long" else last < sma
    where = "nad" if last > sma else "pod"
    return ok, f"denní závěr {where} {n}denním průměrem"


# ------------------------------------------------------------------ A3

def btc_leader_check(coin, direction, btc_h1, btc_price, btc_atr, now_s):
    if coin == "BTC":
        return True, "na BTC se nevztahuje"
    if not btc_h1 or not btc_atr or btc_price is None:
        return None, "chybí data BTC"
    t_ref = now_s - cfg.BTC_LEADER_HOURS * 3600
    ref = None
    for t, p in btc_h1:
        if t <= t_ref:
            ref = p
        else:
            break
    if ref is None:
        return None, "chybí data BTC"
    move = btc_price - ref
    lim = cfg.BTC_LEADER_MOVE_ATR * btc_atr
    if direction == "short" and move > lim:
        return False, f"BTC za {cfg.BTC_LEADER_HOURS} h +{move / btc_atr:.1f} ATR – neshortovat altcoin"
    if direction == "long" and move < -lim:
        return False, f"BTC za {cfg.BTC_LEADER_HOURS} h {move / btc_atr:.1f} ATR – nelongovat altcoin"
    return True, f"BTC za {cfg.BTC_LEADER_HOURS} h {move / btc_atr:+.1f} ATR"


# ------------------------------------------------------------------ společné

def check(s, rctx, now_s):
    """Jak by pravidla A2 a A3 rozhodla o návrhu. Vrací {"A2": {"ok", "why"}, "A3": {...}}.

    rctx: {"h1": {mince: [[ts, cena], ...]}, "btc": {"price", "atr"}}
    """
    out = {}
    h1 = (rctx.get("h1") or {}).get(s["coin"]) or []
    ok, why = htf_check(s["direction"], h1, now_s)
    out["A2"] = {"ok": ok, "why": why}
    btc = rctx.get("btc") or {}
    ok, why = btc_leader_check(s["coin"], s["direction"], (rctx.get("h1") or {}).get("BTC"),
                               btc.get("price"), btc.get("atr"), now_s)
    out["A3"] = {"ok": ok, "why": why}
    return out


ENABLED = {"A2": "HTF_FILTER_ENABLED", "A3": "BTC_LEADER_ENABLED"}


def blocking(shadow):
    """Důvody zablokování podle ZAPNUTÝCH pravidel (vypnutá jen ve stínu)."""
    out = []
    for k, flag in ENABLED.items():
        r = shadow.get(k) or {}
        if getattr(cfg, flag) and r.get("ok") is False:
            out.append(f"{k}: {r['why']}")
    return out


# ------------------------------------------------------------------ A4

def confirm_check(direction, candles, since_ts, until_ts):
    """Potvrzení reakce ceny: uzavřená hodinová svíčka po signálu prorazí maximum (long) / minimum (short)
    předchozí svíčky a má objem aspoň PRICE_CONFIRM_VOL_MULT × průměr 20 předchozích svíček.

    candles: [(ts_začátku, o, h, l, c, objem), ...] seřazené. Vrací (True/False/None, čas potvrzení, cena).
    None = ještě se čeká.
    """
    for i in range(1, len(candles)):
        ts, o, h, lo, c, v = candles[i]
        if ts + 3600 <= since_ts:
            continue  # svíčka uzavřená ještě před signálem se nepočítá
        end = ts + 3600
        if end > until_ts:
            break
        prev = candles[i - 1]
        window = [x[5] for x in candles[max(0, i - 20):i]]
        avg_v = sum(window) / len(window) if window else 0
        broke = h > prev[2] if direction == "long" else lo < prev[3]
        if broke and avg_v > 0 and v >= cfg.PRICE_CONFIRM_VOL_MULT * avg_v:
            return True, end, c
    last_end = candles[-1][0] + 3600 if candles else since_ts
    if last_end >= until_ts:
        return False, None, None
    return None, None, None


# ------------------------------------------------------------------ A4 – čekající potvrzení (živě i backtest)

def a4_key(s):
    return f"{s['coin']}-{s['direction']}"


def a4_gate(store, s, now_s):
    """Rozhodne o návrhu podle A4. Vrací ("allow" | "wait" | "reject", důvod).

    store["pending"][mince-směr] = {since, until, status (None/True/False), confirm_ts, confirm_price, trades}.
    Nový signál založí čekání na PRICE_CONFIRM_WAIT_H hodin. Při vypnutém pravidle se volá jen kvůli stínu.
    """
    pend = store.setdefault("pending", {})
    k = a4_key(s)
    p = pend.get(k)
    if p is None or (p["status"] is not None and now_s > p["until"] + 3600):
        p = {"coin": s["coin"], "direction": s["direction"], "since": now_s,
             "until": now_s + cfg.PRICE_CONFIRM_WAIT_H * 3600, "status": None, "trades": []}
        pend[k] = p
    if p["status"] is True:
        return "allow", "trh reakci potvrdil (průraz svíčky s vyšším objemem)"
    if p["status"] is False:
        return "reject", "trh na zprávu nereagoval"
    return "wait", f"čeká na potvrzení reakce trhu (do {cfg.PRICE_CONFIRM_WAIT_H} h)"


def a4_update(store, candles_by_coin, now_s):
    """Vyhodnotí čekající potvrzení. Vrací seznam nově rozhodnutých záznamů."""
    done = []
    for k, p in list(store.get("pending", {}).items()):
        if p["status"] is None:
            c = candles_by_coin.get(p["coin"])
            if c:
                res, ts_c, px = confirm_check(p["direction"], c, p["since"], p["until"])
                if res is not None:
                    p["status"], p["confirm_ts"], p["confirm_price"] = res, ts_c, px
                    done.append(p)
            elif now_s > p["until"] + 3600:
                p["status"] = False
                p["no_data"] = True
                done.append(p)
        if now_s - p["since"] > 3 * 86400:
            del store["pending"][k]
    return done
