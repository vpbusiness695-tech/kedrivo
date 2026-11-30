"""Generuje dashboard do složky docs/ (GitHub Pages).

HTML/CSS/JS šablony jsou v kedrivo/web/ a kopírují se beze změny.
Data: docs/data.js (každý běh) a docs/grafy-data.js (historické řady, jednou za hodinu).
"""
import json
import shutil

from . import storage
from .config import (COIN_NAMES, COINS, DOCS_DIR, MIN_QUALITY, PAPER_COINS, RISK_PER_TRADE, SL_ATR_MULT,
                     TP1_R, TP2_R, WEB_DIR, YELLOW_SIZE_FACTOR)
from .util import fmt_dt


def _r(x, sig=6):
    return None if x is None else float(f"{x:.{sig}g}")


def _series(pts):
    return [[t, _r(p)] for t, p in pts]


def _js(path, var, obj):
    with open(path, "w", encoding="utf-8") as f:
        f.write(f"window.{var} = ")
        # jeden údaj na řádek: git pak ukládá změny jako malé rozdíly
        json.dump(obj, f, ensure_ascii=False, indent=0, separators=(",", ":"))
        f.write(";\n")


def _news_item(e):
    if not e:
        return None
    return {k: e.get(k) for k in ("title", "link", "source", "published", "score", "coins",
                                  "count", "sources", "macro", "big")}


def _trade(t):
    keep = ("id", "coin", "direction", "entry", "sl", "sl_initial", "tp1", "tp2", "qty", "risk_usd", "notional",
            "entry_ts", "exit", "exit_ts", "exit_reason", "pnl", "r", "unrealized", "tp1_hit", "reason",
            "quality", "be_confirmed", "kind")
    return {k: t.get(k) for k in keep if k in t}


def build(ctx):
    DOCS_DIR.mkdir(parents=True, exist_ok=True)
    for f in WEB_DIR.iterdir():
        if f.is_file():
            shutil.copy2(f, DOCS_DIR / f.name)
    (DOCS_DIR / ".nojekyll").touch()
    _icon()

    ind, sent, risk, ev = ctx["ind"], ctx["sent"], ctx["risk"], ctx["signals"]
    cap = ctx["limits"]["moje"]["capital"]
    factor = 0 if risk["level"] == "red" else (YELLOW_SIZE_FACTOR if risk["level"] == "yellow" else 1)
    coins = []
    for sym in COINS:
        i = ind.get(sym, {})
        cs = sent["coins"][sym]
        pc = ev["per_coin"].get(sym, {})
        sizing = None
        if i.get("atr_h") and i.get("price"):
            sl_dist = SL_ATR_MULT * i["atr_h"]
            risk_usd = cap * RISK_PER_TRADE * factor
            sizing = {"sl_dist": sl_dist, "sl_pct": sl_dist / i["price"] * 100, "risk_usd": risk_usd,
                      "qty": risk_usd / sl_dist, "notional": risk_usd / sl_dist * i["price"]}
        sug = pc.get("suggestion")
        coins.append({
            "sym": sym, "name": COIN_NAMES[sym], "paper": sym in PAPER_COINS,
            **{k: i.get(k) for k in ("price", "change1h", "change24h", "sma50", "rsi", "atr_h", "atr_h_pct",
                                      "atr_d_pct", "stale")},
            "sentiment": cs["score"], "news_n": cs["n"], "top": _news_item(cs["top"]),
            "status": pc.get("status"), "quality": pc.get("quality"),
            "suggestion": {k: sug[k] for k in ("direction", "quality", "entry", "sl", "tp1", "tp2")} if sug else None,
            "sizing": sizing,
        })

    books = ctx["books"]
    now = ctx["now"]
    active = [{k: it.get(k) for k in ("coin", "direction", "quality", "entry", "sl", "tp1", "tp2", "valid_until", "status")}
              for it in ctx["suggestions"]["items"].values() if it["valid_until"] > now and it.get("status") in ("novy", "beru")]
    if not active:
        active = [{k: s[k] for k in ("coin", "direction", "quality", "entry", "sl", "tp1", "tp2", "valid_until")}
                  for s in ev["suggestions"]]
    markers = {sym: [] for sym in COINS}
    for kind in ("papir", "moje"):
        for t in books[kind]["open"] + books[kind]["closed"][-200:]:
            markers[t["coin"]].append({**_trade(t), "kind": kind})
    live = {sym: _series([p for p in ctx["market"]["coins"][sym].get("live", []) if p[0] >= now - 26 * 3600])
            for sym in COINS}
    data = {
        "generated": now, "generated_text": fmt_dt(now), "url": ctx.get("url"),
        "risk": risk, "limits": ctx["limits"], "stats": {k: {kk: vv for kk, vv in v.items() if kk not in ("best", "worst")}
                                                         for k, v in ctx["stats"].items()},
        "coins": coins, "blocks": ev["blocks"],
        "candidates": [{"coin": c["coin"], "direction": c["direction"], "quality": c["quality"],
                        "components": c["components"], "failed": c["failed"],
                        "valid": c["rules_ok"] and c["quality"] >= MIN_QUALITY} for c in ev["candidates"]],
        "suggestions_active": active,
        "sentiment": {k: sent[k] for k in ("overall", "n", "pos_share", "neg_share")},
        "extra": {"fng": ctx["extra"].get("fng"), "liq": ctx["extra"].get("liq"), "funding": ctx["extra"].get("funding")},
        "books": {k: {"open": [_trade(t) for t in b["open"]],
                      "closed": [_trade(t) for t in sorted(b["closed"], key=lambda t: t["exit_ts"], reverse=True)[:100]]}
                  for k, b in books.items()},
        "equity": books["papir"]["equity"][-24 * 90:],
        "risk_history": storage.load("riziko_historie.json", [])[-24 * 14:],
        "news": [_news_item(e) for e in sent["events"][:250]],
        "trending": next((_news_item(a) for a in sent["articles"] if a.get("kind") == "trend"), None),
        "sources": ctx["sources"], "errors": ctx["errors"],
        "macro": [{k: m.get(k) for k in ("nazev", "ts", "min", "druh", "detail", "reakce", "zdroj")} for m in ctx["macro"]],
        "alarms": {"active": ctx["alarms"]["active"], "done": ctx["alarms"]["done"][-10:]},
        "markers": markers, "live": live,
        "rules": {"risk_per_trade": RISK_PER_TRADE, "sl_atr": SL_ATR_MULT, "tp1_r": TP1_R, "tp2_r": TP2_R,
                  "min_quality": MIN_QUALITY},
    }
    _js(DOCS_DIR / "data.js", "KEDRIVO", data)

    if ctx["market"].get("history_refreshed") or not (DOCS_DIR / "grafy-data.js").exists():
        charts = {}
        for sym in COINS:
            m = ctx["market"]["coins"][sym]
            charts[sym] = {"d1": _series(m["d1"]), "h1": _series(m["h1"][-24 * 31:]), "m5": _series(m["m5"]),
                           "cg": COINS[sym]}
        _js(DOCS_DIR / "grafy-data.js", "KEDRIVO_GRAFY", charts)


def _icon():
    """Ikona pro „Přidat na plochu“ (vygeneruje se jednou)."""
    path = DOCS_DIR / "ikona.png"
    if path.exists():
        return
    import matplotlib
    matplotlib.use("Agg")
    import matplotlib.pyplot as plt
    from matplotlib.patches import FancyBboxPatch
    fig = plt.figure(figsize=(1.92, 1.92), dpi=100)
    fig.patch.set_facecolor("#0b0e13")
    ax = fig.add_axes([0, 0, 1, 1])
    ax.set_axis_off()
    ax.set_xlim(0, 1)
    ax.set_ylim(0, 1)
    ax.add_patch(FancyBboxPatch((0.14, 0.14), 0.72, 0.72, boxstyle="round,pad=0,rounding_size=0.16",
                                facecolor="#11151c", edgecolor="#2e3744", lw=2))
    ax.plot([0.24, 0.40, 0.52, 0.64, 0.76], [0.34, 0.50, 0.42, 0.62, 0.70], color="#4c8dff", lw=6,
            solid_capstyle="round", solid_joinstyle="round")
    ax.scatter([0.76], [0.70], s=90, color="#23a979", zorder=3)
    fig.savefig(path, facecolor="#0b0e13")
    plt.close(fig)
