# Kedrivo

Osobní program pro krypto day trading – **verze 2** podle [kedrivo.md](kedrivo.md), [kedrivo-github.md](kedrivo-github.md) a [kedrivo-v2.md](kedrivo-v2.md).
Každých 10 minut (GitHub Actions) projde zprávy a ceny, spočítá riziko, navrhne vstupy, obchoduje „na papíře“ (BTC/ETH),
hlídá mé skutečné obchody, odpovídá v Telegramu, posílá e-maily a generuje dashboard do `docs/`.

## Co umí
- **Zprávy:** 21 zdrojů + 2 záložní, slovníkový sentiment −1 až +1, sloučené duplicity, 🚨 u silných zpráv a klíčových událostí.
- **Ceny:** CoinGecko (BTC, ETH, SOL, XRP, BNB) – hromadný dotaz každých 10 min, historie jednou za hodinu; RSI, 50h průměr, ATR.
- **Riziko 0–100:** volatilita, sentiment, náhlé pohyby, makro události, Fear & Greed, likvidace a funding (OKX).
- **Návrhy:** skóre kvality 0–100 (min. 60), stop-loss 1,5 × ATR, cíl 1 (1,5R, polovina) a cíl 2 (2R), platnost 2 h, tlačítka ✅ Beru / ❌ Neberu.
- **Obchody:** papírové (automaticky), moje (✅ Beru, hlídání SL a cílů, připomínka posunu SL na vstup), odmítnuté (dopočítá výsledek). Deníky v `data/denik_*.csv`.
- **Telegram bot:** /navrh, /stav, /obchody, /navrhy, /riziko, /zpravy, /graf, /vysledky, /ticho, /hlasite, /kalendar, /alarm, /alarmy, /zrus_alarm, /zavri, /rano, /tyden, /pomoc.
- **E-mail (Brevo API):** 🚨 důležité zprávy, hodinový souhrn s grafy, ranní přehled (8:00), týdenní report (neděle 20:00).
- **Hlídač:** 3 selhání v řadě → „Kedrivo nefunguje“, po obnovení „✅ Kedrivo znovu běží“, upozornění na vynechané běhy.
- **Dashboard:** Přehled (mind map), Grafy, Obchody, Rizika, Zprávy, Kalendář a alarmy.

## Zprovoznění
1. Secrets (Settings → Secrets and variables → Actions): `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`, `BREVO_API_KEY`, `SMTP_USER` (odesílatel ověřený v Brevu), `EMAIL_TO`; volitelně `COINGECKO_API_KEY`. Test e-mailu: Actions → Kedrivo → Run workflow → „test_email“.
2. Settings → Pages: branch `main`, složka `/docs`.
3. Actions → *Kedrivo* → *Run workflow*.
4. V Telegramu napiš botovi `/pomoc`; na tabletu otevři dashboard a zvol „Přidat na plochu“.

## Spuštění lokálně
```bash
pip install -r requirements.txt
python -m kedrivo
```
Bez Telegram a SMTP proměnných se zprávy jen vypíšou do konzole.

## Nastavení a testy
- Parametry: `kedrivo/config.py`. Ruční makro události: `data/makro_kalendar.json`.
- Test hlídače: v `data/test_selhani.json` nastav `"aktivni": true` (běhy pak úmyslně selžou), po testu vrať `false`.

> Obchody jsou papírové a návrhy nejsou investiční doporučení. Měř, nehádej.
