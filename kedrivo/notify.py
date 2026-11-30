"""Upozornění přes Telegram (hodinový souhrn a okamžité alerty s grafem).

Token a chat ID se čtou z proměnných prostředí TELEGRAM_BOT_TOKEN a TELEGRAM_CHAT_ID
(v GitHubu: Settings → Secrets and variables → Actions). Nikdy je nepiš do kódu.
E-mailový souhrn je ve verzi 1 volitelný a zatím vypnutý.
"""
import html
import io
import os

import requests

from .config import COIN_NAMES, COINS
from .util import fmt_dt, fmt_time, num, pct, price, usd

API = "https://api.telegram.org/bot{token}/{method}"


def _creds():
    return os.environ.get("TELEGRAM_BOT_TOKEN"), os.environ.get("TELEGRAM_CHAT_ID")


def enabled():
    t, c = _creds()
    return bool(t and c)


def _post(method, data, files=None):
    token, chat = _creds()
    if not (token and chat):
        print(f"[telegram] není nastaven (chybí TELEGRAM_BOT_TOKEN/TELEGRAM_CHAT_ID) – {method} jen vypsáno:")
        print(data.get("text") or data.get("caption"))
        return False
    data = {**data, "chat_id": chat, "parse_mode": "HTML"}
    for attempt in range(3):
        try:
            r = requests.post(API.format(token=token, method=method), data=data, files=files, timeout=30)
            if r.ok:
                return True
            print(f"[telegram] {method} selhalo: HTTP {r.status_code} {r.text[:200]}")
            if r.status_code < 500 and r.status_code != 429:
                return False
        except requests.RequestException as exc:
            print(f"[telegram] {method} chyba: {exc}")
    return False


def send_text(text):
    # Telegram má limit 4096 znaků
    return _post("sendMessage", {"text": text[:4000], "disable_web_page_preview": "true"})


def send_photo(png, caption):
    return _post("sendPhoto", {"caption": caption[:1000]}, files={"photo": ("graf.png", png, "image/png")})


def e(s):
    return html.escape(str(s), quote=False)


def chart_png(sym, market, sig=None, trades=()):
    """Graf posledních 48 h s 50h průměrem a úrovněmi vstupu, stop-lossu a cíle."""
    import matplotlib
    matplotlib.use("Agg")
    import matplotlib.pyplot as plt
    import matplotlib.dates as mdates
    from datetime import datetime, timezone

    from .util import TZ

    h1 = market[sym]["h1"]
    m5 = market[sym]["m5"]
    cut = (m5[0][0] if m5 else h1[-1][0])
    pts = [p for p in h1 if p[0] < cut and p[0] >= cut - 48 * 3600] + m5
    xs = [datetime.fromtimestamp(t, timezone.utc).astimezone(TZ) for t, _ in pts]
    ys = [p for _, p in pts]
    closes = [p for _, p in h1]
    sma_x, sma_y = [], []
    for k in range(50, len(h1) + 1):
        if h1[k - 1][0] >= pts[0][0]:
            sma_x.append(datetime.fromtimestamp(h1[k - 1][0], timezone.utc).astimezone(TZ))
            sma_y.append(sum(closes[k - 50:k]) / 50)

    plt.rcParams.update({"font.size": 11})
    fig, ax = plt.subplots(figsize=(9, 4.8), dpi=110)
    bg, fg, grid = "#0f1419", "#d8dee9", "#2a313c"
    fig.patch.set_facecolor(bg)
    ax.set_facecolor(bg)
    ax.plot(xs, ys, color="#5fb3f9", lw=1.8, label=f"{sym}/USD")
    if sma_x:
        ax.plot(sma_x, sma_y, color="#e5c07b", lw=1.2, ls="--", label="průměr 50 h")
    if sig:
        for lvl, col, lab in ((sig["entry"], "#d8dee9", "vstup"), (sig["sl"], "#ef5350", "stop-loss"),
                              (sig["tp"], "#26a69a", "cíl")):
            ax.axhline(lvl, color=col, lw=1.1, ls=":")
            ax.text(xs[-1], lvl, f" {lab} {price(lvl)}", color=col, va="center", fontsize=9)
    for t in trades:
        if t["coin"] != sym:
            continue
        x = datetime.fromtimestamp(t["entry_ts"], timezone.utc).astimezone(TZ)
        if x >= xs[0]:
            ax.scatter([x], [t["entry"]], marker="^" if t["direction"] == "long" else "v",
                       color="#26a69a" if t["direction"] == "long" else "#ef5350", s=80, zorder=5)
    ax.set_xlim(xs[0], xs[-1] + (xs[-1] - xs[0]) * 0.17)  # místo pro popisky úrovní
    ax.tick_params(colors=fg)
    for s in ax.spines.values():
        s.set_color(grid)
    ax.grid(color=grid, lw=0.6)
    ax.xaxis.set_major_formatter(mdates.DateFormatter("%d.%m. %H:%M", tz=TZ))
    ax.set_title(f"{COIN_NAMES[sym]} ({sym}) – posledních 48 h", color=fg)
    ax.legend(facecolor=bg, edgecolor=grid, labelcolor=fg, loc="upper left")
    fig.autofmt_xdate()
    fig.tight_layout()
    buf = io.BytesIO()
    fig.savefig(buf, format="png", facecolor=bg)
    plt.close(fig)
    return buf.getvalue()


def _sent_word(s):
    if s >= 0.25:
        return "pozitivní"
    if s <= -0.25:
        return "negativní"
    return "neutrální"


def hourly_summary(ctx):
    r, lim, st = ctx["risk"], ctx["limits"], ctx["stats"]
    lines = [f"<b>🕐 Kedrivo · {fmt_dt(ctx['now'])}</b>",
             f"Riziko trhu: {r['emoji']} <b>{r['label']}</b> ({r['score']}/100)"]
    if r["hard_red"]:
        lines.append("⚠️ " + e("; ".join(r["hard_red"])))
    lines.append("")
    lines.append("<b>Ceny</b>")
    for sym in COINS:
        i = ctx["ind"].get(sym, {})
        s = ctx["sent"]["coins"][sym]["score"]
        ch = i.get("change24h")
        ch1 = i.get("change1h")
        lines.append(f"{sym} {price(i.get('price'))} · 24h {pct(ch) if ch is not None else '–'}"
                     f" · 1h {pct(ch1, 2) if ch1 is not None else '–'} · sent. {num(s, 2, True)}")
    lines.append(f"Nálada zpráv celkem: {num(ctx['sent']['overall'], 2, True)} ({_sent_word(ctx['sent']['overall'])})")
    lines.append("")
    lines.append("<b>Papírové obchody (BTC/ETH)</b>")
    if ctx["paper"]["open"]:
        for t in ctx["paper"]["open"]:
            lines.append(f"• {t['coin']} {t['direction'].upper()} @ {price(t['entry'])} · SL {price(t['sl'])}"
                         f" · cíl {price(t['tp'])} · {usd(t.get('unrealized', 0), True)}")
    else:
        lines.append("• žádný otevřený obchod")
    for t in ctx["opened"]:
        lines.append(f"🆕 otevřeno: {t['coin']} {t['direction'].upper()} @ {price(t['entry'])}")
    for t in ctx["closed_now"]:
        lines.append(f"✅ uzavřeno: {t['coin']} {t['direction'].upper()} ({t['exit_reason']}) {usd(t['pnl'], True)}"
                     if t["pnl"] >= 0 else
                     f"❌ uzavřeno: {t['coin']} {t['direction'].upper()} ({t['exit_reason']}) {usd(t['pnl'], True)}")
    wr = f"{num(st['winrate'], 0)} %" if st["winrate"] is not None else "–"
    lines.append(f"Hodina {usd(st['pnl_hour'], True)} · Den {usd(st['pnl_day'], True)} · Celkem {usd(st['pnl_total'], True)}")
    lines.append(f"Účet {usd(st['equity'])} · Úspěšnost {wr} ({st['trades']} obch.) · Max. propad {num(st['max_dd'], 1)} %")
    lines.append(f"Limity: den {num(lim['day_used_pct'], 0)} % · týden {num(lim['week_used_pct'], 0)} % vyčerpáno"
                 f" · ztráty v řadě {lim['streak']}/{lim['streak_max']}")
    if lim["blocks"]:
        lines.append("⛔ " + e("; ".join(lim["blocks"])))
    sigs = [s for s in ctx["signals"].values() if s.get("signal") and not s.get("blocked")]
    if sigs:
        lines.append("")
        lines.append("<b>Aktivní návrhy</b>: " + ", ".join(f"{s['coin']} {s['signal']['direction'].upper()}" for s in sigs))
    if ctx["errors"]:
        lines.append("")
        lines.append("⚠️ Problémy: " + e("; ".join(ctx["errors"])[:400]))
    if ctx.get("url"):
        lines.append("")
        lines.append(f'<a href="{e(ctx["url"])}">Otevřít dashboard</a>')
    return "\n".join(lines)


def suggestion_caption(sig, risk):
    d = "LONG 📈" if sig["direction"] == "long" else "SHORT 📉"
    half = " (poloviční velikost – střední riziko)" if sig["size_factor"] < 1 else ""
    return "\n".join([
        f"<b>🎯 Návrh vstupu: {sig['coin']} {d}</b>",
        f"Vstup: {price(sig['entry'])}",
        f"Stop-loss: {price(sig['sl'])} (1,5 × ATR)",
        f"Cíl: {price(sig['tp'])} (zisk : riziko {num(sig['rr'], 1)} : 1)",
        f"Velikost: {num(sig['qty'], 5)} {sig['coin']} ≈ {usd(sig['notional'])}, riziko {usd(sig['risk_usd'])}{half}",
        f"Riziko trhu: {risk['emoji']} {risk['label']}",
        f"Důvod: {e(sig['reason'])}",
        "Papírový obchod: " + ("ano" if sig["paper"] else "ne (jen BTC/ETH)"),
        f"<i>{fmt_time(sig['ts'])} · jen návrh, ne investiční doporučení</i>",
    ])
