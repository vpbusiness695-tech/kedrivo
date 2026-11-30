# Kedrivo: změny verze 2

Tento soubor popisuje všechny změny oproti verzi 1. Platí spolu s kedrivo.md a kedrivo-github.md; kde se liší, má přednost tento soubor. Po implementaci uprav podle něj i kedrivo.md, kedrivo-github.md a README.

---

## 1. Rychlost: všechno každých 10 minut
- Workflow běží s cronem `*/10 * * * *` a má nastavené `concurrency`, aby se dva běhy nepřekrývaly.
- Každých 10 minut: zprávy, sentiment, aktuální ceny, riziko, papírové obchody, hlídání mých obchodů, dashboard, odpovědi bota, alerty.
- Aktuální ceny se stahují **jedním hromadným dotazem** na CoinGecko. Historické řady (denní, týdenní) jen **jednou za hodinu**, kvůli limitům.
- Každý alert se pošle **jen jednou** (evidence odeslaných v `data/`).

## 2. Důležité zprávy 🚨
Označují se **„🚨 DŮLEŽITÉ“**, chodí **se zvukem** na Telegram a **zároveň e-mailem**:
- nový návrh vstupu (s grafem),
- změna rizika trhu na 🔴,
- dosažení denního nebo týdenního limitu ztrát,
- pauza po 3 ztrátách v řadě,
- zásah stop-lossu nebo cíle u mého skutečného obchodu,
- zpráva se silným sentimentem (|skóre| ≥ 0,6) nebo klíčovou událostí (hack, ETF, zákaz, rozhodnutí Fedu, propad trhu).

## 3. E-mail
- Gmail SMTP (`smtp.gmail.com`, port 465, SSL).
- Secrets: `SMTP_USER`, `SMTP_PASSWORD` (heslo aplikace Google), `EMAIL_TO`.
- Posílá se: důležité zprávy (hned) a **hodinový souhrn** (HTML, s grafy).

## 4. Interaktivní Telegram bot (stejný bot)
- Na začátku každého běhu načíst nové zprávy přes `getUpdates` (offset ukládat do `data/`) a odpovědět. Odpověď proto může přijít se zpožděním **až ~10 minut**.
- Reagovat **jen** na zprávy z `TELEGRAM_CHAT_ID`.
- Příkazy zaregistrovat přes `setMyCommands`, aby byly v menu bota.
- Spodní klávesnice (reply keyboard) s tlačítky: **🔍 Najdi obchod**, **📊 Stav**, **📈 Obchody**.

### Příkazy
| Příkaz | Co udělá |
|---|---|
| `/navrh` nebo 🔍 Najdi obchod | nejlepší aktuální obchod (viz bod 5) |
| `/stav` | riziko, ceny, stav účtu |
| `/obchody` | otevřené obchody (moje i papírové) |
| `/navrhy` | aktuálně platné návrhy |
| `/riziko` | rozpad skóre rizika a čerpání limitů |
| `/zpravy` | nejdůležitější zprávy za 24 h |
| `/graf <mince>` | graf mince (např. `/graf BTC`) |
| `/vysledky` | výsledky: papír vs. moje obchody vs. odmítnuté návrhy |
| `/ticho`, `/hlasite` | vypne nebo zapne tiché 10minutové souhrny |
| `/kalendar` | makro události na 7 dní |
| `/alarm <mince> <cena>`, `/alarmy`, `/zrus_alarm <č.>` | cenové alarmy |
| `/rano`, `/tyden` | ranní přehled, týdenní report |
| `/pomoc` | seznam příkazů |

### Tlačítka u návrhů: ✅ Beru / ❌ Neberu
- **Beru:** zapsat jako **můj skutečný obchod** (odděleně od papírových, formát jako denik_obchodu.xlsx), hlídat ho a při zásahu stop-lossu nebo cíle poslat 🚨 zprávu.
- **Neberu:** uložit jako odmítnutý a dopočítat, jak by dopadl.
- Po kliknutí upravit původní zprávu, aby bylo vidět, co jsem zvolil.

## 5. Návrh nejlepšího obchodu (`/navrh`)
1. Projít BTC, ETH, SOL, XRP, BNB, každou v obou směrech.
2. Každého kandidáta ohodnotit **skóre kvality 0–100**: shoda zpráv a trendu, síla sentimentu, RSI, poměr zisk:riziko, riziko trhu, volatilita.
3. Poslat nejlepšího se vším:
   - mince, směr, skóre a proč vyhrál,
   - vstup, stop-loss (1,5 × ATR), **cíl 1** (1,5R, částečný výstup), **cíl 2** (min. 2R),
   - velikost pozice podle 1 % rizika, riziko v $ a potenciální zisk v $,
   - důvody: zprávy s odkazy, sentiment, trend, RSI, ATR, riziko trhu,
   - **podmínka zneplatnění** a **doba platnosti** (2 h),
   - historická úspěšnost podobných signálů z papírových obchodů (až bude dost dat),
   - graf, krátké srovnání s druhým nejlepším kandidátem,
   - tlačítka ✅ Beru / ❌ Neberu.
4. **Když nic nesplní pravidla** (skóre pod 60, 🔴 riziko, vyčerpané limity, pauza po ztrátách), napsat **„Teď žádný dobrý obchod není“** a proč. Nic nevymýšlet.
5. Stejný formát použít i pro automatické návrhy.

## 6. Dashboard
- Nová sekce **„Moje obchody“** (otevřené, uzavřené, výsledek) a srovnání papír vs. moje vs. odmítnuté.
- Nová sekce **„Kalendář“** (nadcházející makro události) a **„Alarmy“** (aktivní cenové alarmy).
- Na hlavní stránce **Fear & Greed index** a **likvidace za 24 h**.

## 7. Hlídač funkčnosti
- Každý běh zapíše do `data/` čas a výsledek (OK / chyba).
- Když **3 běhy po sobě selžou**, pošli 🚨 e-mail i Telegram **„Kedrivo nefunguje“** s textem chyby.
- Když běh neproběhl déle než **45 minut** (GitHub ho vynechal), upozorni při nejbližším běhu.
- Workflow: při selhání (`if: failure()`) poslat e-mail přímo z kroku workflow, aby to fungovalo i při pádu programu.
- Až to zase běží, pošli „✅ Kedrivo znovu běží“.

## 8. Upozornění před makro událostmi
- Udržovat `data/makro_kalendar.json` (CPI, rozhodnutí Fedu/FOMC, zápis z FOMC, NFP, PCE, ECB). Aktualizovat automaticky z veřejného zdroje, jinak ručně.
- **30 minut před** událostí poslat 🚨 zprávu: co se zveřejní, očekávání, jak na podobné zprávy trh obvykle reaguje.
- Od 30 min před do 30 min po události **nepouštět nové návrhy** a riziko trhu zvýšit alespoň na 🟡.
- Příkaz `/kalendar`: události na 7 dní dopředu.

## 9. Cenové alarmy
- `/alarm BTC 90000`: upozorní, když cena překročí hranici (směr se určí automaticky podle aktuální ceny).
- `/alarmy`: seznam aktivních alarmů s tlačítkem 🗑 pro smazání.
- `/zrus_alarm <číslo>`: smaže alarm.
- Splněný alarm se pošle jednou (Telegram se zvukem) a smaže se.
- Kontrola při každém běhu (každých 10 min), takže upozornění může přijít až ~10 min po překročení.

## 10. Posun stop-lossu na vstupní cenu
- Platí pro papírové obchody i mé skutečné obchody.
- Po dosažení **cíle 1** se stop-loss posune na **vstupní cenu** (break-even), takže obchod už nemůže skončit ztrátou.
- U mých skutečných obchodů poslat 🚨 zprávu: „Cíl 1 dosažen, posuň stop-loss na vstup X“ (Kedrivo nemá přístup k burze, posun udělám ručně), s tlačítkem **✅ Posunuto**.

## 11. Ranní přehled a týdenní report
- **Ranní přehled v 8:00 (Europe/Prague)**, Telegram i e-mail:
  - co se stalo přes noc (ceny, velké zprávy),
  - aktuální riziko, Fear & Greed,
  - dnešní makro události,
  - stav účtu a otevřené obchody.
- **Týdenní report v neděli ve 20:00**, Telegram i e-mail:
  - výsledky papír vs. moje vs. odmítnuté,
  - úspěšnost, průměrný zisk/ztráta, největší propad,
  - nejlepší a nejhorší obchod,
  - **nejčastější chyby** (např. obchody proti trendu, porušení limitů, předčasné výstupy) a 1–2 doporučení.
- Příkazy `/rano` a `/tyden` pro zobrazení kdykoli.

## 12. Fear & Greed a likvidace
- **Fear & Greed index** z alternative.me API (zdarma, jednou za hodinu).
- **Likvidace a funding** z veřejného zdroje dostupného z GitHub serverů (ne Binance, kvůli blokaci), např. Bybit nebo OKX public API. Když zdroj nefunguje, pokračovat bez něj a zapsat varování.
- Obojí zahrnout do skóre rizika:
  - extrémní strach nebo chamtivost (pod 20 / nad 80) zvyšuje riziko,
  - velké likvidace za hodinu zvyšují riziko,
  - extrémní funding zvyšuje riziko.
- Zobrazit v `/stav`, `/riziko` a na dashboardu.

---

## Co mi kam bude chodit

| Co | Kdy | Telegram (bot Kedrivo) | E-mail |
|---|---|---|---|
| Souhrn (riziko, ceny, obchody, limity) | každých 10 min | ✅ potichu (vypnutelné `/ticho`) | ❌ |
| Hodinový souhrn | každou hodinu | ✅ | ✅ |
| 🚨 Návrh vstupu s grafem a tlačítky | když vznikne signál | ✅ se zvukem | ✅ |
| 🚨 Riziko trhu na 🔴 | při změně | ✅ se zvukem | ✅ |
| 🚨 Limit ztrát / pauza po ztrátách | při dosažení | ✅ se zvukem | ✅ |
| 🚨 Můj obchod: zásah SL nebo cíle | při zásahu | ✅ se zvukem | ✅ |
| 🚨 Velká zpráva z médií | když se objeví | ✅ se zvukem | ✅ |
| 🚨 Makro událost za 30 min | před CPI, Fedem apod. | ✅ se zvukem | ✅ |
| 🚨 Cenový alarm | při překročení | ✅ se zvukem | ❌ |
| 🚨 Cíl 1 dosažen, posuň SL | u mých obchodů | ✅ se zvukem | ✅ |
| 🚨 Kedrivo nefunguje / ✅ znovu běží | při výpadku | ✅ | ✅ |
| Ranní přehled | každý den v 8:00 | ✅ | ✅ |
| Týdenní report | neděle ve 20:00 | ✅ | ✅ |
| Odpovědi na příkazy a `/navrh` | do ~10 min od napsání | ✅ | ❌ |
| Dashboard | aktualizace každých 10 min | — | — (web: vpbusiness695-tech.github.io/kedrivo/) |

---

## Ověření po implementaci
- Spustit workflow ručně: musí dorazit Telegram i testovací e-mail.
- Poslat botovi `/pomoc` a `/navrh`: do ~10 minut musí přijít odpověď.
- V záložce Actions musí běhy naskakovat zhruba po 10 minutách.
- Otestovat `/alarm BTC <cena kousek od aktuální>`, `/kalendar`, `/rano`, `/tyden`.
- Nasimulovat selhání (testovací přepínač) a ověřit, že přijde „Kedrivo nefunguje“ i „Kedrivo znovu běží“; přepínač pak vypnout.
- Ověřit, že Fear & Greed a likvidace se načítají z GitHub serverů; pokud ne, použít jiný zdroj.

## Postup implementace
Velká změna: dělej ji po částech (1–6, pak 7–9, pak 10–12), po každé části spusť testy a workflow. Na konci napiš česky krátký přehled, co funguje a co případně ne.
