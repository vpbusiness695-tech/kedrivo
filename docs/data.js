window.KEDRIVO = {
"generated":1796055869,
"generated_text":"30. 11. 2026 17:24",
"url":"https://vpbusiness695-tech.github.io/kedrivo/",
"risk":{
"score":22,
"level":"green",
"emoji":"🟢",
"label":"Nízké",
"popis":"klidný trh, neutrální až pozitivní zprávy",
"components":[
{
"nazev":"Volatilita za poslední hodiny (14 h)",
"body":0.0,
"max":20,
"hodnota":"0,92× běžné úrovně (ATR BTC 0,73 %, ETH 0,79 %)",
"popis":"Průměrný hodinový pohyb BTC/ETH za 14 h dělený průměrem za 30 dní; 1× = normál, 2,5× a víc = bouře."
},
{
"nazev":"Volatilita za poslední dny (ATR 14 dní)",
"body":8.2,
"max":15,
"hodnota":"4,18 % ceny",
"popis":"Průměrný denní rozsah BTC/ETH v % ceny; 2 % = klid, 6 % a víc = bouře."
},
{
"nazev":"Sentiment zpráv",
"body":1.4,
"max":20,
"hodnota":"−0,06 z 283 událostí (kladné 23 %, záporné 32 %)",
"popis":"Negativní nálada zvyšuje riziko; smíšené zprávy (aspoň 35 % silně kladných i záporných) přidají 5 bodů."
},
{
"nazev":"Náhlý pohyb ceny (1 h)",
"body":2.3,
"max":15,
"hodnota":"0,46 % (DOGE)",
"popis":"Největší hodinová změna ze všech sledovaných mincí; nad 3 % u BTC/ETH = vysoké riziko."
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
"body":0.4,
"max":10,
"hodnota":"likvidace 1 h 2,6 mil. $, 24 h 18,5 mil. $; funding max −0,012 %",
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
"min":5585.5,
"hodin":93.1,
"reakce":"Silný trh práce = méně důvodů snižovat sazby (spíš negativní pro krypto), slabý = naopak. Reakce bývá prudká v prvních minutách."
},
{
"nazev":"Fed – rozhodnutí o sazbách (FOMC)",
"ts":1796842800,
"druh":"fed",
"detail":[],
"zdroj":"ručně",
"min":13115.5,
"hodin":218.6,
"reakce":"Trh reaguje hlavně na odchylku od očekávání a na tón: jestřábí (déle vysoké sazby) = negativní, holubičí = pozitivní. Volatilita trvá i během tiskové konference."
},
{
"nazev":"Inflace USA (CPI)",
"ts":1796909400,
"druh":"cpi",
"detail":[],
"zdroj":"ručně",
"min":14225.5,
"hodin":237.1,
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
"day_limit":120.0,
"week_limit":240.0,
"day_used_pct":0.0,
"week_used_pct":0.0,
"streak":0,
"streak_max":3,
"pause_until":null,
"open":3,
"open_max":4,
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
"day_limit":120.0,
"week_limit":240.0,
"day_used_pct":0.0,
"week_used_pct":0.0,
"streak":0,
"streak_max":3,
"pause_until":null,
"open":2,
"open_max":4,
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
"equity":2002.41,
"realized":0,
"unrealized":2.41,
"pnl_hour":-3.599999999999909,
"pnl_day":2.410000000000082,
"pnl_total":2.410000000000082,
"trades":0,
"wins":0,
"losses":0,
"winrate":null,
"max_dd":1.0256232823899247,
"cur_dd":1.0256232823899247,
"avg_r":null,
"avg_win":null,
"avg_loss":null,
"open":3
},
"moje":{
"equity":1988.47,
"realized":0,
"unrealized":-11.530000000000001,
"pnl_hour":-3.5,
"pnl_day":-11.529999999999973,
"pnl_total":-11.529999999999973,
"trades":0,
"wins":0,
"losses":0,
"winrate":null,
"max_dd":0.5764999999999987,
"cur_dd":0.5764999999999987,
"avg_r":null,
"avg_win":null,
"avg_loss":null,
"open":2
},
"odmitnute":{
"equity":1987.29,
"realized":0,
"unrealized":-12.71,
"pnl_hour":-12.710000000000036,
"pnl_day":-12.710000000000036,
"pnl_total":-12.710000000000036,
"trades":0,
"wins":0,
"losses":0,
"winrate":null,
"max_dd":0.6355000000000018,
"cur_dd":0.6355000000000018,
"avg_r":null,
"avg_win":null,
"avg_loss":null,
"open":2
}
},
"coins":[
{
"sym":"BTC",
"name":"Bitcoin",
"paper":true,
"price":59077,
"change1h":0.19725003264887686,
"change24h":-1.5120306295415753,
"sma50":59527.812000000005,
"rsi":42.39522258001751,
"atr_h":432.60954855704443,
"atr_h_pct":0.7322808344314106,
"atr_d_pct":3.8116860230959837,
"stale":false,
"sentiment":0.018,
"news_n":104,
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
"status":"short by prošel (skóre 69), ale: BTC už je v otevřených obchodech",
"quality":69,
"suggestion":null,
"sizing":{
"sl_dist":648.9143228355666,
"sl_pct":1.0984212516471157,
"risk_usd":40.0,
"qty":0.06164141951006975,
"notional":3641.590140396391
}
},
{
"sym":"ETH",
"name":"Ethereum",
"paper":true,
"price":1637.81,
"change1h":0.0348146881336886,
"change24h":-1.4324313219577405,
"sma50":1650.8034,
"rsi":41.74328633228118,
"atr_h":12.90264848583227,
"atr_h_pct":0.7877988585875205,
"atr_d_pct":4.5457130982137866,
"stale":false,
"sentiment":-0.149,
"news_n":37,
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
"status":"short by prošel (skóre 77), ale: ETH už je v otevřených obchodech",
"quality":77,
"suggestion":null,
"sizing":{
"sl_dist":19.353972728748403,
"sl_pct":1.1816982878812807,
"risk_usd":40.0,
"qty":2.066759138323264,
"notional":3384.958784337225
}
},
{
"sym":"SOL",
"name":"Solana",
"paper":true,
"price":70.95,
"change1h":0.16941973739941218,
"change24h":-1.576888000062841,
"sma50":71.047776,
"rsi":46.7093991882297,
"atr_h":0.5449266849945184,
"atr_h_pct":0.7680432487590111,
"atr_d_pct":4.67192105716988,
"stale":false,
"sentiment":0.395,
"news_n":19,
"top":{
"title":"Can AI really hack crypto? Yakovenko reveals Solana's secret weapon - Cointribune",
"link":"https://news.google.com/rss/articles/CBMilwFBVV95cUxPeW9HUnh6cHdWWTg0VXFBN09VMDVHRlBRcGdKVGRXRF9PWGh2QVEycnI0Ql9yVkNWLWF5b3NkM3V4bG40Vl9ZS1BFdzhxbDk5S3Z4VGk2dG9jUnp3WERmTnNpRDYtRXFPUWR1ZmNzd0ZERTNObzB0MmczWFFCek9Pcm5Nc2JoWXR6QXljOTZJeFgzeGY5WXdn?oc=5",
"source":"Google News: solana",
"published":1795982700,
"score":-0.954,
"coins":[
"SOL"
],
"count":1,
"sources":[
"Google News: solana"
],
"macro":false,
"big":true
},
"status":"bez návrhu – nejlepší long skóre 49: cena je pod 50h průměrem, skóre kvality 49 < 60",
"quality":49,
"suggestion":null,
"sizing":{
"sl_dist":0.8173900274917776,
"sl_pct":1.1520648731385166,
"risk_usd":40.0,
"qty":48.936246656621186,
"notional":3472.0267002872733
}
},
{
"sym":"XRP",
"name":"XRP",
"paper":true,
"price":0.929905,
"change1h":-0.13563610433348083,
"change24h":-1.7147297292030579,
"sma50":0.93680418,
"rsi":42.43182218874184,
"atr_h":0.006811804371701362,
"atr_h_pct":0.732526910996431,
"atr_d_pct":4.550718406851274,
"stale":false,
"sentiment":0.146,
"news_n":35,
"top":{
"title":"Ripple (XRP) Price Analysis: Will $0.92 Support Hold or Trigger Another Drop Crash? - CryptoRank",
"link":"https://news.google.com/rss/articles/CBMitwFBVV95cUxOejliYUhRV1VpZ2FzTkc0NGprNHpXUGpsMEh5bTVaUE1LZXhtUXFIOWgtV0hwNEpXbWgycl9fVUE0T2NTTTBhakdGcFg3aTA5Vl9oSU5ndVBNRXlaS0JnRmJZN2F6QXE1TmRWQ3dUTE02OEkydFBNMWNBS2ZTaEh2d3VHS3BnS0F0aFNZRXJxclVEREx3SkhpWFBVTmdBY1Z5bHEwMkJpNmE5OWRVSFdVdExMTWJqems?oc=5",
"source":"Google News: XRP",
"published":1795971839,
"score":-0.978,
"coins":[
"XRP"
],
"count":1,
"sources":[
"Google News: XRP"
],
"macro":false,
"big":true
},
"status":"NÁVRH SHORT (skóre 68)",
"quality":68,
"suggestion":{
"direction":"short",
"quality":68,
"entry":0.929905,
"sl":0.940122706557552,
"tp1":0.914578440163672,
"tp2":0.9094695868848959
},
"sizing":{
"sl_dist":0.010217706557552043,
"sl_pct":1.0987903664946466,
"risk_usd":40.0,
"qty":3914.772828393224,
"notional":3640.366826987001
}
},
{
"sym":"BNB",
"name":"BNB",
"paper":true,
"price":552.16,
"change1h":0.023549444776560513,
"change24h":0.07091370763708138,
"sma50":552.0477599999999,
"rsi":49.229695439737185,
"atr_h":3.1140769138296394,
"atr_h_pct":0.5639808957240002,
"atr_d_pct":3.520308236645352,
"stale":false,
"sentiment":0.58,
"news_n":2,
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
"status":"bez návrhu – nejlepší long skóre 55: skóre kvality 55 < 60, jen 2 zpráv za 24 h (plná váha od 5)",
"quality":55,
"suggestion":null,
"sizing":{
"sl_dist":4.6711153707444595,
"sl_pct":0.8459713435860003,
"risk_usd":40.0,
"qty":8.56326526433557,
"notional":4728.292548355528
}
},
{
"sym":"DOGE",
"name":"Dogecoin",
"paper":true,
"price":0.057694,
"change1h":-0.4594524182932047,
"change24h":-0.2442291132652622,
"sma50":0.057083107999999994,
"rsi":51.35091170338752,
"atr_h":0.00047763353012175686,
"atr_h_pct":0.8278738345785642,
"atr_d_pct":4.679635213701619,
"stale":false,
"sentiment":0.12,
"news_n":10,
"top":{
"title":"Decoding the death of Dogecoin: Will DOGE survive its 90% crash? - FXStreet",
"link":"https://news.google.com/rss/articles/CBMivgFBVV95cUxPVUZOMmdHUG9qWVlJSFpKTlI2ek8zQ2h6Wm1iTGF6bEhhUUJrVVB2b0Y5bnlCOHpZSVF2eUY4TUpHS0NZM0lQOUh6U2E4RnRZdEhjSHBuNXFZREo0LTk4NEoyNEFZS1hrYVkzUW5vbTluZ2ZVZHpydHJFRGVzTS1fU0ZkMjdZZ1ZGSjdsMFhjd2hzT1BseEdtdTZSVDJmZE9Ka3FTTGN4UHY3X2ZCeEp2VTlCeHBEWU9Lc1lBY3Rn?oc=5",
"source":"Google News: dogecoin",
"published":1796049690,
"score":-0.929,
"coins":[
"DOGE"
],
"count":2,
"sources":[
"Google News: dogecoin"
],
"macro":false,
"big":true
},
"status":"bez návrhu – nejlepší long skóre 49: zprávy nepodporují long (sentiment +0,12), skóre kvality 49 < 60",
"quality":49,
"suggestion":null,
"sizing":{
"sl_dist":0.0007164502951826353,
"sl_pct":1.2418107518678463,
"risk_usd":40.0,
"qty":55830.80957458929,
"notional":3221.1027275963547
}
},
{
"sym":"ADA",
"name":"Cardano",
"paper":true,
"price":0.143627,
"change1h":0.31219444056431733,
"change24h":-1.1372937252217548,
"sma50":0.14418136,
"rsi":47.67857732727104,
"atr_h":0.0012295394903840977,
"atr_h_pct":0.8560643126877938,
"atr_d_pct":5.192146722227156,
"stale":false,
"sentiment":-0.431,
"news_n":11,
"top":{
"title":"Cardano founder denies hack after posting crypt... - Pluang",
"link":"https://news.google.com/rss/articles/CBMiqwFBVV95cUxNNVQxQVdHWUVfcWcxdFQ3dUtTUHNsVXZSY045NDVVUTFkZ1VFeTcyRXhZSnd4d256NE1qTW15bzlVbmxRaWlWakdPS2lZZVZpUG9wQ1FwbkZycGhuSFUzOEM1TXhsdnV4Z3ZCVS1VMXNBQUZQeEpJeFZYRG1MMm5Gamw2aWQ1dHlaU3Z4QzlTMml1cWs5S00zSEZ0a1hVeHA2UnhCQV9lNGd4NlE?oc=5",
"source":"Google News: cardano",
"published":1796021746,
"score":-0.986,
"coins":[
"ADA"
],
"count":2,
"sources":[
"Google News: cardano"
],
"macro":false,
"big":true
},
"status":"NÁVRH SHORT (skóre 76)",
"quality":76,
"suggestion":null,
"sizing":{
"sl_dist":0.0018443092355761464,
"sl_pct":1.2840964690316905,
"risk_usd":40.0,
"qty":21688.33687345514,
"notional":3115.0307601237414
}
},
{
"sym":"AVAX",
"name":"Avalanche",
"paper":true,
"price":6.38,
"change1h":0.2044925537695974,
"change24h":-1.896414341052036,
"sma50":6.418623999999999,
"rsi":46.44692890894679,
"atr_h":0.0543770826389232,
"atr_h_pct":0.8523053705160375,
"atr_d_pct":5.5568579560350955,
"stale":false,
"sentiment":-0.029,
"news_n":0,
"top":{
"title":"Best Altcoins to Watch in December 2026: LINK, NEAR, AVAX - Crypto.com",
"link":"https://news.google.com/rss/articles/CBMickFVX3lxTFA1ZVdzcVVpeV9fNHAzcnZHQ2xfbTFYUlJfYWdKWEp4ZXhiVERtbktBRXAwdVVQcmwxdFdOV1B3LUhnZEk1VmxqLXdaMVlRcXJIZjkyTU54U1RrWWRZQjVNdThkSHNSdXJwM3dfTThSV21tQQ?oc=5",
"source":"Google News: cardano",
"published":1796000381,
"score":0.0,
"coins":[
"AVAX",
"LINK"
],
"count":1,
"sources":[
"Google News: cardano"
],
"macro":false,
"big":false
},
"status":"bez návrhu – nejlepší short skóre 40: skóre kvality 40 < 70 (návrh jen z grafu)",
"quality":40,
"suggestion":null,
"sizing":{
"sl_dist":0.08156562395838479,
"sl_pct":1.2784580557740564,
"risk_usd":40.0,
"qty":490.4026728270749,
"notional":3128.769052636738
}
},
{
"sym":"LINK",
"name":"Chainlink",
"paper":true,
"price":9.05,
"change1h":-0.07772958935811092,
"change24h":-2.157477039317394,
"sma50":9.1299066,
"rsi":44.07392871941891,
"atr_h":0.07403744094683602,
"atr_h_pct":0.8180932701307847,
"atr_d_pct":4.854839269266447,
"stale":false,
"sentiment":-0.208,
"news_n":8,
"top":{
"title":"Chainlink to drop CCIP support for 11 blockchains as LINK price falls below $9 - Crypto News",
"link":"https://news.google.com/rss/articles/CBMieEFVX3lxTE5zV19Ld3diNFl1UjBLXzZMOWFuSVVYbzhFMEdOckMxVjBON3dQdVlCT2J3ZTRmeXo4c2RPVEl4OEFHTWFnUjhPOWVDUXp5U0tOVlo5VzFRSzY5VU5UR2xYQUxVYXBvSmJfRjktRHk1VUZIS09NMTVtSw?oc=5",
"source":"Google News: chainlink",
"published":1796028190,
"score":-0.834,
"coins":[
"LINK"
],
"count":1,
"sources":[
"Google News: chainlink"
],
"macro":false,
"big":false
},
"status":"bez návrhu – nejlepší short skóre 52: zprávy nepodporují short (sentiment −0,18), skóre kvality 52 < 60",
"quality":52,
"suggestion":null,
"sizing":{
"sl_dist":0.11105616142025404,
"sl_pct":1.2271399051961773,
"risk_usd":40.0,
"qty":360.1781250896444,
"notional":3259.612032061282
}
},
{
"sym":"LTC",
"name":"Litecoin",
"paper":true,
"price":43.11,
"change1h":null,
"change24h":null,
"sma50":null,
"rsi":null,
"atr_h":null,
"atr_h_pct":null,
"atr_d_pct":null,
"stale":null,
"sentiment":-0.475,
"news_n":3,
"top":{
"title":"Bitcoin spot ETFs see $5.7 billion outflows in November; Zcash, Litecoin, XRP at risk - 디지털투데이",
"link":"https://news.google.com/rss/articles/CBMixgFBVV95cUxQTzN1eXFlbFV1YkNUUVJNYU41TjFXQ3dQRjAwbV9yN09XQnFWRGRDSncwZ09Wb1JhVzFVQ29iMUZRNHRfa0xxSmxDbjRKQXJ5WGZWZUJYNlZrbGpqY1hDMnA2ZXBPMG96ZE5TcjBrOXlWNWpkTklBdzhiVjJxdVVGOWVqV0l6Y285SFAxX0NkMlhlNlpJaVNwR25yLTRWci1paWk5Rk5NMmtnZ0RGdy0xSUgtWHI4OEN3RHBsTDgwalpWTjFOX1E?oc=5",
"source":"Google News: litecoin",
"published":1796005868,
"score":-0.716,
"coins":[
"BTC",
"LTC",
"XRP"
],
"count":1,
"sources":[
"Google News: litecoin"
],
"macro":false,
"big":false
},
"status":"nedostatek dat",
"quality":null,
"suggestion":null,
"sizing":null
}
],
"blocks":[],
"candidates":[
{
"coin":"ETH",
"direction":"short",
"quality":77,
"components":{
"shoda zpráv a trendu":23.4,
"síla sentimentu":18.7,
"RSI":10.0,
"zisk : riziko":5.0,
"riziko trhu":10.0,
"volatilita":10.0
},
"failed":[],
"valid":true
},
{
"coin":"ADA",
"direction":"short",
"quality":76,
"components":{
"shoda zpráv a trendu":16.0,
"síla sentimentu":25.1,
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
"quality":69,
"components":{
"shoda zpráv a trendu":23.9,
"síla sentimentu":10.0,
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
"quality":68,
"components":{
"shoda zpráv a trendu":23.5,
"síla sentimentu":10.0,
"RSI":10.0,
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
"quality":55,
"components":{
"shoda zpráv a trendu":10.5,
"síla sentimentu":13.5,
"RSI":6.0,
"zisk : riziko":5.0,
"riziko trhu":10.0,
"volatilita":10.0
},
"failed":[
"skóre kvality 55 < 60",
"jen 2 zpráv za 24 h (plná váha od 5)"
],
"valid":false
},
{
"coin":"SOL",
"direction":"long",
"quality":54,
"components":{
"shoda zpráv a trendu":0.0,
"síla sentimentu":23.0,
"RSI":6.0,
"zisk : riziko":5.0,
"riziko trhu":10.0,
"volatilita":10.0
},
"failed":[
"skóre kvality 56 < 60",
"jen 2 zpráv za 24 h (plná váha od 5)"
],
"valid":false
},
{
"coin":"LINK",
"direction":"short",
"quality":52,
"components":{
"shoda zpráv a trendu":6.6,
"síla sentimentu":10.6,
"RSI":10.0,
"zisk : riziko":5.0,
"riziko trhu":10.0,
"volatilita":10.0
},
"failed":[
"zprávy nepodporují short (sentiment −0,18)",
"skóre kvality 52 < 60"
],
"valid":false
},
{
"coin":"DOGE",
"direction":"long",
"quality":49,
"components":{
"shoda zpráv a trendu":7.3,
"síla sentimentu":7.0,
"RSI":10.0,
"zisk : riziko":5.0,
"riziko trhu":10.0,
"volatilita":10.0
},
"failed":[
"zprávy nepodporují long (sentiment +0,12)",
"skóre kvality 49 < 60"
],
"valid":false
},
{
"coin":"XRP",
"direction":"long",
"quality":46,
"components":{
"shoda zpráv a trendu":0.0,
"síla sentimentu":15.4,
"RSI":6.0,
"zisk : riziko":5.0,
"riziko trhu":10.0,
"volatilita":10.0
},
"failed":[
"cena je pod 50h průměrem",
"skóre kvality 46 < 60"
],
"valid":false
},
{
"coin":"BTC",
"direction":"long",
"quality":42,
"components":{
"shoda zpráv a trendu":0.0,
"síla sentimentu":11.1,
"RSI":6.0,
"zisk : riziko":5.0,
"riziko trhu":10.0,
"volatilita":10.0
},
"failed":[
"cena je pod 50h průměrem",
"skóre kvality 42 < 60"
],
"valid":false
},
{
"coin":"DOGE",
"direction":"short",
"quality":41,
"components":{
"shoda zpráv a trendu":0.0,
"síla sentimentu":10.0,
"RSI":6.0,
"zisk : riziko":5.0,
"riziko trhu":10.0,
"volatilita":10.0
},
"failed":[
"cena je nad 50h průměrem",
"skóre kvality 41 < 60"
],
"valid":false
},
{
"coin":"AVAX",
"direction":"short",
"quality":40,
"components":{
"shoda zpráv a trendu":5.4,
"síla sentimentu":0.0,
"RSI":10.0,
"zisk : riziko":5.0,
"riziko trhu":10.0,
"volatilita":10.0
},
"failed":[
"skóre kvality 40 < 70 (návrh jen z grafu)"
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
"zprávy nepodporují short (sentiment +0,58)",
"cena je nad 50h průměrem",
"skóre kvality 35 < 60",
"jen 2 zpráv za 24 h (plná váha od 5)"
],
"valid":false
},
{
"coin":"ETH",
"direction":"long",
"quality":31,
"components":{
"shoda zpráv a trendu":0.0,
"síla sentimentu":0.0,
"RSI":6.0,
"zisk : riziko":5.0,
"riziko trhu":10.0,
"volatilita":10.0
},
"failed":[
"zprávy nepodporují long (sentiment −0,12)",
"cena je pod 50h průměrem",
"skóre kvality 31 < 60"
],
"valid":false
},
{
"coin":"ADA",
"direction":"long",
"quality":31,
"components":{
"shoda zpráv a trendu":0.0,
"síla sentimentu":0.0,
"RSI":6.0,
"zisk : riziko":5.0,
"riziko trhu":10.0,
"volatilita":10.0
},
"failed":[
"zprávy nepodporují long (sentiment −0,43)",
"cena je pod 50h průměrem",
"skóre kvality 31 < 60"
],
"valid":false
},
{
"coin":"AVAX",
"direction":"long",
"quality":31,
"components":{
"shoda zpráv a trendu":0.0,
"síla sentimentu":0.0,
"RSI":6.0,
"zisk : riziko":5.0,
"riziko trhu":10.0,
"volatilita":10.0
},
"failed":[
"cena je pod 50h průměrem",
"skóre kvality 31 < 70 (návrh jen z grafu)"
],
"valid":false
},
{
"coin":"LINK",
"direction":"long",
"quality":31,
"components":{
"shoda zpráv a trendu":0.0,
"síla sentimentu":0.0,
"RSI":6.0,
"zisk : riziko":5.0,
"riziko trhu":10.0,
"volatilita":10.0
},
"failed":[
"zprávy nepodporují long (sentiment −0,18)",
"cena je pod 50h průměrem",
"skóre kvality 31 < 60"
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
"zprávy nepodporují long (sentiment −0,15)",
"cena je pod 50h průměrem",
"skóre kvality 31 < 60"
],
"valid":false
}
],
"suggestions_active":[
{
"id":"10",
"coin":"XRP",
"direction":"short",
"quality":68,
"entry":0.929905,
"sl":0.940122706557552,
"tp1":0.914578440163672,
"tp2":0.9094695868848959,
"valid_until":1796063069,
"status":"novy"
}
],
"sentiment":{
"overall":-0.057,
"n":283,
"pos_share":0.23,
"neg_share":0.318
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
"fetched":1796055049
},
"liq":{
"h1_usd":2580564.8425988886,
"h24_usd":18456971.24121,
"h24_long":15710343.0018,
"h24_short":2746626.23941,
"partial":false,
"last2h":4000196.24121,
"now":1796055869,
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
],
[
1796054400,
521181
]
],
"funding":{
"BTC":3.14523350404e-05,
"ETH":2.19226891528e-05,
"SOL":6.03947310801e-05,
"XRP":6.15647390431e-05,
"BNB":6.96910887208e-05,
"DOGE":6.72393718537e-05,
"ADA":5.8350107404e-05,
"AVAX":-0.0001175523312116,
"LINK":8.3753647703e-06,
"LTC":7.55977091022e-05
}
},
"funding":{
"BTC":3.14523350404e-05,
"ETH":2.19226891528e-05,
"SOL":6.03947310801e-05,
"XRP":6.15647390431e-05,
"BNB":6.96910887208e-05,
"DOGE":6.72393718537e-05,
"ADA":5.8350107404e-05,
"AVAX":-0.0001175523312116,
"LINK":8.3753647703e-06,
"LTC":7.55977091022e-05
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
"unrealized":3.29,
"tp1_hit":false,
"reason":"„Bitcoin ETFs near $6B in outflows before November’s final session“; sentiment BTC −0,06 (62 zpráv za 24 h); trend: cena 59 247 $ pod 50h průměrem 59 548 $; RSI 14: 42",
"quality":68,
"kind":"papir",
"suggestion_id":null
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
"unrealized":-0.88,
"tp1_hit":false,
"reason":"„Blockaid Detects Ongoing Atoshi Router Proxy Exploit on Ethereum - Tekedia“; sentiment ETH −0,04 (23 zpráv za 24 h); trend: cena 1 640 $ pod 50h průměrem 1 652 $; RSI 14: 42",
"quality":70,
"kind":"papir",
"suggestion_id":null
},
{
"id":3,
"coin":"ADA",
"direction":"short",
"entry":0.143627,
"sl":0.14547130923557616,
"sl_initial":0.14547130923557616,
"tp1":0.1408605361466358,
"tp2":0.13993838152884772,
"qty":5422.084218363785,
"risk_usd":10.0,
"notional":778.76,
"entry_ts":1796055869,
"unrealized":0.0,
"tp1_hit":false,
"reason":"„Cardano founder denies hack after posting crypt... - Pluang“; sentiment ADA −0,43 (11 zpráv za 24 h); trend: cena 0,1436 $ pod 50h průměrem 0,1442 $; RSI 14: 48",
"quality":76,
"kind":"papir",
"signal_type":"zpravy",
"suggestion_id":null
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
"unrealized":-0.88,
"tp1_hit":false,
"reason":"„Blockaid Detects Ongoing Atoshi Router Proxy Exploit on Ethereum - Tekedia“; sentiment ETH −0,04 (23 zpráv za 24 h); trend: cena 1 640 $ pod 50h průměrem 1 652 $; RSI 14: 42",
"quality":70,
"kind":"moje",
"suggestion_id":"5"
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
"unrealized":-10.65,
"tp1_hit":false,
"reason":"„Bitcoin ETFs near $6B in outflows before November’s final session“; sentiment BTC −0,01 (91 zpráv za 24 h); trend: cena 58 820 $ pod 50h průměrem 59 542 $; RSI 14: 37",
"quality":75,
"kind":"moje",
"suggestion_id":"6"
},
{
"id":3,
"coin":"ADA",
"direction":"short",
"entry":0.143627,
"sl":0.14547130923557616,
"sl_initial":0.14547130923557616,
"tp1":0.1408605361466358,
"tp2":0.13993838152884772,
"qty":5422.084218363785,
"risk_usd":10.0,
"notional":778.76,
"entry_ts":1796055869,
"unrealized":0.0,
"tp1_hit":false,
"reason":"„Cardano founder denies hack after posting crypt... - Pluang“; sentiment ADA −0,43 (11 zpráv za 24 h); trend: cena 0,1436 $ pod 50h průměrem 0,1442 $; RSI 14: 48",
"quality":76,
"kind":"moje",
"signal_type":"zpravy",
"suggestion_id":"9"
}
],
"closed":[]
},
"odmitnute":{
"open":[
{
"id":1,
"coin":"XRP",
"direction":"short",
"entry":0.928549,
"sl":0.9391595686004406,
"sl_initial":0.9391595686004406,
"tp1":0.912633147099339,
"tp2":0.9073278627991186,
"qty":1884.9131232391617,
"risk_usd":20.0,
"notional":1750.23,
"entry_ts":1796053848,
"unrealized":-5.0,
"tp1_hit":false,
"reason":"„Crypto Today: ETF outflows accompany Ethereum and XRP consolidation as Bitcoin risks furth“; sentiment XRP −0,08 (7 zpráv za 24 h); trend: cena 0,9285 $ pod 50h průměrem 0,9368 $; RSI 14: 41",
"quality":75,
"kind":"odmitnute",
"signal_type":"zpravy",
"source":"neplatny",
"reject_reason":"celkové riziko účtu je vyčerpané",
"suggestion_id":"7"
},
{
"id":2,
"coin":"ETH",
"direction":"short",
"entry":1633.84,
"sl":1651.9797220486553,
"sl_initial":1651.9797220486553,
"tp1":1606.630416927017,
"tp2":1597.5605559026892,
"qty":1.1025527263513155,
"risk_usd":20.0,
"notional":1801.39,
"entry_ts":1796054482,
"unrealized":-7.71,
"tp1_hit":false,
"reason":"„Blockaid Detects Ongoing Atoshi Router Proxy Exploit on Ethereum - Tekedia“; sentiment ETH −0,11 (32 zpráv za 24 h); trend: cena 1 634 $ pod 50h průměrem 1 651 $; RSI 14: 39",
"quality":80,
"kind":"odmitnute",
"signal_type":"zpravy",
"source":"neplatny",
"reject_reason":"ETH už je v otevřených obchodech",
"suggestion_id":"8"
}
],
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
2006.01
],
[
1796055869,
2002.41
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
],
[
1796055049,
23,
"green"
]
],
"news":[
{
"title":"SEC Crypto Custody Comments Close 7 December With Four BLS Prints Due - Altcoin Buzz",
"link":"https://news.google.com/rss/articles/CBMinAFBVV95cUxNTVdwYk5qMXIyeURGU3dvTlM2b0xSdTJfYWRid1g1Ullmc1FDUVlHRUJhZmRMcjV5Tm4ySmpkeTZ6UEJrNDNtTy1SY2RBS3RUUGNnWGRpTUxLN1NhMnJtMVdONVE5WmlBc3Z3VEZJeExwYWxJcWhCbkdiLTdTWEVQUGZ3Q1lORXVQYnVaZndmVUV4QnRrTTVpTXJFdno?oc=5",
"source":"Google News: crypto regulation",
"published":1796055189,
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
"title":"Nvidia stock faces pressure over leadership questions as revenue keeps climbing - Crypto Briefing",
"link":"https://news.google.com/rss/articles/CBMigAFBVV95cUxPQWRISjBjaE9WWWtWQ2M0VGpfZ2RDZHVlcjJKUmp6MjZEbTBBXzQySHJXZi1mWW9ra21qck9YbU1ZS2VSTE1YbkhCRmVSRmpaMF9nVFI0TFZsclJIZ1NJZVF1Z0plb3lPYlhMMExqdWpDWkZkbWprSlBMTEF2QWxMZg?oc=5",
"source":"Google News: Nvidia",
"published":1796055057,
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
"title":"Donald Trump-backed USD1’s recovery masks a $105 million liquidity crisis on Dolomite",
"link":"https://cryptoslate.com/donald-trump-backed-usd1s-recovery-masks-a-105-million-liquidity-crisis-on-dolomite/",
"source":"CryptoSlate",
"published":1796055026,
"score":0.38,
"coins":[],
"count":1,
"sources":[
"CryptoSlate"
],
"macro":false,
"big":false
},
{
"title":"'We're Entering Endgame': GTA 6 PC Ports Are Nearly Playable",
"link":"https://decrypt.co/384250/were-entering-endgame-gta-6-pc-ports-are-nearly-playable",
"source":"Decrypt",
"published":1796054837,
"score":0.0,
"coins":[],
"count":1,
"sources":[
"Decrypt"
],
"macro":false,
"big":false
},
{
"title":"Bitcoin vs Gold Outlook: BTC and XAU retreat amid overhanging macro uncertainty - www.tmgm.com",
"link":"https://news.google.com/rss/articles/CBMi4AFBVV95cUxPNUxCbXlEa2hlNTd2VnMtLWxTVkxLRTlrR2t4SGZYV2xNWE9xYWhvbjJmTFFjZ1FiVE1jejNxV3JmMHJ0cmpCb0ZSWTRxdy1oMHdTbnkxNzNvU25oV3A5R1FyTV9mU2JsMDJmWHhyVFNqR1Q5U094MFBKM19hNUZRZVRCeTk0dkx5REVSUEpJTnowQlZaTVU1VU1odFZZNW05QnAzenNaUEl0dDVTbEF2ckN0Y1dTaG04a1FaVFNRUko3amNXSGMtejRJdFV2NnBZMGlxWjA4MERWVW1RVEdoaQ?oc=5",
"source":"Google News: bitcoin",
"published":1796054809,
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
"title":"BitMine buys 7,640 ETH, nearing 5% Ethereum sup... - Pluang",
"link":"https://news.google.com/rss/articles/CBMiqwFBVV95cUxOT192MkxLLXdWUEVzWlFMUG1aWklGeWwxaFp2d2FsWnA2OVZqcW5BbnBJaS05MGRFSFJrWWlwZlpIamlMNjgwaFdhNjZ3Ul9RbldaYi03ODZOY0FsaU52bmEwMkpOYVVzS3hBaXRIcHRtOUxHTU9BeHI0TDJwSWY2Wk9uby1ScFA4c19yRUJNV0JZV0otYjFLNFd2cVdIX2F4aWEwd2ZBQ3NDdDQ?oc=5",
"source":"Google News: ethereum",
"published":1796054752,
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
"title":"Wall Street goes Cyber Monday shopping for chip stocks — just not Nvidia - Yahoo Finance",
"link":"https://news.google.com/rss/articles/CBMixwFBVV95cUxPU09zOVdETUhYRng2cER2YUtCeVNoZWI3SFdfS1pLYTZvM2NWUnNVY1NWUUQwOXhQMWJhSURiYTdwZmFiMHE0ZHg3SjJ1UWxzMXJHa3hCQkxPTkFvd1I0MGZaelhBSWRaZlJQZzl1NlNCclcxLU1wZ2ZlajhHUUN2UHJMUUEwR2RxUzF5RVVtejkxY2dKSG9HaHA0QjI4UnF5ZnlQaHpkM2ZxX1dhSkpVSy1Xa2gyR1ljbkZaNUIxQmtyMzk1c25Z?oc=5",
"source":"Google News: Nvidia",
"published":1796054738,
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
"title":"Nvidia Stock Is Getting Crushed. These 2 Numbers Say the Business Is Fine. - The Motley Fool",
"link":"https://news.google.com/rss/articles/CBMitgFBVV95cUxNcnVESVViMlprbk9MakNwSjRMUFpOc2plSWlGM0E1OFpGZDgzRk9RZk5UOUQ0Rk1WUlZKazZlWjNXNTZZY0ZFMWZvNXdvc0hUSDNFZXJfRDNVWkEyRzRzWlBSUzhkX1VKQ1ZRNmE2V3hnbEppcGsyNmQ3VVA4dkx3aGoxMXl6c1ZGR3lFZzNuT011Sk9kYWM2dG5NSlY4TzhuaDF5czJpYlFsU0g0X3dLbDBnQ3haQQ?oc=5",
"source":"Google News: Nvidia",
"published":1796054702,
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
"title":"Today’s mortgage rates: 30-year fixed sits at 7.21% as bond traders eye jobs data and a December Fed hike - AOL.com",
"link":"https://news.google.com/rss/articles/CBMifkFVX3lxTE9ndHQ0dHdDWng4Sk5KcDlsa3JqV19JWDEyYmNVZjBRWC14T1NrN295NG1qbWJibXhaakhfVFlIQWQxbHFxWEdJXzBPRVFNTVUxcGNTMC1fZ0dxOG0yLUVITXk5Q2YwblVZb0J5UFIxN3puYVMzc1o5eWM1N0pvdw?oc=5",
"source":"Google News: Fed rate",
"published":1796054545,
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
"title":"Russia Freezes Crypto Buying for 'Unfriendly' Non-Residents - OneSafe",
"link":"https://news.google.com/rss/articles/CBMijAFBVV95cUxNclBsX3d4Vy1fTGI3SGNQQloxaF9NbGQzbTQzM0hoVnpYRUVydUNpUm1OV2d2dXltYW1wQTNtQVJYbG8zdER3RFZNYnc4elhZRWtQTWJ3Z2tvY1ZLVkpnRkc2bUQxUkxkblRBV1NyM3FJTVh2QUJicUE4aHdFYndvcXoyNTRFMVdsd2IyOA?oc=5",
"source":"Google News: crypto regulation",
"published":1796054539,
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
"title":"Tom Lee Lauds 'Unmatched' Streak as Bitmine Buys Another 7,640 ETH - Benzinga",
"link":"https://news.google.com/rss/articles/CBMiwwFBVV95cUxNOE5MYlVHUkRkOFZuNzZpQUh0bUloTVZ3dUhRNUN3cDNHdnFWX2R0MDVROHg4aE9VZEVWd1ZvdWNJY0UtLVZJLTRRUEZXSUd0S1dkWENVd3gwRjhaYzc4QzZIckdiSVRvelFaVl9Takh4eHVYN0pKMDExc1RPMTlXYzN2SjZqVkJsSWRyUFJrWTlCZ3pYLWhsdUxKSDJOeFB4Wkd3dnJGZzgxLTRhenFGRnpCMUFhal9JVVhRRkhkclNxbGc?oc=5",
"source":"Google News: ethereum",
"published":1796054526,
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
"title":"Crypto AML Careers: Pay 16-20% Higher, Bank Roles Up 88% - FinanceFeeds",
"link":"https://news.google.com/rss/articles/CBMigAFBVV95cUxPSjN1WktmMXA1ZzI5TDNWaHBPQXRwVUU1Z3dCSlZob25mdmlMSWE4NGZlbm9ma3BLd3NZdDFRS2FzRnlJMUNDTjdUWlBCNzN2dTFGbC1KbUJCcFZjTl91R1lzaVptWEZiUjNaV2dhWFFYMDFSLUZEM1QwYTJtNV9qaw?oc=5",
"source":"Google News: crypto regulation",
"published":1796054516,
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
"title":"3 Numbers That Show Nvidia Stock Is Cheaper Than You Think - The Motley Fool",
"link":"https://news.google.com/rss/articles/CBMiowFBVV95cUxPUF9ET2VXV2g3bzhZbDhrSlVNd2U2SWhISHBaaXNxQUZYS3RNWlBsazU1RkN1NmdPLVRTQWR0RklGRy1pRnBDQlBjcnNFS1phQmdUd3pGWGVfVksyMXc4RVVpQVlJZXpKV1lGM1FwOFVPSXUzNFlVbjd2Z0FzbHpUN09wOUl4QXI0QVdhOVpSN29YOEdzVTU1aFhMVkFwUktXVmlB?oc=5",
"source":"Google News: Nvidia",
"published":1796054508,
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
"title":"Treasuries Fall as Traders Look Ahead to Jobs Data, Fed Meeting - Bloomberg.com",
"link":"https://news.google.com/rss/articles/CBMiswFBVV95cUxPUHJXcGdZdF9aVFlIbzN4SkFpc1Nsb09FTmluNlFOWWFLeWlya05UdzVjZ19YWGhOOXB6ZkRKNjNqYnVqR0VQX3RwcXJIQVJoZ0NXalQ1U3FMTV9tSXdoSVV6YjVTVW9pREFVQ1QzVW5jLW9DaDlXVFJ1ZjhkODZFZ1NlWGtpdGl2TXR2anFQTm1CSmk4M1JUTjA0bHNIRFJFRkhDX0ZmcGlaall2ZGJXSHhCVQ?oc=5",
"source":"Google News: Fed rate",
"published":1796054471,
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
"title":"Strategy Scoops up More Bitcoin, Taking Its Total to 852,500 BTC - unchainedcrypto.com",
"link":"https://news.google.com/rss/articles/CBMilgFBVV95cUxQWFBXQ2Ztb3pTWTJKZXNjUTBsVllBcWZibXJwVXo1d001ZWZtSElDTWRXSHZqZ2FzaVNpM2lsVTZTUHBfTnRZY2pQZ25MN0c2S29pYzM5dU9hTXFvU09qajRTb0o2OU0xZ09OekJIQzZqRzhJT2JtcllRRXVBLUZMSmxIRXVtSEtBU09wMEs3TzJoRDNHQXc?oc=5",
"source":"Google News: bitcoin",
"published":1796054400,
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
"title":"XRP’s $1 Bounce Keeps Failing: Sellers Defend The Line - DailyCoin",
"link":"https://news.google.com/rss/articles/CBMif0FVX3lxTFBQYUFPdXRVa2tVVWY5R2R4ajFrR2NFSHdLbkdBR2RoNGR3Qy1yS3liTzg3OEVMSTlZOFJHdmdfQlExTjZZVGR2ZHliU291R190Wi1RQkN4VjBuVnctY2dCZW9wRDFhR25JUHE4MGpNb0g3R2dyb3l3U0FqSFRZUmc?oc=5",
"source":"Google News: avalanche",
"published":1796054340,
"score":0.0,
"coins":[
"XRP"
],
"count":1,
"sources":[
"Google News: avalanche"
],
"macro":false,
"big":false
},
{
"title":"Ethereum Surpasses 215M Holders as Prices Have Gotten Cheaper - Santiment",
"link":"https://news.google.com/rss/articles/CBMiqwFBVV95cUxPX2FERE54NVZaRm83SFZUZ2RPd3Fnd0gyOWFWVVQxYTNKUnE5Rk9zcVBrVmttVjFPSlByWVJLOEhrVy04eGhiZUhzZUdkc2RPZGVjcm4xOXFBdjB5d0dvcXFkbEtmMWZHSV8wWF9pVG5sMGFlNTRJQ0JxSi13dldQa3FEVjF1bE1JQVowUTRWbGtPWGRQZ2ZJQzBGN1g3YnlVX0gxVTJJZ3RNUGM?oc=5",
"source":"Google News: ethereum",
"published":1796054308,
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
"title":"Bitcoin’s death cross looms as options traders pile into protection - Crypto Briefing",
"link":"https://news.google.com/rss/articles/CBMieEFVX3lxTE9XaDlQRGw0a2ZwalBTbExHcG4yZ19HWGhEM25TcjhLOXYtMW54V243Z0ZvSTNNY1NmVllZaERvcXp3SEt3N0tsN1NzcXlYd2FLYThRMEN0NDdYbG1PVnR5aEtyZkpLZVgwRVJQWGtJTnJNcW4yRmlCdA?oc=5",
"source":"Google News: bitcoin",
"published":1796054238,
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
"title":"Lido's share of staked ETH falls to 21.9% as ne... - Pluang",
"link":"https://news.google.com/rss/articles/CBMikgFBVV95cUxQRWl2MzJqV1lKb2cweE9mTmFwTy00c21HSHN0aEkyWUFoRVJRWjJETHBuUklNUEU4Y2ZqNHJHaDl6eC0yQnZBTEM1alVOUjVJUG5kVzlObDRCekpBU01uLXZ3S2lIRHB1OVNNX1FTZUNDVVhBcWV1b2FIRGZLWWdXQUdyeFRsMjh0VllCa2ZfeUVkdw?oc=5",
"source":"Google News: BNB",
"published":1796054151,
"score":-0.537,
"coins":[
"ETH"
],
"count":1,
"sources":[
"Google News: BNB"
],
"macro":false,
"big":false
},
{
"title":"Ethereum passes 215 million non-empty wallets as ETH price lags - Crypto Briefing",
"link":"https://news.google.com/rss/articles/CBMidEFVX3lxTE9Ub3h5ZGFYM3NkREhFb0JNRjZJNnoxUzg1V2xXU1J6UEhBM3RoUGFiVkRSTTdnNkdxeGxYZHJta25uYll6SlZ5N0wwSFd5Rm9OamdOTTB2a3FvaEpvVVRvMl9IVXFHSGtKczQwV3lYSGpSTllN?oc=5",
"source":"Google News: ethereum",
"published":1796054110,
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
"title":"Sberbank Opens Crypto Wallet to 100 Million Customers as Russia's First Big-Bank Gateway - BigGo Finance",
"link":"https://news.google.com/rss/articles/CBMidkFVX3lxTFB2VlFxOXdoMkVOMHZWN0hyR05qWl9PX2lPOU9QNlpfTU4ySklZdGZOX1c2YXhTRkVPd1BrMFFvQl9WcEhyZG92aGx0Szl1REZYRkVjTE41M2I0c0Q1RTcycFFfVzcwc1h1M2gtN0Q3NXVjclMxY2c?oc=5",
"source":"Google News: ethereum",
"published":1796054100,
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
"title":"Cardano completes original roadmap, plans upgra... - Pluang",
"link":"https://news.google.com/rss/articles/CBMiqgFBVV95cUxOZ0RndkZVU2c5VDJBR29QbnFaWUlIbklLVjVEM3NxWWZHamNyczQ4TDBoRDRrMzlkT2wtU0pmOWNUUXdGa1BJRWxyUWFLY0IyMFlHWDRtNW1pWGxoVDVxMnVWWDdIaFIyckp2OC04ZF92UGM1YTJYeDlDQW9qU0pLQ3Z6SDB5STgyZkhTLWVxcWNjby1SZTRWTUxwaE1pSU9MQ3V0VzROYkVRQQ?oc=5",
"source":"Google News: cardano",
"published":1796054031,
"score":0.0,
"coins":[
"ADA"
],
"count":1,
"sources":[
"Google News: cardano"
],
"macro":false,
"big":false
},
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
"title":"Trump Says Nvidia Has 2 New Chips Coming That Will Make Blackwell Obsolete - Yahoo Finance",
"link":"https://news.google.com/rss/articles/CBMijwFBVV95cUxObWtJY0ZmMFQ1aEpSNXFwRzdPV1doRHpGdFlBbjlPekVKWElmeGd5STFxcmlMSTJqZGFKSXhXQkN1a1JDM0JZLWo5cU94V0UzendpQ3JEWlpxX3ZacEt0Ty1YMUJra0pjX1RsZ05TajNnaS1CLXRXUnNTVWlkZHhiUUtWaHVWU0ZENzVlZUI2Zw?oc=5",
"source":"Google News: Nvidia",
"published":1796053928,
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
"title":"DeFi Development adds 4,308 SOL, extends Solana treasury buying streak to 12 weeks - The Block",
"link":"https://news.google.com/rss/articles/CBMinwFBVV95cUxOTG5xcDBhVkxmUmQyUVhVQVRyeEtPVXJvUlFHY3laeHlmS0xQMjRoZTVMaHJpU0ZDZkxCRkFXd25fZS1sYXRWNEpMeEhWekdHWGNHS3B3MktSblNkTzd6b3JSUk0ycldfeThfdlBuaE05c0VQQVl1QXhYOTliVUVwZ19UU2lSSzExRDZSSUNrZXIwdkRESkFIc0ZaOFRTTUk?oc=5",
"source":"Google News: solana",
"published":1796053800,
"score":0.0,
"coins":[
"SOL"
],
"count":3,
"sources":[
"Google News: solana",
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
"title":"Ripple’s New Turkish Bank Deal Puts Wild $66,000 XRP Call to the Test - CCN.com",
"link":"https://news.google.com/rss/articles/CBMijwFBVV95cUxOU3dSQ0hvYXY0YjBBWkRYeUhzLTZMQ044dVBXLUw0U25OMFRJVWYxM0lrbWh2NURZZDREdXlPS0xLSU5XdEIyNktkRThUcFZFOGZHYU0xQ2pYYXFoVnVJX1JhTlBUTDZfQ2VCOUdYQkp4MjJocTM3UFF4QWR2VTlHOElNbEJvQ2pvT010SWNmZw?oc=5",
"source":"Google News: XRP",
"published":1796053768,
"score":0.0,
"coins":[
"XRP"
],
"count":1,
"sources":[
"Google News: XRP"
],
"macro":false,
"big":false
},
{
"title":"BitMine nears 5% of ETH supply as paper losses top $10B - Crypto News",
"link":"https://news.google.com/rss/articles/CBMif0FVX3lxTE55cGFGY0E2VmNMZTJ6cF9zRWdYMFN2OWlVd3JwbW5DMFIzU1Rsem1WVm1nT3NBUEU5MnAxNHh4UjBkVVRyREpHY0g2NE15S0VYX3o2OVhhX09oUFFyTUFLTUF5aGF4cVp3RmdnOS1GSm5wUVNCRHdOT29KbW8zaXc?oc=5",
"source":"Google News: ethereum",
"published":1796053732,
"score":-0.482,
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
"title":"Bitcoin lost more than $350 billion in November. This could be its worst month in four years. - Oninvest",
"link":"https://news.google.com/rss/articles/CBMivwFBVV95cUxPdGIwNkgtS2l1UTc3UXF4SFZrZEVNNG9iLXZhNDJQMjlqdFVQRE5RZWoxSXdDMktuVTR6WGRIMjVzMzB0eFZRenNja19laXRGZzhPOEo4R0lSM1U1THZxRTVld0Fxd0toaTlUYmRUWVF6UTFaM1JLUTZXWHl5N0JGc21ZVTE0eHFQbkxONzI4emVyRTc5R0EwWGVsWWhNYW1mREtjWUNLdHNxZl9wV2dhanViRnFnbkk1UVUwOF83MA?oc=5",
"source":"Google News: bitcoin",
"published":1796053694,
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
"title":"XRP at a Crossroads: Break $1 or Become Cardano-Like Underperformer - Benzinga",
"link":"https://news.google.com/rss/articles/CBMixgFBVV95cUxOXzB6ajNaZGk3cXVvTGJUZklfd1Y4ZERuMlpaaUEwczlPdTAxbmppNXZ6d1cwamZRZm5tcldaM0dJcFUwZ1NWS24wZUJkQ1JqTVRwYlhpXzlMZTczdFN4YVBtUjB4dWEzY2tQS0EwZWg0ZlpsZmR4cTJ2SDdlM0FCRVNnZk9ZTXVOdjN2UEV0RS1OYzFLeUREak8zU2tHNUlIT0szaW80QzktUUZBUlRHMVFDQUdYbUJsWEtrbzJoZ0dzZWp1VXc?oc=5",
"source":"Google News: XRP",
"published":1796053507,
"score":0.0,
"coins":[
"ADA",
"XRP"
],
"count":1,
"sources":[
"Google News: XRP"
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
"title":"Ripple's RLUSD stablecoin circulation rises $39... - Pluang",
"link":"https://news.google.com/rss/articles/CBMikgFBVV95cUxQbzVnTTFRYm56RExma0FvYmEyV0pHM1NhRm42Z1ZzUWp0dkVwbWM1TC1SVTQ5ZDl4Q0lRX0hFbzFWcUVUdldibUx6blE0Yk1kaFNUc2lDbGdLX0FJOERodWQ1d01hR1JYcC0xQktjY3ZFSWR1QXktbnpQR3NIeXdrWkxkOHFkNzh6bXl4bWZ4N2U5Zw?oc=5",
"source":"Google News: XRP",
"published":1796053066,
"score":0.482,
"coins":[
"XRP"
],
"count":1,
"sources":[
"Google News: XRP"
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
"title":"Lido’s Share of Ethereum Staking Falls to 21.9%, Lowest Since March 2022 - bloomingbit",
"link":"https://news.google.com/rss/articles/CBMiVEFVX3lxTFA3SFJsTzd0bVBId2E1TkNOWjFLMGhBemk4N08yaGE2SjVJbWZXdUFJLXRLMU4ydEVZOTlrOFRyMFJ1Q2Z2YWE5T0l0VW5ja0l4MklyQw?oc=5",
"source":"Google News: ethereum",
"published":1796052853,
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
"count":2,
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
"title":"Cardano’s Hoskinson Predicts a 2027 Investigation Into Trump’s Crypto Ventures - 24/7 Wall St.",
"link":"https://news.google.com/rss/articles/CBMi0AFBVV95cUxONXpxY2JzbHFSejFlUExxVlRUOHpWSFBodGppMGVKMFdLa1NBbmEtMzJ6M2FLc2dUWERsdjBzZkFQT3JodVN3elM4U2xhMXlIZElzRGdlYzlDZnRZa29GZGFzNzV4eEEzd0oxYlVxb21mczhDSTFzQU5hQUlpN1VlYVE3M3kwSEhXeXNuazNqQWY4eFl6S1c5cmJvTWszYWVqa1N1MUgyclcwQUEzTEFzSEJ0ZzRCMmxuZ050dnZXZ0NmOHVlNENmVzR5TjJBUDct?oc=5",
"source":"Google News: cardano",
"published":1796052060,
"score":-0.635,
"coins":[
"ADA"
],
"count":1,
"sources":[
"Google News: cardano"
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
"title":"XRP ends with worst November on record; December Ripple factors in focus - 디지털투데이",
"link":"https://news.google.com/rss/articles/CBMirAFBVV95cUxOMVJLSU90OXZYME9GSmUwLVF2NHNUOGNRYjdZMG0zS0I1aTVZTkVFX1Z6RjhBZnd3dTcyRDVuTFcxNG45MEZiUkdNaGN4UlNIdHRLQmJjRW4telY5NlRsckRxS2lxN0ZVSXhIdFFTV284d2JZcHVNZWlEbjZQLThmbEs5WXdMdDBFTGd1akxvdFBhbnZhVDNtaHpCYTR3T0FFZDhOSkkzVkdtM3pZ?oc=5",
"source":"Google News: XRP",
"published":1796051700,
"score":0.422,
"coins":[
"XRP"
],
"count":1,
"sources":[
"Google News: XRP"
],
"macro":false,
"big":false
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
"title":"XRP Price Prediction for December 2026 - 24/7 Wall St.",
"link":"https://news.google.com/rss/articles/CBMingFBVV95cUxPdVdXeEtJVTJkT2NmZnF5cXZJc294MjV3ZUNmRThWOW81bFFma3ZSRUlLaWxubGw2MzlxLVN5R3RvT3FDN0ExUnJyMFM3MHpGWUJ1QmNhMlVjb0lrSGhBWEdTNkIxZ2tsUWQta1pSYW5tLWhHbmhQQTNvZ3gwZnlYRUdqdmo3SzhJaTBZNTd3NXVmZHQ4a0lpMW9Gd190Zw?oc=5",
"source":"Google News: XRP",
"published":1796050980,
"score":0.0,
"coins":[
"DOGE",
"ETH",
"XRP"
],
"count":3,
"sources":[
"Google News: XRP",
"Google News: dogecoin",
"Google News: ethereum"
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
"count":2,
"sources":[
"Google News: bitcoin"
],
"macro":false,
"big":false
},
{
"title":"Strive Adds 48 Bitcoin, Shrinks Its Board as Marketing Chief Gives Up His Seat - unchainedcrypto.com",
"link":"https://news.google.com/rss/articles/CBMiqgFBVV95cUxNemtmVC1KUHpPYWVrbnJvNk56Q2N0MDdCT09UcFJWNGxFTXdNQTUxQmRfWjIyOVNKM1lRb0FoNGEzbmUwUU82V3B3ZWoyWlAySFV4VDdKWEJ0YS1zYUhXOXpFZ1UwaUpkcGJjOURtamIyOERSLXBHbVR2SU85NEEwdU5ORmlITk5oWFBnakE1eEZVaGQ5bW1QN3FjdmdWWVRQbDBIMkVtVzZxZw?oc=5",
"source":"Google News: bitcoin",
"published":1796050800,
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
"title":"XRP (XRP) Weekly Forecast: Sub-Par Performance Ahead as XRP Enters Capitulation Phase - FXEmpire",
"link":"https://news.google.com/rss/articles/CBMizgFBVV95cUxObTUyUXR2YzVvbkZ1Q21Ic3ViX2t3cGRQclR6bElOUmQ2NVJBT2RVSm50eENFQ0N3STBabU44SURuUzRrZzl6dXpCaTBGcVE3bW5NeVJtSjhrekVqdlBZTUU0UzRKY3gyQ2hLWE9SSjZOU0o3dGFybzhJcTNaZHY0RkU3Z1JIRU1abnJfZ1FpMG9qS2RkMGp2TUFxblBybnhvRTdpX2NTZUpCSG0xbThlSGRWVWdfa0xUNFUtVERzVmNSdDV3M19sLUIwWmNMQQ?oc=5",
"source":"Google News: XRP",
"published":1796049944,
"score":0.0,
"coins":[
"XRP"
],
"count":1,
"sources":[
"Google News: XRP"
],
"macro":false,
"big":false
},
{
"title":"DeFi Development Corp. grows Solana treasury to 2.63M SOL with 12 weeks of gains - Pluang",
"link":"https://news.google.com/rss/articles/CBMiqAFBVV95cUxNLTRXc1BxUk5WMzZJSlF1bHhVVVR5QXNUZTBmMFNzR2lrMTh2MFQ2d1NraHFwNmhPN1FsLUN5V1NrOGVqTFZFX0FTa2RoUEc3Wkl5OU16QXVOMHRnYVNYLVQ4LUJaV0NxSjlfVDFLeTU2ZUo0dWlnVG5ja3dtb2xpSnVDSXRVZEs3VFY3cEM5Q01yNUJZUmNlMTlnNEJCNW5obENKeHo0aVY?oc=5",
"source":"Google News: solana",
"published":1796049936,
"score":0.537,
"coins":[
"SOL"
],
"count":1,
"sources":[
"Google News: solana"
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
"title":"Nvidia Faces Fresh Scrutiny Over China Chip Sales - Yahoo Finance",
"link":"https://news.google.com/rss/articles/CBMinAFBVV95cUxOVVVUWFRoM01fWHRrd0w5NXJidW11Y095ckRqV3BQWGtaTDNkSVVKQk5iVVpMbXZzbEJvemlYNmZCc1JtcTdGb3FCbVFGSUUyNmc2M1ltMGhNd1BtM2MyWFEySmp4NlVWMHZsX3h0anMycFRfU0IxTTlGWi1Qck5oNVhJUXpaZVBHa2Raeno1bUhXZGsxSS1mVWJuWDU?oc=5",
"source":"Google News: Nvidia",
"published":1796049813,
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
"title":"Decoding the death of Dogecoin: Will DOGE survive its 90% crash? - FXStreet",
"link":"https://news.google.com/rss/articles/CBMivgFBVV95cUxPVUZOMmdHUG9qWVlJSFpKTlI2ek8zQ2h6Wm1iTGF6bEhhUUJrVVB2b0Y5bnlCOHpZSVF2eUY4TUpHS0NZM0lQOUh6U2E4RnRZdEhjSHBuNXFZREo0LTk4NEoyNEFZS1hrYVkzUW5vbTluZ2ZVZHpydHJFRGVzTS1fU0ZkMjdZZ1ZGSjdsMFhjd2hzT1BseEdtdTZSVDJmZE9Ka3FTTGN4UHY3X2ZCeEp2VTlCeHBEWU9Lc1lBY3Rn?oc=5",
"source":"Google News: dogecoin",
"published":1796049690,
"score":-0.929,
"coins":[
"DOGE"
],
"count":2,
"sources":[
"Google News: dogecoin"
],
"macro":false,
"big":true
},
{
"title":"Chainlink Reserve adds 452,134 LINK in November as total holdings near 7 million - Crypto Briefing",
"link":"https://news.google.com/rss/articles/CBMie0FVX3lxTFBBWEphZWo1SFM3TmVxYmtUdklNTVNzWWVZMGJHVlJtYU8xb0lSX2N6ZGtwUEN6R1RvY0pSSjhFLUFobUtEYnc0M0daMTFSaVJEd3dPZzVSV0JOS3V3b2JSUlUxWWtvNnpBak53RjdSWUdHajI3U3RRR2JkRQ?oc=5",
"source":"Google News: chainlink",
"published":1796049670,
"score":0.422,
"coins":[
"LINK"
],
"count":1,
"sources":[
"Google News: chainlink"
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
"title":"Charles Hoskinson Declares Cardano a Success, Says ADA Is Ready to Outgrow His Original Vision - ZyCrypto",
"link":"https://news.google.com/rss/articles/CBMitgFBVV95cUxQc3Y4TkpkRmRDMGxmb19OTTVnejRXdk05SG9meWhxSGZocmFFYlVHQjVmZm40eVBBT09CYUNFQ0FXMGp4Ynl2dnp2eS0xbXJvSUFac0UxQnFHRW13Z05jV0F5clNvTExZQXFjMjJkRlFRVV9WLUJJcnVTQmg5VHJTbFoxamdXdUtLajlZOXhSRm1EbXJOcExKcmpDUmRib2pmb3lQVzJjUkVzLVVnVTFfMVowcENBQdIBuwFBVV95cUxOQzhYYjd6ZTh0M1ZJaGYxVzN0eXRES05nek9SZVhFN2UxZW83ZUhHTW9FZjRGTHVNb3ZZTThlZzJtZ1hXcE0wN2NXTERXYXk2M0ZxYktuYThIZl9zc2haTGp1LWxfSGtjdkl4N0JqZEFQTFotR2JDTlo2Yi1mQWFpV2p6ZlJCMXg1X3Yxb2RyQUdDbGZ3X0p4U2pqX044SnlzNHZNUG05cmo4LXhwMjUzWjZXZVQ0N01pS1RJ?oc=5",
"source":"Google News: cardano",
"published":1796049375,
"score":0.0,
"coins":[
"ADA"
],
"count":1,
"sources":[
"Google News: cardano"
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
"title":"Crypto & Bitcoin Casino truewin betting app login with Sportsbook and Instant Withdrawals - 88.9 Noticias | Noticias en Vivo | Información Que Sirve",
"link":"https://news.google.com/rss/articles/CBMimgFBVV95cUxPTXNRQjhZRm8xbDFqM2FQcWdzVmFwX2R0VEhDM0ZYcldNNmZPQnJhbFoxdkh2a1V5ajdRWFpIc09Ya2JpTXo4MFk3QnBTV3MxWGVqM0FLRDR1QnhYbnhnalpDZUtLQ3h0N2Z1Z0ZKSHYwbDZwTS1VbFhaVUhKb25NY2dJbXZnZDJnRDlocUNONWVPeTRUUUFfVmhn?oc=5",
"source":"Google News: litecoin",
"published":1796049188,
"score":0.0,
"coins":[
"BTC"
],
"count":1,
"sources":[
"Google News: litecoin"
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
"title":"DeFi Development Corp. adds about 4,308 SOL, extending treasury streak to 12 weeks - Crypto Briefing",
"link":"https://news.google.com/rss/articles/CBMicEFVX3lxTE1hUElFUDh5LVFTQTVPZmJFMThlQllkWEg2dnFRRExCLTVtN2twX1VUMm5TSFdhQVM0YTNENFRsMWVjWnBxWFgyOWwzUk13ZVh1STBRVi1DTS1jYy03TUQtdVViRlRYLUlhdHZja0d2cU8?oc=5",
"source":"Google News: solana",
"published":1796048615,
"score":0.0,
"coins":[
"SOL"
],
"count":1,
"sources":[
"Google News: solana"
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
"title":"ETF Collateral Reaches $25M XRP in Schwab Filing - DailyCoin",
"link":"https://news.google.com/rss/articles/CBMiekFVX3lxTE0tUmJiOVFRN3ZnbGxFQndfbzU0YkdOeUh1bGVkejc5MVlWVTZjZGphc3NhSjlKYkJPZ0dmSzRabTIzVmQ0ZkhLQkJ3MG9ZSTBCRXQtcU9hZ0NZYmF5TUIyeWtINkFCODRxZTNyZGprQTB5bUt6U1E0dHl3?oc=5",
"source":"Google News: avalanche",
"published":1796048400,
"score":0.0,
"coins":[
"XRP"
],
"count":1,
"sources":[
"Google News: avalanche"
],
"macro":false,
"big":false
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
"title":"Ethereum Whales Under Pressure as All Three Major Holder Groups Enter Unrealized Losses - Kriptofoni",
"link":"https://news.google.com/rss/articles/CBMiggFBVV95cUxQODA2b0ZabFlvY0pjVmR2N0ZzZzhSWTI5ZnRkc0JMeS1iVTViNll2ejgtLXM2c2dnYXdNc0dpZERXR002aHpDMlNVZDFVODFsNHR6YnAtYnRGNDg0bmV3TDFXRkFEMm9haHM5dnpqcHVWQkdDcml3b1V5S2xYV2pRRURR?oc=5",
"source":"Google News: ethereum",
"published":1796048220,
"score":-0.482,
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
"coins":[
"ADA"
],
"count":1,
"sources":[
"Google News: crypto regulation"
],
"macro":false,
"big":false
},
{
"title":"Cardano founder warns of crypto corruption unde... - Pluang",
"link":"https://news.google.com/rss/articles/CBMimAFBVV95cUxQTWowVU5nTVBpRlBmblp5MUFYdDUwV29wSTVHNGJLcWpHTzEwLWVJbWptenVyRUJrY0hpX3BDX0doN08tRDZJZlVUZWJILTlkYUNWNXlEeHlKQUdobURGQlR5Y2RZSklWSVZGN3ZXTEQxQWZMcHVKaVZqTXRnZTdhVG8za19iSXNZa3FTQzN2aUFqcFpTbV9WWg?oc=5",
"source":"Google News: cardano",
"published":1796047883,
"score":-0.482,
"coins":[
"ADA"
],
"count":1,
"sources":[
"Google News: cardano"
],
"macro":false,
"big":false
},
{
"title":"Chainlink to End CCIP Support for 11 Blockchain Networks on November 30 - Coin Edition",
"link":"https://news.google.com/rss/articles/CBMinAFBVV95cUxNTkVQR0RCdEt2anlnMHRRMU1RNEdOYVNtV1FORThfekNNN1FTM3BqM20zV29fZDFNRld3RU1nQmdZaGZHUG9xU2I4UjMyM3R3WHRzWExPSnZVRFJPRmRiUHM4WmdQd2pYYTBDM0ZGYzNicEdHR0lnZzRER19TMGFBMUtmc2ZUdG5xMEpuU0Foc2c1aU43N1JVaktoMkQ?oc=5",
"source":"Google News: chainlink",
"published":1796047800,
"score":0.0,
"coins":[
"LINK"
],
"count":1,
"sources":[
"Google News: chainlink"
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
"title":"MILESTONE | The First Lending Funds with Interest Payments to Debut on XRP Ledger in December 2026 - BitKE",
"link":"https://news.google.com/rss/articles/CBMiekFVX3lxTE5iOFFiMGsxTk1mUXNVV1hzbVAzOXpDVUNybnp2cUE2aDM4cEdxQVN0N2I4amZJQjF6ZHJYalk2djlXSlpPUFlkaXVGYzU4YjBidTBVaHN6anotQzhNbkNkNmoyZ29lTEFFVXpjOGhVeW1pZlJoVmQydVZ3?oc=5",
"source":"Google News: XRP",
"published":1796047216,
"score":0.0,
"coins":[
"XRP"
],
"count":1,
"sources":[
"Google News: XRP"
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
"title":"ZetaChain to Migrate ZETA to Solana Around Dec. 9 - Wisevoter",
"link":"https://news.google.com/rss/articles/CBMiggFBVV95cUxPZHBIdHFNeDFkc2tjQVlCUUpLNm9LSDRveGo3emg2NnNEUWdPaXNwQUlYMld3S3ZHUG95OU9NN0JTTjl0WnVFQkgzWmFjb0NHdERUUmpVdm1wQm9HbEpMNkl2Um1fVDV6R0ZzclFuT1MtVjhRSXRXWnhIM2tncGZaZDZB?oc=5",
"source":"Google News: solana",
"published":1796047161,
"score":0.0,
"coins":[
"SOL"
],
"count":1,
"sources":[
"Google News: solana"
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
"title":"Ripple's lending protocol on XRP Ledger secures 85.7% validator approval, set to launch Dec 11. - Pluang",
"link":"https://news.google.com/rss/articles/CBMijAFBVV95cUxQZjIxbWFnU2gtMU5HYS1LbVF1MWJKR1NWU1ExbDlZNnNUQ1Y3MGVlby1YODVGNDllYkk2ZUhtRnZtcW5FSkFzdjBIQndXdnVMR0dxbk5PNUhFODJxampxUGd0LU1FOUxueXk4ZlZudF8wTmtxSWFYVUgzUk5sWXQyNVR4ZWxTaWphVFBNeg?oc=5",
"source":"Google News: XRP",
"published":1796047042,
"score":0.809,
"coins":[
"XRP"
],
"count":1,
"sources":[
"Google News: XRP"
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
"title":"Cardano founder blasts Trump administration over crypto corruption - Finbold",
"link":"https://news.google.com/rss/articles/CBMikAFBVV95cUxQMUFtVlhUbFlXMDI4QTRrX3JveE1LVmZNVW0xTU15V1JzVVVyTVZZQXJVNHR2MXVWaGRCTzBRVlRiWnZFcTZPRmVpRUprOGZ6cGtBRjRETEY5SnRsaHl2NUJrd21kT2dQcmNteEdaOUNlS2ZnNjFWTy1rYzdfZVdWYy1PbUNPRl9ScWxMb05ZN2k?oc=5",
"source":"Google News: cardano",
"published":1796046595,
"score":0.0,
"coins":[
"ADA"
],
"count":1,
"sources":[
"Google News: cardano"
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
"title":"Chainlink Ends CCIP Support for at Least 11 Chains, Including Zora, Abstract & Lens - The Crypto Times",
"link":"https://news.google.com/rss/articles/CBMiugFBVV95cUxQeEROUVk5NW1SSnFyZWh5a1hYdFEzVTFiS0g0QTJ6WlpmV1h5dzROOF9hM2lmc29ORlZ0QzVUeE01a0lCeWxxTXNLUHd1TXpmRVphSWtUVFJaRVJvV1hXeWMtQ296SmpiTUQ1bkpsaFJGaG5CNzdkSlIxdmlLV2FPVENJWE9iUEJCZFQ4QURRcm43TDJIdUltRDc4ejRIVmluc1FQZlhnYzE4RHgtNUl3eS1IU2xqeWN5V2c?oc=5",
"source":"Google News: chainlink",
"published":1796046316,
"score":0.0,
"coins":[
"LINK"
],
"count":1,
"sources":[
"Google News: chainlink"
],
"macro":false,
"big":false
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
"count":3,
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
"title":"XRP Leverage Dips; Rebound Needs Confirmation - DailyCoin",
"link":"https://news.google.com/rss/articles/CBMidkFVX3lxTE5tZWJMTlJ5dktUbF9rV2dkLXZuZ184bUVZOWxWblZ3ZGROX2ZpOE0zSVk2YWVEYXgyMDQ4bTY4TmhWSFYtaTAyQ2VOd2h1U2g2X21BN0phYkw3a1pRYWJtcE84Q1lsbklqTi1kZ2x3OEZDQTVvTVE?oc=5",
"source":"Google News: avalanche",
"published":1796045700,
"score":0.635,
"coins":[
"XRP"
],
"count":1,
"sources":[
"Google News: avalanche"
],
"macro":false,
"big":false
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
"title":"Mercado Bitcoin Sets API Trading Restart as 10 Assets Reopen - www.tokenpost.com",
"link":"https://news.google.com/rss/articles/CBMiW0FVX3lxTE1zOUUxQ0syZXFXaGVNT0hLdkZHMkZ1dEhfQU5XRVhRbXJDMGZnN0dDdVVCNWdPODFWcjNWQ1NhZE1CV3c2aXVoZkVXN09rN1FlbHpLN2d6SnNiZmM?oc=5",
"source":"Google News: cardano",
"published":1796045369,
"score":0.0,
"coins":[
"BTC"
],
"count":1,
"sources":[
"Google News: cardano"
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
"title":"Ansem Bullpen Account Attack Moved $2.6 Million in Assets - www.tokenpost.com",
"link":"https://news.google.com/rss/articles/CBMiW0FVX3lxTE04c1dpem5lRGQ4aC1EcURGaElJSEN6WDF0ZVpjY0dLOHYyZmFwRHZ3cGxpVEVoZ0lkOFBiT0IyaHFsZlNJcGVuMHhYbzBqQm51Y1NXMld2Y1A3SUU?oc=5",
"source":"Google News: solana",
"published":1796045129,
"score":0.0,
"coins":[],
"count":1,
"sources":[
"Google News: solana"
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
"title":"ZetaChain migration: Coinbase halt and snapshot in December - CryptoTicker.io",
"link":"https://news.google.com/rss/articles/CBMiiAFBVV95cUxQX2dCRllBaGZkaVdfR2Y0cnBxZXE4ZUFKNFlUemhoaWZhbjZ1X2FDOTVfS0NTekoxOW94SmxvSHM2MGpqNTREVUlXZk9EanZERXp6S0J0RWQwdmdfNVVIa0RsOERDbXFDOUxCbVlnOWR2eVQ3N0lka3VqakhNSzhfNG1Ua3pSMWNa?oc=5",
"source":"Google News: solana",
"published":1796044836,
"score":-0.782,
"coins":[],
"count":1,
"sources":[
"Google News: solana"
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
"title":"Ripple's XRPL Lending System Clears Vote, Set for Dec. 11 - CoinMarketCap",
"link":"https://news.google.com/rss/articles/CBMinAFBVV95cUxNaWx3REpJRXdLNDNwTnhPMHd6WDdqWXFZWmdDdFBqTzdQbVUxOTNwbGZoOFlOLWdtUTQ4eHhhbjg4VmFZVWctd0R6clk1M3VCb01wdDhkbXcwek1ub2Jna0t3MFpnWkFKRWh4RVdFcDY5NDR5T1B2NVNWaFZ1amZob1pwZElVMjI1QzRDZlJYRTRrSnlnNkJ6c1JXTFA?oc=5",
"source":"Google News: XRP",
"published":1796044228,
"score":0.0,
"coins":[
"XRP"
],
"count":1,
"sources":[
"Google News: XRP"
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
"title":"Bitcoin exchange balances fell over the month b... - Pluang",
"link":"https://news.google.com/rss/articles/CBMirwFBVV95cUxOUGVPZ3U4NnVBbmYxUUZBZWhGeTdELVBxWHg5MkttRmUwQ1lsWlN3M0d2ZUpXTjI0MVBCODIxNXg0WGpBMWlSWkhkUHVXN2NXclg2WnhTOEFpOElFc0VCNjlkN3NEOVhSZ0phN0RnSDFDZHlpbFFmdzBPUjNsLUR0QTV0Vmg5dGRlSlV0aU5iMGZZYk5mWkRJdXJKVXRBY3dtNkFYekhEdEJNMmxVT2w4?oc=5",
"source":"Google News: BNB",
"published":1796044143,
"score":0.0,
"coins":[
"BTC"
],
"count":1,
"sources":[
"Google News: BNB"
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
"title":"Crypto Captain Projects Cardano (ADA) Could Reach $20 in Coming Months - www.tokenpost.com",
"link":"https://news.google.com/rss/articles/CBMiWkFVX3lxTE11TVA3czJnRWRXRndncTlkUUY1ZkxaZ1BROWhBTFJUcm9LUjZ4WGVNTlIzSkdjSk1KMXo3UjNnV0Z2UE9YRGJPdllfNWlCNTFfdHVlZENBV0U3UQ?oc=5",
"source":"Google News: cardano",
"published":1796043859,
"score":0.0,
"coins":[
"ADA"
],
"count":1,
"sources":[
"Google News: cardano"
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
"title":"Did Ai Just Figure Out How To Hack Crypto!?! Elon Musk Reveals Inside Info!! SK IS THE BULL SIGNAL!! - Howl.Link",
"link":"https://news.google.com/rss/articles/CBMiO0FVX3lxTE1TYnhtdkFhN2xTVUNrV2xHdEtMTFlfQkNwTXlhQ1pZdUpjeER3UlFEZHFYd3hZZ09iSGZR?oc=5",
"source":"Google News: cardano",
"published":1796043627,
"score":-0.954,
"coins":[],
"count":1,
"sources":[
"Google News: cardano"
],
"macro":false,
"big":true
},
{
"title":"Multi-Session M And W: Do Session Opens Make Better Setups? | Market Maker Playbook 22 | Cardano Feed - Howl.Link",
"link":"https://news.google.com/rss/articles/CBMiO0FVX3lxTE5Dd2hRekEyZEZuaWszV0JPMXFMa1hBc2RMVzlralRIa3NreWNkeWFqbThzTTZzaEROa2Jj?oc=5",
"source":"Google News: cardano",
"published":1796043613,
"score":0.0,
"coins":[
"ADA"
],
"count":1,
"sources":[
"Google News: cardano"
],
"macro":false,
"big":false
},
{
"title":"Top Trader Sets Timeline for Cardano (ADA) to Hit $20 - Times Tabloid",
"link":"https://news.google.com/rss/articles/CBMiggFBVV95cUxNYTNNd2c3RjNiSWYwRW9FWTd5b0V3MmRSUmNrTEJDZzVfcFhKMTZ2MGZNSGwxT050ZHR1aUJXODR4UkFnSlgtTlZjQzlZWDBUUXZBZzdUMUMxLTFyU2RyVm9SMTRXWnpqY1oxLWpPdkZrcGgyLW84eU9mU1lYdWR4elFn?oc=5",
"source":"Google News: cardano",
"published":1796043612,
"score":0.0,
"coins":[
"ADA"
],
"count":1,
"sources":[
"Google News: cardano"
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
"title":"Crypto Morning Wrap: Bitcoin Slips as Dogecoin Leads Gains - Business Upturn",
"link":"https://news.google.com/rss/articles/CBMirwFBVV95cUxPWjdDV1c5aU8wV1ZRRXUxNjZpbVhUczNVMHB6bDROblczdGNFb1VDNEVOaHFuZXFYOFJkR2dSd1RBZFZkTmZZMmhYcTNENGtZUnhLdno0X09JRl91ZG4tWnVrb0xlVjUxZnBWS3BTblVrNE9wMGlyRGJmLVIyODJ2T3M1MEVSa0hHcEhZRXBsXzI1ZFVEMWQzNm5qT0U0ZWpXM2FqaG1VNDB0M242UEtV?oc=5",
"source":"Google News: dogecoin",
"published":1796043300,
"score":0.537,
"coins":[
"BTC",
"DOGE"
],
"count":1,
"sources":[
"Google News: dogecoin"
],
"macro":false,
"big":false
},
{
"title":"Shiba Inu News Today: Why Did SHIB Price Jump 4.4% After Burn Drop? - CoinGabbar",
"link":"https://news.google.com/rss/articles/CBMihAFBVV95cUxONjZKTUhwX2d2ZlVXMDBhdjFiM0FoSjFrU3o3aVppTHBnV3NlazZVUjU5bi04Y09RcUxvbnRiamk2VUdjdGdtR3J5Z2d0Y0tsYXAwXzdnVDRSVEJpMDFoOWpOajR1S2Q2UHQzTnZLMWE3d0RUVXY1NXB0Q2pKeE5ERGxIWDM?oc=5",
"source":"Google News: dogecoin",
"published":1796043300,
"score":0.149,
"coins":[],
"count":1,
"sources":[
"Google News: dogecoin"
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
"title":"Year-end US Dollar strength underpinned by Fed rate hike bets - MUFG - www.tmgm.com",
"link":"https://news.google.com/rss/articles/CBMivgFBVV95cUxNemlSaWQ4bW4wRW80M2l3bjA0T2ZiMDdWV2FlT3BmTm5JV1o4TS1paUpEeko0am1qZmNVdUx5N0NjWVNKWmRoTEhabF9jMURGeS1xYnl1RzlCSjBOem1sUEtjQmZuSk5rRmJLYzBTUjljdER2eHd2eExPLV9NWnBkZDFzOVhCcmIwOFVVeVI1OVdVcThSejViNmlISm1OWU5TTF8wVDBocmVNWTFGdnZpWmZWdmxJa3R2blFBbExB?oc=5",
"source":"Google News: Fed rate",
"published":1796043131,
"score":-0.278,
"coins":[],
"count":3,
"sources":[
"Google News: Fed rate"
],
"macro":true,
"big":true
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
"title":"Ripple Price Forecast: XRP remains stalled as November futures trading falls $9B - www.tmgm.com",
"link":"https://news.google.com/rss/articles/CBMi3gFBVV95cUxQQXVMRlhLZnNzN0VGdm9obEFMTDhvLTZ2YzV1aENOQzBRdVM0dUhFMzVKN1BpRmJXR0Uxc3FTWkh3SXVTNnlnekJkQllkOWVyVlJPN1AyQXc0MDF4cUV5RkZCUF9FT1d2Sk54S2gxQlJaQTNNczNvY2NmT0tndUxFcGwwUmstYVZxcUdwTzhsaFMwVTFIZXc0YkVIZC1XTFlOLU9NRmQ3YmE5LTRXMmdyZHZlUGl2QWRyVGU0dktJMTFJbk5QZS1EV0YxZUxhNGVnU3BTT0N5eXQ5a3RtMXc?oc=5",
"source":"Google News: XRP",
"published":1796042840,
"score":-0.537,
"coins":[
"XRP"
],
"count":2,
"sources":[
"Google News: XRP"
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
"title":"SkyAI Sells All Its SOL, Drops Price Condition From $201M Offer - CoinMarketCap",
"link":"https://news.google.com/rss/articles/CBMilwFBVV95cUxNLUNUSGRKNE9yQmphQnBDRk9BLXpOYmN3bWlPdU56MTRNdVR5c01sbDdjTW9zSVFYVGItSTJicWxMai1fd0E2UlJZRjduVzdnU1JaZW9NLUhCMHJBNDQ3RkdHR0RtTWlnWW5xZzNuVEk2akNWQUFPSXJsVElhSk9qV2g3MlVGY3ByNy1PRlBNVXNfZFJ3cHpn?oc=5",
"source":"Google News: solana",
"published":1796041958,
"score":-0.537,
"coins":[
"SOL"
],
"count":1,
"sources":[
"Google News: solana"
],
"macro":false,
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
"title":"Pepeto News: 84T Marketing Tokens, but Where Are the Unlock Rules? - CoinGabbar",
"link":"https://news.google.com/rss/articles/CBMilgFBVV95cUxQNmZSQWhISXhoXzJxMVZKSFlvYXJLQ2RVb2ZwSnp3ZFE1bmtERUJULWpIRnN3MHFBVFlwMHJiS3M4NTNFN3Q0MzdyMDh5Q2xkcWVvcjlNaF83eDJLV2xSTTFEZFpqSURGX0lsREd4WmhudUNHczRoVlZoa1EwS2puMUV5a1NqNlMtU3V1OVNjeGN4Tm04aXc?oc=5",
"source":"Google News: dogecoin",
"published":1796041800,
"score":0.0,
"coins":[],
"count":1,
"sources":[
"Google News: dogecoin"
],
"macro":false,
"big":false
},
{
"title":"XRP Price Prediction as BoJ Governor Signals December Rate Hike - CoinGape",
"link":"https://news.google.com/rss/articles/CBMimAFBVV95cUxPZzlPcjF5VVlPWkduczExU2VZYUIwLXJER3RETXZQVlFGTG9OTnF3MFppVWxQejJhMm11alJ6LVN5Mlg1Wmd4ODBLd3FCUy1NVjh2d2JjUTJRbjI2WlNvRkduYWJLdmRPTkRCTnpzZ0NSSll6N0RpdkRyQUNad19MdTdCdVY0bGIzNTVCNlJqV1B3MEJsSnkxRA?oc=5",
"source":"Google News: XRP",
"published":1796041625,
"score":-0.834,
"coins":[
"XRP"
],
"count":1,
"sources":[
"Google News: XRP"
],
"macro":true,
"big":true
},
{
"title":"Cardano Founder Predicts ‘Mother of All Investigations’ Into Trump’s Crypto Connections - Coin Edition",
"link":"https://news.google.com/rss/articles/CBMirgFBVV95cUxOY2U4S2w3VmdHTGhnclVUTzNxd1FzTFhXdjdnQnBYcS0xN1N3aFlWNlRLbXBZTmY0SzNNb0ROM2hLOXJ5N3Z4MW5ieFBnYllxbzQ0VGN6NE0zR05NNVg0blpvZXhOZ2h5UThwODV4VUZCWXhSLTdvdjZfUUNBTEJqeGVEVTE5Z0Fjb3F0SF8zSExjNzZjU1VRenRkUWVabmZRWjhKZy1waHZJU2VqVmc?oc=5",
"source":"Google News: cardano",
"published":1796041621,
"score":0.0,
"coins":[
"ADA"
],
"count":1,
"sources":[
"Google News: cardano"
],
"macro":false,
"big":false
},
{
"title":"Spacecoin Price Prediction: Can SPACE Hold Its 20% Breakout? - CoinGabbar",
"link":"https://news.google.com/rss/articles/CBMijAFBVV95cUxPVXUxN0xnLXlwQmZGX2wtREtnak9VOXZFUmVSbzBJR0ZGTDhUejBTbzN1ZlR5ekZUNWwteEc5aHlQM3JVMkhSTHhWVmhDQ0IzSHlnUE5LcEp4ZGVSNHEtUjVLNkRrbElpTGJXNnFxYjU2eldDNHh2dUwxbFJWbU9RR19IRk93bHdTNm9KeA?oc=5",
"source":"Google News: dogecoin",
"published":1796041620,
"score":0.716,
"coins":[],
"count":1,
"sources":[
"Google News: dogecoin"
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
"title":"Brazilian credit card receivable vault nOPAL la... - Pluang",
"link":"https://news.google.com/rss/articles/CBMimwFBVV95cUxPS0VtSWpNZVJ0bGJra2FydVU5aWt6el85SG9KS0RscW81NGFIZjJXam85bXBIazMzYkFjZ2pxV25QUGwxYVM5NWlLeFZuOTBtWGp3MEM3NUw3bXZhLVBpRmdtaVAwaXZSRXNyOWptby1YYkZ4OHFyakpScVd0dHNFWk5vaUlscTBTNWk0UHNlVW1YNXZDRl9rZDBlRQ?oc=5",
"source":"Google News: BNB",
"published":1796041503,
"score":0.0,
"coins":[],
"count":1,
"sources":[
"Google News: BNB"
],
"macro":false,
"big":false
},
{
"title":"Dogecoin's long positions share drops 2.12 poin... - Pluang",
"link":"https://news.google.com/rss/articles/CBMilwFBVV95cUxOR2t2TUFicnlmYko2bXVoZ09tem5nRHFRbTU1NjkyWl9nSkYxTUZrcXU3OFdtQU9vMjZIMVkwM2g3VVFncnRHeHQxZGF0Qmx3aGRhVVNGV3NZU2MwVUxuRk9LdFBMVEdJSjMzVlBZa3k3MGpGbHpDS2k4eEJia1B3ZFBaMkdoSlhmcmswSTh6OEdtYjNyZzZ3?oc=5",
"source":"Google News: solana",
"published":1796041502,
"score":-0.537,
"coins":[
"DOGE"
],
"count":1,
"sources":[
"Google News: solana"
],
"macro":false,
"big":false
},
{
"title":"Jupiter regains 71% share of Solana DEX aggrega... - Pluang",
"link":"https://news.google.com/rss/articles/CBMinAFBVV95cUxQbHVvSTZJVWdWb05GaTltQ3F6Nkh2aDlXa2pyQXNucDdkWkY3b2JZLWpKWFkwclBDOERCNnVGaFBkVTFNbzJrZkJYU3M3SGduNzFuSXpxLVhUd0dtcGo4TW1mU0oyenhXOERqck9GVUlvVjk0dzdqb1V5U29RLVdvNUlMVnNuUEN2T1VwUVgzQjE5V2pSUGtZTUh0ZlI?oc=5",
"source":"Google News: solana",
"published":1796041501,
"score":0.0,
"coins":[
"SOL"
],
"count":2,
"sources":[
"Google News: solana"
],
"macro":false,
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
"BTC",
"LINK"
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
"title":"HYPE Jumps 20% Ahead of Franklin Templeton EZPZ ETF Add - DailyCoin",
"link":"https://news.google.com/rss/articles/CBMijAFBVV95cUxPZkFIRUJYYmxNblVkbEpaaEZUZGlEb0UwSHZtRU9aS01kTm1YdXZIVkZOdlJCQlctckNFYW51WklSa3M3OUpkaDdsU3JNSHhsNVZ6aVh5SXUyWGRHMXRXWE9tM3JjVF9RR1JJNGoyT2NlNk8tay1mQU1LWk1aZjBoWWgzZVQwam5RbkRCcg?oc=5",
"source":"Google News: avalanche",
"published":1796040900,
"score":0.635,
"coins":[],
"count":1,
"sources":[
"Google News: avalanche"
],
"macro":false,
"big":true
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
"new":0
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
"new":4
},
{
"name":"Google News: ethereum",
"kind":"krypto",
"ok":true,
"items":60,
"new":2
},
{
"name":"Google News: solana",
"kind":"krypto",
"ok":true,
"items":60,
"new":2
},
{
"name":"Google News: XRP",
"kind":"krypto",
"ok":true,
"items":60,
"new":1
},
{
"name":"Google News: BNB",
"kind":"krypto",
"ok":true,
"items":30,
"new":8
},
{
"name":"Google News: dogecoin",
"kind":"krypto",
"ok":true,
"items":52,
"new":1
},
{
"name":"Google News: cardano",
"kind":"krypto",
"ok":true,
"items":48,
"new":5
},
{
"name":"Google News: avalanche",
"kind":"krypto",
"ok":true,
"items":6,
"new":0
},
{
"name":"Google News: chainlink",
"kind":"krypto",
"ok":true,
"items":19,
"new":2
},
{
"name":"Google News: litecoin",
"kind":"krypto",
"ok":true,
"items":17,
"new":1
},
{
"name":"Google News: crypto regulation",
"kind":"regulace",
"ok":true,
"items":60,
"new":1
},
{
"name":"Google News: Nvidia",
"kind":"trhy",
"ok":true,
"items":60,
"new":3
},
{
"name":"Google News: Fed rate",
"kind":"makro",
"ok":true,
"items":60,
"new":1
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
"errors":[
"LTC: chybí cenová data"
],
"macro":[
{
"nazev":"Mzdy USA",
"ts":1796391000,
"min":5585.5,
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
"min":13115.5,
"druh":"fed",
"detail":[],
"reakce":"Trh reaguje hlavně na odchylku od očekávání a na tón: jestřábí (déle vysoké sazby) = negativní, holubičí = pozitivní. Volatilita trvá i během tiskové konference.",
"zdroj":"ručně"
},
{
"nazev":"Inflace USA (CPI)",
"ts":1796909400,
"min":14225.5,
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
"unrealized":3.29,
"tp1_hit":false,
"reason":"„Bitcoin ETFs near $6B in outflows before November’s final session“; sentiment BTC −0,06 (62 zpráv za 24 h); trend: cena 59 247 $ pod 50h průměrem 59 548 $; RSI 14: 42",
"quality":68,
"kind":"papir",
"suggestion_id":null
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
"unrealized":-10.65,
"tp1_hit":false,
"reason":"„Bitcoin ETFs near $6B in outflows before November’s final session“; sentiment BTC −0,01 (91 zpráv za 24 h); trend: cena 58 820 $ pod 50h průměrem 59 542 $; RSI 14: 37",
"quality":75,
"kind":"moje",
"suggestion_id":"6"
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
"unrealized":-0.88,
"tp1_hit":false,
"reason":"„Blockaid Detects Ongoing Atoshi Router Proxy Exploit on Ethereum - Tekedia“; sentiment ETH −0,04 (23 zpráv za 24 h); trend: cena 1 640 $ pod 50h průměrem 1 652 $; RSI 14: 42",
"quality":70,
"kind":"papir",
"suggestion_id":null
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
"unrealized":-0.88,
"tp1_hit":false,
"reason":"„Blockaid Detects Ongoing Atoshi Router Proxy Exploit on Ethereum - Tekedia“; sentiment ETH −0,04 (23 zpráv za 24 h); trend: cena 1 640 $ pod 50h průměrem 1 652 $; RSI 14: 42",
"quality":70,
"kind":"moje",
"suggestion_id":"5"
}
],
"SOL":[],
"XRP":[],
"BNB":[],
"DOGE":[],
"ADA":[
{
"id":3,
"coin":"ADA",
"direction":"short",
"entry":0.143627,
"sl":0.14547130923557616,
"sl_initial":0.14547130923557616,
"tp1":0.1408605361466358,
"tp2":0.13993838152884772,
"qty":5422.084218363785,
"risk_usd":10.0,
"notional":778.76,
"entry_ts":1796055869,
"unrealized":0.0,
"tp1_hit":false,
"reason":"„Cardano founder denies hack after posting crypt... - Pluang“; sentiment ADA −0,43 (11 zpráv za 24 h); trend: cena 0,1436 $ pod 50h průměrem 0,1442 $; RSI 14: 48",
"quality":76,
"kind":"papir",
"signal_type":"zpravy",
"suggestion_id":null
},
{
"id":3,
"coin":"ADA",
"direction":"short",
"entry":0.143627,
"sl":0.14547130923557616,
"sl_initial":0.14547130923557616,
"tp1":0.1408605361466358,
"tp2":0.13993838152884772,
"qty":5422.084218363785,
"risk_usd":10.0,
"notional":778.76,
"entry_ts":1796055869,
"unrealized":0.0,
"tp1_hit":false,
"reason":"„Cardano founder denies hack after posting crypt... - Pluang“; sentiment ADA −0,43 (11 zpráv za 24 h); trend: cena 0,1436 $ pod 50h průměrem 0,1442 $; RSI 14: 48",
"quality":76,
"kind":"moje",
"signal_type":"zpravy",
"suggestion_id":"9"
}
],
"AVAX":[],
"LINK":[],
"LTC":[]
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
],
[
1796055049,
58957.0
],
[
1796055869,
59077.0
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
],
[
1796055049,
1634.91
],
[
1796055869,
1637.81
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
],
[
1796055049,
70.69
],
[
1796055869,
70.95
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
],
[
1796055049,
0.926498
],
[
1796055869,
0.929905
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
],
[
1796055049,
550.72
],
[
1796055869,
552.16
]
],
"DOGE":[
[
1796055049,
0.057473
],
[
1796055869,
0.057694
]
],
"ADA":[
[
1796055049,
0.142655
],
[
1796055869,
0.143627
]
],
"AVAX":[
[
1796055049,
6.34
],
[
1796055869,
6.38
]
],
"LINK":[
[
1796055049,
9.01
],
[
1796055869,
9.05
]
],
"LTC":[
[
1796055049,
42.93
],
[
1796055869,
43.11
]
]
},
"rules":{
"risk_per_trade":0.02,
"sl_atr":1.5,
"tp1_r":1.5,
"tp2_r":2.0,
"min_quality":60,
"min_quality_chart":70,
"max_total_risk":0.04,
"max_notional":3.0,
"daily_limit":0.06,
"weekly_limit":0.12
},
"map_coins":[
"BTC",
"ETH",
"SOL",
"XRP",
"BNB"
],
"warnings":[
"BNB historie: CoinGecko /coins/binancecoin/market_chart: 429 Too Many Requests – použita uložená data",
"DOGE denní data: CoinGecko /coins/dogecoin/market_chart: 429 Too Many Requests – použita uložená data"
],
"results":{
"papir":{
"start":2000.0,
"equity":2002.41,
"realized":0,
"unrealized":2.41,
"pnl_total":2.41,
"pnl_pct":0.12,
"n":0,
"reliable":false,
"reliable_n":30,
"open":3,
"wins":0,
"losses":0,
"winrate":null,
"avg_win":null,
"avg_loss":null,
"avg_r":null,
"sum_r":0,
"profit_factor":null,
"max_dd_usd":20.75,
"max_dd_pct":1.03,
"streak_win":0,
"streak_loss":0,
"avg_hold_h":null,
"exits":{
"cíl 2":0,
"stop-loss":0,
"break-even":0,
"ručně":0,
"cíl 1 (částečně)":0
},
"by_coin":[],
"by_direction":[
{
"key":"long",
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
},
{
"key":"short",
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
}
],
"by_quality":[
{
"key":"60–69",
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
},
{
"key":"70–79",
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
},
{
"key":"80+",
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
}
],
"by_type":[
{
"key":"zpravy",
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
},
{
"key":"graf",
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
}
],
"by_hour":[
{
"key":"00–04",
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
},
{
"key":"04–08",
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
},
{
"key":"08–12",
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
},
{
"key":"12–16",
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
},
{
"key":"16–20",
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
},
{
"key":"20–24",
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
}
],
"by_reason":[],
"by_source":[],
"equity_curve":[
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
2006.01
],
[
1796055869,
2002.41
],
[
1796055869,
2002.41
]
],
"drawdown":[
[
1796038689,
-0.0
],
[
1796039205,
-0.213
],
[
1796043657,
-0.0
],
[
1796048342,
-0.0
],
[
1796052161,
-0.848
],
[
1796055869,
-1.026
],
[
1796055869,
-1.026
]
]
},
"moje":{
"start":2000.0,
"equity":1988.47,
"realized":0,
"unrealized":-11.53,
"pnl_total":-11.53,
"pnl_pct":-0.58,
"n":0,
"reliable":false,
"reliable_n":30,
"open":3,
"wins":0,
"losses":0,
"winrate":null,
"avg_win":null,
"avg_loss":null,
"avg_r":null,
"sum_r":0,
"profit_factor":null,
"max_dd_usd":11.53,
"max_dd_pct":0.58,
"streak_win":0,
"streak_loss":0,
"avg_hold_h":null,
"exits":{
"cíl 2":0,
"stop-loss":0,
"break-even":0,
"ručně":0,
"cíl 1 (částečně)":0
},
"by_coin":[],
"by_direction":[
{
"key":"long",
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
},
{
"key":"short",
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
}
],
"by_quality":[
{
"key":"60–69",
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
},
{
"key":"70–79",
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
},
{
"key":"80+",
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
}
],
"by_type":[
{
"key":"zpravy",
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
},
{
"key":"graf",
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
}
],
"by_hour":[
{
"key":"00–04",
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
},
{
"key":"04–08",
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
},
{
"key":"08–12",
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
},
{
"key":"12–16",
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
},
{
"key":"16–20",
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
},
{
"key":"20–24",
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
}
],
"by_reason":[],
"by_source":[],
"equity_curve":[
[
1796041672,
2000.0
],
[
1796046233,
2000.0
],
[
1796051489,
1991.97
],
[
1796055869,
1988.47
],
[
1796055869,
1988.47
]
],
"drawdown":[
[
1796041672,
-0.0
],
[
1796046233,
-0.0
],
[
1796051489,
-0.401
],
[
1796055869,
-0.576
],
[
1796055869,
-0.576
]
]
},
"odmitnute":{
"start":2000.0,
"equity":1987.29,
"realized":0,
"unrealized":-12.71,
"pnl_total":-12.71,
"pnl_pct":-0.64,
"n":0,
"reliable":false,
"reliable_n":30,
"open":2,
"wins":0,
"losses":0,
"winrate":null,
"avg_win":null,
"avg_loss":null,
"avg_r":null,
"sum_r":0,
"profit_factor":null,
"max_dd_usd":12.71,
"max_dd_pct":0.64,
"streak_win":0,
"streak_loss":0,
"avg_hold_h":null,
"exits":{
"cíl 2":0,
"stop-loss":0,
"break-even":0,
"ručně":0,
"cíl 1 (částečně)":0
},
"by_coin":[],
"by_direction":[
{
"key":"long",
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
},
{
"key":"short",
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
}
],
"by_quality":[
{
"key":"60–69",
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
},
{
"key":"70–79",
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
},
{
"key":"80+",
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
}
],
"by_type":[
{
"key":"zpravy",
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
},
{
"key":"graf",
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
}
],
"by_hour":[
{
"key":"00–04",
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
},
{
"key":"04–08",
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
},
{
"key":"08–12",
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
},
{
"key":"12–16",
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
},
{
"key":"16–20",
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
},
{
"key":"20–24",
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
}
],
"by_reason":[],
"by_source":[],
"equity_curve":[
[
1796041672,
2000.0
],
[
1796046233,
2000.0
],
[
1796051489,
2000.0
],
[
1796055869,
1987.29
],
[
1796055869,
1987.29
]
],
"drawdown":[
[
1796041672,
-0.0
],
[
1796046233,
-0.0
],
[
1796051489,
-0.0
],
[
1796055869,
-0.636
],
[
1796055869,
-0.636
]
]
}
},
"health":{
"runs":18,
"ok":14,
"errors":4,
"on_time":12,
"on_time_of":17,
"on_time_pct":71,
"max_gap_min":52,
"expected":144,
"last_error":"Běh selhal mimo program (instalace, síť nebo GitHub). Podrobnosti v záložce Actions.",
"last_error_ts":1796055650,
"warnings":[]
},
"bot":{
"username":"kedrivo_vp_bot"
},
"proposals":{
"active":[
{
"id":"10",
"coin":"XRP",
"direction":"short",
"quality":68,
"components":{
"shoda zpráv a trendu":23.5,
"síla sentimentu":10.0,
"RSI":10.0,
"zisk : riziko":5.0,
"riziko trhu":10.0,
"volatilita":10.0
},
"why":"shoda zpráv a trendu 24, síla sentimentu 10",
"reasons":[
"sentiment XRP +0,09 (26 zpráv za 24 h)",
"trend: cena 0,9299 $ pod 50h průměrem 0,9368 $ (−0,74 %)",
"RSI 14: 42",
"ATR 14 h: 0,0068 $ (0,73 %)",
"riziko trhu: 🟢 Nízké (22/100)"
],
"news":[
{
"title":"Ripple (XRP) Price Analysis: Will $0.92 Support Hold or Trigger Another Drop Crash? - CryptoRank",
"link":"https://news.google.com/rss/articles/CBMitwFBVV95cUxOejliYUhRV1VpZ2FzTkc0NGprNHpXUGpsMEh5bTVaUE1LZXhtUXFIOWgtV0hwNEpXbWgycl9fVUE0T2NTTTBhakdGcFg3aTA5Vl9oSU5ndVBNRXlaS0JnRmJZN2F6QXE1TmRWQ3dUTE02OEkydFBNMWNBS2ZTaEh2d3VHS3BnS0F0aFNZRXJxclVEREx3SkhpWFBVTmdBY1Z5bHEwMkJpNmE5OWRVSFdVdExMTWJqems?oc=5",
"source":"Google News: XRP",
"score":-0.978,
"count":1
},
{
"title":"Crypto Today: ETF outflows accompany Ethereum and XRP consolidation as Bitcoin risks further losses - www.tmgm.com",
"link":"https://news.google.com/rss/articles/CBMi7gFBVV95cUxNRXRkdTdxcmZWNVBsay0xNnFTLWNGQl9GSTZHRnVIaWNMLTVPVmRHcU5oMGxLWFZqRmM4YVgxSWNEdmpfR1pZVGJrb2ZRUjNuYkVfN2l5MjBqS2NaQW52TVhVVGFreWdLOVR2Y2VWS3d4eEFub3NaTmZrQU9naDU4NzdWMmRMTV9yREtRVkZVa2ctQzV0bnRmbUFUdzVzRjRuMlVfaXIwQWg1a3dDc0IzUmt3VER1c01fSnBDeTQwUXhyZExjTmZ2TXkwSFdQVnFRYTFyUDFXdEVQei11SHlqX24wTnpuNklqSV9OeERR?oc=5",
"source":"Google News: ethereum",
"score":-0.891,
"count":1
}
],
"invalidation":"Neplatí, pokud cena před vstupem stoupne nad 0,9401 $ nebo se hodinová svíčka uzavře nad 50h průměrem 0,9368 $.",
"entry":0.929905,
"sl":0.940122706557552,
"tp1":0.914578440163672,
"tp2":0.9094695868848959,
"qty":978.693207098306,
"notional":910.0917067467502,
"risk_usd":10.0,
"profit_tp1":7.5,
"profit_full":17.5,
"rr":2.0,
"size_factor":0.25,
"portfolio":{
"same_dir":[
"ETH short",
"BTC short"
],
"factor":0.25,
"notes":[
"Už máš otevřeno: ETH short, BTC short. Velikost snížena na 25 % kvůli korelaci."
],
"risk_after_pct":2.5,
"risk_limit_pct":4.0,
"notional_after":4632.21
},
"signal_type":"zpravy",
"ts":1796055869,
"valid_until":1796063069,
"updated_ts":null,
"checked_ts":1796055869,
"status":"novy",
"invalid_reason":null,
"reject_reason":null,
"closed_ts":null,
"decided_ts":null,
"trade_id":null,
"atr":0.006811804371701362,
"sma50":0.93680418,
"rsi":42.43182218874184,
"spark":[
[
1795885200,
0.940365
],
[
1795888800,
0.935769
],
[
1795892400,
0.937781
],
[
1795896000,
0.937387
],
[
1795899600,
0.936316
],
[
1795903200,
0.937742
],
[
1795906800,
0.939817
],
[
1795910400,
0.939087
],
[
1795914000,
0.937207
],
[
1795917600,
0.93763
],
[
1795921200,
0.93707
],
[
1795924800,
0.934639
],
[
1795928400,
0.932631
],
[
1795932000,
0.935108
],
[
1795935600,
0.932535
],
[
1795939200,
0.930807
],
[
1795942800,
0.920321
],
[
1795946400,
0.919588
],
[
1795950000,
0.915999
],
[
1795953600,
0.926232
],
[
1795957200,
0.925431
],
[
1795960800,
0.94112
],
[
1795964400,
0.943992
],
[
1795968000,
0.944965
],
[
1795971600,
0.947129
],
[
1795975200,
0.944296
],
[
1795978800,
0.949237
],
[
1795982400,
0.947633
],
[
1795986000,
0.944121
],
[
1795989600,
0.93233
],
[
1795993200,
0.929077
],
[
1795996800,
0.938703
],
[
1796000400,
0.939695
],
[
1796004000,
0.934747
],
[
1796007600,
0.942327
],
[
1796011200,
0.943698
],
[
1796014800,
0.943224
],
[
1796018400,
0.942187
],
[
1796022000,
0.947028
],
[
1796025600,
0.942993
],
[
1796029200,
0.939454
],
[
1796032800,
0.933583
],
[
1796036400,
0.942766
],
[
1796038620,
0.93926
],
[
1796039160,
0.93945
],
[
1796040000,
0.935999
],
[
1796041640,
0.936234
],
[
1796043600,
0.941503
],
[
1796046280,
0.936108
],
[
1796047200,
0.932353
],
[
1796050800,
0.931308
],
[
1796051430,
0.928237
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
],
[
1796055049,
0.926498
],
[
1796055869,
0.929905
]
]
}
],
"watch":[
{
"coin":"ETH",
"direction":"short",
"quality":77,
"components":{
"shoda zpráv a trendu":23.4,
"síla sentimentu":18.7,
"RSI":10.0,
"zisk : riziko":5.0,
"riziko trhu":10.0,
"volatilita":10.0
},
"missing":[
"nedávno rozhodnuto u návrhu č. 5: ✅ vzato",
"ETH už je v otevřených obchodech"
],
"signal_type":"zpravy",
"min_quality":60
},
{
"coin":"ADA",
"direction":"short",
"quality":76,
"components":{
"shoda zpráv a trendu":16.0,
"síla sentimentu":25.1,
"RSI":10.0,
"zisk : riziko":5.0,
"riziko trhu":10.0,
"volatilita":10.0
},
"missing":[
"nedávno rozhodnuto u návrhu č. 9: ✅ vzato"
],
"signal_type":"zpravy",
"min_quality":60
},
{
"coin":"BTC",
"direction":"short",
"quality":69,
"components":{
"shoda zpráv a trendu":23.9,
"síla sentimentu":10.0,
"RSI":10.0,
"zisk : riziko":5.0,
"riziko trhu":10.0,
"volatilita":10.0
},
"missing":[
"nedávno rozhodnuto u návrhu č. 6: ✅ vzato",
"BTC už je v otevřených obchodech"
],
"signal_type":"zpravy",
"min_quality":60
},
{
"coin":"BNB",
"direction":"long",
"quality":55,
"components":{
"shoda zpráv a trendu":10.5,
"síla sentimentu":13.5,
"RSI":6.0,
"zisk : riziko":5.0,
"riziko trhu":10.0,
"volatilita":10.0
},
"missing":[
"skóre kvality 55 < 60",
"jen 2 zpráv za 24 h (plná váha od 5)"
],
"signal_type":"zpravy",
"min_quality":60
},
{
"coin":"SOL",
"direction":"long",
"quality":56,
"components":{
"shoda zpráv a trendu":0.0,
"síla sentimentu":23.0,
"RSI":6.0,
"zisk : riziko":5.0,
"riziko trhu":10.0,
"volatilita":10.0
},
"missing":[
"skóre kvality 56 < 60",
"jen 2 zpráv za 24 h (plná váha od 5)"
],
"signal_type":"zpravy",
"min_quality":60
},
{
"coin":"LINK",
"direction":"short",
"quality":52,
"components":{
"shoda zpráv a trendu":6.6,
"síla sentimentu":10.6,
"RSI":10.0,
"zisk : riziko":5.0,
"riziko trhu":10.0,
"volatilita":10.0
},
"missing":[
"zprávy nepodporují short (sentiment −0,18)",
"skóre kvality 52 < 60"
],
"signal_type":"zpravy",
"min_quality":60
},
{
"coin":"XRP",
"direction":"long",
"quality":50,
"components":{
"shoda zpráv a trendu":0.0,
"síla sentimentu":18.5,
"RSI":6.0,
"zisk : riziko":5.0,
"riziko trhu":10.0,
"volatilita":10.0
},
"missing":[
"cena je pod 50h průměrem",
"skóre kvality 50 < 60"
],
"signal_type":"zpravy",
"min_quality":60
},
{
"coin":"DOGE",
"direction":"long",
"quality":50,
"components":{
"shoda zpráv a trendu":7.7,
"síla sentimentu":7.0,
"RSI":10.0,
"zisk : riziko":5.0,
"riziko trhu":10.0,
"volatilita":10.0
},
"missing":[
"zprávy nepodporují long (sentiment +0,12)",
"skóre kvality 50 < 60"
],
"signal_type":"zpravy",
"min_quality":60
}
],
"invalid":[
{
"id":"7",
"coin":"XRP",
"direction":"short",
"quality":75,
"components":{
"shoda zpráv a trendu":25.5,
"síla sentimentu":14.8,
"RSI":10.0,
"zisk : riziko":5.0,
"riziko trhu":10.0,
"volatilita":10.0
},
"why":"shoda zpráv a trendu 26, síla sentimentu 15",
"reasons":[
"sentiment XRP −0,08 (7 zpráv za 24 h)",
"trend: cena 0,9285 $ pod 50h průměrem 0,9368 $ (−0,88 %)",
"RSI 14: 41",
"ATR 14 h: 0,0071 $ (0,76 %)",
"riziko trhu: 🟢 Nízké (23/100)"
],
"news":[
{
"title":"Crypto Today: ETF outflows accompany Ethereum and XRP consolidation as Bitcoin risks further losses - www.tmgm.com",
"link":"https://news.google.com/rss/articles/CBMi7gFBVV95cUxNRXRkdTdxcmZWNVBsay0xNnFTLWNGQl9GSTZHRnVIaWNMLTVPVmRHcU5oMGxLWFZqRmM4YVgxSWNEdmpfR1pZVGJrb2ZRUjNuYkVfN2l5MjBqS2NaQW52TVhVVGFreWdLOVR2Y2VWS3d4eEFub3NaTmZrQU9naDU4NzdWMmRMTV9yREtRVkZVa2ctQzV0bnRmbUFUdzVzRjRuMlVfaXIwQWg1a3dDc0IzUmt3VER1c01fSnBDeTQwUXhyZExjTmZ2TXkwSFdQVnFRYTFyUDFXdEVQei11SHlqX24wTnpuNklqSV9OeERR?oc=5",
"source":"Google News: ethereum",
"score":-0.891,
"count":1
},
{
"title":"Bitcoin nears eighth losing week amid Fed rate hike anticipation and major XRP token unlock. - Pluang",
"link":"https://news.google.com/rss/articles/CBMijAFBVV95cUxNSDdRQVBxMEZCRmlJSExGQWpwX291MUo4VU9PdVdNajd0Ml93bm90anpDRzNHRzRjYTZLR21GbC1SNUlyanVsTzh2VndNUGdNMzNGeXBHVVRoMFloZy1ib1Rha2x4VzFUTk5iVWdINHo3em84RWhneTBRRWRkZkQ2NmtXMkhKaXkzaGJ5UQ?oc=5",
"source":"Google News: Fed rate",
"score":-0.834,
"count":1
}
],
"invalidation":"Neplatí, pokud cena před vstupem stoupne nad 0,9392 $ nebo se hodinová svíčka uzavře nad 50h průměrem 0,9368 $.",
"entry":0.928549,
"sl":0.9391595686004406,
"tp1":0.912633147099339,
"tp2":0.9073278627991186,
"qty":1884.9131232391617,
"notional":1750.2341956706002,
"risk_usd":20.0,
"profit_tp1":15.0,
"profit_full":35.0,
"rr":2.0,
"size_factor":1.0,
"portfolio":null,
"signal_type":null,
"ts":1796053848,
"valid_until":1796061048,
"updated_ts":null,
"checked_ts":null,
"status":"neplatny",
"invalid_reason":"celkové riziko účtu je vyčerpané",
"reject_reason":null,
"closed_ts":1796055049,
"decided_ts":null,
"trade_id":1,
"atr":null,
"sma50":0.93677706,
"rsi":40.79985560892696,
"outcome":{
"book":"odmitnute",
"pnl":-5.0,
"r":null,
"closed":false,
"exit_reason":null,
"tp1_hit":false
}
},
{
"id":"8",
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
"why":"shoda zpráv a trendu 29, síla sentimentu 16",
"reasons":[
"sentiment ETH −0,11 (32 zpráv za 24 h)",
"trend: cena 1 634 $ pod 50h průměrem 1 651 $ (−1,03 %)",
"RSI 14: 39",
"ATR 14 h: 12,09 $ (0,74 %)",
"riziko trhu: 🟢 Nízké (23/100)"
],
"news":[
{
"title":"Blockaid Detects Ongoing Atoshi Router Proxy Exploit on Ethereum - Tekedia",
"link":"https://news.google.com/rss/articles/CBMikwFBVV95cUxQZVBFWTVyUVhKY0ZLdXRnY19PWVFiTGs5ekFKRWFYd0lSQUlkZ3NHeXdDdG5MUDNCSWt4aC1taTBmTnVJT01fYzFvbk50UnE0OEVIX09hRVE5WXZIUzVUUHdfY1RsdFFkZy1NdVpySzZNTkw3SlZpNUdGUnhXX3Z4S055UF9nb0lQNGZWQ1Zxbk1EVWs?oc=5",
"source":"Google News: ethereum",
"score":-0.954,
"count":1
},
{
"title":"Ethereum price faces short-term drop to $1,000 amid US midterm impact and rate hike fears. - Pluang",
"link":"https://news.google.com/rss/articles/CBMirAFBVV95cUxNM0ZHcmh2WERGdE5qLU9rNXQtYmhpM3FvZjlXcXR5enB0V0hEWFBqRFFxbzBGVDRZdlRCWkNaMFlLLTEyQmJJREEyRUlYYUdmbmxWNXc1TnhUZVA2eWppQW82c0tYZHJSMzVocUhFYW1oWHZHekxKNWlpZ1JGSy1PTzd0ajMzYzh0R09ndXVNT0FjVW9hZ2ZpSWVtRWwtVFg5WDE4ekxaSHlzemUy?oc=5",
"source":"Google News: ethereum",
"score":-0.947,
"count":1
}
],
"invalidation":"Neplatí, pokud cena před vstupem stoupne nad 1 652 $ nebo se hodinová svíčka uzavře nad 50h průměrem 1 651 $.",
"entry":1633.84,
"sl":1651.9797220486553,
"tp1":1606.630416927017,
"tp2":1597.5605559026892,
"qty":1.1025527263513155,
"notional":1801.3947464218334,
"risk_usd":20.0,
"profit_tp1":15.0,
"profit_full":35.0,
"rr":2.0,
"size_factor":1.0,
"portfolio":null,
"signal_type":null,
"ts":1796054482,
"valid_until":1796061682,
"updated_ts":null,
"checked_ts":null,
"status":"neplatny",
"invalid_reason":"ETH už je v otevřených obchodech",
"reject_reason":null,
"closed_ts":1796055049,
"decided_ts":null,
"trade_id":2,
"atr":null,
"sma50":1650.9101999999998,
"rsi":39.21237226386334,
"outcome":{
"book":"odmitnute",
"pnl":-7.71,
"r":null,
"closed":false,
"exit_reason":null,
"tp1_hit":false
}
}
],
"history":[
{
"id":"9",
"coin":"ADA",
"direction":"short",
"quality":76,
"ts":1796055869,
"status":"beru",
"entry":0.143627,
"invalid_reason":null,
"reject_reason":null,
"signal_type":"zpravy",
"outcome":{
"book":"moje",
"pnl":0.0,
"r":null,
"closed":false,
"exit_reason":null,
"tp1_hit":false
}
},
{
"id":"8",
"coin":"ETH",
"direction":"short",
"quality":80,
"ts":1796054482,
"status":"neplatny",
"entry":1633.84,
"invalid_reason":"ETH už je v otevřených obchodech",
"reject_reason":null,
"signal_type":null,
"outcome":{
"book":"odmitnute",
"pnl":-7.71,
"r":null,
"closed":false,
"exit_reason":null,
"tp1_hit":false
}
},
{
"id":"7",
"coin":"XRP",
"direction":"short",
"quality":75,
"ts":1796053848,
"status":"neplatny",
"entry":0.928549,
"invalid_reason":"celkové riziko účtu je vyčerpané",
"reject_reason":null,
"signal_type":null,
"outcome":{
"book":"odmitnute",
"pnl":-5.0,
"r":null,
"closed":false,
"exit_reason":null,
"tp1_hit":false
}
},
{
"id":"6",
"coin":"BTC",
"direction":"short",
"quality":75,
"ts":1796051489,
"status":"beru",
"entry":58820,
"invalid_reason":null,
"reject_reason":null,
"signal_type":null,
"outcome":{
"book":"moje",
"pnl":-10.65,
"r":null,
"closed":false,
"exit_reason":null,
"tp1_hit":false
}
},
{
"id":"5",
"coin":"ETH",
"direction":"short",
"quality":70,
"ts":1796047245,
"status":"beru",
"entry":1640.04,
"invalid_reason":null,
"reject_reason":null,
"signal_type":null,
"outcome":{
"book":"moje",
"pnl":-0.88,
"r":null,
"closed":false,
"exit_reason":null,
"tp1_hit":false
}
},
{
"id":"4",
"coin":"XRP",
"direction":"short",
"quality":63,
"ts":1796046233,
"status":"vyprsel",
"entry":0.935757,
"invalid_reason":null,
"reject_reason":null,
"signal_type":null,
"outcome":null
},
{
"id":"3",
"coin":"BNB",
"direction":"long",
"quality":77,
"ts":1796043657,
"status":"vyprsel",
"entry":552.26,
"invalid_reason":null,
"reject_reason":null,
"signal_type":null,
"outcome":null
},
{
"id":"1",
"coin":"SOL",
"direction":"short",
"quality":74,
"ts":1796041672,
"status":"vyprsel",
"entry":70.91,
"invalid_reason":null,
"reject_reason":null,
"signal_type":null,
"outcome":null
},
{
"id":"2",
"coin":"BTC",
"direction":"short",
"quality":68,
"ts":1796041672,
"status":"vyprsel",
"entry":59247,
"invalid_reason":null,
"reject_reason":null,
"signal_type":null,
"outcome":null
}
],
"blocks":[]
}
};
