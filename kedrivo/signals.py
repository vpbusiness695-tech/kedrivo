"""Návrhy vstupů (verze 2).

Pro každou minci a oba směry se spočítá skóre kvality 0–100. Návrh je platný jen když:
- se shodnou zprávy i graf (pravidla z verze 1: sentiment/zpráva, 50h průměr, RSI),
- skóre kvality je aspoň 60,
- riziko trhu není 🔴, limity nejsou vyčerpané, není pauza ani makro okno.
"""
from .config import (COINS, MIN_QUALITY, PAPER_COINS, RISK_PER_TRADE, RSI_OVERBOUGHT, RSI_OVERSOLD,
                     SENTIMENT_SIGNAL, SL_ATR_MULT, STRONG_NEWS, STRONG_NEWS_MAX_AGE_H,
                     SUGGESTION_VALID_H, TP1_EXIT_SHARE, TP1_R, TP2_R, YELLOW_SIZE_FACTOR)
from .util import num, price

DIR_CZ = {"long": "LONG 📈", "short": "SHORT 📉"}


def _clamp(x, lo=0.0, hi=1.0):
    return max(lo, min(hi, x))


def _strong_news(sent, sym, now_s, sign):
    best = None
    for e in sent["events"]:
        if sym not in e["coins"] or now_s - e["published"] > STRONG_NEWS_MAX_AGE_H * 3600:
            continue
        if not (len(e["sources"]) >= 2 or e["big"]):
            continue
        if sign * e["score"] >= STRONG_NEWS and (best is None or abs(e["score"]) > abs(best["score"])):
            best = e
    return best


def _rsi_points(rsi, sign):
    """Max 10: nejlepší je zdravý impuls ve směru obchodu (50–62), ne překoupení."""
    r = rsi if sign > 0 else 100 - rsi  # pro short zrcadlově
    if r >= 70:
        return 0.0
    if 50 <= r < 62:
        return 10.0
    if 62 <= r < 70:
        return 10 - (r - 62) * 1.1
    if 42 <= r < 50:
        return 6.0
    return 3.0


def _vol_points(atr_pct):
    """Max 10: hodinové ATR 0,35–1 % = dost pohybu na cíl, ale ne chaos."""
    if atr_pct is None:
        return 0.0
    if 0.35 <= atr_pct <= 1.0:
        return 10.0
    if atr_pct < 0.35:
        return 3 + 7 * _clamp((atr_pct - 0.15) / 0.2)
    return 10 * _clamp(1 - (atr_pct - 1.0) / 1.5)


def candidate(sym, direction, i, sent, mrisk, now_s):
    sign = 1 if direction == "long" else -1
    cs = sent["coins"][sym]
    p, sma, rsi, atr = i["price"], i["sma50"], i["rsi"], i["atr_h"]
    s_al = sign * cs["score"]
    strong = _strong_news(sent, sym, now_s, sign)
    news_ok = s_al >= SENTIMENT_SIGNAL or (strong is not None and s_al > -SENTIMENT_SIGNAL)
    trend_ok = sign * (p - sma) > 0
    rsi_ok = rsi < RSI_OVERBOUGHT if sign > 0 else rsi > RSI_OVERSOLD
    # váhy: shoda 30, sentiment 35, RSI 10, zisk:riziko 5, riziko trhu 10, volatilita 10 = 100
    dist = sign * (p - sma) / atr if atr else 0  # o kolik ATR je cena na správné straně průměru
    comps = {}
    if news_ok and trend_ok:
        comps["shoda zpráv a trendu"] = round(10 + 20 * _clamp(dist / 1.5), 1)
    elif trend_ok and s_al > 0:
        comps["shoda zpráv a trendu"] = round(5 * _clamp(dist / 1.5) + 3, 1)
    else:
        comps["shoda zpráv a trendu"] = 0.0
    comps["síla sentimentu"] = round(min(35.0, 35 * _clamp(s_al / 0.6) + (10.0 if strong else 0.0)), 1)
    comps["RSI"] = round(_rsi_points(rsi, sign), 1)
    comps["zisk : riziko"] = 5.0 if TP2_R >= 2 else 5 * TP2_R / 2
    comps["riziko trhu"] = {"green": 10.0, "yellow": 5.0, "red": 0.0}[mrisk["level"]]
    comps["volatilita"] = round(_vol_points(i.get("atr_h_pct")), 1)
    quality = round(sum(comps.values()))
    failed = []
    if not news_ok:
        failed.append(f"zprávy nepodporují {direction} (sentiment {num(cs['score'], 2, True)})")
    if not trend_ok:
        failed.append(f"cena je {'pod' if sign > 0 else 'nad'} 50h průměrem")
    if not rsi_ok:
        failed.append(f"RSI {num(rsi, 0)} je {'překoupené' if sign > 0 else 'přeprodané'}")
    if quality < MIN_QUALITY:
        failed.append(f"skóre kvality {quality} < {MIN_QUALITY}")
    return {"coin": sym, "direction": direction, "sign": sign, "quality": quality, "components": comps,
            "news_ok": news_ok, "trend_ok": trend_ok, "rsi_ok": rsi_ok, "strong_news": strong,
            "rules_ok": news_ok and trend_ok and rsi_ok, "failed": failed}


def _history(paper_book, sym, direction):
    same = [t for t in paper_book["closed"] if t["coin"] == sym and t["direction"] == direction]
    alld = [t for t in paper_book["closed"] if t["direction"] == direction]
    def st(lst):
        if not lst:
            return None
        w = sum(1 for t in lst if t["pnl"] > 0)
        return {"n": len(lst), "winrate": w / len(lst) * 100, "avg_r": sum(t["r"] for t in lst) / len(lst)}
    return {"same": st(same), "direction": st(alld)}


def build(c, i, sent, mrisk, capital, now_s, paper_book):
    """Z kandidáta udělá kompletní návrh (úrovně, velikost, důvody, platnost)."""
    sign = c["sign"]
    p, sma, rsi, atr = i["price"], i["sma50"], i["rsi"], i["atr_h"]
    sl_dist = SL_ATR_MULT * atr
    factor = YELLOW_SIZE_FACTOR if mrisk["level"] == "yellow" else 1.0
    risk_usd = capital * RISK_PER_TRADE * factor
    qty = risk_usd / sl_dist
    sym = c["coin"]
    news = [e for e in sent["events"] if sym in e["coins"] and sign * e["score"] > 0]
    news.sort(key=lambda e: (sign * e["score"] * e["weight"], e["published"]), reverse=True)
    if c["strong_news"] and c["strong_news"] not in news[:2]:
        news.insert(0, c["strong_news"])
    news = news[:2]
    cs = sent["coins"][sym]
    reasons = [
        f"sentiment {sym} {num(cs['score'], 2, True)} ({cs['n']} zpráv za 24 h)",
        f"trend: cena {price(p)} {'nad' if p > sma else 'pod'} 50h průměrem {price(sma)} ({num((p / sma - 1) * 100, 2, True)} %)",
        f"RSI 14: {num(rsi, 0)}",
        f"ATR 14 h: {price(atr)} ({num(i['atr_h_pct'], 2)} %)",
        f"riziko trhu: {mrisk['emoji']} {mrisk['label']} ({mrisk['score']}/100)",
    ]
    if sign > 0:
        inval = (f"Neplatí, pokud cena před vstupem klesne pod {price(p - sl_dist)} "
                 f"nebo se hodinová svíčka uzavře pod 50h průměrem {price(sma)}.")
    else:
        inval = (f"Neplatí, pokud cena před vstupem stoupne nad {price(p + sl_dist)} "
                 f"nebo se hodinová svíčka uzavře nad 50h průměrem {price(sma)}.")
    top_comps = sorted(c["components"].items(), key=lambda kv: kv[1], reverse=True)[:2]
    profit_tp1 = TP1_R * risk_usd * TP1_EXIT_SHARE
    profit_full = TP1_R * risk_usd * TP1_EXIT_SHARE + TP2_R * risk_usd * (1 - TP1_EXIT_SHARE)
    short_reason = "; ".join([f"„{news[0]['title'][:90]}“" if news else "sentiment", reasons[0], reasons[1].split(" (")[0], reasons[2]])
    return {
        "coin": sym, "direction": sign > 0 and "long" or "short", "quality": c["quality"],
        "components": c["components"], "why": ", ".join(f"{k} {num(v, 0)}" for k, v in top_comps),
        "entry": p, "sl": p - sign * sl_dist, "tp1": p + sign * TP1_R * sl_dist, "tp2": p + sign * TP2_R * sl_dist,
        "tp": p + sign * TP2_R * sl_dist, "sl_dist": sl_dist, "qty": qty, "notional": qty * p,
        "risk_usd": risk_usd, "profit_tp1": profit_tp1, "profit_full": profit_full, "rr": TP2_R,
        "size_factor": factor, "reasons": reasons, "reason_short": short_reason,
        "news": [{"title": n["title"], "link": n["link"], "source": n["source"], "score": n["score"],
                  "count": n["count"]} for n in news],
        "invalidation": inval, "ts": now_s, "valid_until": now_s + SUGGESTION_VALID_H * 3600,
        "history": _history(paper_book, sym, sign > 0 and "long" or "short"),
        "paper": sym in PAPER_COINS, "trend_ok": c["trend_ok"], "sma50": sma, "rsi": rsi,
    }


def evaluate(ind, sent, mrisk, now_s, capital, paper_book, limit_blocks=()):
    """Vyhodnotí všechny kandidáty.

    valid       = návrhy splňující pravidla a skóre (bez ohledu na blokace),
    market_blocks = blokace trhu (🔴 riziko, makro okno) – platí pro všechno,
    suggestions = návrhy pro mě (prázdné, když platí jakákoli blokace včetně limitů).
    """
    cands = []
    for sym in COINS:
        i = ind.get(sym, {})
        if not i.get("ok") or i.get("sma50") is None or i.get("rsi") is None or not i.get("atr_h"):
            continue
        for d in ("long", "short"):
            cands.append(candidate(sym, d, i, sent, mrisk, now_s))
    cands.sort(key=lambda c: c["quality"], reverse=True)
    market_blocks = []
    if mrisk["level"] == "red":
        market_blocks.append("riziko trhu je 🔴 vysoké" + (f" ({'; '.join(mrisk['hard_red'])})" if mrisk["hard_red"] else ""))
    if mrisk.get("macro_window"):
        market_blocks.append(f"makro událost ±30 min: {mrisk['macro_window']['nazev']}")
    blocks = market_blocks + list(limit_blocks)
    valid = [build(c, ind[c["coin"]], sent, mrisk, capital, now_s, paper_book)
             for c in cands if c["rules_ok"] and c["quality"] >= MIN_QUALITY]
    suggestions = [] if blocks else valid
    best = suggestions[0] if suggestions else None
    runner = None
    if best:
        others = [c for c in cands if not (c["coin"] == best["coin"] and c["direction"] == best["direction"])]
        runner = others[0] if others else None
    per_coin = {}
    for sym in COINS:
        cc = [c for c in cands if c["coin"] == sym]
        if not cc:
            per_coin[sym] = {"status": "nedostatek dat", "quality": None}
            continue
        top = max(cc, key=lambda c: c["quality"])
        sug = next((s for s in suggestions if s["coin"] == sym), None)
        if sug:
            status = f"NÁVRH {sug['direction'].upper()} (skóre {sug['quality']})"
        elif blocks and top["rules_ok"] and top["quality"] >= MIN_QUALITY:
            status = f"{top['direction']} by prošel, ale je blokován"
        else:
            status = f"bez návrhu – nejlepší {top['direction']} skóre {top['quality']}: " + (", ".join(top["failed"]) or "–")
        per_coin[sym] = {"status": status, "quality": top["quality"], "direction": top["direction"],
                         "components": top["components"], "failed": top["failed"], "suggestion": sug}
    return {"candidates": cands, "suggestions": suggestions, "valid": valid, "best": best, "runner": runner,
            "blocks": blocks, "market_blocks": market_blocks, "per_coin": per_coin}
