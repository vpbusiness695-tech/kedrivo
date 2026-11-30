"""Test e-mailu: python -m kedrivo.emailtest (ve workflow: Run workflow → test_email).

Pošle jeden zkušební e-mail a vypíše, v čem je případně problém. Hodnoty secrets nevypisuje.
"""
import os
import sys

from . import notify


def main():
    raw_user, raw_pwd, raw_to = (os.environ.get(k, "") for k in ("SMTP_USER", "SMTP_PASSWORD", "EMAIL_TO"))
    user, pwd, to = notify._smtp_creds()
    print("Kontrola secrets (hodnoty se nevypisují):")
    print(f"  SMTP_USER: {'nastaven' if user else 'CHYBÍ'}; obsahuje @: {'@' in user}; "
          f"mezery/odřádkování navíc: {raw_user != raw_user.strip()}; gmail: {user.lower().endswith(('@gmail.com', '@googlemail.com'))}")
    print(f"  SMTP_PASSWORD: {'nastaven' if pwd else 'CHYBÍ'}; délka bez mezer: {len(pwd)} (heslo aplikace má 16 znaků); "
          f"obsahovalo mezery: {raw_pwd != pwd}")
    print(f"  EMAIL_TO: {'nastaven' if to else 'CHYBÍ'}; adres: {len(to)}; všechny obsahují @: {all('@' in a for a in to)}")
    ok = notify.send_email("✉️ Kedrivo – testovací e-mail", notify.email_html(
        "Testovací e-mail", '<div class="box">Pokud čteš tuto zprávu, e-maily z Kedriva fungují. 👍</div>'))
    print("VÝSLEDEK:", "e-mail odeslán" if ok else "e-mail NEODESLÁN")
    if ok:
        notify.send("✉️ Testovací e-mail z Kedriva byl odeslán – zkontroluj schránku (i složku Spam).")
    return 0 if ok else 1


if __name__ == "__main__":
    sys.exit(main())
