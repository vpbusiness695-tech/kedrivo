"""Sentiment zpráv.

Vrstva 1 (každou hodinu, všechny články): slovník klíčových slov s váhami.
Vrstva 2 (jazykový model jen u vybraných článků) je ve verzi 1 vypnutá.
"""
import math
import re

from .config import COINS, COIN_NAMES, INCIDENT_WEIGHT, LLM_ENABLED, NEWS_WINDOW_H

# fráze -> váha (kladná = dobrá zpráva pro krypto, záporná = špatná)
LEXICON = {
    # silně negativní
    "hack": -2.5, "hacked": -2.5, "exploit": -2.5, "exploited": -2.5, "drained": -2.2,
    "stolen": -2.2, "breach": -1.8, "rug pull": -2.5, "scam": -1.8, "fraud": -2.0,
    "ban": -2.0, "banned": -2.0, "bans": -2.0, "crackdown": -1.8, "lawsuit": -1.5,
    "sues": -1.5, "sued": -1.5, "charges": -1.2, "charged": -1.4, "indictment": -1.8,
    "subpoena": -1.2, "enforcement action": -1.5, "wells notice": -1.8,
    "bankruptcy": -2.5, "bankrupt": -2.5, "insolvent": -2.5, "insolvency": -2.5,
    "collapse": -2.2, "collapses": -2.2, "crash": -2.2, "crashes": -2.2, "plunge": -1.8,
    "plunges": -1.8, "plummet": -1.8, "plummets": -1.8, "tumble": -1.5, "tumbles": -1.5,
    "sell-off": -1.5, "selloff": -1.5, "slump": -1.4, "slumps": -1.4, "sinks": -1.2,
    "liquidation": -1.2, "liquidations": -1.4, "liquidated": -1.4,
    "outflow": -1.0, "outflows": -1.2, "delist": -1.8, "delisting": -1.8, "delists": -1.8,
    "halt": -1.4, "halts": -1.4, "suspends": -1.5, "frozen": -1.4, "freeze": -1.2,
    "depeg": -2.2, "depegs": -2.2, "contagion": -2.0, "default": -1.5,
    "recession": -1.5, "rate hike": -1.6, "hikes rates": -1.6, "hawkish": -1.2,
    "inflation rises": -1.0, "hotter-than-expected": -1.3, "sticky inflation": -1.0,
    "tariff": -0.8, "tariffs": -0.8, "war": -1.2, "sanctions": -0.8,
    "bearish": -1.2, "fear": -0.8, "panic": -1.5, "warning": -0.6, "warns": -0.7,
    "drop": -0.8, "drops": -0.8, "falls": -0.8, "fall": -0.6, "decline": -0.7,
    "declines": -0.7, "loses": -0.8, "loss": -0.6, "losses": -0.7, "slides": -0.8,
    "down": -0.3, "lower": -0.3, "weak": -0.6, "risk-off": -1.0, "rejected": -1.2,
    "rejects": -1.2, "denied": -1.2, "denies": -0.8, "delay": -0.6, "delays": -0.6,
    "layoffs": -0.8, "probe": -1.0, "investigation": -1.0, "vulnerability": -1.3,
    # silně pozitivní
    "etf approved": 2.5, "approves etf": 2.5, "etf approval": 2.2, "approval": 1.0,
    "approve": 1.0, "approved": 1.2, "approves": 1.2, "rate cut": 1.8, "rate cuts": 1.6, "cuts rates": 1.8,
    "dovish": 1.2, "inflation cools": 1.3, "cooler-than-expected": 1.3, "easing": 0.8,
    "inflow": 1.0, "inflows": 1.2, "record high": 1.8, "all-time high": 2.0, "ath": 1.5,
    "surge": 1.6, "surges": 1.6, "soar": 1.6, "soars": 1.6, "rally": 1.4, "rallies": 1.4,
    "jump": 1.0, "jumps": 1.0, "climbs": 1.0, "gains": 0.8, "rise": 0.6, "rises": 0.7,
    "rebound": 1.0, "rebounds": 1.0, "recovers": 1.0, "recovery": 0.8, "breakout": 1.2,
    "bullish": 1.2, "adoption": 1.0, "adopts": 1.0, "partnership": 0.8, "partners": 0.6,
    "launch": 0.5, "launches": 0.5, "upgrade": 0.8, "integration": 0.6, "listing": 0.8,
    "lists": 0.6, "accumulate": 0.8, "accumulation": 0.8, "buys": 0.7, "purchase": 0.6,
    "reserve": 0.6, "strategic reserve": 1.8, "legal clarity": 1.5, "dismissed": 1.4,
    "drops lawsuit": 2.0, "settlement": 0.8, "wins": 1.0, "victory": 1.0, "up": 0.3,
    "higher": 0.3, "strong": 0.5, "beats": 0.8, "record": 0.6, "risk-on": 1.0,
    "institutional": 0.5, "stimulus": 1.0,
}

NEGATIONS = {"not", "no", "never", "without", "fails", "failed", "won't", "isn't", "doesn't"}

COIN_PATTERNS = {
    "BTC": r"\b(bitcoin|btc|xbt)\b",
    "ETH": r"\b(ethereum|ether|eth)\b",
    "SOL": r"\b(solana|sol)\b",
    "XRP": r"\b(xrp|ripple)\b",
    "BNB": r"\b(bnb|binance coin|bnb chain)\b",
    # verze 3 – dvojznačná slova (ADA, LINK) jen velkými písmeny nebo s $
    "DOGE": r"\b(dogecoin|doge)\b",
    "ADA": r"\bcardano\b|\$ada\b|(?-i:\bADA\b)",
    "AVAX": r"\b(avalanche|avax)\b",
    "LINK": r"\bchainlink\b|\$link\b|(?-i:\bLINK\b)",
    "LTC": r"\b(litecoin|ltc)\b",
}
COIN_RE = {k: re.compile(v, re.I) for k, v in COIN_PATTERNS.items()}

MACRO_RE = re.compile(r"\b(fed|fomc|powell|warsh|interest rate|rate (cut|hike)|cpi|inflation|"
                      r"jobs report|payrolls|ecb|treasury yields?|recession|gdp)\b", re.I)
BIG_EVENT_RE = re.compile(r"\b(hack(ed)?|exploit|etf|sec|bankrupt\w*|insolven\w*|fomc|"
                          r"rate (cut|hike)|ban(ned|s)?|lawsuit|depeg|collapse|crash|"
                          r"all-time high|record high|liquidations?)\b", re.I)
CRYPTO_RE = re.compile(r"\b(crypto\w*|bitcoin|ethereum|blockchain|stablecoin|defi|token|"
                       r"altcoin|web3|exchange)\b", re.I)

# verze 3: hack/exploit konkrétního protokolu, mostu, peněženky nebo burzy není zpráva o celé síti
INCIDENT_RE = re.compile(r"\b(exploit\w*|hack(ed|s|er|ers)?|drain(ed|s)?|stolen|breach\w*|attack(ed)?)\b", re.I)
PROTOCOL_RE = re.compile(r"\b(router|proxy|bridge|wallet|protocol|dex|defi|exchange|lending|vault|"
                         r"contract|platform|pool|dapp|app)\b", re.I)


def relevance(title):
    """Váha zprávy pro sentiment mince: 1 = o minci/síti, INCIDENT_WEIGHT = incident jednoho projektu."""
    if not INCIDENT_RE.search(title):
        return 1.0
    low = title.lower()
    for sym in COINS:
        name = COIN_NAMES[sym].lower()
        # „Ethereum network halted“, „Solana hacked“ – cílem je přímo síť
        if re.search(rf"\b{re.escape(name)}('s)? (network|blockchain|mainnet|chain)\b", low) or \
                re.search(rf"\b{re.escape(name)} (is |was |gets )?(hacked|exploited|attacked)\b", low):
            return 1.0
    return INCIDENT_WEIGHT if PROTOCOL_RE.search(title) else 1.0


# předkompilované fráze (nejdřív delší, aby „rate cut“ vyhrálo nad „cut“)
_PHRASES = sorted(LEXICON, key=len, reverse=True)
_PHRASE_RE = {p: re.compile(r"(?<![\w-])" + re.escape(p) + r"(?![\w-])", re.I) for p in _PHRASES}
WORD_RE = re.compile(r"[a-z0-9'-]+")


def score_text(title, summary=""):
    """Vrátí (skóre −1..+1, seznam nalezených slov)."""
    text = f"{title}. {title}. {summary}"  # titulek má dvojnásobnou váhu
    low = text.lower()
    used = []
    total = 0.0
    taken = [False] * len(low)
    for phrase in _PHRASES:
        for m in _PHRASE_RE[phrase].finditer(low):
            if any(taken[m.start():m.end()]):
                continue
            for i in range(m.start(), m.end()):
                taken[i] = True
            w = LEXICON[phrase]
            before = WORD_RE.findall(low[max(0, m.start() - 25):m.start()])[-3:]
            if any(b in NEGATIONS for b in before):
                w = -w * 0.7
            total += w
            used.append(phrase)
    score = math.tanh(total / 4.0)
    return round(score, 3), sorted(set(used))


def coins_in(text):
    return [c for c, rx in COIN_RE.items() if rx.search(text)]


def _tokens(title):
    return {w for w in WORD_RE.findall(title.lower()) if len(w) > 3}


def _cluster(articles):
    """Sloučí duplicity (stejná událost z více zdrojů) podle podobnosti titulků."""
    clusters = []
    for a in sorted(articles, key=lambda x: x["published"]):
        tok = _tokens(a["title"])
        best, best_sim = None, 0.0
        for c in clusters:
            inter = len(tok & c["tokens"])
            union = len(tok | c["tokens"]) or 1
            sim = inter / union
            if sim > best_sim:
                best, best_sim = c, sim
        if best is not None and best_sim >= 0.45:
            best["members"].append(a)
            best["tokens"] |= tok
        else:
            clusters.append({"tokens": set(tok), "members": [a]})
    return clusters


def llm_refine(articles):
    """Vrstva 2: jazykový model pro vybrané články. Ve verzi 1 vypnuto."""
    if not LLM_ENABLED:
        return articles
    raise NotImplementedError("Vrstva 2 (LLM) přijde v další verzi.")


def _src_weight(members, weights):
    """Verze 6 / B1: průměrná váha zdrojů událostí (zdroj bez dost obchodů = 1,0)."""
    if not weights:
        return 1.0
    ws = [weights.get(a["source"], 1.0) for a in members]
    return sum(ws) / len(ws) if ws else 1.0


def analyze(store, now_s, source_weights=None):
    """Ohodnotí články za posledních 24 h a spočítá sentiment pro mince i celkově."""
    window = [a for a in store["articles"].values()
              if now_s - a["published"] <= NEWS_WINDOW_H * 3600]
    for a in window:
        if a.get("kind") == "trend":
            a.update(score=0.0, words=[], coins=[], macro=False, big=False)
            continue
        text = f"{a['title']} {a.get('summary', '')}"
        a["score"], a["words"] = score_text(a["title"], a.get("summary", ""))
        a["coins"] = coins_in(text)
        a["macro"] = bool(MACRO_RE.search(text))
        a["crypto"] = bool(a["coins"] or CRYPTO_RE.search(text))
        a["big"] = bool(BIG_EVENT_RE.search(a["title"])) and abs(a["score"]) >= 0.3
    window = llm_refine(window)

    clusters = _cluster([a for a in window if a.get("kind") != "trend"])
    events = []
    for c in clusters:
        m = c["members"]
        lead = max(m, key=lambda a: (abs(a["score"]), -a["published"]))
        score = sum(a["score"] for a in m) / len(m)
        coins = sorted({x for a in m for x in a["coins"]})
        events.append({
            "title": lead["title"], "link": lead["link"], "source": lead["source"],
            "published": min(a["published"] for a in m),
            "score": round(score, 3), "coins": coins,
            "sources": sorted({a["source"] for a in m}), "count": len(m),
            "macro": any(a.get("macro") for a in m), "big": any(a.get("big") for a in m),
            "crypto": any(a.get("crypto") for a in m),
            # duplicity zvyšují váhu události
            "weight": (1.0 + 0.5 * (len({a["source"] for a in m}) - 1)) * _src_weight(m, source_weights),
            "relevance": relevance(lead["title"]),
            "ids": [a["id"] for a in m],
        })
        for a in m:
            a["cluster_size"] = len(m)

    def agg(evts):
        num = den = 0.0
        for e in evts:
            if abs(e["score"]) < 0.05:
                continue  # neutrální články skóre neředí
            age_h = (now_s - e["published"]) / 3600
            w = e["weight"] * 0.5 ** (age_h / 6)  # poločas 6 h
            num += w * e["score"] * e.get("relevance", 1.0)  # incident jednoho projektu jen 30 %
            den += w
        return (round(num / den, 3) if den else 0.0), sum(1 for e in evts if abs(e["score"]) >= 0.05)

    relevant = [e for e in events if e["crypto"] or e["macro"]]
    overall, n_overall = agg(relevant)
    per_coin = {}
    for sym in COINS:
        evts = [e for e in events if sym in e["coins"]]
        s, n = agg(evts)
        if n == 0:
            s = round(overall * 0.5, 3)  # bez vlastních zpráv: polovina celkového nálady
        top = max((e for e in evts), key=lambda e: (abs(e["score"]) * e["weight"], e["published"]),
                  default=None)
        per_coin[sym] = {"score": s, "n": n, "top": top}
    scores = [e["score"] for e in relevant if abs(e["score"]) >= 0.05]
    pos_share = sum(1 for x in scores if x >= 0.5) / len(scores) if scores else 0.0
    neg_share = sum(1 for x in scores if x <= -0.5) / len(scores) if scores else 0.0
    return {
        "overall": overall, "n": n_overall,
        "pos_share": round(pos_share, 3), "neg_share": round(neg_share, 3),
        "coins": per_coin,
        "events": sorted(events, key=lambda e: e["published"], reverse=True),
        "articles": sorted(window, key=lambda a: a["published"], reverse=True),
    }
