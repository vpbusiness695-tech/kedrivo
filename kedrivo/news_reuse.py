"""Jedna zpráva = jeden obchod (verze 4).

Zpráva, která už byla hlavním důvodem otevřeného obchodu na daném účtu, nesmí být hlavním důvodem
dalšího obchodu na stejné minci a ve stejném směru po dobu NEWS_REUSE_H hodin. Stejná zpráva přebraná
jinými weby (podobnost titulků > NEWS_SIMILARITY) se bere jako tatáž.

Soubor data/pouzite_zpravy.json: {"papir": [{key, title, coin, direction, ts, trade_id}], "moje": [...]}
"""
import re
from difflib import SequenceMatcher

from . import storage
from .config import NEWS_REUSE_H, NEWS_SIMILARITY

FILE = "pouzite_zpravy.json"
_WS = re.compile(r"\s+")
_NON = re.compile(r"[^\w\s]", re.UNICODE)


def key(title):
    """Normalizovaný titulek: bez „ - Vydavatel“ na konci (Google News), malá písmena, bez interpunkce."""
    t = (title or "").strip()
    t = re.sub(r"\s+[-–|]\s+[^-–|]{2,40}$", "", t)
    t = _NON.sub(" ", t.lower())
    return _WS.sub(" ", t).strip()


def similar(a, b):
    if not a or not b:
        return False
    if a == b:
        return True
    return SequenceMatcher(None, a, b).ratio() > NEWS_SIMILARITY


def load():
    d = storage.load(FILE, {})
    d.setdefault("papir", [])
    d.setdefault("moje", [])
    return d


def save(d, now_s):
    keep = 7 * 86400
    for acc in list(d):
        d[acc] = [x for x in d[acc] if now_s - x["ts"] < keep]
    storage.save(FILE, d)


def used_by(d, account, s, now_s):
    """Vrátí záznam o použití, pokud hlavní zpráva návrhu už byla důvodem obchodu (jinak None)."""
    title = s.get("news_title")
    if not title:
        return None
    k = key(title)
    for x in d.get(account, []):
        if x["coin"] != s["coin"] or x["direction"] != s["direction"]:
            continue
        if now_s - x["ts"] > NEWS_REUSE_H * 3600:
            continue
        if similar(k, x["key"]):
            return x
    return None


def register(d, account, s, trade_id, now_s):
    title = s.get("news_title")
    if not title:
        return
    d.setdefault(account, []).append({"key": key(title), "title": title[:200], "coin": s["coin"],
                                      "direction": s["direction"], "ts": now_s, "trade_id": trade_id})


def reason(x):
    return f"zpráva už použita (obchod č. {x['trade_id']})"
