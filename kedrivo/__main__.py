"""Hodinový běh Kedriva: python -m kedrivo"""
import os
import sys
import traceback

from . import dashboard, news, notify, paper, prices, risk, sentiment, signals, storage
from .config import SUGGESTION_COOLDOWN_H
from .util import from_ts, now_utc, ts

STATE = "stav.json"


def dashboard_url():
    repo = os.environ.get("GITHUB_REPOSITORY")  # např. jmeno/kedrivo
    if os.environ.get("KEDRIVO_DASHBOARD_URL"):
        return os.environ["KEDRIVO_DASHBOARD_URL"]
    if repo and "/" in repo:
        owner, name = repo.split("/", 1)
        return f"https://{owner.lower()}.github.io/{name}/"
    return None


def run():
    now = ts(now_utc())
    errors = []
    state = storage.load(STATE, {"last_level": None, "suggested": {}, "limit_alerts": {}})
    print(f"Kedrivo běží: {from_ts(now).isoformat()}")

    # 1) zprávy + sentiment
    try:
        store, sources = news.collect(now, errors)
    except Exception as exc:
        traceback.print_exc()
        errors.append(f"Zprávy: {exc}")
        store, sources = storage.load(news.FILE, {"articles": {}}), []
    sent = sentiment.analyze(store, now)
    storage.save(news.FILE, store)
    ok_src = sum(1 for s in sources if s["ok"])
    print(f"Zprávy: {ok_src}/{len(sources)} zdrojů OK, {len(sent['articles'])} článků za 24 h, "
          f"{len(sent['events'])} událostí, sentiment {sent['overall']:+.2f}")

    # 2) ceny + ukazatele
    market = prices.fetch(now, errors)
    ind = prices.analyze(market, now)
    for sym, i in ind.items():
        if i.get("ok"):
            print(f"  {sym}: {i['price']:.4g} $  1h {i['change1h'] or 0:+.2f} %  RSI {i['rsi'] or 0:.0f}  "
                  f"SMA50 {i['sma50'] or 0:.4g}  ATR(h) {i['atr_h_pct'] or 0:.2f} %")
        else:
            errors.append(f"{sym}: chybí cenová data")
    have_prices = all(ind.get(s, {}).get("ok") for s in paper.PAPER_COINS)

    # 3) papírové obchody: nejdřív vyhodnotit otevřené
    pp = paper.load()
    closed_now = paper.update_open(pp, market, now) if have_prices else []

    # 4) riziko a limity
    limits = risk.account_limits(pp, now)
    mrisk = risk.market_risk(ind, sent, now)
    print(f"Riziko: {mrisk['label']} ({mrisk['score']}/100) {mrisk['hard_red']}; limity: {limits['blocks'] or 'OK'}")

    # 5) návrhy vstupů a nové papírové obchody
    sigs = signals.evaluate(ind, sent, mrisk, limits, now)
    opened = paper.open_from_signals(pp, sigs, limits, now) if have_prices else []
    limits = risk.account_limits(pp, now)
    st = paper.stats(pp, now, risk._day_start(now))
    paper.record_equity(pp, now, st["equity"])
    paper.save(pp)

    hist = storage.load("riziko_historie.json", [])
    hist.append([now, mrisk["score"], mrisk["level"]])
    storage.save("riziko_historie.json", hist[-24 * 60:], lines=True)

    ctx = {"now": now, "ind": ind, "sent": sent, "risk": mrisk, "limits": limits, "signals": sigs,
           "paper": pp, "stats": st, "opened": opened, "closed_now": closed_now, "market": market,
           "sources": sources, "errors": errors, "url": dashboard_url()}

    # 6) dashboard
    dashboard.build(ctx)
    print("Dashboard vygenerován do docs/")

    # 7) Telegram: alerty + hodinový souhrn
    for sym, s in sigs.items():
        sig = s.get("signal")
        if not sig or s.get("blocked"):
            continue
        key = f"{sym}-{sig['direction']}"
        if now - state["suggested"].get(key, 0) < SUGGESTION_COOLDOWN_H * 3600:
            continue
        png = notify.chart_png(sym, market, sig, pp["open"])
        if notify.send_photo(png, notify.suggestion_caption(sig, mrisk)) or not notify.enabled():
            state["suggested"][key] = now
    if mrisk["level"] == "red" and state.get("last_level") != "red":
        notify.send_text(f"🔴 <b>Riziko trhu je VYSOKÉ</b> ({mrisk['score']}/100)\n"
                         + notify.e("; ".join(mrisk["hard_red"]) or "součet rizikových faktorů")
                         + "\nŽádné nové obchody, dokud se trh neuklidní.")
    day_key = from_ts(now).strftime("%Y-%m-%d")
    for flag, text in (("day_hit", "denní limit ztráty"), ("week_hit", "týdenní limit ztráty"),
                       ("pause", "pauza po 3 ztrátách v řadě")):
        k = f"{flag}-{day_key if flag != 'pause' else limits.get('pause_until')}"
        if limits[flag] and k not in state["limit_alerts"]:
            notify.send_text(f"⛔ <b>Kedrivo: {text}</b>\nNové obchody jsou pozastavené. "
                             "Nejdřív přežít, pak vydělat.")
            state["limit_alerts"][k] = now
    notify.send_text(notify.hourly_summary(ctx))

    state["last_level"] = mrisk["level"]
    state["limit_alerts"] = {k: v for k, v in state["limit_alerts"].items() if now - v < 14 * 86400}
    state["suggested"] = {k: v for k, v in state["suggested"].items() if now - v < 7 * 86400}
    state["last_run"] = now
    storage.save(STATE, state)
    if errors:
        print("Upozornění:", *errors, sep="\n  ")
    print("Hotovo.")
    return 0


if __name__ == "__main__":
    sys.exit(run())
