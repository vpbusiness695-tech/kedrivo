"""Verze 6 / B5: deník rozhodnutí.

Po každém tvém ✅ Beru / ❌ Neberu se bot zeptá na jistotu 1–5 a volitelně „Proč?“; po uzavření tvého obchodu
„Dodržel jsi plán?“. Odpovídat není nutné – bez odpovědi do JOURNAL_ANSWER_H hodin zůstane záznam prázdný.
Soubor data/denik_rozhodnuti.json: {"items": {id_návrhu: {...}}}.
"""
from . import notify, storage
from .config import JOURNAL_ANSWER_H
from .notify import e, inline
from .util import fmt_dt

FILE = "denik_rozhodnuti.json"
PLAN = {"ano": "Ano", "stop": "Ne, posunul jsem stop", "drive": "Ne, zavřel jsem dřív", "jine": "Jiné"}


def load():
    d = storage.load(FILE, {"items": {}})
    d.setdefault("items", {})
    return d


def save(d):
    storage.save(FILE, d)


def _trade(ctx, kind, tid):
    b = ctx["books"].get(kind) or {"open": [], "closed": []}
    return next((x for x in b["open"] + b["closed"] if x["id"] == tid), None)


def record_decision(ctx, it, decision):
    """Zapíše rozhodnutí a zeptá se na jistotu (tlačítka 1–5)."""
    d = ctx.setdefault("journal", load())
    sid = str(it["id"])
    d["items"][sid] = {"sid": sid, "coin": it["coin"], "direction": it["direction"], "decision": decision,
                       "ts": ctx["now"], "quality": it.get("quality"), "trade_id": it.get("trade_id"),
                       "book": "moje" if decision == "beru" else "odmitnute",
                       "confidence": None, "why": None, "plan": None}
    notify.send(f"📝 Deník · {e(it['coin'])} {e(it['direction'])}: jak moc sis byl jistý? (nepovinné)",
                silent=True, markup=inline([[(str(n), f"j:{sid}:{n}") for n in range(1, 6)]]))


def _apply(ctx, entry, field, value):
    entry[field] = value
    t = _trade(ctx, entry["book"], entry.get("trade_id"))
    if t is not None:
        t[{"confidence": "confidence", "why": "decision_why", "plan": "plan"}[field]] = value


def on_confidence(ctx, sid, n, cb_id, mid):
    d = ctx.setdefault("journal", load())
    entry = d["items"].get(sid)
    if not entry or ctx["now"] - entry["ts"] > JOURNAL_ANSWER_H * 3600:
        notify.answer_callback(cb_id, "Na tuhle otázku už je pozdě.")
        return
    _apply(ctx, entry, "confidence", int(n))
    notify.answer_callback(cb_id, f"Jistota {n}/5 uložena.")
    notify.edit(mid, text=f"📝 Deník · {e(entry['coin'])} {e(entry['direction'])}: jistota <b>{n}/5</b>",
                markup={"inline_keyboard": []})
    ctx["bot_state"]["await_reason"] = {"sid": sid, "until": ctx["now"] + JOURNAL_ANSWER_H * 3600}
    notify.send("Proč? (napiš jednou větou, nebo /preskocit)", silent=True)


def on_text(ctx, text):
    """Volný text = odpověď „Proč?“, pokud se na ni čeká. Vrací True, když text zpracoval."""
    aw = ctx["bot_state"].get("await_reason")
    if not aw or ctx["now"] > aw.get("until", 0):
        ctx["bot_state"].pop("await_reason", None)
        return False
    d = ctx.setdefault("journal", load())
    entry = d["items"].get(aw["sid"])
    ctx["bot_state"].pop("await_reason", None)
    if not entry:
        return False
    _apply(ctx, entry, "why", text[:300])
    notify.send("📝 Uloženo do deníku.", silent=True)
    return True


def skip(ctx):
    ctx["bot_state"].pop("await_reason", None)
    notify.send("Přeskočeno.", silent=True)


def ask_plan(ctx, t):
    """Po uzavření mého obchodu: dodržel jsem plán?"""
    sid = str(t.get("suggestion_id") or f"t{t['id']}")
    d = ctx.setdefault("journal", load())
    entry = d["items"].setdefault(sid, {"sid": sid, "coin": t["coin"], "direction": t["direction"],
                                        "decision": "beru", "ts": t["entry_ts"], "trade_id": t["id"],
                                        "book": "moje", "confidence": None, "why": None, "plan": None})
    entry["plan_asked"] = ctx["now"]
    notify.send(f"📝 Obchod č. {t['id']} ({e(t['coin'])} {e(t['direction'])}) je uzavřený. Dodržel jsi plán?",
                silent=True, markup=inline([[(PLAN["ano"], f"d:{sid}:ano"), (PLAN["stop"], f"d:{sid}:stop")],
                                            [(PLAN["drive"], f"d:{sid}:drive"), (PLAN["jine"], f"d:{sid}:jine")]]))


def on_plan(ctx, sid, code, cb_id, mid):
    d = ctx.setdefault("journal", load())
    entry = d["items"].get(sid)
    if not entry or ctx["now"] - entry.get("plan_asked", 0) > JOURNAL_ANSWER_H * 3600:
        notify.answer_callback(cb_id, "Na tuhle otázku už je pozdě.")
        return
    _apply(ctx, entry, "plan", PLAN.get(code, "Jiné"))
    notify.answer_callback(cb_id, "Uloženo.")
    notify.edit(mid, text=f"📝 Obchod {e(entry['coin'])} {e(entry['direction'])}: dodržel plán – <b>{e(PLAN.get(code, 'Jiné'))}</b>",
                markup={"inline_keyboard": []})


def last(d, n=10):
    items = sorted(d["items"].values(), key=lambda x: -x["ts"])[:n]
    if not items:
        return "📝 Deník je zatím prázdný. Zapisuje se po každém ✅ Beru / ❌ Neberu."
    lines = ["<b>📝 Deník rozhodnutí (posledních 10)</b>"]
    for x in items:
        dec = "✅ Beru" if x["decision"] == "beru" else "❌ Neberu"
        conf = f" · jistota {x['confidence']}/5" if x.get("confidence") else ""
        plan = f" · plán: {e(x['plan'])}" if x.get("plan") else ""
        why = f"\n   <i>{e(x['why'])}</i>" if x.get("why") else ""
        lines.append(f"• {fmt_dt(x['ts'])} {dec} {e(x['coin'])} {e(x['direction'])}{conf}{plan}{why}")
    return "\n".join(lines)
