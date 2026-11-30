window.KEDRIVO = {
"generated":1796048342,
"generated_text":"30. 11. 2026 15:19",
"url":"https://vpbusiness695-tech.github.io/kedrivo/",
"risk":{
"score":30,
"level":"green",
"emoji":"🟢",
"label":"Nízké",
"popis":"klidný trh, neutrální až pozitivní zprávy",
"components":[
{
"nazev":"Volatilita za poslední hodiny (14 h)",
"body":0.0,
"max":20,
"hodnota":"0,96× běžné úrovně (ATR BTC 0,69 %, ETH 0,78 %)",
"popis":"Průměrný hodinový pohyb BTC/ETH za 14 h dělený průměrem za 30 dní; 1× = normál, 2,5× a víc = bouře."
},
{
"nazev":"Volatilita za poslední dny (ATR 14 dní)",
"body":8.1,
"max":15,
"hodnota":"4,16 % ceny",
"popis":"Průměrný denní rozsah BTC/ETH v % ceny; 2 % = klid, 6 % a víc = bouře."
},
{
"nazev":"Sentiment zpráv",
"body":2.6,
"max":20,
"hodnota":"−0,10 z 167 událostí (kladné 22 %, záporné 35 %)",
"popis":"Negativní nálada zvyšuje riziko; smíšené zprávy (aspoň 35 % silně kladných i záporných) přidají 5 bodů."
},
{
"nazev":"Náhlý pohyb ceny (1 h)",
"body":8.5,
"max":15,
"hodnota":"1,69 % (ETH)",
"popis":"Největší hodinová změna z 5 mincí; nad 3 % u BTC/ETH = vysoké riziko."
},
{
"nazev":"Makro událost (Fed, CPI, NFP…)",
"body":0.0,
"max":10,
"hodnota":"Mzdy USA za 95 h",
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
"body":0.7,
"max":10,
"hodnota":"likvidace 1 h 5,0 mil. $, 24 h 11,1 mil. $; funding max +0,010 %",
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
"min":5711.0,
"hodin":95.2,
"reakce":"Silný trh práce = méně důvodů snižovat sazby (spíš negativní pro krypto), slabý = naopak. Reakce bývá prudká v prvních minutách."
},
{
"nazev":"Fed – rozhodnutí o sazbách (FOMC)",
"ts":1796842800,
"druh":"fed",
"detail":[],
"zdroj":"ručně",
"min":13241.0,
"hodin":220.7,
"reakce":"Trh reaguje hlavně na odchylku od očekávání a na tón: jestřábí (déle vysoké sazby) = negativní, holubičí = pozitivní. Volatilita trvá i během tiskové konference."
},
{
"nazev":"Inflace USA (CPI)",
"ts":1796909400,
"druh":"cpi",
"detail":[],
"zdroj":"ručně",
"min":14351.0,
"hodin":239.2,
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
"open":0,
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
"equity":2024.54,
"realized":0,
"unrealized":24.54,
"pnl_hour":21.36999999999989,
"pnl_day":24.539999999999964,
"pnl_total":24.539999999999964,
"trades":0,
"wins":0,
"losses":0,
"winrate":null,
"max_dd":0.21299999999999955,
"cur_dd":0.0,
"avg_r":null,
"avg_win":null,
"avg_loss":null,
"open":2
},
"moje":{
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
"price":58846,
"change1h":-1.248365914357974,
"change24h":-1.2599451532957073,
"sma50":59550.524000000005,
"rsi":37.550095430058676,
"atr_h":407.4333090558812,
"atr_h_pct":0.6923721392378092,
"atr_d_pct":3.7780230876357423,
"stale":false,
"sentiment":-0.023,
"news_n":80,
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
"status":"NÁVRH SHORT (skóre 76)",
"quality":76,
"suggestion":{
"direction":"short",
"quality":76,
"entry":58846,
"sl":59457.14996358382,
"tp1":57929.27505462427,
"tp2":57623.700072832355
},
"sizing":{
"sl_dist":611.1499635838218,
"sl_pct":1.0385582088567138,
"risk_usd":20.0,
"qty":0.03272519216514183,
"notional":1925.7466581499361
}
},
{
"sym":"ETH",
"name":"Ethereum",
"paper":true,
"price":1630.27,
"change1h":-1.6902852318639527,
"change24h":-1.3098409474950277,
"sma50":1651.3592,
"rsi":37.54799186933959,
"atr_h":12.670704409493037,
"atr_h_pct":0.7772150876537651,
"atr_d_pct":4.53878372344096,
"stale":false,
"sentiment":-0.067,
"news_n":24,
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
"status":"NÁVRH SHORT (skóre 78)",
"quality":78,
"suggestion":{
"direction":"short",
"quality":78,
"entry":1630.27,
"sl":1649.2760566142395,
"tp1":1601.7609150786407,
"tp2":1592.2578867715208
},
"sizing":{
"sl_dist":19.006056614239554,
"sl_pct":1.1658226314806477,
"risk_usd":20.0,
"qty":1.0522961393798949,
"notional":1715.5268271468613
}
},
{
"sym":"SOL",
"name":"Solana",
"paper":false,
"price":70.4,
"change1h":-1.3033841443325755,
"change24h":-1.5879338596647992,
"sma50":71.032678,
"rsi":39.532124299381806,
"atr_h":0.5430929938458867,
"atr_h_pct":0.7714389117129072,
"atr_d_pct":4.708420440429019,
"stale":false,
"sentiment":-0.466,
"news_n":2,
"top":{
"title":"BTC, ETH, SOL price news: Bitcoin drops to $59,000 - CoinDesk",
"link":"https://news.google.com/rss/articles/CBMisgFBVV95cUxOZmFPUmtwYVVxQUMwTDdEN2JDYXpGR0d6cjljeEkyZ3BRaEV6Ym1BN2Q4QmFZc19SbXNkR1ZmM2N6bUNEV0FKLWpYQmVmejlqdEhncGw5ZENJeVVob1NENDZPYVhRWFo2eHFCemsxNldyMlZTd21ROVN0SGZSUVhTNzNCYURDbkFHbWI3aG5ydWlEOEhObENLcncyVVN4WHM3VGVrQmE5a2NCZXR1OElCQzJB?oc=5",
"source":"Google News: bitcoin",
"published":1796031013,
"score":-0.537,
"coins":[
"BTC",
"ETH",
"SOL"
],
"count":1,
"sources":[
"Google News: bitcoin"
],
"macro":false,
"big":false
},
"status":"NÁVRH SHORT (skóre 88)",
"quality":88,
"suggestion":{
"direction":"short",
"quality":88,
"entry":70.4,
"sl":71.21463949076883,
"tp1":69.17804076384677,
"tp2":68.77072101846234
},
"sizing":{
"sl_dist":0.8146394907688301,
"sl_pct":1.1571583675693609,
"risk_usd":20.0,
"qty":24.550737137877583,
"notional":1728.371894506582
}
},
{
"sym":"XRP",
"name":"XRP",
"paper":false,
"price":0.928215,
"change1h":-1.2922614255923448,
"change24h":-1.2537124213437996,
"sma50":0.93721072,
"rsi":40.788463836356954,
"atr_h":0.006928758477865069,
"atr_h_pct":0.7464605159219652,
"atr_d_pct":4.5525398750537684,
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
"status":"NÁVRH SHORT (skóre 77)",
"quality":77,
"suggestion":{
"direction":"short",
"quality":77,
"entry":0.928215,
"sl":0.9386081377167976,
"tp1":0.9126252934248036,
"tp2":0.9074287245664048
},
"sizing":{
"sl_dist":0.010393137716797604,
"sl_pct":1.1196907738829478,
"risk_usd":20.0,
"qty":1924.3466742171217,
"notional":1786.2074482084456
}
},
{
"sym":"BNB",
"name":"BNB",
"paper":false,
"price":549.27,
"change1h":-0.5170930495811632,
"change24h":-0.4602120886601523,
"sma50":552.04476,
"rsi":41.77154873373796,
"atr_h":2.9344502927126572,
"atr_h_pct":0.5342455063470893,
"atr_d_pct":3.538830440304582,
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
"status":"bez návrhu – nejlepší long skóre 63: cena je pod 50h průměrem",
"quality":63,
"suggestion":null,
"sizing":{
"sl_dist":4.401675439068986,
"sl_pct":0.8013682595206338,
"risk_usd":20.0,
"qty":4.5437243787857,
"notional":2495.731489535621
}
}
],
"blocks":[],
"candidates":[
{
"coin":"SOL",
"direction":"short",
"quality":88,
"components":{
"shoda zpráv a trendu":25.5,
"síla sentimentu":27.2,
"RSI":10.0,
"zisk : riziko":5.0,
"riziko trhu":10.0,
"volatilita":10.0
},
"failed":[],
"valid":true
},
{
"coin":"ETH",
"direction":"short",
"quality":78,
"components":{
"shoda zpráv a trendu":30.0,
"síla sentimentu":13.9,
"RSI":9.5,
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
"quality":77,
"components":{
"shoda zpráv a trendu":27.3,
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
"quality":76,
"components":{
"shoda zpráv a trendu":30.0,
"síla sentimentu":11.3,
"RSI":9.5,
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
"quality":63,
"components":{
"shoda zpráv a trendu":0.0,
"síla sentimentu":35.0,
"RSI":3.0,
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
"coin":"BTC",
"direction":"long",
"quality":38,
"components":{
"shoda zpráv a trendu":0.0,
"síla sentimentu":10.0,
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
"zprávy nepodporují long (sentiment −0,07)",
"cena je pod 50h průměrem",
"skóre kvality 28 < 60"
],
"valid":false
},
{
"coin":"SOL",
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
"zprávy nepodporují long (sentiment −0,47)",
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
"coin":"SOL",
"direction":"short",
"quality":74,
"entry":70.91,
"sl":71.69414571579615,
"tp1":69.73378142630577,
"tp2":69.3417085684077,
"valid_until":1796048872,
"status":"novy"
},
{
"coin":"BTC",
"direction":"short",
"quality":68,
"entry":59247,
"sl":59834.001250048335,
"tp1":58366.49812492749,
"tp2":58072.99749990333,
"valid_until":1796048872,
"status":"novy"
},
{
"coin":"BNB",
"direction":"long",
"quality":77,
"entry":552.26,
"sl":547.8827148658769,
"tp1":558.8259277011846,
"tp2":561.0145702682462,
"valid_until":1796050857,
"status":"novy"
},
{
"coin":"XRP",
"direction":"short",
"quality":63,
"entry":0.935757,
"sl":0.9460527252334743,
"tp1":0.9203134121497885,
"tp2":0.9151655495330513,
"valid_until":1796053433,
"status":"novy"
},
{
"coin":"ETH",
"direction":"short",
"quality":70,
"entry":1640.04,
"sl":1657.999270899954,
"tp1":1613.1010936500693,
"tp2":1604.1214582000923,
"valid_until":1796054445,
"status":"novy"
}
],
"sentiment":{
"overall":-0.103,
"n":167,
"pos_share":0.216,
"neg_share":0.353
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
"fetched":1796046233
},
"liq":{
"h1_usd":5016818.808906667,
"h24_usd":11119240.15224,
"h24_long":10133907.15224,
"h24_short":985331,
"partial":false,
"last2h":5507104.152240001,
"now":1796048342,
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
3961546
]
],
"funding":{
"BTC":4.35804360046e-05,
"ETH":2.57589942733e-05,
"SOL":6.9834439863e-05,
"XRP":4.96787221473e-05,
"BNB":9.64754020953e-05
}
},
"funding":{
"BTC":4.35804360046e-05,
"ETH":2.57589942733e-05,
"SOL":6.9834439863e-05,
"XRP":4.96787221473e-05,
"BNB":9.64754020953e-05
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
"unrealized":13.66,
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
"unrealized":10.88,
"tp1_hit":false,
"reason":"„Blockaid Detects Ongoing Atoshi Router Proxy Exploit on Ethereum - Tekedia“; sentiment ETH −0,04 (23 zpráv za 24 h); trend: cena 1 640 $ pod 50h průměrem 1 652 $; RSI 14: 42",
"quality":70,
"kind":"papir"
}
],
"closed":[]
},
"moje":{
"open":[],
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
2024.54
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
]
],
"news":[
{
"title":"Cryptographer says forthcoming Anthropic result does not appear to affect Bitcoin or Ethereum",
"link":"https://www.theblock.co/news/ecosystems/2026-11-30-cryptographer-says-forthcoming-anthropic-result-does-not-appear-to-affect-bitcoin-or-ethereum-448079",
"source":"The Block",
"published":1796048285,
"score":0.0,
"coins":[
"BTC",
"ETH"
],
"count":1,
"sources":[
"The Block"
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
"count":1,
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
"count":1,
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
"title":"BitMine reports $10.9 billion in crypto and other holdings as of November 30 - Cryptonews.net",
"link":"https://news.google.com/rss/articles/CBMiWkFVX3lxTE1ZMVd6RF8tQl9sVjlVM3dQMFJYZmRFcTd1RG16TTQwVHNmYmxoRVVxbVNFZXk4STE1NXotN0ZsVm94ankyQU5JbWlCNVZDNzZ6ZU5qRXFXX2pGdw?oc=5",
"source":"Google News: ethereum",
"published":1796046958,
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
"title":"Nvidia Soared on Monday, but Micron Could Outperform It in 2027 - The Motley Fool",
"link":"https://news.google.com/rss/articles/CBMiqAFBVV95cUxQWjJYWDNTenFieTJFX252eVhYMkV2YjhNeko3a2pocEFoNWNZamFvXzV2M0kzbGJjdUgxMFNnZ1ZxQ1k5RWlyRjNWNHF2X0g3VzY1Q2tWVTRzdDFGai1Gd3lvTTdGd1pNRDdMa3B2MldnX2I1MUxHZWdmNjh3dkhsNWtMWVhMVkEwT0JSYl9jaUpfbWZiaW9pNUNMS1pKb3Q3bEUtaDJzT3k?oc=5",
"source":"Google News: Nvidia",
"published":1796046302,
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
"title":"Vera Rubin Already Hit $20B in One Quarter—Here’s How It Unlocks Nvidia in 2027 - 24/7 Wall St.",
"link":"https://news.google.com/rss/articles/CBMivgFBVV95cUxNY0I2ZkhUZVdkaGtocGtfMXpyTzlTMVFacTlEcUdyQUxQMUZkeGJyNUtzOEh3XzUycFNvU0syNTd3OWFFZFprTUtpajZ1RGRSeXBTYnZLMGtEcTRWM0FteWdBcUVTUlFzUUUxdHdqTXFtc0Q5Wm9XSFpEd2o4SXRrU3JoY295UC1tZFFrcXFTNTQxU1A3TnMzTnVMckNFYkFVMnlBTE1xVWFIWDJlWkVaczVnVEZ5Rk1VM050RXd3?oc=5",
"source":"Google News: Nvidia",
"published":1796046300,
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
"title":"Bitcoin put/call ratio hits highest levels since May 2021 - Crypto Briefing",
"link":"https://news.google.com/rss/articles/CBMieEFVX3lxTE00b1FQZFp3WURBMUEtLUx5emZUUVE4ZERxanB4R0RBU01QRXhGTlhKZjRQQjU3alF2Tll5VUNlZ1d2WU9ZSDZzcUxEclphRm5qbmZLRmR1NF92Z29kVlZIdFVVT1pZTmlpck5GQllKeWFXazZ4aEtkSw?oc=5",
"source":"Google News: bitcoin",
"published":1796045053,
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
"title":"Bitcoin Price Prediction: Will BTC Hit $100K In Q1 2027? - Coinpedia",
"link":"https://news.google.com/rss/articles/CBMimAFBVV95cUxQTkZ0S0Jid3lGS3BYTGpNMmJMM3lzT3VhVFp3LU5nQU9OZm96M0JDUzZGNVdGX3pyUXVORzA1LXpGdXVCOFdrWmxCZERxRzJuQk1tMlBma3NXbkM3ckZTaUJEcEpMNGdOb3Vxa01uSktYQVhEdzdaT2Nwb25QZW41eFk1SVRfVjJkWGZBaEx2N0xTaUtaRUVyYtIBngFBVV95cUxNQlkxVGVMNGhvV0F2RjdwMWFUek03Mlk3Z2RmMEI3ckt4XzdJZkh2ekY2cXM4aUFPZ0FKbzVyNnhoRUEtSmVyQUtWWTBZTVJLNVhqNjVZT3VoZi1yUFBkYloyMUZMczZyTC1BSWJkUjBrWUhsSTJFenVaMnJFd3RJNEtxdmUxTlB5UEpRMmphOE5RWHVnSlVlQUlwVGpDQQ?oc=5",
"source":"Google News: bitcoin",
"published":1796042050,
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
"count":2,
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
},
{
"title":"Strategy and Metaplanet Face MSCI Removal Today. What Happens to Bitcoin?",
"link":"https://bitcoinist.com/strategy-metaplanet-msci-removal-bitcoin/",
"source":"Bitcoinist",
"published":1796036023,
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
"title":"Bond traders eye US jobs data for clues on further Fed rate hikes - Hedgeweek",
"link":"https://news.google.com/rss/articles/CBMilwFBVV95cUxPMlZZZ3AyeThvYTBWU1dvSHBrSmhnYzBuZlpMSzdRd01xYmxnMl9wVk4tNnoxY0J3M0pFbFNtRl9WRS1PVGZDelh6WXNVb3NSVnBxc0x5Mjc2Qi1UN0h5M3d6X3RUbWpKVE50SzRxbS12MWxNY3hzdHZEeGRER0hUcFhiSlRsWlJ5VU9OWjQySEN6S2h3Znpr?oc=5",
"source":"Google News: Fed rate",
"published":1796036022,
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
"title":"Fed divisions over inflation cloud mortgage rate outlook for 2027 - Mortgage Professional America",
"link":"https://news.google.com/rss/articles/CBMizAFBVV95cUxNZGJmbVdKRGNPQnBLdWRGSjdDZ1JGY0Rpa1R0aGRpZ3pwQ3NWT0V5VDZueUtFSVNfSTc0WlNJQTZHWm9pSHQzakx1QmxPV0NJODR5UHBPa0x4eWVjWnJyT2t2VVhQSGp2c0xvcTMxWjVFTmlpWXZXMEJ4b2ZIZmhldThOOVJfa3hzQm5XZ2hodm5YclhFdGtDYWYzZnE1b1dGaklSQ2RHTU54NEtxR2RNbzlFMUdBUWFvRHpjUnZYa1hJMXgwVl92QURwWHc?oc=5",
"source":"Google News: Fed rate",
"published":1796035953,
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
"title":"What the SEC and CFTC can do while the CLARITY Act stalls - Crypto News",
"link":"https://news.google.com/rss/articles/CBMihAFBVV95cUxPdC15bXVGUk94TXl1Sk5lTTB3dzhoVmswdllMV0cxU0ZKd2JsZE5BXzVCcVY4MEx0SHBtZ0p1MUtHUU5lc29DN2l0UXNVbTZldGFMaDhaV0ZRM21DS0Q5T3Jyc2RTWGJIeldDVU03ODJKODFRcTJjYWloTjlUdG1uS2tBZ20?oc=5",
"source":"Google News: crypto regulation",
"published":1796035683,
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
"title":"Here's How Much a $9,000 Investment in Nvidia Stock Could Be Worth Following Jensen Huang's Return as CEO, According to Wall Street - The Motley Fool",
"link":"https://news.google.com/rss/articles/CBMihgJBVV95cUxPblo1SkFINnZkOE1DNG8tUkxGcDIweFBFNW5vM184clo5eXA4cllfZkt2QzcyNjNEMjBQam1pbGxtX2FwUzluUDFGSHNkNDZDdm1zc2FMRVI0MW5OTGtyX2l5N1czY2dQMURFbjdrNlJLQ2lEYUMzS3hoOUpxcmtfQlo4VUx2QnlTc3owLVl3R3ZWM1VpSmVSMU5sTHZ4bkdRWmNhTG44Uzc5SDlEQWFtRW1yWDZmb1BGRGVoT0ZQUEtQNVdrdkRydlNZMXI4TTJFSEVDbjFlYzVfZ0dlazItMWFrMU14VkpTQVQ1d3BmWVl4TmhEOTFDOHRVOFFtcWpFR2xBTUR3?oc=5",
"source":"Google News: Nvidia",
"published":1796035682,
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
"title":"Trump Is Bullish on Nvidia and Huang. Why the Shares Are Still Struggling. - Barron's",
"link":"https://news.google.com/rss/articles/CBMifEFVX3lxTE9pdVAySm9hblJGNzR4dUZYMnJtMnZzbnI4YkhmVmxyaVVLVVZuZ0pkaV9qY01sX09tbmNqTUp4VzVVWnhtNEZXVHFhamJQMjBveUNhWWxNX290dVROODNjc0lNTENFd0h0NldWTjNlX3FRU1E4WVdzQTV5alA?oc=5",
"source":"Google News: Nvidia",
"published":1796035680,
"score":0.716,
"coins":[],
"count":1,
"sources":[
"Google News: Nvidia"
],
"macro":false,
"big":false
},
{
"title":"Bitcoin Rebounds Above $60K as Binance's CZ Says Market May Be Nearing a Bottom - BigGo Finance",
"link":"https://news.google.com/rss/articles/CBMidkFVX3lxTE84N18xeTNvZFZTQkh0UG9SQml5YmY5emRodjdjdFJFNGhrc0x5OUduQnBUeF9YTWtzbHN1Q1lOUjV5clBhSVBGdU1FUll2WUdtYlR1ajFhWFJHZUlRaVpEeU9tWlExTDh2dUhKNHRSTXA2Z1J4dUE?oc=5",
"source":"Google News: bitcoin",
"published":1796035500,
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
"title":"UBS Sets $65 Silver Target, Betting Fed's Rate-Hike Cycle Has Peaked - BigGo Finance",
"link":"https://news.google.com/rss/articles/CBMidkFVX3lxTE9QZTR6WUJnYTNhRnQtd2hvTlpST3pmMUJONDQwQ2MwbllPbVVjWHYxSy1ObmpEM1ozY3dpNUVIczFaWHZPZkZsRzh3dlJXTHlSTTF2ejFzSWlCa05fNzd0RkNoM1JRbEplVmVYWERzcjhVMC1NRGc?oc=5",
"source":"Google News: Fed rate",
"published":1796035500,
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
{
"title":"Bitcoin Fights for $60K as Extreme Fear Continues to Dominate: Market Watch - CryptoPotato",
"link":"https://news.google.com/rss/articles/CBMioAFBVV95cUxQVk9JWl9RMVJsUDdveFRHX3I2SlFDalZPdlZCTlFBRjdFNWVvczlUdHJ5SkQ5UlRhdF8xYkRkZ3ZudDNUdVBFd2NPTDhUNkpnSTNaWW54QzlwbmhiTXU5VDdDcXVpUllfQlktLW9hT1ZxNDZFak40c0hsWGZDY0M5UHQ4NzlVVDdrOUtjYUdGblpldFVWaTlQUFRCSmtWY3Mt?oc=5",
"source":"Google News: bitcoin",
"published":1796035320,
"score":-0.537,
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
"title":"Morning in New York: Chipmakers Gain Ground Without a Flagship - Oninvest",
"link":"https://news.google.com/rss/articles/CBMimAFBVV95cUxOY1JwNUdzWXBraVlZS0R0azJPTzdZOFowSzBVeFJDdUN5N2V3clNIMWhHOXlSOHJrb05xdWNVeUlmbTl4elptVzhEYk9aTFZmMzZtTG9BNlBCSkpIZklGalRLeFV6cWhBTEZwTzh3RUwyODg0SGhCLW1DZl85RFk0RnBScEVCMDlpeENVbE9JNjJEUm1jcjUzUQ?oc=5",
"source":"Google News: Nvidia",
"published":1796035192,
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
"title":"US Dollar Index (DXY) nears 20-month highs on AI recovery and Fed tightening bets - FXStreet",
"link":"https://news.google.com/rss/articles/CBMivwFBVV95cUxNZHRPMzBPS2lfLTY2TW1MQW15cmJZQ053aDhJNFhKZmpGVE1NekZHaTZEa1VmY2RtckxReG9VcEQzLUY3M1pwcmV5S21XT2VuQkdBWUotQjRfSW16VThLT3JJdGhObENPTFlNNUJWalhjMUp2eTQ3T0VRUXV2UXg4Q2doSG5jVHhWVkw3RjV2aGVKS2FYd2hHb3lnQWdSSjBOTEtYS1d3SWdZMC1JMEJZRXQ1aUxaWlJhdkNvb1ctVQ?oc=5",
"source":"Google News: Fed rate",
"published":1796035183,
"score":0.537,
"coins":[],
"count":1,
"sources":[
"Google News: Fed rate"
],
"macro":true,
"big":false
},
{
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
{
"title":"5 Critical Insights About the Crypto Market Before Christmas 2026 - BeInCrypto",
"link":"https://news.google.com/rss/articles/CBMie0FVX3lxTE5nQU5yQ0oxaVJDZTVRSzY0NW9JVnNGRnJ5aWE3WjBQbmwyWnNzWWRxZTRNX0hQMC1sT29ETkozR05lRExBbElzZHktbUpZTlVsOHQ3NkF3aU1CVk4wXzkzU1NSM2dhNUZIYmdRTGpFOW8zM2xHUDBrUzdwaw?oc=5",
"source":"Google News: ethereum",
"published":1796035013,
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
"title":"US Stock Futures: Tech Shares Rally Broadly Pre-Market; Nvidia Stands Alone as Memory and Optical Communications Stocks Lead Gains - BigGo Finance",
"link":"https://news.google.com/rss/articles/CBMidkFVX3lxTE5wM0dsVWRMcDFPc05DU3NCck92ZnBpNXVZR05jV2xMcWtmTHl4S3ZmV0tqZ1hxeEh5aTlfN0E4ZFpQRWxDUlRaTVlaT2JldmFxTGdtYVhmOEFSSjBTakN3eUw5ZHJzS2lpeWhodUZNQjNxX3kyTEE?oc=5",
"source":"Google News: Nvidia",
"published":1796034900,
"score":0.929,
"coins":[],
"count":1,
"sources":[
"Google News: Nvidia"
],
"macro":false,
"big":false
},
{
"title":"World Liberty Financial Sells ETH and mETH to Repay Debt, Says It Sold No WLFI Tokens - CCN.com",
"link":"https://news.google.com/rss/articles/CBMiigFBVV95cUxPeFJUTkFyNHUwaHRocjJRT004V3BhU081S2xlM1VjNV9EV0F4MWZnbkoxakQyV3RaWVdpOFBQTG91amFfOEtoaUhxczN2Vndpbm5SdVVnbFM5TWZpU3dsaUFRSEtUcDVtR2VpYWxNUG05SGtxcG9XZHBXbWtHUXVfYzhCZHpoWElQbnc?oc=5",
"source":"Google News: crypto regulation",
"published":1796034868,
"score":0.0,
"coins":[
"ETH"
],
"count":1,
"sources":[
"Google News: crypto regulation"
],
"macro":false,
"big":false
},
{
"title":"Gold Extends Recovery from 15-Month Low but Faces Third Monthly Decline as Fed Rate Expectations Weigh - Yahoo Finance UK",
"link":"https://news.google.com/rss/articles/CBMihgFBVV95cUxPclM2TGJVMllnRmkyTG41MExHNE9Td2UyaUp3VWtBdm5GS3JscU5MNEltY09yazBkSEY1dlpicFRhQkF2bTZqNzc4b0dRS2VmSjJIU1gyTld3andVMVJIaUY3TzNra0ZIOEE0b1hZYUNoSC11d2hqeklsR0FwMzlxclgwX1ZZdw?oc=5",
"source":"Google News: Fed rate",
"published":1796034820,
"score":0.075,
"coins":[],
"count":1,
"sources":[
"Google News: Fed rate"
],
"macro":true,
"big":false
},
{
"title":"Gold Prices Rise to $3,655 but Remain on Track for Third Consecutive Monthly Loss Ahead of US Jobs Data - Yahoo Finance",
"link":"https://news.google.com/rss/articles/CBMilwFBVV95cUxPZGJzZ1FvMDg1dEF1cXFnNEdxV2xhUkpYUnpUck02bWxtWkd0MW5yQTFiSjNuZVlIcXZiakFzWWRwYnhELW1aQzdPTTZVUjVBZm5tek5MMW13WXBpVk41eU1NbVpSdklnaGNxU3BNVVNqMkhWcmpiS0ZOR3RSc3Q5NlR0VWhHMy0tM3pDTWpGS1BHR1dyN0Nj?oc=5",
"source":"Google News: Fed rate",
"published":1796034704,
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
"title":"Bitcoin Loses $350 Billion in Crypto’s Worst Month Since 2022 - PYMNTS.com",
"link":"https://news.google.com/rss/articles/CBMipgFBVV95cUxPQVlDd0dvSHlqMEt6al9nZlR3cWZtSkJnRmxfUGhmSWFRdU5Nbm81a0NqZld3SF9OMXVEVnRhLS1EVm41dms2dnFQY1FKeGVwYXNfWmMtS05DbktQTzZwMWl2TXE1ZU94dzZDV2lraFphYUlvTnZkSTdmUkhwdnd1M1JRVE52UXBKNDYwdUhsbXV5M1dBTlRtWXlmWVlkUHpFd2h2V1ZR?oc=5",
"source":"Google News: bitcoin",
"published":1796034642,
"score":-0.269,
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
"title":"Coinbase CEO: Case for Bitcoin As Strong as Ever - TradingView",
"link":"https://news.google.com/rss/articles/CBMiqAFBVV95cUxPaVAwVDJzX0N6Y2RyTDMyTFZzT2NPNEVyd2o3NU5RZUFRM0pINzdNNERHeHEzSDVnOHFENlhPbHVPZUc4YmI2OF9TT1ZJeWZFNlJlRTdqMVFIUjl1d1FIclZHTXpQTGpmUzBIaWcwcVZROE5uZ0RYTGtJSDd4RGprNVpWMUFNSTZDTjdnWHZGcTVtOHdSams2aGE5WnJqa0JxSkxpZ0ZEamI?oc=5",
"source":"Google News: bitcoin",
"published":1796034613,
"score":0.358,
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
"title":"Prediction: Dec. 1 Will Be a Massive Day for the Stock Market - The Motley Fool",
"link":"https://news.google.com/rss/articles/CBMipAFBVV95cUxQZFA5Zk5YNDJyQ1NEQ0U2Zm5mODdFRk9kdzBUTzJ2MnRFd0pRN2tnMS0xS1RnTVZVX3ZSNHJOMnh2Q1pHQTJpbWNxZ3JWTnJsclVqeGszXzlzWHh2ZF9Ycl8zY3M3TnZRVkNPd3FjN1YzMEVwWnJUa041ZDM3MVNTMGpUbUVmYjFfNVBoUzdwbE96X1MwbU5nLWozYWY1a2lnVTZJNQ?oc=5",
"source":"Google News: Nvidia",
"published":1796034602,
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
"title":"Nvidia Stock: Congress and GTC Collide This Week - The Motley Fool",
"link":"https://news.google.com/rss/articles/CBMilAFBVV95cUxQUHlxMExHRHFBeWh1blkwRW1SbW5oY2NCbVhFMlJlbWJTRUNqTXkxYTU0THZrYjBFU2kweWRwQnpLenhNUkc3UWw2T2paa2ZyQ2hocGJhTmNHeXU3WXQwaUV3cGV0M1BROHYtSTlDSmZkeVRYWHZHaTNCb0JoR29EWGJTSDN3WGpJUHA3N1JsSlNtdjhK?oc=5",
"source":"Google News: Nvidia",
"published":1796034602,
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
"title":"What Happened to WLFI? Trump-Backed Token Halves in Weekend Plunge",
"link":"https://decrypt.co/384236/what-happened-to-wlfi-trump-backed-token-halves-in-weekend-plunge",
"source":"Decrypt",
"published":1796034596,
"score":-0.896,
"coins":[],
"count":1,
"sources":[
"Decrypt"
],
"macro":false,
"big":false
},
{
"title":"Ethereum wallets gain programmability with ERC-4337 and EIP-7702 but face security risks from malicious contracts. - Pluang",
"link":"https://news.google.com/rss/articles/CBMiogFBVV95cUxPaVZaaGFkU25pc25zX0t6NXRoY2xFWkcxLWFWa3R1TENadmhzRmJ3SFBSVlZ2X1VoTWpKMkIzRUtCNkdrdk1KTDJJbXEyRkx2SUoyNE1qSE9IR1pzX2g4QUtsN0lJRm0zZ044T3Q5emJpRTJtSl9RRUhzWmt0VGJiTTVCU2ItZjBvb1dRa19uUHV0c0dCSl9Qajl6Z3EzVXFjMFE?oc=5",
"source":"Google News: ethereum",
"published":1796034514,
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
"title":"Is Bitcoin Nearing the Bottom? Binance Founder CZ Makes a Striking Statement After $60,000! - Cryptonews.net",
"link":"https://news.google.com/rss/articles/CBMiWEFVX3lxTFBPM3ZVb0pkRGFtTDBDWlNhSkk4V0pDck5pNW9jbHhFcDFuaTZ6QkhpYy1GTEs1eGhCUU1oSGtNWFFDckprZWNGdEo3RGFwVUhjUlhKUUM4UFY?oc=5",
"source":"Google News: bitcoin",
"published":1796034485,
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
"title":"GOP senator rails against Dem whose family sold Nvidia stock just before scandal and pleaded ignorance - The Independent",
"link":"https://news.google.com/rss/articles/CBMisAFBVV95cUxOTEFmSkhZaW9ERHpzcGh2QlNTRTdvZU4xb3BvQi1EYkJJX0UxLTZfM3o5ZzVvTElONWdNOElOVXNCeWh3VE9NcFozMThUeVV3U3ZaZU42MHB5SGRJSnZfVms4SE8zUDVhUEdjRm0tMVpBeE1ZR05uMjZsOGJGYU04SzVEU1RBTWNEREZpNUhid0lwd20xeFl3Z1BneU8tZWZNV2R1VUJWajRaeExMWXZvMw?oc=5",
"source":"Google News: Nvidia",
"published":1796034420,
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
"title":"Can Bitcoin Bridges Work Without a Custodian? - Securities.io",
"link":"https://news.google.com/rss/articles/CBMid0FVX3lxTFBRdkwxREs0elI5X3JUZjIyQUdQWEN6MU9QbUFpWUZWQUVXUTJvSG15ZUYzTDg5ZzlkTjhQMWkxMmR4Vk5DdlRpV2I2MDNDQWZFcUlJN0E3dDRDNWtPd01vQ3FGNU1yOUtxeUJfRW9DZVlSOHVLbjZr?oc=5",
"source":"Google News: bitcoin",
"published":1796034288,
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
"title":"Stock Futures Rise As AI Shares Extend Recovery—But Nvidia Dips Ahead Of CEO Congressional Testimony - Forbes",
"link":"https://news.google.com/rss/articles/CBMi6gFBVV95cUxPVHdSZlJwa09EenhVQVVXVmRuSk9UTnRGT25GMDlOT1Z6SzZMTThfTFJrd0NaN0VfdFF6b1lGOFJLdEI5bU5GamZDM3FMbVNockttU3ZKUllUWkt3aEZCa241RGQ5MEpacXl3aXdXSmpTbmtsZHZGbTFfdzR1aHZsS040Q3B4OWE5LUh5ektRVGI3bEFfMG9LaUpMem1ScWRocmFIelFYWDFTWWlmRnFCRkR5ZUNiMWZBaUhwZ2lhT3JLcG1HM3RqWFV0dW96c2xlb3pReFR6TVBPZFp3bWFkOF9DNlF0d1ZzU1E?oc=5",
"source":"Google News: Nvidia",
"published":1796034161,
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
"title":"US Stock Futures Rise as AI Sentiment Improves, Nvidia CEO Prepares for Congressional Hearings and SpaceX-Tesla Merger Talks Advance: Dow Jones, S&P, Nasdaq, Wall Street - Yahoo Finance",
"link":"https://news.google.com/rss/articles/CBMikwFBVV95cUxQTkM3cC1adnBaWnU5NjRONTRSdU9mdDIxalcxVGhEdURWSTdnNzlhMnkyQlhDV0tjLWhLU3p4ZHFDa1E2ckRiUWZfbmtSSnpGZ0g4bEdXN1FIdmRSSjY0MVE5YmxYSzh5ekJKdnBOTzBaTWlvQ2tkSUlkRlZFUFZUOWI3WG9DODlhX1dtY1lRZ0dxNG8?oc=5",
"source":"Google News: Nvidia",
"published":1796034087,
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
"title":"What Is the Fed Dot Plot? How to Read FOMC Projections - MLQ.ai",
"link":"https://news.google.com/rss/articles/CBMiSEFVX3lxTE1lQlpkczFRdWZMa2pRT2MtVmVnd05Va2gyZUdaVmwtWU9aQk1CeXpjZkFKVnAyWlRHWXQzQTdCTzJGMXpIMmhieA?oc=5",
"source":"Google News: Fed rate",
"published":1796034007,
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
"title":"Worst November since 2018: Three things to know in Bitcoin this week",
"link":"https://cointelegraph.com/markets/worst-november-three-things-know-bitcoin-this-week?utm_source=rss_feed&utm_medium=rss&utm_campaign=rss_partner_inbound",
"source":"Cointelegraph",
"published":1796033997,
"score":-0.037,
"coins":[
"BTC"
],
"count":2,
"sources":[
"Cointelegraph",
"Google News: bitcoin"
],
"macro":false,
"big":false
},
{
"title":"Lighter Token Rise Amidst Unconfirmed CFTC Filing - The Cryptonomist",
"link":"https://news.google.com/rss/articles/CBMiaEFVX3lxTE10aDY2U0VaZ1liLUNkbXk0VU5lUkJydDVtaXhTN3FlaWcyWlNhZUh2YWRzaEFXSEtiWXBLM2xsLXc0anQzbm4wYWlfWF91Tm40V015UmpHcHI3cjg1LXA4NzE2aVp0VGZZ?oc=5",
"source":"Google News: crypto regulation",
"published":1796033960,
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
"title":"Kalshi Prediction Market Legal Status Faces US State Court Challenges - The Cryptonomist",
"link":"https://news.google.com/rss/articles/CBMiggFBVV95cUxQeV9oVVY5Ul8tZ3VYWWdOOWxrMkJhSlNCMWhseGt3TUFyOXN1c1BBazg4S2tLMVl2b0NldjNHdWVpT2dMUEk0WTdNV0NXdXp1bmVhUHhFaElTNjhla1NSRlRJOFoxb0N5bmNWa2t2N3h3UUVUXzYxUGNlZFJrdzNfLXNB?oc=5",
"source":"Google News: crypto regulation",
"published":1796033850,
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
"title":"Core PCE at 3.3%: Is the December Fed Rate Hike Already Priced In? - KuCoin",
"link":"https://news.google.com/rss/articles/CBMilgFBVV95cUxNUmVsbm1UUFZIN3JLT0c0U3ljcjlFclM5cGpiRzE3akZQSXBqVDdteHJFMjVUZl9mdmlKYThWZWxqM3pPQ0JGTk5TRHpBbnQzNGwxN01MbkxIZVJvenVJdG9VUmhDQkF1TUN0b1VhLTRwd3ltdXlTZ1l6bDJ0dl9JNW9WYWlTUzVFM3gwVTBFSU9TTmhUeUE?oc=5",
"source":"Google News: Fed rate",
"published":1796033760,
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
"title":"My husband, 60, maintains his dad’s house. His sister lives there for free. Can we evict her when their father dies?",
"link":"https://www.marketwatch.com/story/my-husband-60-maintains-his-dads-house-his-sister-lives-there-for-free-can-we-evict-her-when-their-father-dies-e8c33053?mod=mw_rss_topstories",
"source":"MarketWatch",
"published":1796033700,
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
"title":"Can AI Stocks Drive a Bitcoin Rebound While Buyers Accumulate BTC? - KuCoin",
"link":"https://news.google.com/rss/articles/CBMinAFBVV95cUxOWlI0OC0zcXVOdXpSdFBaMVRTQ0Rja1hONHJmUVRHS1BVTFptcTRxLWQybXNDRlhOSEdlRmJEcHVkVV85S29NMVpiMVh5aXZpYU9Ka1MxeEE0dlhQZkt4a3prMHZsTjlzOUFkX2tmS0FHWU1ERmltTXVfRHF3OFE2NFQwOWZnWWdoY3lpU3VwNTd4SUVlM1dPT3djaEQ?oc=5",
"source":"Google News: bitcoin",
"published":1796033700,
"score":0.874,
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
"title":"Stock Market Forecast for December 2026: Wall Street Weighs Fed Rate Hikes Against AI Turmoil - Barron's",
"link":"https://news.google.com/rss/articles/CBMiggFBVV95cUxOa3czd1BNNVFPUklqRHB5d1dfVzVBTnBrQlI5Q2Y5MmttbWdSVWlVRXdnblB2Mk02U2x3ZFM4dHV1V1RyUlVpUllGMGVvRGJrOTd5T2F0OU1pVW9hWGRFYzdLb2JaQTBQb3BHYzJfakJJR1hmU1dRSmM1NFE2MTdhcVB3?oc=5",
"source":"Google News: Fed rate",
"published":1796033700,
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
"title":"Ethereum post-quantum upgrade revises validator rewards - The Cryptonomist",
"link":"https://news.google.com/rss/articles/CBMid0FVX3lxTE9aUFlYYmNzU3VkLURIVURtWDhnMU9wdnpiZzczSmNCZXNUcFVteGpnQjg2LUJfQk51OGYtT2o5Q05KMDI5ZkREaDg0cEc4UVlBWVotWV9ZckwwbEwxVFZBMWpCczNac1VoSWN4WDlfU2lOM3g4dVhV?oc=5",
"source":"Google News: ethereum",
"published":1796033655,
"score":0.537,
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
"title":"Russia Crypto Sanctions Impact: Trading Shift Explained - The Cryptonomist",
"link":"https://news.google.com/rss/articles/CBMieEFVX3lxTE00NVBIcWktcUhmN3FpT3daWEtoSkZhbnlEeGJ6VktaWTMyZDZmWGNLaDFnV0NaS2xKeTI0MUFKQV8wTnlNWkFGZTdrd0lTTi1LVUVPQjJlTDJYU1JudlJUYUtfMS10b3pzQS1QVlZMN0hYdXhpNG0xZA?oc=5",
"source":"Google News: crypto regulation",
"published":1796033528,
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
"title":"Why Has Ethereum Chosen Keccak-256 for Its Next Security Upgrade - KuCoin",
"link":"https://news.google.com/rss/articles/CBMigwFBVV95cUxNSlVvWFMyZngwV1VyNFEwZXE5MVM5emFpMFdYWG9FOXJLVWxqVHI1M0hVSERUSktQSkM3S1Z4NEtLTEU4NjFoeWIySTNvbkk3TThZYzh3VDVjZFl1Tk5KeThQUElDamhVV0VsQm5jcmc2cDZKbC1FbVpxTUpDY2w1VVRLcw?oc=5",
"source":"Google News: ethereum",
"published":1796033520,
"score":0.537,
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
"title":"WisdomTree receives $5.14M in Bitcoin and Ether... - Pluang",
"link":"https://news.google.com/rss/articles/CBMilwFBVV95cUxQR2JPNHpoV0pvRzBZVHVEX1dlT1BKa21ydWNUU2Z2Nmh6dGlCdDhxRFYtTnQ2b0dTYW9IVjYyalZhbjN6YnFHSXRsNDdrZHZBM0RlZG5pb1dRS1VYQ0wwdDQ4UUN1cklDYnF4ZnBCdkc3TmZUQ0dGSWJWY1RxQjR1WkFzSURFQkpXT1VTbTFLODliNU9aaFNz?oc=5",
"source":"Google News: ethereum",
"published":1796033305,
"score":0.0,
"coins":[
"BTC",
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
"title":"Nevis weighs $1 billion tax-free zone pitched by Bitcoin investor Olivier Janssens - Cryptonews.net",
"link":"https://news.google.com/rss/articles/CBMiWEFVX3lxTE00eHpnMWk0OEdOazl3dS1iV1NaaUhRdmJxalB0aW5jenlIY19rMUE2VWU5YVh6Y3drTC1PODltT0ZKN3lTZmg2NnZiWUhjckZ1NkRDQWFqemo?oc=5",
"source":"Google News: bitcoin",
"published":1796033290,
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
"title":"Bitcoin climbs back above $60,000 as AI stocks rebound - Cryptonews.net",
"link":"https://news.google.com/rss/articles/CBMiWEFVX3lxTE14aDJsdFhSUk1KcDQ4aVNiUUNma25heG1SdEhsS1JzcU16U3k0UkwzSk4ycGFXZkk2Tk5jWF9ueGEwNGQxM1VuTUYzZlp3Ql9tZkpNSy1RVlo?oc=5",
"source":"Google News: bitcoin",
"published":1796033287,
"score":0.905,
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
"title":"XRP spot ETFs pull in $6.98 million as Bitcoin, Ether and Solana funds bleed - Cryptonews.net",
"link":"https://news.google.com/rss/articles/CBMiWEFVX3lxTE9oQ1JUTXNZbTZDWTFiNjVNSWUwMG53MFg3SmJKb1NJV1U0YlZNNUQzWmJBRmx2SzZKajZacm1yQVBPNVlWeFpuT0V4aXZCUEVGeUNjcHItSEg?oc=5",
"source":"Google News: ethereum",
"published":1796033285,
"score":0.0,
"coins":[
"BTC",
"ETH",
"SOL",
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
"title":"Cathie Wood calls Bitcoin antifragile as AI hacking fears grow - Cryptonews.net",
"link":"https://news.google.com/rss/articles/CBMiWEFVX3lxTE1YWVBIRHE2M051STc2NUFiN01mVFpzQTlQNmtUdk5ZZ2lZQ21sVmo0ak1hZWozRVNDcUVyM1IzUDBrNzgwR1NkNHcydEV4TU5NYUhoemtWN2I?oc=5",
"source":"Google News: bitcoin",
"published":1796033249,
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
"title":"Stocks bounce in risk-heavy week, Nvidia back in spotlight - Euronext Markets: Real-time Stock Market Data | live",
"link":"https://news.google.com/rss/articles/CBMimwFBVV95cUxNcGJ2blo3aGo5QXM2NjJvbVBxd2NwZ2NTUy1qdWc3WFRjOGJkR3BLUDh1Q2dmUVhGWWlXaVQ4TDcxdUYwczRtVEoxeG5vY01WaDh1M0J4b1lLd0dQaDd0TU5oUHctb0FUNHd5MTlXaUttUkdOdEtLOEo1ME9VZWRrUEJGS2VLWWRaR1RqY2NtdURaYlctQnFMazBBdw?oc=5",
"source":"Google News: Nvidia",
"published":1796033106,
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
"title":"Trump Family’s Ties to Nvidia Draw Questions and Criticism - The New York Times",
"link":"https://news.google.com/rss/articles/CBMimAFBVV95cUxQWWNzd29NMGh0dXY2TDN1SGpad1NpdlgxYWJ6NVRWWHhUOEtHZTBRWTM1NGZMdDJTOGNHbG04LUlTdi1ORjJuYXcyRW0tR0lxM285dVlzUmlsYTJLN2huZm1BU28wRVE5SWdabDZuR0syMEVlZEw5bVFGTkJPRThfcFJXNzdUUW9pN3hxZ1hORzRUWjRVTEtXYQ?oc=5",
"source":"Google News: Nvidia",
"published":1796033060,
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
"title":"France’s Senate Passes 2027 Budget Part With Crypto Fine Increase - www.tokenpost.com",
"link":"https://news.google.com/rss/articles/CBMiW0FVX3lxTE94Wk5fQlJObDdfZEY5ZnF4akhkeGlPUEwtNzVjZlRaSzE4TTc5Rk1veE5rRjRTM2dqdmYzSDBuRGZ3WVNFV1VHcmowN1J5TVNlQkVKRjZTeUxobkk?oc=5",
"source":"Google News: crypto regulation",
"published":1796032921,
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
"title":"Miley Cyrus got married in Frank Sinatra’s former Palm Springs home, and it’s a vacation rental",
"link":"https://www.marketwatch.com/story/miley-cyrus-got-married-in-frank-sinatras-former-palm-springs-home-and-its-a-vacation-rental-6874b413?mod=mw_rss_topstories",
"source":"MarketWatch",
"published":1796032920,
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
"title":"Steven Spielberg sells palatial L.A. ranch for $22.3 million—that’s $8 million below asking price",
"link":"https://www.marketwatch.com/story/steven-spielberg-sells-palatial-l-a-ranch-for-22-3-millionthats-8-million-below-asking-price-0fdef9ef?mod=mw_rss_topstories",
"source":"MarketWatch",
"published":1796032860,
"score":0.197,
"coins":[],
"count":1,
"sources":[
"MarketWatch"
],
"macro":false,
"big":false
},
{
"title":"Piero Cipollone: Interview with The Asian Banker",
"link":"https://www.ecb.europa.eu//press/inter/date/2026/html/ecb.in261130~cc79fb101a.en.html",
"source":"ECB",
"published":1796032800,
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
"title":"U.S. Stocks Set to Extend Rally With Nvidia Conference in Focus - WSJ",
"link":"https://news.google.com/rss/articles/CBMiqgFBVV95cUxPbVl6RnJ2VVVpRTJfdFlXQ3UwVDNlNnJUTVF4bFJXUFFkR0lLQjNobGVJc2RocWI4Rmh3eDlBOW5Nb3JmSmJPRVZfY0NQZ3J2VE5BeF9MdmNfVVd3Vmt5azRRV2F2UmpXc1MtNVRJZzhXQjI3Y2ZwTTJSUjVYX3hoRXJhRHFYUzNxQ3V0TlZSUGZmR2tLRnZZR3BoZkxjaU5YNnZhYm12WDRUQQ?oc=5",
"source":"Google News: Nvidia",
"published":1796032800,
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
"title":"The Bank of Nvidia - The American Prospect",
"link":"https://news.google.com/rss/articles/CBMilwFBVV95cUxNSkxDUEpxcm9HVGJDZFNVTUd3VWE5TUR6RVFFQ2xzX3Nwb2ZDNi02QU40bnRYSDdhMHQwUndhdjdFSDNLbm5DNkt5c3RzTGlBSVRodndndUQxM3RaVlJMc1ZweDdwdENUYm9mdlFySG9kQm1XQ09RUVIzS0VaNXpyR3hqQWpPbkVFX0RLRkhtbng4eWdPM2Yw?oc=5",
"source":"Google News: Nvidia",
"published":1796032800,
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
"title":"Switzerland Approves 57 Crypto Tax Partners as France Rejects Wallet Disclosure Rules - Analytics Insight",
"link":"https://news.google.com/rss/articles/CBMiwAFBVV95cUxPRzNOaXozbk5zaXRBM2pBTTFnOFp4TG1KbTFFczRhX3JndncycVFwVWRRbFlYaklsR0Ytcms1dnZZUHdKR0NHdm1VbmNRaFkyU0ZIb1hjeTh2Q0REaFJndWJWeW5SeXpVM0NoT2JmQ2ExRVBiU1VZR24yLWMzaU40aXVXd3ZCZW5ZUjgzVXpfcFpUN0JNb0Q1cW5tRjQ1cmR6dkZ2WDVJWlk1OWpZZk41QTR0Rk1zY2dnVVZCX3d1SDLSAc4BQVVfeXFMUFRpem9Ia0czVVJsUXRhNmVodjg2QjBDYVJ3QkNVaXotMXJFT1JsUVBsUi1uLUNrbE9vclVadWRrZ2xZZVVGWVZpTjZjQzVFR2tod2pFcjJtNFYwWjFuSkNHYkJfdUVNM1A2M3dDZmlvdUxoRTBEMU1hVkdzdEVPeUNJTUZFUXJyck43R1ZKaGJnY1BxTmxFcFFwREVfZWNzQ1JjWTk5Mm9BMkM0TFo5NU96X3VoSGhwYkJXSEs3alNxeXZCVHZfTC1Vd2hvTXc?oc=5",
"source":"Google News: crypto regulation",
"published":1796032798,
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
"title":"U.S. jobs, Strategy exits MSCI, Nasdaq extends hours: Crypto Week Ahead",
"link":"https://www.coindesk.com/markets/2026/11/30/u-s-jobs-strategy-exits-msci-nasdaq-extends-hours-crypto-week-ahead",
"source":"CoinDesk",
"published":1796032786,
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
"title":"EUR/USD Remains Near March 2025 Lows as Fed Decision Approaches - Forex Factory",
"link":"https://news.google.com/rss/articles/CBMijAFBVV95cUxOMTZhN1ZheTN0ZTBKLTFQVVVXWW5NdzRCQnR6TEVER3JOZUVxMEtmWjB0RU5vN2tHMTBiN2dIaEcwYlVEcEpFaV9NZTljb0kweFY2TjV3LVFNU09GQ05CYkwyaGZva0hDcGJ2VkhSTVZsWmhTMGhTVHdtT0tobl9qNnl2UnhsS1BKSHpZWdIBkgFBVV95cUxOdi1RakxrV19RUVg1dF9McWdxS1U1aWRYZi1EdlkwTFJaVVg1SmNwcjJjYkdyOG1Qc3o4bFBLTTFIYTY4T2NNTXFwLU04dGxoRndCb3phc1dmUEllM2EzVFF0UXp4VGxIZW1iTk5CWEhWNlBxRnZxOTd5MlJYcXV5ckJqU3FuaFlIendoLXNPZXpadw?oc=5",
"source":"Google News: Fed rate",
"published":1796032740,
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
"title":"MiCA and Bitcoin Payments: What European Merchants Need to Know - finchannel",
"link":"https://news.google.com/rss/articles/CBMirAFBVV95cUxOcVc1WVJWbmpRb3pqd1lEcVBfaWEyc1IzYllSbjJ4cjZaQzFKVXFZQ1lkbThadTRDSTFmdldnV3cydVAyemdMZ3pWS1hEbXR5UGp4ZXY0MENDUXBSWUJPb1NldEdiV2VKeDRROTBqZXgzNG1oVGNkUUNMckwyQzZGdzNuUHlEaGVNal9IYnhEVVVQNHNWRDY3ajNtZ2VENURCZjhxSlR2QkgzaVNK?oc=5",
"source":"Google News: bitcoin",
"published":1796032625,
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
"title":"French Senate advances 2027 budget with higher proposed crypto fines",
"link":"https://cointelegraph.com/news/french-senate-approves-first-2027-budget-penalties-crypto-platforms?utm_source=rss_feed&utm_medium=rss&utm_campaign=rss_partner_inbound",
"source":"Cointelegraph",
"published":1796032599,
"score":0.149,
"coins":[],
"count":1,
"sources":[
"Cointelegraph"
],
"macro":false,
"big":false
},
{
"title":"Binance ETH Short Squeeze Fizzles as $549M in Aggressive Buying Fails to Lift Price - BigGo Finance",
"link":"https://news.google.com/rss/articles/CBMidkFVX3lxTE5HaEFXbmVyU000MVFsLXhnLUhMbjZiWWctQlFydnlFa2x3ZjdFU2pKTlVIRldKaWhvV1NEMWxWRDBQVEdDU2hsellWa2o4ZFVORUFEWlBxemxndmsxSTdVZmJSSGwtYnB1VW9NMjhjdU1qWXQteGc?oc=5",
"source":"Google News: ethereum",
"published":1796032560,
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
"title":"After Jensen Huang's Return as CEO, Here's My Prediction for Nvidia Stock by the End of the Year - The Motley Fool",
"link":"https://news.google.com/rss/articles/CBMi0gFBVV95cUxPZUpVY0xtcjdCcFNTZFE5emRXQW5jWXQyM3VEU0xFWnVRdzVVVkNDZjJQU0V1NzA0d1ZIMjRpbjdhVEt6eWdqSkgwMG91Z2lGUkRjaGM1V0xKREVNejFaSzBWVHVFRGtacmJrZldQbWdMVlFiSXVIZmlnUlRiUlB6ZVNHeUFSenNtVEZxcUZLZVp3NzlFVUxfNjc3OERoY2NPLWt1VnNsU05CREhUeFV2UzI0TkFKWjl5aElSWm5ZT2VQWlZBTkZ3ZDhQSm1uS3Niamc?oc=5",
"source":"Google News: Nvidia",
"published":1796032502,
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
"title":"Bitcoin hovers near $60,000 as bearish sentiment refuses to leave - TradingView",
"link":"https://news.google.com/rss/articles/CBMiyAFBVV95cUxPbnRRbTBOYzMyNGYzeGtlcjNiQ3pZRFYxYW1CdExpSmFfT3NMb2xJbWhBOUE5cjNza05PWl9VYUZ5d2E5Qk5XTzZ4RmxkTXhpdVJtMXpXZW9ldnNILUN0YXB3MXdIYjJrRHNQRVlRTXRjZjVHVE1Qd3FvZjg3ZVplSVBmZVdGTms2Z2lZT0E4YlB3M3RkOHB2OXIzLUY3Rmw5MUdZTmphZzRpUXV6aFJqQUNOS0xEanlBaTliUk1ob1QtamxhV2lHcA?oc=5",
"source":"Google News: bitcoin",
"published":1796032369,
"score":-0.716,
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
"title":"Jensen Huang’s US Congressional Hearing Nears, Raising Downside Pressure on Bitcoin - bloomingbit",
"link":"https://news.google.com/rss/articles/CBMiVEFVX3lxTE5WNGVBang0YTVleS1VbkczeUNjYlNYT19tejZfNGpUQXNFT1FzVGpXcHZBSjhFcW5fMUJFSnZjcFNfci02ZVhIckdjOGh3bjZlekNJQw?oc=5",
"source":"Google News: bitcoin",
"published":1796032314,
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
"title":"56% of Bitcoin Supply Is Underwater. What Happens Near $47,500? - TradingView",
"link":"https://news.google.com/rss/articles/CBMiuAFBVV95cUxNVjZ6YjJCVTNnYlBmR1FaaTRtVWhHb0hJekpuNWlCWWZtQlV2T2JLb20tYlFRMzJJaExKWGJjTXZUUktMU3VrZDFCNWE5bWlDRkExa1g4R3c3ZDJEdVVPTUpzLWpmek5vY1BiOERxbGpwZnFCaXlmZXNfUEc2RWxwV2xmbS1tM1NEYUFSMUZXcVN0Vkx5U1pZTHFDbVNuT3R3Z29pX1BGMXRDLWdVdFhUU3NXMzhiRXlK?oc=5",
"source":"Google News: bitcoin",
"published":1796032245,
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
"title":"Bitcoin ETFs face major trading overhaul after record $5.8 billion investor exodus - CryptoSlate",
"link":"https://news.google.com/rss/articles/CBMiqgFBVV95cUxQYkFwdm9VZkNuQnB6anFqMVc1QWtLSFFXSDVxTjk2a01hZ0FvaTVCanVncHRZUXo4dWNSZW1GTi03LVkzRzZ1WnJDSVQwNGxsMGVFOHN0VnpaOVk5NGY2ZjE2U1FSLTRRMHJxeGd5Ui1iZnRLTk9maDlmX25tSXNUZGduQWtIZE1FQ0pGejJZbHlHOVBhWk1uWFNkNmlpTVlOemNEbm9RTG9IZw?oc=5",
"source":"Google News: bitcoin",
"published":1796032239,
"score":0.356,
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
"title":"Gold set for 5.3% monthly fall as Fed hike bets lift dollar - Forextraders.com",
"link":"https://news.google.com/rss/articles/CBMimwFBVV95cUxQMkVqUjdYZjZYSnJRWnNVZGc4d1RrbDZFRF8wMkM2MUItVFBqM016akY5Vk5COW1HOWRmZUpPY2ZtY0dqb0NPWjNwbWoyMUhkT0s0Qnh0Q3Y4OFRuTDd5Um9yd3dHN1BLeU4xeW13NFVCWndiVjRDeGFrU3JrR2tZOUNiVHYtQklZNkd2RjV4dzgxRFhQbjk0T1VaSQ?oc=5",
"source":"Google News: Fed rate",
"published":1796032088,
"score":-0.422,
"coins":[],
"count":1,
"sources":[
"Google News: Fed rate"
],
"macro":true,
"big":false
},
{
"title":"Strategy Faces $1.6B MSCI Sell-Off as Saylor Teases Bitcoin Buy - CryptoRank",
"link":"https://news.google.com/rss/articles/CBMiogFBVV95cUxOYkZqOFpKdFRVOVBZSHlPV2RHSVNlN28xd0FaWHhMcEZHdE5PZ3poR2FlSWFUSmhMVzMzVG40akFXZER4R0tnZFRJUXEtU2VtSV9QNEt2UUk2UUEwRXh3Q3hfVEt0eFVjdWZEdkVMelc3dTJUaHVjWU5oc2NBdEx4V1Z2bFNTMmZMVVFHWFZRLW9fbHpSUnVsYzBVSGgxejBGWWc?oc=5",
"source":"Google News: ethereum",
"published":1796032053,
"score":-0.809,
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
"title":"South Korea Tax Panel Advances Crypto Tax Delay Bill to 2029 - www.tokenpost.com",
"link":"https://news.google.com/rss/articles/CBMiW0FVX3lxTE1ZX1hnWDlkV2Q0RjVyVDR1SnQ0U3N1VkRSOVpidWpNWENneVBYNTVxMTdqNGNiaU5UZjFXSnEyRHAwMGpWWXRVOTRhNk9TR0xEQk8wN0ZfNkVFQ2s?oc=5",
"source":"Google News: crypto regulation",
"published":1796032022,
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
"title":"Bitcoin remains under pressure near yearly lows as the fundamental backdrop remains unfavourable - investingLive",
"link":"https://news.google.com/rss/articles/CBMi1AFBVV95cUxQbU5fWEJwcERMNGd2OUlYNEVLNFdUYTBOS3o2bWsxSUdmRmE2YllnbTZiLUhIUXV2c1IxcTJVa0NidXRucFhwX2ZWT1NiSHYyNlpaZ1JTdWY4ekhURVJFRlBxX0RmOEVkaldGYmoxN0llQmlPcTZDQlVNX2lOTDdQekdaTkt0REQ3bjVzZVRhV3RicmF5bmJhTV9YUVhWVDJNNGZJTVVBa29PTWpTSFUyYlltcERLdjNNUUZKcXZNYW4zNWJhTWpjN1VDeEtTWnk0b1ctMA?oc=5",
"source":"Google News: bitcoin",
"published":1796031984,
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
"title":"Bitcoin Chops Around $60,000 as Fear Lingers After Drop to $55,100 - unchainedcrypto.com",
"link":"https://news.google.com/rss/articles/CBMilgFBVV95cUxNenF3WURJUHJRZk9wRVhWY2RPalk4YS1oVTh2WV9NbzJ6ajhDdElZYi01WG94WkFiWUx0MkxoTnVDbFQ2c2lfeFQxY01KZmMydUp5UHZVVldQOEZRa3BZTVNfTWhrTmNCdEdFa0JTX3hhRlEyUUhxZVhHSngtdjNmMThiMXk4MmFiMzBQQlAweDN6c0VELVE?oc=5",
"source":"Google News: bitcoin",
"published":1796031900,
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
"title":"WisdomTree receives $5.14M in Bitcoin and Ethereum from Flow Traders - Crypto News",
"link":"https://news.google.com/rss/articles/CBMikgFBVV95cUxQbXBxMmlmTzg1TF9XaFlUTl9YMk95ZVJtQVlGWnAwdVo0ZjJDc2R2MDBBQ09FSl9MckE2eV9wbzI2Wkx0RG5tODNRY1ZjalJUV1VmYUR3WUx4R0FtVm1SWW9JVHRfSXVLNW04MjNmcGpCeVpZR01wRDNVZzJUYkw0Wk1zN2pkMTB1dUxFNGFwWUJPZw?oc=5",
"source":"Google News: bitcoin",
"published":1796031892,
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
"title":"Pound Slips as Fed Bets Undermine GBP/USD Recovery - TradingPedia",
"link":"https://news.google.com/rss/articles/CBMilgFBVV95cUxPNUk2Tm1zMzZrdmxjVkRQVHhyejRaUWZySkt6MFhoUnlNVWJEZjI0Z2ZLRlk4NXYyS1YzTFhUUGRwRFo2NFJoS2NlNW5XY2hQWW5NUU1tY0h6SVlPQkRseURKeDVYbDVTMmVUNVladU9ObGtjQ213UU5vX0t3UWJ0Yy0xYnRGNnBiLWNsazNuYlNVdUlab3c?oc=5",
"source":"Google News: Fed rate",
"published":1796031569,
"score":0.537,
"coins":[],
"count":1,
"sources":[
"Google News: Fed rate"
],
"macro":true,
"big":false
},
{
"title":"Strategic Challenges And Options For Nvidia - Semiconductor Engineering",
"link":"https://news.google.com/rss/articles/CBMifEFVX3lxTFAtMmxHVWczUjVVZHJKMVk2VkxxRlFfTllUTEhhaU5iRmFPczAwTHZRUTI2d2NQUE4zaFdZRDltbExwa2M3V3ZNX1lFVWtBXzNoODZ0UXlLYlhyRl9DblFTNXNLM2JSbEVFLWI3cm15LXc5ZUNST2tLaWpxTkc?oc=5",
"source":"Google News: Nvidia",
"published":1796031556,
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
"title":"Crackdowns & Failures are Shrinking Bitcoin ATMs’ Footprint - FinTech Magazine",
"link":"https://news.google.com/rss/articles/CBMimAFBVV95cUxPUUhyLUUtZzEtWGYwcnhaQ2owMUN5Z3pGVVhKZ2RIa1o3WDZvRU1zTXpjUFRoQ1UwQmg2cVFQODFYdER3UV9VVHdsYmp3MVlSNHp5eF8wNEpsZ0tYM21maU5VTl9YMi13MllGUENBeFFrZm1SdlRuaGN6UHJXX3c3NW9Gd0hoMzBEVHZTUHp3ekNzNnZJd3N0Qw?oc=5",
"source":"Google News: bitcoin",
"published":1796031532,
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
"title":"Taiwan Cooperative Financial Holding on Rates: 70% Chance Taiwan's Central Bank Hikes Half a Code in December, Fed to \"Tighten First, Ease Later\" Next Year - BigGo Finance",
"link":"https://news.google.com/rss/articles/CBMidkFVX3lxTE9xSXZyLV9TZmxBaHNaYnVpRFlwcHZJNjlzYWY0cVc3d2NTV2Jxdnh5bWR4VUM2MkdoVmF3eHlSRkNPWUxPUmZvOEhRc2c3UlVpektIV2E0ekM0SXpObW1ELTROYmNLUTdkLUQ4T0w3MUxhU2w1NUE?oc=5",
"source":"Google News: Fed rate",
"published":1796031300,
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
"title":"BTC, ETH, SOL price news: Bitcoin drops to $59,000 - CoinDesk",
"link":"https://news.google.com/rss/articles/CBMisgFBVV95cUxOZmFPUmtwYVVxQUMwTDdEN2JDYXpGR0d6cjljeEkyZ3BRaEV6Ym1BN2Q4QmFZc19SbXNkR1ZmM2N6bUNEV0FKLWpYQmVmejlqdEhncGw5ZENJeVVob1NENDZPYVhRWFo2eHFCemsxNldyMlZTd21ROVN0SGZSUVhTNzNCYURDbkFHbWI3aG5ydWlEOEhObENLcncyVVN4WHM3VGVrQmE5a2NCZXR1OElCQzJB?oc=5",
"source":"Google News: bitcoin",
"published":1796031013,
"score":-0.537,
"coins":[
"BTC",
"ETH",
"SOL"
],
"count":1,
"sources":[
"Google News: bitcoin"
],
"macro":false,
"big":false
},
{
"title":"LayerZero developing hash-based prover to add second post-quantum path",
"link":"https://www.theblock.co/news/ecosystems/2026-11-30-layerzero-second-post-quantum-path-447648",
"source":"The Block",
"published":1796030928,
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
"title":"Ethereum proposes new validator incentives ahea... - Pluang",
"link":"https://news.google.com/rss/articles/CBMikwFBVV95cUxQSmV0MGlKcHcxREtJVm5YLUVlcV95SExTSDJ6QTJLVlM3S01FN2Zrc2xOS0JoUW1lNGJkRlFMYW1qMGNEQ29EN0tVaUdHdXZuaUY0MnRCc3J5RUJSd2pQemxkUUFqWDBDcTVVOGhDLTVUazhsU0k1Y0dKREJyZEllcGNfQTFVT2ZSbGZUNERhTUVOTjQ?oc=5",
"source":"Google News: ethereum",
"published":1796030792,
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
"title":"Ethereum proposes new post-quantum rules to upd... - Pluang",
"link":"https://news.google.com/rss/articles/CBMikwFBVV95cUxPeVBuMXZLWDMtM3lMZXI4VmFLUlVoRGJCYXRvZmU5X3hyckZnTGlCMlgxYUlFdnZVY2xUY2xHbUVwU2NINWEtT19iQm9hdzRrUDFoN1RLbzNQQzJpZ08zaE5sNjd2T3E2YVJRYXF0cmVxVXFUeU9tYVlESXc0aExIbXNELTVObVhnVW9DZlB0RHZiRjA?oc=5",
"source":"Google News: ethereum",
"published":1796030792,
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
"title":"Forget the Nvidia/Jensen Huang Saga: The Bond Market Has Been Sounding a Warning About the AI Trade for Months - Yahoo Finance",
"link":"https://news.google.com/rss/articles/CBMimwFBVV95cUxNRUZ6eGptVU9Kd2ZLOS1vbDVRNnZ2dlM4TmNhc1NVYWRfYmxRczVxSnNFQ1pxUm54SzVmcVo0NEtSWXJFLTZNQkJ1Qlc3UHF0cmZUQUlfTUdjR2VPNkpMbno4SHVxNzlwQUZRb19Yc1RWV0tzV05uMkRfOWhzZVB5WVZ2ek5fQmN5ZXp5cjgwTGtCVE50MWhDNVlOUQ?oc=5",
"source":"Google News: Nvidia",
"published":1796030762,
"score":-0.422,
"coins":[],
"count":1,
"sources":[
"Google News: Nvidia"
],
"macro":false,
"big":false
},
{
"title":"Enron Vs. Nvidia. How Much Risk Is Already Priced In? - Real Investment Advice",
"link":"https://news.google.com/rss/articles/CBMioAFBVV95cUxQMmt6OS1FWHBWMkhPdWdfX3BrZ2xlYlNNd204RzQ0aUZqdjRXQmMydUh4TFlnZ01fRWt5anNfUjJoX1RwQmprNmliVmZ5azRKVmlob1dZZnFvUGtLeXZqRkFFdEpOa3NIc1BrY2V4Z0dNVnZxVUNLNGRWQ1R6WnBOZmw1cmU1dWdEbG9VaW5zZ0hlV01xZk9PZXExQ1BhdWRj?oc=5",
"source":"Google News: Nvidia",
"published":1796030243,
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
"title":"Nvidia Drives Rebound as Bitcoin Holds $60,000; Fed to Set December Tone - ForkLog",
"link":"https://news.google.com/rss/articles/CBMimAFBVV95cUxOOEFzSWstNUhSdnBBZmU4dW90dEJfM3JsMzB0RTVYcFRWVGM2RC05ZFlueUo2UGFvdHJFSFBxSE55RWpaUVZ4Uk40NGE5SmEwVFBkM0FqbVU3cHRKYWdpQVlERDVaX3E2LWlrcEluS194SUhhdUdrMlhhR2lWWjJDdzNYZ0RybG5YdG5yRi1qbmw0RE9yb2cycQ?oc=5",
"source":"Google News: bitcoin",
"published":1796030238,
"score":0.635,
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
"title":"Bitcoin ETFs near $6B in outflows before November’s final session",
"link":"https://cointelegraph.com/markets/btc-etf-near-6b-outflow-november-last-session?utm_source=rss_feed&utm_medium=rss&utm_campaign=rss_partner_inbound",
"source":"Cointelegraph",
"published":1796029796,
"score":-0.716,
"coins":[
"BTC"
],
"count":2,
"sources":[
"Cointelegraph",
"Google News: bitcoin"
],
"macro":false,
"big":false
},
{
"title":"California teacher pension fund vulnerable to stock market’s Nvidia-fueled AI turmoil - Lake County News,California",
"link":"https://news.google.com/rss/articles/CBMivAFBVV95cUxPTDVEcUpjMTdNS19pZVMzZ3htWmxPcUVVYS1GdkhrWHVheTZHcnpQQVZTbG5Gd1lYRHd1N25zNVVlZXJFQW9IVGlUczZadFNkQWJVbVJpWHR4ZHJYbGl2eEM0RldyTzhPUFlnbDh3M21hTTVoOGY2NGswUkhKVGE3YlVxVkNqX01lTkpTajB4LVJtanVybFlyeldSWUVuaWIzS1phdEd1VWI3enBpNnFkc3hGdmQ5Z3V1Tndtdg?oc=5",
"source":"Google News: Nvidia",
"published":1796029772,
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
"title":"Bitcoin Bottom Still Not Confirmed as Loss Supply Hits 56%: $47.5K Key Level - Coinpedia",
"link":"https://news.google.com/rss/articles/CBMiowFBVV95cUxOWFZuMG1HbWo1SVREMVV0OWNicmVBa2k3TWZibUhLLUp0NC1WeVduRlZzN1l6Vm9JZHhka21TZEJHdEhiVWxzVWRYQzRtc2pSNVdWTktKUlR6UXZGTEdJdnphRVh5bW5yUXRyOHFXUUFiUkRSY3JUak9SZG9sVkpiWjRqOEdabEFZNWZxaS1jNk56YnBWU1BaampXOGRBUVZVXzBN0gGoAUFVX3lxTE9DcHJhc19SSTdlQ1pxNnlzX3JtaTM0dWpNNFZyLWlOeGtkdTJlOHhVclRDcHE5dkxGaUpsV2htaVp4anl3V1RqaTJFVVNzWFQ0YmQ1MXJ4UkxacWYza2EyN0RRdXRsRWRXSU05SXhZWHgwc1gtYjNiU0dUeHp2elA5cEVoU2FPdnh1dEk1MXNaZEFfeGdaejhVcWlkRDNWbjZNU3ZtT0Izag?oc=5",
"source":"Google News: bitcoin",
"published":1796029751,
"score":0.305,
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
"title":"Strive Executive Says Bitcoin’s Fixed Supply Makes It Irreplaceable: Predicts 2030s ‘Bewilderment’ Over Today’s Prices - Yahoo Finance",
"link":"https://news.google.com/rss/articles/CBMiogFBVV95cUxQS1dxcWs2alVKMVJGMmpJb0dOREdvdDdfNWtlcU0wYjVVc3BfZkNKZXNCV09oR2NBUzRKdWg1WV9obi16WjBwTXUyQjg4NFZnXzR0TzN6MXZlOEhsV2hoOU44OGxRVy0xdGxBY1plOEdCZjJ6cDBQNmdBdGI4bzcyUHZnWENPanpjdzZTNGxWVzI1Mzljck9VQ242cjgtdHFRdVE?oc=5",
"source":"Google News: bitcoin",
"published":1796029371,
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
"title":"XRP Following Bitcoin Is ‘Frustrating,' Says Ripple Lawyer John Deaton as Ledger Nears Lending Launch - Yahoo Finance",
"link":"https://news.google.com/rss/articles/CBMipgFBVV95cUxQalM4VVVrUDh5UFFqTzNWRURudUFKcl9xdXZxd2VqaWF1ZWxORlQ2a3djYjByamNKU0hjTnpLNUMzeWt0ei1CUlI5N3VCZGN0YkZ3dmJvdGx5alUxdV9GRHp0ZHd3N1FmUFMwQnM0RnFhMFlkaEtFTVpMV2RsQWtwd3JvSjJDckZGakFGZzZNbVdyZXZuRTFMaWhCOHhPbXNXMkk3THlB?oc=5",
"source":"Google News: bitcoin",
"published":1796029335,
"score":0.358,
"coins":[
"BTC",
"XRP"
],
"count":1,
"sources":[
"Google News: bitcoin"
],
"macro":false,
"big":false
},
{
"title":"Billionaire Stanley Druckenmiller Sold Nvidia and Palantir Stock Earlier in the AI Boom. He Just Bought 1 of Them Back. - The Motley Fool",
"link":"https://news.google.com/rss/articles/CBMi8gFBVV95cUxQTW9wVlJYLUNCWDdjbjZ2UDNqVHRPM2NmdE56N0Fxbk1RQTVjWXNoLV81aVZud253UXZ3cXJOZG9kZjIzSG1yN0FqUEl5LUlHdWZZTkhZd1RfMkxycnRYck9sZmljMXRSemFIemhfNmVacENNaUp1ampuVTZUazJjX1JyMDRnNTFzamFJT202dV9hTDlGYTZ4NDJqZWpkclVWV3Z6Z3MzX040VTNiQk91b2FqTXExYk9GNFJPdndWQkhuQzF2Q1B6djktUmhxd3dfN0Zmay1LY0NaNTl3MlRWMlJheEJiQ1N6RllsSy12emV1UQ?oc=5",
"source":"Google News: Nvidia",
"published":1796029322,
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
"title":"Why is the Bitcoin, Ethereum and XRP bottom elusive? - FXStreet",
"link":"https://news.google.com/rss/articles/CBMi5AFBVV95cUxNcHBSR1BCZHg5R2t0Mk93RXpWa1h0YUZGNW9JUHNpNnZFNWd1XzRqcnBXaWszT1RHUmRmaXozRkdpV2tGZFF0Y2FDVDhRbGZQMTBScVVRWkowSVU0a3JKd1BKMmQyc28zdUNvb1pmNEVsd1NCUTB4dVMyUW1UMG11Yi1xZ2lIdDBKMGYxLVFELUJOLVdzNVFNaGsycW1yN1NTSnhTR2lKeHNoTFVUNWZFQkpUNkM5ekpVVjFQSTBWcWxhOWdHOEZHNVFzYzBCelNKZ1pvcm1JYU5wUDJneEQ2bUN5UjI?oc=5",
"source":"Google News: bitcoin",
"published":1796029200,
"score":0.0,
"coins":[
"BTC",
"ETH",
"XRP"
],
"count":1,
"sources":[
"Google News: bitcoin"
],
"macro":false,
"big":false
},
{
"title":"Stock Market Today: Bargain Hunters Hand Wall Street Its Best Week Since April 2025, but Nvidia (NVDA) Can't Shake Its China Problem - ChartMill",
"link":"https://news.google.com/rss/articles/CBMiywFBVV95cUxOMW8zZUhNSmJoTFpKSUVBMm5GLXpWMk9pOENmYk96MWlhcTk0RGdrWGg0bERNc1c5bHdyREpXaUZORlhQOWJ6M1RlSWtqSElNRUoxbVMzcVpsMFpGY1UzOXJBa3JQQlNfSjF0QlNYMThDOVFWUFJRNElaWFFCUlcyNjlTYlg1YmMtM0xOXzE5RzFCMk04ZWdtcUR2VktGVUVjMkF4Z05NQVduU253cWMwOTkzdTBaZ2lPSVQ5TnM5NlYyNWJYdmxaLXE0cw?oc=5",
"source":"Google News: Nvidia",
"published":1796029112,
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
"title":"Ethereum Pull Request Updates Validator Incentives for Post-Quantum Rules - www.tokenpost.com",
"link":"https://news.google.com/rss/articles/CBMiW0FVX3lxTE5xNWk4LXdOMzhPOW9FcVFOY3BmWE1kaTROZGxaWDRjTXIxWUFiYjdlWUU1c1ZXOURGVDM0OFVCRjh5Ri05WnRTeTY3dUNKUi1TNUNMeVhHSjNqRVE?oc=5",
"source":"Google News: ethereum",
"published":1796029068,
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
"title":"Capital B Adds Bitcoin at Half Its Average Cost as Treasury Sinks €117 Million Underwater - BigGo Finance",
"link":"https://news.google.com/rss/articles/CBMidkFVX3lxTE9PbjZkajlMYTZ5MU80Y0gwS0RyTjV6Zjh0MUF6NHk5dm5SaXV3THN4djlEVUQ3UXR6RloteS1zZXROVUlvV0tLR2trNUxBRUc3dDFUODRUUFgwWS1sNk9jcHBnUjFmT1pwV2MwTm8xNVgtamNlcUE?oc=5",
"source":"Google News: bitcoin",
"published":1796028900,
"score":-0.716,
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
"title":"Federal Reserve rate debate puts inflation stance in focus - Traders Union",
"link":"https://news.google.com/rss/articles/CBMimwFBVV95cUxPUFdVOFZlejRtdmE5Q1dYTUVsR0NIelN2UFBNak1VbFJrRGJJQWtGdDh1cXZfWHlSdDg1aUQ4QXotaDVGdHBlblhTMmIwS25kdGdhYUF5U3lsTm8xMlpWakJxRmllcmlGUkN2c2lzNjVzamF0QWFzelRiY1hZZ0FYQks3TzBIcC1nVlJoUjVtUGxpTHdOTFVBNVRCWQ?oc=5",
"source":"Google News: Fed rate",
"published":1796028878,
"score":0.422,
"coins":[],
"count":1,
"sources":[
"Google News: Fed rate"
],
"macro":true,
"big":false
},
{
"title":"What Is SOFR? Secured Overnight Financing Rate Explained - MLQ.ai",
"link":"https://news.google.com/rss/articles/CBMiQ0FVX3lxTFBFWGgyTXpsRGlMcXVGQ3Riam9nclNleWFnY3FaaGhOQUdOeVlwcm1rMXk3WklJQVQ2ZkhsMEF5dEFCM28?oc=5",
"source":"Google News: Fed rate",
"published":1796028591,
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
"title":"Gold slips from one-week high, pressured by Fed bets and strong USD - FXStreet",
"link":"https://news.google.com/rss/articles/CBMitwFBVV95cUxNaDF5Y3RINVhRSmY0em51dmJzb2YySnp1MHZIem5nR25WTGN6NW5VNXhXbG5zRTAzU1J1aDdIdGtnS3VvdjhYMWtPcks2ZXpadGUwT1JZcDVaMXlQdlRhVWVKYVRKdUw2MkNyc3JpOFdrU1Vqc0UtWmVrN2NKUnBkRWYxSFBBNHB6WGhrZnpXTnZSU2xEVlZVenpMVGU2QU9DOXFxejJNLUFsbnhXcmp6VlBqNFpqRkU?oc=5",
"source":"Google News: Fed rate",
"published":1796028541,
"score":0.358,
"coins":[],
"count":1,
"sources":[
"Google News: Fed rate"
],
"macro":true,
"big":false
},
{
"title":"Nebius and CoreWeave Soared After Jensen Huang Was Reinstated as Nvidia CEO. Here’s Why. - The Motley Fool",
"link":"https://news.google.com/rss/articles/CBMiyAFBVV95cUxOSFhPbDM0dFRDOG1kRUZIcVpKb0RMX2xJWDU3eFNBemtybTFDdGxybzNLTWFsTHAtcGJFUHNzZWZYVXpLUFlwRHlwS1ppLW1DWUNFdlAtdXd2ZG5xN1pTazJCUkhReXFZMzBncTFqRTVtX3J1WXdZWnpwVURfQlJrWHdBLTNFNXFMTHd0cXdTdHdSZkZMS3g5Sk03YVNpQ1VzQmxsZHdjajBHTjhob3pHWVhLSjh4WFo5VTVvcE1yUEhaWXhaTXVhSQ?oc=5",
"source":"Google News: Nvidia",
"published":1796028302,
"score":0.0,
"coins":[],
"count":2,
"sources":[
"Google News: Nvidia"
],
"macro":false,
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
"new":0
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
"items":20,
"new":1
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
"new":1
},
{
"name":"CryptoSlate",
"kind":"krypto",
"ok":true,
"items":10,
"new":1
},
{
"name":"The Defiant",
"kind":"krypto",
"ok":true,
"items":60,
"new":0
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
"new":8
},
{
"name":"Google News: ethereum",
"kind":"krypto",
"ok":true,
"items":60,
"new":3
},
{
"name":"Google News: crypto regulation",
"kind":"regulace",
"ok":true,
"items":60,
"new":4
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
"min":5711.0,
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
"min":13241.0,
"druh":"fed",
"detail":[],
"reakce":"Trh reaguje hlavně na odchylku od očekávání a na tón: jestřábí (déle vysoké sazby) = negativní, holubičí = pozitivní. Volatilita trvá i během tiskové konference.",
"zdroj":"ručně"
},
{
"nazev":"Inflace USA (CPI)",
"ts":1796909400,
"min":14351.0,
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
"unrealized":13.66,
"tp1_hit":false,
"reason":"„Bitcoin ETFs near $6B in outflows before November’s final session“; sentiment BTC −0,06 (62 zpráv za 24 h); trend: cena 59 247 $ pod 50h průměrem 59 548 $; RSI 14: 42",
"quality":68,
"kind":"papir"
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
"unrealized":10.88,
"tp1_hit":false,
"reason":"„Blockaid Detects Ongoing Atoshi Router Proxy Exploit on Ethereum - Tekedia“; sentiment ETH −0,04 (23 zpráv za 24 h); trend: cena 1 640 $ pod 50h průměrem 1 652 $; RSI 14: 42",
"quality":70,
"kind":"papir"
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
