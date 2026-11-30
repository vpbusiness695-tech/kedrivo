"""Obchody: papírové (automatické), moje skutečné (✅ Beru) a odmítnuté (❌ Neberu).

Všechny tři „knihy“ používají stejný model:
- stop-loss, cíl 1 (1,5R, zavře se polovina pozice) a cíl 2 (2R),
- po dosažení cíle 1 se stop-loss posune na vstupní cenu (break-even).
  U mých skutečných obchodů posun dělám ručně; dokud ho nepotvrdím (✅ Posunuto),
  Kedrivo počítá s původním stop-lossem.
"""
import csv

from . import storage
from .config import DATA_DIR, START_CAPITAL, TP1_EXIT_SHARE, TP1_R, TP2_R
from .util import local

BOOKS = {
    "papir": {"file": "papir.json", "journal": "denik_papir.csv", "nazev": "Papírové obchody"},
    "moje": {"file": "moje_obchody.json", "journal": "denik_moje.csv", "nazev": "Moje obchody"},
    "odmitnute": {"file": "odmitnute.json", "journal": "denik_odmitnute.csv", "nazev": "Odmítnuté návrhy"},
}
EQUITY_KEEP_S = 400 * 24 * 3600


def load(kind):
    b = storage.load(BOOKS[kind]["file"], None)
    if b is None:
        b = {"start_capital": START_CAPITAL, "open": [], "closed": [], "equity": [],
             "next_id": 1, "streak_reset": 0, "pause_until": 0}
    for t in b["open"] + b["closed"]:
        _migrate(t)
    b.setdefault("equity", [])
    return b


def _migrate(t):
    """Obchody z verze 1 neměly cíl 1 – doplní se."""
    sign = 1 if t["direction"] == "long" else -1
    if "tp2" not in t:
        t["tp2"] = t.get("tp")
    if "sl_initial" not in t:
        t["sl_initial"] = t["sl"]
    if "tp1" not in t:
        risk = abs(t["entry"] - t["sl_initial"])
        t["tp1"] = t["entry"] + sign * TP1_R * risk
        t.setdefault("tp1_hit", False)
    t.setdefault("tp1_hit", False)
    t.setdefault("partial_pnl", 0.0)
    t.setdefault("qty_open", t["qty"] * (1 - TP1_EXIT_SHARE) if t["tp1_hit"] else t["qty"])


def save(kind, b):
    if b["equity"]:
        last = b["equity"][-1][0]
        b["equity"] = [e for e in b["equity"] if e[0] >= last - EQUITY_KEEP_S]
    storage.save(BOOKS[kind]["file"], b)
    write_journal(kind, b)


def new_trade(b, sug, entry_ts, kind):
    sign = 1 if sug["direction"] == "long" else -1
    t = {
        "id": b["next_id"], "coin": sug["coin"], "direction": sug["direction"],
        "entry": sug["entry"], "sl": sug["sl"], "sl_initial": sug["sl"],
        "tp1": sug["tp1"], "tp2": sug["tp2"], "tp": sug["tp2"],
        "qty": sug["qty"], "qty_open": sug["qty"], "risk_usd": round(sug["risk_usd"], 2),
        "notional": round(sug["notional"], 2), "entry_ts": entry_ts, "checked": entry_ts,
        "reason": sug.get("reason_short", sug.get("reason", "")), "quality": sug.get("quality"),
        "trend_ok": sug.get("trend_ok", True), "suggestion_id": sug.get("id"),
        "tp1_hit": False, "partial_pnl": 0.0, "unrealized": 0.0, "last_price": sug["entry"],
        "sign": sign, "kind": kind,
        "signal_type": sug.get("signal_type", "zpravy"),
    }
    b["next_id"] += 1
    b["open"].append(t)
    return t


def _close(t, px, ts_, why):
    sign = 1 if t["direction"] == "long" else -1
    t["exit"] = px
    t["exit_ts"] = ts_
    t["exit_reason"] = why
    rest = (px - t["entry"]) * t["qty_open"] * sign
    t["pnl"] = round(t["partial_pnl"] + rest, 2)
    t["r"] = round(t["pnl"] / t["risk_usd"], 2) if t["risk_usd"] else 0
    t["unrealized"] = 0.0
    t["qty_open"] = 0.0


def _bars(pts):
    """Body [ts, cena] i svíčky [ts, high, low, close, ts_konce] → [(ts, high, low, close)]."""
    out = []
    for p in pts:
        if len(p) >= 4:
            out.append((p[4] if len(p) > 4 else p[0], p[1], p[2], p[3]))
        else:
            out.append((p[0], p[1], p[1], p[1]))
    out.sort(key=lambda x: x[0])
    return out


def advance(t, pts, manual_be=False, now_s=None):
    """Projde ceny od poslední kontroly. Vrací seznam událostí [(typ, ts, cena)].

    `pts` může obsahovat body [ts, cena] i svíčky [ts, high, low, close, ts_konce] (verze 3:
    hodnotí se nejvyšší a nejnižší cena mezi běhy, takže se nepropásne krátký zásah SL nebo cíle).
    manual_be=True (moje obchody): po cíli 1 zůstává původní SL, dokud uživatel nepotvrdí posun.
    Konzervativně: když v jedné svíčce padl SL i cíl, počítá se SL.
    """
    sign = 1 if t["direction"] == "long" else -1
    events = []
    bars = _bars(pts)
    checked = t.get("checked", t["entry_ts"])
    last_close = None
    for ts_, hi, lo, close in bars:
        if ts_ <= checked:
            continue
        if now_s is not None:
            ts_ = min(ts_, now_s)
        adverse = lo if sign > 0 else hi     # nejhorší cena pro obchod
        favor = hi if sign > 0 else lo       # nejlepší cena pro obchod
        last_close = close
        if sign * (adverse - t["sl"]) <= 0:
            why = "break-even" if t["tp1_hit"] and abs(t["sl"] - t["entry"]) < 1e-12 else "stop-loss"
            _close(t, t["sl"], ts_, why)
            events.append(("close", ts_, t["sl"]))
            break
        if not t["tp1_hit"] and sign * (favor - t["tp1"]) >= 0:
            part = t["qty"] * TP1_EXIT_SHARE
            t["partial_pnl"] = round((t["tp1"] - t["entry"]) * part * sign, 2)
            t["qty_open"] = t["qty"] - part
            t["tp1_hit"] = True
            t["tp1_ts"] = ts_
            events.append(("tp1", ts_, t["tp1"]))
            if not manual_be:
                t["sl"] = t["entry"]  # posun stop-lossu na vstup
                # ve stejné svíčce se cena mohla vrátit na vstup – pořadí neznáme, počítá se opatrně
                if sign * (adverse - t["sl"]) <= 0 and (hi != lo):
                    _close(t, t["sl"], ts_, "break-even")
                    events.append(("close", ts_, t["sl"]))
                    break
        if t["tp1_hit"] and sign * (favor - t["tp2"]) >= 0:
            _close(t, t["tp2"], ts_, "cíl 2")
            events.append(("close", ts_, t["tp2"]))
            break
    if "exit_ts" not in t and bars:
        t["checked"] = max(checked, min(bars[-1][0], now_s) if now_s else bars[-1][0])
        if last_close is not None:
            t["last_price"] = last_close
        lp = t.get("last_price", t["entry"])
        t["unrealized"] = round(t["partial_pnl"] + (lp - t["entry"]) * t["qty_open"] * sign, 2)
    return events


def update_book(b, market, now_s, manual_be=False, candles=None):
    """Vyhodnotí otevřené obchody knihy. Vrací [(obchod, události)].

    candles: {mince: svíčky z OKX} – když chybí, použijí se body z CoinGecko.
    """
    from .prices import points_since
    out = []
    still = []
    for t in b["open"]:
        rec = market["coins"].get(t["coin"])
        if not rec:
            still.append(t)
            continue
        since = t.get("checked", t["entry_ts"])
        cs = [c for c in (candles or {}).get(t["coin"], []) if c[0] >= since]
        pts = cs if cs else points_since(rec, since)
        cur = rec["current"].get("price")
        if cur is not None:
            pts = list(pts) + [[now_s, cur]]
        ev = advance(t, pts, manual_be=manual_be, now_s=now_s)
        if ev:
            out.append((t, ev))
        if "exit_ts" in t:
            b["closed"].append(t)
        else:
            still.append(t)
    b["open"] = still
    return out


def close_manual(b, trade_id, px, ts_):
    for t in b["open"]:
        if t["id"] == trade_id:
            _close(t, px, ts_, "ručně")
            b["open"].remove(t)
            b["closed"].append(t)
            return t
    return None


def stats(b, now_s=None, day_start=None):
    closed = b["closed"]
    realized = sum(t["pnl"] for t in closed)
    unreal = sum(t.get("unrealized", 0) for t in b["open"])
    equity = b["start_capital"] + realized + unreal
    eq = b["equity"]
    prev = eq[-1][1] if eq else b["start_capital"]
    if day_start is not None:
        before = [e for e in eq if e[0] < day_start]
        day_base = before[-1][1] if before else (eq[0][1] if eq else b["start_capital"])
    else:
        day_base = prev
    wins = [t for t in closed if t["pnl"] > 0]
    losses = [t for t in closed if t["pnl"] < 0]
    peak, mdd = b["start_capital"], 0.0
    for _, v in eq + [[now_s or 0, equity]]:
        peak = max(peak, v)
        mdd = max(mdd, (peak - v) / peak * 100 if peak else 0)
    return {
        "equity": equity, "realized": realized, "unrealized": unreal,
        "pnl_hour": equity - prev, "pnl_day": equity - day_base,
        "pnl_total": equity - b["start_capital"],
        "trades": len(closed), "wins": len(wins), "losses": len(losses),
        "winrate": len(wins) / len(closed) * 100 if closed else None,
        "max_dd": mdd, "cur_dd": (peak - equity) / peak * 100 if peak else 0,
        "avg_r": sum(t["r"] for t in closed) / len(closed) if closed else None,
        "avg_win": sum(t["pnl"] for t in wins) / len(wins) if wins else None,
        "avg_loss": sum(t["pnl"] for t in losses) / len(losses) if losses else None,
        "best": max(closed, key=lambda t: t["pnl"], default=None),
        "worst": min(closed, key=lambda t: t["pnl"], default=None),
        "open": len(b["open"]),
    }


def record_equity(b, now_s, equity, every_s=3600):
    """Křivka kapitálu – bod nejvýš jednou za hodinu (běhy jsou každých 10 min)."""
    if b["equity"] and now_s - b["equity"][-1][0] < every_s:
        b["equity"][-1] = [b["equity"][-1][0], round(equity, 2)]
        b["equity_last"] = [now_s, round(equity, 2)]
    else:
        b["equity"].append([now_s, round(equity, 2)])


JOURNAL_COLS = ["Č.", "Datum", "Čas vstupu", "Mince", "Směr", "Vstup", "Stop-loss", "Cíl 1", "Cíl 2",
                "Velikost (ks)", "Hodnota pozice ($)", "Riziko ($)", "Cíl 1 dosažen", "Datum výstupu",
                "Čas výstupu", "Výstup", "Důvod výstupu", "Zisk/Ztráta ($)", "R", "Skóre návrhu", "Důvod vstupu"]


def _c(x, dec=2):
    return "" if x is None else f"{x:.{dec}f}".replace(".", ",")


def write_journal(kind, b):
    """Deník ve formátu pro srovnání s reálným deníkem (CSV se středníky, otevře Excel)."""
    rows = []
    for t in sorted(b["closed"] + b["open"], key=lambda x: x["entry_ts"]):
        en = local(t["entry_ts"])
        x = local(t["exit_ts"]) if t.get("exit_ts") else None
        rows.append([
            t["id"], en.strftime("%d.%m.%Y"), en.strftime("%H:%M"), t["coin"],
            "Long" if t["direction"] == "long" else "Short",
            _c(t["entry"]), _c(t["sl_initial"]), _c(t["tp1"]), _c(t["tp2"]), _c(t["qty"], 6),
            _c(t["notional"]), _c(t["risk_usd"]), "ano" if t["tp1_hit"] else "ne",
            x.strftime("%d.%m.%Y") if x else "", x.strftime("%H:%M") if x else "",
            _c(t.get("exit")) if x else "", t.get("exit_reason", "otevřený"),
            _c(t.get("pnl")) if x else "", _c(t.get("r")) if x else "", t.get("quality") or "", t["reason"],
        ])
    with open(DATA_DIR / BOOKS[kind]["journal"], "w", encoding="utf-8-sig", newline="") as f:
        w = csv.writer(f, delimiter=";")
        w.writerow(JOURNAL_COLS)
        w.writerows(rows)
