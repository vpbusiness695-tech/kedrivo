"""HTML e-maily: světlý, čistý vzhled s inline styly (funguje v Gmailu na mobilu i v PC).

Gmail zahazuje styly <body> a část <style>, proto je vše v inline stylech a tabulkách.
"""
from .config import COINS
from .notify import e
from .risk import _musd
from .util import fmt_dt, fmt_time, num, pct, price, usd

BG = "#f3f5f8"
CARD = "#ffffff"
TEXT = "#1d2430"
MUTED = "#6b7585"
LINE = "#e6e9ef"
ACCENT = "#2f6fe4"
POS = "#13865a"
NEG = "#c93a32"
LEVEL = {"green": ("#e7f6ef", "#13865a"), "yellow": ("#fdf5e0", "#9a6b00"), "red": ("#fdeceb", "#c93a32")}
FONT = "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif"


def _c(x):
    return POS if (x or 0) > 0 else NEG if (x or 0) < 0 else MUTED


def wrap(title, body, url=None, preheader=""):
    foot = (f'<a href="{e(url)}" style="display:inline-block;background:{ACCENT};color:#fff;text-decoration:none;'
            f'padding:10px 18px;border-radius:8px;font-weight:600;font-size:14px">Otevřít dashboard</a>') if url else ""
    return f"""<!doctype html><html lang="cs"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light dark"><meta name="supported-color-schemes" content="light dark"><title>{e(title)}</title></head>
<body style="margin:0;padding:0;background:{BG}">
<div style="display:none;max-height:0;overflow:hidden;opacity:0">{e(preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:{BG}"><tr><td align="center" style="padding:20px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;font-family:{FONT};color:{TEXT}">
<tr><td style="padding:0 4px 14px;font-size:13px;color:{MUTED};letter-spacing:.4px"><b style="color:{TEXT};font-size:15px">Kedrivo</b> &nbsp;·&nbsp; {e(title)}</td></tr>
{body}
<tr><td style="padding:8px 4px 0">{foot}</td></tr>
<tr><td style="padding:16px 4px 0;font-size:12px;color:{MUTED};line-height:1.5">Papírové obchody a návrhy nejsou investiční doporučení. Grafy jsou v příloze.</td></tr>
</table></td></tr></table></body></html>"""


def card(inner, title=None, pad="16px 18px"):
    head = (f'<div style="font-size:12px;font-weight:700;color:{MUTED};text-transform:uppercase;letter-spacing:.8px;'
            f'margin:0 0 10px">{e(title)}</div>') if title else ""
    return (f'<tr><td style="padding:0 0 12px"><div style="background:{CARD};border:1px solid {LINE};border-radius:12px;'
            f'padding:{pad};font-size:15px;line-height:1.5">{head}{inner}</div></td></tr>')


def text_card(tg_html, important=False):
    """Zpráva z Telegramu (HTML s <b>, <i>, <a>) v čitelném rámečku."""
    body = tg_html.replace("<b>🚨 DŮLEŽITÉ</b>\n", "").replace("\n", "<br>")
    badge = (f'<div style="display:inline-block;background:#fdeceb;color:{NEG};font-weight:700;font-size:12px;'
             f'padding:3px 9px;border-radius:6px;margin:0 0 10px;letter-spacing:.5px">🚨 DŮLEŽITÉ</div><br>') if important else ""
    body = body.replace("<a ", f'<a style="color:{ACCENT}" ')
    return card(badge + body)


def _row(cells, head=False, aligns=None):
    tag = "th" if head else "td"
    out = []
    for i, c in enumerate(cells):
        al = (aligns or [])[i] if aligns and i < len(aligns) else "left"
        st = (f"padding:7px 6px;border-bottom:1px solid {LINE};text-align:{al};white-space:nowrap;"
              + (f"font-size:11px;color:{MUTED};text-transform:uppercase;letter-spacing:.6px;font-weight:700" if head
                 else "font-size:14px"))
        out.append(f"<{tag} style=\"{st}\">{c}</{tag}>")
    return "<tr>" + "".join(out) + "</tr>"


def _table(rows):
    return f'<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse">{"".join(rows)}</table>'


def hourly(ctx):
    r = ctx["risk"]
    bg, fg = LEVEL[r["level"]]
    sp = ctx["stats"]["papir"]
    ex = ctx["extra"]
    fng = ex.get("fng")
    liq = ex.get("liq")
    # 1) hlavička: riziko + účet
    warn = "; ".join(r["hard_red"] + r.get("min_yellow", []))
    head = (f'<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>'
            f'<td style="vertical-align:top"><div style="font-size:12px;color:{MUTED};text-transform:uppercase;letter-spacing:.8px;font-weight:700">Riziko trhu</div>'
            f'<div style="display:inline-block;margin-top:6px;background:{bg};color:{fg};font-weight:700;padding:6px 12px;border-radius:8px;font-size:16px">'
            f'{r["emoji"]} {e(r["label"])} · {r["score"]}/100</div>'
            + (f'<div style="font-size:13px;color:{fg};margin-top:6px">{e(warn)}</div>' if warn else "")
            + f'</td><td style="vertical-align:top;text-align:right"><div style="font-size:12px;color:{MUTED};text-transform:uppercase;letter-spacing:.8px;font-weight:700">Papírový účet</div>'
            f'<div style="font-size:24px;font-weight:700;margin-top:4px">{usd(sp["equity"])}</div>'
            f'<div style="font-size:13px;color:{_c(sp["pnl_day"])}">{usd(sp["pnl_day"], True)} dnes</div></td></tr></table>')
    meta = []
    if fng:
        meta.append(f'Fear &amp; Greed <b>{fng["value"]}</b> ({e(fng["label"])})')
    if liq:
        meta.append(f'Likvidace 1 h <b>{_musd(liq["h1_usd"])}</b>')
    meta.append(f'Nálada zpráv <b style="color:{_c(ctx["sent"]["overall"])}">{num(ctx["sent"]["overall"], 2, True)}</b>')
    head += f'<div style="font-size:13px;color:{MUTED};margin-top:12px;padding-top:10px;border-top:1px solid {LINE}">{" &nbsp;·&nbsp; ".join(meta)}</div>'
    body = card(head)

    # 2) ceny
    rows = [_row(["Mince", "Cena", "1 h", "24 h", "Sent."], True, ["left", "right", "right", "right", "right"])]
    for sym in COINS:
        i = ctx["ind"].get(sym, {})
        s = ctx["sent"]["coins"][sym]["score"]
        rows.append(_row([f"<b>{sym}</b>", price(i.get("price")),
                          f'<span style="color:{_c(i.get("change1h"))}">{pct(i.get("change1h"), 2)}</span>',
                          f'<span style="color:{_c(i.get("change24h"))}">{pct(i.get("change24h"))}</span>',
                          f'<span style="color:{_c(s)}">{num(s, 2, True)}</span>'],
                         aligns=["left", "right", "right", "right", "right"]))
    body += card(_table(rows), "Ceny")

    # 3) obchody
    trows = []
    for kind, label in (("moje", "Moje"), ("papir", "Papír")):
        for t in ctx["books"][kind]["open"]:
            u = t.get("unrealized", 0)
            tag = f"#{t['id']} " if kind == "moje" else ""
            trows.append(_row([f"<b>{tag}{t['coin']}</b> {t['direction']}<br><span style=\"font-size:12px;color:{MUTED}\">{label}</span>",
                               f"{price(t['entry'])}<br><span style=\"font-size:12px;color:{MUTED}\">SL {price(t['sl'])}</span>",
                               f"{price(t['tp1'])}<br><span style=\"font-size:12px;color:{MUTED}\">{price(t['tp2'])}</span>",
                               f'<b style="color:{_c(u)}">{usd(u, True)}</b>' + ("<br><span style=\"font-size:12px;color:" + POS + "\">cíl 1 ✓</span>" if t.get("tp1_hit") else "")],
                              aligns=["left", "right", "right", "right"]))
    events = []
    for kind, t, evs in ctx.get("events", []):
        for typ, _, px in evs:
            if typ == "close":
                events.append(f'{"✅" if t["pnl"] > 0 else "❌" if t["pnl"] < 0 else "➖"} {t["coin"]} {t["direction"]} – {e(t["exit_reason"])} '
                              f'<b style="color:{_c(t["pnl"])}">{usd(t["pnl"], True)}</b>')
            elif typ == "tp1":
                events.append(f"🎯 {t['coin']} {t['direction']} – cíl 1 dosažen")
    for t in ctx.get("opened", []):
        events.append(f"🆕 papír: {t['coin']} {t['direction']} @ {price(t['entry'])}")
    inner = (_table([_row(["Obchod", "Vstup / SL", "Cíl 1 / 2", "Výsledek"], True, ["left", "right", "right", "right"])] + trows)
             if trows else f'<div style="color:{MUTED}">Žádný otevřený obchod.</div>')
    if events:
        inner += f'<div style="margin-top:10px;font-size:14px">{"<br>".join(events)}</div>'
    wr = f"{num(sp['winrate'], 0)} %" if sp["winrate"] is not None else "–"
    inner += (f'<div style="font-size:13px;color:{MUTED};margin-top:10px;padding-top:10px;border-top:1px solid {LINE}">'
              f'Papír: hodina <b style="color:{_c(sp["pnl_hour"])}">{usd(sp["pnl_hour"], True)}</b> · celkem '
              f'<b style="color:{_c(sp["pnl_total"])}">{usd(sp["pnl_total"], True)}</b> · úspěšnost {wr} ({sp["trades"]}) · '
              f'max. propad {num(sp["max_dd"], 1)} %</div>')
    body += card(inner, "Obchody")

    # 4) návrhy
    sugs = ctx["signals"]["suggestions"]
    if sugs:
        srows = [_row(["Návrh", "Skóre", "Vstup", "SL", "Cíl 1 / 2"], True, ["left", "right", "right", "right", "right"])]
        for s in sugs[:4]:
            srows.append(_row([f"<b>{s['coin']}</b> {s['direction']}", f"<b>{s['quality']}</b>", price(s["entry"]),
                               price(s["sl"]), f"{price(s['tp1'])}<br>{price(s['tp2'])}"],
                              aligns=["left", "right", "right", "right", "right"]))
        body += card(_table(srows) + f'<div style="font-size:13px;color:{MUTED};margin-top:8px">Přijmout/odmítnout: tlačítky v Telegramu.</div>',
                     "Platné návrhy")
    elif ctx["signals"]["blocks"]:
        body += card(f'<div style="color:{NEG}">⛔ {e("; ".join(ctx["signals"]["blocks"]))}</div>', "Návrhy")

    # 5) limity
    lrows = []
    for kind, label in (("moje", "Moje"), ("papir", "Papír")):
        lim = ctx["limits"][kind]
        lrows.append(_row([label, f"{num(lim['day_used_pct'], 0)} %", f"{num(lim['week_used_pct'], 0)} %",
                           f"{lim['streak']}/{lim['streak_max']}", f"{lim['open']}/{lim['open_max']}"],
                          aligns=["left", "right", "right", "right", "right"]))
    body += card(_table([_row(["Limity", "Den", "Týden", "Ztráty v řadě", "Otevřeno"], True,
                              ["left", "right", "right", "right", "right"])] + lrows), "Ochrana účtu")

    # 6) makro + problémy
    nxt = [m for m in ctx["macro"] if 0 <= m["min"] <= 24 * 60]
    if nxt:
        body += card("<br>".join(f"<b>{fmt_time(m['ts'])}</b> {e(m['nazev'])}" for m in nxt[:4]), "Makro do 24 h")
    if ctx["errors"]:
        body += card(f'<div style="font-size:13px;color:{MUTED}">{e("; ".join(ctx["errors"])[:500])}</div>', "Problémy běhu")
    pre = f"Riziko {r['label'].lower()} {r['score']}/100 · BTC {price(ctx['ind'].get('BTC', {}).get('price'))} · papír {usd(sp['pnl_day'], True)} dnes"
    return wrap(f"Hodinový souhrn {fmt_dt(ctx['now'])}", body, ctx.get("url"), pre)
