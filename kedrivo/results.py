"""Výsledky (verze 3): statistiky a rozpady pro stránku vysledky.html.

Všechno se počítá jen z uzavřených obchodů. Pod RELIABLE_N obchody jsou čísla jen orientační.
"""
from .util import local

RELIABLE_N = 30
from .config import QUALITY_BUCKETS  # noqa: E402 (pásma jsou od verze 4 v config.py)
HOUR_BUCKETS = [(0, 4), (4, 8), (8, 12), (12, 16), (16, 20), (20, 24)]
EXIT_KINDS = ["cíl 2", "stop-loss", "break-even", "čas", "ručně"]


def _group(trades):
    n = len(trades)
    if not n:
        return {"n": 0, "winrate": None, "pnl": 0.0, "avg_r": None}
    w = sum(1 for t in trades if t["pnl"] > 0)
    return {"n": n, "winrate": round(w / n * 100, 1), "pnl": round(sum(t["pnl"] for t in trades), 2),
            "avg_r": round(sum(t["r"] for t in trades) / n, 2)}


def _streaks(trades):
    best_w = best_l = cur_w = cur_l = 0
    for t in trades:
        if t["pnl"] > 0:
            cur_w, cur_l = cur_w + 1, 0
        elif t["pnl"] < 0:
            cur_w, cur_l = 0, cur_l + 1
        else:
            cur_w = cur_l = 0
        best_w, best_l = max(best_w, cur_w), max(best_l, cur_l)
    return best_w, best_l


def drawdown_series(equity, start):
    """[[ts, kapitál]] → [[ts, pokles od maxima v %]] (záporná čísla)."""
    peak, out = start, []
    for ts, v in equity:
        peak = max(peak, v)
        out.append([ts, round(-(peak - v) / peak * 100, 3) if peak else 0.0])
    return out


def book_results(b, now_s=None):
    closed = sorted(b["closed"], key=lambda t: t.get("exit_ts", 0))
    start = b["start_capital"]
    realized = sum(t["pnl"] for t in closed)
    unreal = sum(t.get("unrealized", 0) for t in b["open"])
    equity_now = start + realized + unreal
    wins = [t for t in closed if t["pnl"] > 0]
    losses = [t for t in closed if t["pnl"] < 0]
    gross_win = sum(t["pnl"] for t in wins)
    gross_loss = -sum(t["pnl"] for t in losses)
    # max. drawdown z realizovaného kapitálu po každém obchodu + z hodinové křivky
    eq_pts = list(b.get("equity", []))
    if now_s:
        eq_pts.append([now_s, round(equity_now, 2)])
    run, peak, mdd_usd, mdd_pct = start, start, 0.0, 0.0
    for t in closed:
        run += t["pnl"]
        peak = max(peak, run)
        mdd_usd, mdd_pct = max(mdd_usd, peak - run), max(mdd_pct, (peak - run) / peak * 100 if peak else 0)
    peak = start
    for _, v in eq_pts:
        peak = max(peak, v)
        mdd_usd, mdd_pct = max(mdd_usd, peak - v), max(mdd_pct, (peak - v) / peak * 100 if peak else 0)
    sw, sl = _streaks(closed)
    holds = [(t["exit_ts"] - t["entry_ts"]) / 3600 for t in closed if t.get("exit_ts")]
    exits = {k: sum(1 for t in closed if t.get("exit_reason") == k) for k in EXIT_KINDS}
    exits["cíl 1 (částečně)"] = sum(1 for t in closed + b["open"] if t.get("tp1_hit"))

    def by(keyfn, order=None):
        groups = {}
        for t in closed:
            k = keyfn(t)
            if k is None:
                continue
            groups.setdefault(k, []).append(t)
        keys = order if order else sorted(groups)
        return [{"key": k, **_group(groups.get(k, []))} for k in keys if k in groups or order]

    def qb(t):
        q = t.get("quality")
        if q is None:
            return None
        return next((lbl for lo, hi, lbl in QUALITY_BUCKETS if lo <= q <= hi), None)

    def hb(t):
        h = local(t["entry_ts"]).hour
        return next(f"{lo:02d}–{hi:02d}" for lo, hi in HOUR_BUCKETS if lo <= h < hi)

    n = len(closed)
    # verze 4: náklady, stínový výsledek bez faktoru kvality, časové výstupy, rozdělení podle nastavení
    fees = sum(t.get("fees", 0) for t in closed)
    slip = sum(t.get("slippage", 0) for t in closed)
    fund = sum(t.get("funding", 0) for t in closed)
    gross = sum(t.get("gross_pnl", t["pnl"]) for t in closed)
    gross_wins = sum(max(0.0, t.get("gross_pnl", t["pnl"])) for t in closed)

    def base_pnl(t):
        r, b = t.get("risk_usd") or 0, t.get("base_risk_usd") or t.get("risk_usd") or 0
        return t["pnl"] * b / r if r else t["pnl"]
    time_exits = [t for t in closed if t.get("exit_reason") == "čas"]
    return {
        "costs": {"fees": round(fees, 2), "slippage": round(slip, 2), "funding": round(fund, 2),
                  "total": round(fees + slip + fund, 2), "gross": round(gross, 2),
                  "share_of_gross_pct": round((fees + slip + fund) / gross_wins * 100, 1) if gross_wins else None},
        "sizing_compare": {"with": round(realized, 2), "without": round(sum(base_pnl(t) for t in closed), 2),
                           "n": n},
        "time_exits": {"n": len(time_exits),
                       "avg_r": round(sum(t["r"] for t in time_exits) / len(time_exits), 2) if time_exits else None},
        "by_config": by(lambda t: t.get("config_version", "v3")),
        # verze 6 / B5: deník rozhodnutí
        "by_confidence": by(lambda t: f"{t['confidence']}/5" if t.get("confidence") else None,
                            [f"{n}/5" for n in range(1, 6)]),
        "by_plan": by(lambda t: t.get("plan") or None),
        # verze 6 / A2–A4: jak dopadly obchody, které by pravidlo zablokovalo / pustilo (stín)
        "shadow": {k: {"block": _group([t for t in closed if (t.get("shadow_rules") or {}).get(k, {}).get("ok") is False]),
                       "allow": _group([t for t in closed if (t.get("shadow_rules") or {}).get(k, {}).get("ok") is True])}
                   for k in ("A2", "A3", "A4")},
        "start": start, "equity": round(equity_now, 2), "realized": round(realized, 2),
        "unrealized": round(unreal, 2), "pnl_total": round(equity_now - start, 2),
        "pnl_pct": round((equity_now - start) / start * 100, 2) if start else None,
        "n": n, "reliable": n >= RELIABLE_N, "reliable_n": RELIABLE_N, "open": len(b["open"]),
        "wins": len(wins), "losses": len(losses),
        "winrate": round(len(wins) / n * 100, 1) if n else None,
        "avg_win": round(gross_win / len(wins), 2) if wins else None,
        "avg_loss": round(-gross_loss / len(losses), 2) if losses else None,
        "avg_r": round(sum(t["r"] for t in closed) / n, 2) if n else None,
        "sum_r": round(sum(t["r"] for t in closed), 2),
        "profit_factor": round(gross_win / gross_loss, 2) if gross_loss else (None if not wins else "∞"),
        "max_dd_usd": round(mdd_usd, 2), "max_dd_pct": round(mdd_pct, 2),
        "streak_win": sw, "streak_loss": sl,
        "avg_hold_h": round(sum(holds) / len(holds), 1) if holds else None,
        "exits": exits,
        "by_coin": by(lambda t: t["coin"]),
        "by_direction": by(lambda t: t["direction"], ["long", "short"]),
        "by_quality": by(qb, [lbl for _, _, lbl in QUALITY_BUCKETS]),
        "by_type": by(lambda t: t.get("signal_type", "zpravy"), ["zpravy", "graf"]),
        "by_hour": by(hb, [f"{lo:02d}–{hi:02d}" for lo, hi in HOUR_BUCKETS]),
        "by_reason": by(lambda t: t.get("reject_reason") or None),
        "by_source": by(lambda t: t.get("source") or None),
        "equity_curve": [[ts, v] for ts, v in eq_pts],
        "drawdown": drawdown_series(eq_pts, start),
    }


def all_results(books, now_s):
    return {k: book_results(b, now_s) for k, b in books.items()}
