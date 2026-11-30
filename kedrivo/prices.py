"""Ceny kryptoměn z CoinGecko API (zdarma). Binance se nepoužívá."""
import os
import time

import requests

from . import storage
from .config import (COINGECKO_BASE, COINS, DAILY_COINS_PER_RUN, DAILY_REFRESH_H, HIST_COINS_PER_RUN,
                     HISTORY_REFRESH_MIN, HTTP_USER_AGENT, OKX_BASE, OKX_CANDLES, SMA_PERIOD, RSI_PERIOD, ATR_PERIOD)
from . import indicators as ind

FILE = "ceny.json"
HOUR_KEEP_S = 35 * 24 * 3600
LIVE_KEEP_S = 3 * 24 * 3600


def _headers():
    h = {"User-Agent": HTTP_USER_AGENT, "Accept": "application/json"}
    key = os.environ.get("COINGECKO_API_KEY")  # volitelný bezplatný „demo“ klíč
    if key:
        h["x-cg-demo-api-key"] = key
    return h


class RateLimited(RuntimeError):
    """CoinGecko vrátil 429 i po opakování – použijí se uložená data (varování, ne chyba)."""


def _get(path, params, tries=4, pause=1.5):
    last = None
    limited = False
    for attempt in range(tries):
        try:
            r = requests.get(COINGECKO_BASE + path, params=params, headers=_headers(), timeout=25)
            if r.status_code == 429:
                limited = True
                wait = 15 * (attempt + 1)
                print(f"[ceny] CoinGecko omezil počet dotazů, čekám {wait} s")
                last = "429 Too Many Requests"
                if attempt < tries - 1:
                    time.sleep(wait)
                continue
            r.raise_for_status()
            time.sleep(pause)  # šetrně k bezplatnému limitu (sdílené IP GitHubu)
            return r.json()
        except (requests.RequestException, ValueError) as exc:
            last = exc
            time.sleep(3 * (attempt + 1))
    if limited:
        raise RateLimited(f"CoinGecko {path}: {last}")
    raise RuntimeError(f"CoinGecko {path}: {last}")


def _pts(raw):
    """[[ms, cena], ...] -> [[s, cena], ...]"""
    return [[int(t // 1000), float(f"{p:.6g}")] for t, p in raw if p is not None]


def _merge(old, new, keep_from):
    d = {t: p for t, p in old if t >= keep_from}
    d.update({t: p for t, p in new})
    return [[t, d[t]] for t in sorted(d)]


def _hist_order(cache, now_s, field, max_age_s, limit):
    """Mince, kterým se má tento běh obnovit historie: nejstarší první, nejvýš `limit`."""
    due = []
    for sym in COINS:
        c = cache.get(sym, {})
        age = now_s - c.get(field, 0)
        empty = not c.get("h1") if field == "hist_updated" else not c.get("d1")
        if empty or age >= max_age_s:
            due.append((0 if empty else 1, c.get(field, 0), sym))
    due.sort()
    return [sym for _, _, sym in due[:limit]]


def fetch(now_s, errors, warnings=None):
    """Ceny všech mincí.

    Každý běh (10 min): jeden hromadný dotaz /simple/price → aktuální ceny („ticky“).
    Historie (5min a hodinové řady) se obnovuje postupně: nejvýš HIST_COINS_PER_RUN mincí za běh,
    každá mince zhruba jednou za hodinu. Denní řada dvakrát denně, nejvýš DAILY_COINS_PER_RUN za běh.
    Při omezení CoinGecko (429) se použijí uložená data a zapíše se varování.
    """
    warnings = warnings if warnings is not None else errors
    cache = storage.load(FILE, {})
    meta = cache.get("_meta", {"hist_updated": 0})
    ids = ",".join(COINS.values())
    current = {}
    try:
        simple = _get("/simple/price", {
            "ids": ids, "vs_currencies": "usd", "include_24hr_change": "true",
            "include_24hr_vol": "true", "include_market_cap": "true",
            "include_last_updated_at": "true"})
        for sym, cid in COINS.items():
            if cid in simple and simple[cid].get("usd") is not None:
                s = simple[cid]
                current[sym] = {
                    "price": s.get("usd"), "change24h": s.get("usd_24h_change"),
                    "vol24h": s.get("usd_24h_vol"), "mcap": s.get("usd_market_cap"),
                    "updated": s.get("last_updated_at"),
                }
    except RuntimeError as exc:
        errors.append(f"Aktuální ceny: {exc}")

    # starší cache (verze 2) měla jeden společný čas obnovy
    for sym in COINS:
        if sym in cache and "hist_updated" not in cache[sym]:
            cache[sym]["hist_updated"] = meta.get("hist_updated", 0)
    hist_due = _hist_order(cache, now_s, "hist_updated", HISTORY_REFRESH_MIN * 60, HIST_COINS_PER_RUN)
    d1_due = _hist_order(cache, now_s, "d1_updated", DAILY_REFRESH_H * 3600, DAILY_COINS_PER_RUN)
    out = {}
    refreshed = False
    limited = False
    for sym, cid in COINS.items():
        c = cache.get(sym, {})
        rec = {"m5": c.get("m5", []), "h1": c.get("h1", []), "d1": c.get("d1", []),
               "d1_updated": c.get("d1_updated", 0), "hist_updated": c.get("hist_updated", 0),
               "live": c.get("live", []), "stale": False}
        if sym in hist_due and not limited:
            ok = True
            try:
                rec["m5"] = _pts(_get(f"/coins/{cid}/market_chart", {"vs_currency": "usd", "days": 1}, tries=2, pause=4)["prices"])
                h1 = _pts(_get(f"/coins/{cid}/market_chart", {"vs_currency": "usd", "days": 30}, tries=2, pause=4)["prices"])
                rec["h1"] = _merge(rec["h1"], h1, now_s - HOUR_KEEP_S)
            except RateLimited as exc:
                warnings.append(f"{sym} historie: {exc} – použita uložená data")
                limited = ok = False
            except RuntimeError as exc:
                errors.append(f"{sym} historie: {exc}")
                ok = False
            if ok:
                rec["hist_updated"] = now_s
                refreshed = True
        if now_s - rec["hist_updated"] > 3 * HISTORY_REFRESH_MIN * 60 and rec["h1"]:
            rec["stale"] = True
        if sym in d1_due and not limited:
            try:
                rec["d1"] = _pts(_get(f"/coins/{cid}/market_chart",
                                      {"vs_currency": "usd", "days": 365, "interval": "daily"}, tries=2, pause=4)["prices"])
                rec["d1_updated"] = now_s
                refreshed = True
            except RateLimited as exc:
                warnings.append(f"{sym} denní data: {exc} – použita uložená data")
                limited = True
            except RuntimeError as exc:
                errors.append(f"{sym} denní data: {exc}")
        cur = current.get(sym)
        if cur:
            rec["live"] = [p for p in rec["live"] if p[0] > now_s - LIVE_KEEP_S and p[0] < now_s - 60]
            rec["live"].append([now_s, float(f"{cur['price']:.6g}")])
        out[sym] = rec
    if refreshed:
        meta["hist_updated"] = now_s

    save = {k: {kk: v[kk] for kk in ("m5", "h1", "d1", "d1_updated", "hist_updated", "live")} for k, v in out.items()}
    save["_meta"] = meta
    storage.save(FILE, save, lines=True)

    for sym, rec in out.items():
        cur = current.get(sym, {})
        if cur.get("price") is None:
            pts = series(rec)
            if pts:
                cur = {"price": pts[-1][1], "change24h": None, "updated": pts[-1][0], "stale": True}
                rec["stale"] = True
        rec["current"] = cur
    return {"coins": out, "history_refreshed": refreshed}


def okx_candles(sym, since_s, now_s):
    """Svíčky z OKX (spot SYM-USDT) od `since_s`: [[ts_začátku, high, low, close, ts_konce], ...].

    Do 4,5 h zpět 1min svíčky, déle 5min (max 300 svíček = 25 h). Bere se jen svíčka,
    která celá začala po `since_s` – část před poslední kontrolou se nepočítá dvakrát.
    """
    if not OKX_CANDLES:
        return []
    gap = now_s - since_s
    bar, sec = ("1m", 60) if gap <= 4.5 * 3600 else ("5m", 300)
    r = requests.get(OKX_BASE + "/api/v5/market/candles",
                     params={"instId": f"{sym}-USDT", "bar": bar, "limit": 300},
                     headers={"User-Agent": HTTP_USER_AGENT}, timeout=15)
    r.raise_for_status()
    j = r.json()
    if j.get("code") not in ("0", 0):
        raise RuntimeError(f"OKX {sym}: {j.get('msg')}")
    out = []
    for row in j.get("data", []):
        t0 = int(row[0]) // 1000
        if t0 < since_s:
            continue
        out.append([t0, float(row[2]), float(row[3]), float(row[4]), t0 + sec])
    out.sort(key=lambda c: c[0])
    return out


def series(rec):
    """5min řada doplněná o novější 10minutové ticky."""
    m5 = rec.get("m5", [])
    last = m5[-1][0] if m5 else 0
    return m5 + [p for p in rec.get("live", []) if p[0] > last]


def points_since(rec, t):
    return [p for p in series(rec) if p[0] > t]


def analyze(market, now_s):
    """Spočítá ukazatele pro každou minci."""
    res = {}
    for sym, rec in market["coins"].items():
        price = rec["current"].get("price")
        m5, h1 = series(rec), rec["h1"]
        if price is None or len(h1) < 20:
            res[sym] = {"ok": False, "price": price}
            continue
        # hodinové zavírací ceny: historie + aktuální cena jako poslední svíčka
        closes = [p for t, p in h1 if t < now_s - 1800] + [price]
        h_candles = ind.candles_from_points(m5, 3600) if m5 else []
        if h_candles:
            h_candles[-1]["c"] = price
        d_candles = ind.candles_from_points(h1, 86400)
        atr_h = ind.atr(h_candles, ATR_PERIOD)
        if atr_h is None:  # záloha: ATR z hodinových bodů
            atr_h = ind.atr(ind.candles_from_points(h1[-60:], 3600), ATR_PERIOD)
        atr_d = ind.atr(d_candles, ATR_PERIOD)
        # hodinová volatilita: průměrný hodinový pohyb za posledních 14 h vs. za 30 dní
        moves = [abs(closes[i] / closes[i - 1] - 1) for i in range(1, len(closes))]
        base = sum(moves) / len(moves) if moves else None
        recent = sum(moves[-ATR_PERIOD:]) / min(len(moves), ATR_PERIOD) if moves else None
        p1h = ind.price_at(m5, now_s - 3600) if m5 else None
        res[sym] = {
            "ok": True,
            "price": price,
            "change1h": (price / p1h - 1) * 100 if p1h else None,
            "change24h": rec["current"].get("change24h"),
            "sma50": ind.sma(closes, SMA_PERIOD),
            "rsi": ind.rsi(closes[-200:], RSI_PERIOD),
            "atr_h": atr_h,
            "atr_h_pct": atr_h / price * 100 if atr_h else None,
            "atr_d": atr_d,
            "atr_d_pct": atr_d / price * 100 if atr_d else None,
            "move_h_pct": recent * 100 if recent else None,
            "move_h_base_pct": base * 100 if base else None,
            "stale": rec.get("stale", False),
        }
    return res
