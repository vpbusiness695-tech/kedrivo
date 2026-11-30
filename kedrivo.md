# Kedrivo: specifikace

Kedrivo je osobní program pro krypto day trading. Každou hodinu projde zprávy a ceny, spočítá rizika, navrhne vstupy, sám obchoduje „na papíře“ a všechno ukáže na jednom dashboardu a v Telegramu.

Provoz (GitHub Actions + GitHub Pages) popisuje soubor **kedrivo-github.md**.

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
| Riziko na obchod | 1 % kapitálu |
| Velikost pozice | (kapitál × 1 %) ÷ vzdálenost ke stop-lossu |
| Každý obchod má stop-loss | povinně, jinak se neotevře |
| Poměr zisk : riziko | minimálně 2 : 1 |
| Max. otevřených obchodů | 2 současně |
| Denní limit ztráty | 3 % kapitálu, pak do dalšího dne stop (výchozí hodnota, lze změnit) |
| Týdenní limit ztráty | 6 % kapitálu, pak pauza a varování (výchozí hodnota, lze změnit) |
| Po 3 ztrátách v řadě | pauza 24 h (ochrana proti „vracení“ ztrát) |

**Úroveň rizika trhu** (zobrazuje se na dashboardu i v Telegramu):
- 🟢 **Nízké:** klidný trh, neutrální až pozitivní zprávy
- 🟡 **Střední:** zvýšená volatilita nebo smíšené zprávy, poloviční velikost pozic
- 🔴 **Vysoké:** prudký pohyb, silně negativní zprávy nebo velká makro událost, žádné nové obchody

Do skóre rizika vstupuje volatilita (ATR) za poslední hodiny a dny, sentiment zpráv, náhlé pohyby ceny (např. více než 3 % za hodinu) a blížící se makro události (Fed, inflace CPI).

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
- **Stop-loss:** 1,5 × ATR od vstupu. **Cíl:** minimálně 2 × vzdálenost stop-lossu.
- **Bez signálu:** při 🔴 vysokém riziku, po dosažení limitu ztrát a v pauze po sérii ztrát.

Každý návrh obsahuje: minci, směr, vstup, stop-loss, cíl, velikost pozice, důvod (jaká zpráva, jaký ukazatel) a **graf**.

## 6. Papírové obchodování
- Řídí se stejnými pravidly jako návrhy vstupů (BTC a ETH).
- Ukládá každý obchod: čas, mince, směr, vstup, SL, cíl, výstup, zisk/ztráta, důvod.
- Formát odpovídá denik_obchodu.xlsx, aby šlo výsledky porovnat s reálnými obchody.
- **Každou hodinu** hlásí: otevřené obchody, zisk/ztrátu za hodinu, za den a celkem, úspěšnost (win rate) a největší propad (drawdown).

## 7. Dashboard (jeden web, optimalizovaný pro tablet)
1. **Mind map investic** (hlavní stránka, aktualizace každou hodinu): uprostřed celkový stav účtu a úroveň rizika, větve pro jednotlivé mince s cenou, změnou, sentimentem a hlavní zprávou, další větev pro papírové obchody.
2. **Grafy:** živé grafy mincí s přepínáním **rok / měsíc / týden / hodina**, se značkami vstupů a výstupů papírových obchodů.
3. **Rizika:** samostatná stránka s výpočty (skóre rizika a z čeho se skládá, limity a kolik z nich je vyčerpáno, velikosti pozic).
4. **Zprávy:** posledních 24 h zpráv se skóre sentimentu a odkazem na zdroj.

Tmavý režim, velká čísla, česky.

## 8. Upozornění
- **Telegram:**
  - Hodinový souhrn: riziko, ceny, papírové obchody.
  - Okamžitý alert: nový návrh vstupu (s grafem), změna rizika na 🔴, dosažení limitu ztrát.
- **E-mail:** denní souhrn jako záloha (ve verzi 1 volitelné).

## 9. Data
- **Ceny:** CoinGecko API (zdarma) nebo Coinbase/Kraken API. **Ne Binance**, protože blokuje servery GitHubu v USA.
- Všechno, co si má program pamatovat (obchody, historie rizika, zpracované zprávy), se ukládá jako JSON do složky `data/`.

## 10. Zásady (z investiční literatury)
- **Nejdřív přežít, pak vydělat** (Howard Marks): ochrana účtu má přednost před každým signálem.
- **Pozor na vlastní emoce** (Kahneman, Housel): pauzy po ztrátách a pevná pravidla jsou tu proto, aby program nedělal impulzivní rozhodnutí za tebe ani s tebou.
- **Měř, nehádej:** papírové obchody musí běžet aspoň několik týdnů, než se podle signálů obchoduje se skutečnými penězi.

## 11. Verze 1 (co postavit teď)
- [ ] Hodinový běh v GitHub Actions
- [ ] 20 zdrojů zpráv + slovníkový sentiment
- [ ] Ceny 5 mincí
- [ ] Skóre rizika a limity
- [ ] Papírové obchody BTC/ETH
- [ ] Telegram: hodinový souhrn + alerty s grafem
- [ ] Dashboard: mind map, grafy, rizika, zprávy

**Později:** jazykový model pro vrstvu 2, rozšíření na 50 zdrojů, e-mailový souhrn, ladění parametrů podle výsledků papírového obchodování.
