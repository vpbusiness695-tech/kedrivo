"""Návrhy vstupů: signál vznikne jen tehdy, když se shodnou zprávy i graf."""
from .config import (COINS, MIN_REWARD_RISK, PAPER_COINS, RISK_PER_TRADE, RSI_OVERBOUGHT,
                     RSI_OVERSOLD, SENTIMENT_SIGNAL, SL_ATR_MULT, STRONG_NEWS,
                     STRONG_NEWS_MAX_AGE_H, TP_SL_MULT, YELLOW_SIZE_FACTOR)
from .util import num, price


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


def evaluate(ind, sent, mrisk, limits, now_s):
    """Vrátí pro každou minci stav: návrh (dict) nebo důvod, proč návrh není."""
    out = {}
    for sym in COINS:
        i = ind.get(sym, {})
        res = {"coin": sym, "signal": None, "status": "bez signálu", "checks": []}
        out[sym] = res
        if not i.get("ok") or i.get("sma50") is None or i.get("rsi") is None or not i.get("atr_h"):
            res["status"] = "nedostatek dat"
            continue
        p, sma, rsi, atr = i["price"], i["sma50"], i["rsi"], i["atr_h"]
        cs = sent["coins"][sym]
        direction, news = None, None
        pos_news = _strong_news(sent, sym, now_s, +1)
        neg_news = _strong_news(sent, sym, now_s, -1)
        # silná zpráva stačí, jen když jí celkový sentiment mince výrazně neodporuje
        long_news = cs["score"] >= SENTIMENT_SIGNAL or (pos_news and cs["score"] > -SENTIMENT_SIGNAL)
        short_news = cs["score"] <= -SENTIMENT_SIGNAL or (neg_news and cs["score"] < SENTIMENT_SIGNAL)
        res["checks"] = [
            {"nazev": "Sentiment / zpráva", "ok": bool(long_news or short_news),
             "text": f"sentiment {num(cs['score'], 2, True)}" + (" + silná zpráva" if (pos_news or neg_news) else "")},
            {"nazev": "Cena vs. 50h průměr", "ok": None,
             "text": f"{price(p)} {'nad' if p > sma else 'pod'} {price(sma)}"},
            {"nazev": "RSI 14", "ok": None, "text": num(rsi, 0)},
        ]
        if long_news and p > sma and rsi < RSI_OVERBOUGHT:
            direction, news = "long", pos_news
        elif short_news and p < sma and rsi > RSI_OVERSOLD:
            direction, news = "short", neg_news
        if not direction:
            if long_news and not short_news:
                res["status"] = "pozitivní zprávy, ale graf nesouhlasí" if p <= sma else "pozitivní zprávy, ale RSI překoupené"
            elif short_news and not long_news:
                res["status"] = "negativní zprávy, ale graf nesouhlasí" if p >= sma else "negativní zprávy, ale RSI přeprodané"
            continue

        sl_dist = SL_ATR_MULT * atr
        tp_dist = TP_SL_MULT * sl_dist
        if tp_dist / sl_dist < MIN_REWARD_RISK:
            res["status"] = "poměr zisk : riziko pod 2 : 1"
            continue
        sign = 1 if direction == "long" else -1
        size_factor = YELLOW_SIZE_FACTOR if mrisk["level"] == "yellow" else 1.0
        risk_usd = limits["capital"] * RISK_PER_TRADE * size_factor
        qty = risk_usd / sl_dist
        if news is None:  # bez silné zprávy: nejvýraznější zpráva k minci ve směru obchodu
            same = [e for e in sent["events"] if sym in e["coins"] and sign * e["score"] > 0]
            news = max(same, key=lambda e: (sign * e["score"] * e["weight"], e["published"]), default=None)
        reason = []
        if news:
            reason.append(f"zpráva „{news['title'][:110]}“ ({news['source']}, skóre {num(news['score'], 2, True)})")
        reason.append(f"sentiment {sym} {num(cs['score'], 2, True)}")
        reason.append(f"cena {'nad' if sign > 0 else 'pod'} 50h průměrem ({price(sma)})")
        reason.append(f"RSI {rsi:.0f}")
        sig = {
            "coin": sym, "direction": direction, "entry": p,
            "sl": p - sign * sl_dist, "tp": p + sign * tp_dist,
            "sl_dist": sl_dist, "qty": qty, "notional": qty * p, "risk_usd": risk_usd,
            "rr": tp_dist / sl_dist, "size_factor": size_factor,
            "reason": "; ".join(reason), "news": news, "ts": now_s,
            "paper": sym in PAPER_COINS,
        }
        res["signal"] = sig
        blocks = []
        if mrisk["level"] == "red":
            blocks.append("vysoké riziko trhu")
        blocks += limits["blocks"]
        if blocks:
            res["status"] = "signál zablokován: " + ", ".join(blocks)
            res["blocked"] = True
        else:
            res["status"] = f"NÁVRH {direction.upper()}"
            res["blocked"] = False
    return out
