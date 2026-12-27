"""Běh Kedriva každých 10 minut: python -m kedrivo"""
import os
import sys
import traceback

from . import (alarms, bot, daily, dashboard, emails, health, insights, journal, macro, market_extra, news, news_reuse,
               notify, prices, reports, results, risk, rules, sentiment, signals, sizing, storage, trades)
from . import config as cfg
from .config import (MIN_RUN_GAP_MIN, IMPORTANT_NEWS_MAX_AGE_H, IMPORTANT_NEWS_SCORE, MACRO_ALERT_MIN, MORNING_HOUR,
                     PAPER_COINS, WEEKLY_HOUR, WEEKLY_WEEKDAY)
from .notify import e
from .util import from_ts, fmt_time, local, now_utc, num, price, ts, usd

STATE = "stav.json"


def dashboard_url():
    if os.environ.get("KEDRIVO_DASHBOARD_URL"):
        return os.environ["KEDRIVO_DASHBOARD_URL"]
    repo = os.environ.get("GITHUB_REPOSITORY")
    if repo and "/" in repo:
        owner, name = repo.split("/", 1)
        return f"https://{owner.lower()}.github.io/{name}/"
    return None


def run(now=None):
    now = now or ts(now_utc())
    errors = []
    warnings = []  # verze 3: problémy, které běh nezastaví (např. limit CoinGecko → stará data)
    state = storage.load(STATE, {})
    state.setdefault("last_level", None)
    hl = health.load()
    gap = health.missed(hl, now)
    print(f"Kedrivo běží: {from_ts(now).isoformat()}")
    health.check_test_switch()

    # 0) Telegram: nové zprávy a tlačítka (odpoví se až s čerstvými daty)
    bst = bot.load_state()
    updates = bot.fetch_updates(bst)
    if updates:
        print(f"Bot: {len(updates)} nových zpráv")

    # 1) zprávy + sentiment
    try:
        store, sources = news.collect(now, errors)
    except Exception as exc:
        traceback.print_exc()
        errors.append(f"Zprávy: {exc}")
        store, sources = storage.load(news.FILE, {"articles": {}}), []
    # verze 6 / B1: váhy zdrojů zpráv podle výsledků papírového účtu (přepočet 1× denně, viz konec běhu)
    src_store = storage.load("vahy_zdroju.json", {})
    sent = sentiment.analyze(store, now, insights.weights_map(src_store) if cfg.SOURCE_WEIGHTING_ENABLED else None)
    storage.save(news.FILE, store)
    print(f"Zprávy: {sum(s['ok'] for s in sources)}/{len(sources)} zdrojů OK, {len(sent['articles'])} článků, "
          f"sentiment {sent['overall']:+.2f}")

    # 2) makro kalendář, ceny, Fear & Greed, likvidace
    cal = macro.update(now, errors)
    mev = macro.events(now, cal)
    market = prices.fetch(now, errors, warnings)
    ind = prices.analyze(market, now)
    extra = market_extra.fetch(now, errors)
    for sym, i in ind.items():
        if i.get("ok"):
            print(f"  {sym}: {i['price']:.6g} $  1h {i['change1h'] or 0:+.2f} %  RSI {i['rsi'] or 0:.0f}  ATR(h) {i['atr_h_pct'] or 0:.2f} %")
        else:
            errors.append(f"{sym}: chybí cenová data")
    have_prices = any(i.get("ok") for i in ind.values())

    # 3) obchody: papír, moje, odmítnuté – SL a cíle podle 1min svíček OKX (high/low mezi běhy)
    books = {k: trades.load(k) for k in trades.BOOKS}
    candles = _candles(books, now, warnings)
    trade_events = []
    if have_prices:
        for kind, b in books.items():
            for t, evs in trades.update_book(b, market, now, manual_be=(kind == "moje"), candles=candles,
                                             funding=extra.get("funding") or {}):
                trade_events.append((kind, t, evs))

    # 4) riziko a limity
    limits = _limits(books, now)
    mrisk = risk.market_risk(ind, sent, now, mev, extra)
    print(f"Riziko: {mrisk['label']} ({mrisk['score']}/100); F&G {extra['fng'] and extra['fng']['value']}")

    # 5) návrhy – verze 4: dávkování podle šance (kalibrace z papírového účtu)
    calib_state = storage.load("kalibrace.json", {})
    # grafové pásma se kalibrují z účtu „Papír – jen graf“, ostatní z hlavního papíru
    calib, calib_events = sizing.calibrate(
        {"closed": books["papir"]["closed"] + books["papir_graf"]["closed"]}, calib_state)
    guard = sizing.guard_active(books["papir"], limits["papir"])
    # verze 6 / A2, A3: data pro pravidla (denní trend z hodinové řady, pohyb BTC) – vypnutá = jen stín
    rctx = {"h1": {s: market["coins"][s]["h1"] for s in market["coins"]},
            "btc": {"price": ind.get("BTC", {}).get("price"), "atr": ind.get("BTC", {}).get("atr_h")}}
    ev = signals.evaluate(ind, sent, mrisk, now, limits["moje"]["capital"], books["papir"],
                          limit_blocks=limits["papir"]["blocks"] + limits["moje"]["blocks"], table=calib, guard=guard,
                          rctx=rctx, paused=cfg.paused_coins(now))
    used = news_reuse.load()
    # verze 5: návrhy „jen z grafu“ obchoduje jen papírový účet „Papír – jen graf“, mně se nenavrhují
    graf_valid, news_valid = signals.split_chart_only(ev, cfg.CHART_ONLY_FOR_ME)
    # verze 6 / A4: potvrzení reakce ceny na zprávu (vypnuté = jen stín: zapíše se, jestli by se potvrdilo)
    conf = storage.load("potvrzeni.json", {"pending": {}})
    a4_dropped = _a4(conf, books, news_valid, ev, now, warnings)
    if a4_dropped:
        news_valid = [s for s in news_valid if (s["coin"], s["direction"]) not in a4_dropped]
    # verze 3: korelace a celkové riziko mého účtu (každý návrh zvlášť vůči otevřeným obchodům)
    mine, dropped = [], []
    for s in ev["suggestions"]:
        x = news_reuse.used_by(used, "moje", s, now)
        if x:  # verze 4: jedna zpráva = jeden obchod → do „Sledovaných“
            dropped.append((s, news_reuse.reason(x)))
            continue
        adj, why = signals.apply_portfolio(s, books["moje"]["open"], limits["moje"]["capital"])
        if adj:
            mine.append(adj)
        else:
            dropped.append((s, why))
    for s, why in a4_dropped.values():
        dropped.append((s, why))
    # verze 6 / B2: ztrátové hodiny blokují jen můj účet (papír obchoduje dál, aby se statistika mohla zlepšit)
    hours_blocked = insights.blocked_hours(books["papir"]) if cfg.HOUR_FILTER_ENABLED else set()
    if insights.hour_key(now) in hours_blocked:
        dropped += [(s, f"ztrátové hodiny ({insights.hour_key(now)})") for s in mine]
        mine = []
    ev["suggestions"], ev["portfolio_dropped"] = mine, dropped
    for x in mine:
        if ev["per_coin"].get(x["coin"], {}).get("suggestion"):
            ev["per_coin"][x["coin"]]["suggestion"] = x
    for x, why in dropped:
        pc = ev["per_coin"].get(x["coin"])
        if pc and pc.get("suggestion") and pc["suggestion"]["direction"] == x["direction"]:
            pc["suggestion"] = None
            pc["status"] = f"{x['direction']} by prošel (skóre {x['quality']}), ale: {why}"
    ev["best"] = mine[0] if mine else None
    if ev["best"]:
        others = [c for c in ev["candidates"] if not (c["coin"] == ev["best"]["coin"] and c["direction"] == ev["best"]["direction"])]
        ev["runner"] = others[0] if others else None
    print(f"Návrhy: {len(ev['valid'])} platných podle pravidel, pro mě {len(ev['suggestions'])}"
          f" (korelace/limity vyřadily {len(dropped)}), blokace: {ev['blocks'] or 'žádné'}")

    # 6) nové papírové obchody (stejná pravidla; blokuje trh a limity papíru; korelace a celkové riziko)
    opened = []
    if have_prices:
        # v6.2: „Papír – jen graf“ zastaven (cfg.PAPIR_GRAF_ACTIVE) – nové obchody neotevírá
        accounts = [("papir", news_valid)] + ([("papir_graf", graf_valid)] if cfg.PAPIR_GRAF_ACTIVE else [])
        for kind, valid in accounts:
            scale = limits[kind]["capital"] / limits["moje"]["capital"] if limits["moje"]["capital"] else 1
            for ps in signals.paper_entries(books[kind], valid, limits[kind], ev["market_blocks"],
                                            scale, now, used if kind == "papir" else None):
                t_new = trades.new_trade(books[kind], ps, now, kind)
                if kind == "papir":
                    news_reuse.register(used, "papir", ps, t_new["id"], now)
                    p = conf["pending"].get(rules.a4_key(ps))
                    if p is not None:
                        p.setdefault("trades", []).append([kind, t_new["id"]])
                if not cfg.TRAILING_ENABLED:
                    # verze 6 / A1 ve stínu: stejný obchod s posuvným stop-lossem v knize „stin_posuvny“
                    sh = trades.new_trade(books["stin_posuvny"], ps, now, "stin")
                    sh["trailing"], sh["orig"] = True, f"{kind}:{t_new['id']}"
                opened.append(t_new)
        # Papír – denní graf: jednou denně po půlnoci UTC, návrhy z denních svíček (tobě se nic nenavrhuje)
        try:
            opened += daily.run(books["papir_denni"], ind, extra.get("fng"), now, warnings)
        except Exception as exc:
            traceback.print_exc()
            warnings.append(f"Papír – denní graf: {exc}")
    limits = _limits(books, now)

    day0 = risk._day_start(now)
    stats = {k: trades.stats(b, now, day0) for k, b in books.items()}
    for k, b in books.items():
        trades.record_equity(b, now, stats[k]["equity"])

    sugs = bot.load_suggestions()
    al = alarms.load()
    ctx = {"now": now, "ind": ind, "sent": sent, "risk": mrisk, "limits": limits, "signals": ev, "extra": extra,
           "macro": mev, "books": books, "stats": stats, "market": market, "opened": opened,
           "events": trade_events, "sources": sources, "errors": errors, "url": dashboard_url(),
           "suggestions": sugs, "alarms": al, "bot_state": bst, "state": state, "warnings": warnings, "health": hl,
           "calibration": calib, "calibration_events": calib_events, "sizing_guard": guard, "news_used": used,
           "night_change": _night_change(market, now), "journal": journal.load(),
           "hour_stats": insights.hour_stats(books["papir"]), "hours_blocked": sorted(hours_blocked),
           "source_weights": src_store,
           "btc_hold": {k: insights.btc_hold(books[k], _btc_series(market), now, ind.get("BTC", {}).get("price"))
                        for k in ("papir", "moje", "papir_graf", "papir_denni")}}
    sent_reg = notify.Sent(now)

    # 7) odpovědi bota
    bot.ensure_commands(bst)
    bot.ensure_username(bst)
    bot.sync_suggestions(ctx)
    if not bst.get("keyboard_sent") and notify.tg_enabled():
        notify.send("Ahoj, tady Kedrivo verze 2 🤖\n\n" + reports.pomoc(), silent=True, markup=notify.MAIN_KEYBOARD)
        bst["keyboard_sent"] = True
    bot.handle(ctx, updates)
    bot.expire_suggestions(ctx)

    # 8) alerty (každý jen jednou)
    alerts(ctx, sent_reg, gap, hl)

    # 9) souhrny: hodinový / 10minutový, ranní, týdenní
    summaries(ctx, state)

    # 10) uložit a dashboard
    storage.save("kalibrace.json", calib_state)
    storage.save("potvrzeni.json", conf)
    journal.save(ctx["journal"])
    _daily_v6(ctx, src_store, books, now)
    news_reuse.save(used, now)
    for k, b in books.items():
        trades.save(k, b)
    alarms.save(al)
    bot.save_suggestions(sugs, now)
    bot.save_state(bst)
    sent_reg.save()
    hist = storage.load("riziko_historie.json", [])
    if not hist or now - hist[-1][0] >= 3000:
        hist.append([now, mrisk["score"], mrisk["level"]])
    else:
        hist[-1] = [hist[-1][0], max(hist[-1][1], mrisk["score"]), mrisk["level"]]
    storage.save("riziko_historie.json", hist[-24 * 60:], lines=True)
    state["last_level"] = mrisk["level"]
    state["last_run"] = now
    storage.save(STATE, state)
    dashboard.build(ctx)
    print("Dashboard vygenerován do docs/")

    if health.record_ok(hl, now, warnings):
        notify.send("✅ <b>Kedrivo znovu běží.</b> Poslední chyba: " + e(hl.get("last_error", "")[:300]))
        notify.send_email("✅ Kedrivo znovu běží", notify.email_html("✅ Kedrivo znovu běží",
                          f"<p>Poslední chyba byla: {e(hl.get('last_error', ''))}</p>", ctx["url"]))
    if errors:
        print("Upozornění:", *errors, sep="\n  ")
    if warnings:
        print("Varování:", *warnings, sep="\n  ")
    print("Hotovo.")
    return 0


def _btc_series(market):
    rec = market["coins"].get("BTC") or {}
    h1 = rec.get("h1", [])
    first_h1 = h1[0][0] if h1 else float("inf")
    return [p for p in rec.get("d1", []) if p[0] < first_h1] + h1


def _a4(conf, books, news_valid, ev, now, warnings):
    """Verze 6 / A4. Vrací {(mince, směr): (návrh, důvod)} návrhů, které ZAPNUTÉ pravidlo zadrží.

    Vypnuté pravidlo jen zakládá čekání a po rozhodnutí zapíše výsledek do shadow_rules obchodů (stín).
    """
    coins = {p["coin"] for p in conf.get("pending", {}).values() if p["status"] is None}
    candles = {}
    for sym in coins:
        try:
            candles[sym] = prices.okx_hourly(sym, 30)
        except Exception as exc:
            warnings.append(f"OKX hodinové svíčky {sym} (A4): {str(exc)[:60]}")
    for p in rules.a4_update(conf, candles, now):
        res = {"ok": p["status"], "why": "potvrzeno" if p["status"] else
               ("bez dat" if p.get("no_data") else "trh na zprávu nereagoval")}
        for kind, tid in p.get("trades", []):
            b = books.get(kind) or {"open": [], "closed": []}
            t = next((x for x in b["open"] + b["closed"] if x["id"] == tid), None)
            if t is not None:
                t.setdefault("shadow_rules", {})["A4"] = res
    held = {}
    mine = {(s["coin"], s["direction"]) for s in ev["suggestions"]}
    for s in news_valid:
        state, why = rules.a4_gate(conf, s, now)
        s.setdefault("shadow_rules", {})["A4"] = {"ok": {"allow": True, "reject": False}.get(state), "why": why}
        if cfg.PRICE_CONFIRM_ENABLED and state != "allow":
            held[(s["coin"], s["direction"])] = (s, why)
    if held:
        ev["suggestions"] = [x for x in ev["suggestions"] if (x["coin"], x["direction"]) not in held]
    return held


def _daily_v6(ctx, src_store, books, now):
    """Jednou denně: váhy zdrojů (B1), riziko krachu (B3); při každém běhu hlášení změn ztrátových hodin (B2)."""
    st = ctx["state"]
    day = local(now).strftime("%Y-%m-%d")
    if cfg.SOURCE_WEIGHTING_ENABLED:
        storage.save("vahy_zdroju.json", insights.update_source_weights(src_store, books["papir"], day))
    if st.get("mc_day") != day:
        storage.save("riziko_krachu.json", {"day": day, **insights.risk_of_ruin(books["papir"])})
        st["mc_day"] = day
    prev = set(st.get("hours_blocked", []))
    cur = set(ctx.get("hours_blocked", []))
    for k in sorted(cur - prev):
        notify.send(f"⏰ Hodiny <b>{e(k)}</b> jsou ztrátové (papír: průměr pod {num(cfg.HOUR_FILTER_MAX_R, 1)} R) – "
                    "v tomto čase ti nebudu navrhovat obchody. Papírový účet obchoduje dál.")
    for k in sorted(prev - cur):
        notify.send(f"⏰ Hodiny <b>{e(k)}</b> už nejsou ztrátové – návrhy v tomto čase zase chodí.")
    st["hours_blocked"] = sorted(cur)


def _limits(books, now):
    return {"papir": risk.account_limits(books["papir"], now, "papír"),
            "moje": risk.account_limits(books["moje"], now, "moje"),
            "papir_graf": risk.account_limits(books["papir_graf"], now, "papír graf")}


def _candles(books, now, warnings):
    """1min/5min svíčky z OKX pro mince s otevřeným obchodem (jeden dotaz na minci)."""
    since = {}
    for b in books.values():
        for t in b["open"]:
            c = t.get("checked", t["entry_ts"])
            since[t["coin"]] = min(since.get(t["coin"], c), c)
    out = {}
    for sym, t0 in since.items():
        try:
            out[sym] = prices.okx_candles(sym, t0, now)
        except Exception as exc:
            warnings.append(f"OKX svíčky {sym}: {str(exc)[:80]} – SL/cíle podle bodů CoinGecko")
    return out


def _night_change(market, now):
    out = {}
    for sym, rec in market["coins"].items():
        pts = prices.series(rec)
        old = [p for p in pts if p[0] <= now - 10 * 3600]
        cur = rec["current"].get("price")
        if old and cur:
            out[sym] = (cur / old[-1][1] - 1) * 100
    return out


def alerts(ctx, sent, gap, hl):
    now, r = ctx["now"], ctx["risk"]
    url = ctx["url"]

    # verze 4: přechody pásem dávkování A ↔ B
    for phase, k, text in ctx.get("calibration_events", []):
        if phase == "B":
            if not sent.done(f"kalib-B-{k}-{now // 86400}"):
                notify.send(f"📐 {e(text)}")
                sent.mark(f"kalib-B-{k}-{now // 86400}")
        else:
            notify.important(sent, f"kalib-A-{k}-{now // 86400}", f"📐 <b>Dávkování podle šance</b>\n{e(text)}", url=url)

    # verze 4: parametr obchodování změněn bez nové CONFIG_VERSION?
    st = ctx["state"]
    h = cfg.trading_params_hash()
    if st.get("config_version") == cfg.CONFIG_VERSION and st.get("config_hash") and st["config_hash"] != h:
        notify.important(sent, f"config-{h}", "⚙️ <b>Změna nastavení bez nové CONFIG_VERSION</b>\n"
                         f"Parametr obchodování se změnil, ale CONFIG_VERSION zůstala {e(cfg.CONFIG_VERSION)}. "
                         "Zvyš verzi a zapiš změnu do CONFIG_CHANGES v config.py (pravidlo v PLAN.md).",
                         email=False)
    st["config_version"], st["config_hash"] = cfg.CONFIG_VERSION, h

    if gap:
        notify.important(sent, f"mezera-{now // 3600}", f"⏱ Kedrivo neběželo {int(gap)} min (GitHub běh vynechal). "
                         "Data mezi tím mohou chybět.", email=False)

    # návrhy vstupu: do Telegramu jen nejlepší NOVÝ návrh za běh, ostatní jsou na webu (sekce Návrhy) a v /navrh
    sent_now = 0
    for s in ctx["signals"]["suggestions"]:
        if sent_now >= 1:
            break
        key = f"navrh-{s['coin']}-{s['direction']}"
        it = next((x for x in ctx["suggestions"]["items"].values() if x["coin"] == s["coin"]
                   and x["direction"] == s["direction"] and x.get("status") == "novy"), None)
        if it is None:  # nedávno odmítnutý – nenabízet znovu
            continue
        last = sent.data.get(key, 0)
        if it.get("messages") or now - last < 2 * 3600:
            continue
        others = [c for c in ctx["signals"]["candidates"] if not (c["coin"] == s["coin"] and c["direction"] == s["direction"])]
        bot.send_suggestion(ctx, s, others[0] if others else None, auto=True, important_alert=True)
        sent.mark(key)
        sent_now += 1

    # riziko na 🔴
    if r["level"] == "red" and ctx["state"].get("last_level") != "red":
        notify.important(sent, f"riziko-red-{now}", f"🔴 <b>Riziko trhu je VYSOKÉ</b> ({r['score']}/100)\n"
                         + e("; ".join(r["hard_red"]) or "součet rizikových faktorů")
                         + "\nŽádné nové návrhy ani papírové obchody, dokud se trh neuklidní.", url=url)

    # limity a pauza
    day_key = local(now).strftime("%Y-%m-%d")
    week_key = local(now).strftime("%G-%V")
    for kind, lim in ctx["limits"].items():
        if lim["day_hit"]:
            notify.important(sent, f"limit-den-{kind}-{day_key}", f"⛔ <b>Denní limit ztráty ({lim['label']})</b>\n"
                             f"Ztráta dnes {usd(lim['pnl_day'])} – nové obchody jsou pozastavené do zítřka. Nejdřív přežít, pak vydělat.", url=url)
        if lim["week_hit"]:
            notify.important(sent, f"limit-tyden-{kind}-{week_key}", f"⛔ <b>Týdenní limit ztráty ({lim['label']})</b>\n"
                             f"Ztráta tento týden {usd(lim['pnl_week'])} – pauza do pondělí.", url=url)
        if lim["pause"]:
            notify.important(sent, f"pauza-{kind}-{lim['pause_until']}", f"⏸ <b>Pauza 24 h ({lim['label']})</b>\n"
                             f"3 ztráty v řadě. Nové obchody až od {fmt_time(lim['pause_until'])}. "
                             "Pauza chrání před „vracením“ ztrát.", url=url)

    # moje obchody: cíl 1, cíl 2, stop-loss
    for kind, t, evs in ctx["events"]:
        if kind != "moje":
            continue
        for typ, t_ev, px in evs:
            if typ == "tp1":
                notify.important(sent, f"moje-tp1-{t['id']}",
                                 f"🎯 <b>Cíl 1 dosažen – můj obchod č. {t['id']}</b> ({t['coin']} {t['direction'].upper()})\n"
                                 f"Cena {price(px)}. Zavři polovinu pozice a <b>posuň stop-loss na vstup {price(t['entry'])}</b>.\n"
                                 "Kedrivo nemá přístup k burze – posun udělej ručně a potvrď tlačítkem.",
                                 markup=notify.inline([[("✅ Posunuto", f"p:{t['id']}")]]), url=url)
            elif typ == "close":
                icon = "✅" if t["pnl"] > 0 else "❌" if t["pnl"] < 0 else "➖"
                notify.important(sent, f"moje-close-{t['id']}",
                                 f"{icon} <b>Můj obchod č. {t['id']}: {t['exit_reason']}</b> ({t['coin']} {t['direction'].upper()})\n"
                                 f"Výstup {price(px)} · výsledek <b>{usd(t['pnl'], True)}</b> ({num(t['r'], 2, True)}R)", url=url)
                if not sent.done(f"plan-{t['id']}"):
                    journal.ask_plan(ctx, t)  # verze 6 / B5: dodržel jsem plán?
                    sent.mark(f"plan-{t['id']}")

    # velké zprávy z médií (sloučené do jedné zprávy za běh)
    fresh = []
    for x in ctx["sent"]["events"]:
        if now - x["published"] > IMPORTANT_NEWS_MAX_AGE_H * 3600 or not (x["crypto"] or x["macro"]):
            continue
        if abs(x["score"]) >= IMPORTANT_NEWS_SCORE or x["big"]:
            if not any(sent.done(f"zprava-{i}") for i in x["ids"]):
                fresh.append(x)
    if fresh:
        fresh.sort(key=lambda x: abs(x["score"]) * x["weight"], reverse=True)
        lines = [f"📰 <b>Velké zprávy z médií</b> ({len(fresh)})"]
        for x in fresh[:6]:
            coins = f" [{', '.join(x['coins'])}]" if x["coins"] else ""
            lines.append(num(x["score"], 2, True) +
                         f" <a href=\"{e(x['link'])}\">{e(x['title'][:120])}</a> <i>({e(x['source'])}{coins})</i>")
        if len(fresh) > 6:
            lines.append(f"…a dalších {len(fresh) - 6} na dashboardu.")
        key = "zpravy-" + fresh[0]["ids"][0]
        notify.important(sent, key, "\n".join(lines), url=url, subject=f"🚨 Kedrivo: velké zprávy z médií ({len(fresh)})")
        for x in fresh:
            for i in x["ids"]:
                sent.mark(f"zprava-{i}")

    # makro událost za 30 min
    for m in ctx["macro"]:
        if 0 < m["min"] <= MACRO_ALERT_MIN + 10:
            notify.important(sent, f"makro-{m['ts']}-{m['druh']}", reports.macro_alert(m), url=url)

    # cenové alarmy (Telegram se zvukem, bez e-mailu)
    for a in alarms.check(ctx["alarms"], ctx["market"], now):
        note = a.get("note")
        head = "🚨 Signál" if note else "🔔 Cenový alarm"
        text = (f"{head} č. {a['id']}: <b>{a['coin']} {'nad' if a['dir'] == 'nad' else 'pod'} {price(a['level'])}</b>\n"
                f"Aktuální cena {price(a.get('hit_price'))} (při zadání {price(a.get('price_at_create'))}).")
        if note:
            text += f"\n📝 {notify.e(note)}\nKedrivo nic nekupuje – nákup uděláš sám."
        notify.important(sent, f"alarm-{a['id']}-{a['created']}", text, email=bool(note))


def summaries(ctx, state):
    now = ctx["now"]
    loc = local(now)
    hour_key = loc.strftime("%Y-%m-%d %H")
    if state.get("last_hourly") != hour_key:
        text = reports.hourly_summary(ctx)
        notify.send(text)
        imgs = {}
        for sym in ("BTC", "ETH"):
            try:
                imgs[sym.lower()] = notify.chart_png(sym, ctx["market"], None, ctx["books"]["papir"]["open"] + ctx["books"]["moje"]["open"], light=True)
            except Exception as exc:
                print(f"[graf] {sym}: {exc}")
        subj = f"Kedrivo · {loc:%H:%M} · riziko {ctx['risk']['label'].lower()} · papír {usd(ctx['stats']['papir']['pnl_day'], True)} dnes"
        notify.send_email(subj, emails.hourly(ctx), images=imgs)
        state["last_hourly"] = hour_key
    elif ctx["bot_state"].get("ten_min_summary", True):
        notify.send(reports.short_summary(ctx), silent=True)

    day_key = loc.strftime("%Y-%m-%d")
    if loc.hour >= MORNING_HOUR and loc.hour < 12 and state.get("last_morning") != day_key:
        text = reports.rano(ctx)
        notify.send(text)
        notify.send_email(f"☀️ Kedrivo – ranní přehled {loc.day}. {loc.month}.",
                          notify.email_html("Ranní přehled", f'<div class="box">{notify.tg_to_html(text)}</div>', ctx["url"]))
        state["last_morning"] = day_key
    week_key = loc.strftime("%G-%V")
    if loc.weekday() == WEEKLY_WEEKDAY and loc.hour >= WEEKLY_HOUR and state.get("last_weekly") != week_key:
        text = reports.tyden(ctx, now - 7 * 86400)
        notify.send(text)
        notify.send_email(f"📅 Kedrivo – týdenní report {loc.day}. {loc.month}.",
                          notify.email_html("Týdenní report", f'<div class="box">{notify.tg_to_html(text)}</div>', ctx["url"]))
        state["last_weekly"] = week_key


def main():
    now = ts(now_utc())
    hl = health.load()
    if os.environ.get("KEDRIVO_FORCE") != "1" and hl.get("last_ok") and now - hl["last_ok"] < MIN_RUN_GAP_MIN * 60:
        print(f"Předchozí běh proběhl před {(now - hl['last_ok']) / 60:.1f} min – tento přeskakuji (dvojí spuštění).")
        return 0
    try:
        return run(now)
    except Exception as exc:
        traceback.print_exc()
        health.record_fail(now, exc)
        return 1


if __name__ == "__main__":
    sys.exit(main())
