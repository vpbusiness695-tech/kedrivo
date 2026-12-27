# Kedrivo: verze 6 – chytřejší vstupy a výstupy, statistiky, deník, úklid

Platí spolu s předchozími soubory (`kedrivo.md` … `kedrivo-v5.md`). Implementuj až po verzi 4 a 5. Hodnoty, které se dají měnit, patří do `kedrivo/config.py` (s komentářem „lze změnit“). Každá změna obchodních pravidel zvyšuje `CONFIG_VERSION` (pravidlo z verze 4).

Sekce A mění pravidla obchodování. Každé pravidlo z ní má vlastní přepínač a je **vypnuté**, dokud ho neověří backtest z verze 5. Sekce B je bezpečná a zapíná se hned.

---

## A. Pravidla obchodování (nejdřív ověřit backtestem)

Každé pravidlo:
- má přepínač v `config.py` (výchozí `False`),
- backtest (verze 5) ho umí spustit zapnuté i vypnuté a ukáže obě varianty vedle sebe na ověřovacích datech,
- zapnout se smí jen tehdy, když na ověřovacích datech zlepší průměrné R **a** nezhorší max. propad o víc než 20 %. Zapnutí = nová `CONFIG_VERSION`, jen jedno pravidlo najednou,
- dokud je vypnuté, živý program ho počítá ve „stínu“: u každého návrhu uloží, jak by pravidlo rozhodlo (`shadow_rules`). Výsledky pak ukáží, jak by dopadly obchody, které by pravidlo zablokovalo nebo změnilo.

### A1. Posuvný stop-loss po cíli 1
```python
TRAILING_ENABLED = False       # (lze změnit)
TRAILING_ATR_MULT = 1.5        # vzdálenost posuvného stopu v ATR (lze změnit)
```
- Po dosažení cíle 1 se zbytek pozice neuzavírá na cíli 2. Stop-loss se posouvá za cenou na `nejlepší cena ∓ TRAILING_ATR_MULT × ATR` a nikdy se nevrací zpět.
- Stop nesmí být horší než vstup (break-even z verze 2 platí dál).
- Důvod výstupu: `"posuvný stop"`.

### A2. Filtr vyššího trendu
```python
HTF_FILTER_ENABLED = False     # (lze změnit)
HTF_SMA_DAYS = 20              # denní průměr (lze změnit)
```
- Long jen když je denní uzavírací cena nad `HTF_SMA_DAYS`denním průměrem, short jen když je pod ním.
- Denní svíčky z OKX (stejný zdroj jako hodinové).

### A3. Bitcoin jako vůdce (jen altcoiny)
```python
BTC_LEADER_ENABLED = False     # (lze změnit)
BTC_LEADER_MOVE_ATR = 1.0      # (lze změnit)
```
- Altcoin neshortovat, když BTC za poslední 4 h vzrostl o víc než `BTC_LEADER_MOVE_ATR × ATR(BTC)`. Altcoin nelongovat, když BTC o tolik klesl.
- Na BTC samotný se pravidlo nevztahuje.

### A4. Potvrzení reakce ceny na zprávu
```python
PRICE_CONFIRM_ENABLED = False  # (lze změnit)
PRICE_CONFIRM_VOL_MULT = 1.5   # objem svíčky vs. průměr 20 svíček (lze změnit)
PRICE_CONFIRM_WAIT_H = 2       # jak dlouho čekat na potvrzení (lze změnit)
```
- Návrh ze zprávy se nedá hned. Čeká až `PRICE_CONFIRM_WAIT_H` hodin, než cena prolomí minimum (short) nebo maximum (long) poslední uzavřené hodinové svíčky a objem té svíčky bude aspoň `PRICE_CONFIRM_VOL_MULT ×` průměr.
- Když se potvrzení nedostaví, návrh propadne a uloží se do „Sledovaných“ s důvodem „trh na zprávu nereagoval“.
- Úrovně (stop-loss, cíle) se počítají od ceny v okamžiku potvrzení.

---

## B. Bezpečná vylepšení (zapnout hned)

### B1. Váha zdrojů zpráv podle výsledků
```python
SOURCE_WEIGHTING_ENABLED = True  # (lze změnit)
SOURCE_MIN_N = 15              # (lze změnit)
SOURCE_WEIGHT_MIN = 0.5        # (lze změnit)
SOURCE_WEIGHT_MAX = 1.5        # (lze změnit)
```
- `results.py` už počítá statistiky podle zdroje (`by_source`). Pro každý zdroj s aspoň `SOURCE_MIN_N` uzavřenými papírovými obchody spočítej váhu: `1 + průměrné R zdroje / 2`, omezenou na `[SOURCE_WEIGHT_MIN, SOURCE_WEIGHT_MAX]`.
- Váha násobí váhu zprávy v sentimentu. Zdroje s méně obchody mají váhu 1,0.
- Uložit do `data/vahy_zdroju.json`. Stránka výsledků ukazuje tabulku zdrojů s počtem obchodů, průměrným R a váhou.
- Váhy se mění jen o max 0,1 za den (žádné skoky).

### B2. Obchodní hodiny podle dat
```python
HOUR_FILTER_ENABLED = True     # (lze změnit)
HOUR_FILTER_MIN_N = 20         # (lze změnit)
```
- Z uzavřených papírových obchodů podle pásem hodin (`HOUR_BUCKETS`) a zvlášť pro víkend.
- Když pásmo má aspoň `HOUR_FILTER_MIN_N` obchodů a průměrné R < −0,2, nové obchody na účtu „moje“ v tom pásmu se nenavrhují. Návrh jde do „Sledovaných“ s důvodem „ztrátové hodiny“.
- Papírový účet v těch hodinách **obchoduje dál**, jinak by se statistika nikdy nemohla zlepšit.
- Při zablokování nebo odblokování pásma pošli zprávu na Telegram.

### B3. Riziko krachu (Monte Carlo)
- Na stránce výsledků nová karta „Riziko krachu“.
- Ze skutečných R uzavřených papírových obchodů (aspoň 30, jinak karta napíše „málo dat“) 5 000× náhodně vylosuj (s vracením) 200 obchodů a přepočítej účet s aktuálním `RISK_PER_TRADE`.
- Zobraz: pravděpodobnost propadu o 20 % a o 50 %, medián a 5% nejhorší výsledek po 200 obchodech, graf vějíře křivek (5., 50., 95. percentil).
- Totéž pro 1 % a 3 % riziko vedle sebe, ať je vidět rozdíl.
- Počítat jednou denně (ne každých 10 minut).

### B4. Srovnání s držením BTC
- Na stránce výsledků a v týdenním reportu: kolik by vydělalo/prodělalo držení BTC za 2 000 $ od začátku papírového účtu vs. výsledek účtu „papír“ a „moje“.
- Do grafu křivky účtu přidej čáru „držení BTC“.
- Věta nahoře: „Program je o X % lepší/horší než držení BTC.“

### B5. Deník rozhodnutí
- Po každém **tvém** rozhodnutí (✅ Beru / ❌ Neberu) se bot zeptá tlačítky: „Jak moc sis byl jistý?“ 1–5. Volitelně přidá text: „Proč? (napiš, nebo /preskocit)“.
- Po uzavření tvého obchodu se zeptá: „Dodržel jsi plán?“ Ano / Ne, posunul jsem stop / Ne, zavřel jsem dřív / Jiné.
- Uložit do `data/denik_rozhodnuti.json` a doplnit sloupce do `denik_moje.csv` a `denik_odmitnute.csv`.
- Na stránce výsledků:
  - **Moje odmítnutí:** jak by dopadly obchody, které jsi odmítl (papírový účet je stejně obchoduje), tedy jestli ti odmítání pomáhá nebo škodí,
  - výsledky podle tvé jistoty 1–5,
  - výsledky podle „dodržel plán ano/ne“.
- Příkaz `/denik` vypíše posledních 10 záznamů.
- Na otázky nesmí být nutné odpovídat. Když neodpovíš do 6 h, záznam zůstane prázdný.

### B6. Úklid repozitáře
Data se ukládají každých 10 minut (přes 140 commitů denně) a repozitář roste.
- Datové soubory (`data/*.json`, `data/*.csv`, `data/backtest/`) přesuň do samostatné větve `data`. Hlavní větev obsahuje jen kód a specifikace.
- GitHub Actions si větev `data` při běhu checkoutne do složky `data/`, po běhu commitne a pushne jen do ní.
- Jednou týdně (neděle) workflow:
  1. udělá zálohu: zip celé složky `data/` jako artefakt GitHub Actions (uchovat 90 dní),
  2. přepíše větev `data` jedním čistým commitem s aktuálním stavem (orphan commit + force push).
- Dashboard a GitHub Pages musí fungovat stejně jako dřív.
- Do README napiš, jak data obnovit ze zálohy.
- **Před první migrací** zálohuj současnou složku `data/` a ověř, že po migraci sedí stav účtů (kapitál, otevřené obchody) na korunu stejně jako před ní.

### B7. Soukromí (jen příprava, nic neměnit)
- Repozitář i dashboard jsou veřejné. Nic neměň, jen do `PLAN.md` doplň sekci „Soukromí“: co je teď veřejně vidět (obchody, strategie, nastavení) a možnosti:
  1. nechat veřejné,
  2. soukromý repozitář + GitHub Pro (Pages ze soukromého repa),
  3. soukromý repozitář s kódem + veřejný jen dashboard bez detailů obchodů.
- Zkontroluj, že v repozitáři nejsou žádná tajemství (tokeny, e-mail, hesla) ani v historii commitů. Pokud něco najdeš, vypiš to a nic nemaž bez potvrzení.

---

## C. Testy

- A1–A4: každé pravidlo zapnuté/vypnuté dává v backtestu na vymyšlených datech očekávaný výsledek; vypnuté pravidlo nemění živé chování, jen ukládá `shadow_rules`.
- B1: váha zdroje se drží v mezích a mění se max o 0,1 za den.
- B2: ztrátové pásmo blokuje jen účet „moje“, papír obchoduje dál.
- B3: s pevně daným náhodným seedem dává simulace stejné výsledky.
- B5: obchod bez odpovědi na otázky se uloží bez chyby.
- B6: po migraci sedí kapitál a otevřené obchody obou účtů.

---

## Rozhodnutí při implementaci (30. 11. 2026)
- **A1–A4 jsou vypnutá** (`CONFIG_VERSION` v6.0 je zavádí jen ve stínu). Ve stínu:
  A1 = kopie každého nového papírového obchodu s posuvným stopem v knize `stin_posuvny` (porovnání na Výsledky → Analýzy);
  A2/A3 = `shadow_rules` u každého návrhu a obchodu; A4 = čekání na potvrzení se zapisuje do `data/potvrzeni.json`
  a výsledek do `shadow_rules["A4"]` papírových obchodů.
- **Denní svíčky (A2)** se počítají z hodinových stejnou funkcí – živě z hodinové řady CoinGecko, ve zpětném testu
  z hodinových svíček OKX (OKX je zdrojem zpětného testu i hlídání SL a cílů).
- **A4 ve zpětném testu:** historické zprávy nejsou, takže se potvrzení zkouší na grafových návrzích.
- **Zpětný test pravidel:** každé pravidlo se spustí zapnuté vedle současného nastavení; stránka Zpětný test ukáže,
  jestli splňuje podmínku pro zapnutí (lepší průměrné R na ověření, propad horší nejvýš o 20 %, aspoň 30 obchodů).
- **B1 „zdroj“** = kanál zpráv hlavní zprávy návrhu (např. „Cointelegraph“, „Google News: bitcoin“); obchody od verze 4
  si ho ukládají (`news_source`), starší obchody zdroj nemají.
- **B2** blokuje jen návrhy pro můj účet; „víkend“ je samostatné pásmo; hlášení na Telegram při zablokování i odblokování.
- **B5** doplňuje stávající otázku „Proč ne?“ u ❌ Neberu (zůstává) o jistotu 1–5 a volitelné „Proč?“ u obou rozhodnutí;
  odpověď „Proč?“ je volný text v Telegramu, `/preskocit` otázku přeskočí.
- **B6** větev `data` obsahuje `data/` i `docs/` (GitHub Pages se přepne na větev `data`, složka `/docs`).
  Přesun dělá workflow „Kedrivo – údržba dat“: krok 1 vytvoří větev a ověří stav účtů (main zůstává jako záloha),
  krok 2 po přepnutí Pages smaže data z main; každou neděli záloha (artefakt 90 dní) a jeden čistý commit.
- **B7** kontrola tajemství: v souborech ani v historii commitů nejsou tokeny, klíče ani hesla; e-mail majitele je
  jen v metadatech commitů sloučených přes GitHub (viz PLAN.md, sekce Soukromí).

## Výsledek zpětného testu pravidel (30. 11. 2026, ověřovací 4 měsíce)
| Pravidlo | Obchodů | Průměr R | Max. propad | Smí se zapnout |
|---|---|---|---|---|
| Současné nastavení | 503 | −0,06 | 43,3 % | – |
| A1 posuvný stop | 521 | −0,02 | 36,7 % | ano |
| A2 denní trend | 409 | −0,05 | 46,0 % | ano |
| A3 BTC vůdce | 510 | 0,00 | 31,3 % | ano |
| A4 potvrzení ceny | 379 | −0,07 | 40,4 % | ne |

Podle zadání zůstávají všechna pravidla vypnutá; rozhodnutí o zapnutí je na majiteli (žádné z nich ale
nedostane systém do zisku – nejlepší A3 je na nule).

## Doplněk 30. 11. 2026: zpětný test na denním grafu
Podnět: manuál „Kompletní krypto investorský a kvantitativní AI manuál“ (obchodování na hodinovém grafu po
nákladech dlouhodobě vydělává málokdy, denní graf je levnější). Zpětný test proto navíc přehraje **stejná pravidla
a stejný kód na denních svíčkách** (`scripts/backtest.py`: `to_daily`, `simulate(..., bar=DAY)`, `run_daily`):
- denní svíčky UTC 00:00–24:00 z hodinových OKX; den s méně než 20 hodinami se vynechá,
- průměr 50 dní, RSI a ATR z denních svíček, stop-loss 1,5× denní ATR, vstup na otevření dalšího dne,
- časový stop 10 dní (místo 24 h); poplatky, skluz, funding a limity rizika stejné,
- body za volatilitu a riziko trhu jsou nastavené na hodinové ATR → denní ATR % se pro ně dělí √24;
  „změna za hodinu“ (tvrdé červené riziko) se v denní variantě nepoužívá.
Verdikt zpětného testu teď rozhoduje podle průměrného R **i** výsledku v dolarech (limit celkového rizika zmenšuje
obchody otevřené vedle jiných, takže kladné průměrné R může být ztráta v dolarech).
Živý běh se nemění – jen porovnání na stránce Zpětný test.

## Doplněk 7. 12. 2026: Papír – denní graf naživo
Nová kniha `papir_denni` (`data/papir_denni.json`, deník `data/denik_papir_denni.csv`) a modul `kedrivo/daily.py`:
- jednou za UTC den (první běh po 00:00 UTC, stav v `data/denni_stav.json`) stáhne 205 uzavřených denních svíček
  OKX (`1Dutc`) pro všech 10 mincí a spočítá ukazatele stejně jako zpětný test (`indicators_daily`);
- návrhy dává `daily.chart_signals` – **stejná funkce volá i zpětný test** (`scripts/backtest.default_signals`),
  ověřeno, že výsledky zpětného testu se refaktorem nezměnily;
- vstup hned za aktuální cenu (= otevření dne), úrovně posunuté o rozdíl jako ve zpětném testu; časový stop 10 dní;
  stop-loss a cíle hlídá běžná kontrola obchodů každých 10 minut (naživo přesněji než denní svíčka ve zpětném testu);
- vlastní limity a kalibrace dávkování (z vlastních obchodů); tobě se nic nenavrhuje, Telegram jen hlásí 🆕 otevření.

## Doplněk 24. 12. 2026: v6.1 – korelace na denním účtu
Naživo našel denní účet většinu dní 4–10 platných návrhů, ale otevřel jen 6 obchodů za 2,5 týdne. Příčina: všechny
návrhy šly stejným směrem a pravidlo korelace (každý další obchod stejným směrem × 0,5) je po 3 otevřených zmenšilo pod
25 % normální velikosti. Zpětný test denního grafu (12 měsíců OKX do 18. 12. 2026, vývoj 8 / ověření 4 měsíce):

| Varianta | Vývoj | Ověření | Ověření: propad | Rok |
|---|---|---|---|---|
| teď: korelace 0,5 | 87 obch., −276 $ | 47 obch., +101 $ | 8,2 % | −165 $ |
| korelace 0,7 | 88 obch., −115 $ | 58 obch., +465 $ | 7,2 % | +323 $ |
| korelace 1,0 (vypnuto) | 51 obch., +21 $ | 35 obch., +623 $ | 11,0 % | +614 $ |
| celkové riziko 6 % (korelace 0,5) | – | 48 obch., +119 $ | 8,2 % | −179 $ |

Zvoleno **0,7**: zlepšuje vývoj i ověření, propad se nezhoršuje a pravidlo korelace dál chrání před tím, aby všechny
obchody stály na jedné sázce. 1,0 vychází v dolarech výš, ale s větším propadem a pravidlo by úplně zrušilo. Vyšší
celkové riziko nepomohlo – brzdou byla korelace, ne limit 4 %. Hodinové účty se nemění (`CORRELATED_SIZE_FACTOR` 0,5).
Pozor: varianty se vybíraly i podle ověřovacích dat, výsledky jsou proto optimistické; rozhoduje živý účet.

## Doplněk 27. 12. 2026: v6.2
- **Papír – jen graf zastaven.** Hodinové návrhy jen z grafu prodělávaly naživo (za měsíc ze +17 % na −12 %) i ve
  zpětném testu na ověření. Účet už neotevírá nové obchody (`PAPIR_GRAF_ACTIVE = False`), historie i výsledky zůstávají.
- **Odmítnuté** nemají limity, a proto spadly pod nulu (−143 $). Stránka a Telegram je ukazují jako součet „kolik by
  stály odmítnuté návrhy“ bez kapitálu a propadu. Data se nemění.
- **Denní graf, max. otevřených obchodů** (zpětný test s korelací 0,7, data do 26. 12. 2026):

| Max. obchodů | Vývoj | Ověření | Propad (rok) |
|---|---|---|---|
| 4 (beze změny) | −151 $ | +282 $ | 16,7 % |
| 5 | −83 $ | +276 $ | 17,6 % |
| 6 | −153 $ | +308 $ | 17,6 % |

  Jasně lepší varianta není (6 má stejný vývoj, o trochu lepší ověření, horší propad) → zůstává 4.
