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
