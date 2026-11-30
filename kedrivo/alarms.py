"""Cenové alarmy: /alarm BTC 90000 → upozorní, až cena hranici překročí."""
from . import storage

FILE = "alarmy.json"


def load():
    return storage.load(FILE, {"next_id": 1, "active": [], "done": []})


def save(a):
    a["done"] = a["done"][-50:]
    storage.save(FILE, a)


def add(a, coin, level, cur_price, now_s):
    direction = "nad" if level > cur_price else "pod"
    al = {"id": a["next_id"], "coin": coin, "level": level, "dir": direction,
          "created": now_s, "price_at_create": cur_price}
    a["next_id"] += 1
    a["active"].append(al)
    return al


def remove(a, alarm_id):
    for al in a["active"]:
        if al["id"] == alarm_id:
            a["active"].remove(al)
            return al
    return None


def check(a, market, now_s):
    """Vrátí splněné alarmy (a odebere je). Kontroluje i 10minutové body od vytvoření."""
    from .prices import points_since
    hit = []
    for al in list(a["active"]):
        rec = market["coins"].get(al["coin"])
        if not rec:
            continue
        pts = points_since(rec, al.get("checked", al["created"]))
        cur = rec["current"].get("price")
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
