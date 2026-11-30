"""Generuje dashboard do složky docs/ (GitHub Pages).

HTML/CSS/JS šablony jsou v kedrivo/web/ a kopírují se beze změny;
data se zapisují do docs/data.js a docs/grafy-data.js.
"""
import json
import shutil

from . import storage
from .config import (COIN_NAMES, COINS, DOCS_DIR, PAPER_COINS, RISK_PER_TRADE, SL_ATR_MULT,
                     TP_SL_MULT, WEB_DIR, YELLOW_SIZE_FACTOR)
from .util import fmt_dt


def _r(x, sig=6):
    if x is None:
        return None
    return float(f"{x:.{sig}g}")


def _series(pts):
    return [[t, _r(p)] for t, p in pts]


def _js(path, var, obj):
    with open(path, "w", encoding="utf-8") as f:
        f.write(f"window.{var} = ")
        # jeden údaj na řádek: git pak ukládá hodinové změny jako malé rozdíly
        json.dump(obj, f, ensure_ascii=False, indent=0, separators=(",", ":"))
        f.write(";\n")


def _news_item(e):
    if not e:
        return None
    return {k: e.get(k) for k in ("title", "link", "source", "published", "score", "coins",
                                  "count", "sources", "macro", "big")}


def build(ctx):
    DOCS_DIR.mkdir(parents=True, exist_ok=True)
    for f in WEB_DIR.iterdir():
        if f.is_file():
            shutil.copy2(f, DOCS_DIR / f.name)
    (DOCS_DIR / ".nojekyll").touch()
    _icon()

    ind, sent, risk, lim = ctx["ind"], ctx["sent"], ctx["risk"], ctx["limits"]
    factor = 0 if risk["level"] == "red" else (YELLOW_SIZE_FACTOR if risk["level"] == "yellow" else 1)
    coins = []
    for sym in COINS:
        i = ind.get(sym, {})
        cs = sent["coins"][sym]
        sig = ctx["signals"][sym]
        sizing = None
        if i.get("atr_h") and i.get("price"):
            sl_dist = SL_ATR_MULT * i["atr_h"]
            risk_usd = lim["capital"] * RISK_PER_TRADE * factor
            sizing = {"sl_dist": sl_dist, "sl_pct": sl_dist / i["price"] * 100,
                      "tp_dist": sl_dist * TP_SL_MULT, "risk_usd": risk_usd,
                      "qty": risk_usd / sl_dist, "notional": risk_usd / sl_dist * i["price"]}
        coins.append({
            "sym": sym, "name": COIN_NAMES[sym], "paper": sym in PAPER_COINS,
            **{k: i.get(k) for k in ("price", "change1h", "change24h", "sma50", "rsi", "atr_h",
                                      "atr_h_pct", "atr_d_pct", "stale")},
            "sentiment": cs["score"], "news_n": cs["n"], "top": _news_item(cs["top"]),
            "status": sig["status"], "checks": sig.get("checks", []), "blocked": sig.get("blocked"),
            "signal": {k: v for k, v in sig["signal"].items() if k != "news"} if sig.get("signal") else None,
            "sizing": sizing,
        })

    paper = ctx["paper"]
    data = {
        "generated": ctx["now"], "generated_text": fmt_dt(ctx["now"]), "url": ctx.get("url"),
        "risk": risk, "limits": lim, "stats": ctx["stats"], "coins": coins,
        "sentiment": {k: sent[k] for k in ("overall", "n", "pos_share", "neg_share")},
        "paper": {"open": paper["open"], "closed": sorted(paper["closed"], key=lambda t: t["exit_ts"], reverse=True)[:100],
                  "start_capital": paper["start_capital"]},
        "equity": paper["equity"][-24 * 90:],
        "risk_history": storage.load("riziko_historie.json", [])[-24 * 14:],
        "news": [_news_item(e) for e in sent["events"]],
        "trending": next((a for a in sent["articles"] if a.get("kind") == "trend"), None),
        "sources": ctx["sources"],
        "errors": ctx["errors"],
        "rules": {"risk_per_trade": RISK_PER_TRADE, "sl_atr": SL_ATR_MULT, "tp_sl": TP_SL_MULT},
    }
    _js(DOCS_DIR / "data.js", "KEDRIVO", data)

    market = ctx["market"]
    charts = {}
    trades = paper["closed"] + paper["open"]
    for sym in COINS:
        m = market[sym]
        marks = [{"entry_ts": t["entry_ts"], "entry": t["entry"], "exit_ts": t.get("exit_ts"),
                  "exit": t.get("exit"), "direction": t["direction"], "pnl": t.get("pnl"),
                  "sl": t["sl"], "tp": t["tp"], "open": "exit_ts" not in t}
                 for t in trades if t["coin"] == sym]
        charts[sym] = {"d1": _series(m["d1"]), "h1": _series(m["h1"][-24 * 31:]),
                       "m5": _series(m["m5"]), "trades": marks, "cg": COINS[sym]}
    _js(DOCS_DIR / "grafy-data.js", "KEDRIVO_GRAFY", charts)


def _icon():
    """Ikona pro „Přidat na plochu“ (vygeneruje se jednou)."""
    path = DOCS_DIR / "ikona.png"
    if path.exists():
        return
    import matplotlib
    matplotlib.use("Agg")
    import matplotlib.pyplot as plt
    fig = plt.figure(figsize=(1.92, 1.92), dpi=100)
    fig.patch.set_facecolor("#0f1419")
    ax = fig.add_axes([0, 0, 1, 1])
    ax.set_axis_off()
    ax.set_xlim(0, 1)
    ax.set_ylim(0, 1)
    ax.plot([0.15, 0.35, 0.5, 0.65, 0.85], [0.3, 0.45, 0.38, 0.62, 0.75], color="#5fb3f9", lw=7,
            solid_capstyle="round")
    ax.text(0.5, 0.12, "K", color="#e5c07b", fontsize=34, ha="center", va="center", weight="bold")
    fig.savefig(path, facecolor="#0f1419")
    plt.close(fig)
