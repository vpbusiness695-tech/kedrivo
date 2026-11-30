"""Technické ukazatele: klouzavý průměr, RSI, ATR a svíčky z cenových bodů."""


def sma(values, n):
    if len(values) < n:
        return None
    return sum(values[-n:]) / n


def rsi(values, n=14):
    """RSI podle Wildera."""
    if len(values) < n + 1:
        return None
    gains, losses = 0.0, 0.0
    for i in range(1, n + 1):
        d = values[i] - values[i - 1]
        gains += max(d, 0)
        losses += max(-d, 0)
    avg_g, avg_l = gains / n, losses / n
    for i in range(n + 1, len(values)):
        d = values[i] - values[i - 1]
        avg_g = (avg_g * (n - 1) + max(d, 0)) / n
        avg_l = (avg_l * (n - 1) + max(-d, 0)) / n
    if avg_l == 0:
        return 100.0
    rs = avg_g / avg_l
    return 100 - 100 / (1 + rs)


def atr(candles, n=14):
    """ATR (Wilder) ze svíček [{o,h,l,c}]."""
    if len(candles) < n + 1:
        return None
    trs = []
    for i in range(1, len(candles)):
        c, pc = candles[i], candles[i - 1]["c"]
        trs.append(max(c["h"] - c["l"], abs(c["h"] - pc), abs(c["l"] - pc)))
    val = sum(trs[:n]) / n
    for tr in trs[n:]:
        val = (val * (n - 1) + tr) / n
    return val


def candles_from_points(points, bucket_s):
    """Seskupí body [[ts_s, cena], ...] do svíček o délce bucket_s sekund.

    CoinGecko zdarma nedává hodinové OHLC, proto se maximum/minimum svíčky
    počítá z jemnějších bodů (5 minut pro hodiny, 1 hodina pro dny).
    """
    out = []
    cur = None
    for t, p in points:
        b = int(t // bucket_s * bucket_s)
        if cur is None or cur["t"] != b:
            if cur:
                out.append(cur)
            cur = {"t": b, "o": p, "h": p, "l": p, "c": p}
        else:
            cur["h"] = max(cur["h"], p)
            cur["l"] = min(cur["l"], p)
            cur["c"] = p
    if cur:
        out.append(cur)
    # otevírací cena = zavírací cena předchozí svíčky (spojité svíčky)
    for i in range(1, len(out)):
        prev_c = out[i - 1]["c"]
        out[i]["o"] = prev_c
        out[i]["h"] = max(out[i]["h"], prev_c)
        out[i]["l"] = min(out[i]["l"], prev_c)
    return out


def price_at(points, t):
    """Poslední cena v čase <= t (nebo první dostupná)."""
    best = None
    for pt, p in points:
        if pt <= t:
            best = p
        else:
            break
    return best if best is not None else (points[0][1] if points else None)


def compute(h1, price, now_s, h_candles=None, p1h=None, change24h=None,
            sma_period=50, rsi_period=14, atr_period=14):
    """Ukazatele jedné mince z hodinové řady – čistý výpočet bez sítě a souborů (verze 5).

    Volá ho živý program (prices.analyze) i zpětný test (scripts/backtest.py), aby počítaly stejně.
    h1: [[ts, zavírací cena], ...] hodinové body; price: aktuální cena; h_candles: hodinové svíčky
    [{t,o,h,l,c}] (pro ATR; když chybí, ATR se počítá z hodinových bodů); p1h: cena před hodinou.
    """
    if price is None or len(h1) < 20:
        return {"ok": False, "price": price}
    closes = [p for t, p in h1 if t < now_s - 1800] + [price]
    d_candles = candles_from_points(h1, 86400)
    atr_h = atr(h_candles, atr_period) if h_candles else None
    if atr_h is None:  # záloha: ATR z hodinových bodů
        atr_h = atr(candles_from_points(h1[-60:], 3600), atr_period)
    atr_d = atr(d_candles, atr_period)
    moves = [abs(closes[i] / closes[i - 1] - 1) for i in range(1, len(closes))]
    base = sum(moves) / len(moves) if moves else None
    recent = sum(moves[-atr_period:]) / min(len(moves), atr_period) if moves else None
    return {
        "ok": True,
        "price": price,
        "change1h": (price / p1h - 1) * 100 if p1h else None,
        "change24h": change24h,
        "sma50": sma(closes, sma_period),
        "rsi": rsi(closes[-200:], rsi_period),
        "atr_h": atr_h,
        "atr_h_pct": atr_h / price * 100 if atr_h else None,
        "atr_d": atr_d,
        "atr_d_pct": atr_d / price * 100 if atr_d else None,
        "move_h_pct": recent * 100 if recent else None,
        "move_h_base_pct": base * 100 if base else None,
    }
