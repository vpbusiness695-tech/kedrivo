"""Fear & Greed index (alternative.me) a likvidace + funding (OKX public API, ne Binance/Bybit)."""
import time

import requests

from . import storage
from .config import COINS, FNG_URL, HTTP_USER_AGENT, OKX_BASE

FILE = "trh_extra.json"
FNG_LABELS = {"Extreme Fear": "extrémní strach", "Fear": "strach", "Neutral": "neutrální",
              "Greed": "chamtivost", "Extreme Greed": "extrémní chamtivost"}
MAX_PAGES = 25


def _get(url, params=None):
    r = requests.get(url, params=params, headers={"User-Agent": HTTP_USER_AGENT}, timeout=20)
    r.raise_for_status()
    return r.json()


def _fng(store, now_s, errors):
    f = store.get("fng")
    if f and now_s - f.get("fetched", 0) < 3300:
        return f
    try:
        data = _get(FNG_URL)["data"]
        cur = data[0]
        f = {"value": int(cur["value"]), "label": FNG_LABELS.get(cur["value_classification"], cur["value_classification"]),
             "yesterday": int(data[1]["value"]) if len(data) > 1 else None,
             "week": int(data[7]["value"]) if len(data) > 7 else None,
             "history": [[int(d["timestamp"]), int(d["value"])] for d in reversed(data)],
             "fetched": now_s}
        store["fng"] = f
    except Exception as exc:  # zdroj nesmí shodit běh
        errors.append(f"Fear & Greed: {str(exc)[:80]}")
    return store.get("fng")


def _ctvals(store, now_s):
    cv = store.get("ctval")
    if cv and now_s - store.get("ctval_fetched", 0) < 7 * 86400:
        return cv
    data = _get(OKX_BASE + "/api/v5/public/instruments", {"instType": "SWAP"})["data"]
    want = {f"{s}-USDT-SWAP" for s in COINS}
    cv = {d["instId"]: float(d["ctVal"]) for d in data if d["instId"] in want}
    store["ctval"], store["ctval_fetched"] = cv, now_s
    return cv


def _liquidations(store, now_s, errors):
    """Likvidace od posledního běhu (stránkuje do minulosti), sčítá se do hodinových košů."""
    try:
        cv = _ctvals(store, now_s)
    except Exception as exc:
        errors.append(f"OKX (likvidace): {str(exc)[:80]}")
        return None
    last = store.get("liq_last_ms", (now_s - 3600) * 1000)
    buckets = {int(k): v for k, v in store.get("liq_buckets", {}).items()}
    newest = last
    partial = False
    ok_any = False
    for sym in COINS:
        inst = f"{sym}-USDT-SWAP"
        after = None
        for _ in range(MAX_PAGES):
            params = {"instType": "SWAP", "uly": f"{sym}-USDT", "state": "filled", "limit": 100}
            if after:
                params["after"] = after
            try:
                j = _get(OKX_BASE + "/api/v5/public/liquidation-orders", params)
            except Exception as exc:
                errors.append(f"OKX likvidace {sym}: {str(exc)[:60]}")
                break
            ok_any = True
            det = j.get("data", [{}])[0].get("details", []) if j.get("data") else []
            if not det:
                break
            stop = False
            for d in det:
                ts_ms = int(d["ts"])
                if ts_ms <= last:
                    stop = True
                    continue
                usd = float(d["sz"]) * cv.get(inst, 0) * float(d["bkPx"])
                h = ts_ms // 3_600_000 * 3600
                b = buckets.setdefault(h, {"usd": 0.0, "long": 0.0, "short": 0.0})
                b["usd"] += usd
                b["long" if d.get("posSide") == "long" else "short"] += usd
                newest = max(newest, ts_ms)
            if stop:
                break
            after = min(int(d["ts"]) for d in det)
            time.sleep(0.15)
        else:
            partial = True
    if not ok_any:
        return None
    store["liq_last_ms"] = newest
    buckets = {h: v for h, v in buckets.items() if h >= now_s - 48 * 3600}
    store["liq_buckets"] = {str(h): {k: round(x) for k, x in v.items()} for h, v in buckets.items()}
    h_now = now_s // 3600 * 3600
    last60 = sum(v["usd"] for h, v in buckets.items() if h >= h_now - 3600) if buckets else 0
    # „za poslední hodinu“: aktuální neúplná hodina + poměrná část předchozí
    cur = buckets.get(h_now, {}).get("usd", 0)
    prev = buckets.get(h_now - 3600, {}).get("usd", 0)
    frac = 1 - (now_s - h_now) / 3600
    h1 = cur + prev * frac
    h24 = [v for h, v in buckets.items() if h >= h_now - 23 * 3600]
    return {"h1_usd": h1, "h24_usd": sum(v["usd"] for v in h24),
            "h24_long": sum(v["long"] for v in h24), "h24_short": sum(v["short"] for v in h24),
            "partial": partial, "last2h": last60, "now": now_s,
            "since": min(buckets) if buckets else now_s,
            "hours": [[h, round(v["usd"])] for h, v in sorted(buckets.items())]}


def _funding(store, now_s, errors):
    f = store.get("funding")
    if f and now_s - store.get("funding_fetched", 0) < 3300:
        return f
    out = {}
    for sym in COINS:
        try:
            d = _get(OKX_BASE + "/api/v5/public/funding-rate", {"instId": f"{sym}-USDT-SWAP"})["data"][0]
            out[sym] = float(d["fundingRate"])
        except Exception as exc:
            errors.append(f"OKX funding {sym}: {str(exc)[:60]}")
    if out:
        store["funding"], store["funding_fetched"] = out, now_s
    return store.get("funding")


def fetch(now_s, errors):
    store = storage.load(FILE, {})
    fng = _fng(store, now_s, errors)
    liq = _liquidations(store, now_s, errors)
    fund = _funding(store, now_s, errors)
    if liq is not None:
        liq["funding"] = fund or {}
    elif fund:
        liq = None
    storage.save(FILE, store)
    return {"fng": fng, "liq": liq, "funding": fund or {}}
