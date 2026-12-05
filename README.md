# Kedrivo

Osobní program pro krypto day trading – **verze 3** podle [kedrivo.md](kedrivo.md), [kedrivo-github.md](kedrivo-github.md), [kedrivo-v2.md](kedrivo-v2.md) a [kedrivo-v3.md](kedrivo-v3.md).
Plán dalšího vývoje a pravidla obchodního systému: [PLAN.md](PLAN.md).
Každých 10 minut (GitHub Actions) projde zprávy a ceny, spočítá riziko, navrhne vstupy, obchoduje „na papíře“ (všech 10 mincí),
hlídá mé skutečné obchody, odpovídá v Telegramu, posílá e-maily a generuje dashboard do `docs/`.

## Co umí
- **Zprávy:** 29 zdrojů + 2 záložní (Google News dotaz pro každou minci), slovníkový sentiment −1 až +1, sloučené duplicity, 🚨 u silných zpráv. Zpráva o hacku jednoho protokolu/mostu/peněženky váží pro minci jen 30 %.
- **Ceny:** CoinGecko (BTC, ETH, SOL, XRP, BNB, DOGE, ADA, AVAX, LINK, LTC) – hromadný dotaz každých 10 min, historie postupně (4 mince za běh, každá zhruba jednou za hodinu); RSI, 50h průměr, ATR.
- **Stop-loss a cíle:** podle 1min svíček OKX (nejvyšší a nejnižší cena mezi běhy), konzervativně – když v jedné svíčce padl SL i cíl, počítá se SL.
- **Korelace a celkové riziko:** další obchod stejným směrem má poloviční velikost, součet rizika max 4 % kapitálu, hodnota pozic max 3 × kapitál (riziko na obchod 2 %).
- **Dávkování podle šance (v4):** velikost × faktor kvality podle pásma skóre – fáze A (méně než 50 uzavřených papírových obchodů v pásmu) jen zmenšuje (60–69 = 50 %), fáze B (ověřeno) čtvrtinový Kelly z dolní hranice úspěšnosti 50–150 %; strop 3 % kapitálu na obchod; v propadu > 5 % max 100 %. `/kalibrace`, Výsledky → Dávkování.
- **Náklady a časový stop (v4):** poplatek 0,05 % + skluz 0,02 % za stranu, funding každých 8 h; výsledky jsou čisté. Obchod bez cíle 1 do 24 h se zavře („čas“). Platí pro obchody od verze 4.
- **Pozdní vstup a zprávy (v4):** ✅ Beru se počítá s aktuální cenou (posun víc než 0,3R k cíli = zamítnuto, jinak se přepočítá velikost); jedna zpráva otevře na účtu nejvýš jeden obchod na minci a směr za 24 h.
- **CONFIG_VERSION (v4):** každý obchod ví, s jakým nastavením vznikl; změna parametru bez nové verze = upozornění (pravidlo v PLAN.md).
- **Zpětný test (v5):** `python -m scripts.backtest` přehraje pravidla na 12 měsících hodinových svíček OKX (jen návrhy „jen z grafu“, se všemi limity, poplatky, fundingem a časovým stopem), 8 měsíců vývoj + 4 ověření, srovnání s držením BTC. Stránka **Zpětný test**, týdenní běh v neděli v noci + shrnutí na Telegram. Grafové návrhy (bez zpráv) ve zpětném testu prodělávají, proto se nenavrhují mně, ale obchoduje je samostatný účet **Papír – jen graf** (Výsledky → Papír – jen graf). Volitelná mřížka: `--grid SL_ATR_MULT=1.0,1.5,2.0`. Od 30. 11. 2026 se vedle hodinové verze přehrává i **denní graf** (stejná pravidla na denních svíčkách, časový stop 10 dní) – porovnání je na stránce Zpětný test v části „Hodinový vs. denní graf“; naživo dál běží hodinový. Od 7. 12. 2026 obchoduje denní graf naživo samostatný papírový účet **Papír – denní graf** (`kedrivo/daily.py`): jednou denně po půlnoci UTC návrhy z denních svíček OKX stejnou funkcí jako zpětný test, vstup za aktuální cenu, časový stop 10 dní; tobě se nic nenavrhuje (Výsledky → Papír – denní graf, Obchody).
- **Verze 6:** pravidla A1–A4 (posuvný stop, vyšší trend, BTC jako vůdce, potvrzení reakce ceny) jsou vypnutá a počítají se ve stínu i ve zpětném testu (zapnout jen když ho zpětný test podpoří); váhy zdrojů zpráv podle výsledků, ztrátové hodiny (blokují jen můj účet), riziko krachu (Monte Carlo), srovnání s držením BTC, deník rozhodnutí (`/denik`, `/preskocit`). Výsledky → **Analýzy**.
- **Riziko 0–100:** volatilita, sentiment, náhlé pohyby, makro události, Fear & Greed, likvidace a funding (OKX).
- **Návrhy:** každý běh se projdou všechny mince v obou směrech; skóre kvality 0–100 (min. 60, návrh „jen graf“ 70; sentiment se plně počítá až od 5 zpráv, pod |0,10| je mrtvá zóna), stop-loss 1,5 × ATR, cíl 1 (1,5R, polovina) a cíl 2 (2R). Platnost se prodlužuje, dokud podmínky trvají; při pohybu ceny o víc než 0,5 × ATR se návrh přepočítá. Do Telegramu chodí jen nejlepší nový návrh, všechny jsou na stránce Návrhy.
- **Obchody:** papírové (automaticky), moje (✅ Beru, hlídání SL a cílů, připomínka posunu SL na vstup), odmítnuté, propadlé a neplatné návrhy (dopočítá, jak by dopadly; u ❌ Neberu se bot zeptá na důvod). Deníky v `data/denik_*.csv`.
- **Telegram bot:** /navrh, /stav, /obchody, /navrhy, /riziko, /zpravy, /graf, /vysledky, /ticho, /hlasite, /kalendar, /alarm, /alarmy, /zrus_alarm, /zavri, /rano, /tyden, /kalibrace, /pomoc.
- **E-mail (Brevo API):** 🚨 důležité zprávy, hodinový souhrn s grafy, ranní přehled (8:00), týdenní report (neděle 20:00).
- **Hlídač:** 3 selhání v řadě → „Kedrivo nefunguje“, po obnovení „✅ Kedrivo znovu běží“, upozornění na mezeru delší než 25 min, statistika běhů za 24 h (web + ranní přehled).
- **Dashboard:** Přehled (mind map), **Návrhy** (aktivní návrhy se vším sepsaným a tlačítky ✅ Beru / ❌ Neberu, sledované, historie), **Výsledky** (kapitál, pokles, statistiky, rozpad podle mince/směru/skóre/typu/hodiny, odmítnuté návrhy, zdraví), Grafy, Obchody, Rizika, Zprávy, Kalendář a alarmy.
- **Tlačítka na webu:** web je statický, takže ✅ Beru / ❌ Neberu otevře Telegram bota (`t.me/<bot>?start=beru_5`). V Telegramu klepni na *Start*; bot to zpracuje stejně jako tlačítko pod zprávou.

## Zprovoznění
1. Secrets (Settings → Secrets and variables → Actions): `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`, `BREVO_API_KEY`, `SMTP_USER` (odesílatel ověřený v Brevu), `EMAIL_TO`; volitelně `COINGECKO_API_KEY`. Test e-mailu: Actions → Kedrivo → Run workflow → „test_email“.
2. Settings → Pages: branch `main`, složka `/docs`.
3. Actions → *Kedrivo* → *Run workflow*.
4. V Telegramu napiš botovi `/pomoc`; na tabletu otevři dashboard a zvol „Přidat na plochu“.

## Spolehlivé spouštění (cron-job.org)
Plán GitHubu (`schedule`) běhy často zpozdí o 30–60 min. Hlavní spouštění proto dělá **cron-job.org** každých 10 minut; plán GitHubu je jen záloha (dvojí běh do 6 min se přeskočí).

**1. Token na GitHubu (iPhone, Safari):**
1. github.com → vpravo nahoře tvoje ikona → *Settings* → dole *Developer settings* → *Personal access tokens* → *Fine-grained tokens* → *Generate new token*.
2. *Token name*: `cron-job kedrivo`, *Expiration*: 1 rok (do kalendáře si dej připomínku obnovení).
3. *Repository access*: *Only select repositories* → `kedrivo`.
4. *Permissions* → *Repository permissions* → **Actions: Read and write** (nic jiného).
5. *Generate token* a token hned zkopíruj (víc se nezobrazí).

**2. Úloha na cron-job.org:**
1. console.cron-job.org → *Create cronjob*.
2. *URL*: `https://api.github.com/repos/vpbusiness695-tech/kedrivo/actions/workflows/hourly.yml/dispatches`
3. *Execution schedule*: *Every 10 minutes*.
4. Záložka *Advanced*: *Request method* **POST**; *Headers*: `Authorization` = `Bearer <token>`, `Accept` = `application/vnd.github+json`, `X-GitHub-Api-Version` = `2022-11-28`; *Request body*: `{"ref":"main"}`.
5. Ulož a dej *Test run* – odpověď **204** = v pořádku. 401/403 = špatný token nebo oprávnění, 404 = překlep v URL nebo token nemá přístup k repozitáři.

**3. Kontrola:** stránka Výsledky → *Zdraví programu*: „včas“ by mělo být kolem 95 % a nejdelší mezera pod 20 min. V cron-job.org → *History* musí být samé 204.

## Spuštění lokálně
```bash
pip install -r requirements.txt
python -m kedrivo
```
Bez Telegram a SMTP proměnných se zprávy jen vypíšou do konzole.

## Nastavení a testy
- Parametry: `kedrivo/config.py`. Ruční makro události: `data/makro_kalendar.json`.
- Test hlídače: v `data/test_selhani.json` nastav `"aktivni": true` (běhy pak úmyslně selžou), po testu vrať `false`.
- Automatické testy: `pip install pytest && python -m pytest -q tests` (spouští se i v GitHub Actions před každým během; když selžou, Kedrivo neběží a hlídač pošle upozornění).

> Obchody jsou papírové a návrhy nejsou investiční doporučení. Měř, nehádej.

## Data ve větvi `data` (verze 6)
Data (`data/`) a dashboard (`docs/`) jsou ve větvi **`data`**, větev `main` obsahuje jen kód a specifikace.
Běhy Kedriva si větev `data` při běhu vezmou a zapisují jen do ní. GitHub Pages: Settings → Pages → branch `data`, složka `/docs`.

Přesun (jednou): Actions → **Kedrivo – údržba dat** → Run workflow → `1-vytvorit-vetev-data` (ověří, že kapitál a otevřené
obchody sedí na korunu) → přepnout Pages na větev `data` → `2-uklid-main`.

**Zálohy:** každou neděli workflow „Kedrivo – údržba dat“ uloží celou složku `data/` jako artefakt (90 dní)
a větev `data` přepíše jedním čistým commitem (repozitář neroste).

**Obnova dat ze zálohy:**
1. Actions → Kedrivo – údržba dat → vybrat běh → dole **Artifacts** → stáhnout `kedrivo-data-…` (zip).
2. Rozbalit do složky `data/` ve větvi `data` (nahradit soubory), např. lokálně:
   `git fetch origin data && git switch data`, rozbalit zip do `data/`, `git add data && git commit -m "Obnova dat ze zálohy" && git push`.
3. Ověřit stav účtů: `python scripts/migrace.py souhrn data`.
