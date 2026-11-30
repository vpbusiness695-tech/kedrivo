# Kedrivo: verze 5 – zpětný test (backtest)

Platí spolu s předchozími soubory (`kedrivo.md` … `kedrivo-v4.md`). Implementuj až po verzi 4, protože backtest musí počítat s jejími poplatky, časovým stopem a dávkováním.

**Cíl:** nečekat týdny na živé výsledky. Přehrát pravidla programu na historických cenách a zjistit, jestli vůbec vydělávají.

**Omezení:** historické zprávy a jejich sentiment se spolehlivě zpětně získat nedají. Backtest proto testuje jen **návrhy „jen z grafu“** (trend, RSI, ATR, stop-loss, cíle). Výsledky zpráv dál ukazuje jen živý papírový účet.

---

## 1. Data

- Nový skript `scripts/backtest.py`, spouští se ručně (`python -m scripts.backtest`) a jednou týdně přes GitHub Actions (neděle v noci).
- Hodinové svíčky za posledních **12 měsíců** pro všechny mince z `COINS` z OKX `/api/v5/market/history-candles` (stránkovat po 100), plus historie fundingu `/api/v5/public/funding-rate-history`.
- Ukládat do `data/backtest/svicky_<MINCE>.csv` a při dalším běhu jen doplnit nové svíčky.
- Ověřit díry v datech. Chybějící hodiny vypsat do reportu, nedoplňovat je vymyšlenými hodnotami.

## 2. Stejná logika jako naživo

- Výpočet indikátorů, skóre, úrovní, velikosti a výstupů **nesmí být zkopírovaný**. Backtest volá stejné funkce jako živý program (`indicators.py`, `signals.py`, `sizing.py`, logika výstupů z `trades.py`). Pokud to dnes nejde, protože funkce sahají na soubory nebo síť, nejdřív je rozděl na čistý výpočet a načítání dat.
- Simulace jde hodinu po hodině a vidí **jen data do dané hodiny** (žádný pohled do budoucnosti).
- Vstup na otevírací ceně **následující** svíčky po signálu.
- Když jedna svíčka zasáhne stop-loss i cíl, počítej, že první byl **stop-loss** (opatrný předpoklad).
- Platí všechna pravidla rizika: limity ztrát, pauza po sérii ztrát, korelace, celkové riziko, poplatky, skluz, funding, časový stop.

## 3. Ochrana proti přeladění

- Rozděl data na **8 měsíců vývoj** a **4 měsíce ověření**.
- Report ukazuje obě části zvlášť. Rozhoduje se podle části **ověření**.
- Skript nesmí sám hledat „nejlepší“ parametry. Volitelně umí spustit jen předem zadanou mřížku (např. `SL_ATR_MULT` 1,0 / 1,5 / 2,0) a ukázat výsledky všech variant vedle sebe, nejen vítěze.

## 4. Výstup

- `data/backtest/vysledky.json` + `data/backtest/obchody.csv` (stejné sloupce jako `denik_papir.csv`).
- Nová stránka dashboardu **„Zpětný test“**:
  - křivka účtu (vývoj / ověření odlišenou barvou) a propad,
  - stejné statistiky jako stránka výsledků: úspěšnost, průměrné R, profit factor, max. propad, série, rozdělení podle mince, směru, pásma skóre a hodiny,
  - srovnání s držením BTC za stejné období,
  - celkové náklady (poplatky, skluz, funding),
  - jasná věta nahoře: „Pravidla na ověřovacích datech **vydělávají / nevydělávají** (X obchodů, průměr Y R).“ Pod 30 obchodů: „málo obchodů, nelze rozhodnout“.
- Telegram po týdenním běhu: krátké shrnutí + odkaz na stránku.

## 5. Vztah k živé kalibraci

- Výsledky backtestu **se nemíchají** do kalibrace dávkování podle šance (verze 4). Ta se dál počítá jen z živých papírových obchodů.
- Na stránce „Dávkování podle šance“ ukaž u každého pásma vedle živé úspěšnosti i úspěšnost z backtestu pro porovnání.

## 6. Testy

- Na krátké vymyšlené řadě cen ověřit: vstup na další svíčce, stop-loss má přednost, časový stop, poplatky.
- Test „žádný pohled do budoucnosti“: změna dat po hodině T nesmí změnit signály do hodiny T.

---

## Rozhodnutí při implementaci (30. 11. 2026)
- **Skóre návrhu „jen z grafu“:** dřív mělo strop 35 bodů (sentiment 0, shoda zpráv a trendu 0) a práh 70, takže
  takový návrh nemohl nikdy vzniknout a backtest by našel 0 obchodů. Nově má vlastní skóre 0–100 z grafových složek:
  trend (vzdálenost od 50h průměru v ATR, plných 40 bodů od 2 ATR), RSI 20, volatilita 15, riziko trhu 15,
  zisk : riziko 10. Práh 70 beze změny. Platí naživo i v backtestu – `CONFIG_VERSION` v5.0.
- **Riziko trhu v backtestu:** stejná funkce `risk.market_risk`; zprávy, makro a likvidace historicky nejsou,
  takže se počítá z volatility, náhlých pohybů a historického Fear & Greed (alternative.me).
- **Společný kód:** ukazatele `indicators.compute`, výběr papírových obchodů `signals.paper_entries` – stejné
  funkce volá živý běh i backtest. Zdroj svíček je OKX spot `SYM-USDT` (stejný jako u hlídání SL a cílů naživo).
- **Rozdělení:** posledních 4 × 30,5 dne = ověření, předchozí část = vývoj. Kapitál ověřovací části začíná
  stavem účtu na hranici.
- **Spouštění:** `python -m scripts.backtest` (ručně), workflow „Kedrivo – zpětný test“ každou neděli v 1:17 UTC
  a ručně s volitelnou mřížkou (`SL_ATR_MULT=1.0,1.5,2.0`).
- **Výsledek prvního běhu a samostatný papírový účet:** na ověřovacích datech grafové návrhy nevydělávají
  (503 obchodů, úspěšnost 43 %, průměr −0,06 R, profit factor 0,85; vývoj −0,18 R). Proto se mně nenavrhují
  (`CHART_ONLY_FOR_ME = False`) a obchoduje je jen nový papírový účet **„Papír – jen graf“** (`data/papir_graf.json`,
  deník `denik_papir_graf.csv`) – živý protějšek zpětného testu. Hlavní papírový účet dál obchoduje jen návrhy se
  zprávami. Kalibrace dávkování grafových pásem se počítá z účtu „Papír – jen graf“.
- **Funding:** OKX dává historii fundingu jen ~3 měsíce zpět; starší obchody v backtestu funding nemají
  (napsáno ve výsledcích), uložená data se týdně doplňují.
