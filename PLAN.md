# Kedrivo – plán

Jeden přehled: kde Kedrivo je, jaká jsou pravidla obchodování a co se bude dělat dál.
Podrobná zadání jednotlivých verzí jsou v `kedrivo.md`, `kedrivo-github.md`, `kedrivo-v2.md` a `kedrivo-v3.md`.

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

### 1.3 Jak obchod vedu
- Stop-loss zadám na burze hned při vstupu. Nikdy ho neposouvám dál od ceny.
- Cíl 1 (1,5R): zavřu polovinu a SL posunu na vstup, pak potvrdím tlačítkem ✅ Posunuto.
- Cíl 2 (2R): zavřu zbytek. Ruční výstup jen s důvodem a zapíšu ho (`/zavri`).

### 1.4 Deník a hodnocení
- Každé rozhodnutí přes tlačítka (✅ Beru / ❌ Neberu + důvod), aby se dalo vyhodnotit.
- **Týdně (neděle, týdenní report):** projít stránku Výsledky – papír vs. můj účet vs. odmítnuté. 10 minut, bez změn pravidel.
- **Po 30 uzavřených papírových obchodech (první velké hodnocení):**
  - úspěšnost, průměrné R, profit factor, max. pokles,
  - rozpad podle mince, směru, skóre, typu návrhu a hodiny → co vypnout (např. mince se ztrátou, skóre 60–69),
  - odmítnuté návrhy: pomáhají moje výběry, nebo škodí?
- Pravidla měním **jen po hodnocení a vždy jen jedno najednou**, se zápisem do sekce 4 (Změny pravidel). Jinak nevím, co pomohlo.
- Skutečné peníze naplno až když papír po 30+ obchodech má kladné průměrné R a profit factor nad 1,2. Do té doby malé pozice.

---

## 2. Pořádek v projektu

### 2.1 Kde co je
| Co | Kde |
|---|---|
| Plán a pravidla (tento soubor) | `PLAN.md` |
| Zadání verzí | `kedrivo.md` (v1), `kedrivo-github.md` (běh na GitHubu), `kedrivo-v2.md`, `kedrivo-v3.md` |
| Návod na zprovoznění | `README.md` |
| Nastavení (čísla, limity, mince) | `kedrivo/config.py` |
| Program | `kedrivo/*.py` |
| Šablony webu | `kedrivo/web/` (do `docs/` se kopírují při běhu – needitovat `docs/` ručně) |
| Data a deníky | `data/` (zapisuje program) |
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

## 4. Změny pravidel (záznam)
| Datum | Změna | Proč | Na základě |
|---|---|---|---|
| 30. 11. 2026 | Korelace (½ velikost), celkové riziko max 2 %, přísnější zprávy, 10 mincí | BTC a ETH short současně = dvojnásobné riziko; návrhy stály na slabých zprávách | rozbor prvních 3 h provozu |
| 30. 11. 2026 | Riziko na obchod 2 % (z 1 %), denní limit 6 %, týdenní 12 %, celkové riziko 4 %, hodnota pozic 3 × kapitál | moje rozhodnutí: vyšší riziko na obchod | – |

## 5. Historie verzí
- **v1** – zprávy, sentiment, riziko, papírové obchody BTC/ETH, dashboard.
- **v2** – běh každých 10 min, interaktivní Telegram bot, e-maily, hlídač, makro, alarmy, Fear & Greed, likvidace.
- **v3** (30. 11. 2026) – 10 mincí, korelace a celkové riziko, přísnější zprávy, SL/cíle podle svíček OKX, stránky Návrhy a Výsledky, tlačítka Beru/Neberu z webu, testy.
