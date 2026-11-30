"""Odesílání: Telegram (bot Kedrivo) a e-mail.

E-mail jde přes Brevo API (HTTPS), pokud je nastaven BREVO_API_KEY – Gmail SMTP je ze serverů
GitHub Actions blokovaný. Bez Brevo klíče se zkusí Gmail SMTP (funguje např. při běhu na vlastním PC).

Tajné údaje se čtou jen z proměnných prostředí (GitHub Secrets):
TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID, BREVO_API_KEY, SMTP_USER (odesílatel), SMTP_PASSWORD, EMAIL_TO.
"""
import html
import io
import json
import os
import smtplib
import ssl
from email.message import EmailMessage
from email.utils import make_msgid

import requests

from . import storage
from .config import COIN_NAMES
from .util import price

API = "https://api.telegram.org/bot{token}/{method}"
SENT_FILE = "odeslane.json"
IMPORTANT = "🚨 DŮLEŽITÉ"

# při lokálním testu se sem místo odeslání zapisují zprávy
TEST_OUTBOX = None


def e(s):
    return html.escape(str(s), quote=False)


# ---------------------------------------------------------------- Telegram

def chat_id():
    return os.environ.get("TELEGRAM_CHAT_ID", "").strip()


def tg_enabled():
    return bool(os.environ.get("TELEGRAM_BOT_TOKEN") and chat_id())


def tg(method, data=None, files=None, quiet_errors=False):
    """Zavolá Telegram Bot API, vrátí pole „result“ nebo None."""
    data = dict(data or {})
    if TEST_OUTBOX is not None:
        TEST_OUTBOX.append(("tg", method, data, bool(files)))
        if method == "getUpdates":
            return []
        return {"message_id": len(TEST_OUTBOX)}
    token = os.environ.get("TELEGRAM_BOT_TOKEN")
    if not token or not chat_id():
        if method in ("sendMessage", "sendPhoto"):
            print(f"[telegram] není nastaven – {method} jen vypsáno:\n{data.get('text') or data.get('caption')}\n")
        return None
    for k, v in list(data.items()):
        if isinstance(v, (dict, list)):
            data[k] = json.dumps(v, ensure_ascii=False)
    for attempt in range(3):
        try:
            r = requests.post(API.format(token=token, method=method), data=data, files=files, timeout=30)
            j = r.json() if r.headers.get("content-type", "").startswith("application/json") else {}
            if r.ok and j.get("ok"):
                return j.get("result")
            if not quiet_errors:
                print(f"[telegram] {method} selhalo: HTTP {r.status_code} {str(j)[:200]}")
            if r.status_code == 429:
                import time
                time.sleep(min(30, j.get("parameters", {}).get("retry_after", 5)))
                continue
            if r.status_code < 500:
                return None
        except (requests.RequestException, ValueError) as exc:
            print(f"[telegram] {method} chyba: {exc}")
    return None


def send(text, silent=False, markup=None, chat=None):
    data = {"chat_id": chat or chat_id(), "text": text[:4000], "parse_mode": "HTML",
            "disable_web_page_preview": "true", "disable_notification": "true" if silent else "false"}
    if markup:
        data["reply_markup"] = markup
    res = tg("sendMessage", data)
    return res.get("message_id") if isinstance(res, dict) else None


def send_photo(png, caption, silent=False, markup=None):
    data = {"chat_id": chat_id(), "caption": caption[:1020], "parse_mode": "HTML",
            "disable_notification": "true" if silent else "false"}
    if markup:
        data["reply_markup"] = markup
    res = tg("sendPhoto", data, files={"photo": ("graf.png", png, "image/png")})
    return res.get("message_id") if isinstance(res, dict) else None


def edit(message_id, text=None, caption=None, markup=None):
    data = {"chat_id": chat_id(), "message_id": message_id, "parse_mode": "HTML"}
    if markup is not None:
        data["reply_markup"] = markup
    if caption is not None:
        data["caption"] = caption[:1020]
        return tg("editMessageCaption", data, quiet_errors=True)
    if text is not None:
        data["text"] = text[:4000]
        data["disable_web_page_preview"] = "true"
        return tg("editMessageText", data, quiet_errors=True)
    return tg("editMessageReplyMarkup", data, quiet_errors=True)


def answer_callback(cb_id, text=""):
    tg("answerCallbackQuery", {"callback_query_id": cb_id, "text": text[:190]}, quiet_errors=True)


def inline(rows):
    """[[(text, data), ...], ...] → inline klávesnice."""
    return {"inline_keyboard": [[{"text": t, "callback_data": d} for t, d in row] for row in rows]}


MAIN_KEYBOARD = {
    "keyboard": [[{"text": "🔍 Najdi obchod"}, {"text": "📊 Stav"}, {"text": "📈 Obchody"}]],
    "resize_keyboard": True, "is_persistent": True,
}


# ---------------------------------------------------------------- E-mail

def _smtp_creds():
    """Hodnoty secrets očištěné o mezery a nové řádky (časté při kopírování).
    Heslo aplikace Google se zobrazuje se mezerami („abcd efgh …“) – ty se odstraní."""
    user = os.environ.get("SMTP_USER", "").strip()
    pwd = "".join(os.environ.get("SMTP_PASSWORD", "").split())
    to = [a.strip() for a in os.environ.get("EMAIL_TO", "").replace(";", ",").split(",") if a.strip()]
    return user, pwd, to


BREVO_URL = "https://api.brevo.com/v3/smtp/email"


def _brevo_key():
    return "".join(os.environ.get("BREVO_API_KEY", "").split())


def _sender():
    """Odesílatel: EMAIL_FROM, jinak SMTP_USER, jinak první adresa z EMAIL_TO (v Brevu musí být ověřený)."""
    user, _, to = _smtp_creds()
    return os.environ.get("EMAIL_FROM", "").strip() or user or (to[0] if to else "")


def email_enabled():
    user, pwd, to = _smtp_creds()
    if _brevo_key():
        return bool(to and _sender())
    return bool(user and pwd and to)


def _brevo_send(subject, html_body, text_body, images, to):
    """Brevo API přes HTTPS (Gmail SMTP je ze serverů GitHubu blokovaný). Grafy jdou jako přílohy."""
    import base64
    import re
    if images:
        html_body = re.sub(r'<img src="cid:[^"]+">', "", html_body)
        html_body = html_body.replace("</body>", '<p style="color:#93a1b0">Grafy jsou v příloze e-mailu.</p></body>', 1)
    payload = {
        "sender": {"name": "Kedrivo", "email": _sender()},
        "to": [{"email": a} for a in to],
        "subject": subject, "htmlContent": html_body,
        "textContent": text_body or _strip_tags(html_body)[:5000],
    }
    if images:
        payload["attachment"] = [{"name": f"{n}.png", "content": base64.b64encode(png).decode()}
                                 for n, png in images.items()]
    try:
        r = requests.post(BREVO_URL, json=payload, timeout=30,
                          headers={"api-key": _brevo_key(), "accept": "application/json"})
    except requests.RequestException as exc:
        return f"Brevo nedostupné: {exc}"
    if r.status_code in (200, 201, 202):
        return None
    try:
        j = r.json()
        detail = f"{j.get('code', '')}: {j.get('message', '')}"
    except ValueError:
        detail = r.text[:200]
    hint = ""
    if r.status_code == 401 and "ip address" in detail.lower():
        hint = " – Brevo blokuje neznámé IP: Security → Authorized IPs → vypnout blokování pro API keys."
    elif r.status_code == 401:
        hint = " – neplatný BREVO_API_KEY (v Brevu: SMTP & API → API Keys)."
    elif "sender" in detail.lower():
        hint = " – adresa odesílatele není v Brevu ověřená (Senders, Domains & Dedicated IPs → Senders)."
    return f"Brevo HTTP {r.status_code} {detail}{hint}"


def _smtp_send(msg, user, pwd):
    """Gmail: nejdřív port 465 (SSL), při chybě 587 (STARTTLS). Vrací None nebo popis chyby."""
    errors = []
    for port in (465, 587):
        stage = "spojení"
        try:
            ctx = ssl.create_default_context()
            if port == 465:
                s = smtplib.SMTP_SSL("smtp.gmail.com", 465, context=ctx, timeout=30)
            else:
                s = smtplib.SMTP("smtp.gmail.com", 587, timeout=30)
                s.ehlo()
                s.starttls(context=ctx)
                s.ehlo()
            with s:
                stage = "přihlášení"
                s.login(user, pwd)
                stage = "odeslání"
                s.send_message(msg)
            return None
        except smtplib.SMTPAuthenticationError as exc:
            return (f"Gmail odmítl přihlášení ({exc.smtp_code}). Zkontroluj SMTP_USER (celá Gmail adresa) a "
                    "SMTP_PASSWORD (heslo aplikace, ne běžné heslo; dvoufázové ověření musí být zapnuté).")
        except (smtplib.SMTPException, OSError) as exc:
            errors.append(f"port {port}, krok {stage}: {type(exc).__name__}: {exc}")
    return "; ".join(errors)


def send_email(subject, html_body, images=None, text_body=None):
    """Gmail SMTP (smtp.gmail.com:465, SSL). images = {název: png_bytes} → <img src="cid:název">."""
    if TEST_OUTBOX is not None:
        TEST_OUTBOX.append(("email", subject, html_body, list((images or {}).keys())))
        return True
    if not email_enabled():
        print(f"[e-mail] není nastaven (BREVO_API_KEY nebo SMTP_USER/SMTP_PASSWORD, a EMAIL_TO) – „{subject}“ neodesláno")
        return False
    user, pwd, to = _smtp_creds()
    if _brevo_key():
        err = _brevo_send(subject, html_body, text_body, images, to)
        if err:
            print(f"[e-mail] chyba při odesílání „{subject}“: {err}")
            return False
        print(f"[e-mail] odesláno přes Brevo: {subject}")
        return True
    msg = EmailMessage()
    msg["Subject"] = subject
    msg["From"] = f"Kedrivo <{user}>"
    msg["To"] = ", ".join(to)
    cids = {name: make_msgid(domain="kedrivo")[1:-1] for name in (images or {})}
    for name, cid in cids.items():
        html_body = html_body.replace(f"cid:{name}", f"cid:{cid}")
    msg.set_content(text_body or "Tento e-mail je ve formátu HTML.")
    msg.add_alternative(html_body, subtype="html")
    related = msg.get_payload()[1]
    for name, png in (images or {}).items():
        related.add_related(png, maintype="image", subtype="png", cid=f"<{cids[name]}>", filename=f"{name}.png")
    err = _smtp_send(msg, user, pwd)
    if err:
        print(f"[e-mail] chyba při odesílání „{subject}“: {err}")
        return False
    print(f"[e-mail] odesláno: {subject}")
    return True


def tg_to_html(text):
    """Telegram HTML → jednoduché HTML pro e-mail (odřádkování)."""
    return text.replace("\n", "<br>\n")


EMAIL_CSS = ("body{background:#0f1419;color:#e6ebf1;font-family:-apple-system,Segoe UI,Roboto,Arial,sans-serif;"
             "font-size:15px;line-height:1.5;padding:16px}a{color:#5fb3f9}"
             ".box{background:#171d25;border:1px solid #2a3440;border-radius:12px;padding:14px;margin:0 0 14px}"
             "img{max-width:100%;border-radius:8px}")


def email_html(title, body_html, url=None):
    foot = f'<p><a href="{e(url)}">Otevřít dashboard</a></p>' if url else ""
    return (f'<!doctype html><html lang="cs"><head><meta charset="utf-8"><style>{EMAIL_CSS}</style></head>'
            f'<body><h2>{e(title)}</h2>{body_html}{foot}'
            f'<p style="color:#93a1b0;font-size:12px">Kedrivo – papírové obchody a návrhy nejsou investiční doporučení.</p>'
            f'</body></html>')


# ---------------------------------------------------------------- jednou a dost

class Sent:
    """Evidence odeslaných alertů (každý alert jen jednou)."""

    def __init__(self, now):
        self.now = now
        self.data = storage.load(SENT_FILE, {})

    def done(self, key):
        return key in self.data

    def mark(self, key):
        self.data[key] = self.now

    def save(self, keep_days=21):
        self.data = {k: v for k, v in self.data.items() if self.now - v < keep_days * 86400}
        storage.save(SENT_FILE, self.data)


def important(sent, key, text, *, email=True, photo=None, markup=None, url=None, subject=None):
    """🚨 zpráva: Telegram se zvukem (+ e-mail). Pošle se jen jednou pro daný klíč.

    Vrací message_id (nebo True bez Telegramu), None pokud už bylo odesláno.
    """
    if sent.done(key):
        return None
    full = f"<b>{IMPORTANT}</b>\n{text}"
    mid = send_photo(photo, full, markup=markup) if photo else send(full, markup=markup)
    if email:
        plain_subject = subject or ("🚨 Kedrivo: " + _strip_tags(text.split("\n", 1)[0])[:90])
        send_email(plain_subject, email_html(plain_subject, f'<div class="box">{tg_to_html(full)}</div>'
                                             + ('<img src="cid:graf">' if photo else ""), url),
                   images={"graf": photo} if photo else None)
    sent.mark(key)
    return mid or True


def _strip_tags(s):
    import re
    return html.unescape(re.sub(r"<[^>]+>", "", s))


# ---------------------------------------------------------------- grafy

def chart_png(sym, market, sig=None, trades=(), hours=48):
    """Graf s 50h průměrem, úrovněmi vstupu, stop-lossu a cílů."""
    import matplotlib
    matplotlib.use("Agg")
    import matplotlib.dates as mdates
    import matplotlib.pyplot as plt
    from datetime import datetime, timezone

    from .prices import series
    from .util import TZ

    rec = market["coins"][sym]
    h1 = rec["h1"]
    fine = series(rec)
    cut = fine[0][0] if fine else (h1[-1][0] if h1 else 0)
    pts = [p for p in h1 if cut - hours * 3600 <= p[0] < cut] + fine
    if len(pts) < 2:
        pts = h1[-hours:]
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
        levels = [(sig["entry"], "#d8dee9", "vstup"), (sig["sl"], "#ef5350", "stop-loss")]
        if sig.get("tp1"):
            levels.append((sig["tp1"], "#7fd1b9", "cíl 1"))
        levels.append((sig.get("tp2") or sig.get("tp"), "#26a69a", "cíl 2" if sig.get("tp1") else "cíl"))
        for lvl, col, lab in levels:
            ax.axhline(lvl, color=col, lw=1.1, ls=":")
            ax.text(xs[-1], lvl, f" {lab} {price(lvl)}", color=col, va="center", fontsize=9)
    for t in trades:
        if t.get("coin") != sym:
            continue
        x = datetime.fromtimestamp(t["entry_ts"], timezone.utc).astimezone(TZ)
        if x >= xs[0]:
            ax.scatter([x], [t["entry"]], marker="^" if t["direction"] == "long" else "v",
                       color="#26a69a" if t["direction"] == "long" else "#ef5350", s=80, zorder=5)
    ax.set_xlim(xs[0], xs[-1] + (xs[-1] - xs[0]) * 0.17)
    ax.tick_params(colors=fg)
    for s in ax.spines.values():
        s.set_color(grid)
    ax.grid(color=grid, lw=0.6)
    ax.xaxis.set_major_formatter(mdates.DateFormatter("%d.%m. %H:%M", tz=TZ))
    ax.set_title(f"{COIN_NAMES[sym]} ({sym}) – posledních {hours} h", color=fg)
    ax.legend(facecolor=bg, edgecolor=grid, labelcolor=fg, loc="upper left")
    fig.autofmt_xdate()
    fig.tight_layout()
    buf = io.BytesIO()
    fig.savefig(buf, format="png", facecolor=bg)
    plt.close(fig)
    return buf.getvalue()
