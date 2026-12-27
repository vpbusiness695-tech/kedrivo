"""Cenové alarmy: /alarm BTC 90000 → upozorní, až cena hranici překročí.

Od 1. 12. 2026 i v procentech od aktuální ceny (/alarm SOL -5%) a s poznámkou
(/alarm SOL -5% koupit 4000 Kč) – alarm s poznámkou je „signál“ a přijde i e-mailem.
Od 27. 12. 2026 i pro mince, které Kedrivo jinak nesleduje (např. TAO): cena se bere z OKX (SYM-USDT),
kontrolují se 5minutové svíčky od poslední kontroly (high/low), takže se nepřehlédne ani krátký pohyb.
"""
import requests

from . import storage
from .config import HTTP_USER_AGENT, OKX_BASE

FILE = "alarmy.json"


def load():
    return storage.load(FILE, {"next_id": 1, "active": [], "done": []})


def save(a):
    a["done"] = a["done"][-50:]
    storage.save(FILE, a)


def parse_level(text, cur_price):
    """„69,5“ → 69.5; „-5%“ / „+10 %“ → cena o tolik procent od aktuální. Vrací (hranice, procenta nebo None)."""
    t = text.replace(" ", "").replace(",", ".")
    if t.endswith("%"):
        pct = float(t[:-1])
        if pct == 0:
            raise ValueError("0 %")
        return cur_price * (1 + pct / 100), pct
    return float(t), None


def add(a, coin, level, cur_price, now_s, note=None, pct=None):
    direction = "nad" if level > cur_price else "pod"
    al = {"id": a["next_id"], "coin": coin, "level": level, "dir": direction,
          "created": now_s, "price_at_create": cur_price}
    if note:
        al["note"] = note[:200]
    if pct is not None:
        al["pct"] = pct
    a["next_id"] += 1
    a["active"].append(al)
    return al


def remove(a, alarm_id):
    for al in a["active"]:
        if al["id"] == alarm_id:
            a["active"].remove(al)
            return al
    return None


def okx_price(sym):
    """Aktuální cena SYM-USDT z OKX (pro mince, které Kedrivo nesleduje). None, když pár neexistuje."""
    r = requests.get(OKX_BASE + "/api/v5/market/ticker", params={"instId": f"{sym}-USDT"},
                     headers={"User-Agent": HTTP_USER_AGENT}, timeout=15)
    j = r.json()
    if j.get("code") not in ("0", 0) or not j.get("data"):
        return None
    return float(j["data"][0]["last"])


def okx_points(sym, since_s):
    """5minutové svíčky SYM-USDT od since_s → body [(čas, cena)] z high i low + aktuální cena."""
    r = requests.get(OKX_BASE + "/api/v5/market/candles", params={"instId": f"{sym}-USDT", "bar": "5m", "limit": 100},
                     headers={"User-Agent": HTTP_USER_AGENT}, timeout=15)
    j = r.json()
    if j.get("code") not in ("0", 0):
        raise RuntimeError(f"OKX {sym}: {j.get('msg')}")
    rows = sorted((int(x[0]) // 1000, float(x[2]), float(x[3]), float(x[4])) for x in j.get("data", []))
    pts = []
    for t, hi, lo, cl in rows:
        if t + 300 > since_s:
            pts += [[t + 300, hi], [t + 300, lo]]
    cur = rows[-1][3] if rows else None
    return pts, cur


def check(a, market, now_s, fetch=okx_points):
    """Vrátí splněné alarmy (a odebere je). Kontroluje i 10minutové body od vytvoření."""
    from .prices import points_since
    hit = []
    for al in list(a["active"]):
        rec = market["coins"].get(al["coin"])
        since = al.get("checked", al["created"])
        if rec:
            pts = points_since(rec, since)
            cur = rec["current"].get("price")
        else:
            # mince mimo sledovaných 10 → cena z OKX
            try:
                pts, cur = fetch(al["coin"], since)
            except Exception:
                continue
        if cur is not None:
            pts.append([now_s, cur])
        for t, p in pts:
            if (al["dir"] == "nad" and p >= al["level"]) or (al["dir"] == "pod" and p <= al["level"]):
                al["hit_ts"], al["hit_price"] = t, cur
                a["active"].remove(al)
                a["done"].append(al)
                hit.append(al)
                break
        else:
            al["checked"] = now_s
    return hit
