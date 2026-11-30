window.KEDRIVO = {
"generated":1796054482,
"generated_text":"30. 11. 2026 17:01",
"url":"https://vpbusiness695-tech.github.io/kedrivo/",
"risk":{
"score":23,
"level":"green",
"emoji":"🟢",
"label":"Nízké",
"popis":"klidný trh, neutrální až pozitivní zprávy",
"components":[
{
"nazev":"Volatilita za poslední hodiny (14 h)",
"body":0.0,
"max":20,
"hodnota":"0,86× běžné úrovně (ATR BTC 0,68 %, ETH 0,74 %)",
"popis":"Průměrný hodinový pohyb BTC/ETH za 14 h dělený průměrem za 30 dní; 1× = normál, 2,5× a víc = bouře."
},
{
"nazev":"Volatilita za poslední dny (ATR 14 dní)",
"body":8.2,
"max":15,
"hodnota":"4,19 % ceny",
"popis":"Průměrný denní rozsah BTC/ETH v % ceny; 2 % = klid, 6 % a víc = bouře."
},
{
"nazev":"Sentiment zpráv",
"body":1.9,
"max":20,
"hodnota":"−0,07 z 204 událostí (kladné 21 %, záporné 33 %)",
"popis":"Negativní nálada zvyšuje riziko; smíšené zprávy (aspoň 35 % silně kladných i záporných) přidají 5 bodů."
},
{
"nazev":"Náhlý pohyb ceny (1 h)",
"body":2.1,
"max":15,
"hodnota":"0,41 % (XRP)",
"popis":"Největší hodinová změna z 5 mincí; nad 3 % u BTC/ETH = vysoké riziko."
},
{
"nazev":"Makro událost (Fed, CPI, NFP…)",
"body":0.0,
"max":10,
"hodnota":"Mzdy USA za 93 h",
"popis":"Od 30 min před do 30 min po události: žádné nové návrhy a riziko aspoň 🟡."
},
{
"nazev":"Fear & Greed index",
"body":10,
"max":10,
"hodnota":"19 – extrémní strach",
"popis":"Extrémní strach (pod 20) nebo chamtivost (nad 80) zvyšuje riziko."
},
{
"nazev":"Likvidace a funding (OKX)",
"body":0.5,
"max":10,
"hodnota":"likvidace 1 h 3,4 mil. $, 24 h 17,9 mil. $; funding max +0,010 %",
"popis":"Likvidace za hodinu nad 50,0 mil. $ = maximum; extrémní funding (|x| ≥ 0,05 %) přidá 3 body."
}
],
"hard_red":[],
"min_yellow":[],
"macro_window":null,
"macro":[
{
"nazev":"Mzdy USA",
"cas_ts":1796391000,
"druh":"nfp",
"detail":[
{
"co":"Average Hourly Earnings m/m",
"ocekavani":"0.3%",
"predchozi":"0.4%"
},
{
"co":"Non-Farm Employment Change",
"ocekavani":"92K",
"predchozi":"165K"
},
{
"co":"Unemployment Rate",
"ocekavani":"4.1%",
"predchozi":"4.1%"
}
],
"zdroj":"ForexFactory",
"ts":1796391000,
"min":5608.6,
"hodin":93.5,
"reakce":"Silný trh práce = méně důvodů snižovat sazby (spíš negativní pro krypto), slabý = naopak. Reakce bývá prudká v prvních minutách."
},
{
"nazev":"Fed – rozhodnutí o sazbách (FOMC)",
"ts":1796842800,
"druh":"fed",
"detail":[],
"zdroj":"ručně",
"min":13138.6,
"hodin":219.0,
"reakce":"Trh reaguje hlavně na odchylku od očekávání a na tón: jestřábí (déle vysoké sazby) = negativní, holubičí = pozitivní. Volatilita trvá i během tiskové konference."
},
{
"nazev":"Inflace USA (CPI)",
"ts":1796909400,
"druh":"cpi",
"detail":[],
"zdroj":"ručně",
"min":14248.6,
"hodin":237.5,
"reakce":"Vyšší než očekávaná inflace obvykle znamená déle vysoké sazby → tlak na krypto i akcie; nižší bývá pro krypto pozitivní. Pohyb 1–3 % během minut není výjimkou."
}
]
},
"limits":{
"papir":{
"capital":2000.0,
"realized":0,
"pnl_day":0,
"pnl_week":0,
"day_limit":60.0,
"week_limit":120.0,
"day_used_pct":0.0,
"week_used_pct":0.0,
"streak":0,
"streak_max":3,
"pause_until":null,
"open":2,
"open_max":2,
"day_hit":false,
"week_hit":false,
"pause":false,
"blocks":[],
"trading_allowed":true,
"label":"papír"
},
"moje":{
"capital":2000.0,
"realized":0,
"pnl_day":0,
"pnl_week":0,
"day_limit":60.0,
"week_limit":120.0,
"day_used_pct":0.0,
"week_used_pct":0.0,
"streak":0,
"streak_max":3,
"pause_until":null,
"open":2,
"open_max":2,
"day_hit":false,
"week_hit":false,
"pause":false,
"blocks":[],
"trading_allowed":true,
"label":"moje"
}
},
"stats":{
"papir":{
"equity":2019.85,
"realized":0,
"unrealized":19.85,
"pnl_hour":2.6299999999998818,
"pnl_day":19.84999999999991,
"pnl_total":19.84999999999991,
"trades":0,
"wins":0,
"losses":0,
"winrate":null,
"max_dd":0.29360011071788955,
"cur_dd":0.16360544890172665,
"avg_r":null,
"avg_win":null,
"avg_loss":null,
"open":2
},
"moje":{
"equity":2005.39,
"realized":0,
"unrealized":5.390000000000001,
"pnl_hour":2.5800000000001546,
"pnl_day":5.3900000000001,
"pnl_total":5.3900000000001,
"trades":0,
"wins":0,
"losses":0,
"winrate":null,
"max_dd":0.0,
"cur_dd":0.0,
"avg_r":null,
"avg_win":null,
"avg_loss":null,
"open":2
},
"odmitnute":{
"equity":2000.0,
"realized":0,
"unrealized":0,
"pnl_hour":0.0,
"pnl_day":0.0,
"pnl_total":0.0,
"trades":0,
"wins":0,
"losses":0,
"winrate":null,
"max_dd":0.0,
"cur_dd":0.0,
"avg_r":null,
"avg_win":null,
"avg_loss":null,
"open":0
}
},
"coins":[
{
"sym":"BTC",
"name":"Bitcoin",
"paper":true,
"price":58867,
"change1h":-0.2817054103362082,
"change24h":-1.8138526721662611,
"sma50":59523.612,
"rsi":37.86314038933581,
"atr_h":400.1528991667869,
"atr_h_pct":0.679757587726208,
"atr_d_pct":3.825283693519993,
"stale":false,
"sentiment":0.007,
"news_n":98,
"top":{
"title":"Bitcoin Just Flashed a Rare Signal That Could Trigger a 40% Rally - Coinpedia",
"link":"https://news.google.com/rss/articles/CBMilwFBVV95cUxOZi01V0JScjZRQjZLTnN5MmFfNmY5Y3o2Z0oxdzJKYnBhVUxVOHphWEtMVm9ZcXJnWTVNaU50c2ctUVBxWUxWV0pQelpmeDk1bElhOVR0MzZuaEZCVnloVTRjdHhyaEFLTDVNM2Izc0R5R0h0VDZpSjJ3TTliN1dyN2lDTnVqanQxM1pxN3dGWDlNZW5fNW800gGcAUFVX3lxTE54UHpRUkE5Z2RDdEdpV28yUnpRUFR0dXpFVk1FUElYN0tXYVZOODdyV1VacGUxUVFHeTlpaXNSc0RnQTF6WDZRWmpmRGRHTU5lMU02YjFxMnpTb2FqQXB1dlhJdU96cnkzZUNTMlZxZnFka3dnTXhjZjFmLVYxXzhzLUt6RklsejZ2bjI2VXhUdHFDX1B4dkotNnhxMQ?oc=5",
"source":"Google News: bitcoin",
"published":1796035458,
"score":0.782,
"coins":[
"BTC"
],
"count":2,
"sources":[
"Google News: bitcoin",
"Google News: ethereum"
],
"macro":false,
"big":false
},
"status":"NÁVRH SHORT (skóre 75)",
"quality":75,
"suggestion":{
"direction":"short",
"quality":75,
"entry":58867,
"sl":59467.22934875018,
"tp1":57966.65597687473,
"tp2":57666.54130249964
},
"sizing":{
"sl_dist":600.2293487501803,
"sl_pct":1.0196363815893121,
"risk_usd":20.0,
"qty":0.03332059660468909,
"notional":1961.4835603282327
}
},
{
"sym":"ETH",
"name":"Ethereum",
"paper":true,
"price":1633.84,
"change1h":-0.274059560650175,
"change24h":-1.5410647898133631,
"sma50":1650.9101999999998,
"rsi":39.21237226386334,
"atr_h":12.093148032436885,
"atr_h_pct":0.740167215421148,
"atr_d_pct":4.556758537791658,
"stale":false,
"sentiment":-0.111,
"news_n":32,
"top":{
"title":"Blockaid Detects Ongoing Atoshi Router Proxy Exploit on Ethereum - Tekedia",
"link":"https://news.google.com/rss/articles/CBMikwFBVV95cUxQZVBFWTVyUVhKY0ZLdXRnY19PWVFiTGs5ekFKRWFYd0lSQUlkZ3NHeXdDdG5MUDNCSWt4aC1taTBmTnVJT01fYzFvbk50UnE0OEVIX09hRVE5WXZIUzVUUHdfY1RsdFFkZy1NdVpySzZNTkw3SlZpNUdGUnhXX3Z4S055UF9nb0lQNGZWQ1Zxbk1EVWs?oc=5",
"source":"Google News: ethereum",
"published":1795982093,
"score":-0.954,
"coins":[
"ETH"
],
"count":1,
"sources":[
"Google News: ethereum"
],
"macro":false,
"big":true
},
"status":"NÁVRH SHORT (skóre 80)",
"quality":80,
"suggestion":{
"direction":"short",
"quality":80,
"entry":1633.84,
"sl":1651.9797220486553,
"tp1":1606.630416927017,
"tp2":1597.5605559026892
},
"sizing":{
"sl_dist":18.139722048655326,
"sl_pct":1.1102508231317219,
"risk_usd":20.0,
"qty":1.1025527263513155,
"notional":1801.3947464218334
}
},
{
"sym":"SOL",
"name":"Solana",
"paper":false,
"price":70.7,
"change1h":-0.07843913194026664,
"change24h":-1.870823453052496,
"sma50":71.042776,
"rsi":43.226589257999876,
"atr_h":0.5292123992802317,
"atr_h_pct":0.7485323893638355,
"atr_d_pct":4.688441287216449,
"stale":false,
"sentiment":0.311,
"news_n":2,
"top":{
"title":"Solana Stablecoin Senders Jump 80%, Average Tracked Supply Rises 0.3%",
"link":"https://bitcoinist.com/solana-stablecoin-senders-growth-supply/",
"source":"Bitcoinist",
"published":1796048716,
"score":0.791,
"coins":[
"SOL"
],
"count":1,
"sources":[
"Bitcoinist"
],
"macro":false,
"big":false
},
"status":"bez návrhu – nejlepší long skóre 49: cena je pod 50h průměrem, skóre kvality 49 < 60",
"quality":49,
"suggestion":null,
"sizing":{
"sl_dist":0.7938185989203475,
"sl_pct":1.122798584045753,
"risk_usd":20.0,
"qty":25.194672973399076,
"notional":1781.2633792193146
}
},
{
"sym":"XRP",
"name":"XRP",
"paper":false,
"price":0.927469,
"change1h":-0.4122159371550582,
"change24h":-1.8759624311782643,
"sma50":0.93675546,
"rsi":39.768474544682206,
"atr_h":0.006645590085987078,
"atr_h_pct":0.7165296183470368,
"atr_d_pct":4.5626708818548485,
"stale":false,
"sentiment":-0.082,
"news_n":7,
"top":{
"title":"Crypto Today: ETF outflows accompany Ethereum and XRP consolidation as Bitcoin risks further losses - www.tmgm.com",
"link":"https://news.google.com/rss/articles/CBMi7gFBVV95cUxNRXRkdTdxcmZWNVBsay0xNnFTLWNGQl9GSTZHRnVIaWNMLTVPVmRHcU5oMGxLWFZqRmM4YVgxSWNEdmpfR1pZVGJrb2ZRUjNuYkVfN2l5MjBqS2NaQW52TVhVVGFreWdLOVR2Y2VWS3d4eEFub3NaTmZrQU9naDU4NzdWMmRMTV9yREtRVkZVa2ctQzV0bnRmbUFUdzVzRjRuMlVfaXIwQWg1a3dDc0IzUmt3VER1c01fSnBDeTQwUXhyZExjTmZ2TXkwSFdQVnFRYTFyUDFXdEVQei11SHlqX24wTnpuNklqSV9OeERR?oc=5",
"source":"Google News: ethereum",
"published":1796035016,
"score":-0.891,
"coins":[
"BTC",
"ETH",
"XRP"
],
"count":1,
"sources":[
"Google News: ethereum"
],
"macro":false,
"big":true
},
"status":"NÁVRH SHORT (skóre 78)",
"quality":78,
"suggestion":{
"direction":"short",
"quality":78,
"entry":0.927469,
"sl":0.9374373851289806,
"tp1":0.9125164223065291,
"tp2":0.9075322297420387
},
"sizing":{
"sl_dist":0.009968385128980618,
"sl_pct":1.0747944275205552,
"risk_usd":20.0,
"qty":2006.3430276038332,
"notional":1860.8209614686996
}
},
{
"sym":"BNB",
"name":"BNB",
"paper":false,
"price":550.64,
"change1h":-0.2315561369623742,
"change24h":-0.2617319514328845,
"sma50":552.0173599999999,
"rsi":45.07121996978103,
"atr_h":3.0347911995439243,
"atr_h_pct":0.5511388928417704,
"atr_d_pct":3.5300257808115973,
"stale":false,
"sentiment":0.716,
"news_n":1,
"top":{
"title":"USDC and USD1 lead crypto inflows; BNB sees not... - Pluang",
"link":"https://news.google.com/rss/articles/CBMihwFBVV95cUxNMDh2U3A4emdjbmhzMG9peXpweW9lQVZPaVVBUE5oWTNDVjZYZVV2TjdSWGw1d3JjR3pNMFZyaUlmaEtzSzlmbHNCaElPemNBNm50SzN6eHpFZ2lfcWd2VkRIWURXVm9LOWViamlLOVpwQkhTTHoxV2piNTBlckpJUXlvcW90SEk?oc=5",
"source":"Google News: ethereum",
"published":1796042704,
"score":0.716,
"coins":[
"BNB"
],
"count":1,
"sources":[
"Google News: ethereum"
],
"macro":false,
"big":false
},
"status":"bez návrhu – nejlepší long skóre 66: cena je pod 50h průměrem",
"quality":66,
"suggestion":null,
"sizing":{
"sl_dist":4.552186799315886,
"sl_pct":0.8267083392626556,
"risk_usd":20.0,
"qty":4.3934928160253985,
"notional":2419.2328842162256
}
}
],
"blocks":[],
"candidates":[
{
"coin":"ETH",
"direction":"short",
"quality":80,
"components":{
"shoda zpráv a trendu":28.8,
"síla sentimentu":16.5,
"RSI":10.0,
"zisk : riziko":5.0,
"riziko trhu":10.0,
"volatilita":10.0
},
"failed":[],
"valid":true
},
{
"coin":"XRP",
"direction":"short",
"quality":78,
"components":{
"shoda zpráv a trendu":28.6,
"síla sentimentu":14.8,
"RSI":10.0,
"zisk : riziko":5.0,
"riziko trhu":10.0,
"volatilita":10.0
},
"failed":[],
"valid":true
},
{
"coin":"BTC",
"direction":"short",
"quality":75,
"components":{
"shoda zpráv a trendu":30.0,
"síla sentimentu":10.0,
"RSI":9.8,
"zisk : riziko":5.0,
"riziko trhu":10.0,
"volatilita":10.0
},
"failed":[],
"valid":true
},
{
"coin":"BNB",
"direction":"long",
"quality":66,
"components":{
"shoda zpráv a trendu":0.0,
"síla sentimentu":35.0,
"RSI":6.0,
"zisk : riziko":5.0,
"riziko trhu":10.0,
"volatilita":10.0
},
"failed":[
"cena je pod 50h průměrem"
],
"valid":false
},
{
"coin":"SOL",
"direction":"long",
"quality":49,
"components":{
"shoda zpráv a trendu":0.0,
"síla sentimentu":18.1,
"RSI":6.0,
"zisk : riziko":5.0,
"riziko trhu":10.0,
"volatilita":10.0
},
"failed":[
"cena je pod 50h průměrem",
"skóre kvality 49 < 60"
],
"valid":false
},
{
"coin":"BTC",
"direction":"long",
"quality":38,
"components":{
"shoda zpráv a trendu":0.0,
"síla sentimentu":10.4,
"RSI":3.0,
"zisk : riziko":5.0,
"riziko trhu":10.0,
"volatilita":10.0
},
"failed":[
"cena je pod 50h průměrem",
"skóre kvality 38 < 60"
],
"valid":false
},
{
"coin":"SOL",
"direction":"short",
"quality":35,
"components":{
"shoda zpráv a trendu":0.0,
"síla sentimentu":0.0,
"RSI":10.0,
"zisk : riziko":5.0,
"riziko trhu":10.0,
"volatilita":10.0
},
"failed":[
"zprávy nepodporují short (sentiment +0,31)",
"skóre kvality 35 < 60"
],
"valid":false
},
{
"coin":"BNB",
"direction":"short",
"quality":35,
"components":{
"shoda zpráv a trendu":0.0,
"síla sentimentu":0.0,
"RSI":10.0,
"zisk : riziko":5.0,
"riziko trhu":10.0,
"volatilita":10.0
},
"failed":[
"zprávy nepodporují short (sentiment +0,72)",
"skóre kvality 35 < 60"
],
"valid":false
},
{
"coin":"ETH",
"direction":"long",
"quality":28,
"components":{
"shoda zpráv a trendu":0.0,
"síla sentimentu":0.0,
"RSI":3.0,
"zisk : riziko":5.0,
"riziko trhu":10.0,
"volatilita":10.0
},
"failed":[
"zprávy nepodporují long (sentiment −0,11)",
"cena je pod 50h průměrem",
"skóre kvality 28 < 60"
],
"valid":false
},
{
"coin":"XRP",
"direction":"long",
"quality":28,
"components":{
"shoda zpráv a trendu":0.0,
"síla sentimentu":0.0,
"RSI":3.0,
"zisk : riziko":5.0,
"riziko trhu":10.0,
"volatilita":10.0
},
"failed":[
"zprávy nepodporují long (sentiment −0,08)",
"cena je pod 50h průměrem",
"skóre kvality 28 < 60"
],
"valid":false
}
],
"suggestions_active":[
{
"coin":"BTC",
"direction":"short",
"quality":75,
"entry":58820,
"sl":59440.55468326942,
"tp1":57889.167975095865,
"tp2":57578.89063346115,
"valid_until":1796058689,
"status":"beru"
},
{
"coin":"XRP",
"direction":"short",
"quality":75,
"entry":0.928549,
"sl":0.9391595686004406,
"tp1":0.912633147099339,
"tp2":0.9073278627991186,
"valid_until":1796061048,
"status":"novy"
},
{
"coin":"ETH",
"direction":"short",
"quality":80,
"entry":1633.84,
"sl":1651.9797220486553,
"tp1":1606.630416927017,
"tp2":1597.5605559026892,
"valid_until":1796061682,
"status":"novy"
}
],
"sentiment":{
"overall":-0.075,
"n":204,
"pos_share":0.206,
"neg_share":0.328
},
"extra":{
"fng":{
"value":19,
"label":"extrémní strach",
"yesterday":11,
"week":11,
"history":[
[
1795392000,
11
],
[
1795478400,
11
],
[
1795564800,
13
],
[
1795651200,
11
],
[
1795737600,
12
],
[
1795824000,
10
],
[
1795910400,
11
],
[
1795996800,
19
]
],
"fetched":1796051489
},
"liq":{
"h1_usd":3399770.769444444,
"h24_usd":17935790,
"h24_long":15403785,
"h24_short":2532003,
"partial":false,
"last2h":3479015,
"now":1796054482,
"since":1796036400,
"hours":[
[
1796036400,
403836
],
[
1796040000,
5208300
],
[
1796043600,
1545558
],
[
1796047200,
7299081
],
[
1796050800,
3479015
]
],
"funding":{
"BTC":4.1745635068e-05,
"ETH":2.31822590219e-05,
"SOL":5.90694967455e-05,
"XRP":6.12971510478e-05,
"BNB":9.60455572529e-05
}
},
"funding":{
"BTC":4.1745635068e-05,
"ETH":2.31822590219e-05,
"SOL":5.90694967455e-05,
"XRP":6.12971510478e-05,
"BNB":9.60455572529e-05
}
},
"books":{
"papir":{
"open":[
{
"id":1,
"coin":"BTC",
"direction":"short",
"entry":59247,
"sl":59834.001250048335,
"sl_initial":59834.001250048335,
"tp1":58366.49812492749,
"tp2":58072.99749990333,
"qty":0.03407147769847697,
"risk_usd":20.0,
"notional":2018.63,
"entry_ts":1796041672,
"unrealized":12.95,
"tp1_hit":false,
"reason":"„Bitcoin ETFs near $6B in outflows before November’s final session“; sentiment BTC −0,06 (62 zpráv za 24 h); trend: cena 59 247 $ pod 50h průměrem 59 548 $; RSI 14: 42",
"quality":68,
"kind":"papir"
},
{
"id":2,
"coin":"ETH",
"direction":"short",
"entry":1640.04,
"sl":1657.999270899954,
"sl_initial":1657.999270899954,
"tp1":1613.1010936500693,
"tp2":1604.1214582000923,
"qty":1.1136309548096077,
"risk_usd":20.0,
"notional":1826.4,
"entry_ts":1796047245,
"unrealized":6.9,
"tp1_hit":false,
"reason":"„Blockaid Detects Ongoing Atoshi Router Proxy Exploit on Ethereum - Tekedia“; sentiment ETH −0,04 (23 zpráv za 24 h); trend: cena 1 640 $ pod 50h průměrem 1 652 $; RSI 14: 42",
"quality":70,
"kind":"papir"
}
],
"closed":[]
},
"moje":{
"open":[
{
"id":1,
"coin":"ETH",
"direction":"short",
"entry":1640.04,
"sl":1657.999270899954,
"sl_initial":1657.999270899954,
"tp1":1613.1010936500693,
"tp2":1604.1214582000923,
"qty":1.1136309548096077,
"risk_usd":20.0,
"notional":1826.4,
"entry_ts":1796052670,
"unrealized":6.9,
"tp1_hit":false,
"reason":"„Blockaid Detects Ongoing Atoshi Router Proxy Exploit on Ethereum - Tekedia“; sentiment ETH −0,04 (23 zpráv za 24 h); trend: cena 1 640 $ pod 50h průměrem 1 652 $; RSI 14: 42",
"quality":70,
"kind":"moje"
},
{
"id":2,
"coin":"BTC",
"direction":"short",
"entry":58820,
"sl":59440.55468326942,
"sl_initial":59440.55468326942,
"tp1":57889.167975095865,
"tp2":57578.89063346115,
"qty":0.03222923062094858,
"risk_usd":20.0,
"notional":1895.72,
"entry_ts":1796052670,
"unrealized":-1.51,
"tp1_hit":false,
"reason":"„Bitcoin ETFs near $6B in outflows before November’s final session“; sentiment BTC −0,01 (91 zpráv za 24 h); trend: cena 58 820 $ pod 50h průměrem 59 542 $; RSI 14: 37",
"quality":75,
"kind":"moje"
}
],
"closed":[]
},
"odmitnute":{
"open":[],
"closed":[]
}
},
"equity":[
[
1796038689,
2000.0
],
[
1796039205,
1995.74
],
[
1796043657,
2003.17
],
[
1796048342,
2023.16
],
[
1796052161,
2019.85
]
],
"risk_history":[
[
1796038689,
14,
"green"
],
[
1796039205,
25,
"green"
],
[
1796042261,
24,
"green"
],
[
1796046233,
30,
"green"
],
[
1796051489,
25,
"green"
]
],
"news":[
{
"title":"DATs are attracting activist investors. Here’s what shareholders can expect",
"link":"https://www.coindesk.com/opinion/2026/11/30/dats-are-attracting-activist-investors-here-s-what-shareholders-can-expect",
"source":"CoinDesk",
"published":1796054027,
"score":0.0,
"coins":[],
"count":1,
"sources":[
"CoinDesk"
],
"macro":false,
"big":false
},
{
"title":"Coinbase Security Chief Plays Down Quantum Claims",
"link":"https://thedefiant.io/news/security/coinbase-security-chief-plays-down-quantum-claims",
"source":"The Defiant",
"published":1796053985,
"score":-0.149,
"coins":[],
"count":1,
"sources":[
"The Defiant"
],
"macro":false,
"big":false
},
{
"title":"DeFi Development adds 4,308 SOL, extends Solana treasury buying streak to 12 weeks",
"link":"https://www.theblock.co/news/markets/2026-11-30-defi-development-sol-treasury-12-weeks-chad-448106",
"source":"The Block",
"published":1796053802,
"score":0.0,
"coins":[
"SOL"
],
"count":1,
"sources":[
"The Block"
],
"macro":false,
"big":false
},
{
"title":"CME Targets Dec. 15 Launch for NBA Team Index Futures",
"link":"https://thedefiant.io/converge/tradfi-and-fintech/cme-targets-dec-15-launch-for-nba-team-index-futures",
"source":"The Defiant",
"published":1796053797,
"score":0.358,
"coins":[],
"count":1,
"sources":[
"The Defiant"
],
"macro":false,
"big":false
},
{
"title":"Hacking group WhiteArmor demands $15 million in Bitcoin from Foxconn - Crypto Briefing",
"link":"https://news.google.com/rss/articles/CBMidEFVX3lxTFBEN2ZUdHRZa2pOZG5kcVFSSE5pb2pqeEw1N0s3QktvaE1Lejd3MjhlZFZJckpKUElZdktkME9BbXAzRHNUaHJHOWZtTHhNMXQ1NFZRXzRTaGNqMEl3SDE2QlE2a1owZVdTRF9UTWlzQVROc3Bx?oc=5",
"source":"Google News: bitcoin",
"published":1796053716,
"score":0.0,
"coins":[
"BTC"
],
"count":1,
"sources":[
"Google News: bitcoin"
],
"macro":false,
"big":false
},
{
"title":"Ether falls 27% in November amid $592.7M withdr... - Pluang",
"link":"https://news.google.com/rss/articles/CBMijwFBVV95cUxNcFVmeF8tUDNKSzNzRkI5MEZWcFJVbndWYlpGdlVCRmRDTE1ORmZBeFJ6ZDZwbHJ2R0V1OHpMVlJJdHctTE5LaTh5R1dSa3J4cUpSWU9kTkpTMUg4b1h1Z3pKeHNmSk1PTVUzeUhYQll6QXJiTnFWRmptMFRvQmUxQWlqa2RLbHI4THN6c2FoZw?oc=5",
"source":"Google News: ethereum",
"published":1796053700,
"score":-0.537,
"coins":[
"ETH"
],
"count":1,
"sources":[
"Google News: ethereum"
],
"macro":false,
"big":false
},
{
"title":"Chip stocks could be ‘stuck in limbo for a while.’ Here’s why.",
"link":"https://www.marketwatch.com/story/chip-stocks-could-be-stuck-in-limbo-for-a-while-heres-why-f7f47bd4?mod=mw_rss_topstories",
"source":"MarketWatch",
"published":1796053680,
"score":0.501,
"coins":[],
"count":1,
"sources":[
"MarketWatch"
],
"macro":false,
"big":false
},
{
"title":"New Regulations for Bitcoin (BTC) and Cryptocurrencies from China! Starting January 1, 2027! - Bitcoin Sistemi",
"link":"https://news.google.com/rss/articles/CBMiugFBVV95cUxONXpHQzg0dC0wM0hkdXVlRVVQcm50OVhsTXJPbzBpQmVZc1NCQlU5V2tTazZ0WE0yT1ZDdHlOYnpOVVJwN01PajNWQWxGTTNBcUNYa1NXR05WNTJUYzBmaEVfRFpfNU0zUV8xcDdqQUYzbFNGUHFOZmYzdTBzWEl3RGNnb2g5YnhmRmhZNkNVczJtSS1MNUVDRUFjc0NtdzhuakJWc2ZRdnd2aEdwT09qYlJGRHY4akRtc1E?oc=5",
"source":"Google News: crypto regulation",
"published":1796053493,
"score":0.0,
"coins":[
"BTC"
],
"count":2,
"sources":[
"Google News: crypto regulation"
],
"macro":false,
"big":false
},
{
"title":"Ethereum Price Prediction for December 2026 - 24/7 Wall St.",
"link":"https://news.google.com/rss/articles/CBMipAFBVV95cUxNUE1janJzTXFiQVRZX2hhNzJxM21DQTRCMGFhbkFqWVU3cWhtdVcxamlnMVNnWm92X05xX3hHOWllT0JYNmE0VnQxMzdxOFVUSHJCS0UtOEZFcllRU0tRTjJpZXVkTW5pWUgzblN5cEUwcVVtLS14bm5DWFdfYUZfSlRtaWlINzNfS0pMSFNNd2JMNVhwbWoyTEhmVTNURHE5Vm1qdA?oc=5",
"source":"Google News: ethereum",
"published":1796053380,
"score":0.0,
"coins":[
"ETH"
],
"count":1,
"sources":[
"Google News: ethereum"
],
"macro":false,
"big":false
},
{
"title":"Before buying cheap tech stocks, consider this warning sign",
"link":"https://www.marketwatch.com/story/before-buying-cheap-tech-stocks-consider-this-warning-sign-99e87a03?mod=mw_rss_topstories",
"source":"MarketWatch",
"published":1796053140,
"score":-0.291,
"coins":[],
"count":1,
"sources":[
"MarketWatch"
],
"macro":false,
"big":false
},
{
"title":"MARA uses Bitcoin sales to close $1.5B Long Ridge deal - Crypto News",
"link":"https://news.google.com/rss/articles/CBMiX0FVX3lxTE0xcW1rSG1wUWVUdjFoQi1ZcE1sbGlMTmRIZTlSbl9Zd19QR0M3SXp4TEVsbHNZTkFpdERCckhJNHhRMG9ZU3JBUC1lOWx3MTR2VHc0Y3lRcHo0d0FZT3lJ?oc=5",
"source":"Google News: bitcoin",
"published":1796052919,
"score":0.0,
"coins":[
"BTC"
],
"count":1,
"sources":[
"Google News: bitcoin"
],
"macro":false,
"big":false
},
{
"title":"Lido’s share of staked Ether drops to 21.9%, lowest since March 2022 - Crypto Briefing",
"link":"https://news.google.com/rss/articles/CBMigAFBVV95cUxONmVpU2YxOWFPem5iX3VUQ1VzZ0hvbE9oM0NxbmQ4NXExVmVsOG5VUXluZDFybTZBMTdPQzlKdWFnM2I1YkdpU3V4YzkwQ2Ryalh0aE5vMWNCRkJQS212OEFfYU9oVnFQRU5MNGhaMkloM0RjWmxSdXlLM2xfbUhYYQ?oc=5",
"source":"Google News: ethereum",
"published":1796052751,
"score":-0.537,
"coins":[
"ETH"
],
"count":1,
"sources":[
"Google News: ethereum"
],
"macro":false,
"big":false
},
{
"title":"Strategy buys over 1,000 BTC but then spends $155M more defending its stock as $1.1 billion selloff looms",
"link":"https://cryptoslate.com/strategy-makes-largest-bitcoin-purchase-in-months-but-spent-even-more-defending-its-stock-as-1-1-billion-selloff-looms/",
"source":"CryptoSlate",
"published":1796052649,
"score":-0.1,
"coins":[
"BTC"
],
"count":1,
"sources":[
"CryptoSlate"
],
"macro":false,
"big":false
},
{
"title":"XTEN is available for trading!",
"link":"https://blog.kraken.com/product/asset-listings/xten-is-available-for-trading",
"source":"Kraken blog",
"published":1796052624,
"score":0.0,
"coins":[],
"count":1,
"sources":[
"Kraken blog"
],
"macro":false,
"big":false
},
{
"title":"Rand weakens despite S&P upgrade as firm dollar keeps pressure on emerging markets - thenational.co.za",
"link":"https://news.google.com/rss/articles/CBMiwwFBVV95cUxPV2M5WG1ha2kxM0tzam84OVB2Q3c5dmtJOHo4eW1qVVdrUEtFX09SMVNua2dTVXktZl9oQ3JUTWR6bFdzbXB2UFFEQVBEMzBVSkUxbEwzN1RQZzI3dWtHYy03bDFmdldqWml5Mi1XOTZDd1dsQ1NPNWFtbHhsRUM4MHlzcEprMlgtc09iUTFNX0hhUXJ3dVh4M3VCNExyclJmMEJYbk9XYVhxWllDUUxaNGJXUWItanpmQUJYUFA2eVY0dkk?oc=5",
"source":"Google News: Fed rate",
"published":1796052600,
"score":0.537,
"coins":[],
"count":1,
"sources":[
"Google News: Fed rate"
],
"macro":false,
"big":false
},
{
"title":"The Latest Inflation Data all but Seals the Deal: Interest Rates Are Likely Going Up in December - The Motley Fool",
"link":"https://news.google.com/rss/articles/CBMi1AFBVV95cUxNRFBoZzhsWmhLUTJsNkdnMVBvNHAtQkFWdndCRFRubm9ydHRtVEpDcGJ5TGZRejdJd3UyVWRlaHFZaUVWcTFjVUtXMWtIYW1TSGo5OXZxYmp2X0ZHMDg5ZkxhSTFmc1ZfclZUMkFnWEkwdXJUY1BxOF9qR0ctQTZxWENHWUk2blNjUWVNVVA3SHRvbmJsV1JBT1VmNDI4U01FZUk5ckxsUXd6WW5vcmlNVS1LUmdsTEhuRVB4dG9hemsyaHJaWUFfOEZnd0NlSnpYbFFocQ?oc=5",
"source":"Google News: Fed rate",
"published":1796052481,
"score":0.221,
"coins":[],
"count":1,
"sources":[
"Google News: Fed rate"
],
"macro":true,
"big":false
},
{
"title":"Microsoft Keeps Agent Framework Repository Offline",
"link":"https://thedefiant.io/frontier/ai/microsoft-keeps-agent-framework-repository-offline",
"source":"The Defiant",
"published":1796052322,
"score":0.0,
"coins":[],
"count":1,
"sources":[
"The Defiant"
],
"macro":false,
"big":false
},
{
"title":"Malaysia’s first spot bitcoin ETF gives retail investors a Shariah-compliant way to buy in",
"link":"https://www.coindesk.com/business/2026/11/30/malaysia-s-first-spot-bitcoin-etf-gives-retail-investors-a-shariah-compliant-way-to-buy-in",
"source":"CoinDesk",
"published":1796052316,
"score":0.0,
"coins":[
"BTC"
],
"count":2,
"sources":[
"CoinDesk",
"Google News: bitcoin"
],
"macro":false,
"big":false
},
{
"title":"Ethereum’s November rebound fades as ETH sinks to $1,633 - Crypto News",
"link":"https://news.google.com/rss/articles/CBMib0FVX3lxTFBVa0tCVlc3RjV6NHdRNXNfa3k4MTlVSVZYSW55cEFUMWVyWloxVjE0cHFrSUtKdGY5a2pfTDFjQUZTODFESVp1a014Z19Sdmo0V29mZmZac1pqNVlGbEZkS1BQc0xpZ1hsaVV1NEtHdw?oc=5",
"source":"Google News: ethereum",
"published":1796052248,
"score":-0.149,
"coins":[
"ETH"
],
"count":1,
"sources":[
"Google News: ethereum"
],
"macro":false,
"big":false
},
{
"title":"How to Play Bloom Energy Stock After Its Nvidia-Fueled Rally Gives Way to Wild Swings - Barchart.com",
"link":"https://news.google.com/rss/articles/CBMiyAFBVV95cUxPUVp4ajBDQ1h3QUs0c2xhX0JNZVRrN0ozekt1VU40M2NkRElBemRrYndrUktLcDZ6NE5tOW9wTzV0ck1nNmZzdkxMbmhMaXpQaXJ3T0xhaWp2eEdkZTB1clJRT3Q3SHN5SXJ6d0s3RmdxWHVnRzFoMGM2RVZoRk04dzhRcHpkQzlkQkZqc1JqV3N4c2tXVk5RbHYtazBISTBCX01TYUpkbWNhMFFMbVZ2WjFxX3lCamJUek5hMVdTNjJFeHBJbV9OZA?oc=5",
"source":"Google News: Nvidia",
"published":1796051903,
"score":0.782,
"coins":[],
"count":1,
"sources":[
"Google News: Nvidia"
],
"macro":false,
"big":false
},
{
"title":"Broadcom Steals Spotlight From Nvidia as Morgan Stanley’s Favorite Chip Stock - Barron's",
"link":"https://news.google.com/rss/articles/CBMikAFBVV95cUxNSFZzNWN4cXNQRm92LUFNdnR1M1BiQWFlS1dYdnVwVXZ5VTJBazhQT040MlhzdFJoZ0JMT2Vfc0pYMHJmVTBUYS1FVTBUTnk4cm1nUkRBUW40WUR4ZzhVR1hGdzlweDZwWHJRX0YzTmRPVVRjQTFGLXRFZ2xLbWVTZ092SEhBMVlmbmNOdG1NOXM?oc=5",
"source":"Google News: Nvidia",
"published":1796051760,
"score":0.0,
"coins":[],
"count":1,
"sources":[
"Google News: Nvidia"
],
"macro":false,
"big":false
},
{
"title":"Anthropic Confirms Limited Mythos 5.2 Access in AWS GovCloud",
"link":"https://thedefiant.io/frontier/ai/anthropic-confirms-limited-mythos-5-2-access-in-aws-govcloud",
"source":"The Defiant",
"published":1796051727,
"score":0.291,
"coins":[],
"count":1,
"sources":[
"The Defiant"
],
"macro":false,
"big":false
},
{
"title":"Jensen Huang's Return to Nvidia Is Both Good News and Bad News for Anthropic - The Motley Fool",
"link":"https://news.google.com/rss/articles/CBMiogFBVV95cUxNbnVnRXdjUmVZUGY4al9LVVdiUHg5MGVGLUxQVnRPZmFZWWc4Y0UyYV9PeDBucUJfLTN3cjdCWVg3Zmd2OGc4RVVUWmVlS3Y1SlVORkhTV19sdG53R2o0SF9Fc19RVmJweUY3aS1Zb0RKbWVWNW1DQV9QQTZhLVhCa1Z1SkxfZnJkS081WVFvdDc0SDRNNXNSeDhMRzVDcl82UlE?oc=5",
"source":"Google News: Nvidia",
"published":1796051702,
"score":0.0,
"coins":[],
"count":1,
"sources":[
"Google News: Nvidia"
],
"macro":false,
"big":false
},
{
"title":"CLARITY Act Faces 2027 Delay as SEC & CFTC Advance Digital Asset Rules - Analytics Insight",
"link":"https://news.google.com/rss/articles/CBMiqgFBVV95cUxOMkgzWFktNjVGZV9PZGFHZnJqaXBLWUxwanRkRG5YaTRENXN5djlON0xFYi1scGVLOHVtalF0SC1HLTJ1OU5hS2xMT080RzBnLTZxdDVKWF9Cbnk5bXFTQ0huYm9jU2FXQkJPcFpneTJ6TW05YTJlSGtCWGVFMVRYYlVVUWwxRGtSQmZSdk5haTV0TWJPVE1Vb2FIRktBUnp4MkN2eWF1S1k5d9IBtwFBVV95cUxPYUQ2dElZdTc4TnBVMTZjckl4emE2dU1nTVgwS2doNi1udXAxRnQzREdvVm1yemJuXy1EUkpOWWcxRjhYS2tkN2FxSG1DZE94T0N3MXJXb0lwY0pIdVZmLUQtSkk5Q0lzTV9IdGtkVkZVdHFFT183YTJsV1hUSDVsZzlpdW53TDAzWFp5R1VYMmFDQVlZWk1QSlpHVlpETk9TbmZ2RzJUMDVXb3h3THJMc1ZGenh4SDA?oc=5",
"source":"Google News: crypto regulation",
"published":1796051700,
"score":-0.422,
"coins":[],
"count":1,
"sources":[
"Google News: crypto regulation"
],
"macro":false,
"big":true
},
{
"title":"Binance RWA Earn: $300,000 in Bonuses for a Vault With Up to 5× Leverage",
"link":"https://bitcoinist.com/binance-rwa-earn-pplus-leverage/",
"source":"Bitcoinist",
"published":1796051493,
"score":0.221,
"coins":[],
"count":1,
"sources":[
"Bitcoinist"
],
"macro":false,
"big":false
},
{
"title":"Bitcoin: Record Oversold, Fed Hiking And I'm A Buyer (Cryptocurrency:BTC-USD) - Seeking Alpha",
"link":"https://news.google.com/rss/articles/CBMilAFBVV95cUxPc1VYc3RKTWZaYXlFMXcyZnJYUm5sTWt1QjdITzlRVmhMRkk1U0FMUUtrZmJjNlBsYlhadjliQ2R1NHkwTHhHVWYxbmg4NDVHeVNhSEpPLTNMcUVEREZlXzRLTVllVU9raG5FOGxaNlE4TjlNeHA1VXoyRGtnbVlBZkRYdVlqckJhWWViV2pzd3ZHei1O?oc=5",
"source":"Google News: bitcoin",
"published":1796051485,
"score":0.422,
"coins":[
"BTC"
],
"count":1,
"sources":[
"Google News: bitcoin"
],
"macro":true,
"big":false
},
{
"title":"Bitcoin ETF Outflows Hit $5.8B, Beating Monthly Record - Bitcoin Foundation",
"link":"https://news.google.com/rss/articles/CBMipAFBVV95cUxOWTZReGdkU0VVM1cxWkhXZ2Fla0xEdGJtNTZBMW9iOGxIQUtaZkdsTmpzMUJhQ1lyc3JLeUpGUXY0blZTQ2I4Tng0UHM3YTQtcGptQmlwQzlPRmZMZ1pDdGxBYlpveWE2emRYUmZNdzIxQmZyWm4tcl8yLUlPY3RmLVpVUnBKRXNvQmhReDAyYWpGTEV2SG8yaU9XYXJ4NmhtUmdkXw?oc=5",
"source":"Google News: bitcoin",
"published":1796051426,
"score":-0.422,
"coins":[
"BTC"
],
"count":1,
"sources":[
"Google News: bitcoin"
],
"macro":false,
"big":true
},
{
"title":"Dads are using paternity leave to save their families thousands of dollars — but it’s still a ‘boss lottery’",
"link":"https://www.marketwatch.com/story/dads-are-using-paternity-leave-to-save-their-families-thousands-of-dollars-but-its-still-a-boss-lottery-d7eabe58?mod=mw_rss_topstories",
"source":"MarketWatch",
"published":1796051400,
"score":0.0,
"coins":[],
"count":1,
"sources":[
"MarketWatch"
],
"macro":false,
"big":false
},
{
"title":"Crypto powers daily payments across Latin America, frequently without users knowing",
"link":"https://www.coindesk.com/business/2026/11/30/crypto-powers-daily-payments-across-latin-america-frequently-without-users-knowing",
"source":"CoinDesk",
"published":1796051291,
"score":0.0,
"coins":[],
"count":1,
"sources":[
"CoinDesk"
],
"macro":false,
"big":false
},
{
"title":"DeepSigma plans $10 million token offering ahead of 2027 mainnet launch - Crypto Briefing",
"link":"https://news.google.com/rss/articles/CBMicEFVX3lxTE5mOXFXVEZyNUxxMGt1czdxNk5scXVvV2hwa2s2OEs3eU9MUjl0UlRLSVNVZi11TTlJVFkxTktkclNIUnRSQXVKR0pYbW5fdEhCcUFvSkNyMVQteXNURTQ3SU5PcmhqSFM2Z3oyUEh0Rm0?oc=5",
"source":"Google News: ethereum",
"published":1796051137,
"score":0.358,
"coins":[],
"count":1,
"sources":[
"Google News: ethereum"
],
"macro":false,
"big":false
},
{
"title":"Best high-yield savings interest rates today, Monday, November 30, 2026: Earn up to 4.4% APY - Yahoo Finance",
"link":"https://news.google.com/rss/articles/CBMi8gFBVV95cUxQaHZwYmh1RkhBdXktYXlLSl80bHY3cHo5WktsMXBrbGVIV3ZTQ0JLTnhGYjZ1SUdjcHBCQ3pMeFVHNTd1YmZFRURtUlBUVEt5dnpEYlBRWWNFT3lnRF8yUFd4RWx2V0lnZTJtTWRsY000UnkxQl9JQlBvVXdlSVhuVk11Q1Z2Vm9mQVNjcmN0RkpGUk1aRDVrYmJSVDNQbks5WUstRmQ1cGh0a3RrWk5aaFAxbkhOZHVBWVVJOGVkTFZSaktMVGkwbWFRV2pvVkczb2FFLW9rd25JTzlvZFoydFVCVS1VNGlmTll3VGM2TXo3dw?oc=5",
"source":"Google News: Fed rate",
"published":1796051046,
"score":0.221,
"coins":[],
"count":1,
"sources":[
"Google News: Fed rate"
],
"macro":false,
"big":false
},
{
"title":"Buy the Top, Sell the Bottom: How This ETH Trader Lost $25 Million? - CryptoRank",
"link":"https://news.google.com/rss/articles/CBMiowFBVV95cUxQdDFqTURWSE1zbGgwYnZiOTNTVk1sYU5HSzR5QUVPOUx5bm0wN2hpNHVoa0lqa2pIaTUzMGZXZ1M5M1hlZmxUUEY3dXVTQVlSMEdCbmdqckpVd3M4T0QwRmhIcjFLYjZHMDhUbXlvb2pvQ0lMVFVDd25abXRocnRENkRBYUlmLWcxdzJjT2xLalE4LW1NalNSdk5sZmdfVjFoYTNJ?oc=5",
"source":"Google News: ethereum",
"published":1796050898,
"score":0.0,
"coins":[
"ETH"
],
"count":1,
"sources":[
"Google News: ethereum"
],
"macro":false,
"big":false
},
{
"title":"Symmetrical Triangle Explained: Bitcoin's 57K to 64K Coil for BINANCE:BTCUSDT by QuantKitty - TradingView",
"link":"https://news.google.com/rss/articles/CBMirAFBVV95cUxQZnZKRHhFTjIwbzV0NFNqbHNyNXlCTzBUSlY5cV8yMnR1NW0tSFZqN2Q3dTdZY2pRLUdVbFphWmotaEhfMG1VSzhVeDNyR0ZLaWdfbWhpb2RrSDdWVVdIU2FQd1lwSzdLcU43ZjFLQlJzVUZCTzBnTjdfZ1FmVHdMa2UtNUpFWFpqNTFCdGZJRFVfaUEzWVdFRUJLYW5ZcGNOd3VYb0VUaFA3d2VD?oc=5",
"source":"Google News: bitcoin",
"published":1796050872,
"score":0.0,
"coins":[
"BTC"
],
"count":1,
"sources":[
"Google News: bitcoin"
],
"macro":false,
"big":false
},
{
"title":"Bitcoin proposal editor plans to step down as two July drafts remain open - CryptoSlate",
"link":"https://news.google.com/rss/articles/CBMinwFBVV95cUxOTjFIa0hscVJjV1J0VlVOeEFfb1U3djhCT21HSExuSXAwZTl2eGI5Y3k1Ujl6SkZudF9kanhyMXhBWU1ONXBMLVAxQVRtOTgwN0FlWldYWnc3NzNMRnQ3SHY1OUtOb1p2NV8tMHFaSmZoRmNwd2xrM0hzWnAybEdjOGNnXzRBa2lla0JzT0JEYXN5Wko5bmRfNURhU3JDZDg?oc=5",
"source":"Google News: bitcoin",
"published":1796050839,
"score":-0.148,
"coins":[
"BTC"
],
"count":2,
"sources":[
"CryptoSlate",
"Google News: bitcoin"
],
"macro":false,
"big":false
},
{
"title":"Large cryptocurrencies mixed as Bitcoin declines - MarketWatch",
"link":"https://news.google.com/rss/articles/CBMirAFBVV95cUxPRGRJMGpiLUh5SDRCcWZWd0ZUUjl5ZjkzcWlaSmZKYnd5Sml3dGlBSlJSV2N5N24waHVfMTE2NmFYc0w0aXJYWkVLeDhUMjZPUkl1RFRMQktKdmtCMkhVSG5OWmJ6RUVnSk5GeEpiNWRNSERGV1A4a3JYMk9Ndld0R0dEbXFXRW0wb18yOTVZTnVMXzc1UlBBWEh2ZHFBSDFlNVRkajA2LWloLVhf?oc=5",
"source":"Google News: bitcoin",
"published":1796050800,
"score":-0.482,
"coins":[
"BTC"
],
"count":1,
"sources":[
"Google News: bitcoin"
],
"macro":false,
"big":false
},
{
"title":"Bitmine expands Ethereum holdings as staking income outlook rises - Traders Union",
"link":"https://news.google.com/rss/articles/CBMipwFBVV95cUxOOGFTQ3AzVUJ0NzJYd29IVjhIdG1wcGpHeTA3QXA2dGVXcDFreF9GX085RUVlUHU3cy1kU0JfZ3kxdmxrVkRhVVdxZEpWUnAyOXU0ZjdYWGRGTFlzU2dmUmczdm1tV3laQzdiaExTNF9oMWo0ZlJHV2drM3l5NXd5dy1YVkx2WFYtWVhDQTVFWTVYTHV5UThvWDVpV0FPak1nZVY2eXNjTQ?oc=5",
"source":"Google News: ethereum",
"published":1796050671,
"score":0.482,
"coins":[
"ETH"
],
"count":1,
"sources":[
"Google News: ethereum"
],
"macro":false,
"big":false
},
{
"title":"NVIDIA Is Down 28% in a Month Despite Cathie Wood's 25% Return Forecast as Jensen Huang Heads to Congress: Is NVDA Stock a Buy or Sell Now? - 24/7 Wall St.",
"link":"https://news.google.com/rss/articles/CBMiigJBVV95cUxPazMtM2ZPWG1iOXd5S3FiNFprcmMxQklKWEVoZXpGbldhOHNFOWh3Q245NHEyeDMwYmlWd2txaFBxeUZWeVhfR1FVUTViSllpYlF5bW9aMkgwUWFHVXdMWXduT1dnbXRQbWVrZk5CVlVlNG51VUdiODM3dGNWTDFPNHlBVnBXbklmU0lUT0xLRGk0Rmp0THN5ZVlFTWxxYjV6QmtCeExJbjB5SER5STRzT0p5ck96cXNnc2pnR29aQ0xtbFRteGNaQ1p0c0hjUm5Udlc2YVRJTlhRVnBWck0wMnVZVUFlN1VRSHZvdG9LYzFQeDJiWEFJQ21oVjFIdGVLU0xhYVUzSm9lZw?oc=5",
"source":"Google News: Nvidia",
"published":1796050620,
"score":-0.221,
"coins":[],
"count":2,
"sources":[
"Google News: Nvidia"
],
"macro":false,
"big":false
},
{
"title":"David McNamara: Warsh's Fed, rate hikes, and AI market turbulence - Irish Examiner",
"link":"https://news.google.com/rss/articles/CBMid0FVX3lxTE9iOWFkc2lkNzJtcWZSSXNwTWNYckNpRDdLNXVleUo0dXAtM1ZRd0ZxTVpKX2hXSnpQZHV0SVluTk10UWNZRWotUkw5RnR2eEF5SEhKQkdvNFJMRG5sOV9mcEd0d3pUeTZZTm9BRWc3YldiNjlXSWVF?oc=5",
"source":"Google News: Fed rate",
"published":1796050620,
"score":0.0,
"coins":[],
"count":1,
"sources":[
"Google News: Fed rate"
],
"macro":true,
"big":false
},
{
"title":"Anthropic Shares Jump 8.8%, Extending Post-IPO Rebound",
"link":"https://thedefiant.io/frontier/markets/anthropic-shares-jump-8-8-extending-post-ipo-rebound",
"source":"The Defiant",
"published":1796050555,
"score":0.762,
"coins":[],
"count":1,
"sources":[
"The Defiant"
],
"macro":false,
"big":false
},
{
"title":"Capital B’s Bitcoin Treasury Needs a 60% Rebound to Match Its Cost - TradingView",
"link":"https://news.google.com/rss/articles/CBMiwAFBVV95cUxQMUc3Q2xxb2N1dU5HQmxCVGtyODQwR1Z3S015eHRaeFZ4RkZPZVZaekc0SmZkYVlnM3pyaktoOVkwSGRMVjZHLXJiOTI2clJydkU3RXVTUzNlb3lzY1RteUF5ZFlvLTNGMzdYMjRsc3FsazlvMDRvUjY3ZDhKNWVXVGlaVGs0OFN3QnA1dWk3eFp0eFBTVFNYeGQzT014dmM2Q2NXUFZNbktaZEpBR2x6NjVFQWZPZjlrZFZCSml6T0g?oc=5",
"source":"Google News: bitcoin",
"published":1796050507,
"score":0.635,
"coins":[
"BTC"
],
"count":1,
"sources":[
"Google News: bitcoin"
],
"macro":false,
"big":false
},
{
"title":"Here’s How Much Traders Expect Nvidia Stock to Move This Week - Investopedia",
"link":"https://news.google.com/rss/articles/CBMipwFBVV95cUxOZngxUXFvY0YwUTBYTFY1ME5IWlJPTkVYU2xJZVBQR3lSa19FRVFkNjJuZG1qX0FDTU9zS0Q2YXFldVNlMjdLQzREc2ZSMGp5MjNPTTdFRmFsT2wzckdqRl9aNFJnRnlrMHlBYW10RGJrSkhINWJxZktoUmxUS2VhbHdRUjlWaWFEYXZUZmhVVEI5MDhvODM0bFhaZ2tnU0VMemdCQlZzTQ?oc=5",
"source":"Google News: Nvidia",
"published":1796050368,
"score":0.0,
"coins":[],
"count":1,
"sources":[
"Google News: Nvidia"
],
"macro":false,
"big":false
},
{
"title":"Ethereum trades near $1,664 as a $50M long bet contrasts with nine weeks of ETF outflows. - Pluang",
"link":"https://news.google.com/rss/articles/CBMiogFBVV95cUxPaXJMVldYeDZyYkJ0cTlqSlpoVlc0dlNnbnRDVjdrcng3VkhCTDZWZkxNQ21OOENzdU9fWk5MZ3lFMUVIT3dScmlCZzFkaWNpY0VKYkVNbGZqVUdnOV9iMDk0R1pxWEtMZEVTeGUxc2ljTjMzNUZHd0g3NHhuZXFmcm0tOXpuOWRSYU5JSmdlNGUxbFpIR2JCVEx6T3pnc05pUXc?oc=5",
"source":"Google News: ethereum",
"published":1796050295,
"score":-0.716,
"coins":[
"ETH"
],
"count":1,
"sources":[
"Google News: ethereum"
],
"macro":false,
"big":true
},
{
"title":"BitMine Immersion holds $10.9B in crypto, mostl... - Pluang",
"link":"https://news.google.com/rss/articles/CBMingFBVV95cUxNN0I2aDl1cktCYlk4R0VwbGdfNHNWOVlTeWRJRDNoR0tVUjUtOFhVLW5VNl9teUxZVnhSazBxd1c4Rjg3UkNNcWh0OU9neEQ2b0Exc2d1c0w5VnRDeV9DYzFhQ2VRSWNHbHBmMDQ4WkFTNzF1dm9xRHNDT0lrNVJndUphRVdIWXpzNXoxWm82bEViVWZSQmZOclYtWU5Ddw?oc=5",
"source":"Google News: ethereum",
"published":1796050295,
"score":0.0,
"coins":[],
"count":1,
"sources":[
"Google News: ethereum"
],
"macro":false,
"big":false
},
{
"title":"Memory chip stocks Micron, SK Hynix, and Sandisk extend gains ahead of Huang hearings - Yahoo Finance",
"link":"https://news.google.com/rss/articles/CBMi6gFBVV95cUxNcGdKaDhXcENXUUVoT20yT05OZmhreVlkcTFqSFpzeFRpenI2WkFzaGIzYXZIVUw5SUptemFlOVU3ZVYxYm10eXpVbTE1ZW9Cb1hVMGh6M21tLUItVlliSnNKRThOdi16RE1tSE94RF9IWkhhc29uVjhEd0ROVnJUMEdPVElYa3hsYmxzYVhKSVpTSllQTmNlaHBUQmR5M3JsSjBFWVNjcTllcGJlQk9XSDhyLTV0eTlmZ2VSbF9XWEFCRVdwWnpNUEp3b3IxTVFzRXd6NVRhTTBNaWJWd2cwdHJEX0V2cU1GUnc?oc=5",
"source":"Google News: Nvidia",
"published":1796050159,
"score":0.537,
"coins":[],
"count":1,
"sources":[
"Google News: Nvidia"
],
"macro":false,
"big":false
},
{
"title":"Bitcoin Price Trades Near $59,000 as November Closes With Worst Monthly Loss Since 2022",
"link":"https://bitcoinmagazine.com/markets/bitcoin-price-trades-november-closes",
"source":"Bitcoin Magazine",
"published":1796050154,
"score":-0.607,
"coins":[
"BTC"
],
"count":2,
"sources":[
"Bitcoin Magazine",
"Google News: bitcoin"
],
"macro":false,
"big":false
},
{
"title":"My wealthy brother and I split a $6,000 bill to host our parents for Christmas 50/50. Is that fair?",
"link":"https://www.marketwatch.com/story/my-wealthy-brother-and-i-split-a-6-000-bill-to-host-our-parents-for-christmas-50-50-is-that-fair-6064feca?mod=mw_rss_topstories",
"source":"MarketWatch",
"published":1796050140,
"score":0.0,
"coins":[],
"count":1,
"sources":[
"MarketWatch"
],
"macro":false,
"big":false
},
{
"title":"Strategy Buys $71.5 Million Of Bitcoin As Price Slips - Yahoo Finance",
"link":"https://news.google.com/rss/articles/CBMilgFBVV95cUxOb2FQUHNoMDV2NWd2dkJwbjR5em9TeTlLT3l2bm5NU3pLRG00NjdsRFFVZlV3eW9UMGh4TW9JUEZYekFKWmdyeUU2MHJFUHlkSnYwUXhuZ0R2SWdUX2FQazZKS0l4MGJZU05fOW8teWJXcllGSU1rNThuVmtsU3k0dGhHTkZOam9oTVI3T0h5QkExOGE5T2c?oc=5",
"source":"Google News: bitcoin",
"published":1796050080,
"score":0.482,
"coins":[
"BTC"
],
"count":1,
"sources":[
"Google News: bitcoin"
],
"macro":false,
"big":false
},
{
"title":"LIVE: Nvidia stock price ahead of CEO Jensen Huang’s congressional hearings - The Audubon County Advocate Journal",
"link":"https://news.google.com/rss/articles/CBMihwFBVV95cUxNN3hXSTl2U3hjTHdpekVwOTJvaFpKUDhYUDJtLTFQS0FiUjJMU2pqdUhSOEg3SnZEZktlMHMtbWdUTG81bTFDYi1ESFU5T3doS2pfZnpCUUtZdDUxcUFQVkxiV3o5aVFSVEVrY202empmNW5iSElmOUhKcHNYZnF3SUtoUHZrbDQ?oc=5",
"source":"Google News: Nvidia",
"published":1796050078,
"score":0.0,
"coins":[],
"count":2,
"sources":[
"Google News: Nvidia"
],
"macro":false,
"big":false
},
{
"title":"Bitcoin (BTC) Whale Accumulation Hits Strongest Q4 Levels Since 2020 - Crowdfund Insider",
"link":"https://news.google.com/rss/articles/CBMitgFBVV95cUxPSW9DRjIzd3B4S0M1ZUpkUEVXaHQ3ZWVtanl0OEVtRnZrV2Z5d2FQb1lueEYtTTB5OGIzUmhwLS13aHY0RGZwWlA0UWNJbzJHMFQwNlQ3WEJuSDdieFhDSDF6OGZUVmkxcGhwWDJBVXh3dmstX1Ftb1pVcUdieEJHNHhOMzBpaDl6QjRuSm9JTmViVWt5Sk1IdU5vdG9xMzcwVUdnNW5nWElERWR5OG8zbDRBSUJJdw?oc=5",
"source":"Google News: bitcoin",
"published":1796050075,
"score":0.537,
"coins":[
"BTC"
],
"count":1,
"sources":[
"Google News: bitcoin"
],
"macro":false,
"big":false
},
{
"title":"DeepSigma bets on US-compliant token sale as RWA perpetuals hit record volumes - Cryptopolitan",
"link":"https://news.google.com/rss/articles/CBMif0FVX3lxTE9NWUdwZm5mcHRGLXliNXZLNDVpSUJ6R0NOLWNrLWpEMXZNRkwzVmI5Uml3SktTcS1GWmw0TGJwcmxsa2VaRkVTb2UybWJ4WUw3NUpJQmt3UjdscUt5RkFBN0xmcFVnaTJFODNhWkp4a05MLUVHdlMyc2tnTEkwU0E?oc=5",
"source":"Google News: crypto regulation",
"published":1796050031,
"score":0.422,
"coins":[],
"count":1,
"sources":[
"Google News: crypto regulation"
],
"macro":false,
"big":false
},
{
"title":"Bitmine adds 7,640 ETH as Tom Lee warns AI threats could speed blockchain shift - The Block",
"link":"https://news.google.com/rss/articles/CBMiwwFBVV95cUxOdElXcXNfQWZiNDhEWmhKazJ4N09mb0s4VFdMUjdSaGtNYklVNWd2by1kczhCSG1aLVc0VmRsS0E3MU5fMklfWWxtRXhFSzg4WGVsQTRFZy1vZlhqMFlMWG54UE5ZY1dhQ3NKWnE2cTAxZWpEZjh4UHVhcEVZeDVIazRXekRSZEIxa3dZY083X0RyUW9iZE43RERBdnliTlpjSXluLVJHUkZQU2R3RzF4OVpRM0N2ZHFJY0w3WURLd2FHbkE?oc=5",
"source":"Google News: ethereum",
"published":1796050020,
"score":-0.409,
"coins":[
"ETH"
],
"count":2,
"sources":[
"Google News: ethereum",
"The Block"
],
"macro":false,
"big":false
},
{
"title":"Binance's Emergency Fund Is Reportedly Out Of Bitcoin - Yahoo Finance",
"link":"https://news.google.com/rss/articles/CBMiqwFBVV95cUxPQ0dld3pQMDZKME1DcU9QV24yRHQweVFlbkpoRFhuaFRBa1g3d0RfVnBlMXBYLThaSmxrWEh0SkpfN2VWdVpwTWkwUTUxSi03ZFVLMkVMSVBOT3FfMmJSN0lVYVNjdnhuWFRjNnpENEdkZGF4U2RTelROa2ZuQzdoUmhJTGRJM0VacnZOV00zamJ5SF9nekVHSzlQbW93VUNMMzJ4Q2k4X3oxcDg?oc=5",
"source":"Google News: bitcoin",
"published":1796050020,
"score":0.0,
"coins":[
"BTC"
],
"count":1,
"sources":[
"Google News: bitcoin"
],
"macro":false,
"big":false
},
{
"title":"Galaxy-Led Group to Buy 3.2 Billion SKY Tokens to Help Repay stUSDS Loan",
"link":"https://thedefiant.io/news/defi/galaxy-led-group-to-buy-3-2-billion-sky-tokens-to-help-repay-stusds-loan",
"source":"The Defiant",
"published":1796050004,
"score":0.0,
"coins":[],
"count":1,
"sources":[
"The Defiant"
],
"macro":false,
"big":false
},
{
"title":"Nvidia Stock: The Selloff Is Overdone - Above-Average Gains Ahead (NASDAQ:NVDA) - Seeking Alpha",
"link":"https://news.google.com/rss/articles/CBMipgFBVV95cUxNWlBjQnNzNTNxckhNclFFN244T0RYbUFUM3l4NDJCbXhtNmJaRlFMOW1IYXBuSl8weUZHWHZFLWY1b0RLZ1ExSUhGeFp5V1hGcWlOMGxOLVlqUFY5WksxY0duSTRQejFMUHl1ZllnY1hvdGFnQnV2Z3VRZWZhQ2NSZkRVUG1zV1hPVlItS1pGeS0wWUxTVG5vX1FueU16RDFIZ09tOWpn?oc=5",
"source":"Google News: Nvidia",
"published":1796050001,
"score":-0.482,
"coins":[],
"count":1,
"sources":[
"Google News: Nvidia"
],
"macro":false,
"big":false
},
{
"title":"Tech moves higher as Anthropic stock extends gains, Nvidia stock slips: AlphaCheck - Yahoo Finance",
"link":"https://news.google.com/rss/articles/CBMiygFBVV95cUxOZ1JUTi10UW1aMnRkZ0FhTk9lUnhuZFZqU0VmRFU1QWx4VDM3TXFWX2Z3YzJuYXZVdU1pMDQzanAtMWNyZndfNEh1SVA5RGJQSnpBYzZGczdqU3BRcTY2cTBleGRsNnk4Z0lZUXlOZlo1VmplSVlOeFhIY0dlRDBoMUJYMm5CNWRNVXpDOUtaMmdXS3VfeHdnZzdoYlhzY2Rra2RkMlpLa2EtVGVqU1pvZERrVmpjR01PcVpKM1RaTUc4Y2VCWDMzVkRR?oc=5",
"source":"Google News: Nvidia",
"published":1796049923,
"score":0.678,
"coins":[],
"count":1,
"sources":[
"Google News: Nvidia"
],
"macro":false,
"big":false
},
{
"title":"Bitcoin sellers have the edge below $60,000. Can they break support? - investingLive",
"link":"https://news.google.com/rss/articles/CBMiqwFBVV95cUxNNHRUQ0RfaWF4c0xOY2xSTEZ1NjlHenQxN2pNbTU2M1k2UWtJcDFVNzlMdmN4N1JOZFgtT3ZINGh0dTdldlYzektmQ1VjQy11Y3B6WlZCYzU0OHVuNGV5N3BSQWUxRDdINGstWVpPVTJETEVuU1FIbUJhSGlnNzVXN1cxc3FWbll5ek54LUo1R2lnclpHSVBlRVZ0aE41cTNlcFU3WW1VTEp6XzQ?oc=5",
"source":"Google News: bitcoin",
"published":1796049882,
"score":0.0,
"coins":[
"BTC"
],
"count":1,
"sources":[
"Google News: bitcoin"
],
"macro":false,
"big":false
},
{
"title":"Bitcoin Diverges From US Equity Rally Amid Record $5.78B Monthly ETF Outflows Ahead of December Fed Decision - Investorideas.com",
"link":"https://news.google.com/rss/articles/CBMiggJBVV95cUxPTUQyeFI2MlU0alZXU1VUSFB4OHBBaGNKOVpMenJTbmN4THNTTzJid0tqSGJNVjU4WTZqXzZLYmJjQlZGOHlmWEQzWUg1akpVYUZxbElLcjVNWmNlUHE2MjQ3Z20wZmllVlJ5TldQb1BZdk1DQm85WGtoV3hKR0dZUWVxUXZRVTZtUkl6Qi11TkNrcVhYSXJpazIzSEc5OGF6SmZQdzRsWTRYZkh6d2NMR19ZakI5Xzk5TENwWWNaYmNlaldrbFFxYWNDU2VpalplOFFaUE5yb1VLRjI3RTd5VjA3RHJQV2hzZ2FsUVptQzR4ejl0Q3FMOEJJV2FJTVRKS2c?oc=5",
"source":"Google News: bitcoin",
"published":1796049840,
"score":0.537,
"coins":[
"BTC"
],
"count":1,
"sources":[
"Google News: bitcoin"
],
"macro":true,
"big":true
},
{
"title":"Bitcoin holds near $59K as buyers build support between $50K and $58K - TradingView",
"link":"https://news.google.com/rss/articles/CBMiywFBVV95cUxOMVFDWkhJbzdhUjJseFBCTjktS2lCbkJtRWlIdU5IZnNIRmM4VkxtbVh4Wm1rWTNoUW5oVjRiX3h5TUU2Y0Y0M1BfYzRiR2dmSl9jZDliSUNmY0xHRUd4WWUtU0RxVUdBSW5ITGRuOXZZUzZWODVRNVNKYnJSenVBQVo3OURZdDdyckhZdk5Hd1lfbGJJX1QtZ2dobGRwTUl3YmI3OWNyc3FiM3BkOVN5RjdqT2RfYjFwUGl2YXlLLXNxZnEtclBBX1hBQQ?oc=5",
"source":"Google News: bitcoin",
"published":1796049729,
"score":0.0,
"coins":[
"BTC"
],
"count":1,
"sources":[
"Google News: bitcoin"
],
"macro":false,
"big":false
},
{
"title":"Strategy Buys 1,195 Bitcoin but MSTR Slips Below $80: What's Going On? - Benzinga",
"link":"https://news.google.com/rss/articles/CBMixgFBVV95cUxQS1hLUFRhQkljRXl2U05lZjJtRDhDX0oydmI1ai1sRHFCVm91UmhwbHQ3UGVINThiOVM5clBPaWFfbWltbklfakltVnZuYXlMQnhkNl9mcHFEcHZuY0twaEQwMXpWdDUxSUhYOVpOdjY3QXh6ZlBDVzh2TmZrMlRDOFZiZXl0WjVUcFhXM2dyOFh1dUM2bmc1RFdtRHNORko3cHdUWW5nWUVtYUJ1NXZ1b0VZWjNOUV9VVTRKSmVobUMxMFRTMlE?oc=5",
"source":"Google News: bitcoin",
"published":1796049724,
"score":0.482,
"coins":[
"BTC"
],
"count":1,
"sources":[
"Google News: bitcoin"
],
"macro":false,
"big":false
},
{
"title":"Broadcom Stock Jumps. Morgan Stanley Dumps Nvidia for New Top Chip Pick - Yahoo Finance",
"link":"https://news.google.com/rss/articles/CBMiogFBVV95cUxQNmtOS1JLekJtZzN2aEpzM1VfOTVnbGVqVTV6WDJ1V0NiRjNXVE5Ed0hzVTc0bWJ6ampuaUhxUDZpTno1Q1MwNUM2dHNaQ2ZrLTVpVEJLd0JaZWc4SEZYR0tVeWNTMVJqUzJ2bElGbGZzQlNVZHRnYS11ckVGb1plSktCdElBWkFIQ0ZZaWJqWE92eVZnMjFuczd0RDNuQ0RRY1E?oc=5",
"source":"Google News: Nvidia",
"published":1796049710,
"score":0.635,
"coins":[],
"count":2,
"sources":[
"Google News: Nvidia"
],
"macro":false,
"big":false
},
{
"title":"Bitkub Founder Bets $1.5M on Bryan Johnson's Immortality Brand - Bitcoin News",
"link":"https://news.google.com/rss/articles/CBMingFBVV95cUxNSC1VWm04MUtJOVNkZ09ub0owM19ZMi1wb2FQekpqY3lpZklOX3d6UWVYeGNZd20teUNVRlN0Ty1XTXNENTZ1eTBtM2xtTGlLX3VFM1g1NG9qX1hOZzh3SE42OXM0MU1FaC1JZWFjOFUtWnpEWWdHb2xlWVVneGVMZFlEVXlUTlJxdWJYUUlGVW54MGFOeGEzaWo3MjRCZw?oc=5",
"source":"Google News: crypto regulation",
"published":1796049638,
"score":0.0,
"coins":[
"BTC"
],
"count":1,
"sources":[
"Google News: crypto regulation"
],
"macro":false,
"big":false
},
{
"title":"Crypto market structure bill faces political hurdles as regulators and firms address risks - www.tokenpost.com",
"link":"https://news.google.com/rss/articles/CBMiW0FVX3lxTE9tYU8yTlhqMTJ0d1dwckJpVXRkSkRXWTltWGctRmxYbU1iQ1hubjRYdElBbUtxOGVXNDFTQXByMmtQamJ3X1Z4dDZ3OWcxWmRCYWlQZkp5S0lBek0?oc=5",
"source":"Google News: crypto regulation",
"published":1796049630,
"score":0.0,
"coins":[],
"count":1,
"sources":[
"Google News: crypto regulation"
],
"macro":false,
"big":false
},
{
"title":"Sberbank Crypto Wallet Launches - The Cryptonomist",
"link":"https://news.google.com/rss/articles/CBMibkFVX3lxTE5WM0hoQ1JqT3V4S3piSDlBZ1Y5a2xpYXlTckZDb2htUXhmNXdNeGtCdGVkaTJ1QmkyNl9UWW9naklpS0JiTXlMb0FOM01TSDhCaDl5bVFBOE5lQWJ5eEY4RDA0bml5QnNhMHYxdzd3?oc=5",
"source":"Google News: crypto regulation",
"published":1796049503,
"score":0.358,
"coins":[],
"count":2,
"sources":[
"Google News: crypto regulation",
"Google News: ethereum"
],
"macro":false,
"big":false
},
{
"title":"Metaplanet’s planned US subsidiary Super League buys 8 more Bitcoin, now holds 55 BTC - Crypto Briefing",
"link":"https://news.google.com/rss/articles/CBMidEFVX3lxTFBad3did0lsQU5wUjlRWm9jWk1rbGI1NE40ZGdqdm9DSXhubDF0NlJwM2Q2WHlvWVd5alR4OHAxbUFLXzc5eTlNb2Y0ZzRYZGd0bXUtWWRidWl6XzN2WmZERGF0cWlZRGhUaHNITElNZ19xNFNK?oc=5",
"source":"Google News: bitcoin",
"published":1796049365,
"score":0.482,
"coins":[
"BTC"
],
"count":1,
"sources":[
"Google News: bitcoin"
],
"macro":false,
"big":false
},
{
"title":"Nvidia Gets the Attention. This Stock Could Get the Orders. - 24/7 Wall St.",
"link":"https://news.google.com/rss/articles/CBMiowFBVV95cUxOYnZXYkFXUzdHTkpvSFdxNll3c0Fha1c4eXE4WDc0dEdUZ2ZkY0lnR09mU0ozSFFyajJMdGJxaEx5UE0tM3dEVllLRTN4YlAwWE9SV25ZMmdQVmVrTkZEWVhzZjl6ZEV0ZGxUWmRxYjFwaWpWeTlHMGp2emNsZVJ2T2x0NXRYVlp2bXRrWnNTM1VSYmQwQjdNQUZaVmxKdU94bmw0?oc=5",
"source":"Google News: Nvidia",
"published":1796049180,
"score":0.0,
"coins":[],
"count":1,
"sources":[
"Google News: Nvidia"
],
"macro":false,
"big":false
},
{
"title":"Jensen Huang’s Return Has Left Steve Eisman Furious: Nvidia’s Board Should ‘Resign in Disgrace’ - Yahoo Finance",
"link":"https://news.google.com/rss/articles/CBMimwFBVV95cUxQRzdOMDlnWS1HakVid1M0U056NTdKcFk1ckNLYnBRLVZUTHZGUFVQTEk0elItT3A3LWtoVjZNNUdCSkktM0pseVJlcWREbW0zTnQ3Y0IxRlF4bnBBSTVOQmRHeDNicTJfVU56dGNMeFVQbF9tdlJVSkhpWElNODlCdUdFS2dZZnhZOEkyeXRtSkFBTHc5VDdEZHRFYw?oc=5",
"source":"Google News: Nvidia",
"published":1796049022,
"score":0.0,
"coins":[],
"count":1,
"sources":[
"Google News: Nvidia"
],
"macro":false,
"big":false
},
{
"title":"Nvidia, Huang, and Why Cultures Outlast Leaders - The Motley Fool",
"link":"https://news.google.com/rss/articles/CBMikgFBVV95cUxPM0JKR2hWV3MyNnQtNUhBRDF4a1hSRExTOUZXMUc2ZFFaY2dMN2JVOWNkYTlTSzlyVnJPMmtMQ3kwa1pxakIwLU9IYk9WbS1LMHQ3dG02OV8wRFRycjZReHFZOWktV1liaHF0dXA3cWhrUUl6MDZXMnZwRHFuWGtQelk4a21sR3JvUHdNOWt0NkIyUQ?oc=5",
"source":"Google News: Nvidia",
"published":1796049002,
"score":0.0,
"coins":[],
"count":2,
"sources":[
"Google News: Nvidia"
],
"macro":false,
"big":false
},
{
"title":"Christine Lagarde: Hearing of the Committee on Economic and Monetary Affairs of the European Parliament",
"link":"https://www.ecb.europa.eu//press/key/date/2026/html/ecb.sp261130~d2ee564cfe.en.html",
"source":"ECB",
"published":1796049000,
"score":0.0,
"coins":[],
"count":1,
"sources":[
"ECB"
],
"macro":false,
"big":false
},
{
"title":"Nvidia to Require Fleet Intelligence for Non-US Neoclouds",
"link":"https://thedefiant.io/frontier/ai/nvidia-to-require-fleet-intelligence-for-non-us-neoclouds",
"source":"The Defiant",
"published":1796048771,
"score":0.0,
"coins":[],
"count":1,
"sources":[
"The Defiant"
],
"macro":false,
"big":false
},
{
"title":"Sberbank adds a crypto wallet to its mobile app, starting with Bitcoin, Ethereum and USDT - Crypto Briefing",
"link":"https://news.google.com/rss/articles/CBMibkFVX3lxTE1RNVBkQmdJZTNOUjhVenpORnR4T1ZsV1RNbjhkOGFRZ3dTWU1FV09RYkFWbTBmdV9ISVlOY1lOdDU5UENsVThsaHpvUjFXcjFmakcxbG95RTE1ekFxWVNRUTNGQVlFM2hvM2FoSFRn?oc=5",
"source":"Google News: bitcoin",
"published":1796048733,
"score":0.0,
"coins":[
"BTC",
"ETH"
],
"count":1,
"sources":[
"Google News: bitcoin"
],
"macro":false,
"big":false
},
{
"title":"Solana Stablecoin Senders Jump 80%, Average Tracked Supply Rises 0.3%",
"link":"https://bitcoinist.com/solana-stablecoin-senders-growth-supply/",
"source":"Bitcoinist",
"published":1796048716,
"score":0.791,
"coins":[
"SOL"
],
"count":1,
"sources":[
"Bitcoinist"
],
"macro":false,
"big":false
},
{
"title":"MSTR Stock Drops Ahead Of MSCI Exit, While Michael Saylor’s Strategy Adds Bitcoin Amid $14B Paper Loss - TradingView",
"link":"https://news.google.com/rss/articles/CBMi8wFBVV95cUxNXzRRYjZfa21SV1FHUVZoUHlaWXQzUHhRTnhXb1VvbzRONzQzVlROaFBpWi1nUThQaVR1MEgydmdITmRYMGhLVkJjdkNlVG56bHBFQW9NbURxNXNMOFNXbE1zUkNTZHptSmdyZHoxdF9QSGVqMnNSc1Rfc3VMNHZrbzl2Zk1mbDk0aGZQSDJndHVHbkhhdHJzVi14TjZnSWdmQ3FuQkpSUTN4RGNoUmg3a1paZk1SeWZQYl9fUUdYemd2dmJmSHROTWY5VE16VW9iNmRhOG9Qamg3dVNxMWF5aVJWTW9KdXlyeWVPeExJcXFBVnc?oc=5",
"source":"Google News: bitcoin",
"published":1796048682,
"score":-0.782,
"coins":[
"BTC"
],
"count":1,
"sources":[
"Google News: bitcoin"
],
"macro":false,
"big":false
},
{
"title":"Strive (ASST) Adds 48 Bitcoin for $3 Million as Holdings Reach 43,452 BTC",
"link":"https://bitcoinmagazine.com/news/strive-asst-adds-48-bitcoin-for-3-million",
"source":"Bitcoin Magazine",
"published":1796048625,
"score":0.0,
"coins":[
"BTC"
],
"count":2,
"sources":[
"Bitcoin Magazine",
"Google News: bitcoin"
],
"macro":false,
"big":false
},
{
"title":"Markets All But Certain Of December Fed Rate Hike, See Another Likely In January - CU Today",
"link":"https://news.google.com/rss/articles/CBMitwFBVV95cUxOa2Q0MGdicXlnd0V3T01sVUNrM21TOVZoUF9JdmNFczlGc1Q4SVBwMEkySFRzNEp2UzUzSE1NdTM2M19WT0llXzcwU195QnpLeG5WZzdXX1VXem5zdGVnVUdMZXVhaHZPazJpamM4VWVTZXVuMkpmbTRaUXczNERfZFRvazVzLUI0eGVVam5Md1R0SlpTVmw4MUM4OU5MUEI1NGVHQW1OMDRMRlgxd1FGWndfZHphYm8?oc=5",
"source":"Google News: Fed rate",
"published":1796048443,
"score":-0.834,
"coins":[],
"count":1,
"sources":[
"Google News: Fed rate"
],
"macro":true,
"big":true
},
{
"title":"Strategy buys $71.5M of bitcoin, repurchases $227M of Stretch preferred (MSTR:NASDAQ) - Seeking Alpha",
"link":"https://news.google.com/rss/articles/CBMiqgFBVV95cUxPdUg2Nmk4SjI5dkxWcUo2Tndhcl9HbnRGZEE0S08zTWQxWmVXX29WVFpTb1N0QzItZGRkdi1FVHI0QnJHdjJHUm1mMjNHVVQ4Wnl2MnlfM19CdnlJMFpYNVZXaGF1YTdJYy0tc0dGUC1KaHU0RTlTRzNLQVBPakVTaHFmN3dwZU11Q0MyODJFMWpQNGVXQVdoY2tGTVE1c3VBWWxyQm90dEhIQQ?oc=5",
"source":"Google News: bitcoin",
"published":1796048345,
"score":0.482,
"coins":[
"BTC"
],
"count":1,
"sources":[
"Google News: bitcoin"
],
"macro":false,
"big":false
},
{
"title":"Cryptographer says forthcoming Anthropic result does not appear to affect Bitcoin or Ethereum - The Block",
"link":"https://news.google.com/rss/articles/CBMi5gFBVV95cUxPdXJYOEdCLTBtVEdfZXUzRTYwWjA0NDJoUHBUSEljNHRvYm4wRUtFNXljZ2VrcWlnUDRDdDNrNFplaVdydThDMVhMYzZXTzNKVUdMWVU3SEFTcHRFR09nSzZDaVJjdWNCWXk5aktJcy1hRTZIV1htc3VFeFZQOHZDbEo0ekRPTFZXZGV3dXd4a1U0YmVPX2wwVDlCdVRycks4cjVqVVd5X2pjdHZ5MldXZkp6RThUYTRULUl5T2s4N2hac0ZwOWFwZXEzSVNfZ0c1UktBeV9kbEN0dWdGcFozZW84TXZfZw?oc=5",
"source":"Google News: bitcoin",
"published":1796048280,
"score":0.0,
"coins":[
"BTC",
"ETH"
],
"count":2,
"sources":[
"Google News: bitcoin",
"The Block"
],
"macro":false,
"big":false
},
{
"title":"Spain Election: Alberto Núñez Feijóo Wins as Bitcoin Reclaims USD 60,000 - Analytics Insight",
"link":"https://news.google.com/rss/articles/CBMiwAFBVV95cUxQakZsSEtCV2E2cmJ5OUJTYi1ielBpVXhRQlhua1JZbGxaSXItVkt0VzlJQ05pNjFCZmtZYUROUXgzbHJrc29XN2xCblhheVA2ZkVXNXFHS0lNb3AyZU5adTgxMXlmMWJsdXBheHJwa1VkLXNfVF93bmxyb25EXzQwRjFTTjBZTFF6aHJOeWZiQ3cxZ1ZFdHJ1VHV5NFJtWXV6ZE1SSUMyb084YTl3enpqU3lOajMySFdGdGZYckZfbm3SAc4BQVVfeXFMTUp6c1QwZU9YVVNJWklLbHdQVWlZMUdCbVJOaWlNdzlTcDBLUE41cG9jM3FuNkV3VC1ITFFNVmJBaFRiNUphMzJTSFBYZFRSWVdZZTJmNnpwU0FOc25wMFh4c3ZpWTFnWFRuRFBKVFNwTXJic3hzOHdEQXUtSXdob0cyZWVNM3VfU25Ha1FOUGY3SjNyVFBSV1VDY0k0MGdXTTBwbnJTSGJ4UWh2LWQ1dmlGU0M1LXZOOXFYR0kyZUF2YlFBaUh5dmhEckpzY1E?oc=5",
"source":"Google News: crypto regulation",
"published":1796048100,
"score":0.635,
"coins":[
"BTC"
],
"count":1,
"sources":[
"Google News: crypto regulation"
],
"macro":false,
"big":false
},
{
"title":"Bitcoin is on pace for the worst trading month since June 2022 - Seeking Alpha",
"link":"https://news.google.com/rss/articles/CBMiogFBVV95cUxQNTNEOWVSdlFfYTBnWm9kQ2xMOU9TNTd1MUxMa25wdnZWZ1VtaFdzWGd5NXhpcmxPWk4wSEJ3dUd2ZldUVWYxSkJtT3JleFJhdDdEdWY0RENTNGNqMk9XbEk2MVpxOVNWLURVZVRSNENBQ0xkcnJQYXpHNUhTOVdYRW1WZllKMlZ3UmxySmN6dVNvbGVrdEdqblFtb0tCMnBiMlE?oc=5",
"source":"Google News: bitcoin",
"published":1796048008,
"score":0.0,
"coins":[
"BTC"
],
"count":2,
"sources":[
"Google News: bitcoin"
],
"macro":false,
"big":false
},
{
"title":"Bitcoin Just Fell Below $60,000. BlackRock's Bitcoin Income Fund Paid $3.62 a Share Since July, and Its Holders Ended Up Exactly Where IBIT's Did - 24/7 Wall St.",
"link":"https://news.google.com/rss/articles/CBMilAJBVV95cUxPQTZ1eUs4TWpSM1lST25ramYtM0F0di1kbjdGMy1mdlhWbThQLWpsRmFnSVVablAzRl9rZVV2Ynk4V1JZbldaMlhNVGQwZk0xSDVjcExDMGJlNzNUSlBGWjlEQWtUaElPemhIMmtnck9rY1M1SWR4YW9iVkxSX3NadmxlT0hvZXFqUFdDQUMzSFp0QjZ2blI3S2VSLUZlQW9aVnBiVXlSbm9iUHRkNVpWa1ZrWG1vTloxWlRjdEdXb2thWGw0bzFRdjVsWEs5OWlwcGxKVC1Eb3hKcldKRHRYdXY0cmJIUnZDajR4MlM5YUtrak1iNGV1R09IRzNEZHRRMzl6VTdUbUlSSDRVUF96QkF3M0Q?oc=5",
"source":"Google News: bitcoin",
"published":1796047980,
"score":0.221,
"coins":[
"BTC"
],
"count":2,
"sources":[
"Google News: bitcoin"
],
"macro":false,
"big":false
},
{
"title":"Tom Lee’s BitMine Buys 7,640 Ethereum as ETH Holdings Reach 6.09 Million - CoinGape",
"link":"https://news.google.com/rss/articles/CBMilwFBVV95cUxQVzQtbWNveHZJQndpa3ZOU1lDTFBqbDVfRGpmQXVqa1pYbk5KdXRMaFN2bk4xMHZPU01kZnNLRDRuWVFyVjB0em96a2VqOHlTbUQ2c1dDZGZ4MGJsa19GSGVuTjFpdkJHbmNxS2JtMkhoVklzLXM1cDRpZ3NEYThITktOUktpTHNUZG8zelhkLTdvWExGbmRZ?oc=5",
"source":"Google News: ethereum",
"published":1796047977,
"score":0.482,
"coins":[
"ETH"
],
"count":1,
"sources":[
"Google News: ethereum"
],
"macro":false,
"big":false
},
{
"title":"Trump Crypto Corruption Claims by Cardano's Hoskinson - The Cryptonomist",
"link":"https://news.google.com/rss/articles/CBMib0FVX3lxTFBRaGlvTDJqOWZPTFpGMlFia25OdDY3TkZVZTlpeTJIV2NjR0FMRHdWWDlwTkRidWN4Skw4T3ZCeUdhVDYxUG9DUmtXLWxteEJ4R1RaazcyZHV3b0hyQWYzc01wcUxza0g5dGdTM09qWQ?oc=5",
"source":"Google News: crypto regulation",
"published":1796047927,
"score":0.0,
"coins":[],
"count":1,
"sources":[
"Google News: crypto regulation"
],
"macro":false,
"big":false
},
{
"title":"Bitcoin Fund Faces 16.5% Loss, Hilbert Wants Deribit to Pay - TradingView",
"link":"https://news.google.com/rss/articles/CBMitgFBVV95cUxNX1k2d25JYlhyeVFVRk15TkMwcWoyOV9JOU0wUU1uZzRhT3lfRExzTF8tbGItcmpTWXdpU1h5dEN5M1RyNWdBaDBlTUtEUVVoQUNWY3NJMUh0N3A5VzdnZ3RiUmpNUFJfSTQ3eGQ1R0NiV21Hd2t0SXFfOWg1TThockNwTk5YSTFmSS1taE1NLV92Wm1hQ1diZFU0dlQ4dzVncUcyQ1owTFhKMWxGUHdlZm5FeTRLQQ?oc=5",
"source":"Google News: bitcoin",
"published":1796047703,
"score":-0.422,
"coins":[
"BTC"
],
"count":1,
"sources":[
"Google News: bitcoin"
],
"macro":false,
"big":false
},
{
"title":"Ethereum price faces short-term drop to $1,000 amid US midterm impact and rate hike fears. - Pluang",
"link":"https://news.google.com/rss/articles/CBMirAFBVV95cUxNM0ZHcmh2WERGdE5qLU9rNXQtYmhpM3FvZjlXcXR5enB0V0hEWFBqRFFxbzBGVDRZdlRCWkNaMFlLLTEyQmJJREEyRUlYYUdmbmxWNXc1TnhUZVA2eWppQW82c0tYZHJSMzVocUhFYW1oWHZHekxKNWlpZ1JGSy1PTzd0ajMzYzh0R09ndXVNT0FjVW9hZ2ZpSWVtRWwtVFg5WDE4ekxaSHlzemUy?oc=5",
"source":"Google News: ethereum",
"published":1796047645,
"score":-0.947,
"coins":[
"ETH"
],
"count":1,
"sources":[
"Google News: ethereum"
],
"macro":true,
"big":true
},
{
"title":"Spain’s Crypto-Freeze Decree Awaits Parliamentary Validation - www.tokenpost.com",
"link":"https://news.google.com/rss/articles/CBMiW0FVX3lxTE1HZTM5aTl6NzFQbldTZlFhbXVQejFxb3dacm5KYWZxam9YSHFSdlNURm9jcmV2Vkg5T2xnMmlwWl9oZlhrLWw4T1NKSm5EaUJiV2E4TW1VeG5ETUU?oc=5",
"source":"Google News: crypto regulation",
"published":1796047587,
"score":0.0,
"coins":[],
"count":1,
"sources":[
"Google News: crypto regulation"
],
"macro":false,
"big":false
},
{
"title":"Strategy (MSTR) Adds 1,195 Bitcoin and Buys Back $227 Million of STRC on the Day It Leaves MSCI - Bitcoin Magazine",
"link":"https://news.google.com/rss/articles/CBMickFVX3lxTE8tNklIektJbUJBdDdvQVNkbFhtVU0xbzM3RU1TWmNNZG1oZ1JuNjRxSmE1ak5UOExldGZMaU9UMXhMN0J1NW9CWHFIWS0tQTVVdFRLUTVsa2ROaWt0NmYxSlZGbWQ5RWFwYXBaMUwyeHh0dw?oc=5",
"source":"Google News: bitcoin",
"published":1796047443,
"score":0.472,
"coins":[
"BTC"
],
"count":2,
"sources":[
"Bitcoin Magazine",
"Google News: bitcoin"
],
"macro":false,
"big":false
},
{
"title":"How Traditional Finance Is Adapting to Blockchain-Driven Markets - DailyCoin",
"link":"https://news.google.com/rss/articles/CBMipAFBVV95cUxNME44VFc3UmMtc1h4enkyWWEyVl85VnpoMmlwZllMbTVjeW9XaU5CbDNpbERaOFc3azQ4NGpxcFZRVV9TZmVtZzFubFZQSTl1elJSVGVWd2FjdG5uS1J1ZC1wb3dMRHBGSjJ0a2FzMmF5bWUzQjVYc0FlVTVvYThtYzhPcW4zZWFEbGZvMml0UnNNU0x1eE5BazVhUmJnaTE2Q2ZXaQ?oc=5",
"source":"Google News: crypto regulation",
"published":1796047387,
"score":0.0,
"coins":[],
"count":1,
"sources":[
"Google News: crypto regulation"
],
"macro":false,
"big":false
},
{
"title":"BitMine Buys 7,640 More ETH, Lifting Holdings to 6.09 Million Tokens - PrimeXBT",
"link":"https://news.google.com/rss/articles/CBMimAFBVV95cUxNTGZJWi1ZTTRzOVR4c3VpX1BvN2h0TWQxNXdsZEExZ3JCX2Z1TjdmbU55eE8wX2lQSEhjTTRiUElBZFRnVVBPa1BlYjh2dUJVcFo5REt5V2drNUpodFZqaFNaN1EtQURsT2NOYnJ1djYwNXdEUm1IdlRyTVZpMGJGc1Fjd1liNEowTV9xYndDdnl4em5wVWpLdw?oc=5",
"source":"Google News: ethereum",
"published":1796047343,
"score":0.482,
"coins":[
"ETH"
],
"count":1,
"sources":[
"Google News: ethereum"
],
"macro":false,
"big":false
},
{
"title":"Bitcoin Falls 23% in November as $16B Open Interest Vanishes – Can a Short Squeeze Push BTC Price to $65,000 in December? - Coinpedia",
"link":"https://news.google.com/rss/articles/CBMi5wFBVV95cUxNbVZrRU5TVVdOQjAxanBSOEtzU3N1LTdSeXlQOVEyZTdmQ0dRd3lwamczZ3NQSWtDcVBNWl9ncHh5dHpGbFg2ZkpyZThQNkEwb1dvdGhKUWF5WWl3Z0JfY3FFcHp5dmdVS1ozcVk3Qlc3SHdac0ZEZ0lldkhlSmFUZEt5dXlBUnpaWjgwRHJrSnI2bWVpQ0VWcDA0bFFpblh1NS1seHFnTm1LaFhWbks0VDZ0UDJTS2RZTk83TndXZ09ySGVuaExYaFYtQmNMWDZRTk5jWUZRQ2RWczZsVFVEdHRzdE1rcHfSAewBQVVfeXFMUDZBdVkzXzJBcjRMeWlDbF9GV3dvWG5FN0tJaW9KU3dHcXNqeGNCS0NCcHV6dVA0cEF6Rk5zaEl5Wko3WElrMGxsVXNNQ3lRNWxJUm1vZkNtNXBBRUFRUTZVLXRvcUpLNjd2Q0ZRYUt4YVZHdkR1OFV5QkJiRTRXTGVCUGlzU1NMdUxRcmdtS29ZWjRKYUdDTWJsMmxpNlBsY1B0V1hXclRnT1gtZXEtdHJ4U1Biak12al85LVRzUWZXb24xSmEzYmZCVXV6SEtLc2RpZDFXQ0RHMTFvU0pWOURBU0dXZGlIR3lSajQ?oc=5",
"source":"Google News: bitcoin",
"published":1796047302,
"score":-0.537,
"coins":[
"BTC"
],
"count":1,
"sources":[
"Google News: bitcoin"
],
"macro":false,
"big":false
},
{
"title":"Spain could freeze crypto accounts for up to five business days",
"link":"https://cryptoslate.com/spain-could-freeze-crypto-accounts-for-up-to-five-business-days/",
"source":"CryptoSlate",
"published":1796047253,
"score":-0.422,
"coins":[],
"count":1,
"sources":[
"CryptoSlate"
],
"macro":false,
"big":false
},
{
"title":"Bitcoin Dented by Forced Liquidations, ETF Outflows -- Market Talk - Moomoo",
"link":"https://news.google.com/rss/articles/CBMiqgFBVV95cUxOQWVKYVkxYjB6SThINEhnSDRWaHlmLS03SkN3VHR5NFdad3FNa0ZoQktWa3BKeU1rd2pNUjc4cE43c1dKZ1lyaVpSYjY1WG5qdm52VE9DZlVhVlhxai03ZndiSzZEcXdVdDZqZXpTb2ZpZDBqU1hHX0hnVmRVbEtJQ3hoMzJmX0o4aC1kVUtaRmN4SDkwaEVCbnJXU01VUk5NanBSNmo2QnFudw?oc=5",
"source":"Google News: bitcoin",
"published":1796047247,
"score":-0.96,
"coins":[
"BTC"
],
"count":1,
"sources":[
"Google News: bitcoin"
],
"macro":false,
"big":true
},
{
"title":"Dolomite USD1 Liquidity Falls to 46K Tokens After 25M Withdrawn - Bitcoin Foundation",
"link":"https://news.google.com/rss/articles/CBMipwFBVV95cUxOeVdLN1I5SEdaYnRIbk90ZVBZd0pzdExxYXBPemUzY0kxVnhLZzdUekJCMGgwSl9BMFB1VkVvZi1uYWhOaGZIMklLUmNPaVB2SjhLbFZwODQ5LWpIcnhBdnpMc2pCNlN1b1hiYkNhMVU0THllcWVkR2F0X3hmZEQ1aXVhbndZRzlyY083bmxOM08ybG1fSER1aHF1NGUtOTlCR191S1pjUQ?oc=5",
"source":"Google News: ethereum",
"published":1796047236,
"score":-0.537,
"coins":[
"BTC"
],
"count":1,
"sources":[
"Google News: ethereum"
],
"macro":false,
"big":false
},
{
"title":"DeepSigma Files Form D for Token Offering Targeting Accredited U.S. Investors - TradingView",
"link":"https://news.google.com/rss/articles/CBMi0gFBVV95cUxPcFlnZFpMYWlUNXNramNnbkVKcjF4d3RtekpYYi11dWxNRDNDQk5qMnktQW5UcnVDU2FDSXA5WFJGM3NhYUNETXQzdjFhcDEyZElmVE9MU0pyLTNxS2NZNFl4bzZSOWZNYzBmVWJwc255eUZZQmhySG5JemUyWnZXQ3FzVW5odE80VllfUFc2ei1UaHc3UHlZQ3p0RXRob0NTZV9iQ1hURWpvdGprYkl4cDV3YTlBLWZDSnBIZGRKSVpkZmpnQ0IxbHVVeG5HV3hKcVE?oc=5",
"source":"Google News: crypto regulation",
"published":1796047228,
"score":0.0,
"coins":[],
"count":1,
"sources":[
"Google News: crypto regulation"
],
"macro":false,
"big":false
},
{
"title":"Bitmine Acquires 7,640 ETH - ForkLog",
"link":"https://news.google.com/rss/articles/CBMiXkFVX3lxTE9BVkZYX0NYT0NsdGJDWFMzT0JMT3RBMFBwckVjb3d6eEdiNDJjMUIwbDNlM2QwR2ZYM3Ixak9INWhnbk1JQlRLWDZnQzRxOGNfanF2RlZ3eVoyUVVocHc?oc=5",
"source":"Google News: ethereum",
"published":1796047200,
"score":0.0,
"coins":[
"ETH"
],
"count":1,
"sources":[
"Google News: ethereum"
],
"macro":false,
"big":false
},
{
"title":"Super League Enterprise purchases eight bitcoin as treasury asset - Investing.com",
"link":"https://news.google.com/rss/articles/CBMivgFBVV95cUxNdDVhQ1lWT0VkV2dnUTlvbXNfWG1LQ0g4TkM5NHVJY1BSZ0V2RGdHdkZOWFhIZDZLRHllM1dQOVZuVEJkdnhzaElxZVZxVTBKUHVRcnV1Y1NHRDMxVjNPTm9IZml5cWlZSmZMeExNTnltRTNyWFlzVFlndkRzUGFDclBwbDdHRGdhVVZWZDVDMHFZOGJTd2ZiVVZOa1BQeUN6SGQ0UXN0UWJFWnEwa0psc3ltR21iNnpGTmw4Ml9R?oc=5",
"source":"Google News: bitcoin",
"published":1796047169,
"score":0.0,
"coins":[
"BTC"
],
"count":1,
"sources":[
"Google News: bitcoin"
],
"macro":false,
"big":false
},
{
"title":"This biotech’s stock rocketed 68% after lung-cancer drug outperforms Merck’s Keytruda",
"link":"https://www.marketwatch.com/story/this-biotechs-stock-rocketed-68-after-lung-cancer-drug-outperforms-mercks-keytruda-3e0823c6?mod=mw_rss_topstories",
"source":"MarketWatch",
"published":1796047140,
"score":0.0,
"coins":[],
"count":1,
"sources":[
"MarketWatch"
],
"macro":false,
"big":false
},
{
"title":"Australian Dollar loses ground as Fed hike bets lift the US Dollar again - FXStreet",
"link":"https://news.google.com/rss/articles/CBMiuwFBVV95cUxPb0Y2cDRNTTBsRHhacTk0YTVUaXNrcURXUWpSRHEteEVLbFV6c3BwS1JpZWNrcWFnTldlTjdYSkxSQ1YxaGVkdUllYkZsWmRHdjFPUXNicVNJbldkcDB3SFZvRS14TkFBWHA3bmFzOU1wdlRpNjVYay1KTURhQXAyYUVXT0dGUkw5TF9PT3A2azdjUE92N3ZWRk1QcWtsWnd2enlkM2lSLUdxbm12d1lyZDl4bG9DRFJITVRj?oc=5",
"source":"Google News: Fed rate",
"published":1796047053,
"score":-0.537,
"coins":[],
"count":1,
"sources":[
"Google News: Fed rate"
],
"macro":true,
"big":false
},
{
"title":"Anthropic's cryptography breakthrough won't imp... - Pluang",
"link":"https://news.google.com/rss/articles/CBMirgFBVV95cUxQNjhIS1RpRGZ1SmxiSjBYTHkwaVVQZDFoRFJQWjY1TnU0UlRYOTJLSHh1aWRSUXB2QjRvWmNUSC1feTBMQnEzMFRMQWxmRXVnbFJLZTJ0el8tQ0JGa3JlczBNMVdQSWl1OVVSa2VoNXA4MnNBWDRfc3VkNlg0anZaRFV3TElXbjNkRkRyNVI0a1BrdjRiN3IxRjA4bzRpOUNKX2NyMmtzVmEtVV9UN1E?oc=5",
"source":"Google News: ethereum",
"published":1796047042,
"score":0.0,
"coins":[],
"count":1,
"sources":[
"Google News: ethereum"
],
"macro":false,
"big":false
},
{
"title":"Euro languishes near yearly lows amid hawkish Fed bets, Lagarde in focus - FXStreet",
"link":"https://news.google.com/rss/articles/CBMitAFBVV95cUxQZURQZ0ZPUzBkQVk3cnFRbkNjdU9lNUlMVVR2SWZINzg1RTZiOE5nektWNmxCTVlEbUd6NWVhQVdxV2VsdS1YTHpkempnMDZWenpHdXIxZDZyNkdqLVEzUHp6TUF1dzFNYjFWamxCSS1VbGkxMmYyUHdKekcwZl81a0l6X1drUFBHQ0FwVW9kVnBwdkRBZHNfUURVQXA5dlF5U0JRekhnWFFobjJIbXlvWExXbVA?oc=5",
"source":"Google News: Fed rate",
"published":1796046847,
"score":-0.716,
"coins":[],
"count":1,
"sources":[
"Google News: Fed rate"
],
"macro":true,
"big":false
},
{
"title":"Federal Reserve: Three further hikes expected - Deutsche Bank - FXStreet",
"link":"https://news.google.com/rss/articles/CBMiowFBVV95cUxNa0N3UHFtT0h3Nm80azM2YUZBOVU0TVVxd3JVUDJZaWxvdW5jTTEwNm9yRTNkYUtiVlJjLVhVX1kzaW1Pa0ZjT0xDQWVsajhuUU82MjhSNTFLaS1hbXpsSDJOek1EQ0s3Nk5JSjBOaVgtTEVfT2huNzFNbDYzNHliQnlVZTh0YnhFSnl5RUJfQ0hqUXM2WnVvQWxLVFNjSXdWY2M4?oc=5",
"source":"Google News: Fed rate",
"published":1796046718,
"score":0.422,
"coins":[],
"count":1,
"sources":[
"Google News: Fed rate"
],
"macro":false,
"big":false
},
{
"title":"Silvia sells 124 Bitcoin to fund a share buyback as its treasury shrinks - Crypto Briefing",
"link":"https://news.google.com/rss/articles/CBMidEFVX3lxTE5tUlBDaHR2NHFGTzAxTjVHOFozUkMxeFhtVnVyWXBSWV9tVFc1RkgtSENCbVliSkpJeDN6VFo3RmsxYjFfbG93eHZJZk4zWldwQjVUSmdZYm5VcERVUlpMaENHV05FYmV2Q3J2SDVWTzZnenE4?oc=5",
"source":"Google News: bitcoin",
"published":1796046634,
"score":0.0,
"coins":[
"BTC"
],
"count":1,
"sources":[
"Google News: bitcoin"
],
"macro":false,
"big":false
},
{
"title":"Ethereum (ETH) Weekly Forecast: ETH Risks a 40% Drop If It Losses the 1.5K Support - FXEmpire",
"link":"https://news.google.com/rss/articles/CBMiyAFBVV95cUxQZmFBM0NNWWpVS1UySDAza3dYTVpNX2ZOWUNyTDA1RThKM0NPdl9hU3RRbzI5LUliQzdLTjFCWGJyWkZMbGRvc3l3V3h0S0xERWhZRDF2OHFQQWV5MXUtU1o2VEg0TUhPT3JmNWFsVHJXMUFVRkNUYmV0UXMxZDdEbWhMU2d1N2xFcTIxR2Z3cjgzTjkxUTVPUkVRajFWV093bGFRUWlVZGtlVmRTT0lBR09oVUdNWVJsMm14dEVGLU9LaFZDcGk1Zw?oc=5",
"source":"Google News: ethereum",
"published":1796046609,
"score":-0.809,
"coins":[
"ETH"
],
"count":1,
"sources":[
"Google News: ethereum"
],
"macro":false,
"big":false
},
{
"title":"Bitcoin Is Struggling but Coinbase Has Found Other Ways to Grow - Barron's",
"link":"https://news.google.com/rss/articles/CBMifEFVX3lxTE9vVXVNaUtlWWlMcTJkQzE3SVZqZ29KUXdkb2M4UzRMQjlBdjRZM2xLTUFSdXVINDJLOFBNOU5YMzRCTzhLVUY1SXJocHlYby1RUkV6d0phYnJEQXM3WkZuUkdSOGpRQWRyeXdHUTRJZjBPODNDMHJPQTdxTGU?oc=5",
"source":"Google News: bitcoin",
"published":1796046540,
"score":0.0,
"coins":[
"BTC"
],
"count":1,
"sources":[
"Google News: bitcoin"
],
"macro":false,
"big":false
},
{
"title":"Bitcoin ETF Outflows, USDC Seizure, WLFI Crash & Monero Delisting - StealthEX",
"link":"https://news.google.com/rss/articles/CBMikgFBVV95cUxOSEtVbTlCWDhNTFVuazJwNEx1MUQ3VzFzaGRXZlhYTURKN2RUbTZ6MXExNHpYczZLdmR1SGlEbDZyR0g2QkFiSkNKaDdPSGoyN3M4cEJzVzZsajRhQTE0QmhLWHRpcWhFWTR6ZHlIY0JXMGFLYmROamxHUlF2eHNJX19nbS1INjNPMFkzY3VZUE5CQQ?oc=5",
"source":"Google News: ethereum",
"published":1796046525,
"score":-0.999,
"coins":[
"BTC"
],
"count":1,
"sources":[
"Google News: ethereum"
],
"macro":false,
"big":true
},
{
"title":"US Dollar: Jobs figures set to underpin Fed rate hike bets - ING - www.tmgm.com",
"link":"https://news.google.com/rss/articles/CBMiuAFBVV95cUxPWUozWF96Y1VHY08yUVNqZ2Zta2xtSUlVdmpmTm8tUzRmazhXT1h5ejgwQ3E3Nk9nYTlSUHVZV3NvYnplTFpvbzhuckkyTHhSM0FqY29uUm0yMkJsa0tHYkhfREpQZGJVcjlXVHdwQXc4MFlzaEJNaXY4SkF0R2VJZ3l5WEFVLV8wRWZJVWRFX2M2T3lyYmtCaGF3UEJaM0xyWmRQemtKQ1NYeHB2bVRZbldiY2FBY2xQ?oc=5",
"source":"Google News: Fed rate",
"published":1796046319,
"score":-0.834,
"coins":[],
"count":1,
"sources":[
"Google News: Fed rate"
],
"macro":true,
"big":true
},
{
"title":"Nvidia Soared on Monday, but Micron Could Outperform It in 2027 - The Motley Fool",
"link":"https://news.google.com/rss/articles/CBMiqAFBVV95cUxQWjJYWDNTenFieTJFX252eVhYMkV2YjhNeko3a2pocEFoNWNZamFvXzV2M0kzbGJjdUgxMFNnZ1ZxQ1k5RWlyRjNWNHF2X0g3VzY1Q2tWVTRzdDFGai1Gd3lvTTdGd1pNRDdMa3B2MldnX2I1MUxHZWdmNjh3dkhsNWtMWVhMVkEwT0JSYl9jaUpfbWZiaW9pNUNMS1pKb3Q3bEUtaDJzT3k?oc=5",
"source":"Google News: Nvidia",
"published":1796046302,
"score":0.0,
"coins":[],
"count":2,
"sources":[
"Google News: Nvidia"
],
"macro":false,
"big":false
},
{
"title":"Vera Rubin Already Hit $20B in One Quarter—Here’s How It Unlocks Nvidia in 2027 - 24/7 Wall St.",
"link":"https://news.google.com/rss/articles/CBMivgFBVV95cUxNY0I2ZkhUZVdkaGtocGtfMXpyTzlTMVFacTlEcUdyQUxQMUZkeGJyNUtzOEh3XzUycFNvU0syNTd3OWFFZFprTUtpajZ1RGRSeXBTYnZLMGtEcTRWM0FteWdBcUVTUlFzUUUxdHdqTXFtc0Q5Wm9XSFpEd2o4SXRrU3JoY295UC1tZFFrcXFTNTQxU1A3TnMzTnVMckNFYkFVMnlBTE1xVWFIWDJlWkVaczVnVEZ5Rk1VM050RXd3?oc=5",
"source":"Google News: Nvidia",
"published":1796046300,
"score":0.0,
"coins":[],
"count":2,
"sources":[
"Google News: Nvidia"
],
"macro":false,
"big":false
},
{
"title":"Anthropic’s Amodei outlines five principles for frontier AI laws - Crypto Briefing",
"link":"https://news.google.com/rss/articles/CBMifEFVX3lxTE5UQW1pNTM3S2FaNVJFMmZBbHJVU0VKRGt6NXcxVmItcXp0cmxheGQtNmZEN0gwclpYdUFxcTVjcG1OV1pCT3NiajJKZENQNEJhTU9Pc3VKRzJRbWFkb2txeVYwS0lPZGdMcE14SUJaa2Y4Q2F1aDZXM2Z2MG8?oc=5",
"source":"Google News: crypto regulation",
"published":1796046257,
"score":0.0,
"coins":[],
"count":1,
"sources":[
"Google News: crypto regulation"
],
"macro":false,
"big":false
},
{
"title":"BitMine adds 7,640 ETH, pushing its stash to 6.09 million - Crypto Briefing",
"link":"https://news.google.com/rss/articles/CBMid0FVX3lxTE1lREVhTmFMSms2LVBOenZfQlpfdGt2OGFvUGhBbDFBSzRIbFpMYVIxaGNzZm1PbUVOYnZDbkpISnlfbHBXdnMzUHJ6eUppQ2FnTEJEbk8xTFZLQ0ZPc0ZRdEtSMUhjNTZ4aGhJWFAzeDFNSVIzWHVN?oc=5",
"source":"Google News: ethereum",
"published":1796046165,
"score":0.0,
"coins":[
"ETH"
],
"count":1,
"sources":[
"Google News: ethereum"
],
"macro":false,
"big":false
},
{
"title":"BitMine reports $10.9 billion in crypto and other holdings as of November 30 - Crypto Briefing",
"link":"https://news.google.com/rss/articles/CBMifkFVX3lxTE5WTzF1dWIwN2lNQng3X25JZWhldjltNXh5cVVFRENqTmtGLWNRVF9ZZ0puWlV5Mng1NHdIMDRDZHhrTGFsWTUtNmVuRC1xRENpLVI0Uno5NnE4QmJ5aG5vVUdhemVPZHdaZURxelFqMS1QZHY0cDZTSUVmSDMxQQ?oc=5",
"source":"Google News: ethereum",
"published":1796046107,
"score":0.0,
"coins":[],
"count":2,
"sources":[
"Google News: ethereum"
],
"macro":false,
"big":false
},
{
"title":"Nvidia Stock Edges Lower Ahead of Jensen Huang’s Congressional Hearings - Benzinga",
"link":"https://news.google.com/rss/articles/CBMiwAFBVV95cUxOcDlSSk1nc1c3WTFGWVk4QllTcVYyODBnZjNJaGtaMWRLYlFRcktVcGZWNTF1MXo4elJIOUxHLU1pMWJ6NVdSbjJJdG1lRnpLMFNkMlVra3hDRVlTMGxYWXJkRFdnWWJNamI0UHFza2c5Y2FadDlfbldDZ0ZrR2hCTDZZVnJjaHRvdXVzTU5KeDZfdmVQLXlER013QXVDVm9MTTYyUnNUZUhBNmpBMlN5T2tvSTdJbk54bjVrdmdrcDE?oc=5",
"source":"Google News: Nvidia",
"published":1796046023,
"score":-0.221,
"coins":[],
"count":1,
"sources":[
"Google News: Nvidia"
],
"macro":false,
"big":false
},
{
"title":"US futures rise as Nvidia’s Jensen Huang heads to the Hill - Daily Breeze",
"link":"https://news.google.com/rss/articles/CBMifkFVX3lxTE5oQ204dEJCRUtWWHEyaWpoTTNNc05pN2pLcjNvQUxiNGkxYTdEdXZ6aDRXWU92cmJFOWlMSndGelEzNm8zbUltdklXWUhIUmx4NDgzaVRfandxZDRHSlFwSi1tUmd5VzA0VmJSQlU4enRsOEVLWVZaODd1WnBxZw?oc=5",
"source":"Google News: Nvidia",
"published":1796045978,
"score":0.422,
"coins":[],
"count":2,
"sources":[
"Google News: Nvidia"
],
"macro":false,
"big":false
},
{
"title":"Kobeissi Doubts Unpublished Finding Affects Bitcoin or Ethereum Today",
"link":"https://thedefiant.io/news/security/kobeissi-doubts-unpublished-finding-affects-bitcoin-or-ethereum-today",
"source":"The Defiant",
"published":1796045946,
"score":0.0,
"coins":[
"BTC",
"ETH"
],
"count":2,
"sources":[
"Google News: bitcoin",
"The Defiant"
],
"macro":false,
"big":false
},
{
"title":"Strategy Buys $71.5M in Bitcoin as It Faces Removal From MCSI Stock Indexes - Yahoo Finance",
"link":"https://news.google.com/rss/articles/CBMilwFBVV95cUxOMlZZWVRFMzFSaDhCaE96NjRTYTZTS2Vuak1TTHJaLWRSWnVFVjh5UkQ0dktRX204aUJnanRhS1B1ZkpJRl9YN3RUQnlIYzhGb0VkNzZoM1JPXzkwOWZ2d2M2U04zcFRJTmdObDZ3X3lDMEZGa2ljWDFXMnlHWUZ0NmNYcWh2YWJCWmxsUlZGRjFCS1FTal9N?oc=5",
"source":"Google News: bitcoin",
"published":1796045879,
"score":0.409,
"coins":[
"BTC"
],
"count":4,
"sources":[
"Decrypt",
"Google News: bitcoin"
],
"macro":false,
"big":false
},
{
"title":"Bitmine Buys 7,640 More Ether, Pushing Holdings Above 6.09 Million ETH - bloomingbit",
"link":"https://news.google.com/rss/articles/CBMiVEFVX3lxTFBxTzJDRjVFaUo3ODItUWZqV3lmb3B0bG9ZY2FWT01zblFfZ09lUk1yMXVGb1J3dzI5RnpUS09aQkJ5WjRCaWI2LXE3RWMzdHBGSkFSZg?oc=5",
"source":"Google News: ethereum",
"published":1796045849,
"score":0.482,
"coins":[
"ETH"
],
"count":1,
"sources":[
"Google News: ethereum"
],
"macro":false,
"big":false
},
{
"title":"Bitcoin Below $60,000 as Gains Subside -- Update - Moomoo",
"link":"https://news.google.com/rss/articles/CBMikAFBVV95cUxQdUZYWVQ3YUpabGhyUkxVWG9INm9ZSnlTS2l5MlZCTzc5TnhmZGpWdDVGTU9jRlQ5cEtqcFp2aWR4QU0wdzFkMkE1SWhjT0ppX1pab1lxOFhfSW0wSk15UklTNzFCcnFTNUtYVTczdXNwTGhjY0thX09jWi1BcWxrWHpYYlJUM2V2MnNYMmc2WEU?oc=5",
"source":"Google News: bitcoin",
"published":1796045843,
"score":0.537,
"coins":[
"BTC"
],
"count":2,
"sources":[
"Google News: bitcoin"
],
"macro":false,
"big":false
},
{
"title":"TFLO ETF offers 3.7% yield, expected to rise wi... - Pluang",
"link":"https://news.google.com/rss/articles/CBMiogFBVV95cUxNY0RsS0xSalZhREVMaml4dmR5NmhpTlJhSTJ2MzJlY3FNd0pTZWlJbjRHanNIaUVHM3E4ekxSVnhwLUt3Q2M0OFBEYXpaMGNEZUstcngyNnR0NXRYUkotdFRzNEtOTHdMTGNCckNnaU5OSTdyRHVaN1RLb21raVVjYU5tOC1vYl90RUNCUGYta3k4cTFSUW8zdWxtTk1aczl4NGc?oc=5",
"source":"Google News: Fed rate",
"published":1796045713,
"score":0.422,
"coins":[],
"count":1,
"sources":[
"Google News: Fed rate"
],
"macro":false,
"big":true
},
{
"title":"Vitalik Buterin Urges Ethereum Developers to Give Glamsterdam More Time - CCN.com",
"link":"https://news.google.com/rss/articles/CBMiiwFBVV95cUxPS29WZHQ2Y3JOSEVrT05mbjhhV2xFTVdZM0dmNWFaWDJhbEJVaU80RWJUNHR3Z0dxdVN3Zkd1SWhaTk9abnF0cERpVG9WTjltWkRsa3pEZmtwZVdzZzVqUnlWOUg1YmxQT19PanlmcnRGYzhSb0ZzUkhtUzViOUxRaExnTnJyeHI5YU1J?oc=5",
"source":"Google News: ethereum",
"published":1796045668,
"score":0.0,
"coins":[
"ETH"
],
"count":1,
"sources":[
"Google News: ethereum"
],
"macro":false,
"big":false
},
{
"title":"Binance Empties Remaining Bitcoin From SAFU, Replaces It With $500 Million in USDC - bloomingbit",
"link":"https://news.google.com/rss/articles/CBMiVEFVX3lxTE5JNGZNRkwwQzNzcFA5R3FKVURWQjhXSVRNbHhJYUJWT0FabGRnb0lFY2xBSFdpMTBPZ0NIcHQwRzRVa3Z0X0dtMk9DNmo3RVlVSWJGcQ?oc=5",
"source":"Google News: bitcoin",
"published":1796045604,
"score":0.0,
"coins":[
"BTC"
],
"count":1,
"sources":[
"Google News: bitcoin"
],
"macro":false,
"big":false
},
{
"title":"Bitmine reports 6.09 million ETH holdings valued at $10.9 billion - StreetInsider",
"link":"https://news.google.com/rss/articles/CBMixAFBVV95cUxNNVdZRWhBVGQzT0FpRnF4OGxfSklvX0Nva1V2M1ZzYTRGRkN0M2ttX2FUUldHZnhQUG1zWVVBV1pvUnF3R1M5VkJ0WHJhUHZiRm03TGE5NW1RRHNEZng2T1B2cTZoMFlJR01ZTy1vUnFsZldnQWF2ZENzTkJOTGVNSDFUaF9BVndtWGpuNGhPNVVaZDQ0YWt3VEtZXzluRGdWVWZ2QnVpNTNDbmo5Q0JPaGpmRlJhYktmeHVreVAwVW8zVDlH?oc=5",
"source":"Google News: ethereum",
"published":1796045597,
"score":0.0,
"coins":[
"ETH"
],
"count":1,
"sources":[
"Google News: ethereum"
],
"macro":false,
"big":false
},
{
"title":"Crypto Market November Review and Outlook: Bitcoin Defends $60,000 Mark as Market Eyes December Fed Rate Decision - TradingKey",
"link":"https://news.google.com/rss/articles/CBMiuAFBVV95cUxQT3lwdkFlZWpxXzI0VWJ6VnAwRG5ROHRaLXJMWVVWMzNrckYydG1RYnItT09aa1gyNmNJZ0Rpdmw3azNPanpZeThXbDJ6ZWJnZnIzM0huMlRLdzFVck1oUWo0ZGJUN1VLLTl4Zi1qS1BtWi1WWTY3M2l5b01MYnlWcm5FZjNZSW4xZWwzWmVJb1N5aTNTSzFBTFNmNS15UVlxVjViMDJ2dU1GZ2dfa2JyTnZfRXBobmp2?oc=5",
"source":"Google News: ethereum",
"published":1796045559,
"score":0.0,
"coins":[
"BTC"
],
"count":1,
"sources":[
"Google News: ethereum"
],
"macro":true,
"big":false
},
{
"title":"Bitcoin outlook: What could move BTC after a bruising November? - FXStreet",
"link":"https://news.google.com/rss/articles/CBMivgFBVV95cUxOZE5uOGtYMlI4Q3ZycmNPTW9WQmNzV3VwU1pGaXpTXzJ0RzZZYzd6bm92QWFYU1dONHBlcDZhQkpETkQxTU54ajNfMkp1dEVFYWFuMUttQjRpeU9RbEVyTzNXRzk2bm5QeFIzekhwamRPU1BpcS0yaWxzTUhRMjl3eEx1bEdPUnZ2TVhkN0JLb3JBV3hZQUljZko3cjl6V0JDb08wTUdJbXI1UUJGZ2R0NldRT3FnT24wNjVELXln?oc=5",
"source":"Google News: bitcoin",
"published":1796045463,
"score":0.0,
"coins":[
"BTC"
],
"count":1,
"sources":[
"Google News: bitcoin"
],
"macro":false,
"big":false
},
{
"title":"Binance Wallet Adds Bitwise’s Leveraged Credit Vault",
"link":"https://thedefiant.io/converge/defi/binance-wallet-adds-bitwise-s-leveraged-credit-vault",
"source":"The Defiant",
"published":1796045424,
"score":0.0,
"coins":[],
"count":1,
"sources":[
"The Defiant"
],
"macro":false,
"big":false
},
{
"title":"Bitmine Immersion Technologies (BMNR) Announces ETH Holdings Reach 6.09 Million Tokens, and Total Crypto and Total Cash & Marketable Securities Holdings of $10.9 Billion – Company Announcement - FT.com - Financial Times",
"link":"https://news.google.com/rss/articles/CBMilgFBVV95cUxPYzcxVFdIdnNQczFHMjNHVHBRejlIQUxYYnlXalhNaVoxc3h6VzNvbmd4djN5QTd5ZWJGTUZERm9VUFJnbGdVa3UtWmhiSHhRZ0VIY0NFUHlQTWoxY3k2NDVoSkxrQ0lPTEF1T0VHQXhRVzlFS0VyblBUbktlb25BYmIwTkJCWVdNaGZNdkZDVVo4ckJYcFE?oc=5",
"source":"Google News: ethereum",
"published":1796045400,
"score":0.0,
"coins":[
"ETH"
],
"count":2,
"sources":[
"Google News: ethereum"
],
"macro":false,
"big":false
},
{
"title":"Bitcoin News | Bitcoin Holds Near $59,000 as Traders Eye $61,000–$62,000 Breakout Level - Binance",
"link":"https://news.google.com/rss/articles/CBMiZEFVX3lxTE5BUTMwVGhpV2NDeE1EcUltQ0RleHFRQmFTa29YZEd2ajFBdWV5aTRMbkdMSDRHRUtYTXNpdHBaQXNJODR0MzUzT2gyQUlkUnBaTmlYRXNvNDF1Z3B6N0J3cDY1ZUc?oc=5",
"source":"Google News: bitcoin",
"published":1796045165,
"score":0.716,
"coins":[
"BTC"
],
"count":1,
"sources":[
"Google News: bitcoin"
],
"macro":false,
"big":false
},
{
"title":"Homebuilder Hovnanian Faces Earnings Test as Fed Eyes Hike - 24/7 Wall St.",
"link":"https://news.google.com/rss/articles/CBMipAFBVV95cUxONGl6TWs1VVE2Rmpmb24wNnVqTmlEM2dGNHRzLXpubldIUUZvMmNfeTEtWkZtZVhjaDBjWXhnZVBCUFg0aHgxTWZKb3dmQ2wzYXdWY1NzSlVaMzlia3BjQWlEMjZYWkVJYmRtdFhGc0xqOUFwalJxTVhvN0JkS3gyUnVFQVRQLWtWTV85R3ZYSzJIWWJWQW95N0F5VzhnenY5MG92UA?oc=5",
"source":"Google News: Fed rate",
"published":1796045100,
"score":0.0,
"coins":[],
"count":1,
"sources":[
"Google News: Fed rate"
],
"macro":true,
"big":false
},
{
"title":"Global X Ethereum Covered Call ETF cuts weekly dividend to $0.1296, payable Dec 3 - Pluang",
"link":"https://news.google.com/rss/articles/CBMioAFBVV95cUxQWks3eFFKY2k2MW9LSjZNSkp0M05ObVVac043U2RQVUExOG5ZM3B2R2hmbkRMTUt2bkVDallWT3FrMmdDMG5VWWlrZk1fZVRXOXNCeDJmeXZrbWczVXhHMG9RY3ZaXzhScVlHNG02ZWdlNTJ0N0t2M0duN2FPRGk3ZkFEdEtZa1l0Qi1rbHNkZ2VIWmpLajRZTTcwaVMyNWxa?oc=5",
"source":"Google News: ethereum",
"published":1796045066,
"score":0.0,
"coins":[
"ETH"
],
"count":1,
"sources":[
"Google News: ethereum"
],
"macro":false,
"big":false
},
{
"title":"Bitcoin put/call ratio climbs to highest levels since May 2021 - PrimeXBT",
"link":"https://news.google.com/rss/articles/CBMikwFBVV95cUxOazJIbDBGM3VUcE1YNEtEc0dtZDRyZkp6cDhsbWcyVk1EZTE0eXFFZjFUZFE4dVJCQmxjSmRPbE1KN1BmUW1JQWdqQ1lpOTdxVEY3SFBwSFhlX1pqbVB4eG51aXN1Q0QwUk1FdjhjcnA5SDYxcjBRYlNjU1BKX0VTM05MdVJVUUZkM2FZUGcwYkFaYmM?oc=5",
"source":"Google News: bitcoin",
"published":1796045053,
"score":0.318,
"coins":[
"BTC"
],
"count":2,
"sources":[
"Google News: bitcoin"
],
"macro":false,
"big":false
},
{
"title":"Strive adds 48 Bitcoin, lifting treasury to 43,452 BTC - Crypto Briefing",
"link":"https://news.google.com/rss/articles/CBMibEFVX3lxTE1kX2Mybng1VTJFckhFTjN1MllrNFdfMjVIQ2RYLXp2cjlrY3hzNmp0NVFoUUR4eFRZWHdlSG0yeVZfUTRaNmx2cWg4V1c4ZXZONjRsc0phdWJqR20yVVVia2JMbncxUlBDb3ZzaA?oc=5",
"source":"Google News: bitcoin",
"published":1796044969,
"score":0.0,
"coins":[
"BTC"
],
"count":1,
"sources":[
"Google News: bitcoin"
],
"macro":false,
"big":false
},
{
"title":"Nvidia Has Plunged 37% From its Peak. Here's What Warren Buffett's Investing History Suggests You Should Do. - The Motley Fool",
"link":"https://news.google.com/rss/articles/CBMi4gFBVV95cUxPa0pSU2xQaEZGWTFBbjR5bDlzMnFHdS1fdXhidU8tR3dxQ2VTaFp6eUQ4LVFWLWMwbllHR29oU0lYNmpybUhlSjl3b2tQVm13RER1VDREYlJkc2lJRXVON095M0xHTHBpSlJNZFBTRkMwUElnV1hKcHNEN1RvM2VvNmlqNk40SmZlY2NsQU5RMlJwbU1OckpReGc2VW5NaEZHYk85bzJ5VVRRUVA5QTF6LXpKYmkwTC1iTmpydDZjc3lJZlZacjNnUlBSbGhIaGM3MktCUVpuaHJpTmRLRmE0bzVn?oc=5",
"source":"Google News: Nvidia",
"published":1796044502,
"score":0.0,
"coins":[],
"count":1,
"sources":[
"Google News: Nvidia"
],
"macro":false,
"big":false
},
{
"title":"Current price of Ethereum for Nov. 30, 2026 - Fortune",
"link":"https://news.google.com/rss/articles/CBMiaEFVX3lxTFBxWC1aNkFJbVYwNF9pQ2NzQ2N2ZG9CdFRoRTRvWElIXzJIelJINDJGcnVCYzlld3JLbTJ6ZGFERFFGODJtNDN1X25zZjNIQnpPdTVfQkNIWlM5TEVVZFc1bU1OU0pvU0lB?oc=5",
"source":"Google News: ethereum",
"published":1796044500,
"score":0.0,
"coins":[
"BTC",
"ETH"
],
"count":2,
"sources":[
"Google News: bitcoin",
"Google News: ethereum"
],
"macro":false,
"big":false
},
{
"title":"Binance's emergency fund is out of bitcoin, months after buying 15,000 BTC",
"link":"https://www.coindesk.com/markets/2026/11/30/binance-s-emergency-fund-is-out-of-bitcoin-nine-months-after-buying-15-000-btc",
"source":"CoinDesk",
"published":1796044294,
"score":0.0,
"coins":[
"BTC"
],
"count":2,
"sources":[
"CoinDesk",
"Google News: bitcoin"
],
"macro":false,
"big":false
},
{
"title":"DBV Technologies Stock Decline Hits Key Support Levels - The Cryptonomist",
"link":"https://news.google.com/rss/articles/CBMieEFVX3lxTE1Xem15Sm5jYTNRUDRoMFJ2Y1FhUDQ3VlVoUmQ4amhtTW9URUh5X0RTc1Y1RGY2YnBrLWpZajBGTUJaaTRUMU9hOWx6WUN0ME5YZzRYQkNOaGNhTUtZTHFUNUwxTnZBT0ZaTmljT01hVmlHcG1VLUZULQ?oc=5",
"source":"Google News: crypto regulation",
"published":1796044218,
"score":-0.482,
"coins":[],
"count":1,
"sources":[
"Google News: crypto regulation"
],
"macro":false,
"big":false
},
{
"title":"Tom Lee Says 2027 Has The ‘Best Odds Of A Double-Digit Gain’ For S&P 500 Since 2023, Sees 20% Rally Next Year - TradingView",
"link":"https://news.google.com/rss/articles/CBMi-gFBVV95cUxNOURYSDBHOEEybGtqSFpaX0llSFFoRXlmNWl3ZkV3LXNKU2JTeHJwUlJiQlRFcGh2ZkFHSTBjZ1BwSkRrWU0wNUpfcGdWM2pkLU9nMFM5d2V1SWxNZWZMSHRHT3lKNmhEZENESFVtMndFaS11M0tTckFOUHZsZGk5MjBXR0tRTGdRaldKYXZ3b0hzY1NWVGVFOUJKS2ViMERHUmxVTTZ0SFlSVzNheTFja0lOQTlWTGtYZkVfWFVmOWkwRVBmejFOYUNqRmg5aFAtdE1CM3RnN3hCcDlfR0Jia0lra250WnJfS1VzWDhvY0pmZGZXMzZ3YUJR?oc=5",
"source":"Google News: Nvidia",
"published":1796044204,
"score":0.782,
"coins":[],
"count":1,
"sources":[
"Google News: Nvidia"
],
"macro":false,
"big":false
},
{
"title":"Compare Today’s Refinance Rates - Forbes",
"link":"https://news.google.com/rss/articles/CBMidkFVX3lxTE9ERXVoRmdrMnFCZHB0cDEwZlUwRDZCTmdQYUVURFplYm5SVFJyU25UbkItZXkwZnpDd1I5NVJKMGNxMnJaaHRpMHVtLWZwNGpIV213dWRTMnJXdVgyWEEtTmhhSVVKUWdQdmxBYUVMNHMxb25oNUE?oc=5",
"source":"Google News: Fed rate",
"published":1796044200,
"score":0.0,
"coins":[],
"count":1,
"sources":[
"Google News: Fed rate"
],
"macro":false,
"big":false
},
{
"title":"US Dollar Near 20-Month High Amid AI Rally and Fed Rate Hike Bets - KuCoin",
"link":"https://news.google.com/rss/articles/CBMioAFBVV95cUxNUXllcTJVejhFOUI4aTVzX0dGLTA5ZGRIRWNnSmxRX1l2eUdaSjFMeG80aEpCM2ozazlWaWJFaWpKR1NBOHFIRzRUSXN1Si1lVDNic0JZM1h3NjFOc2tSelVxYk1yWW56RG53SWJxMGlSaGY2Zzl1OXZEb3hVc3JORXFvYmxqMEJGYUZtdnhJdG5XcFJVRVJFM29QTXcxN29F?oc=5",
"source":"Google News: Fed rate",
"published":1796044199,
"score":-0.149,
"coins":[],
"count":2,
"sources":[
"Google News: Fed rate"
],
"macro":true,
"big":false
},
{
"title":"Michael Saylor's Strategy adds another $71.5 million worth of bitcoin as paper losses remain in the billions - The Block",
"link":"https://news.google.com/rss/articles/CBMiwgFBVV95cUxQNlQ0bm9aRUZPN1hfVDBEelNWWDBqZnRSbXZXOW52SGU1VWxGODM4dklZeExnUnBrSmFOaUg2UWpjSXFEai1NcW1qZHVib2k4YkdjZjUzd0gzV1A5YXBzSW5Wb0dINEtsQ055YnBvZXZHRjdTTUFyRVlJOFRiQjZ4U1QxLVFIMXQxYzRCcmpielpvdGVHNXJMM3kweVFuM0RDOFJidHJuaHlTSl9mNHZtYVVlV0FQOUh3Z0hqMVRobU5nQQ?oc=5",
"source":"Google News: bitcoin",
"published":1796044140,
"score":-0.482,
"coins":[
"BTC"
],
"count":2,
"sources":[
"Google News: bitcoin",
"The Block"
],
"macro":false,
"big":false
},
{
"title":"Binance add trading in over 1,000 Hong Kong-listed stocks and ETFs",
"link":"https://cointelegraph.com/news/binance-launch-1000-hong-kong-tokenized-stocks-etfs?utm_source=rss_feed&utm_medium=rss&utm_campaign=rss_partner_inbound",
"source":"Cointelegraph",
"published":1796044030,
"score":0.0,
"coins":[],
"count":1,
"sources":[
"Cointelegraph"
],
"macro":false,
"big":false
},
{
"title":"Morning Minute: AI Encryption Panic—Real or FUD?",
"link":"https://decrypt.co/384245/morning-minute-ai-encryption-panic-real-or-fud",
"source":"Decrypt",
"published":1796043945,
"score":-0.678,
"coins":[],
"count":1,
"sources":[
"Decrypt"
],
"macro":false,
"big":false
},
{
"title":"Ethereum Hangs on $1,540 as Liquidation Map Points to $1,350 Floor - BigGo Finance",
"link":"https://news.google.com/rss/articles/CBMidkFVX3lxTFBhWWI0MUd0SWdCYmhFS2hoSUQ4ZzFtcUtSTGsteDRRamt0ZHVnbUVzYlY3MnBUZ25tbThRT1A5bkwyMW1XVzJLcFJnNEEwQjlPNXBnQVVrLXQ5dU1EcWdCTzJrMjZQXzZmNGRNbE41ZE5BQXdENUE?oc=5",
"source":"Google News: ethereum",
"published":1796043900,
"score":-0.716,
"coins":[
"ETH"
],
"count":1,
"sources":[
"Google News: ethereum"
],
"macro":false,
"big":true
},
{
"title":"DWF Labs Reports $9.3 Billion Stablecoin Card Spend As Private Crypto Funding Falls 7% - OneBullEx",
"link":"https://news.google.com/rss/articles/CBMiwgFBVV95cUxOZnJuampIRmhSQkZkVU9DNkM5Mk5UQ1lnSHF0T1pEdHJnQk9MTm9iTXhESmVzbGp5R3dhcjFWRFA0VDg5MTJTcE1wUTVmZGxnSTNuQTRiSk5sOTJDckdpbW9sUW1acGdVTnQxRVF6LW9LNXZOV1BkbW5POXhTQURaRlhZNk5yck5GcFhPbS1uMnJkYlMzSDJ3eng3cVd6dTdOZTRzUnV2TFNDYzZueHJPM2JZWW5Hc3BXY0g3Wk1yWVExdw?oc=5",
"source":"Google News: crypto regulation",
"published":1796043898,
"score":-0.537,
"coins":[],
"count":1,
"sources":[
"Google News: crypto regulation"
],
"macro":false,
"big":false
},
{
"title":"Strategy purchases 1,195 Bitcoin, extending its long-running buying streak - Crypto Briefing",
"link":"https://news.google.com/rss/articles/CBMia0FVX3lxTFBYM0V4NGQ1RG1UeHJWYmR3d3VyOFFmaEQ0NUFkOUxOaFAwYXRiem1qbWI5Mmd0QmtPbUFmZW9EeG45b2wzWkhtTWRKeTRVY3dJQzJoOVF1VnBqWkJfMnE2SkptZmR6a1l3Y0Ew?oc=5",
"source":"Google News: bitcoin",
"published":1796043869,
"score":0.0,
"coins":[
"BTC"
],
"count":1,
"sources":[
"Google News: bitcoin"
],
"macro":false,
"big":false
},
{
"title":"Strategy buys 1,195 Bitcoin ahead of MSCI index exclusion - Crypto Briefing",
"link":"https://news.google.com/rss/articles/CBMijAFBVV95cUxPYW5hWHB3RFIweG52SFlKdTlKellPQUIwLU1rU25WaWdIM0ZRc3I1ZTFDeG5hc09aZUlqcWtTaWZCOWpGR2lFaDd4ZWFuTFBmVzBRQThCam5qdG9fZ0MtNDlXaUJGeEhmOHI0Nk1tTHhsekUyVWRXZnRhQlN1STJ5X0tGWHhpXzJuUW5SQg?oc=5",
"source":"Google News: bitcoin",
"published":1796043815,
"score":0.475,
"coins":[
"BTC"
],
"count":3,
"sources":[
"Cointelegraph",
"Google News: bitcoin"
],
"macro":false,
"big":false
},
{
"title":"Strategy sells common stock and buys bitcoin in weekly update - Investing.com",
"link":"https://news.google.com/rss/articles/CBMixAFBVV95cUxQUmtHZU4yNVFnMVd6UmkwTzdneEJVaFNUN0dSekVaUHBKLTV2TENnU25qa3cyZkZ0WkVaZHBlTDlZYnJoNFd4MFhKQmZscEV4cVVOWnZteGtGLWRtU2JCWnMtVUY4cXBkaW4tc3lSWDlRcnNzdVpqWDU2SjgtTl9CRHFIVEk1Y0F1bTdsQU1fWVBpNzVMV3ItdGdTQWpFNWFnRjFXQnczVzFoNHBsa3EySk5LRHByTW90RHNXZG5ndUZWRjJC?oc=5",
"source":"Google News: bitcoin",
"published":1796043784,
"score":0.409,
"coins":[
"BTC"
],
"count":2,
"sources":[
"Google News: bitcoin",
"Investing.com krypto"
],
"macro":false,
"big":false
},
{
"title":"Strategy Buys 1,195 Bitcoin, Repurchases $227.1 Million of STRC - TradingView",
"link":"https://news.google.com/rss/articles/CBMiwAFBVV95cUxNTlVxcWhjaDRQQXBPN2VrUk1oaktXU0JfYXpJb2tOSV9Fc0YyTUhfb2h4dXVYVlhmekxWSzBIV0FDOEF6ZlF5YWpPWE90TExadDZncXg2ZnVBUXBhQ2dIVS1DLW1DZDAyWTNqdk5GNGZ6cTBjekpBamQxaEZtNFZnZGcteUZxX0RVajRFMjJldE4xQVBGN21taHN6azZjajkyUUZYbHlBRFJoS3liemdhenpxbUdWWVFxNFU0Y3JsOXQ?oc=5",
"source":"Google News: bitcoin",
"published":1796043784,
"score":0.241,
"coins":[
"BTC"
],
"count":2,
"sources":[
"Google News: bitcoin"
],
"macro":false,
"big":false
},
{
"title":"Hackers Move Remaining Liquid Bitcoin Through CoinJoin - ForkLog",
"link":"https://news.google.com/rss/articles/CBMihAFBVV95cUxNZVhlQkhSbFFQbHhGZnpBLWstZmNSRmpGaDNOY3pQeG4wc0JTMkF0MzhEV3lMSFZLazZON3ZvdnBxQmJDdGxJcGFvYlYtVU5NR2d2eWVKSzBCN3VFV081eWFocDR3Wlp2SDdwZ2xyRzZXV3VzclhwVE9qQnkxbUIzbExDd3o?oc=5",
"source":"Google News: bitcoin",
"published":1796043780,
"score":0.0,
"coins":[
"BTC"
],
"count":1,
"sources":[
"Google News: bitcoin"
],
"macro":false,
"big":false
},
{
"title":"November Earthquake in Cryptocurrency ETFs: Bitcoin and Ethereum See an Exodus, but XRP Takes a Different Turn! - Cryptonews.net",
"link":"https://news.google.com/rss/articles/CBMiWEFVX3lxTE9qblA1ZzBibUtmRElKWmZJVGlweXp5c3hyb0ZObDJrN2x0V19ndU1paHkwQTg1LWNmVkV4QlJwX0tJWU5SY0xTVHYteTVXTF9uaTNsQXpxS0Y?oc=5",
"source":"Google News: ethereum",
"published":1796043779,
"score":0.0,
"coins":[
"BTC",
"ETH",
"XRP"
],
"count":1,
"sources":[
"Google News: ethereum"
],
"macro":false,
"big":false
},
{
"title":"Russia’s Central Bank Suspends Crypto Purchases for Some Nonresidents - www.tokenpost.com",
"link":"https://news.google.com/rss/articles/CBMiW0FVX3lxTE5XWThRMTk5NFAySWYxS3pUc0dOeV9QeEx1bzhaelREaDRnbzdzSjY2TTNlNzRSUnVOa3NiUUdZWmQ3ZExUZmFiU09wMzRkUGdSa2RmNHpKTFZYQTA?oc=5",
"source":"Google News: crypto regulation",
"published":1796043684,
"score":-0.809,
"coins":[],
"count":1,
"sources":[
"Google News: crypto regulation"
],
"macro":false,
"big":false
},
{
"title":"Will Flare’s FXRP update change how holders get their XRP back?",
"link":"https://cryptoslate.com/will-flares-fxrp-update-change-how-holders-get-their-xrp-back/",
"source":"CryptoSlate",
"published":1796043629,
"score":0.0,
"coins":[
"XRP"
],
"count":1,
"sources":[
"CryptoSlate"
],
"macro":false,
"big":false
},
{
"title":"Strategy Buys 1,195 More Bitcoin - bloomingbit",
"link":"https://news.google.com/rss/articles/CBMiVEFVX3lxTE5lYXVMSnJuQVVWOG45YXZfc0pSSHBheU45emFrQVlCdEJEb1NCclBodE40d1pfMnNyS3JZcXhLT0RHSEhfUnNyeE04eHZWQl9QQ0YxdA?oc=5",
"source":"Google News: bitcoin",
"published":1796043595,
"score":0.482,
"coins":[
"BTC"
],
"count":1,
"sources":[
"Google News: bitcoin"
],
"macro":false,
"big":false
},
{
"title":"Researcher Claims Classical Attack on a Narrow Form of LWE",
"link":"https://thedefiant.io/news/security/researcher-claims-classical-attack-on-a-narrow-form-of-lwe",
"source":"The Defiant",
"published":1796043542,
"score":0.0,
"coins":[],
"count":1,
"sources":[
"The Defiant"
],
"macro":false,
"big":false
},
{
"title":"Nasdaq 100: Can Buyers Extend the Rebound as Fed and AI Risks Linger? - FXEmpire",
"link":"https://news.google.com/rss/articles/CBMiugFBVV95cUxPN3E3QW5FU0RrUU92elFXR2s1N19FSHdCVklUWGFUaHRnUk0yT3djUHVPdEJGbVZxaXQ0NFd0cUx3VGZoQVY3Qlp1ODhFUkhEMXd0c1dhT2JYSkRfTjA2Z2dtdXg1a3RfWnVpeGVHc3dRMnJoZWplZzBpLWotbm9hVXhvX0hQTWdHRWZ4LXFydmZVVkJIQWJUenJfZmpwM2VkRDBQV01wV2xRYkhjZ1lJVmNoU1VDUDRmckE?oc=5",
"source":"Google News: Fed rate",
"published":1796043212,
"score":0.635,
"coins":[],
"count":1,
"sources":[
"Google News: Fed rate"
],
"macro":true,
"big":false
},
{
"title":"US Dollar: Fed hike bets support year-end strength - MUFG - FXStreet",
"link":"https://news.google.com/rss/articles/CBMingFBVV95cUxNemFqMXUxcmcwdGs0RUR4TFB0OW5uakZsZ3NnWUZSU2loQm1PRjZ3T0hlLUtiTkZ0Zm0tVTFfMmpWZlRyQ0tiMXNaNUVCLURuck1rUGx2bzNIQXRIcHVMVV84OFFRZ3BUbDY2RUhvX2VRZnJoUGFQM3h3aUNyX0dHME05MTc2bWQ3eWl5ME44aThDYXZ4dzU4ckFOMFZ0UQ?oc=5",
"source":"Google News: Fed rate",
"published":1796043131,
"score":0.0,
"coins":[],
"count":2,
"sources":[
"Google News: Fed rate"
],
"macro":true,
"big":false
},
{
"title":"Bitcoin’s Weak November Leaves December Exposed - Bitfinex",
"link":"https://news.google.com/rss/articles/CBMikgFBVV95cUxQVVFuNlljMmxqZmpkbWQwMi03THpfSGhhOEJEaUp2VHNvLWJvVDJpbGpWZlFKdnRfencxNF9QcWcyQ3VNd0dJbzFMUHJaVEJESDcxZ2NSUHVYU09lcXNTZFV4OFVnV3FuakhYam5Wdlh5SG1MaGRjQVFlY29HVHNOaVdKSUhpQUtWNlVHNm03ZHJsQQ?oc=5",
"source":"Google News: bitcoin",
"published":1796043047,
"score":-0.422,
"coins":[
"BTC"
],
"count":1,
"sources":[
"Google News: bitcoin"
],
"macro":false,
"big":false
},
{
"title":"Yaki: Nvidia's stock will be impacted, if Jensen pleads the 5th - CNBC",
"link":"https://news.google.com/rss/articles/CBMipgFBVV95cUxPRTFoZ05SeEFMbU9mdFRBdGNHOE5KS00tb0dsLTI2eUIzQVZ1d3lXSW1jbnJrLU5tNmd3RnMyNFc4MnR2dVhwWnprd0hFYkl3ZmlFVUY0cV80UEpXNnZ0QVN3dTVKODZwdmJSLWpreEVGemd4U3NZd2tuczRscDIyMnd3d0NnanpFb3pXYVJlSTUzTlJQakw3SlUtcE50RVJzU0JsdjBR?oc=5",
"source":"Google News: Nvidia",
"published":1796043041,
"score":0.0,
"coins":[],
"count":1,
"sources":[
"Google News: Nvidia"
],
"macro":false,
"big":false
},
{
"title":"DeFi Basics",
"link":"https://www.theblock.co/learn/defi/defi-basics-444901",
"source":"The Block",
"published":1796042897,
"score":0.0,
"coins":[],
"count":1,
"sources":[
"The Block"
],
"macro":false,
"big":false
},
{
"title":"USDC and USD1 lead crypto inflows; BNB sees not... - Pluang",
"link":"https://news.google.com/rss/articles/CBMihwFBVV95cUxNMDh2U3A4emdjbmhzMG9peXpweW9lQVZPaVVBUE5oWTNDVjZYZVV2TjdSWGw1d3JjR3pNMFZyaUlmaEtzSzlmbHNCaElPemNBNm50SzN6eHpFZ2lfcWd2VkRIWURXVm9LOWViamlLOVpwQkhTTHoxV2piNTBlckpJUXlvcW90SEk?oc=5",
"source":"Google News: ethereum",
"published":1796042704,
"score":0.716,
"coins":[
"BNB"
],
"count":1,
"sources":[
"Google News: ethereum"
],
"macro":false,
"big":false
},
{
"title":"Russia 2026 Crypto Rules Restrict Unfriendly Non-Residents While Licensed Domestic Trading Opens - OneBullEx",
"link":"https://news.google.com/rss/articles/CBMi0gFBVV95cUxObWlfYXRTaC1FdHN2SmNfU3NYczZfOThTcWwwam9QY00wa2NBMVFLZWRPX2RXaGd1RTRENk5Sc3o1REM3YnUwVFI2ZWJJbDIzNE1OV1I4SVdSQXpXcXdoblNWd1pSSTllVTg1R1ZDMUVOc2hUNy1xZldoYWNyc3hRS1Q4VG51Nll6RGozUGcwbXVpZXc0WHpUVGt4Y2pNR2prNnVHakJLR2tWaUthQWhQQXZOMmFYOGI4QndlNmVOdlppQWJVT1U1bGhXb3Z5SEtwY3c?oc=5",
"source":"Google News: crypto regulation",
"published":1796042689,
"score":0.0,
"coins":[],
"count":1,
"sources":[
"Google News: crypto regulation"
],
"macro":false,
"big":false
},
{
"title":"SpaceX, Tesla close in on merger deal that could consolidate 30,221 Bitcoin under one company - Crypto News",
"link":"https://news.google.com/rss/articles/CBMicEFVX3lxTE1WeUttR1lMdU9kVXBLenpZdUtqWXZaTWxWV25rRFA0X0JEUC1hcm1ESDFhc2t0ZVZlMXhyZHhrY3J5WFlmVXFHODJTQnprdlRHbDJrSm95YXVKWVhSSlR3aEQ1RVJHenRUdmJiRVlGdl8?oc=5",
"source":"Google News: bitcoin",
"published":1796042400,
"score":0.0,
"coins":[
"BTC"
],
"count":1,
"sources":[
"Google News: bitcoin"
],
"macro":false,
"big":false
},
{
"title":"AI Stocks Celebrate as ChatGPT Turns 4. The Party Could Get Messy. - Barron's",
"link":"https://news.google.com/rss/articles/CBMigAFBVV95cUxQMF94MzFuRFB1S2FnZWdWUHBpaFJrMGRDTG5Ub00yWUV3WHgtOFBtb1NJZHJheTZlMWtHNkp1eEhFUTc4WF9RYzhPZ3ZHVU93bVI5TENhN29oR215aVdYTnpIRjMxa3Y5YXlqeG1BNTVlWFZhYm5oQjhDVXNXNm1XUw?oc=5",
"source":"Google News: Nvidia",
"published":1796042340,
"score":0.0,
"coins":[],
"count":1,
"sources":[
"Google News: Nvidia"
],
"macro":false,
"big":false
},
{
"title":"Strategy’s MSCI index exit may weigh on bitcoin’s price",
"link":"https://www.coindesk.com/daybook-us/2026/11/30/strategy-s-msci-index-exit-may-weigh-on-bitcoin-s-price",
"source":"CoinDesk",
"published":1796042267,
"score":0.0,
"coins":[
"BTC"
],
"count":1,
"sources":[
"CoinDesk"
],
"macro":false,
"big":false
},
{
"title":"Strategy’s (MSTR) exit from MSCI equity indexes may weigh on bitcoin’s price: Crypto Daily - CoinDesk",
"link":"https://news.google.com/rss/articles/CBMipAFBVV95cUxNMWlmMGN2T2JvU0hYamNkMWVsZjJOX2RLRnFCaVFvVzdTRW05ZXd4cHNpSlRnN0FTY3pzc3VIRkFRVmExYU9IdDBQZ2lnN3FtNjRza0NsTzc5UUJmM04xQjdOYmkydElpZnZmS29hX2Vual8yQXdHdFhlVjJYTUlZOERwOFo3b2tvLU04RGVqNUpzcWl1M1lERHM4TjZBMEtOQW9rbQ?oc=5",
"source":"Google News: bitcoin",
"published":1796042267,
"score":0.0,
"coins":[
"BTC"
],
"count":1,
"sources":[
"Google News: bitcoin"
],
"macro":false,
"big":false
},
{
"title":"5 Things You Need to Know About Monday’s Markets - Investopedia",
"link":"https://news.google.com/rss/articles/CBMijAFBVV95cUxPNWcybnYyaVFuNVBrQUQtLTY0Vld0Z3pMNW1GY3B1T0NVM1F0cmVuc3ZJdGNzdTA4VG9obVVXdE43V0Zsd1FOVnkwUXZPVFZ5bElBT2toNjlKN2NkdjVKNG5MVzNZRXM2ZzZrU1IzZjhUeWtiY05SaFFORzNCeW1nSlFaR1BxUWJHbnk4Xw?oc=5",
"source":"Google News: Nvidia",
"published":1796042229,
"score":0.0,
"coins":[],
"count":1,
"sources":[
"Google News: Nvidia"
],
"macro":false,
"big":false
},
{
"title":"Russia Extends Foreign-Exchange and Crypto Limits Through Dec. 7 - www.tokenpost.com",
"link":"https://news.google.com/rss/articles/CBMiW0FVX3lxTE9KNmUyenJGQ0ZrcmxpYXBYdUxjR2VvRmJhamRYWVpXS0lMN1JSNmQybGowb3ctcF9zNU9XMUJEd0hlZXhzalFrV2pKOGFKY0pvdzViMVEzUmNYOEk?oc=5",
"source":"Google News: crypto regulation",
"published":1796042063,
"score":0.0,
"coins":[],
"count":1,
"sources":[
"Google News: crypto regulation"
],
"macro":false,
"big":false
},
{
"title":"Bitcoin Price Prediction: Will BTC Hit $100K In Q1 2027? - Coinpedia",
"link":"https://news.google.com/rss/articles/CBMimAFBVV95cUxQTkZ0S0Jid3lGS3BYTGpNMmJMM3lzT3VhVFp3LU5nQU9OZm96M0JDUzZGNVdGX3pyUXVORzA1LXpGdXVCOFdrWmxCZERxRzJuQk1tMlBma3NXbkM3ckZTaUJEcEpMNGdOb3Vxa01uSktYQVhEdzdaT2Nwb25QZW41eFk1SVRfVjJkWGZBaEx2N0xTaUtaRUVyYtIBngFBVV95cUxNQlkxVGVMNGhvV0F2RjdwMWFUek03Mlk3Z2RmMEI3ckt4XzdJZkh2ekY2cXM4aUFPZ0FKbzVyNnhoRUEtSmVyQUtWWTBZTVJLNVhqNjVZT3VoZi1yUFBkYloyMUZMczZyTC1BSWJkUjBrWUhsSTJFenVaMnJFd3RJNEtxdmUxTlB5UEpRMmphOE5RWHVnSlVlQUlwVGpDQQ?oc=5",
"source":"Google News: bitcoin",
"published":1796042050,
"score":0.0,
"coins":[
"BTC"
],
"count":2,
"sources":[
"Google News: bitcoin",
"Google News: crypto regulation"
],
"macro":false,
"big":false
},
{
"title":"US Dollar: Jobs data to sustain Fed hike bets – ING | FXStreet - شبكة تواصل الإخبارية",
"link":"https://news.google.com/rss/articles/CBMiU0FVX3lxTE1vcUR3UW0xYk43N2YwTS1aWlgtUUQ2cUp3ekZ3ZUFvWm5TeTZHT3EwcDFDWTJKMXFndzcxcjBDdnZqdkl0Zk9KSjZINXZONEt5NDVr?oc=5",
"source":"Google News: Fed rate",
"published":1796042032,
"score":0.0,
"coins":[],
"count":1,
"sources":[
"Google News: Fed rate"
],
"macro":true,
"big":false
},
{
"title":"Bitcoin Cycle Heatmap Nears Blue Zone as BTC Trades Below $60,000 - Yahoo Finance",
"link":"https://news.google.com/rss/articles/CBMingFBVV95cUxQUm14NGdSYVVUdkR1QnNqSTlQSDBLM1lDUjdDLS1jQXA3bnVkTWxOdVF1eVFNU3pOQ2w1WVRZQTlUVmdJZWpXd2t0R3RHUHM1NDF0SEVreW1EX2F1WU51dmZTSDd5X2Q1QVU2bVFzS1hITE5lQUN5MlhxdkVpS0d5aHNlUmR6T1ZEVm5HU0pqQWJ4MEVxdml3UmowXzJqQQ?oc=5",
"source":"Google News: bitcoin",
"published":1796041935,
"score":0.0,
"coins":[
"BTC"
],
"count":2,
"sources":[
"Google News: bitcoin"
],
"macro":false,
"big":false
},
{
"title":"The Fed Is About to Raise Rates Again. There’s an $11 Trillion Problem That Comes With It - 24/7 Wall St.",
"link":"https://news.google.com/rss/articles/CBMiygFBVV95cUxNYlhOR0gyeUFFZW5wRXRac29YOXZBMkZHOGdJWmF5UUJrQ0lYQWVnZGlzS2pTU3ZoY1pVVXNoVVpJRXJ3QVphMVVGY194RENGNHc2cTREc2ZjeVY2Slp6bzRkNGpnbkladjBuamRXZDk2OC15aFBkTkplQXpmVDFyTDgwRWZ2T2o3elpIRFY4VjRPN2FjZXl5ZEdpaXRROWc4bnZiMmlYZ1lPS0ZkbmJFSXNrUEJ0TUdDSWVrRDlmM2ZudjJIc0gwWVlR?oc=5",
"source":"Google News: Fed rate",
"published":1796041920,
"score":0.0,
"coins":[],
"count":2,
"sources":[
"Google News: Fed rate"
],
"macro":true,
"big":false
},
{
"title":"Nvidia Is Reserving Memory Years Ahead. Here's What That Means for Micron. - The Motley Fool",
"link":"https://news.google.com/rss/articles/CBMitgFBVV95cUxQanZyZFJIbmhJR3dGR3NOZTZJRGV6VWxMNGlGZllNM0s4T0Nqc3VLYWg3WV85SEQ3MjViZ05XRXhLV09vWHIyVWExZklDNXNYc1g0WXc3cHlaeFJmQ2tvNjJKRUQtRkxLUU52M0x1azFUWGRVdVBjUkVGaExtZkR0bTJqUW5WTnczbjBkNVFGcDFocWtZbEpVNkVvbnNjU3hvRHpmSkFZTUZNUlBwUTZDQ1o3dEpqQQ?oc=5",
"source":"Google News: Nvidia",
"published":1796041862,
"score":0.0,
"coins":[],
"count":2,
"sources":[
"Google News: Nvidia"
],
"macro":false,
"big":false
},
{
"title":"Russia curbs crypto and foreign exchange operations for unfriendly non-residents - Crypto Briefing",
"link":"https://news.google.com/rss/articles/CBMigAFBVV95cUxPbU54NGNwcmpDV1dNTk8xR3pudndNRHNBQUpWbnBEdV9NbmpLeVVWbElNM0xiLWlPb1FmN1dvRmFlMURha0ZiUDhFQWcxaV8tSnBTWU56UV9GWW95ZEFCeW85R1BCZHhsSHh2V19tRjVHVFJOUnQ5Wk9MMGx5UUd6bA?oc=5",
"source":"Google News: crypto regulation",
"published":1796041828,
"score":0.0,
"coins":[],
"count":1,
"sources":[
"Google News: crypto regulation"
],
"macro":false,
"big":false
},
{
"title":"Nvidia Could Have a Record Year in 2027. That Doesn’t Mean NVDA Stock Will. - Barchart.com",
"link":"https://news.google.com/rss/articles/CBMitwFBVV95cUxOVHJaQXc3cEZvREdoRXJTNUI2Z0Z3U1RlREFpT3FiYkRKdFlzN21jZlE3S0xWQjFOb1JGQnZ0azh0VndhRFpsQ2NiWUVWQ081SlJnM2dhbDNGTnVPUnpfZ1Z0bjdpVGJNajd6VTk2NGR5UzJLSlljOFBHOTFYMHV3aHFhY2k5dEotYW1lN1c4aV85N0pfVS1jcnVuVlZ2eXhtWmlFMXVpR1hwV0h5akMzTDBpcVMxc3M?oc=5",
"source":"Google News: Nvidia",
"published":1796041802,
"score":0.422,
"coins":[],
"count":1,
"sources":[
"Google News: Nvidia"
],
"macro":false,
"big":false
},
{
"title":"Stocks just had their best Thanksgiving week since 2008. Back then, the S&P 500 plunged on Cyber Monday.",
"link":"https://www.marketwatch.com/story/stocks-just-had-their-best-thanksgiving-week-since-2008-back-then-the-s-p-500-plunged-on-cyber-monday-ea623627?mod=mw_rss_topstories",
"source":"MarketWatch",
"published":1796041560,
"score":0.0,
"coins":[],
"count":1,
"sources":[
"MarketWatch"
],
"macro":true,
"big":false
},
{
"title":"Bitcoin looks for 2018/19 parallels - TradingView",
"link":"https://news.google.com/rss/articles/CBMiqAFBVV95cUxNSEVrZXZJZDBxVnB0a2pVc1ppM05lNU14dTdsa0FZYUtZWGNKXzRxOE9OaktDTjluQ3hpSlUyQ1J2VzdZcUpFYkpySGtOVVJkYUNZTWVXb19vdkY0RUI2ODZQTmtpcG1pTWZkYW9ZbkFla1VTTmNMZjh1T0VfbVczcXUtSl9rOFU3WVJRT2pkZ2IxeDZHak5uZWNFRTgyeDZGdTFfTlVhR00?oc=5",
"source":"Google News: bitcoin",
"published":1796041560,
"score":0.0,
"coins":[
"BTC"
],
"count":1,
"sources":[
"Google News: bitcoin"
],
"macro":false,
"big":false
},
{
"title":"Pound Sterling Price News and Forecast: GBP weakens against US Dollar amid hawkish Fed bets - FXStreet",
"link":"https://news.google.com/rss/articles/CBMizgFBVV95cUxNSi1UdjNfaGlKd1RjRGN0bWR6WktZZGc1VTF2eUxwaTNNZjNhRk41M2EycHlGS2xZc2lCRUZpbVV5aXdSU1NvSkRCUHNqdFU1Z282VGRfS3g4bTUzd1Y4R19EaFFmRU41V1lNakFWelc4YzRlcjhHVE9DNzkyalVjZDJGdWs5LV8xUmdraGpTRmdOYUpLZy02Sk9lRzNHSWE0cE0tbkx4ZU43Y1lGQ28xVkxSdDNLS3FIMGNxbkpxY2FmU0MtUkRUR2U5QU52Zw?oc=5",
"source":"Google News: Fed rate",
"published":1796041524,
"score":-0.716,
"coins":[],
"count":1,
"sources":[
"Google News: Fed rate"
],
"macro":true,
"big":false
},
{
"title":"Core Scientific Secures $1.125B Bridge for Data Centers",
"link":"https://thedefiant.io/frontier/infrastructure/core-scientific-secures-1-125b-bridge-for-data-centers",
"source":"The Defiant",
"published":1796041462,
"score":-0.037,
"coins":[
"BTC"
],
"count":2,
"sources":[
"Cointelegraph",
"The Defiant"
],
"macro":false,
"big":false
},
{
"title":"China orders banks to police crypto transfers tied to cross-border gambling from 2027 - Cryptonews.net",
"link":"https://news.google.com/rss/articles/CBMiVkFVX3lxTE1BaXJoZ0xWWjNzN3hwQ1VwSmozTjZpT29FZ3FfVVV5WnpnaUc1SnJidGkxbTdTZmVnb082ZXJkTHhXZDhwOHpuX0R0Sm4wN3htRlp4R0NB?oc=5",
"source":"Google News: crypto regulation",
"published":1796041409,
"score":0.0,
"coins":[],
"count":1,
"sources":[
"Google News: crypto regulation"
],
"macro":false,
"big":false
},
{
"title":"Nvidia vs. Broadcom: Which AI Chip Stock Is the Better Buy for 2027? - The Motley Fool",
"link":"https://news.google.com/rss/articles/CBMirAFBVV95cUxQQUdkN2ZlRWNYMFFSM01sNnRvV3FEZ3hJTDlnandxVjhpeHA2X0RHOFFSRDkwQjlpSWhhdDhBTGJjN19ZV0Q5NVZTR2dzQjZqcldzUFdqei05VVBveVgtMW9tS1lUb01nNnFPaEw3d01xc0FIVTVoaW5fVkFaSG01a0FKZlpQbzF6Zm85THhtYmhrSzdJa0xGMG5YTG0tMmttRnA0UVA2NUdMdmt3?oc=5",
"source":"Google News: Nvidia",
"published":1796041382,
"score":0.0,
"coins":[],
"count":3,
"sources":[
"Google News: Nvidia"
],
"macro":false,
"big":false
},
{
"title":"How No-KYC Crypto Spending Grew Beyond Trading - Cryptonews.net",
"link":"https://news.google.com/rss/articles/CBMikAFBVV95cUxPSFJIeGNBNEVXOGxfbHhMUnREclNTYUc4S3AzNFd0YVBsOW8ySFh1azVkLTlKUGFaY2hVZjNUR2UyVGhwdlNER1h4MmhzZjhQX3ZVVWVfMDhWV1JOQldoSzFPYlA4blB4ek9XcFJtR3duTW43OW5lYldERjFpRGhjN2taS3N5di1hYkV4LWhvQVc?oc=5",
"source":"Google News: ethereum",
"published":1796041317,
"score":0.0,
"coins":[],
"count":1,
"sources":[
"Google News: ethereum"
],
"macro":false,
"big":false
},
{
"title":"Nvidia stock struggles amid unresolved probes, rising interest rates despite CEO’s return - Crypto Briefing",
"link":"https://news.google.com/rss/articles/CBMipgFBVV95cUxQM3Vpa0NidE9qTjE5WGdmeDV1b0VFSy1rS1dNQmNsWmVocXhDQ0kydEE1UEFUOE05SkhwVVpDMm9NLUw1RkdRWEd1Z1c1a3NFZzJqY2g1dFFYVjNNdzdqc2FDbGRLeWRFSFlGWll6WERlY1hja0VBNWpYb1BpZ3haeW5QbEhPbkllbngtTS1JZXN0OG1INVVlaVdVLWlKUlpHUkNiUnJB?oc=5",
"source":"Google News: Nvidia",
"published":1796041158,
"score":0.0,
"coins":[],
"count":1,
"sources":[
"Google News: Nvidia"
],
"macro":false,
"big":false
},
{
"title":"Bitcoin Falls for Eighth Straight Week as Options Market Adds $58,000 Downside Bets - bloomingbit",
"link":"https://news.google.com/rss/articles/CBMiVEFVX3lxTE1tdnVNUXFnMG85cHhJV2ktUDBpWUhLZ3ZDMFk1NS1TS1ZNQ2V4Ylpza0o0T3N1U3BJbDN0SE1GbHlHMFlWeF9WUXA5NkpLNllTdXZCWA?oc=5",
"source":"Google News: bitcoin",
"published":1796041097,
"score":-0.537,
"coins":[
"BTC"
],
"count":1,
"sources":[
"Google News: bitcoin"
],
"macro":false,
"big":false
},
{
"title":"Bitcoin’s $191,000 Jackpot, Fidelity Targets Chainlink, and BNB Builds a New Blockchain - YouHodler",
"link":"https://news.google.com/rss/articles/CBMiZEFVX3lxTFBjcFdPbm9DTFVVRVNJLUk0b1dnZzc3dDNHMnNBWWxXRHVwZFlkX1NtaXI4VTBmZnh0anBqbDNJQ19ENXBtUDk2eUl2UnpfNk1maHdxZlBpRWYzd09vdEZzTXpvSEw?oc=5",
"source":"Google News: bitcoin",
"published":1796041046,
"score":0.0,
"coins":[
"BNB",
"BTC"
],
"count":1,
"sources":[
"Google News: bitcoin"
],
"macro":false,
"big":false
},
{
"title":"Nvidia stock price prediction: Rebound hinges on reclaiming $150 amid chip export scrutiny - Traders Union",
"link":"https://news.google.com/rss/articles/CBMiiAFBVV95cUxOR0ZYV1B5SU5DZmM4N0JqRGZvN2I2MlVnMjh6RlBIcmFQWjhfVHQ5SmltNDk1ZGJTNHJoUmZrWHhnaWRFUEVlaXhLN0MxdDMtWFpVYnNYWEowR281a1BGZ2QtdVQyaFpKYzduRU16NmpMYlVQbnR1UXVESEF4cjlERm5VbWgyNFdO?oc=5",
"source":"Google News: Nvidia",
"published":1796041006,
"score":0.635,
"coins":[],
"count":1,
"sources":[
"Google News: Nvidia"
],
"macro":false,
"big":false
},
{
"title":"Mike McGlone Says Bitcoin Downtrend May Continue Through Year-End - bloomingbit",
"link":"https://news.google.com/rss/articles/CBMiVEFVX3lxTE1GOXRXQWpaUWw4d2FIMGIyQzVVNTkySVhrQmRpbUxQRkFXaXFacnRDOGJOenduVENqZEd6V2VfZXgyY0tMU3FnLVlhTUtHYlA0alJVXw?oc=5",
"source":"Google News: bitcoin",
"published":1796040967,
"score":0.0,
"coins":[
"BTC"
],
"count":1,
"sources":[
"Google News: bitcoin"
],
"macro":false,
"big":false
},
{
"title":"Crypto Regulations India 2026 - Coinpedia",
"link":"https://news.google.com/rss/articles/CBMifkFVX3lxTE14Vm1nRDkxNEMtXzFDTU9qb2NIdDlBdVlJX3ZJNUF0MDBiaTJJdksyWmRTempnaEJ6Z3o4cnpmbXM3QjhjcGZtaEFYNVlaNTd1ZWtPOEhrRTl4VnNTUWtlQzJsWXNqcTJSd1ZHYkRQOWpJVUZVMzZBS0dYVjNIUdIBgwFBVV95cUxQN1RkZDJ1dDY0cnAtdi1ONTVnUGxISlFjWFl2cWstVWc3WEcyaVJTT19IdnBzR3JMSGVtckFDV1hoTXdRNElYNThzaC12ZnV5SlJkS0ZVMU1qa3JxSVNvNTVidEsxRVZCZVFEbl9MdmRRVU1vV2x1ZWJkU213dGNVcFZUcw?oc=5",
"source":"Google News: crypto regulation",
"published":1796040935,
"score":0.0,
"coins":[],
"count":1,
"sources":[
"Google News: crypto regulation"
],
"macro":false,
"big":false
},
{
"title":"'Investors want to hear Nvidia did not break any laws' | Market Talk - Reuters",
"link":"https://news.google.com/rss/articles/CBMiZ0FVX3lxTFBjc0dHdFFVQ3NqZ0VpOVQwS3pheEN0UHdLOFJRWFBYME5URTZiQUdFUXV1dm9YQkhMYjFYdDdGM3FLOU0wV3ZrVUhhWmd5Y0lKSEVfQkZqbGNxeFF6cnVPY3lRZUZHOG8?oc=5",
"source":"Google News: Nvidia",
"published":1796040795,
"score":0.0,
"coins":[],
"count":1,
"sources":[
"Google News: Nvidia"
],
"macro":false,
"big":false
},
{
"title":"Viral Altcoin Bitway (BTW) Explodes 160%: More Gains Ahead? - CryptoRank",
"link":"https://news.google.com/rss/articles/CBMilwFBVV95cUxPckh1SERjU29ORGdrOXo0eWtUYngzOXNETlBVZnJsVUZhbXM0ajhsUnRNZ29OOXd1SDZUMUg3dFR0LXpBbV9TQ2lnNThhYnFrelJJZnFXWDZUVjRtZmVDSnBHTDRWVEZEd2xRanhoSy1tQ2hHVkQxcHlKVTdyRUJuTnl4bTNFWHN3MlpBeHlqYVlETkV6Nm5V?oc=5",
"source":"Google News: ethereum",
"published":1796040707,
"score":0.537,
"coins":[],
"count":1,
"sources":[
"Google News: ethereum"
],
"macro":false,
"big":false
},
{
"title":"Bitcoin is heading for its worst month since 2022 with record ETF outflows - Quartz",
"link":"https://news.google.com/rss/articles/CBMifEFVX3lxTE9VblQ0WjBGOS00dWlvZUp1SlRfczlrWTZ2UUc4Z01iSFM4RG9JbWpKZVN6TG1KRFZHcWZETERRNVJxaDU2VmYzQXNOSU5yem9DVFlSTmxUaHhhdUt2SUJJWUdoU3NPaEZSajY1dmxwUXA2Y1VWWmZqZGVQM3A?oc=5",
"source":"Google News: bitcoin",
"published":1796040695,
"score":-0.422,
"coins":[
"BTC"
],
"count":1,
"sources":[
"Google News: bitcoin"
],
"macro":false,
"big":true
},
{
"title":"Live Updates: Tech Futures Rise Premarket as Bitcoin Holds Near $59,000 - Moomoo",
"link":"https://news.google.com/rss/articles/CBMiqgFBVV95cUxNakEtOWx1RGVWVE9PTWUxTV9wUGFhMXQ4OHNyZ3pJN0p6Q1EyREhyTVBLdUVLOWFtMFE3RUNDdVBIN3ZZekRIQ1g4TGdSZnNKMWc0dWFhYklHRTR6NXpyVmVqbzlFaEVDX3d4V0VMNExQenMzNnZ0TmNLbDVfN29NMzdsS2pzaEQ4SzRHdmJyVW4wamdGSVYtSlFkM050ZkZqVUpNeXUybU5QZw?oc=5",
"source":"Google News: bitcoin",
"published":1796040644,
"score":0.356,
"coins":[
"BTC"
],
"count":2,
"sources":[
"CoinDesk",
"Google News: bitcoin"
],
"macro":false,
"big":false
},
{
"title":"Why Nvidia's Stock Is Still Struggling Even After Jensen Huang's Return - The Motley Fool",
"link":"https://news.google.com/rss/articles/CBMitAFBVV95cUxPTFh3aVNRcW0xbXgwMXNxTmlsS0QtczVrVFUzY25sd0hKY3hzNnBrTldLTzlmOTR5VmVnUklOTzlPUGVhM2p0cWhaS2N0WkNXUDBOVjg3Q0ZRcTZUenktMDJhZTRmYWxrMzRBdG5GVklhTXdnd3VFTEZxYmhjSmRRZEIyLTQ0R3pBWlMzdEhPUUZTdnBSeTB4XzM2Y1NONWUtM2tBdGhwYlNib2k1YWp6eFNfVGw?oc=5",
"source":"Google News: Nvidia",
"published":1796040602,
"score":0.0,
"coins":[],
"count":1,
"sources":[
"Google News: Nvidia"
],
"macro":false,
"big":false
},
{
"title":"After nearly going bust in the summer, this AI hedge fund is backing Anthropic and betting on these stocks for a 2027 boom",
"link":"https://www.marketwatch.com/story/after-nearly-going-bust-in-the-summer-this-ai-hedge-fund-is-backing-anthropic-and-betting-on-these-stocks-for-a-2027-boom-d3829684?mod=mw_rss_topstories",
"source":"MarketWatch",
"published":1796040540,
"score":0.0,
"coins":[],
"count":1,
"sources":[
"MarketWatch"
],
"macro":false,
"big":false
},
{
"title":"5 events that could move Bitcoin price and crypto this week - Crypto News",
"link":"https://news.google.com/rss/articles/CBMieEFVX3lxTFBiUkNoNGg0bi1fakNrVzFrWHg2cjBlaFlDUGNnNXJMUzJmTzROZFJGbVN6MW5oV1VyUFdrR1FzSl9iM3RQYndQY0ZNZUZOS01pY0kwUWZURjF1NnNGV21nLWU3ZUJOcFFPTlo3dzBzcW5Rd2dKY3l4aQ?oc=5",
"source":"Google News: bitcoin",
"published":1796040528,
"score":0.0,
"coins":[
"BTC"
],
"count":1,
"sources":[
"Google News: bitcoin"
],
"macro":false,
"big":false
},
{
"title":"South Korea Delays 22% Crypto Tax as Investors Get Two-Year Relief - TradingView",
"link":"https://news.google.com/rss/articles/CBMiwwFBVV95cUxPLWZycjNXOU16R2tLcVZfTG1uaXRFSGszOTBZSTJ2WTJlc3FJSFYydlRSU2V0SDMwb1BQRzd3V1VNZ1FGMWpNdTlNcVVSNkx1N2JSQjZRMDlQMnIzbnIzQzVYRFZwT1VkMFFYUUFPQ2F3djVZWW5obW5rT3NRdUN3aGZUbzRjR1JFdHp2SnRpeFZid2RiVVQxTzNlbHRjaDRpbnhSWjB2RFJxRHJzRG9aMWRZS01MWF9Sak1Vd0lRY0xySnc?oc=5",
"source":"Google News: crypto regulation",
"published":1796040519,
"score":-0.422,
"coins":[],
"count":1,
"sources":[
"Google News: crypto regulation"
],
"macro":false,
"big":false
},
{
"title":"Ethereum Mainnet Revenue Drops 88% From Four Weeks Earlier to $1.51M - www.tokenpost.com",
"link":"https://news.google.com/rss/articles/CBMiWkFVX3lxTE9WRk5hQ0hUeWppRjNEVzV0aHhvU0FBWk5kaHBDSk1rMjhiYTkyMFE1bk83VzkyUzN3VlRlUkZLV2UwSGdvMEt3MHZ6M2FlNlpOVVRZTzUxeUZjdw?oc=5",
"source":"Google News: ethereum",
"published":1796040325,
"score":-0.537,
"coins":[
"ETH"
],
"count":1,
"sources":[
"Google News: ethereum"
],
"macro":false,
"big":false
},
{
"title":"WLFI crash puts World Liberty’s Dolomite borrowing under scrutiny",
"link":"https://cointelegraph.com/news/wlfi-crash-world-liberty-lending-dolomite?utm_source=rss_feed&utm_medium=rss&utm_campaign=rss_partner_inbound",
"source":"Cointelegraph",
"published":1796040174,
"score":-0.8,
"coins":[],
"count":1,
"sources":[
"Cointelegraph"
],
"macro":false,
"big":true
},
{
"title":"What diesel prices can tell Bitcoin traders before the Fed meets",
"link":"https://cryptoslate.com/what-diesel-prices-can-tell-bitcoin-traders-before-the-fed-meets/",
"source":"CryptoSlate",
"published":1796040012,
"score":0.0,
"coins":[
"BTC"
],
"count":2,
"sources":[
"CryptoSlate",
"Google News: bitcoin"
],
"macro":true,
"big":false
},
{
"title":"TradeFlow Debuts $10 Million USDT Note on Ethereum With London Insurance Backing - BigGo Finance",
"link":"https://news.google.com/rss/articles/CBMidkFVX3lxTE02bFZvaXZmUWo3bGdzYXd2UjFjR09jTjBlMGg3TG9VUzJIaTNzSERZLTlBR2dYZm5vS1loNXhjdU5nQ1B2N0dDYmdneDQ0RGpxckhxZzdac3ozZnhPdDhnV3gxRmxzUG9GcjRjcDdVUWpNYlVsWkE?oc=5",
"source":"Google News: ethereum",
"published":1796039700,
"score":0.0,
"coins":[
"ETH"
],
"count":1,
"sources":[
"Google News: ethereum"
],
"macro":false,
"big":false
},
{
"title":"Crypto Rulebook Advances Without Congress as SEC, CFTC Set December Deadlines - BigGo Finance",
"link":"https://news.google.com/rss/articles/CBMidkFVX3lxTE95QWFraDZlV0tkMFJCMkdOWWRZaVN3M2xpdlVfYnpSLWMwa0x6SGJlcWo2cmVsY3N4aXBlM2UxMWd5V0ppVXdTVVpvZ1dINkJqejI3TlBrTTd6Q0N4d0F6V0FqZHN6NDZWcy1jOWYwcGVkR2hsTGc?oc=5",
"source":"Google News: crypto regulation",
"published":1796039700,
"score":0.0,
"coins":[],
"count":1,
"sources":[
"Google News: crypto regulation"
],
"macro":false,
"big":false
},
{
"title":"Ethereum Short Liquidations Reach 11,200 ETH! Is This a Bullish Signal for ETH? CryptoQuant Analyst Explains! - Cryptonews.net",
"link":"https://news.google.com/rss/articles/CBMiWkFVX3lxTFBBSHQzY29WX0hIQVBqUGRnN3JudEc5V3NJZVBoSlpPd00yNTNETzUyTXhaZV91NTh0dnhIeXBCbG1lOVRyb1ZZYmlWbEpVd0FobEtoSXM5MUN1Zw?oc=5",
"source":"Google News: ethereum",
"published":1796039569,
"score":-0.149,
"coins":[
"ETH"
],
"count":1,
"sources":[
"Google News: ethereum"
],
"macro":false,
"big":false
},
{
"title":"Bitcoin Falls for the Eighth Week in a Row as the DXY Rises: a Trader Weighs Possible Market Scenarios - Incrypted",
"link":"https://news.google.com/rss/articles/CBMixgFBVV95cUxPS3NTcjZYdEFnZktTVS1OZTl1ZC1xUF82czNTVmN5MExIc01WbU9rRzNaclpOMkZ1N3VtX1hOZWRtZXB4M1VfLWxHOERIeXRzSDBUSW5Jc09rLVljSlRwRklFNnItZXdHWnBZT0dmRjYwS2ljMzNWYUwxbHI3ZWpQR3I2QnpuQ180N2FPWkhOQ1FCNFVPdHdEM2lSeE95enlYZEp1Zm80dkRVXzFWb1hZb3hWcnNfWG5GOTAzR0lxTXRfQXBCY2c?oc=5",
"source":"Google News: ethereum",
"published":1796039465,
"score":-0.075,
"coins":[
"BTC"
],
"count":1,
"sources":[
"Google News: ethereum"
],
"macro":false,
"big":false
},
{
"title":"The next phase of the bull market is about to begin. Here’s what to buy, according to Morgan Stanley’s Mike Wilson.",
"link":"https://www.marketwatch.com/story/the-next-phase-of-the-bull-market-is-about-to-begin-heres-what-to-buy-according-to-morgan-stanleys-mike-wilson-59e032ac?mod=mw_rss_topstories",
"source":"MarketWatch",
"published":1796039460,
"score":0.0,
"coins":[],
"count":1,
"sources":[
"MarketWatch"
],
"macro":false,
"big":false
},
{
"title":"Tesla stock price prediction: Fed rate hike bets could fuel profit-taking - Traders Union",
"link":"https://news.google.com/rss/articles/CBMiggFBVV95cUxPRGNQc24xZXkzZC1HcHJTaEpvUHFXRlVTUFhlN18xOHVmSTUyd0dSeFpBOExZSDZBay15VFNLUWFjeUdWQnVuYnlUbzktbTlGOGJITk9vOUpvVEhDVWxFdldXMmc1dFFOVFowNHVseWJWX3drVHcxVFhBX2ZUQjJHeGhR?oc=5",
"source":"Google News: Fed rate",
"published":1796039395,
"score":-0.834,
"coins":[],
"count":1,
"sources":[
"Google News: Fed rate"
],
"macro":true,
"big":true
},
{
"title":"Five Market Events to Watch This Week: Nvidia CEO Hearings, US Jobs Report and AI Earnings - Yahoo Finance",
"link":"https://news.google.com/rss/articles/CBMimgFBVV95cUxQTFFOSFFUMnVNanN1TTVldHdHUFFZQ3FSVk5MaU5xcEZxOXNOOFZkREZBdmRySE1BbTR4NDcxcGc0VG1SMFZNZ2p5SUNuM000dHhnUDZDdFB3OHYyOUVSM0dJMFF2NkRGaXM4bFF0ZF9uc3lRelE2VkpQdXA4NzZEQ2V4a3JiVFA2QjdsQUVrd20wdjZPWmd6b0ln?oc=5",
"source":"Google News: Nvidia",
"published":1796039273,
"score":0.0,
"coins":[],
"count":1,
"sources":[
"Google News: Nvidia"
],
"macro":true,
"big":false
},
{
"title":"Illegal Crypto Addresses Received at Least $154 Billion in 2025 - www.tokenpost.com",
"link":"https://news.google.com/rss/articles/CBMiW0FVX3lxTE1xQTVZTzc4c1BIV1ZVM21DQTdNemdRUTQ2NnlPcUdCUTZPZEloMWVQZWhsOHZaY05rVkZpc0IxZUNRU0dRdzNMekVIR2lucWxxRl9BMU4wMmtna1E?oc=5",
"source":"Google News: crypto regulation",
"published":1796039259,
"score":0.0,
"coins":[],
"count":1,
"sources":[
"Google News: crypto regulation"
],
"macro":false,
"big":false
},
{
"title":"Aurora Intents partners with Haedal on Sui - The Paypers",
"link":"https://news.google.com/rss/articles/CBMiuwFBVV95cUxPLWhWWkdrUUhQVGFyQ0NQT0Znc2lIMFI3eXg1VnBjSHZYbTJ2NDFXOUJRdnVKaFZ3MnZnTW16RGJPaXk0SEM2OUxSZFNhNkV1ZTlsOVE0Vkpja05kU2FNT3hVd1lfZDFQSl9SOFhsc3FVWnV5VzI1bUx5VTdGeDhMb2tYTGRFUnBlaTBRb25lUXNndzB0Y0doV1N0TDFyaFFfZkZsb3cwSmlpblFZSWlwQjBDNVJ2Vy1CSnlF?oc=5",
"source":"Google News: ethereum",
"published":1796039209,
"score":0.422,
"coins":[],
"count":1,
"sources":[
"Google News: ethereum"
],
"macro":false,
"big":false
},
{
"title":"RUSI Says Crypto Crime Is Spreading, Warns Delayed Government Response Raises Risks - bloomingbit",
"link":"https://news.google.com/rss/articles/CBMiVEFVX3lxTE9VNVRDdjRtRnljZE1ZOG5CdTB6YWh3N2R2VnEyem5URHJlV25paUNVZUNQem1vcUl4M2hiZ2ZHMGNpekMyc1Zpc0tGVkZkc0dOYVhmMg?oc=5",
"source":"Google News: crypto regulation",
"published":1796039172,
"score":-0.482,
"coins":[],
"count":1,
"sources":[
"Google News: crypto regulation"
],
"macro":false,
"big":false
},
{
"title":"20-month highs within reach for US Dollar Index (DXY) amid AI rebound and Fed tightening bets - www.tmgm.com",
"link":"https://news.google.com/rss/articles/CBMi3wFBVV95cUxQc1c5emxKamVWbU5jN1VaaFVCV1QtUlhPT3lpVHAwY19hNkF4clVoa3o4RmJfbVBUNkhranVtNE52cTlQeVhvVUp1cWdtb0t5eF81dFJaNVpUOTZ3aUsycUZzR0VWY1ZYZXhQN2dvLUpuMUw3Rmpqd3cwNjNuenZKUEd1UmxLUUZMdDc3Nl95YVY2WWpJOXAwOHNlVEUyTFBoUXl4TXgxODJ1MXNLWHA5aVpkR3ZKREE1WDBTQkdoeTM0Qnd3MUZzSms2MFJ4MTBMbWF0SFhHNjRRMlVwYXVv?oc=5",
"source":"Google News: Fed rate",
"published":1796038947,
"score":0.635,
"coins":[],
"count":1,
"sources":[
"Google News: Fed rate"
],
"macro":true,
"big":false
},
{
"title":"BFF Bank Capital Crisis: Plan to Sell BFF Polska Subsidiary - The Cryptonomist",
"link":"https://news.google.com/rss/articles/CBMib0FVX3lxTFBYT2hxLWJpSVpkanJ4NUJBOEppRUN2MVZZdDJLdHV3UjV5aGpUYjZZczgwbGpzdS1xNHptSkxGaDFXWWk4ZXhrM291a1dhcDR1c2hhREYxSDVLQ0FDTlRFOFNxZUJkNnpSM3RtRndvVQ?oc=5",
"source":"Google News: crypto regulation",
"published":1796038810,
"score":0.0,
"coins":[],
"count":1,
"sources":[
"Google News: crypto regulation"
],
"macro":false,
"big":false
},
{
"title":"Bitcoin heads for worst November since 2018 after eight straight weekly losses, QCP eyes Fed policy shift - Crypto News",
"link":"https://news.google.com/rss/articles/CBMigAFBVV95cUxNRHc0TFBmSXNfaEcxVEg0cDB3LXM2a2RFQWg3RnNnc1RDNnNyUDZjWkh0UVJGVjRyUFFMS3BnbEVWajJuNk9KVkpaTlNmOVo3SW5HdFJEUm5Rcks2dC1KdndTR014QlM4VGxRTW4ybjg4cnRrMEtrWEl2U0ViOUJ6Mw?oc=5",
"source":"Google News: bitcoin",
"published":1796038800,
"score":-0.482,
"coins":[
"BTC"
],
"count":1,
"sources":[
"Google News: bitcoin"
],
"macro":true,
"big":false
},
{
"title":"Bitcoin Flashes a 2022 Bottom Signal, but $87,000 Leaves a Supply Problem",
"link":"https://bitcoinist.com/bitcoin-2022-bottom-signal-supply-wall/",
"source":"Bitcoinist",
"published":1796038774,
"score":0.0,
"coins":[
"BTC"
],
"count":1,
"sources":[
"Bitcoinist"
],
"macro":false,
"big":false
},
{
"title":"One-in-Three Chance of Down Year for Bitcoin in 2027, Morgan Stanley Says -- Market Talk - Moomoo",
"link":"https://news.google.com/rss/articles/CBMilgFBVV95cUxPdVkyY195UFlVYWJqUzBTV3FQQmJWZ2JrZ2Y0djV4ZWhoUFpqdmlZUy1PV0x6VV90UlNwcjJkOE5CNjk0RHo5amdLVmRRVHVzSTdVNHB4NExzOWNoVUdXeS1SbHdJRjZjVkFzUnYyamJ1OEVLQVZJZTR5Y0J5aTlQODJsSU80SVhyRTVCSklEZUxDR1NuNHc?oc=5",
"source":"Google News: bitcoin",
"published":1796038716,
"score":-0.221,
"coins":[
"BTC"
],
"count":1,
"sources":[
"Google News: bitcoin"
],
"macro":false,
"big":false
},
{
"title":"Bitcoin Drops 23% in November as MSCI’s Strategy Removal Fuels Selling Pressure - bloomingbit",
"link":"https://news.google.com/rss/articles/CBMiVEFVX3lxTE1oRHlfZ1VIU3hrcUhhWnNHRm1nUW5Ob3Uyc2pyT2xPMzVTa3R6ejJrT2FlMDh1RG51N2lGY1ByN3g1aUhqLVdSVmNZMF9Ra2lMTFl3WQ?oc=5",
"source":"Google News: bitcoin",
"published":1796038680,
"score":-0.537,
"coins":[
"BTC"
],
"count":1,
"sources":[
"Google News: bitcoin"
],
"macro":false,
"big":false
},
{
"title":"Binance Adds $500 Million USDC as SAFU Fund Reaches Halfway Mark - www.tokenpost.com",
"link":"https://news.google.com/rss/articles/CBMiW0FVX3lxTFBQUmphTzlZSFBZOEVZb0RmRGs5aFpJUERVaEJ3M3NSTVRWVzBVbjhRN0t4TnBMZHR3S0ozbGpqQWdhT0I0VTZxNVYxRHNzNTgwT3pGU3hsRlBNZTA?oc=5",
"source":"Google News: crypto regulation",
"published":1796038642,
"score":0.0,
"coins":[],
"count":1,
"sources":[
"Google News: crypto regulation"
],
"macro":false,
"big":false
},
{
"title":"Bitcoin and Gold Are 2026's Worst-Performing Major Assets, and Few Saw It Coming - BeInCrypto",
"link":"https://news.google.com/rss/articles/CBMic0FVX3lxTFA1WHYyU21WTDlIOGNtTzgwWFdld3JJNDJiN1ZubVIydlB1SXFLNmxFb1BvU1pGaGlZR3pCSllmS3I1VmdoZUxaeU5naktlTERCd3hVNk01X2FFT1luWVNGdlZJRFdQZzl5a1VINTEtWS1vdGc?oc=5",
"source":"Google News: bitcoin",
"published":1796038611,
"score":0.0,
"coins":[
"BTC"
],
"count":1,
"sources":[
"Google News: bitcoin"
],
"macro":false,
"big":false
},
{
"title":"MicroStrategy Buys the Most Bitcoin Since September: What Changed? - BeInCrypto",
"link":"https://news.google.com/rss/articles/CBMidEFVX3lxTE1hTGxCLWtncUZmWHJmS0VJeUdVZ0g4eEh1U2RYdnFqSWp1VVFKUDJkd3NlbldjR3JCdEJoTmRmQXl4VE1lT0NCTkNxWmtabTNZU3V4QnJBdTNJNlZkM1o2dG1XTlg0c05QZEw1Ty0wOUtaZnYw?oc=5",
"source":"Google News: bitcoin",
"published":1796038611,
"score":0.482,
"coins":[
"BTC"
],
"count":1,
"sources":[
"Google News: bitcoin"
],
"macro":false,
"big":false
},
{
"title":"Binance moves 7,500 BTC out of SAFU fund and swaps in $500 million in USDC - Crypto Briefing",
"link":"https://news.google.com/rss/articles/CBMieEFVX3lxTFBuN19kQjQzVmRkZlNBNWRsOUJlTlF6NE00TnpSeDA2LUhjM2RCeVdnQXhNUUJmLVRXMl8yRG5ONHVydVpmMlZGTzBHVWFiemFoSlNrOUREQzQwNmtOTzJWRTBLRlYyb3ZnaDI4b1RTV2VHZHo0Zk1oOA?oc=5",
"source":"Google News: crypto regulation",
"published":1796038519,
"score":0.0,
"coins":[
"BTC"
],
"count":1,
"sources":[
"Google News: crypto regulation"
],
"macro":false,
"big":false
},
{
"title":"Morgan Stanley just picked this AI chip stock over Nvidia as its new Top Pick - Investing.com",
"link":"https://news.google.com/rss/articles/CBMizwFBVV95cUxOLXlUdGU5VzlHZkJyQTRSTFJVRGVZNzZrSzY4TzFfS3VOUENjenZ6ZWNOQzdCdEpONVZ3a1hfUGZWNUIxeEpvSm8yU2Y1Nkc1WElObl9DTjFnLTNucWEzU2Zpd20wRzZlcDJLRXEwSGdtaUE3ZTYzODl0dGxPekhTYmNEelVMR3pGN2J0T2EtZVRaLXA4VGktd29tZ1NUZEZpU0swa1EtODlEVFc0R2x6X0o4ZHRmbnBlbmZQRjI4TzhkcDdlSkZnQl83dmdPSHc?oc=5",
"source":"Google News: Nvidia",
"published":1796038461,
"score":0.0,
"coins":[],
"count":1,
"sources":[
"Google News: Nvidia"
],
"macro":false,
"big":false
},
{
"title":"RUSI warns governments risk becoming part of the crypto crime threat - TradingView",
"link":"https://news.google.com/rss/articles/CBMizgFBVV95cUxNa0c5QW9LTXZnNjljYVM1U3I3YVROem5pTDJWU2lWN1NBdzFreWJfbHd1c0xhNDVsYk1HQTYzUERKUEVSZ0NtcXg4UTVkSHNJTzNQOEItbm5abWNWRXZod0NRbjRZRnJXalZkM2I2bzhCamJfNW5oLTVsTEV3Nnp1SndZamdOLTNabjNXOXVnQjZUTHRYUGFKVEVvbjlMRDExcjA1eVltVzlaOEJXdXdOaDFhdjFZQ1ZyRG93OHdYNEJOLWdVYnZTM3QwYk5sQQ?oc=5",
"source":"Google News: crypto regulation",
"published":1796038453,
"score":-0.441,
"coins":[],
"count":3,
"sources":[
"Decrypt",
"Google News: crypto regulation"
],
"macro":false,
"big":false
},
{
"title":"Almost All Fed Officials See Another Rate Hike Ahead. What It Means If You Have a HELOC - Money Talks News",
"link":"https://news.google.com/rss/articles/CBMiugFBVV95cUxPeWd0eUlUUEtkNzB5S3pWSnBscUJnTFF0ODFmZ1lrRGtPYVd5cUpJS1R2Q1BFbXhEN0pFbkc1bnI0bWE5dlpaOGpPYlc1bFUwLUNKRVI2NVlYYUZsV3h2Sm5YYVdoeUFoY1RrSm4wWDE0d3JYSnQzUk1IUWRpZGFlMmxibHZJUFItUlNOLVd6V2JpTHJqb0J4QUlvVy1NODU5MlE0ZGhySnFJZTFrTTEtdVRSNHotZ1hDdkE?oc=5",
"source":"Google News: Fed rate",
"published":1796038252,
"score":-0.834,
"coins":[],
"count":1,
"sources":[
"Google News: Fed rate"
],
"macro":true,
"big":true
},
{
"title":"Bitcoin set for November drop as stocks rebound, options traders turn to puts",
"link":"https://www.coindesk.com/markets/2026/11/30/bitcoin-set-for-november-drop-as-stocks-rebound-options-traders-turn-to-puts",
"source":"CoinDesk",
"published":1796038200,
"score":0.1,
"coins":[
"BTC"
],
"count":1,
"sources":[
"CoinDesk"
],
"macro":false,
"big":false
},
{
"title":"Bitcoin (BTC) price set for worst month since 2022 as stocks rally, put options dominate - CoinDesk",
"link":"https://news.google.com/rss/articles/CBMivAFBVV95cUxQRE9sQWxEdERneHNzOVdCb1dfN1FwUEtzUjNPRS1BOEg4TVVzbXdlVzBCSkdHaUplU0k1VEQyYW5TMFY3b3BqY2FKVEVNS25uOFBPVXhnaUlIa1BPUjhsMXozNE43ZDhrUGxBcEZZOF95c0kzWG9BcDNkTUVweVVQSjRxWUxsbDJTdGxsbUZNdTBVNjR1OGFBLVJEVmpNUnhSZ3hoeXEwRENYREVYbnJRRmtZMk9vNW4yX0ZJWA?oc=5",
"source":"Google News: bitcoin",
"published":1796038200,
"score":0.782,
"coins":[
"BTC"
],
"count":1,
"sources":[
"Google News: bitcoin"
],
"macro":false,
"big":false
},
{
"title":"Morgan Stanley has urged investors to buy stocks without focusing on the Fed. Which stocks should you buy? - Oninvest",
"link":"https://news.google.com/rss/articles/CBMi0gFBVV95cUxOY19NaFZWVEpWMDVXazVndnloc3BzeGliNWVIUnNBalVsU0NoMkVIMTZIdkp2akc1Qi1pYnRpZEU5bmRBSGlIZTlWUGZ5eXBwODFlNFkzd2FfQUhqU0E2X003OGp5Vk83ZTJjUXNMYWtkM0pRNEVKMmtkUEZTekRjbHFCeS15Mm1reXBZVllOZmhEZFJqUWxnQ3FKOHVLMkIyYmU1eGk0Wi1ObHpPeGppeGRlRDhmMU13TlRKZjFXdDhta0IyVkNNTGJBX04zVlM2UFE?oc=5",
"source":"Google News: Fed rate",
"published":1796038190,
"score":0.0,
"coins":[],
"count":1,
"sources":[
"Google News: Fed rate"
],
"macro":true,
"big":false
},
{
"title":"Bitcoin to $10K and Oil to $40? OPEC+ Supply Warning Tests Mike McGlone’s Crash Call - CCN.com",
"link":"https://news.google.com/rss/articles/CBMioAFBVV95cUxOZzlCbF8tVnB3eUV2dmJmOU5wcnZYSEd6WnFJcGU5cVQwWUxlVGNKSEVzd043UEx0ZGNqeVNQQXlHclFfc2IwLVdMZHZ3dGtJU0o2dVlQT21FNVNBSW0xUnBCb293RmltYW42T1oxV0REd09Ga0duMzF6QV84b21hODVacHNWb2N2QVFuUFBmVmp3Ry1FWUtPQi02bkVxWVk2?oc=5",
"source":"Google News: bitcoin",
"published":1796038168,
"score":-0.97,
"coins":[
"BTC"
],
"count":1,
"sources":[
"Google News: bitcoin"
],
"macro":false,
"big":true
},
{
"title":"P = NP Speculation Rattles Bitcoin Fans, but Experts Say the Network Is Still Safe - BeInCrypto",
"link":"https://news.google.com/rss/articles/CBMiY0FVX3lxTE9aZWtYN283eHk4NGk0MzU2STFkVGc4aFduQ0FyYWhSVEdOOHdadm43R3lTRHZPUGQzdzlNenpOWHBSV00yX1RSTWtwLWt1YWl2Yl9kMms4TGZLZ0VrQndQQVpvZw?oc=5",
"source":"Google News: bitcoin",
"published":1796038154,
"score":0.0,
"coins":[
"BTC"
],
"count":1,
"sources":[
"Google News: bitcoin"
],
"macro":false,
"big":false
},
{
"title":"Nvidia Hearings, Anthropic IPO, Bitcoin's Record Losing Streak: Wall Street's Rebound Faces 3 Tests This Week - Yahoo Finance",
"link":"https://news.google.com/rss/articles/CBMipgFBVV95cUxQZTkxcmZrN2lNclRZaWRmVUlEcThhWUxaaWFiSUxndEdITDdoc0ZEVnFCX1ktbUJfVmFQQUZzUlZ2RVFkUWptb21VdDhsMU1heXNaNi1IYlY0VmVnQURpZWNiN0hxNDdIcUd2ZXc2ZmlDT3JyWDZUQ1pjZXFXYnN5YlFqd1VGU0xoQ2hmU0pLRVd5UmlITXNJaE91cVIwVEZaRjZVTG1B?oc=5",
"source":"Google News: Nvidia",
"published":1796038110,
"score":0.834,
"coins":[
"BTC"
],
"count":1,
"sources":[
"Google News: Nvidia"
],
"macro":false,
"big":false
},
{
"title":"France’s Commercial Paper Market Readies Tokenized Issues",
"link":"https://thedefiant.io/converge/tradfi-and-fintech/france-s-commercial-paper-market-readies-tokenized-issues",
"source":"The Defiant",
"published":1796038074,
"score":0.0,
"coins":[],
"count":1,
"sources":[
"The Defiant"
],
"macro":false,
"big":false
},
{
"title":"TradeFlow Capital launches $100M capital-protec... - Pluang",
"link":"https://news.google.com/rss/articles/CBMirwFBVV95cUxQRlNFOUdlTkhvWGMxUUM4UXo2djdoUWUxd3ZQNnpCTjBMNW9rcjJyOUF4bG1BRFN6MnAxZjZ2eFlYQ2RsbHBoMjE1VVhISFlMcFlpTk5qU01ZbnBKUk5VcUlXaTVnQzZDQW5mMGhlMlppejBRa2s2YmlLb1JabEJBWWZSVzhFUk1XWWNwb0p6Znd3R0c3dkJ5S3Roa0U5UU9OR25aWjZuSGZBajZsR0Zz?oc=5",
"source":"Google News: ethereum",
"published":1796038010,
"score":0.358,
"coins":[],
"count":1,
"sources":[
"Google News: ethereum"
],
"macro":false,
"big":false
},
{
"title":"TradeFlow issues $10M commodity note on Ethereu... - Pluang",
"link":"https://news.google.com/rss/articles/CBMipgFBVV95cUxQN2p2N2VOdlhHODB0b3hLblR3UHBFZFdjLTdVbF9ManNNdGJhTi1ZaEI3eWZpbXZ5QzFLcVJjRDhjYTdqMUI1NE80OWlWbFpfU0xLR2ZhTE5GS1VJR1kzZEpENk83OW1mYWpnUENaUnM0RXBISThVR2RIQVZsdFVsUGo2ZkFMdVo0dFd5RGtpLU9GX1BtaTNhRFRHdTJsUkhxZ0FnUXZB?oc=5",
"source":"Google News: ethereum",
"published":1796038009,
"score":0.0,
"coins":[],
"count":1,
"sources":[
"Google News: ethereum"
],
"macro":false,
"big":false
},
{
"title":"China Tightens Regulation of Cross-Border Gambling Funds Moved Through Crypto - bloomingbit",
"link":"https://news.google.com/rss/articles/CBMiVEFVX3lxTFBxYjJCUl9kM2lrYWFwakxJbDlaNlYxV2k5RE9HOHF0YkpoSHNMd2ZRaHUwM0t3NF9QUXMtOXNmVGNSVFMyMk1YVk5oclRxMlYyME85OA?oc=5",
"source":"Google News: crypto regulation",
"published":1796038002,
"score":0.0,
"coins":[],
"count":1,
"sources":[
"Google News: crypto regulation"
],
"macro":false,
"big":false
},
{
"title":"Bitcoin Price Prediction: Levels to Watch After 5 Straight Weeks of Spot ETF Outflows - CoinGape",
"link":"https://news.google.com/rss/articles/CBMitAFBVV95cUxOQkNVYmR1VllpZ3ZvVzVTZzJyMWh5aFZUVlpPRXdvZ1NNblpZdXlNUWpZME12TENMS1VlTXpiQXAtQVQ5RUs4RnZad2liVE5JZE5CYzBFYjFyaFh6eE51dXU2azAtWG51Q2ZuMEZvY1gzRDQ3M0lVcDk3ai1kMUZ0bXBUMTlVOXVyUURSaWNfXzdDZkdYVGdUWnROOVNpcjZhTjlhRld0cmNZMDVhdTV0T1psRkk?oc=5",
"source":"Google News: bitcoin",
"published":1796037969,
"score":-0.716,
"coins":[
"BTC"
],
"count":1,
"sources":[
"Google News: bitcoin"
],
"macro":false,
"big":true
},
{
"title":"Jensen Huang Returns to Nvidia and the Stock Jumps 32%. Here's Why I'm Still Not Buying. - The Motley Fool",
"link":"https://news.google.com/rss/articles/CBMiqgFBVV95cUxPemlCYWdPemdEa1liM0dtT19iazhINE1sLXFZM3ZWT0d1TmpobW1mbGJHVEF3NzFSZ1J0OW9tbWhTNkg1QjBkZjh5NlVqWmNYeG4wQ3NRYW15WVU5MzFad3AzUm5mZWpJY3dKSVNLbFlXbS1uRE1wREFyNWdVWDh3SzlYejIyZFVreTl2SXRQT1VUUEtiMjlzLWEyMHJVYktuWjhqTXJmQ3ZpUQ?oc=5",
"source":"Google News: Nvidia",
"published":1796037842,
"score":0.635,
"coins":[],
"count":3,
"sources":[
"Google News: Nvidia"
],
"macro":false,
"big":false
},
{
"title":"Nvidia-Backed CoreWeave, Nebius Face Nasdaq 100 Axe — Today, What About Strategy? - Investor's Business Daily",
"link":"https://news.google.com/rss/articles/CBMipgFBVV95cUxQejRnMmdnUXd2VDF5Vk9xQ1lTb3NMMWJWanhnaTNSb252VFFEckFiQkhJVGVDVmNvNlpEU29BS2lRNFk3Qkxjc1RfVnpRLWpzQWlWbGFvcFE1SDdYZExfSlZEOU1mZHRKbmV5Szk3dmpaa0gtTWd1MXl6NldhM3VVRlJKeXNnZWoyWjJaaHhPUkNBcV8wdzA3V3hBTTlJWmhQUXY4MWtn?oc=5",
"source":"Google News: Nvidia",
"published":1796037840,
"score":0.0,
"coins":[],
"count":1,
"sources":[
"Google News: Nvidia"
],
"macro":false,
"big":false
},
{
"title":"Trump Adviser Downplays Nvidia Chip Leak Fears. Congress Still Wants Answers - Yahoo Finance",
"link":"https://news.google.com/rss/articles/CBMinAFBVV95cUxQbnpFZ1MxWG9WbUd3ekU2emJpSjhSNXlYUUpMc2tqNkJWSHktUDdOdm0yaHNNb0RvNUEtdGpwSC1UekdPMGVLSFN2cThSc052ZmhuLXVOaWQyZXFmd2xCNTRuYVN3bk5iZEV5RnFpUVJRdW81aUVMRERmWnpqc0oyYUVaZEhrWWdFN24zd2UzV2hZZU5nclYxUXpHLTM?oc=5",
"source":"Google News: Nvidia",
"published":1796037830,
"score":0.0,
"coins":[],
"count":1,
"sources":[
"Google News: Nvidia"
],
"macro":false,
"big":false
},
{
"title":"Nvidia stock closes lower after company opens probe into CEO Jensen Huang - ABC News - Breaking News, Latest News and Videos",
"link":"https://news.google.com/rss/articles/CBMinAFBVV95cUxOSGdCVXFUbVFHRGZpeE1wVjZ1ekhMRHh0aVZmSG5sZTl6Q1dSeUVwTFBsQ09iTlVHNURTT3M4b2ttTGRqU0xWQTlUcld5dG55Zlh6ay11NFY2VGQ0djc2NWliS1RSYnVqYWRyajRUZ0YtWWtVaDRxcHNJcjlCUGw3bGFFWDgyT2J5M2d3aGNtYldaZXpDTWdJdm9aTDPSAaIBQVVfeXFMT0Z3cEdFWWhNemxyYVlQWFJEQm8tYllLbm1MTzFZektNR0RKczg3b2U1NXNfVkYxWklzQUR6bHVqQ1IyaU9KWnZER3VLUlRITnFaU3VhRTR6alp4dUhOeXFKM3BUZG1XeTQ5WFBRUGtBYlBRY3F6dzhYSkZNX3RuUFZKS2RHN1Z5MlNsTjdKelk5Q2RmT1hwT2hqU1h5LS1kQzh3?oc=5",
"source":"Google News: Nvidia",
"published":1796037671,
"score":-0.751,
"coins":[],
"count":1,
"sources":[
"Google News: Nvidia"
],
"macro":false,
"big":false
},
{
"title":"YZi Labs invested more in robotics than crypto in 2025 and 2026",
"link":"https://cointelegraph.com/news/yzi-labs-poured-more-capital-robotics-crypto-two-years?utm_source=rss_feed&utm_medium=rss&utm_campaign=rss_partner_inbound",
"source":"Cointelegraph",
"published":1796037399,
"score":0.0,
"coins":[],
"count":1,
"sources":[
"Cointelegraph"
],
"macro":false,
"big":false
},
{
"title":"Bitcoin May Be Near a Bottom, but Immediate Rebound Seen as Unlikely - bloomingbit",
"link":"https://news.google.com/rss/articles/CBMiVEFVX3lxTFAxWFQyUjZ1aW1ueUw5ZWF0RG1mMTBvamYycTVMYTNROWxqY2owWWFfek14ZDR6eW9tTVRZcEtQaTZ6b2JTLUllOXc0NHBPdHQtbmFKcg?oc=5",
"source":"Google News: bitcoin",
"published":1796037257,
"score":0.635,
"coins":[
"BTC"
],
"count":1,
"sources":[
"Google News: bitcoin"
],
"macro":false,
"big":false
},
{
"title":"Crypto Fund Custody: the Structure Behind Switzerland's Bitcoin ETF - FinanceX Magazine",
"link":"https://news.google.com/rss/articles/CBMipwFBVV95cUxOZ2xmbHdSMU5faC1PcC1DOW5KLWpvN1UzWG9yYURPZlp4X0JncVQ3R0k5X2ZmZU9xWGthdi1DbUlQR1U0TVJwQkdRUDFKZXZNSzhmX3BfdUpRU0l5Yi1WUVNMZG5PNjdHQlMtTkpldXNtNEtjSExPX3d1U1JNNUJhSm5jcGdKWi03SmZ5ZTBicXNvTG9zalR3WUVNZW5sVGE5VTdLb3Rkdw?oc=5",
"source":"Google News: bitcoin",
"published":1796037154,
"score":0.0,
"coins":[
"BTC"
],
"count":1,
"sources":[
"Google News: bitcoin"
],
"macro":false,
"big":false
},
{
"title":"Nvidia Stock Premarket Today: NVDA Slips Ahead Of Jensen Huang’s Washington Testimony - Coinpedia",
"link":"https://news.google.com/rss/articles/CBMiwAFBVV95cUxPVmFwTVU4Ym8tUTNhMUJlQ05jd3ZkZ1I1NkxreU5hc0M3UlMyQy1ZVHpwMzhYM0NaQWVydUdMNkxscWl5Y1liT0dCS0tDQTZvekxsTjlTREl2TVg4Z3k5MXRCU1BHXzZsX1A5VXoyZ1lrd0RTNXBUTUQ1cl83R3NwUmluUXJZSWhJcXVrTEtXNzlTWUd3Q2xFWDAzYml0cjV3LUhBZjhSOERCdmVuZm1tX1FCa3FOa1ZKQUFfSnpFVlXSAcYBQVVfeXFMTTZQSmtyT2lNSHFXUlp3bTk3eVFPbU9qM0ZXUWlTRkNuWWIyRmVaNEFQekJmTUVnYnhQQ3VTRTNDd0RzcENHR3dRbi1CS2ctcHI3ckZic0x5ckt6VFAyVjBGV2h3LVI0M2tJZ1FoZVdVSzNkT3dESGJaSzhmMl95R2xEb21vSVVkRTJTa3lueWhCQ0lPQlYyRERuU1NXOUhOdzNyODVWaV9vN2RhUmp0Mm5MOE1XQjVROGdBemxKWlgzOFVvY2l3?oc=5",
"source":"Google News: Nvidia",
"published":1796037120,
"score":0.0,
"coins":[],
"count":1,
"sources":[
"Google News: Nvidia"
],
"macro":false,
"big":false
},
{
"title":"China Brings Crypto Fund Transfers Under Cross-Border Gambling Rules - www.tokenpost.com",
"link":"https://news.google.com/rss/articles/CBMiW0FVX3lxTE9PSjRjWHVoTWJJNlg1dVl4eHhCUU1pTlBtY255dTgtc0oxa1pTRnlMNXJXbkVHMG9uUTNZQlFEdktqbV9PLWtwLU4xYnZVMzBSWGRTZGQwN2ROc3M?oc=5",
"source":"Google News: crypto regulation",
"published":1796037076,
"score":0.0,
"coins":[],
"count":2,
"sources":[
"Google News: crypto regulation"
],
"macro":false,
"big":false
},
{
"title":"Could quantum computing threaten Bitcoin and Zcash? - investingLive",
"link":"https://news.google.com/rss/articles/CBMikAFBVV95cUxOaG9NQmdzWUJ2dm9OTkE5Tk5PUUF1SXRmM3JNdWV6TGtpbElILUdDY21wMmJWemFQZE1WSUM4dTUzdnRHZUI1VUIzVFh4WTROMC12cDBEVGVDbmN1Y3JSR1ViY1ZnNUhIRFRyakZ3Z21Od1M1UlktVWhsZDFQa3hkM1BXTUE2MTdQNlAtRmlob2o?oc=5",
"source":"Google News: bitcoin",
"published":1796036999,
"score":0.0,
"coins":[
"BTC"
],
"count":1,
"sources":[
"Google News: bitcoin"
],
"macro":false,
"big":false
},
{
"title":"AWS Takes Aim at Microsoft Office With Three AI Apps",
"link":"https://thedefiant.io/frontier/ai/aws-takes-aim-at-microsoft-office-with-three-ai-apps",
"source":"The Defiant",
"published":1796036983,
"score":0.291,
"coins":[],
"count":1,
"sources":[
"The Defiant"
],
"macro":false,
"big":false
},
{
"title":"Gold eyes third consecutive monthly decline as Fed rate hike bets weigh - FXStreet",
"link":"https://news.google.com/rss/articles/CBMirwFBVV95cUxNNElYdGwxTWhtLTJhYUdndkpRcDhSTmFoemJVMFlOa2VDTmNZaU4zR2l1Y0Y4VGx1Y3pxRmVhN2hSdXY2a1ppcExOWEsxZ2lWUmlxUnNZVVkyNHJxUTZFWURYZDZzQzJCSlpNNXJybUpWVXJtUl94clVhdk53RENHUmNkbjNvRS1EcEdycFluOHNNZUlKQmxMU1BzV0NyLXlURjJRM29Fenc1ajg0WUpF?oc=5",
"source":"Google News: Fed rate",
"published":1796036966,
"score":-0.938,
"coins":[],
"count":1,
"sources":[
"Google News: Fed rate"
],
"macro":true,
"big":true
},
{
"title":"ETH price range on Nov 30, 2026 at 7am EST Prediction Market - Robinhood",
"link":"https://news.google.com/rss/articles/CBMitgFBVV95cUxPYW94MlhBSHpvbENpdmNRUTdNb0FUQXRkSDhueFpKN0d5MkxONDRtUVNPRE1veGxFWldLMENMVmE2LUZnTTgtRlR3RTN4TGFpYlBhd0lEX2FwenFqSjcwNkc1SVpxWklPTWxnWFpsZUVLSnFwYUtZT3liQ3ZlVlhMR1F1QzZ4RUFOd1ZWQ3E3TDEwQ0J5amYzY2hWVUdyQk9fN0hyZnl0R0VfcUpqWTRONkVlTC1uZw?oc=5",
"source":"Google News: ethereum",
"published":1796036848,
"score":0.0,
"coins":[
"ETH"
],
"count":1,
"sources":[
"Google News: ethereum"
],
"macro":false,
"big":false
},
{
"title":"SpaceX and Tesla reportedly in merger talks, could form major Bitcoin treasury - Crypto Briefing",
"link":"https://news.google.com/rss/articles/CBMiqAFBVV95cUxQdWRGVjFweTM2WUNLM3AybVBCdUJmeW44X2wyUnZuY3Qwa2s1TS1kVGdXdUs3WktxWWtSbDkwTzh5WnNTNEN2VmhhVXRkRkhNVTAtWE5BY3JFUGxXaXgzejlpMDAzcFV4Y25IdTdQRUMtUEpISjJIOGk4YTBURmpuU29JUk9jcE52NldfOThTRXhXMXlMQmdfNFdWc200NlBYRjFQTWVTdk0?oc=5",
"source":"Google News: bitcoin",
"published":1796036826,
"score":0.0,
"coins":[
"BTC"
],
"count":1,
"sources":[
"Google News: bitcoin"
],
"macro":false,
"big":false
},
{
"title":"India’s economy expands 7.9%, making room for a central bank rate hike",
"link":"https://www.cnbc.com/2026/11/30/india-gdp-q2-growth-economy.html",
"source":"CNBC Markets",
"published":1796036792,
"score":-0.588,
"coins":[],
"count":1,
"sources":[
"CNBC Markets"
],
"macro":true,
"big":true
},
{
"title":"Bitcoin Falls 32% and Gold Drops 16% This Year as Two Major Safe-Haven Assets Rarely Land at the Bottom Together - BigGo Finance",
"link":"https://news.google.com/rss/articles/CBMidkFVX3lxTE1UamhtR0RzMFBXWU12OGlPcGJDWDNxd3Jia1pCVndJTVQ5SUkyYkl0VDcxaWZOR2dZOVVpOHRVT2RONS11Q1BmUWhGanRXa0hIMHM2XzRHOEFUVnBOcVd6T3JIOGZOLTlTOWpxVmE4WGhJSUpkRVE?oc=5",
"source":"Google News: bitcoin",
"published":1796036700,
"score":-0.834,
"coins":[
"BTC"
],
"count":1,
"sources":[
"Google News: bitcoin"
],
"macro":false,
"big":false
},
{
"title":"Ethereum Developers Propose 16-Slot Attestation Window in EIP-8453 as Quantum Defense Takes Shape - BigGo Finance",
"link":"https://news.google.com/rss/articles/CBMidkFVX3lxTE1xUHI4WFVFcGJsd3dRYWc3RUtUWUo0eUZFSGxfSVF1Wml0T3VoRG9Bck5mQ0lOTjVaOXdhaG5SS3FsdkMyNFhoLUc5UWVZU1Z5TWZ1QklGV2pPWGpTY1JYZXF0MkJYMVRNVmVjSmFIU1FWc3ZnVkE?oc=5",
"source":"Google News: ethereum",
"published":1796036700,
"score":0.0,
"coins":[
"ETH"
],
"count":1,
"sources":[
"Google News: ethereum"
],
"macro":false,
"big":false
},
{
"title":"Bitcoin’s worst month this year exposes a troubling pattern around Wall Street’s opening bell",
"link":"https://cryptoslate.com/bitcoins-worst-month-this-year-exposes-a-troubling-pattern-around-wall-streets-opening-bell/",
"source":"CryptoSlate",
"published":1796036452,
"score":-0.086,
"coins":[
"BTC"
],
"count":2,
"sources":[
"CryptoSlate",
"Google News: bitcoin"
],
"macro":false,
"big":false
},
{
"title":"Market Minute: RSM’s Federal Reserve outlook for 2027 - The Real Economy Blog",
"link":"https://news.google.com/rss/articles/CBMiigFBVV95cUxQMmJNY2Z6ckJzdTdRNEVzM1pocFRYX0RxaXVEQ0ZGeGs2VVFlUVBoTjJvQ01TQjhYMzRyeWRFcU9OTkg5b19kVUxUb2E3SVNic1RENkdvTGZDZF9LMXR2djZ0bkxOdFZISzhwcFF2UTN0RVFFckNNUUx0WjVrVVdsdlctT1NmTnpSdXc?oc=5",
"source":"Google News: Fed rate",
"published":1796036439,
"score":0.422,
"coins":[],
"count":1,
"sources":[
"Google News: Fed rate"
],
"macro":false,
"big":false
},
{
"title":"Bitmine Immersion: Why It's A Contrarian Buy (NYSE:BMNR) - Seeking Alpha",
"link":"https://news.google.com/rss/articles/CBMiiwFBVV95cUxQSVRMTl9tdXg1U0w4TjR6REwzR0R6dWlQVU1lV1M0TW5OdUxYc2VuelVLVmdCTGpUQThCQUdWUkJYZldSQzI3TTNmQXJOWmtidUtNbWlzUE4yTXUzaXpBMWowMUZMaVZEZnY3MEx2bm5mbjBHXzZBeTJBczFBMDI4aHBFTl9INlQ2VmhZ?oc=5",
"source":"Google News: ethereum",
"published":1796036309,
"score":0.0,
"coins":[],
"count":1,
"sources":[
"Google News: ethereum"
],
"macro":false,
"big":false
},
{
"title":"Prediction: Here's What Nvidia Stock Will Do in the Next 12 Months - The Motley Fool",
"link":"https://news.google.com/rss/articles/CBMiqwFBVV95cUxNYWYybWtRNEFEejNwMlBpM1A0RHlyYXY3S05IRmdmMU1heS1za2Y4ZU02SlNIV05qVnZDS2E2MWVRY2ZERWxKdldOSi1LS3pIak1LMlFZVTBneVFocmpKX2dFeUROMDE4ZHlWT3dMRlFYRWMxVFdpb2t0MWw3LWVFZ3B0dTJmRUUxTFY0bm5QNk1Qb2NJN2poZEpHU3RhVVFEYmtZWUc2V2xRZ0E?oc=5",
"source":"Google News: Nvidia",
"published":1796036101,
"score":0.0,
"coins":[],
"count":4,
"sources":[
"Google News: Nvidia"
],
"macro":false,
"big":false
},
{
"title":"USD strengthens on expectations of Fed interest rate hikes and AI stocks. - Vietnam.vn",
"link":"https://news.google.com/rss/articles/CBMilgFBVV95cUxOWlFwWHJYYmdtWlJaWU5zVE4xRnRmQ29xd3FuclpsMW9mWDIxRU1OZDdjWGgzZUR6YkFVc0ZGSm5MN1J5UGNLaHBvbmZydTg2eHpvWno3REl3SXo5QjFiWnlMVElwUTFtaUFweDN4eFJyWUs2OENnTjk5RkVjUUhnOGdCOWtub0lPSnFBZ0UwNENoNlp2UEE?oc=5",
"source":"Google News: Fed rate",
"published":1796036066,
"score":0.0,
"coins":[],
"count":1,
"sources":[
"Google News: Fed rate"
],
"macro":true,
"big":false
}
],
"trending":{
"title":"Trendy na CoinGecko: EVAA Protocol (EVAA), World Liberty Financial (WLFI), Euler (EUL), Pudgy Penguins (PENGU), FIGHT (FIGHT), Pons (PONS), Bitcoin (BTC)",
"link":"https://www.coingecko.com/en/highlights/trending-crypto",
"source":"CoinGecko trending",
"published":1796036400,
"score":0.0,
"coins":[],
"count":null,
"sources":null,
"macro":false,
"big":false
},
"sources":[
{
"name":"CoinDesk",
"kind":"krypto",
"ok":true,
"items":25,
"new":1
},
{
"name":"Cointelegraph",
"kind":"krypto",
"ok":true,
"items":30,
"new":0
},
{
"name":"The Block",
"kind":"krypto",
"ok":true,
"items":19,
"new":0
},
{
"name":"Decrypt",
"kind":"krypto",
"ok":true,
"items":36,
"new":0
},
{
"name":"Bitcoin Magazine",
"kind":"krypto",
"ok":true,
"items":10,
"new":0
},
{
"name":"CryptoSlate",
"kind":"krypto",
"ok":true,
"items":10,
"new":0
},
{
"name":"The Defiant",
"kind":"krypto",
"ok":true,
"items":60,
"new":1
},
{
"name":"Bitcoinist",
"kind":"krypto",
"ok":true,
"items":8,
"new":0
},
{
"name":"Kraken blog",
"kind":"burza",
"ok":true,
"items":10,
"new":0
},
{
"name":"MarketWatch",
"kind":"trhy",
"ok":true,
"items":10,
"new":1
},
{
"name":"MarketWatch Pulse",
"kind":"trhy",
"ok":true,
"items":30,
"new":0
},
{
"name":"Investing.com krypto",
"kind":"trhy",
"ok":true,
"items":10,
"new":0
},
{
"name":"Federal Reserve",
"kind":"makro",
"ok":true,
"items":20,
"new":0
},
{
"name":"SEC",
"kind":"regulace",
"ok":true,
"items":25,
"new":0
},
{
"name":"ECB",
"kind":"makro",
"ok":true,
"items":15,
"new":0
},
{
"name":"Google News: bitcoin",
"kind":"krypto",
"ok":true,
"items":60,
"new":3
},
{
"name":"Google News: ethereum",
"kind":"krypto",
"ok":false,
"error":"429 Client Error: Too Many Requests for url: https://news.google.com/rss/search?q=ethereum+when:1d&hl=en-US&gl=US&ceid=U"
},
{
"name":"Google News: crypto regulation",
"kind":"regulace",
"ok":true,
"items":60,
"new":3
},
{
"name":"Google News: Nvidia",
"kind":"trhy",
"ok":true,
"items":60,
"new":2
},
{
"name":"Google News: Fed rate",
"kind":"makro",
"ok":true,
"items":60,
"new":3
},
{
"name":"CoinGecko trending",
"kind":"trend",
"ok":true,
"items":1,
"new":0
},
{
"name":"Blockworks",
"kind":"krypto",
"ok":true,
"items":50,
"new":0
},
{
"name":"CNBC Markets",
"kind":"trhy",
"ok":true,
"items":30,
"new":0
}
],
"errors":[],
"macro":[
{
"nazev":"Mzdy USA",
"ts":1796391000,
"min":5608.6,
"druh":"nfp",
"detail":[
{
"co":"Average Hourly Earnings m/m",
"ocekavani":"0.3%",
"predchozi":"0.4%"
},
{
"co":"Non-Farm Employment Change",
"ocekavani":"92K",
"predchozi":"165K"
},
{
"co":"Unemployment Rate",
"ocekavani":"4.1%",
"predchozi":"4.1%"
}
],
"reakce":"Silný trh práce = méně důvodů snižovat sazby (spíš negativní pro krypto), slabý = naopak. Reakce bývá prudká v prvních minutách.",
"zdroj":"ForexFactory"
},
{
"nazev":"Fed – rozhodnutí o sazbách (FOMC)",
"ts":1796842800,
"min":13138.6,
"druh":"fed",
"detail":[],
"reakce":"Trh reaguje hlavně na odchylku od očekávání a na tón: jestřábí (déle vysoké sazby) = negativní, holubičí = pozitivní. Volatilita trvá i během tiskové konference.",
"zdroj":"ručně"
},
{
"nazev":"Inflace USA (CPI)",
"ts":1796909400,
"min":14248.6,
"druh":"cpi",
"detail":[],
"reakce":"Vyšší než očekávaná inflace obvykle znamená déle vysoké sazby → tlak na krypto i akcie; nižší bývá pro krypto pozitivní. Pohyb 1–3 % během minut není výjimkou.",
"zdroj":"ručně"
}
],
"alarms":{
"active":[],
"done":[]
},
"markers":{
"BTC":[
{
"id":1,
"coin":"BTC",
"direction":"short",
"entry":59247,
"sl":59834.001250048335,
"sl_initial":59834.001250048335,
"tp1":58366.49812492749,
"tp2":58072.99749990333,
"qty":0.03407147769847697,
"risk_usd":20.0,
"notional":2018.63,
"entry_ts":1796041672,
"unrealized":12.95,
"tp1_hit":false,
"reason":"„Bitcoin ETFs near $6B in outflows before November’s final session“; sentiment BTC −0,06 (62 zpráv za 24 h); trend: cena 59 247 $ pod 50h průměrem 59 548 $; RSI 14: 42",
"quality":68,
"kind":"papir"
},
{
"id":2,
"coin":"BTC",
"direction":"short",
"entry":58820,
"sl":59440.55468326942,
"sl_initial":59440.55468326942,
"tp1":57889.167975095865,
"tp2":57578.89063346115,
"qty":0.03222923062094858,
"risk_usd":20.0,
"notional":1895.72,
"entry_ts":1796052670,
"unrealized":-1.51,
"tp1_hit":false,
"reason":"„Bitcoin ETFs near $6B in outflows before November’s final session“; sentiment BTC −0,01 (91 zpráv za 24 h); trend: cena 58 820 $ pod 50h průměrem 59 542 $; RSI 14: 37",
"quality":75,
"kind":"moje"
}
],
"ETH":[
{
"id":2,
"coin":"ETH",
"direction":"short",
"entry":1640.04,
"sl":1657.999270899954,
"sl_initial":1657.999270899954,
"tp1":1613.1010936500693,
"tp2":1604.1214582000923,
"qty":1.1136309548096077,
"risk_usd":20.0,
"notional":1826.4,
"entry_ts":1796047245,
"unrealized":6.9,
"tp1_hit":false,
"reason":"„Blockaid Detects Ongoing Atoshi Router Proxy Exploit on Ethereum - Tekedia“; sentiment ETH −0,04 (23 zpráv za 24 h); trend: cena 1 640 $ pod 50h průměrem 1 652 $; RSI 14: 42",
"quality":70,
"kind":"papir"
},
{
"id":1,
"coin":"ETH",
"direction":"short",
"entry":1640.04,
"sl":1657.999270899954,
"sl_initial":1657.999270899954,
"tp1":1613.1010936500693,
"tp2":1604.1214582000923,
"qty":1.1136309548096077,
"risk_usd":20.0,
"notional":1826.4,
"entry_ts":1796052670,
"unrealized":6.9,
"tp1_hit":false,
"reason":"„Blockaid Detects Ongoing Atoshi Router Proxy Exploit on Ethereum - Tekedia“; sentiment ETH −0,04 (23 zpráv za 24 h); trend: cena 1 640 $ pod 50h průměrem 1 652 $; RSI 14: 42",
"quality":70,
"kind":"moje"
}
],
"SOL":[],
"XRP":[],
"BNB":[]
},
"live":{
"BTC":[
[
1796041672,
59247.0
],
[
1796042054,
59348.0
],
[
1796042261,
59372.0
],
[
1796043657,
59566.0
],
[
1796046233,
59288.0
],
[
1796047245,
59154.0
],
[
1796048342,
58846.0
],
[
1796051489,
58820.0
],
[
1796052161,
58987.0
],
[
1796052670,
58610.0
],
[
1796053248,
58726.0
],
[
1796053848,
58896.0
],
[
1796054482,
58867.0
]
],
"ETH":[
[
1796041672,
1650.12
],
[
1796042054,
1653.78
],
[
1796042261,
1654.84
],
[
1796043657,
1658.87
],
[
1796046233,
1648.01
],
[
1796047245,
1640.04
],
[
1796048342,
1630.27
],
[
1796051489,
1632.31
],
[
1796052161,
1638.27
],
[
1796052670,
1629.96
],
[
1796053248,
1630.81
],
[
1796053848,
1635.32
],
[
1796054482,
1633.84
]
],
"SOL":[
[
1796041672,
70.91
],
[
1796042054,
71.12
],
[
1796042261,
71.17
],
[
1796043657,
71.39
],
[
1796046233,
70.87
],
[
1796047245,
70.65
],
[
1796048342,
70.4
],
[
1796051489,
70.55
],
[
1796052161,
70.83
],
[
1796052670,
70.47
],
[
1796053248,
70.55
],
[
1796053848,
70.74
],
[
1796054482,
70.7
]
],
"XRP":[
[
1796041672,
0.935369
],
[
1796042054,
0.936875
],
[
1796042261,
0.937585
],
[
1796043657,
0.941785
],
[
1796046233,
0.935757
],
[
1796047245,
0.93293
],
[
1796048342,
0.928215
],
[
1796051489,
0.928172
],
[
1796052161,
0.931168
],
[
1796052670,
0.925695
],
[
1796053248,
0.926639
],
[
1796053848,
0.928549
],
[
1796054482,
0.927469
]
],
"BNB":[
[
1796041672,
550.77
],
[
1796042054,
551.08
],
[
1796042261,
551.21
],
[
1796043657,
552.26
],
[
1796046233,
550.25
],
[
1796047245,
549.89
],
[
1796048342,
549.27
],
[
1796051489,
550.45
],
[
1796052161,
552.03
],
[
1796052670,
549.83
],
[
1796053248,
549.79
],
[
1796053848,
551.05
],
[
1796054482,
550.64
]
]
},
"rules":{
"risk_per_trade":0.01,
"sl_atr":1.5,
"tp1_r":1.5,
"tp2_r":2.0,
"min_quality":60
}
};
