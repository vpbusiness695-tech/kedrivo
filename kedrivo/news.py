"""Sběr zpráv z RSS a API (20+ zdrojů)."""
import calendar
import hashlib
import html
import re
from concurrent.futures import ThreadPoolExecutor
from urllib.parse import quote_plus

import feedparser
import requests

from . import storage
from .config import COINGECKO_BASE, HTTP_USER_AGENT, NEWS_KEEP_H

FILE = "zpravy.json"


def _gnews(q):
    return f"https://news.google.com/rss/search?q={quote_plus(q)}+when:1d&hl=en-US&gl=US&ceid=US:en"


# (název, URL, typ). Ověřeno, že RSS fungují (listopad 2026).
SOURCES = [
    ("CoinDesk", "https://www.coindesk.com/arc/outboundfeeds/rss/", "krypto"),
    ("Cointelegraph", "https://cointelegraph.com/rss", "krypto"),
    ("The Block", "https://www.theblock.co/rss.xml", "krypto"),
    ("Decrypt", "https://decrypt.co/feed", "krypto"),
    ("Bitcoin Magazine", "https://bitcoinmagazine.com/feed", "krypto"),
    ("CryptoSlate", "https://cryptoslate.com/feed/", "krypto"),
    ("The Defiant", "https://thedefiant.io/api/feed", "krypto"),
    ("Bitcoinist", "https://bitcoinist.com/feed/", "krypto"),
    ("Kraken blog", "https://blog.kraken.com/feed", "burza"),
    ("MarketWatch", "https://feeds.content.dowjones.io/public/rss/mw_topstories", "trhy"),
    ("MarketWatch Pulse", "https://feeds.content.dowjones.io/public/rss/mw_marketpulse", "trhy"),
    ("Investing.com krypto", "https://www.investing.com/rss/news_301.rss", "trhy"),
    ("Federal Reserve", "https://www.federalreserve.gov/feeds/press_all.xml", "makro"),
    ("SEC", "https://www.sec.gov/news/pressreleases.rss", "regulace"),
    ("ECB", "https://www.ecb.europa.eu/rss/press.html", "makro"),
    ("Google News: bitcoin", _gnews("bitcoin"), "krypto"),
    ("Google News: ethereum", _gnews("ethereum"), "krypto"),
    # verze 3: dotaz pro každou další sledovanou minci
    ("Google News: solana", _gnews("solana crypto"), "krypto"),
    ("Google News: XRP", _gnews("XRP ripple"), "krypto"),
    ("Google News: BNB", _gnews("BNB binance coin"), "krypto"),
    ("Google News: dogecoin", _gnews("dogecoin"), "krypto"),
    ("Google News: cardano", _gnews("cardano ADA"), "krypto"),
    ("Google News: avalanche", _gnews("avalanche AVAX crypto"), "krypto"),
    ("Google News: chainlink", _gnews("chainlink LINK crypto"), "krypto"),
    ("Google News: litecoin", _gnews("litecoin"), "krypto"),
    ("Google News: crypto regulation", _gnews("crypto regulation"), "regulace"),
    ("Google News: Nvidia", _gnews("Nvidia stock"), "trhy"),
    ("Google News: Fed rate", _gnews("Fed rate"), "makro"),
    ("CoinGecko trending", "coingecko:trending", "trend"),
    # Záložní zdroje: z některých sítí vracejí chybu, program si s tím poradí.
    ("Blockworks", "https://blockworks.com/feed/", "krypto"),
    ("CNBC Markets", "https://search.cnbc.com/rs/search/combinedcms/view.xml?partnerId=wrss01&id=20910258", "trhy"),
]

TAG_RE = re.compile(r"<[^>]+>")
WS_RE = re.compile(r"\s+")


def _clean(text, limit=400):
    text = html.unescape(TAG_RE.sub(" ", text or ""))
    text = WS_RE.sub(" ", text).strip()
    return text[:limit]


def _entry_time(e, now_s):
    for key in ("published_parsed", "updated_parsed"):
        st = e.get(key)
        if st:
            t = int(calendar.timegm(st))
            if t > now_s + 3600:  # budoucí datum = chyba ve feedu
                return now_s
            return t
    return None


def _fetch_one(src, now_s):
    name, url, kind = src
    if url == "coingecko:trending":
        r = requests.get(COINGECKO_BASE + "/search/trending",
                         headers={"User-Agent": HTTP_USER_AGENT}, timeout=15)
        r.raise_for_status()
        coins = [c["item"] for c in r.json().get("coins", [])][:7]
        if not coins:
            return []
        names = ", ".join(f"{c['name']} ({c['symbol'].upper()})" for c in coins)
        hour = now_s // 3600 * 3600
        return [{
            "title": f"Trendy na CoinGecko: {names}",
            "link": "https://www.coingecko.com/en/highlights/trending-crypto",
            "summary": "Nejhledanější mince za posledních 24 h (bez sentimentu).",
            "published": hour, "source": name, "kind": kind,
        }]
    r = requests.get(url, headers={"User-Agent": HTTP_USER_AGENT}, timeout=15)
    r.raise_for_status()
    feed = feedparser.parse(r.content)
    items = []
    for e in feed.entries[:60]:
        title = _clean(e.get("title"), 300)
        if not title:
            continue
        items.append({
            "title": title,
            "link": e.get("link", ""),
            "summary": _clean(e.get("summary") or e.get("description")),
            "published": _entry_time(e, now_s),
            "source": name,
            "kind": kind,
        })
    return items


def _id(item):
    key = (item["link"] or item["title"]).strip().lower()
    return hashlib.sha1(key.encode()).hexdigest()[:16]


def collect(now_s, errors):
    """Stáhne všechny zdroje, přidá nové články do paměti a vrátí (články, stav zdrojů)."""
    store = storage.load(FILE, {"articles": {}})
    arts = store["articles"]
    status = []
    with ThreadPoolExecutor(max_workers=12) as pool:
        futures = [(src, pool.submit(_fetch_one, src, now_s)) for src in SOURCES]
        for src, fut in futures:
            try:
                items = fut.result()
                new = 0
                for it in items:
                    aid = _id(it)
                    if it["published"] is None:
                        it["published"] = arts.get(aid, {}).get("published", now_s)
                    if now_s - it["published"] > NEWS_KEEP_H * 3600:
                        continue
                    if aid not in arts:
                        it["first_seen"] = now_s
                        arts[aid] = it
                        new += 1
                status.append({"name": src[0], "kind": src[2], "ok": True,
                               "items": len(items), "new": new})
            except Exception as exc:  # jeden vadný zdroj nesmí shodit běh
                msg = str(exc)[:120]
                status.append({"name": src[0], "kind": src[2], "ok": False, "error": msg})
    # zapomenout staré
    for aid in [a for a, v in arts.items() if now_s - v["published"] > NEWS_KEEP_H * 3600]:
        del arts[aid]
    ok = sum(1 for s in status if s["ok"])
    if ok < len(SOURCES) // 2:
        errors.append(f"Zprávy: funguje jen {ok} z {len(SOURCES)} zdrojů")
    for aid, a in arts.items():
        a["id"] = aid
    return store, status
