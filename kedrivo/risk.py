"""Skóre rizika trhu a limity účtu."""
from datetime import datetime, timedelta

from . import storage
from .config import (DAILY_LOSS_LIMIT, LOSS_STREAK, LOSS_STREAK_PAUSE_H, MACRO_RED_WINDOW_H,
                     MACRO_WATCH_H, MAX_OPEN_TRADES, PAPER_COINS, RISK_RED_FROM,
                     RISK_YELLOW_FROM, STRONG_NEGATIVE_SENTIMENT, SUDDEN_MOVE_PCT,
                     WEEKLY_LOSS_LIMIT)
from .util import TZ, from_ts, num

LEVELS = {
    "green": {"emoji": "🟢", "label": "Nízké", "popis": "klidný trh, neutrální až pozitivní zprávy"},
    "yellow": {"emoji": "🟡", "label": "Střední", "popis": "zvýšená volatilita nebo smíšené zprávy – poloviční pozice"},
    "red": {"emoji": "🔴", "label": "Vysoké", "popis": "prudký pohyb, silně negativní zprávy nebo makro událost – žádné nové obchody"},
}


def _clamp(x, lo=0.0, hi=1.0):
    return max(lo, min(hi, x))


def macro_events(now_s):
    cal = storage.load("makro_kalendar.json", {"udalosti": []})
    out = []
    for e in cal.get("udalosti", []):
        try:
            t = int(datetime.fromisoformat(e["cas"].replace("Z", "+00:00")).timestamp())
        except (KeyError, ValueError):
            continue
        hours = (t - now_s) / 3600
        if -MACRO_RED_WINDOW_H <= hours <= 24 * 14:
            out.append({"nazev": e.get("nazev", "Makro událost"), "ts": t, "hodin": round(hours, 1)})
    return sorted(out, key=lambda x: x["ts"])


def market_risk(ind, sent, now_s):
    comps = []
    hard_red = []

    # 1) hodinová volatilita za posledních 14 h proti běžnému stavu za 30 dní – BTC a ETH
    ratios = []
    for sym in PAPER_COINS:
        i = ind.get(sym, {})
        if i.get("move_h_pct") and i.get("move_h_base_pct"):
            ratios.append(i["move_h_pct"] / i["move_h_base_pct"])
    r = sum(ratios) / len(ratios) if ratios else 1.0
    atr_txt = ", ".join(f"{s} {num(ind[s]['atr_h_pct'])} %" for s in PAPER_COINS if ind.get(s, {}).get("atr_h_pct"))
    p = 25 * _clamp((r - 1.0) / (2.5 - 1.0))
    comps.append({"nazev": "Volatilita za poslední hodiny (14 h)", "body": round(p, 1), "max": 25,
                  "hodnota": f"{num(r)}× běžné úrovně (ATR {atr_txt})",
                  "popis": "Průměrný hodinový pohyb BTC/ETH za 14 h dělený průměrem za 30 dní; 1× = normál, 2,5× a víc = bouře."})

    # 2) denní volatilita (ATR 14 dní)
    d = [ind[s]["atr_d_pct"] for s in PAPER_COINS if ind.get(s, {}).get("atr_d_pct")]
    dv = sum(d) / len(d) if d else 0
    p = 20 * _clamp((dv - 2.0) / (6.0 - 2.0))
    comps.append({"nazev": "Volatilita za poslední dny (ATR 14 dní)", "body": round(p, 1), "max": 20,
                  "hodnota": f"{num(dv)} % ceny",
                  "popis": "Průměrný denní rozsah BTC/ETH v % ceny; 2 % = klid, 6 % a víc = bouře."})

    # 3) sentiment zpráv
    s = sent["overall"]
    mixed = sent.get("pos_share", 0) >= 0.35 and sent.get("neg_share", 0) >= 0.35
    p = 20 * _clamp(-s / 0.6) + (5 if mixed else 0)
    comps.append({"nazev": "Sentiment zpráv", "body": round(p, 1), "max": 25,
                  "hodnota": f"{num(s, 2, True)} z {sent['n']} událostí (kladné {sent.get('pos_share', 0)*100:.0f} %, záporné {sent.get('neg_share', 0)*100:.0f} %)"
                             + (" – smíšené" if mixed else ""),
                  "popis": "Negativní nálada zvyšuje riziko; smíšené zprávy (aspoň 35 % silně kladných i záporných) přidají 5 bodů."})
    if s <= STRONG_NEGATIVE_SENTIMENT and sent["n"] >= 3:
        hard_red.append(f"silně negativní zprávy ({num(s, 2, True)})")

    # 4) náhlé pohyby ceny
    moves = {sym: abs(i["change1h"]) for sym, i in ind.items() if i.get("change1h") is not None}
    mx_sym = max(moves, key=moves.get) if moves else None
    mx = moves.get(mx_sym, 0)
    p = 20 * _clamp(mx / SUDDEN_MOVE_PCT)
    comps.append({"nazev": "Náhlý pohyb ceny (1 h)", "body": round(p, 1), "max": 20,
                  "hodnota": f"{num(mx)} % ({mx_sym})" if mx_sym else "–",
                  "popis": f"Největší hodinová změna z 5 mincí; nad {SUDDEN_MOVE_PCT:.0f} % u BTC/ETH = vysoké riziko."})
    for sym in PAPER_COINS:
        if moves.get(sym, 0) >= SUDDEN_MOVE_PCT:
            hard_red.append(f"prudký pohyb {sym} {num(ind[sym]['change1h'], 1, True)} % za hodinu")

    # 5) makro události
    events = macro_events(now_s)
    nxt = next((e for e in events if e["hodin"] >= -MACRO_RED_WINDOW_H), None)
    p = 0.0
    val = "žádná do 14 dní"
    if nxt:
        h = nxt["hodin"]
        val = f"{nxt['nazev']} za {num(h, 0)} h" if h >= 0 else f"{nxt['nazev']} právě proběhla"
        if abs(h) <= MACRO_RED_WINDOW_H:
            p = 20
            hard_red.append(f"makro událost: {nxt['nazev']}")
        elif h <= 6:
            p = 15
        elif h <= 24:
            p = 10
        elif h <= MACRO_WATCH_H:
            p = 5
    comps.append({"nazev": "Blížící se makro událost", "body": p, "max": 20, "hodnota": val,
                  "popis": "Fed (FOMC) a inflace CPI z data/makro_kalendar.json; ±2 h kolem události = vysoké riziko."})
    # makro zprávy v posledních 3 hodinách s výrazným skóre
    hot_macro = [e for e in sent["events"] if e["macro"] and abs(e["score"]) >= 0.5 and e["count"] >= 2
                 and now_s - e["published"] <= 3 * 3600]
    if hot_macro and p < 10:
        comps[-1]["body"] = 10
        comps[-1]["hodnota"] += f"; silná makro zpráva: {hot_macro[0]['title'][:80]}"

    score = min(100, round(sum(c["body"] for c in comps)))
    if hard_red or score >= RISK_RED_FROM:
        level = "red"
    elif score >= RISK_YELLOW_FROM:
        level = "yellow"
    else:
        level = "green"
    return {"score": score, "level": level, **LEVELS[level], "components": comps,
            "hard_red": hard_red, "macro": events[:6]}


def _day_start(now_s):
    d = from_ts(now_s).astimezone(TZ)
    return int(d.replace(hour=0, minute=0, second=0, microsecond=0).timestamp())


def _week_start(now_s):
    d = from_ts(now_s).astimezone(TZ)
    d = d.replace(hour=0, minute=0, second=0, microsecond=0) - timedelta(days=d.weekday())
    return int(d.timestamp())


def account_limits(paper, now_s):
    """Stav limitů účtu: denní/týdenní ztráta, série ztrát, počet otevřených obchodů."""
    closed = paper["closed"]
    start = paper["start_capital"]
    realized = sum(t["pnl"] for t in closed)
    capital = start + realized
    day0, week0 = _day_start(now_s), _week_start(now_s)
    pnl_day = sum(t["pnl"] for t in closed if t["exit_ts"] >= day0)
    pnl_week = sum(t["pnl"] for t in closed if t["exit_ts"] >= week0)
    cap_day0 = capital - pnl_day
    cap_week0 = capital - pnl_week
    day_lim = cap_day0 * DAILY_LOSS_LIMIT
    week_lim = cap_week0 * WEEKLY_LOSS_LIMIT

    # série ztrát od posledního resetu
    streak = 0
    for t in sorted(closed, key=lambda x: x["exit_ts"], reverse=True):
        if t["exit_ts"] <= paper.get("streak_reset", 0):
            break
        if t["pnl"] < 0:
            streak += 1
        else:
            break
    if streak >= LOSS_STREAK:
        last_loss = max(t["exit_ts"] for t in closed)
        paper["pause_until"] = last_loss + LOSS_STREAK_PAUSE_H * 3600
        paper["streak_reset"] = last_loss
        streak = 0
    pause_until = paper.get("pause_until", 0)

    day_hit = pnl_day <= -day_lim
    week_hit = pnl_week <= -week_lim
    pause = pause_until > now_s
    blocks = []
    if day_hit:
        blocks.append(f"denní limit ztráty {DAILY_LOSS_LIMIT*100:.0f} % vyčerpán – stop do zítřka")
    if week_hit:
        blocks.append(f"týdenní limit ztráty {WEEKLY_LOSS_LIMIT*100:.0f} % vyčerpán – pauza do pondělí")
    if pause:
        blocks.append(f"pauza po {LOSS_STREAK} ztrátách v řadě")
    return {
        "capital": capital, "realized": realized,
        "pnl_day": pnl_day, "pnl_week": pnl_week,
        "day_limit": day_lim, "week_limit": week_lim,
        "day_used_pct": max(0.0, -pnl_day) / day_lim * 100 if day_lim else 0,
        "week_used_pct": max(0.0, -pnl_week) / week_lim * 100 if week_lim else 0,
        "streak": streak, "streak_max": LOSS_STREAK,
        "pause_until": pause_until if pause else None,
        "open": len(paper["open"]), "open_max": MAX_OPEN_TRADES,
        "day_hit": day_hit, "week_hit": week_hit, "pause": pause,
        "blocks": blocks, "trading_allowed": not blocks,
    }
