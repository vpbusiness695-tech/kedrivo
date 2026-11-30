# Kedrivo: změny verze 3

Tento soubor popisuje změny oproti verzi 2. Platí spolu s `kedrivo.md`, `kedrivo-github.md` a `kedrivo-v2.md`. Kde se liší, má přednost tento soubor. Po implementaci podle něj uprav i README a ostatní `.md` soubory.

Hodnoty, které se dají měnit, patří do `kedrivo/config.py` (s komentářem „lze změnit“).

---

## 1. Víc mincí

### 1.1 Seznam mincí
Rozšiř `COINS` z 5 na 10 mincí:

| Zkratka | CoinGecko id | OKX swap |
|---|---|---|
| BTC | bitcoin | BTC-USDT-SWAP |
| ETH | ethereum | ETH-USDT-SWAP |
| SOL | solana | SOL-USDT-SWAP |
| XRP | ripple | XRP-USDT-SWAP |
| BNB | binancecoin | BNB-USDT-SWAP |
| DOGE | dogecoin | DOGE-USDT-SWAP |
| ADA | cardano | ADA-USDT-SWAP |
| AVAX | avalanche-2 | AVAX-USDT-SWAP |
| LINK | chainlink | LINK-USDT-SWAP |
| LTC | litecoin | LTC-USDT-SWAP |

- Doplň `COIN_NAMES` a klíčová slova pro přiřazení zpráv k minci (`news.py` / `sentiment.py`) u každé nové mince. Pozor na dvojznačná slova (např. „link“). Mince bez jednoznačného klíčového slova přiřazuj jen podle celého názvu a tickeru s `$`.
- Přidej Google News RSS dotaz pro každou novou minci (stejně jako `Google News: bitcoin`).
- Všechny moduly musí brát mince jen z `COINS`, nic nesmí být napevno pro 5 mincí: dashboard, grafy, OKX funding/likvidace, alarmy, bot (`/graf`, `/alarm`).

### 1.2 Papírové obchody na všech mincích
- `PAPER_COINS = list(COINS)`: papírový účet obchoduje všechny mince, ne jen BTC a ETH.
- `MAX_OPEN_TRADES` zvyš na 4. Celkové limity rizika z bodu 2 platí dál.

### 1.3 Limity CoinGecko
- Aktuální ceny všech 10 mincí stahuj **jedním** hromadným dotazem (`/simple/price`).
- Historické řady stahuj dál jen jednou za hodinu, rozložené do běhů (např. 3–4 mince za běh), aby jeden běh nenarazil na limit. Při chybě 429 počkej a zkus to znovu jednou, pak použij uložená data a do `zdravi.json` zapiš varování (ne selhání).

---

## 2. Korelace a celkové riziko

Problém: BTC a ETH short otevřené současně jsou prakticky jedna sázka. Riziko je tak 2 %, ne 1 %, a pozice dohromady měly hodnotu ~3 800 $ na účtu 2 000 $.

Pravidla (platí pro papírový účet i pro návrhy na můj účet):
- **Skupina „krypto trh“**: všechny mince v `COINS` se berou jako korelované.
- Když už je otevřený obchod **stejným směrem**, další návrh tím směrem dostane **poloviční velikost** (`CORRELATED_SIZE_FACTOR = 0.5`). Třetí a další stejným směrem: znovu poloviční z poloviční.
- **Celkové otevřené riziko** (součet vzdáleností ke stop-lossu × velikost) max **2 % kapitálu** (`MAX_TOTAL_RISK = 0.02`). Návrh, který by limit překročil, se zmenší. Když by byl menší než 25 % normální velikosti, nenavrhne se vůbec.
- **Celková hodnota pozic** max **1,5 × kapitál** (`MAX_NOTIONAL_MULT = 1.5`).
- Když posunu SL na vstup (break-even), riziko té pozice se počítá jako 0.
- V návrhu (Telegram i web) uveď řádek: „Už máš otevřeno: BTC short. Velikost snížena na 50 % kvůli korelaci.“ a celkové riziko po vstupu, např. „Celkové riziko po vstupu: 1,5 % (limit 2 %)“.

---

## 3. Přísnější zprávy v hodnocení návrhu

Problém: sentiment −0,01 až −0,06 je prakticky nula, a přesto návrhy dostávaly skóre 70–75. U SOL stačily 2 články na „sílu sentimentu 27“. ETH short stál na zprávě o exploitu jednoho routeru, ne Etherea jako celku.

Změny v `signals.py`:
- **Minimální počet zpráv**: složka „síla sentimentu“ se počítá jen při alespoň `MIN_NEWS_COUNT = 5` zpráv o minci za 24 h. Při méně zprávách se **složka škáluje** (`n / 5`), pokud nejde o jednu silnou zprávu (|skóre| ≥ `STRONG_NEWS`) ze známého zdroje.
- **Mrtvá zóna**: pokud |sentiment mince| < `SENTIMENT_DEADZONE = 0.10` a není žádná silná zpráva, je složka „síla sentimentu“ 0 a složka „shoda zpráv a trendu“ max polovina. Návrh pak stojí jen na grafu a musí to být vidět (viz níže).
- **Relevance zprávy**: zpráva o hacku/exploitu konkrétního protokolu, routeru, mostu (bridge), peněženky nebo burzy se počítá jen s váhou 0,3 pro sentiment samotné mince. Plnou váhu má, jen když titulek jmenuje přímo síť/minci jako cíl (např. „Ethereum network halted“). Slovník: `exploit, hack, drain, router, proxy, bridge, wallet, protocol` → váha 0,3.
- **Typ návrhu**: každý návrh má štítek
  - `📰 + 📈 zprávy i graf` (sentiment mimo mrtvou zónu a souhlasí s trendem),
  - `📈 jen graf` (sentiment v mrtvé zóně).
  Návrh „jen graf“ potřebuje skóre alespoň `MIN_QUALITY_CHART_ONLY = 70`.
- V návrhu vypisuj **rozpad skóre** po složkách (už existuje v `components`) i na webu.

---

## 4. Spolehlivost běhů

Problém: mezi běhy byly mezery 43 a 52 minut (14:00→14:43, 15:19→16:11). Plánovač GitHub Actions je nespolehlivý.

- Hlavní spouštění má dělat **cron-job.org** přes `workflow_dispatch` (API GitHubu) každých 10 minut. Plán `schedule` v workflow zůstane jako záloha. Ochrana proti dvojímu běhu (`MIN_RUN_GAP_MIN`) už existuje.
- Do README dopiš přesný návod pro cron-job.org: URL `https://api.github.com/repos/vpbusiness695-tech/kedrivo/actions/workflows/hourly.yml/dispatches`, metoda POST, hlavičky `Authorization: Bearer <fine-grained token jen s právem Actions: write pro repo kedrivo>`, `Accept: application/vnd.github+json`, tělo `{"ref":"main"}`, interval 10 min. Návod piš krok za krokem pro iPhone.
- `MISSED_RUN_MIN` sniž ze 45 na **25**.
- V `zdravi.json` počítej za posledních 24 h: počet běhů, počet běhů včas (mezera ≤ 15 min), nejdelší mezeru. Ukaž to na webu (sekce Výsledky → Zdraví) a v ranním přehledu.
- **Stop-loss a cíle při mezeře**: při každém běhu vyhodnoť otevřené obchody podle **nejvyššího a nejnižšího** 5min nebo 1min bodu od poslední kontroly (`checked`), ne jen podle aktuální ceny. Když v jednom intervalu nastal SL i cíl, počítej konzervativně SL. Pokud to už `trades.advance` dělá, jen to ověř testem.

---

## 5. Nová stránka: Výsledky (`vysledky.html`)

Jen čísla, žádné zprávy ani návrhy. Odkaz v hlavním menu a z myšlenkové mapy na `index.html`. Přepínač nahoře: **Papírový účet | Můj účet | Porovnání**.

### 5.1 Hlavní karta
- Kapitál teď, změna od startu ($ a %), z toho realizováno / nerealizováno.
- Dnes, tento týden, celkem.
- **Počítadlo spolehlivosti**: „Uzavřeno 0 / 30 obchodů. Do 30 obchodů jsou výsledky jen orientační.“ Pod 30 obchody ukazuj u úspěšnosti a průměrného R šedé upozornění „málo dat“.

### 5.2 Graf kapitálu
- Křivka kapitálu (`equity`) papírového a mého účtu v jednom grafu (lightweight-charts), plus čára startovního kapitálu.
- Pod tím graf **poklesu od maxima** (drawdown).

### 5.3 Statistiky (jen z uzavřených obchodů)
Počet obchodů, úspěšnost (%), průměrný zisk, průměrná ztráta, průměrné R, součet R, profit factor, max. drawdown ($ a %), nejdelší série výher a ztrát, průměrná doba držení, kolikrát byl zasažen cíl 1 / cíl 2 / stop-loss / break-even.

### 5.4 Rozpad výsledků (tabulky)
- podle mince,
- podle směru (long / short),
- podle skóre návrhu (60–69, 70–79, 80+),
- podle typu návrhu (zprávy i graf / jen graf),
- podle hodiny vstupu (Europe/Prague, po 4 h).

Tohle je hlavní účel stránky: po 30+ obchodech uvidím, co funguje a co vypnout.

### 5.5 Odmítnuté návrhy
- U každého návrhu, který jsem odmítl (❌ Neberu) nebo nechal vypršet, Kedrivo **dál hlídá, jak by dopadl** (stejný SL, cíle, velikost), a výsledek uloží do `data/odmitnute.json` a `denik_odmitnute.csv` (soubor už existuje, je prázdný).
- Na stránce: „Kdybych vzal všechno, co jsem odmítl: +X $ / −X $ (N obchodů)“. Tak uvidím, jestli moje výběry pomáhají, nebo škodí.

### 5.6 Tabulka uzavřených obchodů
Všechny uzavřené obchody, nejnovější nahoře: datum, mince, směr, vstup, výstup, důvod výstupu, $, R, skóre. Kliknutím rozbalit důvod vstupu. Tlačítko „Stáhnout CSV“ (odkaz na deník v repu).

### 5.7 Zdraví programu
Řádek z bodu 4: běhy za 24 h, kolik včas, nejdelší mezera, poslední chyba.

---

## 6. Nová stránka: Návrhy (`navrhy.html`)

Jeden přehled, kde se průběžně objevují nové návrhy a já je beru nebo odmítám. Odkaz v hlavním menu a z myšlenkové mapy.

### 6.1 Generování
- **Každý běh** (10 min) Kedrivo projde **všech 10 mincí v obou směrech** a ohodnotí je.
- Do sekce **„Aktivní návrhy“** jdou všechny kandidáty se skóre ≥ `MIN_QUALITY` (u „jen graf“ ≥ 70), které prošly pravidly rizika. Seřazené podle skóre.
- Pod tím sekce **„Sledované“**: kandidáti se skóre 50 až `MIN_QUALITY` s popisem, co chybí („chybí shoda s trendem“, „RSI 72 – překoupeno“). Bez tlačítek.
- Návrh se aktualizuje, dokud platí: když se cena vzdálí od vstupu o víc než 0,5 × ATR, přepočítá se vstup, SL, cíle i velikost a ukáže se „aktualizováno v 16:50“. Když přestane splňovat podmínky (např. invalidace), přesune se do „Neplatné“ s důvodem.
- Na Telegram jako 🚨 se dál posílá jen **nejlepší nový** návrh (jako dnes), ne všechny. Ostatní jsou jen na webu. `/navrh` v botu vrátí nejlepší 3.

### 6.2 Karta návrhu (všechno sepsané)
- Mince, směr, skóre, štítek typu (zprávy i graf / jen graf), čas vzniku, „platí ještě 1 h 23 min“.
- Vstup, stop-loss (a proč: 1,5 × ATR), cíl 1, cíl 2, velikost (ks a $), riziko v $, zisk při cíli 1 a 2, poměr zisk : riziko.
- Úprava velikosti a proč (korelace, 🟡 riziko trhu, limit celkového rizika).
- Celkové riziko po vstupu (bod 2).
- **Rozpad skóre** po složkách (proužky).
- **Důvody**: zprávy s odkazy a skóre, sentiment mince (počet zpráv), trend vs. 50h průměr, RSI, ATR, riziko trhu, Fear & Greed, funding.
- **Kdy návrh neplatí** (invalidace).
- Malý graf (posledních 48 h) s vyznačeným vstupem, SL a cíli.

### 6.3 Tlačítka Beru / Neberu na webu
GitHub Pages je statický web, takže tlačítko nemůže zapisovat přímo do repa. Řešení přes Telegram:
- **✅ Beru** = odkaz `https://t.me/<jmeno_bota>?start=beru_<id>`, **❌ Neberu** = `https://t.me/<jmeno_bota>?start=neberu_<id>`. Jméno bota se načte přes `getMe` a uloží do `data/bot.json`.
- Bot zpracuje `/start beru_<id>` a `/start neberu_<id>` **stejně jako inline tlačítka** (stejná funkce, stejné kontroly: platnost, limity, „pozdní vstup“).
- Bot odpoví potvrzením. Web po dalším běhu ukáže stav „✅ Vzato v 16:52“ / „❌ Odmítnuto“.
- U „Neberu“ se bot volitelně zeptá na důvod (tlačítka: „nevěřím zprávě“, „špatný čas“, „už mám dost pozic“, „jiný“). Důvod se uloží k odmítnutému návrhu a ukáže v bodě 5.5.
- Na stránce vysvětlivka: „Potvrzení se na webu ukáže do 10 minut.“

### 6.4 Historie návrhů
Dole tabulka posledních 50 návrhů: čas, mince, směr, skóre, stav (vzato / odmítnuto / vypršelo / neplatné) a **jak dopadl** (z bodu 5.5 a papírového účtu).

---

## 7. Drobnosti
- Myšlenková mapa na `index.html`: přidej větve „Výsledky“ a „Návrhy“ a ukaž v nich jedno číslo (kapitál / počet aktivních návrhů).
- Stránky musí fungovat na tabletu i iPhonu (úzká obrazovka, velká tlačítka).
- Zdroj stránek je `kedrivo/web/`, do `docs/` se kopírují při běhu, stejně jako dnes.

---

## 8. Testy
Přidej testy (pytest, adresář `tests/`) aspoň pro:
- korelaci a celkový limit rizika (2 otevřené shorty → třetí poloviční nebo žádný),
- mrtvou zónu sentimentu a minimální počet zpráv,
- váhu 0,3 u zpráv o exploitu protokolu,
- vyhodnocení SL a cíle podle high/low mezi běhy (včetně případu, kdy byly zasaženy oba),
- `/start beru_<id>` a `/start neberu_<id>`,
- statistiky ve Výsledcích (úspěšnost, profit factor, drawdown) na malém vzorovém deníku.

Spusť testy i v GitHub Actions jako samostatný krok před během Kedriva (při chybě testů Kedrivo neběží a hlídač pošle upozornění).

---

## 9. Poznámky k implementaci (co se oproti zadání upřesnilo)
- **Platnost návrhu**: návrh se každý běh znovu ověří. Dokud podmínky trvají, platnost se prodlužuje o 2 h; když přestanou platit, návrh přejde do „neplatné“ s důvodem. Zneplatnění skóre má rezervu 5 bodů (`INVALID_HYSTERESIS`), aby návrhy neblikaly.
- **Odmítnuté návrhy**: dopočítávají se tři druhy – ❌ Neberu, vypršelé a ty, které přestaly platit dřív, než jsem rozhodl. Na stránce Výsledky jsou rozdělené podle zdroje i podle důvodu odmítnutí.
- **Návrh „jen graf“**: bez zpráv je skóre nejvýš 65 (shoda max 15, sentiment 0), takže práh 70 v praxi znamená, že Kedrivo bez zpráv návrhy nedává. To je záměr: Kedrivo je postavené na zprávách. Kdyby to bylo moc přísné, sniž `MIN_QUALITY_CHART_ONLY` v `config.py`.
- **Odmítnutý návrh** se stejnou mincí a směrem 2 h znovu nenabízí.
- **Riziko trhu** (volatilita, prudký pohyb) se dál počítá z BTC a ETH (`MAJOR_COINS`), aby volatilní altcoiny zbytečně nezvedaly riziko celého trhu.
- **Svíčky pro SL/cíle**: OKX spot `SYM-USDT`, 1min (do 4,5 h zpět) nebo 5min. Když OKX nejde, použijí se body z CoinGecko a zapíše se varování.
