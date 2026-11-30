"""Verze 6 / B: bezpečná vylepšení postavená na výsledcích papírového účtu.

B1 váhy zdrojů zpráv · B2 ztrátové hodiny · B3 riziko krachu (Monte Carlo) · B4 srovnání s držením BTC.
Všechno jsou čisté funkce (bez sítě); stav se ukládá v __main__.
"""
import random

from .config import (HOUR_FILTER_MAX_R, HOUR_FILTER_MIN_N, MC_MIN_N, MC_RUNS, MC_SEED, MC_TRADES,
                     RISK_PER_TRADE, SOURCE_MIN_N, SOURCE_WEIGHT_MAX, SOURCE_WEIGHT_MIN, SOURCE_WEIGHT_STEP)
from .util import local

HOUR_BUCKETS = [(0, 4), (4, 8), (8, 12), (12, 16), (16, 20), (20, 24)]


def _clamp(x, lo, hi):
    return max(lo, min(hi, x))


# ------------------------------------------------------------------ B1 váhy zdrojů

def source_targets(paper_book):
    """Cílová váha zdroje = 1 + průměrné R / 2 (jen zdroje s aspoň SOURCE_MIN_N uzavřenými obchody)."""
    groups = {}
    for t in paper_book.get("closed", []):
        src = t.get("news_source")
        if src:
            groups.setdefault(src, []).append(t["r"])
    out = {}
    for src, rs in groups.items():
        n = len(rs)
        avg = sum(rs) / n
        target = _clamp(1 + avg / 2, SOURCE_WEIGHT_MIN, SOURCE_WEIGHT_MAX) if n >= SOURCE_MIN_N else 1.0
        out[src] = {"n": n, "avg_r": round(avg, 3), "target": round(target, 3)}
    return out


def update_source_weights(store, paper_book, day_key):
    """Přepočet jednou denně; váha se k cíli posune nejvýš o SOURCE_WEIGHT_STEP (žádné skoky)."""
    store.setdefault("sources", {})
    if store.get("day") == day_key:
        return store
    for src, st in source_targets(paper_book).items():
        cur = store["sources"].get(src, {}).get("weight", 1.0)
        step = _clamp(st["target"] - cur, -SOURCE_WEIGHT_STEP, SOURCE_WEIGHT_STEP)
        store["sources"][src] = {**st, "weight": round(_clamp(cur + step, SOURCE_WEIGHT_MIN, SOURCE_WEIGHT_MAX), 3)}
    store["day"] = day_key
    return store


def weights_map(store):
    return {k: v["weight"] for k, v in (store or {}).get("sources", {}).items()}


# ------------------------------------------------------------------ B2 ztrátové hodiny

def hour_key(ts):
    d = local(ts)
    if d.weekday() >= 5:
        return "víkend"
    return next(f"{lo:02d}–{hi:02d}" for lo, hi in HOUR_BUCKETS if lo <= d.hour < hi)


def hour_stats(paper_book):
    groups = {}
    for t in paper_book.get("closed", []):
        groups.setdefault(hour_key(t["entry_ts"]), []).append(t["r"])
    keys = [f"{lo:02d}–{hi:02d}" for lo, hi in HOUR_BUCKETS] + ["víkend"]
    out = []
    for k in keys:
        rs = groups.get(k, [])
        avg = sum(rs) / len(rs) if rs else None
        blocked = len(rs) >= HOUR_FILTER_MIN_N and avg is not None and avg < HOUR_FILTER_MAX_R
        out.append({"key": k, "n": len(rs), "avg_r": None if avg is None else round(avg, 3), "blocked": blocked})
    return out


def blocked_hours(paper_book):
    return {x["key"] for x in hour_stats(paper_book) if x["blocked"]}


# ------------------------------------------------------------------ B3 riziko krachu

def monte_carlo(rs, risk=RISK_PER_TRADE, runs=MC_RUNS, n_trades=MC_TRADES, seed=MC_SEED):
    """Z R uzavřených obchodů vylosuje (s vracením) n_trades obchodů, runs×. Kapitál se násobí (1 + riziko × R)."""
    rng = random.Random(seed)
    finals, dd20, dd50 = [], 0, 0
    fan_steps = list(range(0, n_trades + 1, 5))
    paths = {s: [] for s in fan_steps}
    for _ in range(runs):
        eq, peak, mdd = 1.0, 1.0, 0.0
        paths[0].append(1.0)
        for i in range(1, n_trades + 1):
            eq *= max(0.0, 1 + risk * rng.choice(rs))
            peak = max(peak, eq)
            mdd = max(mdd, (peak - eq) / peak if peak else 1.0)
            if i in paths:
                paths[i].append(eq)
        finals.append(eq)
        dd20 += mdd >= 0.2
        dd50 += mdd >= 0.5

    def pct(vals, p):
        s = sorted(vals)
        return s[min(len(s) - 1, int(p / 100 * len(s)))]
    return {
        "risk": risk, "runs": runs, "trades": n_trades,
        "p_dd20": round(dd20 / runs * 100, 1), "p_dd50": round(dd50 / runs * 100, 1),
        "median": round((pct(finals, 50) - 1) * 100, 1), "p5": round((pct(finals, 5) - 1) * 100, 1),
        "fan": [[s, round(pct(paths[s], 5), 4), round(pct(paths[s], 50), 4), round(pct(paths[s], 95), 4)]
                for s in fan_steps],
    }


def risk_of_ruin(paper_book, risks=(0.01, None, 0.03)):
    rs = [t["r"] for t in paper_book.get("closed", []) if t.get("r") is not None]
    if len(rs) < MC_MIN_N:
        return {"enough": False, "n": len(rs), "min_n": MC_MIN_N}
    out = []
    for r in risks:
        out.append(monte_carlo(rs, RISK_PER_TRADE if r is None else r))
    return {"enough": True, "n": len(rs), "min_n": MC_MIN_N, "variants": out, "current_risk": RISK_PER_TRADE}


# ------------------------------------------------------------------ B4 držení BTC

def _price_at(series, ts):
    best = None
    for t, p in series:
        if t <= ts:
            best = p
        else:
            break
    return best if best is not None else (series[0][1] if series else None)


def btc_hold(book, btc_series, now_s=None, now_price=None):
    """Kolik by vydělalo držení BTC za startovní kapitál od začátku účtu + křivka pro graf."""
    eq = book.get("equity", [])
    if not eq or not btc_series:
        return None
    t0 = eq[0][0]
    p0 = _price_at(btc_series, t0)
    pn = now_price or btc_series[-1][1]
    if not p0:
        return None
    cap = book["start_capital"]
    hold_pnl = cap * (pn / p0 - 1)
    acc_pnl = (eq[-1][1] if eq else cap) - cap
    curve = [[ts, round(cap * (_price_at(btc_series, ts) or p0) / p0, 2)] for ts, _ in eq]
    if now_s:
        curve.append([now_s, round(cap * pn / p0, 2)])
    diff_pct = (acc_pnl - hold_pnl) / cap * 100 if cap else 0
    return {"since": t0, "btc_start": p0, "btc_now": pn, "hold_pnl": round(hold_pnl, 2),
            "hold_pct": round((pn / p0 - 1) * 100, 2), "account_pnl": round(acc_pnl, 2),
            "diff_pct": round(diff_pct, 2), "curve": curve}
