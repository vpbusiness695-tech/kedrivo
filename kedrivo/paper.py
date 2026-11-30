"""Papírové obchodování BTC/ETH podle stejných pravidel jako návrhy vstupů."""
import csv

from . import storage
from .config import DATA_DIR, MAX_OPEN_TRADES, PAPER_COINS, START_CAPITAL
from .util import local

FILE = "papir.json"
JOURNAL = "denik_papir.csv"
EQUITY_KEEP_S = 400 * 24 * 3600


def load():
    p = storage.load(FILE, None)
    if p is None:
        p = {"start_capital": START_CAPITAL, "open": [], "closed": [], "equity": [],
             "next_id": 1, "streak_reset": 0, "pause_until": 0}
    return p


def save(p):
    p["equity"] = [e for e in p["equity"] if e[0] >= p["equity"][-1][0] - EQUITY_KEEP_S] if p["equity"] else []
    storage.save(FILE, p)
    write_journal(p)


def _close(t, exit_price, exit_ts, why):
    sign = 1 if t["direction"] == "long" else -1
    t["exit"] = exit_price
    t["exit_ts"] = exit_ts
    t["exit_reason"] = why
    t["pnl"] = round((exit_price - t["entry"]) * t["qty"] * sign, 2)
    t["r"] = round(t["pnl"] / t["risk_usd"], 2) if t["risk_usd"] else 0
    return t


def update_open(p, market, now_s):
    """Zkontroluje otevřené obchody proti cenám od poslední kontroly (5min body).

    Pokud by byl v jednom úseku zasažen stop-loss i cíl, počítá se opatrně se ztrátou.
    """
    closed_now = []
    still = []
    for t in p["open"]:
        pts = [pt for pt in market[t["coin"]]["m5"] if pt[0] > t.get("checked", t["entry_ts"])]
        cur = market[t["coin"]]["current"].get("price")
        if cur is not None:
            pts.append([now_s, cur])
        sign = 1 if t["direction"] == "long" else -1
        done = False
        for ts_, px in pts:
            if sign * (px - t["sl"]) <= 0:
                closed_now.append(_close(t, t["sl"], ts_, "stop-loss"))
                done = True
                break
            if sign * (px - t["tp"]) >= 0:
                closed_now.append(_close(t, t["tp"], ts_, "cíl"))
                done = True
                break
        if not done:
            t["checked"] = now_s
            if cur is not None:
                t["last_price"] = cur
                t["unrealized"] = round((cur - t["entry"]) * t["qty"] * sign, 2)
            still.append(t)
    p["open"] = still
    p["closed"].extend(closed_now)
    return closed_now


def open_from_signals(p, signals, limits, now_s):
    opened = []
    for sym in PAPER_COINS:
        s = signals[sym]
        sig = s.get("signal")
        if not sig or s.get("blocked"):
            continue
        if len(p["open"]) >= MAX_OPEN_TRADES:
            s["status"] += " (papír: max. 2 otevřené obchody)"
            break
        if any(t["coin"] == sym for t in p["open"]):
            s["status"] += " (papír: obchod na minci už běží)"
            continue
        if not sig.get("sl"):  # každý obchod má povinně stop-loss
            continue
        t = {
            "id": p["next_id"], "coin": sym, "direction": sig["direction"],
            "entry": sig["entry"], "sl": sig["sl"], "tp": sig["tp"], "qty": sig["qty"],
            "risk_usd": round(sig["risk_usd"], 2), "notional": round(sig["notional"], 2),
            "entry_ts": now_s, "checked": now_s, "reason": sig["reason"],
            "unrealized": 0.0, "last_price": sig["entry"],
        }
        p["next_id"] += 1
        p["open"].append(t)
        opened.append(t)
    return opened


def stats(p, now_s, day_start):
    closed = p["closed"]
    realized = sum(t["pnl"] for t in closed)
    unreal = sum(t.get("unrealized", 0) for t in p["open"])
    equity = p["start_capital"] + realized + unreal
    eq = p["equity"]
    prev = eq[-1][1] if eq else p["start_capital"]
    before_day = [e for e in eq if e[0] < day_start]
    day_base = before_day[-1][1] if before_day else (eq[0][1] if eq else p["start_capital"])
    wins = [t for t in closed if t["pnl"] > 0]
    # největší propad z křivky kapitálu (včetně aktuálního bodu)
    peak, mdd = p["start_capital"], 0.0
    for _, v in eq + [[now_s, equity]]:
        peak = max(peak, v)
        mdd = max(mdd, (peak - v) / peak * 100 if peak else 0)
    cur_dd = (peak - equity) / peak * 100 if peak else 0
    return {
        "equity": equity, "realized": realized, "unrealized": unreal,
        "pnl_hour": equity - prev, "pnl_day": equity - day_base,
        "pnl_total": equity - p["start_capital"],
        "trades": len(closed), "wins": len(wins),
        "winrate": len(wins) / len(closed) * 100 if closed else None,
        "max_dd": mdd, "cur_dd": cur_dd,
        "avg_r": sum(t["r"] for t in closed) / len(closed) if closed else None,
    }


def record_equity(p, now_s, equity):
    p["equity"].append([now_s, round(equity, 2)])


JOURNAL_COLS = ["Datum", "Čas vstupu", "Mince", "Směr", "Vstup", "Stop-loss", "Cíl",
                "Velikost (ks)", "Hodnota pozice ($)", "Riziko ($)", "Datum výstupu",
                "Čas výstupu", "Výstup", "Důvod výstupu", "Zisk/Ztráta ($)", "R", "Důvod vstupu"]


def write_journal(p):
    """Deník papírových obchodů ve formátu pro srovnání s reálným deníkem (CSV, otevře Excel)."""
    rows = []
    for t in sorted(p["closed"] + p["open"], key=lambda x: x["entry_ts"]):
        e = local(t["entry_ts"])
        x = local(t["exit_ts"]) if t.get("exit_ts") else None
        rows.append([
            e.strftime("%d.%m.%Y"), e.strftime("%H:%M"), t["coin"],
            "Long" if t["direction"] == "long" else "Short",
            _c(t["entry"]), _c(t["sl"]), _c(t["tp"]), _c(t["qty"], 6), _c(t["notional"]),
            _c(t["risk_usd"]), x.strftime("%d.%m.%Y") if x else "", x.strftime("%H:%M") if x else "",
            _c(t["exit"]) if x else "", t.get("exit_reason", "otevřený"),
            _c(t["pnl"]) if x else "", _c(t["r"]) if x else "", t["reason"],
        ])
    with open(DATA_DIR / JOURNAL, "w", encoding="utf-8-sig", newline="") as f:
        w = csv.writer(f, delimiter=";")
        w.writerow(JOURNAL_COLS)
        w.writerows(rows)


def _c(x, dec=2):
    return f"{x:.{dec}f}".replace(".", ",")
