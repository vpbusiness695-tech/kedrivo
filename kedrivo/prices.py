"""Ceny kryptoměn z CoinGecko API (zdarma). Binance se nepoužívá."""
import os
import time

import requests

from . import storage
from .config import (COINGECKO_BASE, COINS, DAILY_REFRESH_H, HISTORY_REFRESH_MIN,
                     HTTP_USER_AGENT, SMA_PERIOD, RSI_PERIOD, ATR_PERIOD)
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


def _get(path, params, tries=4, pause=1.5):
    last = None
    for attempt in range(tries):
        try:
            r = requests.get(COINGECKO_BASE + path, params=params, headers=_headers(), timeout=25)
            if r.status_code == 429:
                wait = 15 * (attempt + 1)
                print(f"[ceny] CoinGecko omezil počet dotazů, čekám {wait} s")
                time.sleep(wait)
                continue
            r.raise_for_status()
            time.sleep(pause)  # šetrně k bezplatnému limitu (sdílené IP GitHubu)
            return r.json()
        except (requests.RequestException, ValueError) as exc:
            last = exc
            time.sleep(3 * (attempt + 1))
    raise RuntimeError(f"CoinGecko {path}: {last}")


def _pts(raw):
    """[[ms, cena], ...] -> [[s, cena], ...]"""
    return [[int(t // 1000), float(f"{p:.6g}")] for t, p in raw if p is not None]


def _merge(old, new, keep_from):
    d = {t: p for t, p in old if t >= keep_from}
    d.update({t: p for t, p in new})
    return [[t, d[t]] for t in sorted(d)]


def fetch(now_s, errors):
    """Ceny všech mincí.

    Každý běh (10 min): jeden hromadný dotaz /simple/price → aktuální ceny („ticky“).
    Jednou za hodinu: 5min a hodinové řady; denní řada dvakrát denně.
    Při výpadku se použijí uložená data z minula (označí se jako stará).
    """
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

    refresh_hist = now_s - meta.get("hist_updated", 0) >= HISTORY_REFRESH_MIN * 60
    out = {}
    hist_ok = True
    for sym, cid in COINS.items():
        c = cache.get(sym, {})
        rec = {"m5": c.get("m5", []), "h1": c.get("h1", []), "d1": c.get("d1", []),
               "d1_updated": c.get("d1_updated", 0), "live": c.get("live", []), "stale": False}
        if refresh_hist:
            try:
                rec["m5"] = _pts(_get(f"/coins/{cid}/market_chart", {"vs_currency": "usd", "days": 1}, pause=4)["prices"])
            except RuntimeError as exc:
                errors.append(f"{sym} 5min data: {exc}")
                rec["stale"] = hist_ok = False
            try:
                h1 = _pts(_get(f"/coins/{cid}/market_chart", {"vs_currency": "usd", "days": 30}, pause=4)["prices"])
                rec["h1"] = _merge(rec["h1"], h1, now_s - HOUR_KEEP_S)
            except RuntimeError as exc:
                errors.append(f"{sym} hodinová data: {exc}")
                rec["stale"] = hist_ok = False
        if now_s - rec["d1_updated"] > DAILY_REFRESH_H * 3600 or not rec["d1"]:
            try:
                rec["d1"] = _pts(_get(f"/coins/{cid}/market_chart",
                                      {"vs_currency": "usd", "days": 365, "interval": "daily"}, pause=4)["prices"])
                rec["d1_updated"] = now_s
            except RuntimeError as exc:
                errors.append(f"{sym} denní data: {exc}")
        cur = current.get(sym)
        if cur:
            rec["live"] = [p for p in rec["live"] if p[0] > now_s - LIVE_KEEP_S and p[0] < now_s - 60]
            rec["live"].append([now_s, float(f"{cur['price']:.6g}")])
        out[sym] = rec
    if refresh_hist and hist_ok:
        meta["hist_updated"] = now_s

    save = {k: {kk: v[kk] for kk in ("m5", "h1", "d1", "d1_updated", "live")} for k, v in out.items()}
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
    return {"coins": out, "history_refreshed": refresh_hist and hist_ok}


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
