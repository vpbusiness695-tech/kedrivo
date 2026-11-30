# Kedrivo: specifikace

Kedrivo je osobní program pro krypto day trading. **Každých 10 minut** projde zprávy a ceny, spočítá rizika, navrhne vstupy, sám obchoduje „na papíře“, hlídá mé skutečné obchody a všechno ukáže na jednom dashboardu, v Telegramu (interaktivní bot) a v e-mailu.

Provoz (GitHub Actions + GitHub Pages) popisuje soubor **kedrivo-github.md**. Změny verze 2 jsou podrobně v **kedrivo-v2.md**.

---

## 1. Tři hlavní funkce
1. **Ochrana účtu:** hlídá riziko, limity ztrát a varuje před nebezpečným trhem.
2. **Návrhy vstupů:** reaguje na zprávy z médií (příklad: náhlý propad Nvidie) a pošle upozornění s nápadem na obchod a grafem.
3. **Papírové obchodování:** samo otevírá a zavírá virtuální obchody na BTC a ETH a každou hodinu hlásí, kolik by vydělalo nebo prodělalo.

## 2. Sledované mince
- **Dashboard:** BTC, ETH, SOL, XRP, BNB
- **Papírové obchody:** jen BTC a ETH

## 3. Účet a pravidla rizika
| Parametr | Hodnota |
|---|---|
| Startovní kapitál | 2 000 (stejně jako denik_obchodu.xlsx) |
| Riziko na obchod | 2 % kapitálu (od 30. 11. 2026, dřív 1 %) |
| Velikost pozice | (kapitál × 2 % × riziko trhu × faktor kvality) ÷ (vzdálenost ke stop-lossu + náklady), strop 3 % (od v4) |
| Každý obchod má stop-loss | povinně, jinak se neotevře |
| Poměr zisk : riziko | minimálně 2 : 1 (cíl 2 = 2R) |
| Cíl 1 | 1,5R – zavře se polovina pozice a stop-loss jde na vstup (break-even) |
| Max. otevřených obchodů | 2 současně |
| Denní limit ztráty | 6 % kapitálu, pak do dalšího dne stop (výchozí hodnota, lze změnit) |
| Týdenní limit ztráty | 12 % kapitálu, pak pauza a varování (výchozí hodnota, lze změnit) |
| Po 3 ztrátách v řadě | pauza 24 h (ochrana proti „vracení“ ztrát) |

**Úroveň rizika trhu** (zobrazuje se na dashboardu i v Telegramu):
- 🟢 **Nízké:** klidný trh, neutrální až pozitivní zprávy
- 🟡 **Střední:** zvýšená volatilita nebo smíšené zprávy, poloviční velikost pozic
- 🔴 **Vysoké:** prudký pohyb, silně negativní zprávy nebo velká makro událost, žádné nové obchody

Do skóre rizika (0–100) vstupuje volatilita (ATR) za poslední hodiny a dny, sentiment zpráv, náhlé pohyby ceny (více než 3 % za hodinu), blížící se makro události, **Fear & Greed index** (pod 20 / nad 80 zvyšuje riziko) a **likvidace a funding z OKX**. Od 30 min před do 30 min po makro události nevznikají návrhy a riziko je aspoň 🟡.

Limity se počítají zvlášť pro papírové obchody a pro mé skutečné obchody; návrhy pro mě blokují oboje, papírové obchody jen limity papíru.

## 4. Zprávy a sentiment
- **Start:** 20–25 kvalitních zdrojů (RSS nebo API), později rozšířit na 50.
- **Návrh zdrojů** (Claude Code ověří, že RSS fungují): CoinDesk, Cointelegraph, The Block, Decrypt, Bitcoin Magazine, CryptoSlate, Blockworks, The Defiant, CNBC (markets), Yahoo Finance, MarketWatch, Investing.com, Federal Reserve (tiskové zprávy), SEC (tiskové zprávy), ECB, Coinbase blog, Kraken blog, CoinGecko (trending), Google News RSS pro dotazy „bitcoin“, „ethereum“, „crypto regulation“, „Nvidia“, „Fed rate“.
- **Sentiment ve dvou vrstvách:**
  1. **Každou hodinu u všech článků:** slovník klíčových slov s váhami (např. „hack“, „ban“, „ETF approved“, „liquidation“, „rate cut“) dá skóre −1 až +1 pro každou minci a celkově.
  2. **Jen u vybraných článků** (silné skóre nebo zmínka o velké události): jazykový model přes API pro přesnější vyhodnocení. **Ve verzi 1 vypnuté**, zapne se později.
- Duplicitní zprávy (stejná událost z více zdrojů) se sloučí, ale zvyšují váhu události.

## 5. Návrhy vstupů (taktika)
Signál vznikne jen tehdy, když se shodnou **zprávy i graf**:
- **Long:** pozitivní zpráva nebo silný pozitivní sentiment, cena nad 50hodinovým průměrem a RSI není překoupené (pod 70).
- **Short / varování:** negativní zpráva nebo silně negativní sentiment, cena pod 50hodinovým průměrem a RSI není přeprodané (nad 30).
- **Stop-loss:** 1,5 × ATR od vstupu. **Cíl 1:** 1,5R (částečný výstup), **cíl 2:** 2R.
- **Skóre kvality 0–100** pro každou minci a oba směry: shoda zpráv a trendu (30), síla sentimentu (35), RSI (10), zisk : riziko (5), riziko trhu (10), volatilita (10). Návrh vznikne jen při skóre aspoň **60**.
- **Bez signálu:** při 🔴 vysokém riziku, v makro okně, po dosažení limitu ztrát a v pauze po sérii ztrát. Pak bot napíše „Teď žádný dobrý obchod není“ a proč.

Každý návrh obsahuje: minci, směr, skóre a proč vyhrál, vstup, stop-loss, cíl 1 a 2, velikost pozice, riziko a potenciální zisk v $, důvody (zprávy s odkazy, sentiment, trend, RSI, ATR, riziko trhu), podmínku zneplatnění, platnost 2 h, historickou úspěšnost podobných papírových obchodů, srovnání s druhým nejlepším, **graf** a tlačítka ✅ Beru / ❌ Neberu.

## 6. Papírové obchodování
- Řídí se stejnými pravidly jako návrhy vstupů (BTC a ETH).
- Ukládá každý obchod: čas, mince, směr, vstup, SL, cíl, výstup, zisk/ztráta, důvod.
- Formát odpovídá denik_obchodu.xlsx, aby šlo výsledky porovnat s reálnými obchody (`data/denik_papir.csv`).
- **Každou hodinu** hlásí: otevřené obchody, zisk/ztrátu za hodinu, za den a celkem, úspěšnost (win rate) a největší propad (drawdown).

## 6a. Moje skutečné obchody a odmítnuté návrhy (verze 2)
- **✅ Beru:** návrh se zapíše jako můj obchod (`data/moje_obchody.json`, deník `data/denik_moje.csv`). Kedrivo hlídá stop-loss a cíle a pošle 🚨 zprávu. Po cíli 1 připomene posun SL na vstup (tlačítko ✅ Posunuto) – Kedrivo nemá přístup k burze.
- **❌ Neberu:** návrh se uloží jako odmítnutý a dopočítá se, jak by dopadl (`data/odmitnute.json`).
- `/zavri číslo cena` ručně uzavře můj obchod.

## 7. Dashboard (jeden web, optimalizovaný pro tablet)
1. **Přehled – mind map investic:** uprostřed papírový účet, riziko trhu, Fear & Greed a likvidace; větve pro mince (cena, změna, sentiment, hlavní zpráva, skóre kvality), návrhy, obchody a zprávy.
2. **Grafy:** grafy mincí s přepínáním **rok / měsíc / týden / hodina**, se značkami vstupů a výstupů papírových i mých obchodů.
3. **Obchody:** moje obchody, papírové a odmítnuté + srovnání výsledků.
4. **Rizika:** skóre rizika a z čeho se skládá, limity (moje i papír), kandidáti se skóre kvality, velikosti pozic.
5. **Zprávy:** posledních 24 h zpráv se skóre sentimentu a odkazem na zdroj.
6. **Kalendář:** makro události a aktivní cenové alarmy.

Tmavý režim, střídmý vzhled, velká čísla, česky. Aktualizace každých 10 minut.

## 8. Upozornění
Co kam chodí (podrobně v kedrivo-v2.md):
- **Telegram (bot Kedrivo):** tichý souhrn každých 10 min (vypnutelný `/ticho`), hodinový souhrn, 🚨 DŮLEŽITÉ se zvukem (návrh vstupu s grafem a tlačítky, riziko 🔴, limity a pauza, zásah SL/cíle u mého obchodu, cíl 1 → posuň SL, velká zpráva, makro událost za 30 min, cenový alarm), ranní přehled v 8:00, týdenní report v neděli ve 20:00, odpovědi na příkazy (do ~10 min).
- **E-mail (Brevo API, z adresy v `SMTP_USER`):** 🚨 důležité zprávy (kromě cenových alarmů), hodinový souhrn s grafy, ranní přehled, týdenní report, „Kedrivo nefunguje / znovu běží“.
- **Příkazy bota:** /navrh, /stav, /obchody, /navrhy, /riziko, /zpravy, /graf, /vysledky, /ticho, /hlasite, /kalendar, /alarm, /alarmy, /zrus_alarm, /zavri, /rano, /tyden, /pomoc. Tlačítka: 🔍 Najdi obchod, 📊 Stav, 📈 Obchody.

## 9. Data
- **Ceny:** CoinGecko API (zdarma) – aktuální ceny jedním hromadným dotazem každých 10 min, historické řady jednou za hodinu. **Ne Binance ani Bybit**, protože blokují servery GitHubu v USA.
- **Fear & Greed:** alternative.me (jednou za hodinu). **Likvidace a funding:** OKX public API.
- **Makro kalendář:** ForexFactory (veřejný JSON, tento týden) + ruční záznamy v `data/makro_kalendar.json`.
- Všechno, co si má program pamatovat (obchody, návrhy, alarmy, odeslané alerty, offset bota, zdraví běhů, historie rizika, zpracované zprávy), se ukládá jako JSON do složky `data/`.

## 10. Zásady (z investiční literatury)
- **Nejdřív přežít, pak vydělat** (Howard Marks): ochrana účtu má přednost před každým signálem.
- **Pozor na vlastní emoce** (Kahneman, Housel): pauzy po ztrátách a pevná pravidla jsou tu proto, aby program nedělal impulzivní rozhodnutí za tebe ani s tebou.
- **Měř, nehádej:** papírové obchody musí běžet aspoň několik týdnů, než se podle signálů obchoduje se skutečnými penězi.

## 11. Verze 1 (hotovo)
- [x] Hodinový běh v GitHub Actions
- [x] 20 zdrojů zpráv + slovníkový sentiment
- [x] Ceny 5 mincí
- [x] Skóre rizika a limity
- [x] Papírové obchody BTC/ETH
- [x] Telegram: hodinový souhrn + alerty s grafem
- [x] Dashboard: mind map, grafy, rizika, zprávy

## 12. Verze 2 (hotovo, viz kedrivo-v2.md)
- [x] Běh každých 10 minut, každý alert jen jednou
- [x] 🚨 důležité zprávy se zvukem + e-mail (Gmail SMTP)
- [x] Interaktivní Telegram bot s příkazy, klávesnicí a tlačítky ✅ Beru / ❌ Neberu
- [x] /navrh: nejlepší obchod se skóre kvality, cíl 1 a 2, platnost, zneplatnění
- [x] Moje obchody, odmítnuté návrhy, posun SL na vstup po cíli 1
- [x] Hlídač funkčnosti (3 selhání → „Kedrivo nefunguje“, „✅ znovu běží“)
- [x] Makro kalendář a upozornění 30 min předem, cenové alarmy
- [x] Ranní přehled, týdenní report s rozborem chyb
- [x] Fear & Greed, likvidace a funding v riziku
- [x] Dashboard: Obchody, Kalendář a alarmy, nový vzhled

**Později:** jazykový model pro vrstvu 2 sentimentu, rozšíření na 50 zdrojů, ladění parametrů podle výsledků papírového obchodování.
