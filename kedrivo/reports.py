"""Texty zpráv pro Telegram (HTML) a e-mail."""
from .config import (COIN_NAMES, COINS, DAILY_LOSS_LIMIT, LOSS_STREAK, MIN_QUALITY, SUGGESTION_VALID_H,
                     TP1_R, TP2_R, WEEKLY_LOSS_LIMIT)
from . import sizing
from .notify import e
from .risk import _musd
from .util import fmt_dt, fmt_time, local, num, pct, price, usd

DIR = {"long": "LONG 📈", "short": "SHORT 📉"}
BOOK_CZ = {"papir": "Papír", "moje": "Moje", "odmitnute": "Odmítnuté", "papir_graf": "Papír – jen graf",
           "papir_denni": "Papír – denní graf"}


def _sent_word(s):
    return "pozitivní" if s >= 0.25 else "negativní" if s <= -0.25 else "neutrální"


def _risk_line(r):
    return f"{r['emoji']} <b>{r['label']}</b> ({r['score']}/100)"


def _fng_line(extra):
    f = extra.get("fng")
    if not f:
        return "Fear & Greed: nedostupné"
    y = f" (včera {f['yesterday']})" if f.get("yesterday") is not None else ""
    return f"Fear & Greed: <b>{f['value']}</b> – {e(f['label'])}{y}"


def _liq_line(extra):
    liq = extra.get("liq")
    if not liq:
        return "Likvidace: nedostupné (OKX)"
    span_h = (liq.get("now", 0) - liq.get("since", 0)) / 3600 if liq.get("now") else 24
    s24 = "24 h" if span_h >= 23 else f"{num(max(span_h, 1), 0)} h sběru"
    s = f"Likvidace (OKX): 1 h {_musd(liq['h1_usd'])} · {s24} {_musd(liq['h24_usd'])}"
    if liq.get("h24_usd"):
        s += f" (longy {num(liq['h24_long'] / liq['h24_usd'] * 100, 0)} %)"
    fr = liq.get("funding") or extra.get("funding") or {}
    if fr:
        s += " · funding " + ", ".join(f"{k} {num(v * 100, 3, True)} %" for k, v in fr.items() if k in ("BTC", "ETH"))
    return s


def _trade_line(t, kind=None):
    tag = f"#{t['id']} " if kind == "moje" else ""
    be = " · SL na vstupu" if t.get("tp1_hit") and abs(t["sl"] - t["entry"]) < 1e-12 else ""
    tp1 = " · ✅ cíl 1" if t.get("tp1_hit") else ""
    return (f"• {tag}{t['coin']} {t['direction'].upper()} @ {price(t['entry'])} · SL {price(t['sl'])} · "
            f"cíl 1 {price(t['tp1'])} · cíl 2 {price(t['tp2'])} · <b>{usd(t.get('unrealized', 0), True)}</b>{tp1}{be}")


# ------------------------------------------------------------------ návrh

def suggestion(s, runner=None, auto=False):
    d = DIR[s["direction"]]
    head = f"🎯 <b>{'Nový návrh' if auto else 'Nejlepší obchod teď'}: {s['coin']} {d}</b> · skóre <b>{s['quality']}</b>/100"
    pf = s.get("portfolio") or {}
    # verze 4: jeden řádek o velikosti spojuje faktor kvality, riziko trhu, korelaci i strop
    half = ""
    typ = "📰 + 📈 zprávy i graf" if s.get("signal_type", "zpravy") == "zpravy" else "📈 jen graf"
    lines = [
        head,
        f"Typ: {typ} · Proč vyhrál: {e(s['why'])}",
        "",
        f"Vstup: <b>{price(s['entry'])}</b>",
        f"Stop-loss: <b>{price(s['sl'])}</b> (1,5 × ATR)",
        f"Cíl 1: <b>{price(s['tp1'])}</b> ({num(TP1_R, 1)}R – zavři polovinu, SL posuň na vstup)",
        f"Cíl 2: <b>{price(s['tp2'])}</b> ({num(TP2_R, 0)}R)",
        f"Velikost: <b>{e(sizing.size_line(s))}</b>",
        f"Pozice: {num(s['qty'], 5)} {s['coin']} ≈ {usd(s['notional'])}{half}",
        f"Riziko: <b>{usd(s['risk_usd'])}</b> · zisk při cíli 1: {usd(s['profit_tp1'])} · při cíli 2 celkem: <b>{usd(s['profit_full'])}</b>",
    ]
    for note in pf.get("notes", []):
        if note.startswith("Už máš otevřeno"):
            continue  # korelace je už v řádku Velikost
        lines.append(f"⚖️ {e(note)}")
    if pf:
        lines.append(f"Celkové riziko po vstupu: <b>{num(pf['risk_after_pct'], 1)} %</b> (limit {num(pf['risk_limit_pct'], 0)} %)")
    lines += ["", "<b>Důvody</b>"]
    for n in s["news"]:
        cnt = f", {n['count']}× zdroje" if n.get("count", 1) > 1 else ""
        lines.append(f'📰 <a href="{e(n["link"])}">{e(n["title"][:120])}</a> ({e(n["source"])}, {num(n["score"], 2, True)}{cnt})')
    for r in s["reasons"]:
        lines.append(f"• {e(r)}")
    lines += ["", f"⚠️ {e(s['invalidation'])}",
              f"⏳ Platí do {fmt_time(s['valid_until'])} – dokud podmínky trvají, platnost se prodlužuje."]
    h = s.get("history") or {}
    if h.get("same") and h["same"]["n"] >= 5:
        x = h["same"]
        lines.append(f"📊 Podobné papírové obchody ({s['coin']} {s['direction']}): {x['n']}×, úspěšnost {num(x['winrate'], 0)} %, průměr {num(x['avg_r'], 2, True)}R")
    elif h.get("direction") and h["direction"]["n"] >= 5:
        x = h["direction"]
        lines.append(f"📊 Papírové {s['direction']} obchody: {x['n']}×, úspěšnost {num(x['winrate'], 0)} %, průměr {num(x['avg_r'], 2, True)}R")
    else:
        n = (h.get("direction") or {}).get("n", 0)
        lines.append(f"📊 Historická úspěšnost: zatím málo dat ({n} papírových obchodů tohoto směru).")
    if runner:
        lines.append(f"🥈 Druhý nejlepší: {runner['coin']} {runner['direction']} se skóre {runner['quality']}"
                     + (f" – {e(', '.join(runner['failed'][:2]))}" if runner["failed"] else ""))
    # v6.1: hodinové návrhy jsou podle zpětného testu po nákladech zhruba na nule → jen jako informace
    lines.append("ℹ️ <i>Hodinové návrhy ve zpětném testu po nákladech nevydělávají – ber je jako informaci, "
                 "ne jako signál k obchodu.</i>")
    lines.append("<i>Jen návrh, ne investiční doporučení.</i>")
    return "\n".join(lines)


def suggestion_caption(s):
    return (f"🎯 {s['coin']} {DIR[s['direction']]} · skóre {s['quality']}/100\n"
            f"Vstup {price(s['entry'])} · SL {price(s['sl'])} · cíl 1 {price(s['tp1'])} · cíl 2 {price(s['tp2'])}")


def no_trade(ev, risk):
    lines = ["🤷 <b>Teď žádný dobrý obchod není.</b>"]
    if ev["blocks"]:
        lines.append("Důvod: " + e("; ".join(ev["blocks"])))
    top = ev["candidates"][:3]
    if top:
        lines.append("")
        lines.append("Nejblíž byli:")
        for c in top:
            why = ", ".join(c["failed"]) or "pravidla splněna, ale blokováno"
            lines.append(f"• {c['coin']} {c['direction']} – skóre {c['quality']}: {e(why)}")
    lines.append("")
    lines.append(f"Návrh vzniká jen při shodě zpráv a grafu a skóre aspoň {MIN_QUALITY}. Nic nevymýšlím. "
                 f"Riziko trhu: {_risk_line(risk)}.")
    return "\n".join(lines)


# ------------------------------------------------------------------ souhrny

def prices_block(ctx):
    out = []
    for sym in COINS:
        i = ctx["ind"].get(sym, {})
        s = ctx["sent"]["coins"][sym]["score"]
        ch, ch1 = i.get("change24h"), i.get("change1h")
        out.append(f"{sym} {price(i.get('price'))} · 24h {pct(ch) if ch is not None else '–'}"
                   f" · 1h {pct(ch1, 2) if ch1 is not None else '–'} · sent. {num(s, 2, True)}")
    return out


def short_summary(ctx):
    r, st = ctx["risk"], ctx["stats"]["papir"]
    btc, eth = ctx["ind"].get("BTC", {}), ctx["ind"].get("ETH", {})
    lines = [f"⏱ {fmt_time(ctx['now'])} · {r['emoji']} {r['label']} {r['score']}/100",
             f"BTC {price(btc.get('price'))} ({pct(btc.get('change1h'), 2)} 1h) · ETH {price(eth.get('price'))} ({pct(eth.get('change1h'), 2)} 1h)",
             f"Papír {usd(st['equity'])} ({usd(st['pnl_day'], True)} dnes) · otevřeno {st['open']}"]
    mo = ctx["books"]["moje"]["open"]
    if mo:
        lines.append(f"Moje: {len(mo)} otevřené, {usd(sum(t.get('unrealized', 0) for t in mo), True)}")
    blocks = ctx["signals"]["blocks"]
    if blocks:
        lines.append("⛔ " + e(blocks[0]))
    return "\n".join(lines)


def hourly_summary(ctx):
    r = ctx["risk"]
    lines = [f"<b>🕐 Kedrivo · {fmt_dt(ctx['now'])}</b>", f"Riziko trhu: {_risk_line(r)}"]
    if r["hard_red"] or r.get("min_yellow"):
        lines.append("⚠️ " + e("; ".join(r["hard_red"] + r.get("min_yellow", []))))
    lines += [_fng_line(ctx["extra"]), _liq_line(ctx["extra"]), "", "<b>Ceny</b>"] + prices_block(ctx)
    lines.append(f"Nálada zpráv: {num(ctx['sent']['overall'], 2, True)} ({_sent_word(ctx['sent']['overall'])})")
    lines += [""] + trades_block(ctx)
    lines += [""] + limits_block(ctx)
    sugs = ctx["signals"]["suggestions"]
    if sugs:
        lines += ["", "<b>Platné návrhy</b>: " + ", ".join(f"{s['coin']} {s['direction'].upper()} ({s['quality']})" for s in sugs)]
    nxt = [m for m in ctx["macro"] if 0 <= m["min"] <= 24 * 60]
    if nxt:
        lines.append("📅 Dnes/zítra: " + ", ".join(f"{e(m['nazev'])} {fmt_time(m['ts'])}" for m in nxt[:3]))
    if ctx["errors"]:
        lines += ["", "⚠️ Problémy: " + e("; ".join(ctx["errors"])[:400])]
    if ctx.get("url"):
        lines += ["", f'<a href="{e(ctx["url"])}">Otevřít dashboard</a>']
    return "\n".join(lines)


def trades_block(ctx):
    st = ctx["stats"]["papir"]
    out = ["<b>Papírové obchody</b>"]
    po = ctx["books"]["papir"]["open"]
    out += [_trade_line(t) for t in po] or ["• žádný otevřený"]
    for kind, t, evs in ctx.get("events", []):
        if kind != "papir":
            continue
        for typ, _, px in evs:
            if typ == "tp1":
                out.append(f"🎯 cíl 1: {t['coin']} {t['direction'].upper()} @ {price(px)} – polovina zavřena, SL na vstup")
            elif typ == "close":
                icon = "✅" if t["pnl"] > 0 else "➖" if t["pnl"] == 0 else "❌"
                out.append(f"{icon} uzavřeno: {t['coin']} {t['direction'].upper()} ({t['exit_reason']}) {usd(t['pnl'], True)}")
    for t in ctx.get("opened", []):
        tag = " (denní graf)" if t.get("timeframe") == "1D" else ""
        out.append(f"🆕 otevřeno{tag}: {t['coin']} {t['direction'].upper()} @ {price(t['entry'])}")
    wr = f"{num(st['winrate'], 0)} %" if st["winrate"] is not None else "–"
    out.append(f"Hodina {usd(st['pnl_hour'], True)} · Den {usd(st['pnl_day'], True)} · Celkem {usd(st['pnl_total'], True)}")
    out.append(f"Účet {usd(st['equity'])} · Úspěšnost {wr} ({st['trades']}) · Max. propad {num(st['max_dd'], 1)} %")
    mo = ctx["books"]["moje"]["open"]
    if mo:
        out += ["", "<b>Moje obchody</b>"] + [_trade_line(t, "moje") for t in mo]
    sg = ctx["stats"].get("papir_graf")
    if sg:
        go = ctx["books"]["papir_graf"]["open"]
        out.append(f"Papír – jen graf: {usd(sg['equity'])} ({usd(sg['pnl_day'], True)} dnes) · otevřeno {len(go)}"
                   f" · uzavřeno {sg['trades']}")
    sd = ctx["stats"].get("papir_denni")
    if sd:
        do = ctx["books"]["papir_denni"]["open"]
        out.append(f"Papír – denní graf: {usd(sd['equity'])} ({usd(sd['pnl_day'], True)} dnes) · otevřeno {len(do)}"
                   f" · uzavřeno {sd['trades']}")
    return out


def limits_block(ctx):
    out = []
    for kind in ("papir", "moje"):
        lim = ctx["limits"][kind]
        out.append(f"Limity {BOOK_CZ[kind].lower()}: den {num(lim['day_used_pct'], 0)} % · týden {num(lim['week_used_pct'], 0)} %"
                   f" · ztráty v řadě {lim['streak']}/{lim['streak_max']}")
    blocks = ctx["signals"]["blocks"]
    if blocks:
        out.append("⛔ " + e("; ".join(blocks)))
    return out


def stav(ctx):
    r = ctx["risk"]
    lines = [f"<b>📊 Stav · {fmt_dt(ctx['now'])}</b>", f"Riziko trhu: {_risk_line(r)}",
             _fng_line(ctx["extra"]), _liq_line(ctx["extra"]), ""] + prices_block(ctx)
    sp, sm = ctx["stats"]["papir"], ctx["stats"]["moje"]
    lines += ["", f"Papírový účet: <b>{usd(sp['equity'])}</b> ({usd(sp['pnl_total'], True)} celkem, {usd(sp['pnl_day'], True)} dnes)",
              f"Moje obchody: {usd(sm['pnl_total'], True)} celkem · otevřené {sm['open']}"]
    lines += [""] + limits_block(ctx)
    lines += [""] + by_config_lines(ctx)
    return "\n".join(lines)


def by_config_lines(ctx):
    """Verze 4: výsledky papíru a mého účtu rozdělené podle CONFIG_VERSION (kdy jaké nastavení platilo)."""
    from .config import CONFIG_VERSION
    out = [f"<b>Podle nastavení</b> (teď {e(CONFIG_VERSION)})"]
    for kind, lbl in (("papir", "Papír"), ("moje", "Moje")):
        groups = {}
        for t in ctx["books"][kind]["closed"]:
            groups.setdefault(t.get("config_version", "v3"), []).append(t)
        if not groups:
            out.append(f"{lbl}: zatím žádný uzavřený obchod")
            continue
        parts = []
        for v in sorted(groups):
            g = groups[v]
            avg = sum(t["r"] for t in g) / len(g)
            parts.append(f"{e(v)}: {len(g)} obch., {num(avg, 2, True)}R, {usd(sum(t['pnl'] for t in g), True)}")
        out.append(f"{lbl}: " + " · ".join(parts))
    return out


def kalibrace(ctx):
    """/kalibrace – dávkování podle šance (verze 4)."""
    tab = ctx.get("calibration") or {}
    lines = ["<b>📐 Dávkování podle šance</b>",
             "Velikost obchodu podle pásma skóre. Fáze A = málo dat (jen zmenšovat), "
             "fáze B = ověřeno (čtvrtinový Kelly z dolní hranice úspěšnosti).", ""]
    for k, row in tab.items():
        if row["n"] == 0 and k.startswith("graf"):
            continue
        wr = "–" if row["winrate"] is None else f"{num(row['winrate'], 0)} %"
        lo = "–" if row["winrate_low"] is None else f"{num(row['winrate_low'], 0)} %"
        ar = "–" if row["avg_r"] is None else num(row["avg_r"], 2, True) + "R"
        lines.append(f"<b>{e(k)}</b>: {row['n']}/{row['min_n']} obch. · úspěšnost {wr} (≥ {lo}) · průměr {ar} · "
                     f"fáze {row['phase']} · faktor <b>{num(row['factor'] * 100, 0)} %</b>")
    if ctx.get("sizing_guard"):
        lines += ["", f"⚠️ Pojistka: {e(ctx['sizing_guard'])} → faktor max 100 %."]
    return "\n".join(lines)


def obchody(ctx):
    lines = ["<b>📈 Otevřené obchody</b>", "", "<b>Moje</b>"]
    mo = ctx["books"]["moje"]["open"]
    lines += [_trade_line(t, "moje") for t in mo] or ["• žádný (návrh přijmeš tlačítkem ✅ Beru)"]
    lines += ["", "<b>Papírové</b>"]
    lines += [_trade_line(t) for t in ctx["books"]["papir"]["open"]] or ["• žádný"]
    if mo:
        lines += ["", "Ruční uzavření: <code>/zavri číslo cena</code>, např. <code>/zavri " + str(mo[0]["id"]) + " " + f"{mo[0]['last_price']:.6g}" + "</code>"]
    return "\n".join(lines)


def navrhy(ctx, active):
    if not active:
        return "Žádné platné návrhy. Zkus 🔍 Najdi obchod."
    lines = ["<b>🎯 Platné návrhy</b>"]
    for s in active:
        st = {"novy": "čeká na rozhodnutí", "beru": "✅ beru", "neberu": "❌ neberu"}.get(s.get("status"), s.get("status"))
        lines.append(f"• {s['coin']} {DIR[s['direction']]} skóre {s['quality']} · vstup {price(s['entry'])} · SL {price(s['sl'])}"
                     f" · cíle {price(s['tp1'])} / {price(s['tp2'])} · do {fmt_time(s['valid_until'])} · {st}")
    return "\n".join(lines)


def riziko(ctx):
    r = ctx["risk"]
    lines = [f"⚖️ Riziko trhu {_risk_line(r)}"]
    for c in r["components"]:
        lines.append(f"• {e(c['nazev'])}: <b>{num(c['body'], 1)}/{c['max']}</b> – {e(c['hodnota'])}")
    if r["hard_red"]:
        lines.append("🔴 " + e("; ".join(r["hard_red"])))
    if r.get("min_yellow"):
        lines.append("🟡 " + e("; ".join(r["min_yellow"])))
    lines += ["", "<b>Limity</b>"]
    for kind in ("papir", "moje"):
        lim = ctx["limits"][kind]
        lines.append(f"{BOOK_CZ[kind]}: den {usd(min(0, lim['pnl_day']))} z −{usd(lim['day_limit'])} ({num(lim['day_used_pct'], 0)} %), "
                     f"týden {usd(min(0, lim['pnl_week']))} z −{usd(lim['week_limit'])} ({num(lim['week_used_pct'], 0)} %), "
                     f"série {lim['streak']}/{lim['streak_max']}, otevřeno {lim['open']}/{lim['open_max']}"
                     + (f", pauza do {fmt_dt(lim['pause_until'])}" if lim.get("pause_until") else ""))
    return "\n".join(lines)


def zpravy(ctx, n=8):
    ev = [x for x in ctx["sent"]["events"] if abs(x["score"]) >= 0.3]
    ev.sort(key=lambda x: abs(x["score"]) * x["weight"], reverse=True)
    lines = [f"<b>📰 Nejdůležitější zprávy za 24 h</b> (nálada {num(ctx['sent']['overall'], 2, True)})"]
    for x in ev[:n]:
        cnt = f" · {x['count']}×" if x["count"] > 1 else ""
        coins = " " + ",".join(x["coins"]) if x["coins"] else ""
        lines.append(f"{num(x['score'], 2, True)} <a href=\"{e(x['link'])}\">{e(x['title'][:110])}</a> <i>({e(x['source'])}{cnt}{coins})</i>")
    return "\n".join(lines)


def _book_stats_line(name, st):
    if not st["trades"]:
        return f"<b>{name}</b>: zatím žádný uzavřený obchod (otevřeno {st['open']})"
    dd = "" if name == BOOK_CZ["odmitnute"] else f" · max. propad {num(st['max_dd'], 1)} %"  # odmítnuté nemají limity
    return (f"<b>{name}</b>: {st['trades']} obchodů · úspěšnost {num(st['winrate'], 0)} % · "
            f"výsledek {usd(st['realized'], True)} · průměr {num(st['avg_r'], 2, True)}R{dd}")


def vysledky(ctx):
    lines = ["<b>📊 Výsledky: papír vs. moje vs. odmítnuté</b>"]
    for kind in ("papir", "papir_graf", "papir_denni", "moje", "odmitnute"):
        if kind in ctx["stats"]:
            lines.append(_book_stats_line(BOOK_CZ[kind], ctx["stats"][kind]))
    so, sm = ctx["stats"]["odmitnute"], ctx["stats"]["moje"]
    if so["trades"]:
        lines.append("")
        lines.append(f"Odmítnuté návrhy by celkem udělaly {usd(so['realized'], True)}"
                     + (" – odmítání ti zatím pomáhá." if so["realized"] < 0 else " – odmítáním přicházíš o zisk."))
    if sm["trades"] and ctx["stats"]["papir"]["trades"]:
        lines.append(f"Moje průměrné R {num(sm['avg_r'], 2, True)} vs. papír {num(ctx['stats']['papir']['avg_r'], 2, True)}.")
    return "\n".join(lines)


def kalendar(ctx, days=7):
    ev = [m for m in ctx["macro"] if -30 <= m["min"] <= days * 1440]
    if not ev:
        return "📅 Žádné velké makro události v příštích 7 dnech."
    lines = ["<b>📅 Makro události na 7 dní</b>"]
    for m in ev:
        det = "; ".join(f"{d['co']}: očekávání {d['ocekavani'] or '–'}, minule {d['predchozi'] or '–'}" for d in m.get("detail", [])[:3])
        d = local(m["ts"])
        lines.append(f"• <b>{d.day}. {d.month}. {d:%H:%M}</b> {e(m['nazev'])}" + (f"\n   <i>{e(det)}</i>" if det else ""))
    lines.append("\n30 min před událostí přijde 🚨 upozornění; ±30 min kolem ní nevznikají návrhy.")
    return "\n".join(lines)


def macro_alert(m):
    lines = [f"📅 <b>Za {int(round(m['min']))} min: {e(m['nazev'])}</b> ({fmt_time(m['ts'])})"]
    for d in m.get("detail", []):
        lines.append(f"• {e(d['co'])}: očekávání <b>{e(d['ocekavani'] or '–')}</b>, minule {e(d['predchozi'] or '–')}")
    if not m.get("detail"):
        lines.append("• Očekávání: nejsou k dispozici (ruční záznam v kalendáři).")
    lines.append(f"Jak trh obvykle reaguje: {e(m['reakce'])}")
    lines.append("Od teď do 30 min po zveřejnění nevznikají nové návrhy, riziko je aspoň 🟡.")
    return "\n".join(lines)


def alarmy(a):
    if not a["active"]:
        return "🔔 Žádné aktivní alarmy. Přidáš: <code>/alarm BTC 90000</code>"
    lines = ["<b>🔔 Aktivní cenové alarmy</b>"]
    for al in a["active"]:
        note = f" – 📝 {e(al['note'])}" if al.get("note") else ""
        lines.append(f"{al['id']}. {al['coin']} {al['dir']} {price(al['level'])} (zadáno při {price(al['price_at_create'])}){note}")
    return "\n".join(lines)


def pomoc():
    return "\n".join([
        "<b>🤖 Kedrivo – příkazy</b>",
        "/navrh – nejlepší aktuální obchod (🔍 Najdi obchod)",
        "/stav – riziko, ceny, stav účtu (📊 Stav)",
        "/obchody – otevřené obchody, moje i papírové (📈 Obchody)",
        "/navrhy – platné návrhy",
        "/riziko – rozpad skóre rizika a čerpání limitů",
        "/zpravy – nejdůležitější zprávy za 24 h",
        "/graf BTC – graf mince",
        "/vysledky – papír vs. moje vs. odmítnuté",
        "/ticho, /hlasite – vypne/zapne tiché 10minutové souhrny",
        "/kalendar – makro události na 7 dní",
        "/alarm BTC 90000 · /alarm SOL -5% koupit · /alarmy · /zrus_alarm 1 – cenové alarmy a signály (i jiné mince z OKX, např. /alarm TAO -10%)",
        "/zavri 3 61000 – ručně uzavřít můj obchod č. 3 za danou cenu",
        "/rano – ranní přehled · /tyden – týdenní report",
        "/kalibrace – dávkování podle šance (pásma skóre)",
        "/denik – deník rozhodnutí · /preskocit – přeskočit otázku deníku",
        "/pomoc – tento seznam",
        "",
        "Odpověď přijde do ~10 minut (Kedrivo běží každých 10 min).",
    ])


# ------------------------------------------------------------------ ranní přehled a týden

def rano(ctx):
    now = ctx["now"]
    lines = [f"<b>☀️ Ranní přehled · {fmt_dt(now)}</b>", f"Riziko trhu: {_risk_line(ctx['risk'])}", _fng_line(ctx["extra"]),
             _liq_line(ctx["extra"]), "", "<b>Přes noc (posledních 10 h)</b>"]
    for sym in COINS:
        i = ctx["ind"].get(sym, {})
        ch = ctx.get("night_change", {}).get(sym)
        lines.append(f"{sym} {price(i.get('price'))} · noc {pct(ch, 2) if ch is not None else '–'} · 24h {pct(i.get('change24h'))}")
    big = [x for x in ctx["sent"]["events"] if now - x["published"] <= 10 * 3600 and (abs(x["score"]) >= 0.6 or x["big"])]
    big.sort(key=lambda x: abs(x["score"]) * x["weight"], reverse=True)
    if big:
        lines += ["", "<b>Velké zprávy</b>"]
        for x in big[:4]:
            lines.append(f"{num(x['score'], 2, True)} <a href=\"{e(x['link'])}\">{e(x['title'][:110])}</a>")
    today = [m for m in ctx["macro"] if 0 <= m["min"] <= 16 * 60]
    lines += ["", "<b>Dnešní makro události</b>"]
    lines += [f"• {fmt_time(m['ts'])} {e(m['nazev'])}" for m in today] or ["• žádné"]
    lines += [""] + trades_block(ctx)
    if ctx.get("health") is not None:
        from .health import stats_24h
        h = stats_24h(ctx["health"], now)
        lines += ["", f"<b>Zdraví Kedriva (24 h)</b>: {h['runs']} běhů z ~{h['expected']}, včas "
                  f"{h['on_time_pct'] if h['on_time_pct'] is not None else '–'} %, nejdelší mezera "
                  f"{h['max_gap_min'] if h['max_gap_min'] is not None else '–'} min"
                  + (f", chyb {h['errors']}" if h["errors"] else "")]
    return "\n".join(lines)


def _week_trades(book, since):
    return [t for t in book["closed"] if t.get("exit_ts", 0) >= since]


def tyden(ctx, since):
    books = ctx["books"]
    lines = [f"<b>📅 Týdenní report · {fmt_dt(ctx['now'])}</b>", ""]
    from .trades import stats as tstats
    for kind in ("papir", "moje", "odmitnute"):
        wk = _week_trades(books[kind], since)
        st = tstats({"closed": wk, "open": books[kind]["open"], "equity": [], "start_capital": books[kind]["start_capital"]})
        if not wk:
            lines.append(f"<b>{BOOK_CZ[kind]}</b>: tento týden žádný uzavřený obchod")
            continue
        lines.append(f"<b>{BOOK_CZ[kind]}</b>: {st['trades']} obchodů · úspěšnost {num(st['winrate'], 0)} % · "
                     f"{usd(st['realized'], True)} · průměr zisk {usd(st['avg_win']) if st['avg_win'] else '–'}"
                     f" / ztráta {usd(st['avg_loss']) if st['avg_loss'] else '–'}")
        if st["best"]:
            b, w = st["best"], st["worst"]
            lines.append(f"   nejlepší {b['coin']} {b['direction']} {usd(b['pnl'], True)} · nejhorší {w['coin']} {w['direction']} {usd(w['pnl'], True)}")
    sp = ctx["stats"]["papir"]
    lines.append(f"Největší propad papírového účtu: {num(sp['max_dd'], 1)} %")
    for k, lbl in (("papir", "Papír"), ("moje", "Moje")):
        h = (ctx.get("btc_hold") or {}).get(k)
        if h:  # verze 6 / B4
            lines.append(f"{lbl} vs. držení BTC: účet {usd(h['account_pnl'], True)}, BTC {usd(h['hold_pnl'], True)} → program je o "
                         f"{num(abs(h['diff_pct']), 1)} % {'lepší' if h['diff_pct'] >= 0 else 'horší'}")
    mistakes, recs = analyze_mistakes(ctx, since)
    lines += ["", "<b>Nejčastější chyby</b>"]
    lines += [f"• {e(m)}" for m in mistakes] or ["• žádné zjištěné chyby 👍"]
    lines += ["", "<b>Doporučení</b>"] + [f"• {e(r)}" for r in recs]
    return "\n".join(lines)


def analyze_mistakes(ctx, since):
    books = ctx["books"]
    mine = [t for t in books["moje"]["closed"] + books["moje"]["open"] if t["entry_ts"] >= since or t.get("exit_ts", 0) >= since]
    mistakes, recs = [], []
    against = [t for t in mine if not t.get("trend_ok", True)]
    if against:
        mistakes.append(f"{len(against)}× obchod proti trendu (cena na špatné straně 50h průměru)")
        recs.append("Ber jen návrhy ve směru trendu – proti trendu je úspěšnost obvykle nižší.")
    late = [t for t in mine if t.get("late")]
    if late:
        mistakes.append(f"{len(late)}× převzatý návrh až po vypršení platnosti")
        recs.append(f"Rozhoduj se do {SUGGESTION_VALID_H} h od návrhu; starý návrh už nemusí platit.")
    blocked = [t for t in mine if t.get("blocked_at_entry")]
    if blocked:
        mistakes.append(f"{len(blocked)}× obchod v době vyčerpaných limitů nebo pauzy")
        recs.append(f"Dodržuj limity (den {num(DAILY_LOSS_LIMIT*100, 0)} %, týden {num(WEEKLY_LOSS_LIMIT*100, 0)} %, pauza po {LOSS_STREAK} ztrátách).")
    no_be = [t for t in mine if t.get("tp1_hit") and not t.get("be_confirmed") and t.get("exit_reason") != "cíl 2"]
    if no_be:
        mistakes.append(f"{len(no_be)}× neposunutý stop-loss na vstup po cíli 1")
        recs.append("Po cíli 1 posuň stop-loss na vstup hned – obchod pak už nemůže skončit ztrátou.")
    early = [t for t in mine if t.get("exit_reason") == "ručně" and t["pnl"] > 0 and t.get("r", 0) < TP1_R]
    if early:
        mistakes.append(f"{len(early)}× předčasný výstup se ziskem pod cílem 1")
        recs.append("Nech obchod dojít aspoň k cíli 1, pokud se nezměnily důvody vstupu.")
    rej = _week_trades(books["odmitnute"], since)
    rej_win = [t for t in rej if t["pnl"] > 0]
    if rej and len(rej_win) > len(rej) / 2:
        mistakes.append(f"odmítnuté návrhy by vyhrály {len(rej_win)}× z {len(rej)} ({usd(sum(t['pnl'] for t in rej), True)})")
        recs.append("Návrhy se skóre 70+ neodmítej bez konkrétního důvodu.")
    if not recs:
        recs.append("Pokračuj podle pravidel; papírové obchody potřebují ještě víc dat, než podle nich obchodovat naostro.")
    return mistakes, recs[:2]


# ------------------------------------------------------------------ e-mail

def hourly_email_html(ctx):
    body = '<div class="box">' + hourly_summary(ctx).replace("\n", "<br>\n") + "</div>"
    body += '<div class="box"><b>BTC</b><br><img src="cid:btc"></div><div class="box"><b>ETH</b><br><img src="cid:eth"></div>'
    return body
