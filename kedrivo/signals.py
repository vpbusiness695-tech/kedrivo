"""Návrhy vstupů (verze 2, upraveno ve verzi 3).

Pro každou minci a oba směry se spočítá skóre kvality 0–100. Návrh je platný jen když:
- se shodnou zprávy i graf (pravidla z verze 1: sentiment/zpráva, 50h průměr, RSI),
- skóre kvality je aspoň 60,
- riziko trhu není 🔴, limity nejsou vyčerpané, není pauza ani makro okno.

Verze 3:
- sentiment mince se plně počítá až od MIN_NEWS_COUNT zpráv, pod tím se škáluje,
- mrtvá zóna: |sentiment| < SENTIMENT_DEADZONE bez silné zprávy = návrh „jen graf“ (vyšší práh),
- zprávy o incidentu jednoho projektu mají jen INCIDENT_WEIGHT (viz sentiment.relevance),
- korelace a celkové riziko účtu: apply_portfolio().
"""
from .config import (COINS, CORRELATED_SIZE_FACTOR, MAX_NOTIONAL_MULT, MAX_TOTAL_RISK, MIN_NEWS_COUNT,
                     MIN_QUALITY, MIN_QUALITY_CHART_ONLY, MIN_SIZE_SHARE, PAPER_COINS, RISK_PER_TRADE,
                     RSI_OVERBOUGHT, RSI_OVERSOLD, SENTIMENT_DEADZONE, SENTIMENT_SIGNAL, SL_ATR_MULT,
                     STRONG_NEWS, STRONG_NEWS_MAX_AGE_H, SUGGESTION_VALID_H, TP1_EXIT_SHARE, TP1_R, TP2_R,
                     YELLOW_SIZE_FACTOR)
from . import sizing
from .config import CONFIG_VERSION, MAX_RISK_PER_TRADE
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
        eff = e["score"] * e.get("relevance", 1.0)  # incident jednoho projektu není silná zpráva o minci
        if sign * eff >= STRONG_NEWS and (best is None or abs(e["score"]) > abs(best["score"])):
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
    sent_pts = min(35.0, 35 * _clamp(s_al / 0.6) + (10.0 if strong else 0.0))
    if cs["n"] < MIN_NEWS_COUNT and not strong:
        sent_pts *= cs["n"] / MIN_NEWS_COUNT  # málo zpráv = slabý důkaz
    chart_only = abs(cs["score"]) < SENTIMENT_DEADZONE and strong is None
    if chart_only:
        # verze 5: návrh „jen z grafu“ má vlastní skóre 0–100 jen z grafových složek (dřív strop 35 bodů
        # → takový návrh nemohl nikdy vzniknout). Klíče zůstávají stejné kvůli tabulkám na webu:
        # trend (vzdálenost od 50h průměru v ATR) 40, sentiment 0, RSI 20, zisk:riziko 10, riziko trhu 15,
        # volatilita 15.
        comps["shoda zpráv a trendu"] = round(40 * _clamp(dist / 2.0), 1) if trend_ok else 0.0
        comps["síla sentimentu"] = 0.0
        comps["RSI"] = round(_rsi_points(rsi, sign) * 2, 1)
        comps["zisk : riziko"] = 10.0 if TP2_R >= 2 else 10 * TP2_R / 2
        comps["riziko trhu"] = {"green": 15.0, "yellow": 7.5, "red": 0.0}[mrisk["level"]]
        comps["volatilita"] = round(_vol_points(i.get("atr_h_pct")) * 1.5, 1)
    else:
        comps["síla sentimentu"] = round(sent_pts, 1)
        comps["RSI"] = round(_rsi_points(rsi, sign), 1)
        comps["zisk : riziko"] = 5.0 if TP2_R >= 2 else 5 * TP2_R / 2
        comps["riziko trhu"] = {"green": 10.0, "yellow": 5.0, "red": 0.0}[mrisk["level"]]
        comps["volatilita"] = round(_vol_points(i.get("atr_h_pct")), 1)
    quality = round(sum(comps.values()))
    signal_type = "graf" if chart_only else "zpravy"
    min_q = MIN_QUALITY_CHART_ONLY if chart_only else MIN_QUALITY
    if chart_only:
        news_ok = s_al > -SENTIMENT_SIGNAL  # bez zpráv stačí, že zprávy nejdou proti
    failed = []
    if not news_ok:
        failed.append(f"zprávy nepodporují {direction} (sentiment {num(cs['score'], 2, True)})")
    if not trend_ok:
        failed.append(f"cena je {'pod' if sign > 0 else 'nad'} 50h průměrem")
    if not rsi_ok:
        failed.append(f"RSI {num(rsi, 0)} je {'překoupené' if sign > 0 else 'přeprodané'}")
    if quality < min_q:
        failed.append(f"skóre kvality {quality} < {min_q}" + (" (návrh jen z grafu)" if chart_only else ""))
    if cs["n"] < MIN_NEWS_COUNT and not strong and not chart_only and quality < min_q:
        failed.append(f"jen {cs['n']} zpráv za 24 h (plná váha od {MIN_NEWS_COUNT})")
    return {"coin": sym, "direction": direction, "sign": sign, "quality": quality, "components": comps,
            "news_ok": news_ok, "trend_ok": trend_ok, "rsi_ok": rsi_ok, "strong_news": strong,
            "rules_ok": news_ok and trend_ok and rsi_ok, "failed": failed,
            "signal_type": signal_type, "min_quality": min_q}


def _history(paper_book, sym, direction):
    same = [t for t in paper_book["closed"] if t["coin"] == sym and t["direction"] == direction]
    alld = [t for t in paper_book["closed"] if t["direction"] == direction]
    def st(lst):
        if not lst:
            return None
        w = sum(1 for t in lst if t["pnl"] > 0)
        return {"n": len(lst), "winrate": w / len(lst) * 100, "avg_r": sum(t["r"] for t in lst) / len(lst)}
    return {"same": st(same), "direction": st(alld)}


def build(c, i, sent, mrisk, capital, now_s, paper_book, table=None, guard=None):
    """Z kandidáta udělá kompletní návrh (úrovně, velikost, důvody, platnost).

    Verze 4: velikost = kapitál × RISK_PER_TRADE × riziko trhu × faktor kvality, strop MAX_RISK_PER_TRADE,
    počet kusů tak, aby ztráta na stop-lossu VČETNĚ poplatků a skluzu odpovídala riziku v $.
    """
    sign = c["sign"]
    p, sma, rsi, atr = i["price"], i["sma50"], i["rsi"], i["atr_h"]
    sl_dist = SL_ATR_MULT * atr
    factor = sizing.market_factor(mrisk["level"])
    qf = sizing.quality_factor(c["quality"], paper_book, c.get("signal_type", "zpravy"), table, guard)
    risk_usd, normal = sizing.risk_for(capital, mrisk["level"], qf["factor"])
    capped = normal * factor * qf["factor"] > capital * MAX_RISK_PER_TRADE + 1e-9
    base_risk = min(normal * factor, capital * MAX_RISK_PER_TRADE)  # riziko bez faktoru kvality
    qty = sizing.qty_for_risk(risk_usd, p, p - sign * sl_dist)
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
        "signal_type": c.get("signal_type", "zpravy"), "atr": atr, "base_risk_usd": base_risk,
        "normal_risk_usd": normal, "market_factor": factor, "quality_factor": qf["factor"], "sizing": qf,
        "sizing_phase": qf["phase"], "capped": capped, "config_version": CONFIG_VERSION,
        "news_source": news[0]["source"] if news else None, "news_title": news[0]["title"] if news else None,
    }


def evaluate(ind, sent, mrisk, now_s, capital, paper_book, limit_blocks=(), table=None, guard=None, rctx=None,
             paused=None):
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
    valid = []
    for c in cands:
        if not (c["rules_ok"] and c["quality"] >= c.get("min_quality", MIN_QUALITY)):
            continue
        if paused and c["coin"] in paused:
            # ruční pozastavení mince (config.COIN_PAUSE) – jen živý běh, zpětný test ho nepoužívá
            from datetime import datetime
            from zoneinfo import ZoneInfo
            from .config import TIMEZONE
            do = datetime.fromtimestamp(paused[c["coin"]], ZoneInfo(TIMEZONE)).strftime("%-d. %-m. %H:%M")
            c["failed"].append(f"mince ručně pozastavena do {do}")
            c["rules_ok"] = False
            continue
        s = build(c, ind[c["coin"]], sent, mrisk, capital, now_s, paper_book, table, guard)
        if rctx is not None:
            # verze 6 / A2, A3: jak by pravidla rozhodla (ve stínu); zapnuté pravidlo návrh zablokuje
            from . import rules
            s["shadow_rules"] = rules.check(s, rctx, now_s)
            blocked = rules.blocking(s["shadow_rules"])
            if blocked:
                c["failed"].extend(blocked)
                c["rules_ok"] = False
                continue
        if s["quality_factor"] <= 0 and mrisk["level"] != "red":
            # verze 4: kalibrované pásmo dlouhodobě prodělává → návrh se nedá
            c["failed"].append(s["sizing"]["why"])
            c["rules_ok"] = False
            continue
        valid.append(s)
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
        elif blocks and top["rules_ok"] and top["quality"] >= top.get("min_quality", MIN_QUALITY):
            status = f"{top['direction']} by prošel, ale je blokován"
        else:
            status = f"bez návrhu – nejlepší {top['direction']} skóre {top['quality']}: " + (", ".join(top["failed"]) or "–")
        per_coin[sym] = {"status": status, "quality": top["quality"], "direction": top["direction"],
                         "components": top["components"], "failed": top["failed"], "suggestion": sug}
    return {"candidates": cands, "suggestions": suggestions, "valid": valid, "best": best, "runner": runner,
            "blocks": blocks, "market_blocks": market_blocks, "per_coin": per_coin}


# ------------------------------------------------------------------ korelace a celkové riziko (verze 3)

def open_risk(t):
    """Riziko otevřeného obchodu v $: vzdálenost ke stop-lossu × otevřená velikost (SL na vstupu = 0)."""
    sign = 1 if t["direction"] == "long" else -1
    return max(0.0, sign * (t["entry"] - t["sl"])) * t.get("qty_open", t["qty"])


def _rescale(s, factor):
    s = dict(s)
    for k in ("qty", "notional", "risk_usd", "profit_tp1", "profit_full"):
        s[k] = s[k] * factor
    s["size_factor"] = s.get("size_factor", 1.0) * factor
    return s


def apply_portfolio(s, open_trades, capital, corr_factor=None):
    """Upraví velikost návrhu podle otevřených obchodů účtu.

    - každý otevřený obchod stejným směrem → velikost × CORRELATED_SIZE_FACTOR (krypto se hýbe spolu),
    - součet rizika otevřených obchodů max MAX_TOTAL_RISK kapitálu,
    - součet hodnoty pozic max MAX_NOTIONAL_MULT × kapitál,
    - menší než MIN_SIZE_SHARE normální velikosti → vrací (None, důvod).
    corr_factor: jiný faktor korelace pro jeden účet (v6.1: Papír – denní graf), jinak CORRELATED_SIZE_FACTOR.
    Vrací (upravený návrh, None) nebo (None, důvod).
    """
    normal = capital * RISK_PER_TRADE
    same = [t for t in open_trades if t["direction"] == s["direction"]]
    if any(t["coin"] == s["coin"] for t in open_trades):
        return None, f"{s['coin']} už je v otevřených obchodech"
    notes = []
    factor = (CORRELATED_SIZE_FACTOR if corr_factor is None else corr_factor) ** len(same)
    if same:
        names = ", ".join(f"{t['coin']} {t['direction']}" for t in same)
        notes.append(f"Už máš otevřeno: {names}. Velikost snížena na {factor * 100:.0f} % kvůli korelaci.")
    risk_now = sum(open_risk(t) for t in open_trades)
    notional_now = sum(t["entry"] * t.get("qty_open", t["qty"]) for t in open_trades)
    want_risk = s["risk_usd"] * factor
    room_risk = max(0.0, capital * MAX_TOTAL_RISK - risk_now)
    if want_risk > room_risk:
        notes.append(f"Zmenšeno na volné riziko {room_risk:.2f} $ (limit {MAX_TOTAL_RISK * 100:.0f} % kapitálu).")
        want_risk = room_risk
    room_notional = max(0.0, capital * MAX_NOTIONAL_MULT - notional_now)
    if s["risk_usd"] > 0 and s["notional"] * want_risk / s["risk_usd"] > room_notional:
        want_risk = room_notional / s["notional"] * s["risk_usd"]
        notes.append(f"Zmenšeno kvůli limitu hodnoty pozic {MAX_NOTIONAL_MULT:g} × kapitál.")
    if want_risk < normal * MIN_SIZE_SHARE - 1e-9:
        return None, ("celkové riziko účtu je vyčerpané" if room_risk < normal * MIN_SIZE_SHARE
                      else "po snížení kvůli korelaci a limitům by byl obchod příliš malý")
    out = _rescale(s, want_risk / s["risk_usd"]) if s["risk_usd"] else dict(s)
    total_after = (risk_now + out["risk_usd"]) / capital * 100 if capital else 0
    out["portfolio"] = {
        "same_dir": [f"{t['coin']} {t['direction']}" for t in same],
        "factor": round(want_risk / normal, 3) if normal else 1.0,
        "notes": notes,
        "risk_after_pct": round(total_after, 2), "risk_limit_pct": MAX_TOTAL_RISK * 100,
        "notional_after": round(notional_now + out["notional"], 2),
    }
    return out, None


def paper_entries(book, valid, limits_p, market_blocks, scale, now_s, used=None, coins=None, corr_factor=None):
    """Které platné návrhy otevře papírový účet (verze 5: společné pro živý běh i zpětný test).

    Stejná pravidla jako dřív v __main__: blokace trhu a limity papíru, max. počet otevřených obchodů,
    jedna zpráva = jeden obchod, korelace a celkové riziko (apply_portfolio). Vrací upravené návrhy
    v pořadí, v jakém se mají otevřít; obchody nevytváří (živý běh hned, backtest na další svíčce).
    """
    from . import news_reuse
    from .config import PAPER_COINS
    coins = PAPER_COINS if coins is None else coins
    if market_blocks or limits_p["blocks"]:
        return []
    out = []
    open_now = list(book["open"])
    for s in valid:
        if s["coin"] not in coins:
            continue
        if len(open_now) >= limits_p["open_max"]:
            break
        if used is not None and news_reuse.used_by(used, "papir", s, now_s):
            continue
        ps = _rescale(s, scale)
        ps, _ = apply_portfolio(ps, open_now, limits_p["capital"], corr_factor)
        if ps:
            out.append(ps)
            open_now.append({**ps, "qty_open": ps["qty"]})
    return out


def split_chart_only(ev, for_me=False):
    """Verze 5: návrhy „jen z grafu“ jdou na samostatný papírový účet, mně jen když for_me.

    Vrací (grafové platné návrhy, ostatní platné návrhy) a upraví ev["suggestions"] a ev["per_coin"].
    """
    graf = [s for s in ev["valid"] if s.get("signal_type") == "graf"]
    news = [s for s in ev["valid"] if s.get("signal_type") != "graf"]
    if not for_me:
        for s in [x for x in ev["suggestions"] if x.get("signal_type") == "graf"]:
            pc = ev["per_coin"].get(s["coin"])
            if pc and pc.get("suggestion") is s:
                pc["suggestion"] = None
                pc["status"] = f"{s['direction']} jen z grafu (skóre {s['quality']}) → obchoduje „Papír – jen graf“"
        ev["suggestions"] = [x for x in ev["suggestions"] if x.get("signal_type") != "graf"]
    return graf, news
