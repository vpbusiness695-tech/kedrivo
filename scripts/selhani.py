"""Spouští se z workflow při selhání (if: failure()).

Používá jen standardní knihovnu Pythonu, aby fungoval i když selže instalace balíčků
nebo samotné Kedrivo. Započítá selhání do data/zdravi.json a po 3 selháních v řadě
pošle 🚨 „Kedrivo nefunguje“ na Telegram i e-mail (jen jednou za výpadek).
"""
import json
import os
import smtplib
import ssl
import time
import urllib.parse
import urllib.request
from email.message import EmailMessage
from pathlib import Path

FILE = Path(__file__).resolve().parent.parent / "data" / "zdravi.json"
LIMIT = 3


def main():
    now = int(time.time())
    try:
        h = json.loads(FILE.read_text(encoding="utf-8"))
    except (OSError, ValueError):
        h = {"consecutive_failures": 0, "history": []}
    run = os.environ.get("GITHUB_RUN_ID", "")
    if h.get("recorded_run") != run:  # program to nestihl zapsat (pád před spuštěním apod.)
        h["consecutive_failures"] = h.get("consecutive_failures", 0) + 1
        h["last_run"] = now
        h["last_error"] = "Běh selhal mimo program (instalace, síť nebo GitHub). Podrobnosti v záložce Actions."
        h["recorded_run"] = run
        h["history"] = (h.get("history", []) + [[now, "chyba", h["last_error"]]])[-300:]
    n = h["consecutive_failures"]
    print(f"Selhání v řadě: {n}")
    if n >= LIMIT and not h.get("alerted_down"):
        url = f"{os.environ.get('GITHUB_SERVER_URL', 'https://github.com')}/{os.environ.get('GITHUB_REPOSITORY', '')}/actions/runs/{run}"
        text = (f"🚨 DŮLEŽITÉ\nKedrivo nefunguje – {n} běhy po sobě selhaly.\n\n"
                f"Chyba: {h.get('last_error', '')}\n\nLog: {url}")
        sent = telegram(text) | email("🚨 Kedrivo nefunguje", text)
        h["alerted_down"] = True if sent else h.get("alerted_down", False)
    FILE.parent.mkdir(exist_ok=True)
    FILE.write_text(json.dumps(h, ensure_ascii=False, indent=1), encoding="utf-8")


def telegram(text):
    token, chat = os.environ.get("TELEGRAM_BOT_TOKEN"), os.environ.get("TELEGRAM_CHAT_ID")
    if not (token and chat):
        print("Telegram není nastaven.")
        return False
    data = urllib.parse.urlencode({"chat_id": chat, "text": text, "disable_web_page_preview": "true"}).encode()
    try:
        with urllib.request.urlopen(f"https://api.telegram.org/bot{token}/sendMessage", data, timeout=20) as r:
            return r.status == 200
    except OSError as exc:
        print(f"Telegram chyba: {exc}")
        return False


def email(subject, text):
    key = "".join(os.environ.get("BREVO_API_KEY", "").split())
    to_list = [a.strip() for a in os.environ.get("EMAIL_TO", "").replace(";", ",").split(",") if a.strip()]
    sender = os.environ.get("EMAIL_FROM", "").strip() or os.environ.get("SMTP_USER", "").strip() or (to_list[0] if to_list else "")
    if key and to_list and sender:
        body = json.dumps({"sender": {"name": "Kedrivo", "email": sender}, "to": [{"email": a} for a in to_list],
                           "subject": subject, "textContent": text}).encode()
        req = urllib.request.Request("https://api.brevo.com/v3/smtp/email", body, method="POST",
                                     headers={"api-key": key, "content-type": "application/json", "accept": "application/json"})
        try:
            with urllib.request.urlopen(req, timeout=20) as r:
                return r.status in (200, 201, 202)
        except OSError as exc:
            print(f"E-mail (Brevo) chyba: {exc}")
            return False
    user, pwd, to = os.environ.get("SMTP_USER"), os.environ.get("SMTP_PASSWORD"), os.environ.get("EMAIL_TO")
    if not (user and pwd and to):
        print("E-mail není nastaven.")
        return False
    msg = EmailMessage()
    msg["Subject"], msg["From"], msg["To"] = subject, f"Kedrivo <{user}>", to
    msg.set_content(text)
    try:
        with smtplib.SMTP_SSL("smtp.gmail.com", 465, context=ssl.create_default_context(), timeout=30) as s:
            s.login(user, pwd)
            s.send_message(msg)
        return True
    except (smtplib.SMTPException, OSError) as exc:
        print(f"E-mail chyba: {exc}")
        return False


if __name__ == "__main__":
    main()
