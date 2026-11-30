"""Interaktivní Telegram bot (stejný bot jako upozornění).

Kedrivo nemá stálý server: na začátku každého běhu (každých 10 min) načte nové zprávy
přes getUpdates a odpoví. Reaguje jen na zprávy z TELEGRAM_CHAT_ID.
"""
import hashlib
import json
import re

from . import alarms as alarms_mod
from . import notify, reports, storage, trades
from .config import COINS
from .notify import e, inline
from .util import fmt_time, num, price, usd

STATE = "bot.json"
SUG_FILE = "navrhy.json"

COMMANDS = [
    ("navrh", "Nejlepší aktuální obchod"),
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


def ensure_commands(st):
    h = hashlib.sha1(json.dumps(COMMANDS, ensure_ascii=False).encode()).hexdigest()[:12]
    if st.get("commands_hash") == h:
        return
    res = notify.tg("setMyCommands", {"commands": [{"command": c, "description": d} for c, d in COMMANDS]})
    if res:
        st["commands_hash"] = h


# ------------------------------------------------------------------ návrhy

def register(sugs, s, now_s, auto):
    """Uloží návrh (nebo vrátí existující platný pro stejnou minci a směr)."""
    for sid, it in sugs["items"].items():
        if it["coin"] == s["coin"] and it["direction"] == s["direction"] and it["valid_until"] > now_s \
                and it.get("status") == "novy":
            return sid, it, False
    sid = str(sugs["next_id"])
    sugs["next_id"] += 1
    it = {**{k: v for k, v in s.items() if k != "history"}, "id": sid, "status": "novy", "auto": auto,
          "messages": []}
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


def expire_suggestions(ctx):
    for it in ctx["suggestions"]["items"].values():
        if it.get("status") == "novy" and it["valid_until"] <= ctx["now"]:
            it["status"] = "vyprsel"
            for mid in it.get("messages", []):
                notify.edit(mid, text=(it.get("text", "") + "\n\n⌛ <b>Platnost vypršela.</b>"), markup={"inline_keyboard": []})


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


def cmd_start(ctx, args):
    ctx["bot_state"]["keyboard_sent"] = True
    notify.send(reports.pomoc(), markup=notify.MAIN_KEYBOARD)


def cmd_navrh(ctx, args):
    ev = ctx["signals"]
    if ev["best"]:
        send_suggestion(ctx, ev["best"], ev["runner"], auto=False, important_alert=False)
    else:
        notify.send(reports.no_trade(ev, ctx["risk"]))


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
    if len(args) != 2 or args[0].upper() not in COINS:
        notify.send("Použití: <code>/alarm BTC 90000</code> (mince: " + ", ".join(COINS) + ")")
        return
    sym = args[0].upper()
    try:
        level = float(args[1].replace(" ", "").replace(",", "."))
    except ValueError:
        notify.send("Cena musí být číslo, např. <code>/alarm ETH 2500</code>")
        return
    cur = ctx["ind"].get(sym, {}).get("price")
    if cur is None:
        notify.send("Aktuální cenu teď nemám, zkus to za chvíli.")
        return
    al = alarms_mod.add(ctx["alarms"], sym, level, cur, ctx["now"])
    notify.send(f"🔔 Alarm č. {al['id']}: {sym} {al['dir']} {price(level)} (teď {price(cur)}). "
                "Kontroluji každých 10 minut.")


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
}


def _callback(ctx, cb):
    data = cb.get("data", "")
    msg = cb.get("message") or {}
    mid = msg.get("message_id")
    old = msg.get("text") or msg.get("caption") or ""
    kind, _, ref = data.partition(":")
    now = ctx["now"]
    if kind in ("b", "n"):
        it = ctx["suggestions"]["items"].get(ref)
        if not it:
            notify.answer_callback(cb["id"], "Návrh už neexistuje.")
            return
        if it["status"] in ("beru", "neberu"):
            notify.answer_callback(cb["id"], "Už rozhodnuto.")
            return
        if kind == "b":
            t = trades.new_trade(ctx["books"]["moje"], it, now, "moje")
            t["late"] = now > it["valid_until"]
            t["blocked_at_entry"] = bool(ctx["limits"]["moje"]["blocks"])
            it["status"], it["trade_id"] = "beru", t["id"]
            note = (f"✅ <b>Beru</b> ({fmt_time(now)}) – zapsáno jako můj obchod č. {t['id']}. "
                    f"Hlídám stop-loss {price(t['sl'])} a cíle.")
            if t["late"]:
                note += " ⚠️ Návrh už byl po platnosti."
            notify.answer_callback(cb["id"], "Zapsáno jako tvůj obchod.")
        else:
            t = trades.new_trade(ctx["books"]["odmitnute"], it, it["ts"], "odmitnute")
            it["status"], it["trade_id"] = "neberu", t["id"]
            note = f"❌ <b>Neberu</b> ({fmt_time(now)}) – dopočítám, jak by návrh dopadl."
            notify.answer_callback(cb["id"], "Uloženo jako odmítnuté.")
        base = it.get("text") or e(old)
        notify.edit(mid, text=base + "\n\n" + note, markup={"inline_keyboard": []})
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
    elif kind == "a":
        al = alarms_mod.remove(ctx["alarms"], int(ref)) if ref.isdigit() else None
        notify.answer_callback(cb["id"], "Alarm smazán." if al else "Alarm už neexistuje.")
        a = ctx["alarms"]
        rows = [[(f"🗑 {x['id']}. {x['coin']} {x['dir']} {price(x['level'])}", f"a:{x['id']}")] for x in a["active"]]
        notify.edit(mid, text=reports.alarmy(a), markup=inline(rows))
    else:
        notify.answer_callback(cb["id"])
