# Kedrivo

Osobní program pro krypto day trading – **verze 1** podle [kedrivo.md](kedrivo.md) a [kedrivo-github.md](kedrivo-github.md).
Každou hodinu (GitHub Actions, 7. minuta) projde zprávy a ceny, spočítá riziko, navrhne vstupy,
obchoduje „na papíře“ (BTC/ETH), pošle souhrn na Telegram a vygeneruje dashboard do `docs/`.

## Co umí verze 1
- **Zprávy:** 21 zdrojů (RSS + CoinGecko trending) a 2 záložní; slovníkový sentiment −1 až +1, sloučené duplicity. Jazykový model (vrstva 2) je vypnutý (`LLM_ENABLED` v `kedrivo/config.py`).
- **Ceny:** CoinGecko (BTC, ETH, SOL, XRP, BNB) – 5min, hodinové a denní řady; RSI 14, 50h průměr, ATR 14 h / 14 dní.
- **Riziko trhu 0–100:** volatilita (hodiny, dny), sentiment, náhlé pohyby, makro události (`data/makro_kalendar.json`) → 🟢 / 🟡 / 🔴.
- **Limity účtu:** 1 % riziko na obchod, povinný stop-loss, poměr 2 : 1, max. 2 obchody, denní 3 %, týdenní 6 %, pauza 24 h po 3 ztrátách.
- **Papírové obchody BTC/ETH:** deník v `data/papir.json` a `data/denik_papir.csv` (otevře Excel).
- **Telegram:** hodinový souhrn; okamžitý alert s grafem při novém návrhu, při riziku 🔴 a při dosažení limitu.
- **Dashboard:** `docs/index.html` (mind map), `charts.html` (rok/měsíc/týden/hodina se značkami obchodů), `risk.html`, `news.html`.

## Zprovoznění
1. Secrets `TELEGRAM_BOT_TOKEN` a `TELEGRAM_CHAT_ID` (Settings → Secrets and variables → Actions). Volitelně `COINGECKO_API_KEY` (bezplatný demo klíč – méně odmítnutých dotazů).
2. Settings → Pages: branch `main`, složka `/docs`.
3. Actions → *Kedrivo hourly* → *Run workflow*. Dashboard pak běží na `https://<uživatel>.github.io/kedrivo/`.
4. Na tabletu otevřít dashboard a zvolit „Přidat na plochu“.

## Spuštění lokálně
```bash
pip install -r requirements.txt
python -m kedrivo
```
Bez Telegram proměnných se zprávy jen vypíšou do konzole.

## Nastavení
Všechny parametry (limity ztrát, prahy sentimentu, ATR násobky, hranice rizika) jsou v `kedrivo/config.py`.
Termíny Fedu a CPI se doplňují do `data/makro_kalendar.json`.

> Obchody jsou jen papírové a návrhy nejsou investiční doporučení. Měř, nehádej.
