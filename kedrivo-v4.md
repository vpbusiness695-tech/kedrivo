# Kedrivo: změny verze 4 – velikost pozice podle šance

Tento soubor popisuje změny oproti verzi 3. Platí spolu s `kedrivo.md`, `kedrivo-github.md`, `kedrivo-v2.md` a `kedrivo-v3.md`. Kde se liší, má přednost tento soubor. Po implementaci podle něj uprav i README, `PLAN.md` a ostatní `.md` soubory.

Hodnoty, které se dají měnit, patří do `kedrivo/config.py` (s komentářem „lze změnit“).

**Cíl:** velikost obchodu má záviset i na tom, jak dobrý je návrh. Dokud ale program nemá dost uzavřených obchodů, skóre kvality není ověřená šance. Proto se velikost nejdřív smí jen **zmenšovat**. **Zvětšovat** se smí až tehdy, když výsledky prokážou, že dané pásmo skóre opravdu vyhrává častěji.

---

## 1. Strop rizika na jeden obchod

`RISK_PER_TRADE` zůstává **2 %** (beze změny). Do `config.py` přidej:

```python
MAX_RISK_PER_TRADE = 0.03      # tvrdý strop na jeden obchod po všech úpravách (lze změnit)
```

- `MAX_RISK_PER_TRADE` platí vždy a pro oba účty („papír“ i „moje“). Žádný faktor ho nesmí překročit.
- Ostatní limity (`DAILY_LOSS_LIMIT`, `WEEKLY_LOSS_LIMIT`, `MAX_TOTAL_RISK`, korelace) zůstávají beze změny.

---

## 2. Faktor kvality (nová funkce)

### 2.1 Pořadí výpočtu velikosti
V `signals.build()` a stejně v `dashboard.py` (řádek s `risk_usd = cap * RISK_PER_TRADE * factor`):

1. základ = `kapitál × RISK_PER_TRADE`
2. × faktor rizika trhu (zelená 1, žlutá `YELLOW_SIZE_FACTOR`, červená 0), tak jako dnes
3. × **faktor kvality** (nový, viz níže)
4. strop `MAX_RISK_PER_TRADE × kapitál`
5. potom až `apply_portfolio()` (korelace, celkové riziko, `MIN_SIZE_SHARE`), tak jako dnes

Výpočet faktoru dej do nového modulu `kedrivo/sizing.py`, funkce `quality_factor(quality, paper_book) -> dict` vrací:
`{"factor": float, "phase": "A"|"B", "bucket": "70–79", "n": int, "winrate": float|None, "winrate_low": float|None, "kelly": float|None, "why": str}`.

### 2.2 Fáze A – málo dat (výchozí stav)
Platí pro pásmo skóre, které má **méně než `CALIBRATION_MIN_N` uzavřených obchodů** na papírovém účtu.

```python
QUALITY_SIZE_TABLE = {         # faktor podle pásma skóre ve fázi A (lze změnit)
    "60–69": 0.5,
    "70–79": 1.0,
    "80+":   1.0,              # ve fázi A se NIKDY nezvětšuje
}
CALIBRATION_MIN_N = 50         # od kolika uzavřených obchodů v pásmu se smí přejít do fáze B (lze změnit)
```

- Pásma ber z `results.QUALITY_BUCKETS` (už existují: 60–69, 70–79, 80+). Přesuň je do `config.py`, aby byla na jednom místě.
- Návrhy „jen z grafu“ (`signal_type == "graf"`) mají vlastní statistiku a ve fázi A vždy faktor nejvýš 1,0.

### 2.3 Fáze B – kalibrováno (Kelly, opatrně)
Platí pro pásmo, které má **aspoň `CALIBRATION_MIN_N` uzavřených obchodů** na papírovém účtu:

1. `W_low` = **dolní hranice** úspěšnosti pásma (Wilsonův interval, 90 %). Nepoužívej prostou úspěšnost, protože ta je při málo obchodech moc optimistická.
2. `B` = průměrný zisk výherního obchodu / průměrná ztráta prohraného obchodu (v R, z uzavřených obchodů pásma).
3. Kelly: `f = W_low − (1 − W_low) / B`
4. Použij jen část: `riziko_kelly = KELLY_FRACTION × f`
5. `faktor = riziko_kelly / RISK_PER_TRADE`, potom omez na `[QUALITY_FACTOR_MIN, QUALITY_FACTOR_MAX]`.
6. Pokud vyjde `f ≤ 0` (pásmo dlouhodobě prodělává), faktor = 0. Návrh se pak nedá a v důvodu stojí „pásmo skóre X–Y je ztrátové“.

```python
KELLY_FRACTION = 0.25          # čtvrtinový Kelly (lze změnit)
QUALITY_FACTOR_MIN = 0.5       # (lze změnit)
QUALITY_FACTOR_MAX = 1.5       # nikdy víc než 1,5× normální velikost (lze změnit)
CALIBRATION_WINDOW = 200       # počítá se z posledních N uzavřených obchodů pásma (lze změnit)
```

- Přepočet běží při každém 10minutovém běhu z `papir.json` → `closed`.
- Kalibrace se dělá jen z **papírového** účtu (má víc obchodů a nezkresluje ho to, co odmítneš). Účet „moje“ používá stejný faktor.

### 2.4 Pojistky
- **Ochrana po sérii ztrát:** když platí pauza po `LOSS_STREAK` ztrátách nebo je účet v propadu větším než 5 % od maxima, faktor kvality se omezí na max 1,0. Konstanta `DRAWDOWN_NO_UPSIZE = 0.05` (lze změnit).
- **Návrat do fáze A:** když v pásmu fáze B klesne `W_low` tak, že `f ≤ 0` u 20 po sobě jdoucích přepočtů, pošli upozornění (Telegram + e-mail). Pásmo se automaticky vrátí do fáze A.
- Přechod pásma z A do B nebo zpět pošli jako zprávu na Telegram: „Pásmo 70–79 je kalibrované: úspěšnost ≥ X %, faktor Y.“

---

## 3. Stínový režim – co by bylo kdyby

Aby šlo porovnat, jestli dávkování pomáhá:

- Každý obchod (papír i moje) si při otevření uloží `quality_factor`, `sizing_phase` a `base_risk_usd` (riziko bez faktoru kvality).
- `results.py` u každého účtu spočítá navíc „**výsledek bez faktoru kvality**“: stejný obchod přepočtený na `base_risk_usd`.
- Na stránce výsledků zobraz obě čísla vedle sebe: „S dávkováním: +X $ / Bez dávkování: +Y $“.

---

## 4. Zobrazení

### 4.1 Telegram návrh
Do zprávy s návrhem přidej řádek s velikostí, například:
- `Velikost: 50 % (skóre 60–69, zatím neověřeno – 12/50 obchodů)`
- `Velikost: 130 % (skóre 80+, ověřeno: úspěšnost ≥ 58 % z 74 obchodů)`

Zkombinuj ho se stávajícím textem o žlutém riziku a korelaci (`reports.py`, řádky s `size_factor`), ať tam nejsou dvě protichůdné věty.

### 4.2 Nový příkaz bota `/kalibrace`
Pro každé pásmo vypíše: počet uzavřených obchodů / `CALIBRATION_MIN_N`, úspěšnost, dolní hranici, průměrné R, fázi a aktuální faktor.

### 4.3 Dashboard – stránka výsledků
Nová karta „Dávkování podle šance“:
- tabulka pásem (stejné údaje jako `/kalibrace`)
- graf: úspěšnost podle pásma skóre s vyznačeným intervalem
- porovnání „s dávkováním / bez dávkování“ ze sekce 3

---

## 5. Testy (`tests/`)

- Fáze A: skóre 65 → faktor 0,5; skóre 85 → faktor 1,0 (nikdy víc).
- Fáze B: vymyšlená data s 60 obchody, 60 % výher, B = 2 → faktor podle vzorce, omezený na 1,5.
- Ztrátové pásmo ve fázi B → faktor 0, návrh se nedá.
- `MAX_RISK_PER_TRADE` se nikdy nepřekročí (žlutá × kvalita × kapitál).
- Propad > 5 % → faktor max 1,0.
- Starý obchod bez `quality_factor` v JSON se načte bez chyby (výchozí 1,0).

---

## 6. Poplatky, skluz a funding

Papírové výsledky teď nepočítají náklady, takže vycházejí lépe než ve skutečnosti. Do `config.py`:

```python
FEE_RATE = 0.0005              # poplatek za stranu (taker), 0,05 % z hodnoty pozice (lze změnit)
SLIPPAGE_RATE = 0.0002         # skluz za stranu, 0,02 % (lze změnit)
APPLY_FUNDING = True           # započítávat funding futures každých 8 h (lze změnit)
```

- Platí pro oba účty („papír“ i „moje“) a pro každý vstup i výstup, i částečný výstup u cíle 1.
- Skluz zhoršuje cenu: long nakupuje dráž a prodává levněji, short naopak.
- Funding: každých 8 h (00, 08, 16 UTC), kdy je pozice otevřená, odečti nebo přičti `hodnota pozice × funding rate` z OKX (už se stahuje do `trh_extra.json`). Long při kladném fundingu platí, short dostává.
- Každý obchod ukládá `fees`, `slippage`, `funding` zvlášť. `pnl` a `r` jsou **čisté** (po nákladech).
- Výsledky ukazují součet nákladů a jejich podíl na hrubém zisku.
- Ve velikosti pozice (`qty`) počítej s náklady tak, aby ztráta na stop-lossu **včetně** nákladů odpovídala `risk_usd`.

---

## 7. Časový stop

```python
MAX_HOLD_H = 24                # obchod bez cíle 1 se po 24 h zavře (lze změnit)
```

- Když obchod do `MAX_HOLD_H` hodin nedosáhne cíle 1, zavře se za aktuální cenu. Důvod výstupu bude `"čas"` (přidej do `EXIT_KINDS`).
- Když cíl 1 dosažen byl (stop-loss je na vstupu), časový stop neplatí a zbytek pozice běží dál.
- Na Telegram přijde zpráva jako u jiných výstupů. Ve výsledcích se zobrazí počet výstupů „čas“ a jejich průměrné R.

---

## 8. Pozdní vstup (✅ Beru)

```python
MAX_ENTRY_DRIFT_R = 0.3        # max posun ceny od návrhu ve prospěch obchodu, v R (lze změnit)
```

Když stiskneš ✅ Beru, bot podle aktuální ceny:
1. ponechá stop-loss a cíle z návrhu,
2. spočítá, o kolik R se cena pohnula od vstupu v návrhu,
3. když se pohnula **směrem k cíli** o víc než `MAX_ENTRY_DRIFT_R`, obchod neotevře. Odpoví: „Cena už ujela o X R, poměr zisk : riziko by byl jen Y : 1. Návrh zrušen.“
4. jinak přepočítá velikost (`qty`) podle skutečné vzdálenosti ke stop-lossu, aby riziko v $ zůstalo stejné,
5. když poměr ke cíli 2 vyjde pod `MIN_REWARD_RISK`, obchod neotevře,
6. do potvrzení napíše skutečný vstup, novou velikost a posun oproti návrhu.

---

## 9. Jedna zpráva = jeden obchod

- Nový soubor `data/pouzite_zpravy.json`: pro každý účet ukládej klíč zprávy (normalizovaný titulek nebo URL), minci, směr a čas.
- Zpráva, která už byla hlavním důvodem otevřeného obchodu na daném účtu, nesmí být hlavním důvodem dalšího obchodu na stejné minci a ve stejném směru po dobu `NEWS_REUSE_H` hodin.
- Stejnou zprávu přebranou jinými weby (podobný titulek, podobnost > 0,8) ber jako tutéž zprávu.

```python
NEWS_REUSE_H = 24              # (lze změnit)
```

- Návrh, který by porušil pravidlo, se nezahodí. Spadne do „Sledovaných“ s důvodem „zpráva už použita (obchod č. X)“.

---

## 10. Pravidlo pro změny nastavení

Cíl: vědět, která změna výsledek zlepšila a která zhoršila.

- Do `config.py` přidej `CONFIG_VERSION = "v4.0"` a nad něj seznam změn (datum, co se změnilo, proč).
- Každý obchod při otevření uloží `config_version`.
- Výsledky (stránka i `/stav`) umí filtrovat a rozdělit statistiky podle `config_version`.
- Do `PLAN.md` doplň pravidlo systému:
  - parametry obchodování se mění nejdřív po **30 uzavřených obchodech** od poslední změny,
  - vždy **jen jeden** parametr najednou,
  - každá změna = nová `CONFIG_VERSION` + zápis do seznamu změn.
- Bot při běhu kontroluje, jestli se změnila hodnota některého parametru obchodování bez zvýšení `CONFIG_VERSION`. Pokud ano, pošle upozornění.

---

## 11. Testy navíc

- Poplatky: obchod se stop-lossem prodělá přesně `risk_usd` (± 1 %) včetně nákladů.
- Funding: short při kladném fundingu dostane, long zaplatí.
- Časový stop: po 24 h bez cíle 1 → výstup „čas“; po dosažení cíle 1 se neuplatní.
- Pozdní vstup: posun 0,5R → zamítnuto; posun 0,1R → otevřeno s přepočtenou velikostí.
- Stejná zpráva podruhé → návrh jen ve „Sledovaných“.

---

## 12. Co se nemění

- Pravidla vstupu (zprávy, trend, RSI, minimální skóre 60) zůstávají stejná. Verze 4 mění **kolik** a **jak dlouho**, ne **kdy**.
- Stop-loss, cíle, break-even a limity ztrát jsou stejné jako ve verzi 3.

---

## Rozhodnutí při implementaci (30. 11. 2026)
- **Staré obchody:** poplatky, skluz, funding a časový stop platí jen pro obchody otevřené od verze 4
  (`config_version` ≥ v4.0, `costs: true`). Obchody z verze 3 dobíhají beze změny.
- **Pozdní vstup:** rozhoduje jen posun `MAX_ENTRY_DRIFT_R` (0,3R). Krok 5 (minimum 2 : 1) by při cíli 2 = 2R
  zamítl každý posun k cíli, takže se neuplatňuje; skutečný poměr ke cíli 2 se napíše do potvrzení.
- **Kalibrace:** Wilsonův interval 90 % oboustranný (z = 1,645). Pásmo vrácené do fáze A (20× po sobě f ≤ 0)
  zůstává ve fázi A, dokud přepočet nevyjde znovu kladně.
- **Velikost:** v Telegramu jeden řádek „Velikost: X % (…)“ spojuje faktor kvality, riziko trhu, korelaci a strop.
