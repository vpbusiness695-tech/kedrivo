"""Interaktivní Telegram bot (stejný bot jako upozornění).

Kedrivo nemá stálý server: na začátku každého běhu (každých 10 min) načte nové zprávy
přes getUpdates a odpoví. Reaguje jen na zprávy z TELEGRAM_CHAT_ID.
"""
import hashlib
import json
import re

from . import alarms as alarms_mod
from . import journal, news_reuse, notify, reports, sizing, storage, trades
from .config import COINS, INVALID_HYSTERESIS, MAX_ENTRY_DRIFT_R, REPRICE_ATR, SUGGESTION_VALID_H
from .notify import e, inline
from .util import fmt_time, num, price, usd

STATE = "bot.json"
SUG_FILE = "navrhy.json"

COMMANDS = [
    ("navrh", "3 nejlepší aktuální obchody"),
    ("stav", "Riziko, ceny, stav účtu"),
    ("obchody", "Otevřené obchody (moje i papírové)"),
    ("navrhy", "Aktuálně platné návrhy"),
    ("riziko", "Rozpad skóre rizika a limity"),
    ("zpravy", "Nejdůležitější zprávy za 24 h"),
    ("graf", "Graf mince, např. /graf BTC"),
    ("vysledky", "Papír vs. moje vs. odmítnuté"),
    ("ticho", "Vypnout tiché 10min souhrny"),
    ("hlasite", "Zapnout tiché 10min souhrny"),
    ("kalendar", "Makro události na 7 dní"),
    ("alarm", "Cenový alarm, např. /alarm BTC 90000"),
    ("alarmy", "Aktivní cenové alarmy"),
    ("zrus_alarm", "Smazat alarm, např. /zrus_alarm 1"),
    ("zavri", "Ručně uzavřít můj obchod: /zavri 3 61000"),
    ("rano", "Ranní přehled"),
    ("tyden", "Týdenní report"),
    ("kalibrace", "Dávkování podle šance: pásma skóre"),
    ("denik", "Deník rozhodnutí (posledních 10)"),
    ("preskocit", "Přeskočit otázku deníku"),
    ("pomoc", "Seznam příkazů"),
]
BUTTONS = {"🔍 Najdi obchod": "/navrh", "📊 Stav": "/stav", "📈 Obchody": "/obchody"}


def load_state():
    return storage.load(STATE, {"offset": 0, "commands_hash": "", "keyboard_sent": False,
                                "ten_min_summary": True})


def save_state(st):
    storage.save(STATE, st)


def load_suggestions():
    return storage.load(SUG_FILE, {"next_id": 1, "items": {}})


def save_suggestions(s, now_s):
    s["items"] = {k: v for k, v in s["items"].items() if now_s - v["ts"] < 14 * 86400}
    storage.save(SUG_FILE, s)


def fetch_updates(st):
    """Načte nové zprávy a offset uloží hned (aby se při pádu neodpovídalo dvakrát)."""
    if not notify.tg_enabled() and notify.TEST_OUTBOX is None:
        return []
    res = notify.tg("getUpdates", {"offset": st.get("offset", 0), "timeout": 0,
                                   "allowed_updates": ["message", "callback_query"]})
    print(f"[bot] getUpdates (offset {st.get('offset', 0)}): "
          + (", ".join(f"{u['update_id']}:{'callback' if 'callback_query' in u else 'zpráva' if 'message' in u else 'jiné'}"
                       for u in res) if res else "nic nového"))
    if res is None:
        info = notify.tg("getWebhookInfo", {}, quiet_errors=True) or {}
        if info.get("url"):
            print(f"[bot] POZOR: bot má nastavený webhook ({info['url'][:40]}…) – getUpdates pak nefunguje")
    if not res:
        return []
    st["offset"] = max(u["update_id"] for u in res) + 1
    save_state(st)
    mine = []
    want = notify.chat_id()
    for u in res:
        chat = (u.get("message") or {}).get("chat", {}).get("id") or \
            ((u.get("callback_query") or {}).get("message") or {}).get("chat", {}).get("id")
        if str(chat) == want:
            mine.append(u)
        else:
            print(f"[bot] ignoruji zprávu z cizího chatu {chat}")
    return mine


def ensure_username(st):
    """Jméno bota pro odkazy z webu (t.me/<jméno>?start=beru_5)."""
    if st.get("username"):
        return st["username"]
    me = notify.tg("getMe", {}, quiet_errors=True)
    if isinstance(me, dict) and me.get("username"):
        st["username"] = me["username"]
    return st.get("username")


def ensure_commands(st):
    h = hashlib.sha1(json.dumps(COMMANDS, ensure_ascii=False).encode()).hexdigest()[:12]
    if st.get("commands_hash") == h:
        return
    res = notify.tg("setMyCommands", {"commands": [{"command": c, "description": d} for c, d in COMMANDS]})
    if res:
        st["commands_hash"] = h


# ------------------------------------------------------------------ návrhy

def recently_rejected(sugs, coin, direction, now_s):
    """Návrh, který jsem odmítl, se stejnou mincí a směrem hned znovu nenabízí."""
    return any(it["coin"] == coin and it["direction"] == direction and it.get("status") == "neberu"
               and now_s - it.get("decided_ts", it["ts"]) < SUGGESTION_VALID_H * 3600
               for it in sugs["items"].values())


def register(sugs, s, now_s, auto):
    """Uloží návrh (nebo vrátí existující platný pro stejnou minci a směr)."""
    for sid, it in sugs["items"].items():
        if it["coin"] == s["coin"] and it["direction"] == s["direction"] and it["valid_until"] > now_s \
                and it.get("status") == "novy":
            return sid, it, False
    sid = str(sugs["next_id"])
    sugs["next_id"] += 1
    it = {**{k: v for k, v in s.items() if k != "history"}, "id": sid, "status": "novy", "auto": auto,
          "messages": [], "checked_ts": now_s}
    sugs["items"][sid] = it
    return sid, it, True


def suggestion_markup(sid):
    return inline([[("✅ Beru", f"b:{sid}"), ("❌ Neberu", f"n:{sid}")]])


def send_suggestion(ctx, s, runner, auto, important_alert):
    """Pošle návrh: graf + text s tlačítky. important_alert = 🚨 se zvukem + e-mail."""
    sugs = ctx["suggestions"]
    sid, it, _ = register(sugs, s, ctx["now"], auto)
    png = notify.chart_png(s["coin"], ctx["market"], s, ctx["books"]["papir"]["open"])
    text = reports.suggestion(s, runner, auto=auto)
    if important_alert:
        head = f"<b>{notify.IMPORTANT}</b>\n"
        notify.send_photo(png, head + reports.suggestion_caption(s))
        mid = notify.send(head + text, silent=True, markup=suggestion_markup(sid))
        subject = f"🚨 Kedrivo: návrh {s['coin']} {s['direction'].upper()} (skóre {s['quality']})"
        png_mail = notify.chart_png(s["coin"], ctx["market"], s, ctx["books"]["papir"]["open"], light=True)
        notify.send_email(subject, notify.email_html(subject, f'<div class="box"><b>🚨 DŮLEŽITÉ</b>\n{text}</div>',
                                                     ctx.get("url")), images={"graf": png_mail})
    else:
        notify.send_photo(png, reports.suggestion_caption(s))
        mid = notify.send(text, markup=suggestion_markup(sid))
    if mid:
        it["messages"].append(mid)
        it["text"] = text
    return sid


def track_rejected(ctx, it, source, reason=""):
    """Odmítnutý / propadlý návrh se dál hlídá v knize „odmitnute“ – jak by dopadl."""
    if it.get("tracked"):
        return None
    t = trades.new_trade(ctx["books"]["odmitnute"], it, it["ts"], "odmitnute")
    t["source"] = source
    t["reject_reason"] = reason
    it["tracked"] = True
    it["trade_id"] = t["id"]
    return t


def _close_messages(it, note):
    for mid in it.get("messages", []):
        notify.edit(mid, text=(it.get("text", "") + "\n\n" + note), markup={"inline_keyboard": []})


def expire_suggestions(ctx):
    for it in ctx["suggestions"]["items"].values():
        if it.get("status") == "novy" and it["valid_until"] <= ctx["now"]:
            it["status"] = "vyprsel"
            it["closed_ts"] = ctx["now"]
            track_rejected(ctx, it, "vyprsel", "nechal jsem vypršet")
            _close_messages(it, "⌛ <b>Platnost vypršela.</b>")


SIZE_KEYS = ("risk_usd", "profit_tp1", "profit_full", "size_factor", "portfolio", "base_risk_usd",
             "normal_risk_usd", "market_factor", "quality_factor", "sizing", "sizing_phase", "capped",
             "config_version")
LEVEL_KEYS = ("entry", "sl", "tp1", "tp2", "tp", "sl_dist", "qty", "notional", "invalidation", "sma50", "rsi",
              "atr", "rr")
INFO_KEYS = ("quality", "components", "why", "reasons", "reason_short", "news", "signal_type", "trend_ok")


def sync_suggestions(ctx):
    """Verze 3: každý běh projde všechny platné návrhy (nejen ten poslaný do Telegramu).

    - nový platný návrh → uloží se (stránka Návrhy, tlačítka Beru/Neberu přes Telegram),
    - trvající návrh → obnoví se skóre, důvody i velikost a prodlouží platnost;
      když se cena vzdálí o víc než REPRICE_ATR × ATR, přepočítají se vstup, SL a cíle,
    - návrh, který přestal platit → „neplatny“ s důvodem a dál se hlídá, jak by dopadl.
    """
    sugs, now, ev = ctx["suggestions"], ctx["now"], ctx["signals"]
    valid = {(s["coin"], s["direction"]): s for s in ev["suggestions"]}
    cands = {(c["coin"], c["direction"]): c for c in ev["candidates"]}
    dropped = {(s["coin"], s["direction"]): why for s, why in ev.get("portfolio_dropped", [])}
    for it in list(sugs["items"].values()):
        if it.get("status") != "novy":
            continue
        key = (it["coin"], it["direction"])
        s = valid.get(key)
        sign = 1 if it["direction"] == "long" else -1
        cur = ctx["ind"].get(it["coin"], {}).get("price")
        if s is not None:
            for k in INFO_KEYS:
                if k in s:
                    it[k] = s[k]
            atr = s.get("atr") or it.get("atr") or 0
            if atr and abs(s["entry"] - it["entry"]) > REPRICE_ATR * atr:
                for k in LEVEL_KEYS:
                    if k in s:
                        it[k] = s[k]
                it["updated_ts"] = now
            for k in SIZE_KEYS:
                if k in s:
                    it[k] = s[k]
            dist = abs(it["entry"] - it["sl"])
            if dist:
                it["qty"] = sizing.qty_for_risk(it["risk_usd"], it["entry"], it["sl"])
                it["notional"] = it["qty"] * it["entry"]
            it["valid_until"] = max(it["valid_until"], now + SUGGESTION_VALID_H * 3600)
            it["checked_ts"] = now
            continue
        reason = None
        if cur is not None and sign * (cur - it["sl"]) <= 0:
            reason = f"cena {cur:.6g} prošla stop-lossem ještě před vstupem"
        elif ev["blocks"]:
            reason = "; ".join(ev["blocks"])
        elif key in dropped:
            reason = dropped[key]
        else:
            c = cands.get(key)
            if c is None:
                reason = "chybí cenová data"
            elif not c["rules_ok"]:
                reason = ", ".join(c["failed"]) or "přestala platit pravidla"
            elif c["quality"] < c.get("min_quality", 60) - INVALID_HYSTERESIS:
                reason = f"skóre kleslo na {c['quality']}"
        if reason:
            it["status"] = "neplatny"
            it["invalid_reason"] = reason
            it["closed_ts"] = now
            track_rejected(ctx, it, "neplatny", reason)
            _close_messages(it, f"🚫 <b>Návrh přestal platit:</b> {e(reason)}")
    for key, s in valid.items():
        if recently_rejected(sugs, s["coin"], s["direction"], now):
            continue
        register(sugs, s, now, auto=False)


# ------------------------------------------------------------------ zpracování

def handle(ctx, updates):
    for u in updates:
        try:
            if "callback_query" in u:
                _callback(ctx, u["callback_query"])
            elif "message" in u:
                _message(ctx, u["message"])
        except Exception as exc:  # chyba v jednom příkazu nesmí shodit běh
            import traceback
            traceback.print_exc()
            notify.send(f"⚠️ Příkaz se nepodařilo zpracovat: {e(str(exc)[:200])}")


def _message(ctx, msg):
    text = (msg.get("text") or "").strip()
    if not text:
        return
    text = BUTTONS.get(text, text)
    if not text.startswith("/") and journal.on_text(ctx, text):
        return  # verze 6: odpověď na „Proč?“ do deníku
    if not text.startswith("/"):
        notify.send("Nerozumím. Napiš /pomoc nebo použij tlačítka dole.", markup=notify.MAIN_KEYBOARD)
        return
    parts = text.split()
    cmd = parts[0][1:].split("@")[0].lower()
    args = parts[1:]
    print(f"[bot] příkaz /{cmd} {' '.join(args)}")
    fn = COMMAND_FN.get(cmd)
    if fn is None:
        notify.send(f"Neznámý příkaz /{e(cmd)}. Seznam: /pomoc")
        return
    fn(ctx, args)


DEEP_RE = re.compile(r"^(beru|neberu)_(\d+)$")


def cmd_start(ctx, args):
    m = DEEP_RE.match(args[0]) if args else None
    if m:  # tlačítko z webu: t.me/<bot>?start=beru_5
        decide(ctx, "b" if m.group(1) == "beru" else "n", m.group(2))
        return
    ctx["bot_state"]["keyboard_sent"] = True
    notify.send(reports.pomoc(), markup=notify.MAIN_KEYBOARD)


def cmd_navrh(ctx, args):
    """Nejlepší návrh s grafem a tlačítky, další dva krátce (taky s tlačítky)."""
    ev = ctx["signals"]
    if not ev["best"]:
        notify.send(reports.no_trade(ev, ctx["risk"]))
        return
    send_suggestion(ctx, ev["best"], ev["runner"], auto=False, important_alert=False)
    for s in ev["suggestions"][1:3]:
        sid, it, _ = register(ctx["suggestions"], s, ctx["now"], auto=False)
        text = (f"🥈 <b>{s['coin']} {s['direction'].upper()}</b> · skóre {s['quality']}\n"
                + reports.suggestion_caption(s).split("\n", 1)[1]
                + f"\nRiziko {usd(s['risk_usd'])} · celý návrh na webu v sekci Návrhy")
        mid = notify.send(text, markup=suggestion_markup(sid))
        if mid:
            it["messages"].append(mid)
            it["text"] = text


def cmd_graf(ctx, args):
    sym = (args[0] if args else "BTC").upper()
    if sym not in COINS:
        notify.send(f"Neznámá mince {e(sym)}. Použij: {', '.join(COINS)}")
        return
    i = ctx["ind"].get(sym, {})
    png = notify.chart_png(sym, ctx["market"], None, ctx["books"]["papir"]["open"] + ctx["books"]["moje"]["open"])
    notify.send_photo(png, f"{sym} {price(i.get('price'))} · RSI {i.get('rsi') or 0:.0f} · 50h průměr {price(i.get('sma50'))}")


def cmd_ticho(ctx, args):
    ctx["bot_state"]["ten_min_summary"] = False
    notify.send("🔕 Tiché 10minutové souhrny vypnuté. Hodinový souhrn a 🚨 zprávy chodí dál. Zapneš /hlasite.")


def cmd_hlasite(ctx, args):
    ctx["bot_state"]["ten_min_summary"] = True
    notify.send("🔔 Tiché 10minutové souhrny zapnuté (chodí bez zvuku). Vypneš /ticho.")


def cmd_alarm(ctx, args):
    """/alarm SOL 69 · /alarm SOL -5% · /alarm SOL -5% koupit 4000 Kč (poznámka = signál, přijde i e-mailem)."""
    usage = ("Použití: <code>/alarm BTC 90000</code> nebo v procentech <code>/alarm SOL -5%</code>, "
             "s poznámkou <code>/alarm SOL -5% koupit</code> (mince: " + ", ".join(COINS)
             + " a jakákoli další z OKX, např. TAO)")
    if len(args) < 2 or not args[0].isalnum() or len(args[0]) > 12:
        notify.send(usage)
        return
    sym = args[0].upper()
    lvl_txt, rest = args[1], args[2:]
    if rest and rest[0] == "%":  # „-5 %“ s mezerou
        lvl_txt, rest = lvl_txt + "%", rest[1:]
    cur = ctx["ind"].get(sym, {}).get("price")
    if cur is None and sym not in COINS:
        # mince mimo sledovaných 10 (např. TAO) → cena z OKX
        try:
            cur = alarms_mod.okx_price(sym)
        except Exception:
            cur = None
        if cur is None:
            notify.send(f"{notify.e(sym)} na OKX nenacházím (pár {notify.e(sym)}-USDT). " + usage)
            return
    if cur is None:
        notify.send("Aktuální cenu teď nemám, zkus to za chvíli.")
        return
    try:
        level, pct = alarms_mod.parse_level(lvl_txt, cur)
    except ValueError:
        notify.send("Cena musí být číslo nebo procenta, např. <code>/alarm ETH 2500</code> nebo <code>/alarm SOL -5%</code>")
        return
    note = " ".join(rest).strip() or None
    al = alarms_mod.add(ctx["alarms"], sym, level, cur, ctx["now"], note=note, pct=pct)
    pct_txt = f" ({pct:+.1f} %)".replace(".", ",") if pct is not None else ""
    note_txt = f"\n📝 {notify.e(note)}" if note else ""
    notify.send(f"🔔 Alarm č. {al['id']}: {sym} {al['dir']} {price(level)}{pct_txt} (teď {price(cur)}). "
                f"Kontroluji každých 10 minut.{note_txt}")


def cmd_alarmy(ctx, args):
    a = ctx["alarms"]
    rows = [[(f"🗑 {al['id']}. {al['coin']} {al['dir']} {price(al['level'])}", f"a:{al['id']}")] for al in a["active"]]
    notify.send(reports.alarmy(a), markup=inline(rows) if rows else None)


def cmd_zrus_alarm(ctx, args):
    try:
        al = alarms_mod.remove(ctx["alarms"], int(args[0]))
    except (IndexError, ValueError):
        al = None
    notify.send(f"🗑 Alarm č. {al['id']} smazán." if al else "Takový alarm neexistuje. Seznam: /alarmy")


def cmd_zavri(ctx, args):
    try:
        tid, px = int(args[0]), float(args[1].replace(",", "."))
    except (IndexError, ValueError):
        notify.send("Použití: <code>/zavri číslo_obchodu cena</code>, např. <code>/zavri 3 61000</code>")
        return
    t = trades.close_manual(ctx["books"]["moje"], tid, px, ctx["now"])
    if not t:
        notify.send("Otevřený obchod s tímto číslem nemám. Seznam: /obchody")
        return
    notify.send(f"Obchod č. {tid} ({t['coin']} {t['direction']}) uzavřen za {price(px)}: "
                f"<b>{usd(t['pnl'], True)}</b> ({num(t['r'], 2, True)}R).")


def _simple(fn):
    return lambda ctx, args: notify.send(fn(ctx))


COMMAND_FN = {
    "start": cmd_start, "pomoc": cmd_start, "help": cmd_start,
    "navrh": cmd_navrh,
    "stav": _simple(reports.stav),
    "obchody": _simple(reports.obchody),
    "navrhy": lambda ctx, a: notify.send(reports.navrhy(ctx, [it for it in ctx["suggestions"]["items"].values()
                                                               if it["valid_until"] > ctx["now"]])),
    "riziko": _simple(reports.riziko),
    "zpravy": _simple(reports.zpravy),
    "graf": cmd_graf,
    "vysledky": _simple(reports.vysledky),
    "ticho": cmd_ticho, "hlasite": cmd_hlasite,
    "kalendar": _simple(reports.kalendar),
    "alarm": cmd_alarm, "alarmy": cmd_alarmy, "zrus_alarm": cmd_zrus_alarm,
    "zavri": cmd_zavri,
    "rano": _simple(reports.rano),
    "tyden": lambda ctx, a: notify.send(reports.tyden(ctx, ctx["now"] - 7 * 86400)),
    "kalibrace": lambda ctx, a: notify.send(reports.kalibrace(ctx)),
    "denik": lambda ctx, a: notify.send(journal.last(ctx.setdefault("journal", journal.load()))),
    "preskocit": lambda ctx, a: journal.skip(ctx),
}


def _callback(ctx, cb):
    data = cb.get("data", "")
    msg = cb.get("message") or {}
    mid = msg.get("message_id")
    old = msg.get("text") or msg.get("caption") or ""
    kind, _, ref = data.partition(":")
    now = ctx["now"]
    if kind in ("b", "n"):
        decide(ctx, kind, ref, cb_id=cb["id"], mid=mid, old=old)
    elif kind == "r":
        sid, _, code = ref.partition(":")
        it = ctx["suggestions"]["items"].get(sid)
        why = REJECT_REASONS.get(code, "jiný")
        if it:
            it["reject_reason"] = why
            t = next((x for x in ctx["books"]["odmitnute"]["open"] + ctx["books"]["odmitnute"]["closed"]
                      if x["id"] == it.get("trade_id")), None)
            if t:
                t["reject_reason"] = why
        notify.answer_callback(cb["id"], "Důvod uložen.")
        notify.edit(mid, text=f"❌ Návrh č. {e(sid)} odmítnut · důvod: <b>{e(why)}</b>", markup={"inline_keyboard": []})
    elif kind == "p":
        t = next((x for x in ctx["books"]["moje"]["open"] if str(x["id"]) == ref), None)
        if not t:
            notify.answer_callback(cb["id"], "Obchod už není otevřený.")
            return
        t["sl"] = t["entry"]
        t["be_confirmed"] = True
        notify.answer_callback(cb["id"], "Stop-loss je na vstupu.")
        notify.edit(mid, text=e(old) + f"\n\n✅ Posunuto ({fmt_time(now)}) – stop-loss na vstupu {price(t['entry'])}.",
                    markup={"inline_keyboard": []})
    elif kind == "j":
        sid, _, n = ref.partition(":")
        journal.on_confidence(ctx, sid, n, cb["id"], mid)
    elif kind == "d":
        sid, _, code = ref.partition(":")
        journal.on_plan(ctx, sid, code, cb["id"], mid)
    elif kind == "a":
        al = alarms_mod.remove(ctx["alarms"], int(ref)) if ref.isdigit() else None
        notify.answer_callback(cb["id"], "Alarm smazán." if al else "Alarm už neexistuje.")
        a = ctx["alarms"]
        rows = [[(f"🗑 {x['id']}. {x['coin']} {x['dir']} {price(x['level'])}", f"a:{x['id']}")] for x in a["active"]]
        notify.edit(mid, text=reports.alarmy(a), markup=inline(rows))
    else:
        notify.answer_callback(cb["id"])


REJECT_REASONS = {"z": "nevěřím zprávě", "c": "špatný čas", "p": "už mám dost pozic", "j": "jiný"}


def late_entry(it, cur):
    """✅ Beru při jiné ceně než v návrhu (verze 4).

    Vrací (návrh pro obchod, důvod zamítnutí, poznámka). SL a cíle zůstávají z návrhu, velikost se
    přepočítá podle skutečné vzdálenosti ke stop-lossu, aby riziko v $ zůstalo stejné.
    """
    if cur is None:
        return dict(it), None, "⚠️ Aktuální cenu teď nemám – zapsáno za cenu z návrhu."
    sign = 1 if it["direction"] == "long" else -1
    r0 = abs(it["entry"] - it["sl"])
    if r0 <= 0:
        return dict(it), None, ""
    drift = sign * (cur - it["entry"]) / r0          # kladné = cena ujela směrem k cíli
    to_sl = sign * (cur - it["sl"])
    if to_sl <= 0:
        return None, f"Cena {price(cur)} už je za stop-lossem {price(it['sl'])}. Návrh zrušen.", ""
    rr = sign * (it["tp2"] - cur) / to_sl
    if drift > MAX_ENTRY_DRIFT_R:
        return None, (f"Cena už ujela o {num(drift, 2)} R, poměr zisk : riziko by byl jen {num(rr, 1)} : 1. "
                      "Návrh zrušen."), ""
    # Rozhodnutí 30. 11. 2026: o pozdním vstupu rozhoduje jen posun MAX_ENTRY_DRIFT_R. Minimum
    # MIN_REWARD_RISK platí pro cíle návrhu (cíl 2 = 2R); při posunu ≤ 0,3R vychází poměr 1,3–2 : 1
    # a napíše se do potvrzení.
    s = dict(it)
    s["entry"] = cur
    s["qty"] = sizing.qty_for_risk(it["risk_usd"], cur, it["sl"])
    s["notional"] = s["qty"] * cur
    note = ""
    if abs(cur - it["entry"]) > 1e-12:
        note = (f"Skutečný vstup {price(cur)} (návrh {price(it['entry'])}, posun {num(drift, 2, True)} R) · "
                f"nová velikost {num(s['qty'], 5)} {it['coin']} · poměr ke cíli 2 {num(rr, 1)} : 1.")
    return s, None, note


def decide(ctx, kind, ref, cb_id=None, mid=None, old=""):
    """✅ Beru / ❌ Neberu – z tlačítka v Telegramu i z odkazu na webu (/start beru_5)."""
    now = ctx["now"]
    answer = (lambda txt: notify.answer_callback(cb_id, txt)) if cb_id else (lambda txt: None)
    it = ctx["suggestions"]["items"].get(str(ref))
    if not it:
        answer("Návrh už neexistuje.")
        if not cb_id:
            notify.send(f"Návrh č. {e(ref)} už neexistuje (staré návrhy se po 14 dnech mažou).")
        return None
    if it["status"] in ("beru", "neberu"):
        answer("Už rozhodnuto.")
        if not cb_id:
            notify.send(f"Návrh č. {e(ref)} ({it['coin']} {it['direction']}) už je rozhodnutý: "
                        f"{'✅ vzato' if it['status'] == 'beru' else '❌ odmítnuto'}.")
        return None
    head = f"{it['coin']} {it['direction'].upper()} (návrh č. {it['id']})"
    drift_note = ""
    if kind == "b":
        # verze 4: pozdní vstup – SL a cíle z návrhu, vstup a velikost podle aktuální ceny
        entry_it, why_not, drift_note = late_entry(it, ctx.get("ind", {}).get(it["coin"], {}).get("price"))
        if why_not:
            it["status"], it["invalid_reason"], it["closed_ts"] = "neplatny", why_not, now
            track_rejected(ctx, it, "neplatny", why_not)
            answer("Návrh zrušen – cena ujela.")
            msg = f"🚫 <b>{head}</b>: {e(why_not)}"
            if mid:
                notify.edit(mid, text=(it.get("text") or e(old)) + "\n\n" + msg, markup={"inline_keyboard": []})
            else:
                _close_messages(it, msg)
                notify.send(msg)
            return it
        t = trades.new_trade(ctx["books"]["moje"], entry_it, now, "moje")
        if ctx.get("news_used") is not None:
            news_reuse.register(ctx["news_used"], "moje", it, t["id"], now)
        t["late"] = now > it["valid_until"] or it["status"] != "novy"
        t["blocked_at_entry"] = bool(ctx["limits"]["moje"]["blocks"])
        was = it["status"]
        if it.get("tracked"):  # propadlý návrh, který nakonec beru – z odmítnutých pryč
            ob = ctx["books"]["odmitnute"]
            ob["open"] = [x for x in ob["open"] if x["id"] != it.get("trade_id")]
            ob["closed"] = [x for x in ob["closed"] if x["id"] != it.get("trade_id")]
            it["tracked"] = False
        it["status"], it["trade_id"], it["decided_ts"] = "beru", t["id"], now
        note = (f"✅ <b>Beru</b> ({fmt_time(now)}) – {head} zapsáno jako můj obchod č. {t['id']}.\n"
                f"Vstup {price(t['entry'])} · SL {price(t['sl'])} · cíl 1 {price(t['tp1'])} · cíl 2 {price(t['tp2'])} · "
                f"velikost {num(t['qty'], 5)} {t['coin']} (riziko {usd(t['risk_usd'])}).")
        if drift_note:
            note += "\n" + drift_note
        if t["late"]:
            note += "\n⚠️ Návrh už " + ("neplatil: " + e(it.get("invalid_reason", "")) if was == "neplatny" else "byl po platnosti") + "."
        if t["blocked_at_entry"]:
            note += "\n⚠️ Pozor: na tvém účtu teď platí blokace (" + e("; ".join(ctx["limits"]["moje"]["blocks"])) + ")."
        answer("Zapsáno jako tvůj obchod.")
    else:
        if it.get("tracked"):
            t = next((x for x in ctx["books"]["odmitnute"]["open"] + ctx["books"]["odmitnute"]["closed"]
                      if x["id"] == it.get("trade_id")), None)
            if t:
                t["source"] = "neberu"
        else:
            t = track_rejected(ctx, it, "neberu")
        it["status"], it["decided_ts"] = "neberu", now
        note = f"❌ <b>Neberu</b> ({fmt_time(now)}) – {head}. Dopočítám, jak by návrh dopadl."
        answer("Uloženo jako odmítnuté.")
    if mid:
        base = it.get("text") or e(old)
        notify.edit(mid, text=base + "\n\n" + note, markup={"inline_keyboard": []})
        for other in it.get("messages", []):
            if other != mid:
                notify.edit(other, markup={"inline_keyboard": []})
    else:
        _close_messages(it, note)
        notify.send(note)
    if kind == "n":
        notify.send("Proč ne? (nepovinné – pomůže to vyhodnotit tvoje rozhodnutí)",
                    markup=inline([[(v, f"r:{it['id']}:{k}") for k, v in list(REJECT_REASONS.items())[:2]],
                                   [(v, f"r:{it['id']}:{k}") for k, v in list(REJECT_REASONS.items())[2:]]]))
    journal.record_decision(ctx, it, "beru" if kind == "b" else "neberu")
    return it
