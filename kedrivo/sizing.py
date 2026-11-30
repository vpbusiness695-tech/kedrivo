"""Velikost pozice (verze 4): dávkování podle šance a náklady.

Pořadí výpočtu rizika návrhu:
  základ = kapitál × RISK_PER_TRADE
  × faktor rizika trhu (zelená 1, žlutá YELLOW_SIZE_FACTOR, červená 0)
  × faktor kvality (quality_factor)
  → strop MAX_RISK_PER_TRADE × kapitál
  → potom signals.apply_portfolio() (korelace, celkové riziko, MIN_SIZE_SHARE).

Faktor kvality:
- fáze A (pásmo má < CALIBRATION_MIN_N uzavřených papírových obchodů): tabulka QUALITY_SIZE_TABLE,
  nikdy víc než 1,0 – skóre zatím není ověřená šance,
- fáze B (aspoň CALIBRATION_MIN_N obchodů): čtvrtinový Kelly z DOLNÍ hranice Wilsonova intervalu
  úspěšnosti, omezený na [QUALITY_FACTOR_MIN, QUALITY_FACTOR_MAX]; ztrátové pásmo (f ≤ 0) → 0.
Kalibrace se počítá jen z papírového účtu. Návrhy „jen z grafu“ mají vlastní statistiku.
"""
import math

from .config import (CALIBRATION_FAIL_STREAK, CALIBRATION_MIN_N, CALIBRATION_WINDOW, CALIBRATION_Z,
                     DRAWDOWN_NO_UPSIZE, FEE_RATE, KELLY_FRACTION, MAX_RISK_PER_TRADE, QUALITY_BUCKETS,
                     QUALITY_FACTOR_MAX, QUALITY_FACTOR_MIN, QUALITY_SIZE_TABLE, RISK_PER_TRADE, SLIPPAGE_RATE,
                     YELLOW_SIZE_FACTOR)

COST_RATE = FEE_RATE + SLIPPAGE_RATE  # náklady na jednu stranu obchodu (podíl z hodnoty)


# ------------------------------------------------------------------ pomocné

def bucket(quality):
    if quality is None:
        return None
    return next((lbl for lo, hi, lbl in QUALITY_BUCKETS if lo <= quality <= hi), None)


def group_key(quality, signal_type="zpravy"):
    """Skupina pro kalibraci: pásmo skóre, u návrhů „jen z grafu“ zvlášť („graf 70–79“)."""
    b = bucket(quality)
    if b is None:
        return None
    return f"graf {b}" if signal_type == "graf" else b


def wilson_lower(wins, n, z=CALIBRATION_Z):
    """Dolní hranice Wilsonova intervalu úspěšnosti (0–1)."""
    if n <= 0:
        return None
    p = wins / n
    den = 1 + z * z / n
    centre = p + z * z / (2 * n)
    margin = z * math.sqrt(p * (1 - p) / n + z * z / (4 * n * n))
    return max(0.0, (centre - margin) / den)


def wilson_upper(wins, n, z=CALIBRATION_Z):
    if n <= 0:
        return None
    p = wins / n
    den = 1 + z * z / n
    centre = p + z * z / (2 * n)
    margin = z * math.sqrt(p * (1 - p) / n + z * z / (4 * n * n))
    return min(1.0, (centre + margin) / den)


def qty_for_risk(risk_usd, entry, sl, costs=True):
    """Velikost tak, aby ztráta na stop-lossu VČETNĚ nákladů (vstup + výstup) byla risk_usd."""
    dist = abs(entry - sl)
    per_unit = dist + ((entry + sl) * COST_RATE if costs else 0.0)
    return risk_usd / per_unit if per_unit > 0 else 0.0


# ------------------------------------------------------------------ kalibrace

def _stats(trades):
    n = len(trades)
    wins = [t for t in trades if t["pnl"] > 0]
    losses = [t for t in trades if t["pnl"] <= 0]
    winrate = len(wins) / n if n else None
    avg_win_r = sum(t["r"] for t in wins) / len(wins) if wins else None
    avg_loss_r = -sum(t["r"] for t in losses) / len(losses) if losses else None
    return {"n": n, "wins": len(wins), "winrate": winrate, "w_low": wilson_lower(len(wins), n),
            "avg_win_r": avg_win_r, "avg_loss_r": avg_loss_r,
            "avg_r": sum(t["r"] for t in trades) / n if n else None}


def kelly(w_low, avg_win_r, avg_loss_r):
    """f = W − (1 − W) / B, B = průměrný zisk výherního / průměrná ztráta prohraného (v R)."""
    if w_low is None:
        return None
    if not avg_loss_r:
        return None if avg_win_r is None else w_low  # bez ztrát nelze B spočítat
    if not avg_win_r:
        return -1.0
    b = avg_win_r / avg_loss_r
    return w_low - (1 - w_low) / b


def calibrate(paper_book, state=None):
    """Statistiky a faktor pro každé pásmo (a pro návrhy „jen z grafu“ zvlášť).

    state (data/kalibrace.json) drží fázi pásma, počítadlo ztrátových přepočtů a vynucený návrat do A.
    Vrací (tabulka, události) – události jsou přechody A↔B pro Telegram.
    """
    state = state if state is not None else {}
    groups = {}
    for t in sorted(paper_book.get("closed", []), key=lambda x: x.get("exit_ts", 0)):
        k = group_key(t.get("quality"), t.get("signal_type", "zpravy"))
        if k:
            groups.setdefault(k, []).append(t)
    events = []
    table = {}
    keys = [lbl for _, _, lbl in QUALITY_BUCKETS] + [f"graf {lbl}" for _, _, lbl in QUALITY_BUCKETS]
    for k in keys:
        trades = groups.get(k, [])[-CALIBRATION_WINDOW:]
        st = _stats(trades)
        lbl = k.replace("graf ", "")
        is_graf = k.startswith("graf ")
        table_factor = QUALITY_SIZE_TABLE.get(lbl, 1.0)
        if is_graf:
            table_factor = min(table_factor, 1.0)
        gs = state.setdefault(k, {"phase": "A", "neg_streak": 0, "forced_a": False})
        f = kelly(st["w_low"], st["avg_win_r"], st["avg_loss_r"]) if st["n"] >= CALIBRATION_MIN_N else None
        prev_phase = gs["phase"]
        phase, factor, why = "A", min(table_factor, 1.0), ""
        if st["n"] >= CALIBRATION_MIN_N and f is not None:
            if f <= 0:
                gs["neg_streak"] = gs.get("neg_streak", 0) + 1
            else:
                gs["neg_streak"] = 0
                gs["forced_a"] = False
            if gs["neg_streak"] >= CALIBRATION_FAIL_STREAK:
                gs["forced_a"] = True
            if gs.get("forced_a"):
                why = f"pásmo vráceno do fáze A (ztrátové {gs['neg_streak']}× po sobě)"
            else:
                phase = "B"
                if f <= 0:
                    factor = 0.0
                    why = f"pásmo skóre {lbl} je ztrátové"
                else:
                    factor = KELLY_FRACTION * f / RISK_PER_TRADE
                    factor = max(QUALITY_FACTOR_MIN, min(QUALITY_FACTOR_MAX, factor))
                    why = f"ověřeno: úspěšnost ≥ {st['w_low'] * 100:.0f} % z {st['n']} obchodů"
        else:
            why = f"zatím neověřeno – {st['n']}/{CALIBRATION_MIN_N} obchodů"
        if phase != prev_phase:
            if phase == "B":
                events.append(("B", k, f"Pásmo {k} je kalibrované: úspěšnost ≥ {st['w_low'] * 100:.0f} % "
                                       f"({st['n']} obchodů), faktor {factor:.2f}."))
            else:
                events.append(("A", k, f"Pásmo {k} se vrací do fáze A: {why}. Velikost podle tabulky ({table_factor:.1f}×)."))
        gs["phase"] = phase
        table[k] = {"key": k, "bucket": lbl, "signal_type": "graf" if is_graf else "zpravy", "phase": phase,
                    "factor": round(factor, 3), "n": st["n"], "min_n": CALIBRATION_MIN_N,
                    "winrate": None if st["winrate"] is None else round(st["winrate"] * 100, 1),
                    "winrate_low": None if st["w_low"] is None else round(st["w_low"] * 100, 1),
                    "winrate_high": None if not st["n"] else round(wilson_upper(st["wins"], st["n"]) * 100, 1),
                    "avg_r": None if st["avg_r"] is None else round(st["avg_r"], 2),
                    "avg_win_r": st["avg_win_r"], "avg_loss_r": st["avg_loss_r"],
                    "kelly": None if f is None else round(f, 4), "why": why}
    return table, events


def guard_active(paper_book, limits=None, equity=None):
    """Ochrana po sérii ztrát nebo v propadu > DRAWDOWN_NO_UPSIZE → faktor kvality max 1,0."""
    if limits and limits.get("pause"):
        return "pauza po sérii ztrát"
    start = paper_book.get("start_capital", 0)
    eq = [v for _, v in paper_book.get("equity", [])]
    if equity is not None:
        eq.append(equity)
    if eq:
        peak = max([start] + eq)
        cur = eq[-1]
        if peak and (peak - cur) / peak > DRAWDOWN_NO_UPSIZE:
            return f"propad {(peak - cur) / peak * 100:.1f} % od maxima"
    return None


def quality_factor(quality, paper_book=None, signal_type="zpravy", table=None, guard=None):
    """Faktor kvality pro návrh: {"factor", "phase", "bucket", "n", "winrate", "winrate_low", "kelly", "why"}."""
    if table is None:
        table, _ = calibrate(paper_book or {"closed": []})
    k = group_key(quality, signal_type)
    row = table.get(k) if k else None
    if row is None:
        return {"factor": 1.0, "phase": "A", "bucket": bucket(quality) or "–", "n": 0, "winrate": None,
                "winrate_low": None, "kelly": None, "why": "pásmo bez kalibrace"}
    out = {"factor": row["factor"], "phase": row["phase"], "bucket": row["bucket"], "n": row["n"],
           "winrate": row["winrate"], "winrate_low": row["winrate_low"], "kelly": row["kelly"], "why": row["why"],
           "signal_type": signal_type, "min_n": CALIBRATION_MIN_N}
    if guard and out["factor"] > 1.0:
        out["factor"] = 1.0
        out["why"] += f"; omezeno na 100 % ({guard})"
    return out


def market_factor(level):
    return {"green": 1.0, "yellow": YELLOW_SIZE_FACTOR, "red": 0.0}.get(level, 1.0)


def risk_for(capital, level, qf):
    """Riziko v $ podle pořadí z kedrivo-v4.md (bez korelace – ta je v apply_portfolio)."""
    base = capital * RISK_PER_TRADE
    r = base * market_factor(level) * qf
    return min(r, capital * MAX_RISK_PER_TRADE), base


def size_line(s):
    """Řádek „Velikost: X % (…)“ pro Telegram – spojuje faktor kvality, riziko trhu a korelaci."""
    q = s.get("sizing") or {}
    base = s.get("normal_risk_usd") or 0
    pct = s["risk_usd"] / base * 100 if base else 100
    parts = []
    if q:
        if q.get("phase") == "B":
            parts.append(f"skóre {q['bucket']}, ověřeno: úspěšnost ≥ {q['winrate_low']:.0f} % z {q['n']} obchodů"
                         if q.get("winrate_low") is not None else f"skóre {q['bucket']}, {q.get('why', '')}")
        else:
            parts.append(f"skóre {q['bucket']}, zatím neověřeno – {q['n']}/{q.get('min_n', 50)} obchodů")
        if "omezeno" in q.get("why", ""):
            parts.append(q["why"].split("; ")[-1])
    if s.get("market_factor", 1.0) < 1:
        parts.append(f"střední riziko trhu ×{s['market_factor']:g}".replace(".", ","))
    pf = s.get("portfolio") or {}
    if pf.get("same_dir"):
        parts.append("korelace s " + ", ".join(pf["same_dir"]))
    if s.get("capped"):
        parts.append(f"strop {MAX_RISK_PER_TRADE * 100:g} % na obchod".replace(".", ","))
    return f"{pct:.0f} % ({'; '.join(parts)})" if parts else f"{pct:.0f} %"
