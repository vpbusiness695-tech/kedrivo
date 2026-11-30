"""Generuje dashboard do složky docs/ (GitHub Pages).

HTML/CSS/JS šablony jsou v kedrivo/web/ a kopírují se beze změny.
Data: docs/data.js (každý běh) a docs/grafy-data.js (historické řady, jednou za hodinu).
"""
import json
import shutil

from . import health, results, storage
from . import sizing as sizing_mod
from .config import (DAILY_LOSS_LIMIT, WEEKLY_LOSS_LIMIT, COIN_NAMES, COINS, DOCS_DIR, MAP_COINS, MAX_NOTIONAL_MULT, MAX_TOTAL_RISK, MIN_QUALITY,
                     MIN_QUALITY_CHART_ONLY, PAPER_COINS, RISK_PER_TRADE, SL_ATR_MULT, TP1_R, TP2_R,
                     WATCH_MIN_QUALITY, WEB_DIR, YELLOW_SIZE_FACTOR)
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
            "quality", "be_confirmed", "kind", "signal_type", "source", "reject_reason", "suggestion_id")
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
            # verze 4: stejné pořadí jako v návrzích – riziko trhu × faktor kvality, strop MAX_RISK_PER_TRADE
            qf = sizing_mod.quality_factor(pc.get("quality") or 0, ctx["books"]["papir"], "zpravy",
                                           ctx.get("calibration"), ctx.get("sizing_guard"))
            risk_usd, _ = sizing_mod.risk_for(cap, risk["level"], qf["factor"])
            qty = sizing_mod.qty_for_risk(risk_usd, i["price"], i["price"] - sl_dist)
            sizing = {"sl_dist": sl_dist, "sl_pct": sl_dist / i["price"] * 100, "risk_usd": risk_usd,
                      "qty": qty, "notional": qty * i["price"], "quality_factor": qf["factor"]}
        sug = pc.get("suggestion")
        if sug and not any(it["coin"] == sym and it["direction"] == sug["direction"] and it.get("status") == "novy"
                           for it in ctx["suggestions"]["items"].values()):
            sug = None  # už rozhodnuto (vzato/odmítnuto) – na mapě se neukazuje jako otevřený návrh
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
    active = [{k: it.get(k) for k in ("id", "coin", "direction", "quality", "entry", "sl", "tp1", "tp2", "valid_until", "status")}
              for it in sorted(ctx["suggestions"]["items"].values(), key=lambda x: -(x.get("quality") or 0))
              if it["valid_until"] > now and it.get("status") == "novy"]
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
                        "valid": c["rules_ok"] and c["quality"] >= c.get("min_quality", MIN_QUALITY)} for c in ev["candidates"]],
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
                  "min_quality": MIN_QUALITY, "min_quality_chart": MIN_QUALITY_CHART_ONLY,
                  "max_total_risk": MAX_TOTAL_RISK, "max_notional": MAX_NOTIONAL_MULT,
                  "daily_limit": DAILY_LOSS_LIMIT, "weekly_limit": WEEKLY_LOSS_LIMIT},
        "map_coins": MAP_COINS,
        "warnings": ctx.get("warnings", []),
        # verze 3: stránky Výsledky a Návrhy
        "results": results.all_results(books, now),
        "calibration": ctx.get("calibration") or {},
        "sizing_guard": ctx.get("sizing_guard"),
        "health": health.stats_24h(ctx["health"], now) if ctx.get("health") is not None else None,
        "bot": {"username": ctx["bot_state"].get("username")},
        "proposals": _proposals(ctx),
    }
    # verze 5: výsledky zpětného testu (týdenní běh) – pro stránku Zpětný test a porovnání na stránce Dávkování
    from .config import DATA_DIR
    bt_file = DATA_DIR / "backtest" / "vysledky.json"
    if bt_file.exists():
        try:
            bt = json.loads(bt_file.read_text(encoding="utf-8"))
            data["backtest_buckets"] = bt.get("buckets", {})
            _js(DOCS_DIR / "backtest-data.js", "KEDRIVO_BT", bt)
        except (OSError, ValueError) as exc:
            print(f"[dashboard] výsledky zpětného testu nejdou načíst: {exc}")
    data["v6"] = _v6(ctx, books)
    _js(DOCS_DIR / "data.js", "KEDRIVO", data)

    if ctx["market"].get("history_refreshed") or not (DOCS_DIR / "grafy-data.js").exists():
        charts = {}
        for sym in COINS:
            m = ctx["market"]["coins"][sym]
            charts[sym] = {"d1": _series(m["d1"]), "h1": _series(m["h1"][-24 * 31:]), "m5": _series(m["m5"]),
                           "cg": COINS[sym]}
        _js(DOCS_DIR / "grafy-data.js", "KEDRIVO_GRAFY", charts)


PROP_KEYS = ("id", "coin", "direction", "quality", "components", "why", "reasons", "news", "invalidation",
             "entry", "sl", "tp1", "tp2", "qty", "notional", "risk_usd", "profit_tp1", "profit_full", "rr",
             "size_factor", "portfolio", "signal_type", "ts", "valid_until", "updated_ts", "checked_ts", "status",
             "invalid_reason", "reject_reason", "closed_ts", "decided_ts", "trade_id", "atr", "sma50", "rsi")


def _spark(market, sym, now):
    """Cena za posledních 48 h (hodinové body + čerstvé ticky) pro malý graf u návrhu."""
    rec = market["coins"].get(sym) or {}
    h1 = [p for p in rec.get("h1", []) if p[0] >= now - 48 * 3600]
    last = h1[-1][0] if h1 else 0
    live = [p for p in rec.get("live", []) if p[0] > last]
    return _series(h1 + live)


def _outcome(it, books):
    book = "moje" if it.get("status") == "beru" else "odmitnute"
    if it.get("trade_id") is None:
        return None
    t = next((x for x in books[book]["open"] + books[book]["closed"] if x["id"] == it["trade_id"]
              and (book == "moje" or x.get("suggestion_id") in (None, it["id"]))), None)
    if not t:
        return None
    done = "exit_ts" in t
    return {"book": book, "pnl": t.get("pnl") if done else t.get("unrealized"), "r": t.get("r") if done else None,
            "closed": done, "exit_reason": t.get("exit_reason"), "tp1_hit": t.get("tp1_hit")}


def _proposals(ctx):
    now, items, ev = ctx["now"], list(ctx["suggestions"]["items"].values()), ctx["signals"]
    books = ctx["books"]
    active = sorted((it for it in items if it.get("status") == "novy" and it["valid_until"] > now),
                    key=lambda x: -(x.get("quality") or 0))
    act = []
    for it in active:
        d = {k: it.get(k) for k in PROP_KEYS}
        d["spark"] = _spark(ctx["market"], it["coin"], now)
        act.append(d)
    keys = {(it["coin"], it["direction"]) for it in active}
    dropped = {(s["coin"], s["direction"]): why for s, why in ev.get("portfolio_dropped", [])}
    watch = []
    for c in ev["candidates"]:
        k = (c["coin"], c["direction"])
        if k in keys or c["quality"] < WATCH_MIN_QUALITY:
            continue
        missing = list(c["failed"])
        dec = max((it for it in items if (it["coin"], it["direction"]) == k and it.get("status") in ("beru", "neberu")
                   and now - it.get("decided_ts", it["ts"]) < 6 * 3600), key=lambda x: x.get("decided_ts", 0), default=None)
        if dec:
            missing.append(f"nedávno rozhodnuto u návrhu č. {dec['id']}: "
                           + ("✅ vzato" if dec["status"] == "beru" else "❌ odmítnuto – znovu se nabídne později"))
        if k in dropped:
            missing.append(dropped[k])
        if ev["blocks"]:
            missing.append("; ".join(ev["blocks"]))
        watch.append({"coin": c["coin"], "direction": c["direction"], "quality": c["quality"],
                      "components": c["components"], "missing": missing or ["čeká na další běh"],
                      "signal_type": c.get("signal_type"), "min_quality": c.get("min_quality")})
    watch = watch[:12]
    invalid = sorted((it for it in items if it.get("status") == "neplatny" and now - it.get("closed_ts", 0) < 12 * 3600),
                     key=lambda x: -x.get("closed_ts", 0))
    hist = sorted((it for it in items if it.get("status") != "novy" or it["valid_until"] <= now),
                  key=lambda x: -x["ts"])[:50]
    return {
        "active": act,
        "watch": watch,
        "invalid": [{**{k: it.get(k) for k in PROP_KEYS}, "outcome": _outcome(it, books)} for it in invalid[:10]],
        "history": [{**{k: it.get(k) for k in ("id", "coin", "direction", "quality", "ts", "status", "entry",
                                                 "invalid_reason", "reject_reason", "signal_type")},
                     "outcome": _outcome(it, books)} for it in hist],
        "blocks": ev["blocks"],
    }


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


def _a1_compare(books):
    """A1 ve stínu: obchody s posuvným stopem (kniha stin_posuvny) vs. stejné obchody skutečně."""
    pairs = []
    for t in books.get("stin_posuvny", {}).get("closed", []):
        kind, _, tid = (t.get("orig") or "").partition(":")
        b = books.get(kind) or {"closed": []}
        o = next((x for x in b["closed"] if str(x["id"]) == tid), None)
        if o is not None:
            pairs.append((o, t))
    n = len(pairs)
    if not n:
        return {"n": 0}
    return {"n": n, "real_pnl": round(sum(o["pnl"] for o, _ in pairs), 2),
            "shadow_pnl": round(sum(s["pnl"] for _, s in pairs), 2),
            "real_r": round(sum(o["r"] for o, _ in pairs) / n, 2),
            "shadow_r": round(sum(s["r"] for _, s in pairs) / n, 2),
            "trailing_exits": sum(1 for _, s in pairs if s.get("exit_reason") == "posuvný stop")}


def _v6(ctx, books):
    from . import config as cfg
    from .config import DATA_DIR
    ruin = {}
    try:
        ruin = json.loads((DATA_DIR / "riziko_krachu.json").read_text(encoding="utf-8"))
    except (OSError, ValueError):
        pass
    srcs = (ctx.get("source_weights") or {}).get("sources", {})
    j = ctx.get("journal") or {"items": {}}
    hold = {}
    for k, h in (ctx.get("btc_hold") or {}).items():
        if h:
            hold[k] = {kk: vv for kk, vv in h.items() if kk != "curve"}
            hold[k]["curve"] = h["curve"][-24 * 90:]
    return {
        "flags": {"A1": cfg.TRAILING_ENABLED, "A2": cfg.HTF_FILTER_ENABLED, "A3": cfg.BTC_LEADER_ENABLED,
                  "A4": cfg.PRICE_CONFIRM_ENABLED, "B1": cfg.SOURCE_WEIGHTING_ENABLED, "B2": cfg.HOUR_FILTER_ENABLED},
        "a1": _a1_compare(books),
        "hours": ctx.get("hour_stats") or [], "hours_blocked": ctx.get("hours_blocked") or [],
        "hour_min_n": cfg.HOUR_FILTER_MIN_N, "hour_max_r": cfg.HOUR_FILTER_MAX_R,
        "sources": sorted(({"source": k, **v} for k, v in srcs.items()), key=lambda x: (-x["n"], x["source"])),
        "source_min_n": cfg.SOURCE_MIN_N,
        "ruin": ruin, "btc_hold": hold,
        "journal_n": len(j.get("items", {})),
    }
