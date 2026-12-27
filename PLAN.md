# Kedrivo – plán

Jeden přehled: kde Kedrivo je, jaká jsou pravidla obchodování a co se bude dělat dál.
Podrobná zadání jednotlivých verzí jsou v `kedrivo.md`, `kedrivo-github.md`, `kedrivo-v2.md` … `kedrivo-v6.md`.

---

## 1. Obchodní systém (pravidla, která platí pro mě, ne jen pro program)

Cíl: obchodovat podle pevných pravidel a výsledky hodnotit čísly, ne pocitem.

### 1.1 Kdy obchoduji
- Jen návrhy Kedriva (skóre ≥ 60, shoda zpráv a grafu). Žádné vlastní vstupy „od oka“.
- Vstup jen během platnosti návrhu. Po platnosti nebo u neplatného návrhu nevstupuji.
- Ne v okně ±30 min kolem makro událostí (Fed, CPI, zaměstnanost) a ne při 🔴 riziku trhu.

### 1.2 Kolik riskuji
- 2 % kapitálu na obchod (při 🟡 riziku 1 %).
- Součet otevřeného rizika max 4 % kapitálu, hodnota pozic max 3 × kapitál. Další obchod stejným směrem = poloviční velikost.
- Denní limit ztráty 6 %, týdenní 12 %. Po 3 ztrátách v řadě 24 h pauza.
- **Dávkování podle šance (v4):** velikost × faktor kvality podle pásma skóre. Dokud pásmo nemá 50 uzavřených
  papírových obchodů (fáze A), se velikost jen zmenšuje (skóre 60–69 = 50 %). Zvětšit (až 150 %) se smí až po
  ověření (fáze B, čtvrtinový Kelly z dolní hranice úspěšnosti). Tvrdý strop 3 % kapitálu na obchod.
  V propadu > 5 % nebo v pauze po ztrátách max 100 %. Přehled: `/kalibrace`, Výsledky → Dávkování.
- **Náklady (v4):** výsledky jsou čisté – poplatek 0,05 % a skluz 0,02 % za stranu, funding každých 8 h.
  Velikost se počítá tak, aby stop-loss včetně nákladů stál přesně plánované riziko.

### 1.3 Jak obchod vedu
- Stop-loss zadám na burze hned při vstupu. Nikdy ho neposouvám dál od ceny.
- Cíl 1 (1,5R): zavřu polovinu a SL posunu na vstup, pak potvrdím tlačítkem ✅ Posunuto.
- Cíl 2 (2R): zavřu zbytek. Ruční výstup jen s důvodem a zapíšu ho (`/zavri`).
- **Časový stop (v4):** když obchod do 24 h nedosáhne cíle 1, zavřu ho za aktuální cenu.
- **Pozdní vstup (v4):** ✅ Beru se počítá s aktuální cenou. Ujela-li cena k cíli o víc než 0,3R, obchod se
  neotevře; jinak se velikost přepočítá tak, aby riziko v $ zůstalo stejné (SL a cíle z návrhu).
- **Jedna zpráva = jeden obchod (v4):** stejná zpráva (i přebraná jinými weby) nesmí 24 h otevřít další obchod
  na stejné minci a ve stejném směru – návrh jde do Sledovaných.

### 1.4 Deník a hodnocení
- Každé rozhodnutí přes tlačítka (✅ Beru / ❌ Neberu + důvod), aby se dalo vyhodnotit.
- **Týdně (neděle, týdenní report):** projít stránku Výsledky – papír vs. můj účet vs. odmítnuté. 10 minut, bez změn pravidel.
- **Papír – jen graf (v5):** návrhy „jen z grafu“ (bez zpráv) se mi nenavrhují – zpětný test na ověření −0,06 R.
  Obchoduje je jen samostatný papírový účet; když se naživo i ve zpětném testu ukáže kladné průměrné R,
  můžu je zapnout pro sebe (`CHART_ONLY_FOR_ME`, nová CONFIG_VERSION).
- **Zpětný test (v5):** v neděli v noci se pravidla přehrají na posledních 12 měsících (jen návrhy „jen z grafu“).
  Rozhoduje část **ověření** (poslední 4 měsíce). Pravidlo se mění jen když ho ověření podpoří – a i pak podle 1.5.
- **Po 30 uzavřených papírových obchodech (první velké hodnocení):**
  - úspěšnost, průměrné R, profit factor, max. pokles,
  - rozpad podle mince, směru, skóre, typu návrhu a hodiny → co vypnout (např. mince se ztrátou, skóre 60–69),
  - odmítnuté návrhy: pomáhají moje výběry, nebo škodí?
- Pravidla měním **jen po hodnocení a vždy jen jedno najednou**, se zápisem do sekce 4 (Změny pravidel). Jinak nevím, co pomohlo.

### 1.4b Pravidla A1–A4 (v6) – zapínat jen podle zpětného testu
- A1 posuvný stop, A2 vyšší trend, A3 BTC jako vůdce, A4 potvrzení reakce ceny: **vypnutá**, počítají se ve stínu.
- Zapnout smím jen pravidlo, které na **ověřovacích datech** zpětného testu zlepší průměrné R a nezhorší max. propad
  o víc než 20 % (stránka Zpětný test to ukazuje). Vždy jedno pravidlo, nová CONFIG_VERSION, zápis do sekce 4.
- **Ztrátové hodiny (B2):** pásmo hodin s aspoň 20 papírovými obchody a průměrem pod −0,2 R se mi nenavrhuje.
- **Deník (B5):** po každém Beru/Neberu odpovím na jistotu 1–5 (nepovinné); po obchodu, jestli jsem dodržel plán.

### 1.5 Pravidlo pro změny nastavení (v4)
- Parametry obchodování se mění nejdřív po **30 uzavřených obchodech** od poslední změny.
- Vždy **jen jeden** parametr najednou.
- Každá změna = nová `CONFIG_VERSION` v `kedrivo/config.py` + řádek v `CONFIG_CHANGES` (datum, co, proč).
- Každý obchod si ukládá `config_version`; Výsledky a `/stav` ukazují statistiky rozdělené podle verze.
- Když se parametr obchodování změní bez nové `CONFIG_VERSION`, Kedrivo pošle upozornění.
- Skutečné peníze naplno až když papír po 30+ obchodech má kladné průměrné R a profit factor nad 1,2. Do té doby malé pozice.

---

## 2. Pořádek v projektu

### 2.1 Kde co je
| Co | Kde |
|---|---|
| Plán a pravidla (tento soubor) | `PLAN.md` |
| Zadání verzí | `kedrivo.md` (v1), `kedrivo-github.md` (běh na GitHubu), `kedrivo-v2.md` … `kedrivo-v6.md` |
| Návod na zprovoznění | `README.md` |
| Nastavení (čísla, limity, mince) | `kedrivo/config.py` |
| Program | `kedrivo/*.py` |
| Šablony webu | `kedrivo/web/` (do `docs/` se kopírují při běhu – needitovat `docs/` ručně) |
| Data a deníky | větev `data`, složka `data/` (zapisuje program; od verze 6 mimo `main`) |
| Dashboard | větev `data`, složka `docs/` (GitHub Pages) |
| Testy | `tests/` |

### 2.2 Jak se dělají změny
1. Nápad nebo problém → zapsat do sekce 3 (Další kroky).
2. Když se změna dělá: krátké zadání (nový soubor `kedrivo-vN.md` nebo bod v existujícím) → Claude Code → **pull request**, ne přímo do `main`.
3. Před sloučením: testy prošly (GitHub Actions), na webu zkontrolovat Přehled, Návrhy a Výsledky.
4. Po sloučení: zapsat do sekce 5 (Historie verzí).

### 2.3 Úklid, až bude čas (nic nehoří)
- Sloučit `kedrivo.md`, `kedrivo-github.md`, `kedrivo-v2.md` a `kedrivo-v3.md` do jednoho aktuálního popisu `SPEC.md` a staré verze přesunout do `archiv/`.
- Rozdělit `reports.py` a `__main__.py` (jsou dlouhé) na menší části.
- Data, která rostou (zprávy, ceny), občas zkontrolovat velikostí – repozitář nesmí přerůst limity GitHubu.

---

## 3. Další kroky (pořadí podle důležitosti)
1. **Ověřit spouštění přes cron-job.org** (README → Spolehlivé spouštění). Cíl: na stránce Výsledky „včas“ ≥ 95 %.
2. **Sbírat data**: nechat papír běžet do 30 uzavřených obchodů, pravidla zatím neměnit.
3. První velké hodnocení (sekce 1.4) a rozhodnutí, co vypnout.
4. Zvážit vrstvu 2 sentimentu (jazykový model jen pro vybrané články) – až po hodnocení, jestli zprávy vůbec pomáhají.
5. Úklid projektu (sekce 2.3).
6. **Hodinový vs. denní graf** (zpětný test od 30. 11. 2026): na stejných 12 měsících prodělal hodinový graf
   87,6 % účtu (propad 89,6 %), denní skončil na +0,3 % (propad 17,6 %, ~128 obchodů/rok místo ~1 460, náklady 6 % hrubého
   zisku místo 21 % na ověření). Denní graf ale zatím nevydělává (ověření −0,4 %). Rozhodnutí, jestli na denní přejít,
   je na mně – živý běh se zatím nemění. Od 7. 12. 2026 běží naživo papírový účet „Papír – denní graf“
   (jen papír, mně se nic nenavrhuje); rozhodnout po 30 uzavřených obchodech (odhad 2–3 měsíce).

## 4. Změny pravidel (záznam)
| Datum | Změna | Proč | Na základě |
|---|---|---|---|
| 27. 12. 2026 | **v6.2** – „Papír – jen graf“ zastaven (žádné nové obchody, historie zůstává); Odmítnuté se zobrazují jako součet „kolik by stály“ místo kapitálu; limit otevřených obchodů na denním grafu zůstává 4 | jen graf naživo ze +17 % na −12 % za měsíc a ve zpětném testu ztráta; odmítnuté bez limitů spadly pod nulu | zpětný test denního grafu: max. 6 obchodů – vývoj −153 $ vs. −151 $, ověření +308 $ vs. +282 $, propad 17,6 % vs. 16,7 % → jasně lepší to není |
| 26. 12. 2026 | LINK a SOL ručně pozastaveny do 2. 1. 2027 22:00 (žádné nové návrhy ani papírové obchody, otevřené běží dál; `COIN_PAUSE` v config.py, sám vyprší) | moje rozhodnutí | – |
| 24. 12. 2026 | **v6.1** – jen „Papír – denní graf“: další obchod stejným směrem 70 % velikosti (dřív 50 %); hodinové návrhy v Telegramu s upozorněním „jen informace“ | denní účet kvůli korelaci skoro neotevíral obchody (9 platných návrhů denně, 0 otevřených); hodinové návrhy po nákladech nevydělávají | zpětný test denního grafu: vývoj −115 $ místo −276 $, ověření +465 $ místo +101 $, propad 7,2 % místo 8,2 % |
| 30. 11. 2026 | Korelace (½ velikost), celkové riziko max 2 %, přísnější zprávy, 10 mincí | BTC a ETH short současně = dvojnásobné riziko; návrhy stály na slabých zprávách | rozbor prvních 3 h provozu |
| 30. 11. 2026 | Riziko na obchod 2 % (z 1 %), denní limit 6 %, týdenní 12 %, celkové riziko 4 %, hodnota pozic 3 × kapitál | moje rozhodnutí: vyšší riziko na obchod | – |
| 30. 11. 2026 | **v6.0** – pravidla A1–A4 přidána vypnutá (stín + zpětný test), váhy zdrojů zpráv, ztrátové hodiny jen pro můj účet, riziko krachu, srovnání s BTC, deník rozhodnutí | lepší rozhodování na základě dat | `kedrivo-v6.md` |
| 30. 11. 2026 | **v5.0** – vlastní skóre pro návrh „jen z grafu“ (trend 40, RSI 20, volatilita 15, riziko trhu 15, zisk:riziko 10), práh 70 | dřív měl strop 35 bodů a nemohl nikdy vzniknout; potřebuje ho zpětný test | `kedrivo-v5.md` |
| 30. 11. 2026 | **v4.0** – faktor kvality (fáze A/B), strop 3 % na obchod, poplatky/skluz/funding, časový stop 24 h, pozdní vstup max 0,3R, jedna zpráva = jeden obchod | velikost má odpovídat ověřené šanci; papírové výsledky bez nákladů byly příliš optimistické | `kedrivo-v4.md` |

## 5. Historie verzí
- **v1** – zprávy, sentiment, riziko, papírové obchody BTC/ETH, dashboard.
- **v2** – běh každých 10 min, interaktivní Telegram bot, e-maily, hlídač, makro, alarmy, Fear & Greed, likvidace.
- **v3** (30. 11. 2026) – 10 mincí, korelace a celkové riziko, přísnější zprávy, SL/cíle podle svíček OKX, stránky Návrhy a Výsledky, tlačítka Beru/Neberu z webu, testy.
- **v6** (30. 11. 2026) – pravidla A1–A4 ve stínu a ve zpětném testu, váhy zdrojů, ztrátové hodiny, riziko krachu (Monte Carlo), srovnání s držením BTC, deník rozhodnutí (`/denik`), data ve větvi `data` s týdenní zálohou, sekce Soukromí.
- **v5** (30. 11. 2026) – zpětný test na 12 měsících hodinových svíček z OKX (8 měsíců vývoj + 4 ověření), stránka Zpětný test, týdenní běh s Telegram shrnutím, vlastní skóre grafových návrhů.
- **v4** (30. 11. 2026) – dávkování podle šance (`/kalibrace`, Výsledky → Dávkování), strop 3 %, čisté výsledky po nákladech, časový stop, kontrola pozdního vstupu, jedna zpráva = jeden obchod, CONFIG_VERSION.

## 6. Soukromí (v6 / B7 – zatím nic neměněno)
**Co je teď veřejně vidět** (repozitář i dashboard jsou veřejné): všechny papírové i moje obchody a výsledky,
návrhy a jejich důvody, deník rozhodnutí (jistota, „proč“, dodržení plánu), celá strategie a nastavení
(`kedrivo/config.py`), zpětný test, zdroje zpráv. Tajné klíče (Telegram, Brevo, SMTP, CoinGecko) jsou
v GitHub Secrets a vidět nejsou.

**Kontrola tajemství (30. 11. 2026):** v souborech ani v historii commitů nejsou tokeny, API klíče ani hesla.
Jediný osobní údaj: **e-mail majitele účtu je v metadatech commitů** (autor sloučení pull requestů přes GitHub).
Nic se nemazalo. Pro budoucí commity lze na GitHubu zapnout Settings → Emails → „Keep my email addresses private“.

**Možnosti:**
1. **Nechat veřejné** – zdarma, Actions bez limitu; kdokoli vidí obchody a strategii.
2. **Soukromý repozitář + GitHub Pro** – Pages ze soukromého repozitáře; Actions mají měsíční limit minut
   (10minutové běhy se do bezplatného limitu nevejdou).
3. **Soukromý repozitář s kódem + veřejný jen dashboard bez detailů obchodů** – např. druhý veřejný repozitář nebo
   Cloudflare Pages, kam workflow nahraje jen souhrnná čísla (kapitál, riziko), ne obchody, deník a nastavení.
