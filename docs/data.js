window.KEDRIVO = {
"generated":1796065869,
"generated_text":"30. 11. 2026 20:11",
"url":"https://vpbusiness695-tech.github.io/kedrivo/",
"risk":{
"score":25,
"level":"green",
"emoji":"🟢",
"label":"Nízké",
"popis":"klidný trh, neutrální až pozitivní zprávy",
"components":[
{
"nazev":"Volatilita za poslední hodiny (14 h)",
"body":0.0,
"max":20,
"hodnota":"0,90× běžné úrovně (ATR BTC 0,72 %, ETH 0,77 %)",
"popis":"Průměrný hodinový pohyb BTC/ETH za 14 h dělený průměrem za 30 dní; 1× = normál, 2,5× a víc = bouře."
},
{
"nazev":"Volatilita za poslední dny (ATR 14 dní)",
"body":8.4,
"max":15,
"hodnota":"4,24 % ceny",
"popis":"Průměrný denní rozsah BTC/ETH v % ceny; 2 % = klid, 6 % a víc = bouře."
},
{
"nazev":"Sentiment zpráv",
"body":1.3,
"max":20,
"hodnota":"−0,05 z 321 událostí (kladné 24 %, záporné 32 %)",
"popis":"Negativní nálada zvyšuje riziko; smíšené zprávy (aspoň 35 % silně kladných i záporných) přidají 5 bodů."
},
{
"nazev":"Náhlý pohyb ceny (1 h)",
"body":4.2,
"max":15,
"hodnota":"0,84 % (LTC)",
"popis":"Největší hodinová změna ze všech sledovaných mincí; nad 3 % u BTC/ETH = vysoké riziko."
},
{
"nazev":"Makro událost (Fed, CPI, NFP…)",
"body":0.0,
"max":10,
"hodnota":"Pracovní trh USA (NFP, nezaměstnanost, mzdy) za 90 h",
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
"hodnota":"likvidace 1 h 4,9 mil. $, 24 h 25,6 mil. $; funding max −0,010 %",
"popis":"Likvidace za hodinu nad 50,0 mil. $ = maximum; extrémní funding (|x| ≥ 0,05 %) přidá 3 body."
}
],
"hard_red":[],
"min_yellow":[],
"macro_window":null,
"macro":[
{
"nazev":"Pracovní trh USA (NFP, nezaměstnanost, mzdy)",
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
"min":5418.9,
"hodin":90.3,
"reakce":"Silný trh práce = méně důvodů snižovat sazby (spíš negativní pro krypto), slabý = naopak. Reakce bývá prudká v prvních minutách."
},
{
"nazev":"Fed – rozhodnutí o sazbách (FOMC)",
"ts":1796842800,
"druh":"fed",
"detail":[],
"zdroj":"ručně",
"min":12948.9,
"hodin":215.8,
"reakce":"Trh reaguje hlavně na odchylku od očekávání a na tón: jestřábí (déle vysoké sazby) = negativní, holubičí = pozitivní. Volatilita trvá i během tiskové konference."
},
{
"nazev":"Inflace USA (CPI)",
"ts":1796909400,
"druh":"cpi",
"detail":[],
"zdroj":"ručně",
"min":14058.9,
"hodin":234.3,
"reakce":"Vyšší než očekávaná inflace obvykle znamená déle vysoké sazby → tlak na krypto i akcie; nižší bývá pro krypto pozitivní. Pohyb 1–3 % během minut není výjimkou."
}
]
},
"limits":{
"papir":{
"capital":1971.79,
"realized":-28.21,
"pnl_day":-28.21,
"pnl_week":-28.21,
"day_limit":120.0,
"week_limit":240.0,
"day_used_pct":23.508333333333333,
"week_used_pct":11.754166666666666,
"streak":2,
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
"capital":1970.0,
"realized":-30.0,
"pnl_day":-30.0,
"pnl_week":-30.0,
"day_limit":120.0,
"week_limit":240.0,
"day_used_pct":25.0,
"week_used_pct":12.5,
"streak":2,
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
},
"papir_graf":{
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
"label":"papír graf"
}
},
"stats":{
"papir":{
"equity":2026.1299999999999,
"realized":-28.21,
"unrealized":54.34,
"pnl_hour":-2.560000000000173,
"pnl_day":26.12999999999988,
"pnl_total":26.12999999999988,
"trades":2,
"wins":0,
"losses":2,
"winrate":0.0,
"max_dd":1.757646454061971,
"cur_dd":0.12618980721550227,
"avg_r":-1.0,
"avg_win":null,
"avg_loss":-14.105,
"open":3
},
"moje":{
"equity":1986.85,
"realized":-30.0,
"unrealized":16.85,
"pnl_hour":-1.25,
"pnl_day":-13.150000000000091,
"pnl_total":-13.150000000000091,
"trades":2,
"wins":0,
"losses":2,
"winrate":0.0,
"max_dd":1.8595000000000028,
"cur_dd":0.6575000000000045,
"avg_r":-1.0,
"avg_win":null,
"avg_loss":-15.0,
"open":2
},
"odmitnute":{
"equity":1927.02,
"realized":-79.1,
"unrealized":6.12,
"pnl_hour":-3.400000000000091,
"pnl_day":-72.98000000000002,
"pnl_total":-72.98000000000002,
"trades":4,
"wins":0,
"losses":4,
"winrate":0.0,
"max_dd":3.649000000000001,
"cur_dd":3.649000000000001,
"avg_r":-1.0,
"avg_win":null,
"avg_loss":-19.775,
"open":1
},
"papir_graf":{
"equity":2005.31,
"realized":0,
"unrealized":5.3100000000000005,
"pnl_hour":3.9400000000000546,
"pnl_day":10.279999999999973,
"pnl_total":5.309999999999945,
"trades":0,
"wins":0,
"losses":0,
"winrate":null,
"max_dd":0.24850000000000136,
"cur_dd":0.0,
"avg_r":null,
"avg_win":null,
"avg_loss":null,
"open":2
},
"stin_posuvny":{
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
"price":58244,
"change1h":-0.5710286197154191,
"change24h":-3.911701769028401,
"sma50":59465.44,
"rsi":33.32588659168576,
"atr_h":420.12739821359276,
"atr_h_pct":0.7213230516681423,
"atr_d_pct":3.899373635800843,
"stale":false,
"sentiment":0.028,
"news_n":115,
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
"status":"NÁVRH SHORT (skóre 70)",
"quality":70,
"suggestion":{
"direction":"short",
"quality":70,
"entry":58244,
"sl":58874.19109732039,
"tp1":57298.71335401942,
"tp2":56983.61780535922
},
"sizing":{
"sl_dist":630.1910973203892,
"sl_pct":1.0819845775022134,
"risk_usd":39.4,
"qty":0.05539219360796589,
"notional":3226.2629245023654,
"quality_factor":1.0
}
},
{
"sym":"ETH",
"name":"Ethereum",
"paper":true,
"price":1628.45,
"change1h":-0.6006262627495706,
"change24h":-2.557439572284686,
"sma50":1649.8856,
"rsi":39.339278251688405,
"atr_h":12.537197765890856,
"atr_h_pct":0.7698853367245452,
"atr_d_pct":4.5718409342537525,
"stale":false,
"sentiment":-0.122,
"news_n":44,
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
"status":"short by prošel (skóre 82), ale: ETH už je v otevřených obchodech",
"quality":82,
"suggestion":null,
"sizing":{
"sl_dist":18.805796648836285,
"sl_pct":1.1548280050868178,
"risk_usd":39.4,
"qty":1.8697387564226617,
"notional":3044.7760778964835,
"quality_factor":1.0
}
},
{
"sym":"SOL",
"name":"Solana",
"paper":true,
"price":70.36,
"change1h":-0.5083463542587263,
"change24h":-3.069534644844023,
"sma50":71.08972399999999,
"rsi":39.52344254108282,
"atr_h":0.5353079092741609,
"atr_h_pct":0.7608128329649815,
"atr_d_pct":4.711097200201862,
"stale":false,
"sentiment":0.306,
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
"status":"bez návrhu – nejlepší long skóre 46: cena je pod 50h průměrem, skóre kvality 46 < 60",
"quality":46,
"suggestion":null,
"sizing":{
"sl_dist":0.8029618639112415,
"sl_pct":1.1412192494474722,
"risk_usd":39.4,
"qty":43.73385972044308,
"notional":3077.114369930375,
"quality_factor":1.0
}
},
{
"sym":"XRP",
"name":"XRP",
"paper":true,
"price":0.923892,
"change1h":-0.19304748190247523,
"change24h":-2.693696969522135,
"sma50":0.9354548800000001,
"rsi":36.7044352130103,
"atr_h":0.006553835474029936,
"atr_h_pct":0.7093724671314326,
"atr_d_pct":4.598473569400078,
"stale":false,
"sentiment":0.137,
"news_n":36,
"top":{
"title":"XRP News Today: $2.87B RLUSD Supply Surges as XRP Price Rebounds - CoinGabbar",
"link":"https://news.google.com/rss/articles/CBMigwFBVV95cUxPTE1OdUJtT3RCQmlzLWhXY1VrV2d0TVdFNEgyOTk5dmRYbVk4NS1JaVVFTW52SGpKaGVPVDZyVFFocE5EODZvZEdaczdOdDBnenhTdl9WQjd2bnZxQWFXMXZEUFBCcW9GU2dONjZ3NEZNNVRWTko0RWVuM08zaEt5RXVLRQ?oc=5",
"source":"Google News: dogecoin",
"published":1796026500,
"score":0.96,
"coins":[
"XRP"
],
"count":1,
"sources":[
"Google News: dogecoin"
],
"macro":false,
"big":false
},
"status":"bez návrhu – nejlepší long skóre 36: zprávy nepodporují long (sentiment +0,14), cena je pod 50h průměrem, skóre kvality 36 < 60",
"quality":36,
"suggestion":null,
"sizing":{
"sl_dist":0.009830753211044905,
"sl_pct":1.0640587006971491,
"risk_usd":39.4,
"qty":3544.0194476198863,
"notional":3274.291215500432,
"quality_factor":1.0
}
},
{
"sym":"BNB",
"name":"BNB",
"paper":true,
"price":546.92,
"change1h":-0.6167388072991109,
"change24h":-2.2312361592178123,
"sma50":551.9550800000001,
"rsi":37.569623004726665,
"atr_h":3.1952654272428043,
"atr_h_pct":0.5842290329925409,
"atr_d_pct":3.5682063116106515,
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
"status":"bez návrhu – nejlepší long skóre 42: cena je pod 50h průměrem, skóre kvality 42 < 60, jen 2 zpráv za 24 h (plná váha od 5)",
"quality":42,
"suggestion":null,
"sizing":{
"sl_dist":4.792898140864207,
"sl_pct":0.8763435494888113,
"risk_usd":39.4,
"qty":7.092414195642877,
"notional":3878.983171881002,
"quality_factor":1.0
}
},
{
"sym":"DOGE",
"name":"Dogecoin",
"paper":true,
"price":0.057727,
"change1h":-0.526600565888824,
"change24h":-0.9037853533788862,
"sma50":0.05725761,
"rsi":50.46250411111695,
"atr_h":0.00048339570406144436,
"atr_h_pct":0.8373823411253735,
"atr_d_pct":4.6769600710118535,
"stale":false,
"sentiment":-0.095,
"news_n":11,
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
"status":"long jen z grafu (skóre 79) → obchoduje „Papír – jen graf“",
"quality":79,
"suggestion":null,
"sizing":{
"sl_dist":0.0007250935560921666,
"sl_pct":1.2560735116880601,
"risk_usd":39.4,
"qty":48919.56116882217,
"notional":2823.979507592597,
"quality_factor":1.0
}
},
{
"sym":"ADA",
"name":"Cardano",
"paper":true,
"price":0.143339,
"change1h":-0.48805209591648024,
"change24h":-2.1073478739404603,
"sma50":0.14398802,
"rsi":46.92721906952081,
"atr_h":0.0012096015439840133,
"atr_h_pct":0.8438746914545332,
"atr_d_pct":5.202578902275862,
"stale":false,
"sentiment":-0.116,
"news_n":13,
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
"status":"bez návrhu – nejlepší short skóre 47: zprávy nepodporují short (sentiment −0,12), skóre kvality 47 < 60",
"quality":47,
"suggestion":null,
"sizing":{
"sl_dist":0.0018144023159760198,
"sl_pct":1.2658120371817996,
"risk_usd":39.4,
"qty":19564.935091017633,
"notional":2804.4182310113765,
"quality_factor":1.0
}
},
{
"sym":"AVAX",
"name":"Avalanche",
"paper":true,
"price":6.4,
"change1h":-0.32767277574971,
"change24h":-1.836279554493989,
"sma50":6.412211200000001,
"rsi":49.352664918519785,
"atr_h":0.051489470620311326,
"atr_h_pct":0.8045229784423643,
"atr_d_pct":5.541881167779628,
"stale":false,
"sentiment":-0.026,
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
"status":"bez návrhu – nejlepší short skóre 65: skóre kvality 65 < 70 (návrh jen z grafu)",
"quality":65,
"suggestion":null,
"sizing":{
"sl_dist":0.07723420593046698,
"sl_pct":1.2067844676635466,
"risk_usd":19.7,
"qty":228.69709227005373,
"notional":1463.6613905283439,
"quality_factor":0.5
}
},
{
"sym":"LINK",
"name":"Chainlink",
"paper":true,
"price":9.02,
"change1h":-0.7631992096261975,
"change24h":-2.985395070211058,
"sma50":9.123743600000001,
"rsi":43.47950963032451,
"atr_h":0.07265546320211039,
"atr_h_pct":0.8054929401564345,
"atr_d_pct":4.870986184796158,
"stale":false,
"sentiment":-0.04,
"news_n":9,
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
"status":"short jen z grafu (skóre 89) → obchoduje „Papír – jen graf“",
"quality":89,
"suggestion":null,
"sizing":{
"sl_dist":0.10898319480316558,
"sl_pct":1.2082394102346519,
"risk_usd":39.4,
"qty":324.18669757517887,
"notional":2924.1640121281134,
"quality_factor":1.0
}
},
{
"sym":"LTC",
"name":"Litecoin",
"paper":true,
"price":42.68,
"change1h":-0.8355096236953852,
"change24h":-3.645459104995102,
"sma50":43.493022,
"rsi":38.09859681441102,
"atr_h":0.3627224923545299,
"atr_h_pct":0.8498652585626286,
"atr_d_pct":4.662834415877488,
"stale":false,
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
"status":"NÁVRH SHORT (skóre 82)",
"quality":82,
"suggestion":{
"direction":"short",
"quality":82,
"entry":42.68,
"sl":43.224083738531796,
"tp1":41.863874392202305,
"tp2":41.59183252293641
},
"sizing":{
"sl_dist":0.5440837385317949,
"sl_pct":1.274797887843943,
"risk_usd":39.4,
"qty":65.29071403906983,
"notional":2786.6076751875003,
"quality_factor":1.0
}
}
],
"blocks":[],
"candidates":[
{
"coin":"LINK",
"direction":"short",
"quality":89,
"components":{
"shoda zpráv a trendu":28.6,
"síla sentimentu":0.0,
"RSI":20.0,
"zisk : riziko":10.0,
"riziko trhu":15.0,
"volatilita":15.0
},
"failed":[],
"valid":true
},
{
"coin":"ETH",
"direction":"short",
"quality":82,
"components":{
"shoda zpráv a trendu":30.0,
"síla sentimentu":17.1,
"RSI":10.0,
"zisk : riziko":5.0,
"riziko trhu":10.0,
"volatilita":10.0
},
"failed":[],
"valid":true
},
{
"coin":"LTC",
"direction":"short",
"quality":82,
"components":{
"shoda zpráv a trendu":30.0,
"síla sentimentu":16.6,
"RSI":10.0,
"zisk : riziko":5.0,
"riziko trhu":10.0,
"volatilita":10.0
},
"failed":[],
"valid":true
},
{
"coin":"DOGE",
"direction":"long",
"quality":79,
"components":{
"shoda zpráv a trendu":19.4,
"síla sentimentu":0.0,
"RSI":20.0,
"zisk : riziko":10.0,
"riziko trhu":15.0,
"volatilita":15.0
},
"failed":[],
"valid":true
},
{
"coin":"BTC",
"direction":"short",
"quality":70,
"components":{
"shoda zpráv a trendu":30.0,
"síla sentimentu":10.0,
"RSI":4.9,
"zisk : riziko":5.0,
"riziko trhu":10.0,
"volatilita":10.0
},
"failed":[],
"valid":true
},
{
"coin":"AVAX",
"direction":"short",
"quality":65,
"components":{
"shoda zpráv a trendu":4.7,
"síla sentimentu":0.0,
"RSI":20.0,
"zisk : riziko":10.0,
"riziko trhu":15.0,
"volatilita":15.0
},
"failed":[
"skóre kvality 65 < 70 (návrh jen z grafu)"
],
"valid":false
},
{
"coin":"AVAX",
"direction":"long",
"quality":52,
"components":{
"shoda zpráv a trendu":0.0,
"síla sentimentu":0.0,
"RSI":12.0,
"zisk : riziko":10.0,
"riziko trhu":15.0,
"volatilita":15.0
},
"failed":[
"cena je pod 50h průměrem",
"skóre kvality 52 < 70 (návrh jen z grafu)"
],
"valid":false
},
{
"coin":"LINK",
"direction":"long",
"quality":52,
"components":{
"shoda zpráv a trendu":0.0,
"síla sentimentu":0.0,
"RSI":12.0,
"zisk : riziko":10.0,
"riziko trhu":15.0,
"volatilita":15.0
},
"failed":[
"cena je pod 50h průměrem",
"skóre kvality 52 < 70 (návrh jen z grafu)"
],
"valid":false
},
{
"coin":"ADA",
"direction":"short",
"quality":47,
"components":{
"shoda zpráv a trendu":4.8,
"síla sentimentu":6.8,
"RSI":10.0,
"zisk : riziko":5.0,
"riziko trhu":10.0,
"volatilita":10.0
},
"failed":[
"zprávy nepodporují short (sentiment −0,12)",
"skóre kvality 47 < 60"
],
"valid":false
},
{
"coin":"SOL",
"direction":"long",
"quality":46,
"components":{
"shoda zpráv a trendu":0.0,
"síla sentimentu":17.9,
"RSI":3.0,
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
"coin":"DOGE",
"direction":"short",
"quality":46,
"components":{
"shoda zpráv a trendu":0.0,
"síla sentimentu":15.5,
"RSI":6.0,
"zisk : riziko":5.0,
"riziko trhu":10.0,
"volatilita":10.0
},
"failed":[
"cena je nad 50h průměrem",
"skóre kvality 46 < 60"
],
"valid":false
},
{
"coin":"BNB",
"direction":"long",
"quality":42,
"components":{
"shoda zpráv a trendu":0.0,
"síla sentimentu":13.5,
"RSI":3.0,
"zisk : riziko":5.0,
"riziko trhu":10.0,
"volatilita":10.0
},
"failed":[
"cena je pod 50h průměrem",
"skóre kvality 42 < 60",
"jen 2 zpráv za 24 h (plná váha od 5)"
],
"valid":false
},
{
"coin":"BTC",
"direction":"long",
"quality":40,
"components":{
"shoda zpráv a trendu":0.0,
"síla sentimentu":11.6,
"RSI":3.0,
"zisk : riziko":5.0,
"riziko trhu":10.0,
"volatilita":10.0
},
"failed":[
"cena je pod 50h průměrem",
"skóre kvality 40 < 60"
],
"valid":false
},
{
"coin":"XRP",
"direction":"long",
"quality":36,
"components":{
"shoda zpráv a trendu":0.0,
"síla sentimentu":8.0,
"RSI":3.0,
"zisk : riziko":5.0,
"riziko trhu":10.0,
"volatilita":10.0
},
"failed":[
"zprávy nepodporují long (sentiment +0,14)",
"cena je pod 50h průměrem",
"skóre kvality 36 < 60"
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
"coin":"XRP",
"direction":"short",
"quality":34,
"components":{
"shoda zpráv a trendu":0.0,
"síla sentimentu":0.0,
"RSI":8.6,
"zisk : riziko":5.0,
"riziko trhu":10.0,
"volatilita":10.0
},
"failed":[
"zprávy nepodporují short (sentiment +0,14)",
"skóre kvality 34 < 60"
],
"valid":false
},
{
"coin":"BNB",
"direction":"short",
"quality":34,
"components":{
"shoda zpráv a trendu":0.0,
"síla sentimentu":0.0,
"RSI":9.5,
"zisk : riziko":5.0,
"riziko trhu":10.0,
"volatilita":10.0
},
"failed":[
"zprávy nepodporují short (sentiment +0,58)",
"skóre kvality 34 < 60",
"jen 2 zpráv za 24 h (plná váha od 5)"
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
"zprávy nepodporují long (sentiment −0,12)",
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
"zprávy nepodporují long (sentiment −0,12)",
"cena je pod 50h průměrem",
"skóre kvality 28 < 60"
],
"valid":false
},
{
"coin":"LTC",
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
"skóre kvality 28 < 60",
"jen 3 zpráv za 24 h (plná váha od 5)"
],
"valid":false
}
],
"suggestions_active":[
{
"id":"11",
"coin":"LTC",
"direction":"short",
"quality":82,
"entry":42.68,
"sl":43.224083738531796,
"tp1":41.863874392202305,
"tp2":41.59183252293641,
"valid_until":1796073069,
"status":"novy"
},
{
"id":"14",
"coin":"BTC",
"direction":"short",
"quality":70,
"entry":58298,
"sl":58961.09041249888,
"tp1":57303.36438125168,
"tp2":56971.81917500224,
"valid_until":1796073069,
"status":"novy"
}
],
"sentiment":{
"overall":-0.052,
"n":321,
"pos_share":0.24,
"neg_share":0.315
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
"fetched":1796065869
},
"liq":{
"h1_usd":4944738.99483,
"h24_usd":25603434.74483,
"h24_long":22079805.74483,
"h24_short":3523627,
"partial":false,
"last2h":6031250.74483,
"now":1796065869,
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
770961
],
[
1796058000,
865433
],
[
1796061600,
5846700
],
[
1796065200,
184551
]
],
"funding":{
"BTC":1.95307579154e-05,
"ETH":3.83723678731e-05,
"SOL":8.23513402634e-05,
"XRP":0.0001,
"BNB":7.35696051391e-05,
"DOGE":9.17554132819e-05,
"ADA":8.49121310721e-05,
"AVAX":-0.0001028509811289,
"LINK":-1.3393935608e-05,
"LTC":6.75700820883e-05
}
},
"funding":{
"BTC":1.95307579154e-05,
"ETH":3.83723678731e-05,
"SOL":8.23513402634e-05,
"XRP":0.0001,
"BNB":7.35696051391e-05,
"DOGE":9.17554132819e-05,
"ADA":8.49121310721e-05,
"AVAX":-0.0001028509811289,
"LINK":-1.3393935608e-05,
"LTC":6.75700820883e-05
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
"sl":59247,
"sl_initial":59834.001250048335,
"tp1":58366.49812492749,
"tp2":58072.99749990333,
"qty":0.03407147769847697,
"risk_usd":20.0,
"notional":2018.63,
"entry_ts":1796041672,
"unrealized":31.18,
"tp1_hit":true,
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
"unrealized":12.34,
"tp1_hit":false,
"reason":"„Blockaid Detects Ongoing Atoshi Router Proxy Exploit on Ethereum - Tekedia“; sentiment ETH −0,04 (23 zpráv za 24 h); trend: cena 1 640 $ pod 50h průměrem 1 652 $; RSI 14: 42",
"quality":70,
"kind":"papir",
"suggestion_id":null
},
{
"id":4,
"coin":"LTC",
"direction":"short",
"entry":43.34,
"sl":43.34,
"sl_initial":43.82466691125434,
"tp1":42.6129996331185,
"tp2":42.37066617749133,
"qty":18.234057111387923,
"risk_usd":9.95,
"notional":790.26,
"entry_ts":1796059250,
"unrealized":10.82,
"tp1_hit":true,
"reason":"„Bitcoin spot ETFs see $5.7 billion outflows in November; Zcash, Litecoin, XRP at risk - 디지“; sentiment LTC −0,47 (3 zpráv za 24 h); trend: cena 43,34 $ pod 50h průměrem 43,56 $; RSI 14: 49",
"quality":71,
"kind":"papir",
"signal_type":"zpravy",
"suggestion_id":null
}
],
"closed":[
{
"id":5,
"coin":"SOL",
"direction":"long",
"entry":71.24,
"sl":70.36757182076653,
"sl_initial":70.36757182076653,
"tp1":72.5486422688502,
"tp2":72.98485635846693,
"qty":18.735314633139154,
"risk_usd":18.2,
"notional":1334.7,
"entry_ts":1796059250,
"exit":70.36757182076653,
"exit_ts":1796065869,
"exit_reason":"stop-loss",
"pnl":-18.21,
"r":-1.0,
"unrealized":0.0,
"tp1_hit":false,
"reason":"„Tokenized equity holders on Solana jump 26.9% to a record 2.2 million - Crypto Briefing“; sentiment SOL +0,31 (20 zpráv za 24 h); trend: cena 71,24 $ nad 50h průměrem 71,07 $; RSI 14: 52",
"quality":67,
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
"exit":0.14547130923557616,
"exit_ts":1796059080,
"exit_reason":"stop-loss",
"pnl":-10.0,
"r":-1.0,
"unrealized":0.0,
"tp1_hit":false,
"reason":"„Cardano founder denies hack after posting crypt... - Pluang“; sentiment ADA −0,43 (11 zpráv za 24 h); trend: cena 0,1436 $ pod 50h průměrem 0,1442 $; RSI 14: 48",
"quality":76,
"kind":"papir",
"signal_type":"zpravy",
"suggestion_id":null
}
]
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
"unrealized":12.34,
"tp1_hit":false,
"reason":"„Blockaid Detects Ongoing Atoshi Router Proxy Exploit on Ethereum - Tekedia“; sentiment ETH −0,04 (23 zpráv za 24 h); trend: cena 1 640 $ pod 50h průměrem 1 652 $; RSI 14: 42",
"quality":70,
"kind":"moje",
"suggestion_id":"5"
},
{
"id":4,
"coin":"XRP",
"direction":"short",
"entry":0.929905,
"sl":0.940122706557552,
"sl_initial":0.940122706557552,
"tp1":0.914578440163672,
"tp2":0.9094695868848959,
"qty":978.693207098306,
"risk_usd":10.0,
"notional":910.09,
"entry_ts":1796056854,
"unrealized":4.51,
"tp1_hit":false,
"reason":"„Ripple (XRP) Price Analysis: Will $0.92 Support Hold or Trigger Another Drop Crash? - Cryp“; sentiment XRP +0,09 (26 zpráv za 24 h); trend: cena 0,9299 $ pod 50h průměrem 0,9368 $; RSI 14: 42",
"quality":68,
"kind":"moje",
"signal_type":"zpravy",
"suggestion_id":"10"
}
],
"closed":[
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
"exit":59440.55468326942,
"exit_ts":1796059080,
"exit_reason":"stop-loss",
"pnl":-20.0,
"r":-1.0,
"unrealized":0.0,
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
"exit":0.14547130923557616,
"exit_ts":1796059080,
"exit_reason":"stop-loss",
"pnl":-10.0,
"r":-1.0,
"unrealized":0.0,
"tp1_hit":false,
"reason":"„Cardano founder denies hack after posting crypt... - Pluang“; sentiment ADA −0,43 (11 zpráv za 24 h); trend: cena 0,1436 $ pod 50h průměrem 0,1442 $; RSI 14: 48",
"quality":76,
"kind":"moje",
"signal_type":"zpravy",
"suggestion_id":"9"
}
]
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
"unrealized":6.12,
"tp1_hit":false,
"reason":"„Crypto Today: ETF outflows accompany Ethereum and XRP consolidation as Bitcoin risks furth“; sentiment XRP −0,08 (7 zpráv za 24 h); trend: cena 0,9285 $ pod 50h průměrem 0,9368 $; RSI 14: 41",
"quality":75,
"kind":"odmitnute",
"signal_type":"zpravy",
"source":"neplatny",
"reject_reason":"celkové riziko účtu je vyčerpané",
"suggestion_id":"7"
}
],
"closed":[
{
"id":4,
"coin":"SOL",
"direction":"long",
"entry":71.24,
"sl":70.36757182076653,
"sl_initial":70.36757182076653,
"tp1":72.5486422688502,
"tp2":72.98485635846693,
"qty":20.27680453573809,
"risk_usd":19.7,
"notional":1444.52,
"entry_ts":1796059250,
"exit":70.36757182076653,
"exit_ts":1796065869,
"exit_reason":"stop-loss",
"pnl":-19.7,
"r":-1.0,
"unrealized":0.0,
"tp1_hit":false,
"reason":"„Tokenized equity holders on Solana jump 26.9% to a record 2.2 million - Crypto Briefing“; sentiment SOL +0,31 (20 zpráv za 24 h); trend: cena 71,24 $ nad 50h průměrem 71,07 $; RSI 14: 52",
"quality":67,
"kind":"odmitnute",
"signal_type":"zpravy",
"source":"neplatny",
"reject_reason":"cena je pod 50h průměrem, skóre kvality 49 < 60",
"suggestion_id":"12"
},
{
"id":6,
"coin":"BNB",
"direction":"long",
"entry":552.33,
"sl":547.6140730696414,
"sl_initial":547.6140730696414,
"tp1":559.4038903955378,
"tp2":561.7618538607171,
"qty":3.5910322603403837,
"risk_usd":19.7,
"notional":1983.43,
"entry_ts":1796061708,
"exit":547.6140730696414,
"exit_ts":1796065260,
"exit_reason":"stop-loss",
"pnl":-19.7,
"r":-1.0,
"unrealized":0.0,
"tp1_hit":false,
"reason":"„USDC and USD1 lead crypto inflows; BNB sees not... - Pluang“; sentiment BNB +0,58 (2 zpráv za 24 h); trend: cena 552,33 $ nad 50h průměrem 552,07 $; RSI 14: 51",
"quality":60,
"kind":"odmitnute",
"signal_type":"zpravy",
"source":"neplatny",
"reject_reason":"cena je pod 50h průměrem, skóre kvality 44 < 60, jen 2 zpráv za 24 h (plná váha od 5)",
"suggestion_id":"15"
},
{
"id":5,
"coin":"BNB",
"direction":"long",
"entry":553.62,
"sl":548.6233154544473,
"sl_initial":548.6233154544473,
"tp1":561.115026818329,
"tp2":563.6133690911054,
"qty":3.4152443774375776,
"risk_usd":19.7,
"notional":1890.75,
"entry_ts":1796059250,
"exit":548.6233154544473,
"exit_ts":1796063580,
"exit_reason":"stop-loss",
"pnl":-19.7,
"r":-1.0,
"unrealized":0.0,
"tp1_hit":false,
"reason":"„USDC and USD1 lead crypto inflows; BNB sees not... - Pluang“; sentiment BNB +0,58 (2 zpráv za 24 h); trend: cena 552,57 $ nad 50h průměrem 552,08 $; RSI 14: 51",
"quality":60,
"kind":"odmitnute",
"signal_type":"zpravy",
"source":"neplatny",
"reject_reason":"cena je pod 50h průměrem, skóre kvality 44 < 60, jen 2 zpráv za 24 h (plná váha od 5)",
"suggestion_id":"13"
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
"exit":1651.9797220486553,
"exit_ts":1796059080,
"exit_reason":"stop-loss",
"pnl":-20.0,
"r":-1.0,
"unrealized":0.0,
"tp1_hit":false,
"reason":"„Blockaid Detects Ongoing Atoshi Router Proxy Exploit on Ethereum - Tekedia“; sentiment ETH −0,11 (32 zpráv za 24 h); trend: cena 1 634 $ pod 50h průměrem 1 651 $; RSI 14: 39",
"quality":80,
"kind":"odmitnute",
"signal_type":"zpravy",
"source":"neplatny",
"reject_reason":"ETH už je v otevřených obchodech",
"suggestion_id":"8"
}
]
},
"papir_graf":{
"open":[
{
"id":1,
"coin":"DOGE",
"direction":"long",
"entry":0.057986,
"sl":0.05726801955290307,
"sl_initial":0.05726801955290307,
"tp1":0.05906297067064541,
"tp2":0.059421960894193875,
"qty":50083.99958292016,
"risk_usd":40.0,
"notional":2904.17,
"entry_ts":1796062862,
"unrealized":-13.85,
"tp1_hit":false,
"reason":"„Dogecoin Price Prediction: Will December Bring Back the Memecoin Rally - CoinGabbar“; sentiment DOGE +0,04 (10 zpráv za 24 h); trend: cena 0,0580 $ nad 50h průměrem 0,0572 $; RSI 14: 55",
"quality":93,
"kind":"papir_graf",
"signal_type":"graf",
"suggestion_id":null
},
{
"id":2,
"coin":"LINK",
"direction":"short",
"entry":9.09,
"sl":9.199622881593783,
"sl_initial":9.199622881593783,
"tp1":8.925565677609326,
"tp2":8.870754236812434,
"qty":326.72900313340284,
"risk_usd":40.0,
"notional":2969.97,
"entry_ts":1796062862,
"unrealized":19.16,
"tp1_hit":false,
"reason":"„Chainlink to drop CCIP support for 11 blockchains as LINK price falls below $9 - Crypto Ne“; sentiment LINK −0,04 (9 zpráv za 24 h); trend: cena 9,090 $ pod 50h průměrem 9,125 $; RSI 14: 49",
"quality":70,
"kind":"papir_graf",
"signal_type":"graf",
"suggestion_id":null
}
],
"closed":[]
},
"stin_posuvny":{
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
2006.01
],
[
1796055869,
1987.6
],
[
1796059808,
2014.03
],
[
1796063498,
2026.13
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
],
[
1796058087,
25,
"green"
],
[
1796061708,
26,
"green"
],
[
1796065281,
26,
"green"
]
],
"news":[
{
"title":"AI shopping agents reached half of Black Friday merchants but handled under 1% of orders",
"link":"https://www.coindesk.com/business/2026/11/30/ai-shopping-agents-reached-half-of-black-friday-merchants-but-handled-under-1-of-orders",
"source":"CoinDesk",
"published":1796065771,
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
"title":"HBAR Touches Staking Record. Activity Climbs High - DailyCoin",
"link":"https://news.google.com/rss/articles/CBMigAFBVV95cUxQN01aNU1qbVhINHN3dU5PQW1zN01JNDJwTWhqM0VJYnVndmNFSXE1eUxndUJ5RjVLcmRkY3U4bThGb1duSEJDZHh5a0ZOUkhEYTRuUWVHa1dlNk92dTI3TjVqSHEyQnlRV25jYkg2bHJVMS0yVUIyT0FEOGZaeTZEQw?oc=5",
"source":"Google News: litecoin",
"published":1796065740,
"score":0.834,
"coins":[],
"count":1,
"sources":[
"Google News: litecoin"
],
"macro":false,
"big":false
},
{
"title":"Crypto Market Today, November 30, 2026: Bitcoin Ends Its Worst Month Since 2022 Below $60,000 - Eurasia Business News",
"link":"https://news.google.com/rss/articles/CBMizAFBVV95cUxOa1VsYXE5ckdDS3hUSkh2cDhDWGtxYmFVNy1CUlhNdzVFYUQ1cmoyNWE0c0ZFYXh1LXlMVmZYbGJFMmZ2U0FocTU3SW5XbG5aczVrcVo3Q1pCRDZoZGc4LWl4MzBMajcxcHdQQ0QyRUNSUmxvRWpLSjZSVG5HRFBFcG8wUmtWenQ4aWJIZTRlUld6STlGb2I5OWNOamhUOFNyTzFzTTlnRktfVXRkWUd2YnVYRm16dnVJYTczUVhvdG0ydDNtTXFpX1BERlE?oc=5",
"source":"Google News: bitcoin",
"published":1796065646,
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
"title":"Exchange your bStocks for xStocks and get a 0.25% monthly promotional bonus, paid in xStocks",
"link":"https://blog.kraken.com/product/promotions/bstocks-for-xstocks-exchange-bonus",
"source":"Kraken blog",
"published":1796065292,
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
"title":"Bitcoin, Ethereum to Face 6 More Weeks of Weakness, Analyst Warns - Benzinga",
"link":"https://news.google.com/rss/articles/CBMiwwFBVV95cUxOZkk4aGE0a2VBOEljbzJvM0laU2I1NjZQTk0yc2NoTEF0S0FRWXBmU3lleUpOWEJiLXA4RVBGMFJSajRnZUZIbkwzLUxvRXl3Z3V1dXprSUgyM29Oa1kxQ1U1eFpNNEFEUmt3ZGJEa2p2Z1JFcEwzTkI4QUs5cWZkdUxsaDZPc2wzMVoxT3k5eW9YdG4tdGZHaVdzNGktS3dhcFFYb0ZpQVk3YWU2TWdFQWpuS0VJZmxsc1RRMjlBRzNtaEk?oc=5",
"source":"Google News: bitcoin",
"published":1796065267,
"score":-0.482,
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
"title":"Is Nvidia a Bargain Buy for Less Than $150? Here's My Honest Take. - The Motley Fool",
"link":"https://news.google.com/rss/articles/CBMirgFBVV95cUxQWVlFSkRfc082ZXNUNDVkaWtRYi1mdVdldVE3TDFkdHc4dWV2S2toU05vYW40dDBfd2kyYUpQSW1wMFNHZWN4ald6UHpaTnJ4U01IMDhNSGxieTJ3ckhkVEgzazcySGhyRGRTcGpzc3psOUNONkhjVTJaS0RkNkNRYXJQeWNSWXk0Ml9tSjNyeFE1RG5HMnoxSGZaM2I1NGFYN1FmSGRSQ1JXRWpwOUE?oc=5",
"source":"Google News: Nvidia",
"published":1796065202,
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
"title":"Solana co-founder pitches quantum ‘bunker mode’ for staked SOL - Crypto News",
"link":"https://news.google.com/rss/articles/CBMicEFVX3lxTE15SV9sb1M3ZUo4TXdPZVN4TW14TlNRcTEtWllJNC1xLVQzcGFGQk5EdWROaDVRQXN6ZnNzUkZPNXllWXBlZFdkV3cwaWxFdmVpTzFhbjFpWEVWXy0tUmpFdGZvWE5ScWxfYmRXTUEyTF8?oc=5",
"source":"Google News: solana",
"published":1796065091,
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
"title":"Lighter’s US App Listing Doesn’t Confirm Trading Access",
"link":"https://thedefiant.io/news/defi/lighter-s-us-app-listing-doesn-t-confirm-trading-access",
"source":"The Defiant",
"published":1796065077,
"score":0.501,
"coins":[],
"count":1,
"sources":[
"The Defiant"
],
"macro":false,
"big":false
},
{
"title":"David Schwartz Says Even 80% Validator Support Can’t Force XRP Ledger Escrow Burn - Crowdfund Insider",
"link":"https://news.google.com/rss/articles/CBMixwFBVV95cUxQdG04S1VLSGxrVjRxaHFUM1AzVGtGUXVRVlVyMXFuV083OTFxUjRsUkJGalFnR3dDSlVZTTA4RktBd0RGaGZBcUZlUWV6NjZPaWc4bVk3VlZta3dvOGpCUkpzRHh4S3hiWHJuSlBtY1VESC1JNjk3ZFpYNFRrQ052RlJ2Yjk4NjJUWVZzb0RHTW96WjhlUlNNb2t2NExMZGlWUUhjcC00MWFRNjI2dUFIalZFYzV4cWV2bXU1b2FSbHlpR00xTUxJ?oc=5",
"source":"Google News: XRP",
"published":1796065002,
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
"title":"Chainlink CCIP to Stop Serving 11 Blockchains on Nov. 30 - KuCoin",
"link":"https://news.google.com/rss/articles/CBMikwFBVV95cUxQVXpaV0RMQkpfR0tOTVRUOGlpSEF1dmdFLW9pTzZuN29vOWdNQ09tLUpiTmY5SEJOWi13UmpJTzA0UmVRMzNKR1hDTlk4SldmWnlMRVZvaWxLb0VqQWM0V0R3Zm81aG9nUjVId3EzbHAxdGZwcUFPcER5bC1mY1NfaTE3ZHUxbVZmQ2EtRHNuUzdmWlU?oc=5",
"source":"Google News: chainlink",
"published":1796064970,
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
"title":"Options Action: Bitcoin underperforms - CNBC",
"link":"https://news.google.com/rss/articles/CBMihgFBVV95cUxPajY0V1BSYTY4TXNBeVJBd3JjYnhYRDAxMHlBdjRUSDIzVXl2RXVCRFlxYWJ5N0xGSnFoTkpUOFM0NEx4QnBEY1lmTk81Z09SRFNJWUFvWFdLLXFLRWtEeXlDci1SQTZLTkZDeFF2V1EyRksxXzVEc3p2ZlVLQUlIWWZBS0d2Zw?oc=5",
"source":"Google News: bitcoin",
"published":1796064788,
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
"title":"Cosmos Hub Draft Targets 10% Annualized ATOM Issuance",
"link":"https://thedefiant.io/news/blockchains/cosmos-hub-draft-targets-10-annualized-atom-issuance",
"source":"The Defiant",
"published":1796064701,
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
"title":"SpaceX-Tesla Merger Is Getting Closer—And With It, a $1.8 Billion Bitcoin Pile",
"link":"https://decrypt.co/384262/spacex-tesla-merger-getting-closer-1-8-billion-bitcoin-pile",
"source":"Decrypt",
"published":1796064530,
"score":0.0,
"coins":[
"BTC"
],
"count":2,
"sources":[
"Decrypt",
"Google News: bitcoin"
],
"macro":false,
"big":false
},
{
"title":"Lido Foundations Seek $35M in Shift Beyond Staking",
"link":"https://thedefiant.io/news/defi/lido-foundations-seek-35m-in-shift-beyond-staking",
"source":"The Defiant",
"published":1796064480,
"score":0.0,
"coins":[
"ETH"
],
"count":1,
"sources":[
"The Defiant"
],
"macro":false,
"big":false
},
{
"title":"Solana survived FTX to win over Wall Street. Now Toly wants every market’s stocks onchain - CoinDesk",
"link":"https://news.google.com/rss/articles/CBMiugFBVV95cUxNN2V4Y29EX2cxeXNnWVVFdF9kemZUNXpjc1NITV9HNlgwa1M0dTFIVkNBcmRacl8yTnd2bTloeHNfSEM2S3N3cEN2aS1LZllzYmQ4Vk1nMEJDYWQxb0ZYWmlKOEF3ZDZxbjlwN19PaW1JRGxPUU03TklwOWl6cUhvemdqTGMydWhMcEtmRTcxQk5fTUFZa1ZHNmhqR3AwZ2RmQ2lDZ0UxLXl1Rkl4SUMwZ2JjQlVzUXdoRXc?oc=5",
"source":"Google News: solana",
"published":1796064314,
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
"title":"Ripple USD (RLUSD) rises to 6th largest stablec... - Pluang",
"link":"https://news.google.com/rss/articles/CBMinAFBVV95cUxNcTVoVnNQUXNOakJHQlFtS3hVY0otNVhYcnpJNjFLbGVEQTNJN2dZcFZ6Z01rUjM3X3JHS2dnVkJybjdtVWNBS0k0SGRoeGFtbGhOcm0yZjg5UURDekF2T0tXOWxqblZiS0thRHJUTVNUVzNRbXIyX3gyRUw2X2xTTF8yT1c4SXJYaG9ZMkFaSS1RRXpZNFc0U3dOU2M?oc=5",
"source":"Google News: XRP",
"published":1796064268,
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
"title":"Ethereum Price Prediction: Thin Volumes Increase Odds of a Breakout Below $1.5K - FXEmpire",
"link":"https://news.google.com/rss/articles/CBMixwFBVV95cUxNclVKUFBGYUxpSXVqVUdDcUgzaXJ1UXZfLVYwbTZTRjRvU2ZzWE9hM2N3SmNfSS1JSUdmVTdud0FPdU9QN3VRdU1sb2pNcFh0cE9pemlMYWpTYVFFX1BKdmdLMGVlZTVfbTNJWlVJTXFkVm5kMFZUcDV1d0pnVlB6dUVfWjJlbUR3azhVM1U3M3YzXzhodl9IcU44enFFeTZNX3dJRFNWaVZRSFVJeGpaQkFVd210bHg0RS1Cd2JSXzVzal9RQU5N?oc=5",
"source":"Google News: ethereum",
"published":1796064186,
"score":0.716,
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
"title":"Fed Rate Hike Odds Hit 95%: Is GOLD Price Headed for a December Crash? - CoinGape",
"link":"https://news.google.com/rss/articles/CBMingFBVV95cUxOeWZTbTAzVm1WdGJ6V3dEZ3VIamdRb2F3d2d3eHFnZ0h5cWNqVzZKdktJQmc3SG9PaUVvTVpOTG16cVRpNllhNXJNWHZieFRrbmlHSHFCSGVFajdQNC01S1ZKYl8wRVdHcnFUZ3RoLXJNZjRTVWZraEdGaGdVMDFtNWZncm5lUTZaVE1Qb05nSnlUdXNTdXJKbUZZMlVpQQ?oc=5",
"source":"Google News: Fed rate",
"published":1796064123,
"score":-0.993,
"coins":[],
"count":1,
"sources":[
"Google News: Fed rate"
],
"macro":true,
"big":true
},
{
"title":"JUST IN: 🇺🇸 Bitcoin treasury companies Strategy and Metaplanet will be removed from MSCI’s equity indexes after today’s market close. - Moomoo",
"link":"https://news.google.com/rss/articles/CBMivAFBVV95cUxOMVpyeFdXRkZMZVk0SlNnWlFwMFkwRlQ3dEZscU5xelJTLXdsekF6N2pzY0M0RmN5SkRxYm54dVhKcFhtRE93V2NyUGZ0alZFUjBzQ2FZOEJsVEpLTm45TVYtVlo1QXJTRkJOa0NiM3RMbXM4dUdBVVhNSGZzcWVNWm9rZUlVYnFnY0hsai1LWm0xSEJKWTRxNUg4OFIwZURaNzVzazBQXy1Uemc3dmVSSkMzbDZqTlNBZ3dzUA?oc=5",
"source":"Google News: bitcoin",
"published":1796064119,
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
"title":"Ethereum declines with ongoing US spot ETF redemptions and reduced institutional liquidity - Traders Union",
"link":"https://news.google.com/rss/articles/CBMikgFBVV95cUxPNHRIbmFGalc2RlNhRXlocDV4N1FsZ1ZOLU9SU0RMdEpNLUp5OHh0U3laTjk2VTZXc01MSWgxa1hxSEhUaURCYkpXVHJrNUVlZmUtdDJqcmRpSkw1RXhNb3lUQ0JMNkZfTW0tNGRfRDIxWWtDb0N3ai1zbnM3RUk3QWk4QUNtWFJsNzdGMzFqazI4dw?oc=5",
"source":"Google News: ethereum",
"published":1796064094,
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
"title":"Bitcoin Finds New 2026 Low as Strategy Makes New Buy -- Market Talk - Moomoo",
"link":"https://news.google.com/rss/articles/CBMinAFBVV95cUxNOXQxNWlQM0M1Y1pmY015Q2VxOXFlUVVSOUlUbFVyOHNmcXpock1NNUhOdnpoMlZaazlsQzhLSkM4eDZvUUlPRy1yODUzVkpaNGpwLXZ0TzdFMkJzZ295dGRXRXh5NzZNcWgtNnFpaFEwdnk2YXl5VzNMb3BWYXZJREJoWGVGLV9CUWZuZWpFd1phRlh1UzNBbkxqWjY?oc=5",
"source":"Google News: bitcoin",
"published":1796063640,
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
"title":"Fed Rate Hike On December 9 Firmly Expected - Forbes",
"link":"https://news.google.com/rss/articles/CBMimwFBVV95cUxPV2YxNGt2Wnc2eW9XS19zS01FQlctTk44ZmMydmc3cW96RDg1V05WMFpZdF81RVM2dVFHcXdqQkxLM2xmTUlzbVhXaHJJbVJxMk1lV3VHWWM1d2FHQlpic1BHOHVnQi12NHlyWklsWERWMWxYa1JvTHpodUJ1ZmtZZC1CUkpVRWZFemFLZEhZUlVPcXQzeXNRVDdKQQ?oc=5",
"source":"Google News: Fed rate",
"published":1796063495,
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
"title":"Russia’s 22% USDT tax threatens to undermine its new regulated crypto market",
"link":"https://cryptoslate.com/russias-22-usdt-tax-threatens-to-undermine-its-new-regulated-crypto-market/",
"source":"CryptoSlate",
"published":1796063404,
"score":0.197,
"coins":[],
"count":1,
"sources":[
"CryptoSlate"
],
"macro":false,
"big":false
},
{
"title":"Ro Khanna’s family sold Nvidia shares weeks before Jensen Huang scandal - The American Bazaar",
"link":"https://news.google.com/rss/articles/CBMirgFBVV95cUxOazVBbEJLLTR6T1VjOVAxZi14SDFpX1JjWmpXNHFVWDBIeXlRZHRxblBUYjVoRzdFa0NxQjUxUDI1TTRITDN2aEFNckNVS1pnLVZ4WmZxMWxKRzl1OWVRd0hxdEtjT1VCVkx5RFVNZ2JYNm5KVE4xMG14S1F4R3I4bUU1eEs4Nmd3ZWVxazkwM1NfQXl6cDRBSGlOZ2xIRDBEdnhrUWpWSVUtbjNmMkE?oc=5",
"source":"Google News: Nvidia",
"published":1796063383,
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
"title":"Bitcoin Risks 'True Violence' Below $59,000, Analysts Warn - Benzinga",
"link":"https://news.google.com/rss/articles/CBMitgFBVV95cUxNR29DWE5OV1NLWG1TS3IxMmpfem1hYzRKYXlCWHd0T0IxckltaG9YVmRzZm04MjJtVEZYTnVQb0lBS2EtX0hQRkplTEFkd0IwMENubEZyS0tEZVJjVUJjT0JEY3dzUmU4VkJiVHdaWUNJeEJ6OW9KbWlzWDVPem1xZkVhRHpJMTkxQnloQ0FCbzRCLUtaU1BkVGNxb0NmVDF3Q1NOTmh5QmZNMW80S2FJZ1BxLTEwUQ?oc=5",
"source":"Google News: bitcoin",
"published":1796063346,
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
"title":"The Real Nvidia GTC Is Happening on Capitol Hill This Week - Barron's",
"link":"https://news.google.com/rss/articles/CBMigwFBVV95cUxNc0FxaFBydW9jSF9GWVh5ZTYySWYtZXVJRkRXZ2trX2luWkxDa3Exa0owWmFZcTdjSnRVbDY5aTRiTWZYVEFMWk5oZGI3TkVPQnhtbDUtMVpOWVNlWXFKZ1dqS3BOU19LZkRidHhzWUxMeWQyVjhPbUhCZ1hCNUhKbGhQNA?oc=5",
"source":"Google News: Nvidia",
"published":1796063340,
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
"title":"WLFI-linked wallets sell $8.4M in ether and SOL on Nov. 30 - Crypto News",
"link":"https://news.google.com/rss/articles/CBMiZ0FVX3lxTE5KZnJTR3czdVhZLVAzckZmckxtZDRpMnpfQXcwSk95MEJJTnIzR3lhLTV1NGFRa0pMaVB4cWZtUm9FYU84YTAxU3ctbkZxNnQzYXBtXzNaT1N0bHZJd3pVNkkyX3o4bjg?oc=5",
"source":"Google News: solana",
"published":1796063176,
"score":0.0,
"coins":[
"ETH",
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
"title":"The island that gave America a founding father is weighing a $1 billion deal with a Bitcoin tycoon - Fortune",
"link":"https://news.google.com/rss/articles/CBMilwFBVV95cUxPRmFnUjV0LUd6cTBoNkNvZG5icGJYeVFlSWU5TlNNeXJDR0Y3OXVjMW9SeEFucklFbDVETlZqenI5U3VSVTQ3MklLY3lDdG9sTUNBY1ZWbzhOTGRTQ2VzWmpHRWNGdG02SGkwZ29Yd21fcVgxSWRoMHAtM3E4SFZ5RkQ4bTNuQVVqUnlRMmRiZncxRXF3bnZn?oc=5",
"source":"Google News: bitcoin",
"published":1796063160,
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
"title":"Bitcoin Sinks 2% to $58,366 as Anthropic Tops $100 and Tech Stocks Rebound - BigGo Finance",
"link":"https://news.google.com/rss/articles/CBMidkFVX3lxTE5wLTduVjVtNHJ1OVNOWFhOZEIySUlZUlUyRlhSc0MwQ2wxZ0RjZTRvWWtDeVgtWVdLcGxlT2M3UW52aWhvdGpYc0FtaVR0YnIzVHVoaUtWb0lOVnU4SXlHeTJLQWhLNXo0cXo5MDU3WVJjZlNnVWc?oc=5",
"source":"Google News: bitcoin",
"published":1796063100,
"score":-0.149,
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
"title":"Miami art exhibition hides $10,000 in Bitcoin inside garbage bags - Axios",
"link":"https://news.google.com/rss/articles/CBMinAFBVV95cUxPdmtFNTFfdDJVQmY1cDFqMjFGR2QyZ2xnNG1qNm9JUllpSktVVU9XMnhiV2pjd0c5VmFrZGQ5Z1dNakk5WXhrV29sZFhsMFZDU2NnX2QxekFDNkRKeVFaTTV3MjNqZS1hb0RFdHlXZ3k4d1NEQ3ktTkVBWExuUDhoWlRfQmpDQmdGT1Z0X1JZb01UanJhV0FBbGMxLTM?oc=5",
"source":"Google News: bitcoin",
"published":1796063048,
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
"title":"Bloom Energy’s stock could more than double from here, this analyst says",
"link":"https://www.marketwatch.com/story/bloom-energys-stock-could-more-than-double-from-here-this-analyst-says-ee63879f?mod=mw_rss_topstories",
"source":"MarketWatch",
"published":1796063040,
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
"title":"Ripple’s RLUSD climbs the stablecoin ranks with $2.807 billion in supply - Crypto Briefing",
"link":"https://news.google.com/rss/articles/CBMidEFVX3lxTE0xYjRpN3hNNlVNeVdFWExsQTBON1pEMnVpS0Y2a1JnYTZ1OW5ZQUZxQXBYVGhQVEtjcmNOdmVXYVRUczg0Yl9DWXNzclA1a3hyenZqZTB6Z25MNUhuVTBGdllpYW52RTM4b3JZaEFhLWZXeml1?oc=5",
"source":"Google News: solana",
"published":1796062847,
"score":0.635,
"coins":[
"XRP"
],
"count":1,
"sources":[
"Google News: solana"
],
"macro":false,
"big":false
},
{
"title":"Solana Incubator Cohort 5: Proof of Humanity, Robot Training Data, Funded Traders, and Onchain Credit - genfinity.io",
"link":"https://news.google.com/rss/articles/CBMipAFBVV95cUxNb19XeTBPOWVyMlB1d1hzODF5TU8wLThITkxFeHVQaGpDWmlwZUFEZDBUU1dkd3BpWjVaamItMmQ3bEJLaF9UNnQ0eUlCaEVqSkFzcTZjQjBJWDlxZm53THNxWE1ZcDNBVmhmd0V4R0dNQXZOeDZBOWRrV3BNR1R4Q3RnY0NiVGladlFqWjl0ZGc1T0tOY3g1Y2xWaENrTzB1UDRwTA?oc=5",
"source":"Google News: solana",
"published":1796062709,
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
"title":"Galaxy’s $103 Million SKY Deal Takes Aim at DeFi’s Withdrawal Crisis",
"link":"https://bitcoinist.com/galaxy-sky-protocol-103-million-defi-deal/",
"source":"Bitcoinist",
"published":1796062697,
"score":0.0,
"coins":[],
"count":1,
"sources":[
"Bitcoinist"
],
"macro":false,
"big":false
},
{
"title":"Dollar-Yen Struggles Near 160 as Fed Rate Hike Bets and Intervention Jitters Pull in Opposite Directions - BigGo Finance",
"link":"https://news.google.com/rss/articles/CBMidkFVX3lxTFBDckp4Q2FXc2ZnUzBQQnNodG1KdU9nV29GZ0ZNV01DbDFvU0ZNUzI0RjZaU2FWa2hla25OWjJwajRqMHFsVHRBSHNqUjVzbjNmWi1FZ2lvTEo1dkdialdXWURrNkxfZndNZFM3a0d4LWY1czJLRmc?oc=5",
"source":"Google News: Fed rate",
"published":1796062560,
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
"title":"WLFI Crash Could Reach Washington: TD Cowen Warns on Crypto Bill - Koin Bülteni",
"link":"https://news.google.com/rss/articles/CBMipAFBVV95cUxNX29icUZsWnNQQXpXendYQTNWRDRZX1NEU0NRX2RGVlJ0dFJSaElycnVsd3N3d0F5aE1NWl94aFd3WDNlVWF6Sk5kX2Jxb0l6WnN6MkUxZTRiMlFLMXFoc2VlQ2E1TUZMRjhPTFZZVXVuSzF6NFdqRVBWam9HNEhGVHZ4clZfeGdQOXdUdmtsMFp4UmtsNWZ1T19pbjhzVTlNakN6bQ?oc=5",
"source":"Google News: avalanche",
"published":1796062437,
"score":-0.975,
"coins":[],
"count":1,
"sources":[
"Google News: avalanche"
],
"macro":false,
"big":true
},
{
"title":"5 things to know about Ro Khanna’s stock trading controversy - The Hill",
"link":"https://news.google.com/rss/articles/CBMiggFBVV95cUxPNURsWnNVajlFTnNtLTJLa2pZMmhaMmt3aUhyWjZ4bTd4c2dSTW5YSVY4SGotUExuUl94ZjgyM1hVOHlSdk11dkZBdHoxWU1Gd2R1TzJ6WFMwUkhyMURkRUo1WWxVSlhJYjBfQUFqSFlyYjhKaUgwZkU1TFhIZmRIcUFB0gGHAUFVX3lxTE5oZ1hQbGhvTThHY3BwMWdDS0ViTFR4RmQtTDVEQUpqZWFnM01BUzdNNm42MkpwSUNmQlFNU1d3V0ZyLU9HTEVjNkYteDZqR1NMNlI4MTVPX0ROUDF0NkhBX0VaUV91cGxfMFVub0Exd01ia2ZXUzlaOWNQX2VZVm5HWlIwcFdxQQ?oc=5",
"source":"Google News: Nvidia",
"published":1796062260,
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
"title":"Which ETFs Give You NVIDIA Without Tying You To Just One Stock? - Yahoo Finance",
"link":"https://news.google.com/rss/articles/CBMimwFBVV95cUxOZ1o3NjdHQkhqTFhPY3JzWkJKeEliMUZpUEVrd1Vza0RZb0J3dnNFOUZmV2YxVjBwbklmLW5EZXpnVjhHLXVpYTNBZ0tTTmZzQjJ4ZzkybTB0dlNxcmdtS2tkSDdEaVlrTmlXVTRlU0wyaFlOYWNrZFV4VjAzaTJpQ0NIZ3JFdTRSNmtiWTRneWVZalZlZ2tYcXVvTQ?oc=5",
"source":"Google News: Nvidia",
"published":1796062069,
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
"title":"XRP vs Nvidia: $1,000 Invested 3 Years Ago, Which Is Worth More Now? - 24/7 Wall St.",
"link":"https://news.google.com/rss/articles/CBMivwFBVV95cUxNVWdoR0pLYlB5NVRqSmp4NHQtcVZ1OFRHS29rQ0NTR2lJLWE1SEhHTU80enNCaUVTc0k0RHZMRVJmMWlkMkQxd2lwMVhmTFlBZ3VPclNBQ3piazByRWlCcDVOOTVJMkdZM2hDQWRKSHlKRjNfR1A3clFXNXd6XzhZNmJZX0MyVEs0QkF2NE44V2VlTk9JeFdMTTFPNnRsbEJPdnhvcDFyLWJucFd0QjVqQnJrT0RlV3dSZFV4enBVcw?oc=5",
"source":"Google News: XRP",
"published":1796062020,
"score":0.0,
"coins":[
"XRP"
],
"count":2,
"sources":[
"Google News: Nvidia",
"Google News: XRP"
],
"macro":false,
"big":false
},
{
"title":"IBIT: Bitcoin Is Approaching Attractive Levels For Long-Term Accumulation (NASDAQ:IBIT) - Seeking Alpha",
"link":"https://news.google.com/rss/articles/CBMiswFBVV95cUxOWkZLREd2eFcyR2R2NEFySGgxdWRGU002ZWozamlKUTFJZDUycndFSGFHMzF3T0RJOF9JNVhiclY4VzY2YXNmZldhSXdQd3JIQ1I5UHlzcWJmMzlCVlI5VFNnUDhmR29uaHZGZ1c3S2JCREllSm9RS1l6TDhuNzZwRUtuaHBSRGhadHFERHdVRHY5UG9iMXl0Z3NyUFFjakp3Rk00WjZyeUN6ckN1REZSQVE5VQ?oc=5",
"source":"Google News: bitcoin",
"published":1796061963,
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
"title":"Bitmine's Holdings Hit $10.9B, Nearing 5% ETH Supply Cap - CoinMarketCap",
"link":"https://news.google.com/rss/articles/CBMimwFBVV95cUxNQjBtSFdCdUxMb1Z3VEdONkhCZFZyb2t6TGlYNXFTVXl6QnR2US14bmRTTTBsZlktZVg1bFQxVlFYS1VlemZ0aW5uVmpxVjR5aGJCalRRTEttT2hlazBCMW9nLVRUX0hlZG5sclFDaXBfM0twZmlwT1gxbWpaa2dUTVlWaW1CTVFScHczOUpXWkMzc2lPay12dk9xMA?oc=5",
"source":"Google News: ethereum",
"published":1796061905,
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
"title":"Cardano Founder Says Roadmap Complete as ADA Sits 65% Below Year-Ago Levels - finance.biggo.com",
"link":"https://news.google.com/rss/articles/CBMidkFVX3lxTE11Z1FWNGJvblZ3UGUtb1V6MmtfSTlkMWczZkhHSXkwb1l6UEozWUhYVDVydVJtdVF3clJ1YVVYelNkYVJwWmFXTHF5YVV2VHRQT2I5VEVyOEhLcTItSC1tQzQ5NU0wWTRFSnNFUEJTMXp1TUJRY0E?oc=5",
"source":"Google News: cardano",
"published":1796061900,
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
"title":"XRP price at Nov 30, 2026 at 2pm EST Prediction Market - Robinhood",
"link":"https://news.google.com/rss/articles/CBMirgFBVV95cUxQSE1iZm9SZW1jdkw3c0s2dG1USWN2NTFWN2RadjlMTWdtT0daMFZyR1lzOHNrWGsyN1NrS1BrN0E4QWh1U1JqM2g3Z0t3RWRHOWkxYjVpX1lWS2dWUXJTekpTZFAtQmZicEw0UUU5Nk9XNnRZalVJRGNiQXQ4aUVyX0FvUDMwRE4yZDRGaFVyNDU3eV9MX3FZZjFEazk0NkUyTFdUQ1hOQ0xPRm1OYmc?oc=5",
"source":"Google News: XRP",
"published":1796061890,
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
"title":"Dogecoin ETFs Face Record Monthly Net Outflow as Futures Open Interest Falls 30% - www.tokenpost.com",
"link":"https://news.google.com/rss/articles/CBMiWkFVX3lxTFBnWmNMdEVYUmNpUXF2ZFM1S01KTHdFRjNMbjBYRmFPSk5JSzdUSnBaOTJDRkNnMnFXUDJDR3pPSUJDNURIX3E3WklhbGNlODg1YUhROVl0b1lZUQ?oc=5",
"source":"Google News: dogecoin",
"published":1796061848,
"score":-0.716,
"coins":[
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
"title":"TD Cowen expects Democrats to investigate World Liberty Financial after token plunge",
"link":"https://www.theblock.co/news/business/2026-11-30-td-cowen-democrats-investigate-world-liberty-financial-wlfi-clarity-act-448119",
"source":"The Block",
"published":1796061797,
"score":-0.651,
"coins":[],
"count":1,
"sources":[
"The Block"
],
"macro":false,
"big":false
},
{
"title":"DOGE ETFs Head for Record Monthly Outflow as Futures Bets Shrink 30% From Peak - CryptoDaily",
"link":"https://news.google.com/rss/articles/CBMisAFBVV95cUxPUlJza0t0X0ZVSXI5V0hIUFRkT21QVVFEcmY2bllVa0N0ZUJZZzRTNFA0MUFUdG5Sam1FZjlmS2NSWUNYclFvODVqRVAydDVCcFpjMXRiWWgzUjExNnUwSFpRMUpCdTAtZnpEVlU0UFhaV3RwdEJMZ2hoRkM5OTAwX3FYakRFQXUyYTZvcjJaeWpkUlo3UmVLTlA0cGFfWFRmWl9RYV9FSTRvUm9BTTVzdQ?oc=5",
"source":"Google News: dogecoin",
"published":1796061600,
"score":-0.291,
"coins":[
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
"title":"Cardano Foundation Unveils Free MiCA Tool to Simplify EU Crypto Compliance - Coin Edition",
"link":"https://news.google.com/rss/articles/CBMinwFBVV95cUxQem9kY1NVZmp3aWpSSFlfLXVEV0xrNnZVSXNyTl9PTFhxUUFLWC1maG9RWG9TWUt6VnVaNHNDelI4U0xsNUVad2E0Ym95SEIwQ21iSHZ0aEdoYXBNQ2ZVMHJsZ3FzQjBIODlqUzRzek1OTUl6WjdaT2ViYkl0eEw3dGlXUHRYR09sT084ZzFsTjhTdUI1cEpyd1pCMVVhSFE?oc=5",
"source":"Google News: cardano",
"published":1796061492,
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
"title":"Gold heads for third monthly drop on higher dollar and rate-hike bets - The Korea Times",
"link":"https://news.google.com/rss/articles/CBMiswFBVV95cUxOcTV6NHJjUzRxVzAyVFUxOUtqSWZWSTRXNzk4ZDgtQUVTdnM5Nzd0OThaSU14OFZ1a0ltVU9UNTZxbm00blVIN3Z0TG9NMmtKYzQzREl4VnFQT0I4al9LUHhMeHc5d21QYXBVeG9FQ1lBY05iZG5tWURfWV9vTGk4OG1rUGlQU0FQWkZTaGx2Z0UyRVdUblYzaGNfeTRiU1ZTbGg2Y21USU1lOGI2V01PYVVBTdIBuAFBVV95cUxOVUZBLXBBTm5sZlhoazd3dFVEX0ZUZGQ0aThYclhYeWtoUEN0YU1zUmdEUmJRRi1Ycmx2UVdDOFBFX0xPazNHN2JaUThyQ1pwNnBtVmszX256cHYzbmF6SHpNLUhPX253bThBRUV6ZEZaTU03bFJUYlU0ZWVQTTNjUV9TQ0pxYi1EaFRUSUMtMlRQZGFvTldrdlpzcTFJNUtpdmhNZlRJWVZKZ1F2ckZDeUlhUk5LcWJW?oc=5",
"source":"Google News: Fed rate",
"published":1796061240,
"score":-0.358,
"coins":[],
"count":1,
"sources":[
"Google News: Fed rate"
],
"macro":false,
"big":false
},
{
"title":"Why Nvidia's credibility problem could linger for another year - Yahoo Finance",
"link":"https://news.google.com/rss/articles/CBMirAFBVV95cUxQM0hkSWNESUg4QkJTVnBBZ2NjNGJ0elFjM2pDcDFNYXdaRnFCYVNlVXJfT1EzTE41UEpZQ1d2Tm9EckJtenlBcGtRNVNBTVotZkt1bjNncXJGMloxOVQ5NEdOTTUxX2U5YnN3Zi1FMFZyUF9TQ1VnOUdHOFFlTk14Zjd1czgwbGxjbGx1U2V6NUtQOU9jX2tSM21Fb01MbnNYVHdJOFF3WF9kU1pj?oc=5",
"source":"Google News: Nvidia",
"published":1796061160,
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
"title":"Why Broadcom Stock Popped Today - The Motley Fool",
"link":"https://news.google.com/rss/articles/CBMif0FVX3lxTE1pbnFFUGh3R2VSTkxQR1pHZERneVRNdFEzejIzZ2lDaDVBdkY1RHloanlKb1NVY1Z3T1k2dFZDUGtVLWk4dDY4aDUzSXlYVlNFUEhaZDFGRV85dU9EZUpIMW5uMHNZc3o4RnBDanhGRlp1aFlta0dPX0xCY3I0dGM?oc=5",
"source":"Google News: Nvidia",
"published":1796061107,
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
"title":"Bitcoin Holds Near $59,000 Despite Encryption Concerns; Buy Wall Forms at $50,000-$56,000 - bloomingbit",
"link":"https://news.google.com/rss/articles/CBMiVEFVX3lxTFBXbk1NcWlpNW1CN0Fjb2hWZzFTclh5VzJtSkNaREpVRTFVWUtNZWxQa0s1Y1J6bDhaLXZCSEZjcFA4bEdNTUl6aDBaS1ZWMFExazR0Yg?oc=5",
"source":"Google News: bitcoin",
"published":1796061056,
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
"title":"Nvidia puts new compliance chief under CEO Huang, raising governance concerns - Reuters",
"link":"https://news.google.com/rss/articles/CBMimwFBVV95cUxNV0RjN09DZkx5RUg0ZkNYUXM2NUc3U1d2SUJ6Zm9DWHlEczZhWk10SWhmN3RMT0JWX2c2c0hzdk1lRk9DVko2RkgwUEVsLS01UzVhQ0E0VXFZN1BqZWZnU2h0azZENkNNYjNRX01FOFd6NkZtR1hTRk1rQU1zLW0yNElUNkg2emVvUDRIMWNVX0xRdmdsSVJqRUJ6bw?oc=5",
"source":"Google News: Nvidia",
"published":1796060959,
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
"title":"House Intel Committee Dropped From Jensen Huang Hearing - Business Insider",
"link":"https://news.google.com/rss/articles/CBMimwFBVV95cUxOX0ljQ01IQVJiWEFFQmlBa0lNaFo0aE9uUmZZUEtlYjFDaFRJS3FLQVVHX2NDUEVwQ3ZHU0ZFajQ4ZVFlYnRFaV9PbjNrT1ZwMGFfLWpRMVRoLWpZbk05NWllRmt5YVpHa0pkdEo3LUFMby00MUc4NmtlbHFRU3lTRHlpMmd5bm5JNUpXdlBwcWtlUS1tSEZBcXQ3MA?oc=5",
"source":"Google News: Nvidia",
"published":1796060820,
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
"title":"USDC mints another $250M on Solana, continuing a months-long pattern of identical issuances. - Pluang",
"link":"https://news.google.com/rss/articles/CBMisgFBVV95cUxOd2ZVcWhHVDRWSzNEOGZtOFNMdmdfUFF0ek8zc0hpd2Zac1kxUnc1MDRIUWJnQUZoOGp3Mk5SZWtOYXFSQlpjX0VRbXNxNFlUNk5XelBHZnJfVmcxYlh6VHYySWJvWDN2RXZRYnRSQVV1dmxTX0ltaHcxbE9CWEozak5TTkExampzdlBMTEd2bUVFUTVmek5aT1hhQkc1SUFPMGt2TnJ1b3UyNko0YXlaRUpR?oc=5",
"source":"Google News: solana",
"published":1796060778,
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
"title":"Tom Lee’s Bitmine Adds $12.5M in Ethereum, Citing Fears Encryption May Be Cracked",
"link":"https://decrypt.co/384260/tom-lee-bitmine-ethereum-fears-encryption-may-be-cracked",
"source":"Decrypt",
"published":1796060762,
"score":0.066,
"coins":[
"BTC",
"ETH"
],
"count":3,
"sources":[
"Decrypt",
"Google News: ethereum"
],
"macro":false,
"big":false
},
{
"title":"Malaysia’s First Spot Bitcoin ETF Lists Wednesday With Shariah Certification and a BitGo Vault",
"link":"https://bitcoinmagazine.com/news/malaysias-first-spot-bitcoin-etf-wednesday",
"source":"Bitcoin Magazine",
"published":1796060700,
"score":0.528,
"coins":[
"BTC"
],
"count":2,
"sources":[
"Bitcoin Magazine",
"Google News: bitcoin"
],
"macro":false,
"big":true
},
{
"title":"World Liberty-Linked Wallets Sell $8.4 Million in WETH and SOL - www.tokenpost.com",
"link":"https://news.google.com/rss/articles/CBMiWkFVX3lxTE9hUklKTFBiclhOcEpDY1kxaU8zUzhEU2NFVEJJN0Z4U2NYTE9qVVZLQUNmRktXYzRZbzZrYW03aFd3bTh2ampLQkFVOEYtUm14LVZfckpXYWh1Zw?oc=5",
"source":"Google News: solana",
"published":1796060592,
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
"title":"Australian Dollar flirts with 0.6600 as Fed tightening bets mount - FXStreet",
"link":"https://news.google.com/rss/articles/CBMitAFBVV95cUxOZEJyekFmUkpfSU9iRWJzR2hfRVB1cm96RkRlazBGTXlQLTRHRzBiS3FWY29sQk4xai1iTG9iS2Q0ZnRrV2VVU1JXQTl4VFAycmxoNkE5UUxtUmFNeTZuSjB3WDJzTjZXOHpmeWpWekFhTURjTHZUemtRMlA5Ui1BTFpHUHBYcXlMQ1dUUXFjdVk2U3pUWm10X05kUl9RUVc2THMzNHc0dS00YjAtRFJrdFZRa18?oc=5",
"source":"Google News: Fed rate",
"published":1796060474,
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
"title":"Watch Stocks Rise as Lawmakers Prepare to Grill Nvidia Boss Jensen Huang - Bloomberg",
"link":"https://news.google.com/rss/articles/CBMikgFBVV95cUxOLW95cjhZWUViWmxPWl9CZmJES1VPam5vODBUYURjZ0VyMlVrd2dmcVg0MERQaXVpVXhScVB1aU9DWVByOXVWdkp5ZUxGSkJMMEhKNnFsMFhBUXdoWTNPandWZ1VJNDR0aENkSHlFZ0J4NXpiM0kwR0VaT0xBTk5UczA2MlBTeTZhTF9zSGM0Q2I4Zw?oc=5",
"source":"Google News: Nvidia",
"published":1796060473,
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
"title":"I’m 73 and have $88,000 in required minimum distributions coming next year. How can I keep my taxes low?",
"link":"https://www.marketwatch.com/story/im-73-and-have-88-000-in-required-minimum-distributions-coming-next-year-how-can-i-keep-my-taxes-low-10a2bf0a?mod=mw_rss_topstories",
"source":"MarketWatch",
"published":1796060400,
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
"title":"Cardano price: Hoskinson predicts congressional scrutiny of crypto dealings - ad-hoc-news.de",
"link":"https://news.google.com/rss/articles/CBMi0gFBVV95cUxPNFpGNTgxRFpnZFNkWjhIcFBZa05sc1E3RmtlVTh4b0VCeExCdHI1cTJrZG5GOXlBdlM3ODBOSTZjRjk1TkxwM2daMVR3VF9OTXY2OHRpU3dUYkd4SzZQeTFDZThJQ01hMnJQOXJEYXhZWUdGXzRVTFRDVE1QZ3lOaXZmOUJzY0hhV2VJMldOV1RLb0dvbV9wancta0dmcE1GdzFuQm5fMGpWSjJWemRpZ3IzWnUxS1RmY1B3R1BEc2sxcWJ3RWVZeGVJc0lVQnRXNXc?oc=5",
"source":"Google News: cardano",
"published":1796060293,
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
"title":"Pump.fun app surpasses FOMO in Solana spot volu... - Pluang",
"link":"https://news.google.com/rss/articles/CBMirwFBVV95cUxNRDQ3LW14U05zOHVBeXU3RXN5aHA5SlNxeUlUTDJWaDEwVWwtM0MzbzN5RV9Cb2JFR2hGTFVOR3RqU2VVY0NBRWs1Y09EcEpYSW9hYmxTUFNDWkR0bkZjTG9wUnFTeGVrdlJBRmNoZWpZbE5XVWluN19YWGdKVGFjdXlxOTl1WklyOWNkdUFFNl9LYWtXeW1ZOE5OdjlUZlFaVmxBWGJuQjVjcGhsQUM0?oc=5",
"source":"Google News: solana",
"published":1796060186,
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
"title":"MSTR vs. XYZ: Which Bitcoin-Linked Stock Is the Better Investment Now? - Yahoo Finance",
"link":"https://news.google.com/rss/articles/CBMilgFBVV95cUxPalNKUS1Wci1XbV85Rm5BbDRNZTNua0dpX3RvRFVka0lITlVqclJqM1NDelVZY3VmNkYxb3J6TThCZ2tYX3phYzNIcExBQW8zUS1xYjJnbmV5eVA1cFJZYjRac0VhUUhLeU9HanRzekhPQWFiYllzRk9UUDl5RFd0ZXdVbW1MWTBidHNaajEyWXYwN1lIR2c?oc=5",
"source":"Google News: bitcoin",
"published":1796060160,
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
"title":"Bitcoin may have bottomed at $55K ahead of December Fed meeting, Moon Pursuit Capital founder says - Crypto Briefing",
"link":"https://news.google.com/rss/articles/CBMibkFVX3lxTE1JZEhHQ1p0NGhQXy1OV25RVHpnbkNTQjM5RGwxc0VZU3oyQVk4bDdoUUkyMU9aYjRreEhCakFNUU9Dc2pVUG1ZVlpWVXBZdjFuVGNJMlpyRFRfLTBhQTdPZFRUSzhSSXNJWGFSMlhB?oc=5",
"source":"Google News: bitcoin",
"published":1796060082,
"score":0.0,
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
"title":"Three Solana tokens, including HumidiFi's WET, ... - Pluang",
"link":"https://news.google.com/rss/articles/CBMiiAFBVV95cUxPVHFEVTQ1VHF0NHNxUEN1OHFuQk01Z3Q3NzJuMUR3c1c2cTVRQXRobGFFdHFkd1JZampoRWF5TnlzY19uQzJtUUdtWVQ5dTloOHMtNU41UU15Rm5yRlZ5cmdyOXJiTEd2ZE1POWxnaEY1WS1kSkE3NE9UdjN5SHpvOGZPYjRJdGRo?oc=5",
"source":"Google News: solana",
"published":1796060055,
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
"title":"Solana Co-Founder Yakovenko Proposes Quantum-Resistant Multisig Design - www.tokenpost.com",
"link":"https://news.google.com/rss/articles/CBMiW0FVX3lxTE0yRUFHYjdOR09Fc09LQnBBZkpfRWxjOE5ES2FNdlkzLWxaYjdDRmVZVWU0dDdDWEFrN3d6NjdGamNVdEF2LWhMUVpNU09qSVVXZXdEM2pGTGN2QzA?oc=5",
"source":"Google News: solana",
"published":1796060051,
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
"title":"Ethereum Price Forecast Ahead of December 15 Glamsterdam Test - CoinGape",
"link":"https://news.google.com/rss/articles/CBMilgFBVV95cUxOWUNhTWs3TFlBdjJRMk92T2pWRXMwUlE1bHljTEtjM2FaRkVNcHZLODVoMHhEcURPNlBUNWtUdnotS2hyVWJzU2JSOFJiRlNVQUVKcENqcnRMWDFXazVwLUp5WUdMUmxtY2l0OEJ5WHVKQWlxSnRUUFNlNVlmalU0WjBaODFRSWFaN3Jab2h0dTJQM3g2RUE?oc=5",
"source":"Google News: ethereum",
"published":1796060007,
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
"title":"Jensen Huang Returns to Nvidia. Here’s 1 Stock Bound to Benefit (Hint: It’s Not Nvidia). - The Motley Fool",
"link":"https://news.google.com/rss/articles/CBMipgFBVV95cUxOSnNDeWhob2JfZks0Q3AyNDhtU21WdVFjNjdUek51SlBCNlVWS1MzcFhBWWNWZDRoSFg0SDF4UnJHTFJhV01ORVdzaHhPdDNJSjY3NnRtUlFORlBiNzA2UFItM0tpTnZzRTgzWTdOZHNnelNqT3YxcDN2RURBanluSlZ0aWp3RXlwbk81ZWQzMmJQa2tzRHVvd0FEWm9vNXgzNWw0UkV3?oc=5",
"source":"Google News: Nvidia",
"published":1796059921,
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
"title":"Tether spends $10 million buying shares of a Bitcoin miner that holds no BTC",
"link":"https://cryptoslate.com/tether-spends-10-million-buying-shares-of-a-bitcoin-miner-that-holds-no-btc/",
"source":"CryptoSlate",
"published":1796059819,
"score":0.0,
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
"title":"Cardano partners launch free open-source tool t... - Pluang",
"link":"https://news.google.com/rss/articles/CBMioAFBVV95cUxQcnN6TnZwcy1sTTljUDlrclo3YjdPeHhxTUQ0S2Q1UFR6S2huQkJUeWxyUkpnWTdCVS0zRDZFVEE0MTU4TGlvUEVyNlRtLTVoS3I0b1plOGVNZzNmclplcXBTZ1dwSmlaUkVyX3lVMFZNTGs5V3dzUV9ubVVjaWoyZW1FS2tGa0w2dy1Scjlsa2tNM1hoYXg0Z0VUZWd3Wm5i?oc=5",
"source":"Google News: cardano",
"published":1796059573,
"score":0.678,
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
"title":"Chainlink price: Strategic reserve adds 452,134 LINK in November - ad-hoc-news.de",
"link":"https://news.google.com/rss/articles/CBMiwwFBVV95cUxNM0plR1pHTDFTUHF1M1RZYk0tWk5VWnVxWEJLZWVsZEcwTnZldTV0RHhwSmRBU0VzaGxsQ25TR3diTFYyWThnUkVmNmkwcnpBeE9kVE1CbXdvazRfS0UxT1lMb2ZjMDNHQkRqbnZFTGdVY2RmaEJZWTNUbFZSV3hHWUZ3MWhnVGw3NjFIdHNBNFp5Sy1jVkpTaTVybktiZzE0SF9CYWZYaXgzZ0FSblZBYXpYZGppcGV5U1VwWmUyQmlCcjQ?oc=5",
"source":"Google News: chainlink",
"published":1796059572,
"score":0.362,
"coins":[
"LINK"
],
"count":2,
"sources":[
"Google News: chainlink"
],
"macro":false,
"big":false
},
{
"title":"How copper cables became a multibillion-dollar battleground for the future of AI",
"link":"https://www.marketwatch.com/story/how-copper-cables-became-a-multibillion-dollar-battleground-for-the-future-of-ai-81bdec7f?mod=mw_rss_topstories",
"source":"MarketWatch",
"published":1796059560,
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
"title":"BitMine Buys 7,640 ETH, Nears 5% Supply Goal as Chair Warns AI Could Break Encryption - BigGo Finance",
"link":"https://news.google.com/rss/articles/CBMidkFVX3lxTE84MDkxYjAyQ1VueEhXbkV2Mnc2aE1JSkpTN09VTnVhRTlNWkJiY09Sem84NXRFdEN2Zjk2eWZHR0xwM2dJZjU2TzFuMnFZd2tLZ19HbGg0aUJlMmZpM0JNNXJFSlAzb0tEZlI4eDlOdEtfSC1RQXc?oc=5",
"source":"Google News: ethereum",
"published":1796059500,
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
"title":"Important Cardano News and ADA Price Update: November 30 - CryptoPotato",
"link":"https://news.google.com/rss/articles/CBMiiAFBVV95cUxPYjVmeXkxMVBiaWx6RmdWZ2ZCbk9wclFhZlNCNm5ud2p3dFFhYnJvUGVnU2NJZ2ZhVW1YQzdWSExUNDNWdGdJMHF2dzZUd01RUW5pQlIwbUw5bUhxVkMxQmhfNWYwaFA3N2hPQVE4OFdNZEdLbmQycGowdzdlVTgyVVRKRDYzT3Vr?oc=5",
"source":"Google News: cardano",
"published":1796059380,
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
"title":"Solana braces for December 2026 token unlocks led by TRUMP, PUMP and WET - Crypto Briefing",
"link":"https://news.google.com/rss/articles/CBMigwFBVV95cUxQc3pjRC05a3YtY1cyNVNtdDVlZklzVTlQTDZSVGo3b3AwMGdrQ2lMcjc1ZGdRRTBNeWRWNVo0eEZoZnFreUZVc3ZDSG9IZUJoNjJrOGx5VmkyN2I1VG9FMFFXNXFGLTlmalA4a25xWTI2eW5LandPcGxnRkh5WVphNmZTbw?oc=5",
"source":"Google News: solana",
"published":1796059321,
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
"title":"XRP Slips As Ripple Set To Release 1bn Tokens From Escrow - MarketForces Africa",
"link":"https://news.google.com/rss/articles/CBMijAFBVV95cUxPOVNCLVdwT3BnVEFvc2kxUG0xWGJzZTVMa0hidXZ3MG5Hc3pLWTNONHd1RVVraDF6akFyNGdqWGxZT09tQVpQNTZGZWhmNGFKSGJvQWVxR2ttaWhqRl9oR3FfZlhhT2JMSDZwaVBiellNQWg5cFlBR0QxZnZhbnBCSXllR09nTTdva1ZGWA?oc=5",
"source":"Google News: XRP",
"published":1796059282,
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
"title":"World Liberty-Linked Wallets Sell $8.4M in Wrapped Ether and SOL",
"link":"https://thedefiant.io/news/defi/world-liberty-linked-wallets-sell-8-4m-in-wrapped-ether-and-sol",
"source":"The Defiant",
"published":1796058974,
"score":0.0,
"coins":[
"ETH",
"SOL"
],
"count":3,
"sources":[
"Google News: solana",
"The Defiant"
],
"macro":false,
"big":false
},
{
"title":"Trump-Linked WLFI Hits Record Low, Down 71% in a Week",
"link":"https://thedefiant.io/news/markets/trump-linked-wlfi-hits-record-low-down-71-in-a-week",
"source":"The Defiant",
"published":1796058913,
"score":0.075,
"coins":[
"BTC",
"ETH"
],
"count":1,
"sources":[
"The Defiant"
],
"macro":false,
"big":false
},
{
"title":"Pump.fun app overtakes FOMO in trading terminal volume as Solana activity shrinks - Crypto Briefing",
"link":"https://news.google.com/rss/articles/CBMieEFVX3lxTE01VTY3b0hBTDhGQXNTV1lBaVptZjN1cDZUVjZkVmw0ektrZ3M5dUFDZkdtNTVmUE5KUnk1cGhwUVUwZjE3YWJNT2h5bkJQbnRuN0NMamJkSW9nM2xJcFJiczR3cEx4RU5VMGlTSDc0N2JzY21rWUNfNA?oc=5",
"source":"Google News: solana",
"published":1796058869,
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
"title":"Ripple’s RLUSD vs Trump’s USD1: Which Stablecoin Is Safer for 2027? - 24/7 Wall St.",
"link":"https://news.google.com/rss/articles/CBMivwFBVV95cUxQal9VclhfN3Y4emVWcDFhYndxNUVXYnZXWlFpclhIeS1va2d4XzlZMkFMQk9wdWw3bFJDVlZiSUVGT0JyRkNTRmxzWEpkbE1RT3FodmZudkZqRTI3NzFFTjJlSGpCTUt1VElvcmVET21rOFVIR1NKY2JkVVA5M2tzQ3NmSEptRTFKcjFDbC1MWkZGZVljRVpWNjRzd0tXYWUtVGxwZE9GUkhZemhKNnBWbVRfdkM0S182a0pxY2hpYw?oc=5",
"source":"Google News: XRP",
"published":1796058780,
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
"title":"Bitcoin misses tech rally as Anthropic reclaims $100 - TradingView",
"link":"https://news.google.com/rss/articles/CBMitgFBVV95cUxOdmZ2UXNub1BvZHVxaGhiVkxQS2VMTHI3eThwUXl0djhuT05JLXFPVTByVjh4VkR2Yzl3NTUwdHhqdkVPcTV5UDJoUHk1OENiVlFWcFUzbE8xMkpZS1E2UUJQekJXVTFlYzVHQnJ0MlFaa3h6N3NrYk1ENlRpYzFHN0hfSGhFYVp4ODVIWEp0cmE3QzBuaXNWQTk0V2Q1TGVjUXZMY01kNmJLOWdVczREckU3STBMZw?oc=5",
"source":"Google News: bitcoin",
"published":1796058752,
"score":0.761,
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
"title":"House Democrats Plan Bill to Ban President, Lawmakers and Justices From Prediction Markets",
"link":"https://decrypt.co/384257/house-democrats-plan-bill-to-ban-president-lawmakers-and-justices-from-prediction-markets",
"source":"Decrypt",
"published":1796058718,
"score":-0.762,
"coins":[],
"count":1,
"sources":[
"Decrypt"
],
"macro":false,
"big":true
},
{
"title":"These AI stocks have risen the most since ChatGPT’s launch four years ago",
"link":"https://www.marketwatch.com/story/these-ai-stocks-have-risen-the-most-since-chatgpts-launch-four-years-ago-2ae0fb94?mod=mw_rss_topstories",
"source":"MarketWatch",
"published":1796058660,
"score":0.245,
"coins":[],
"count":1,
"sources":[
"MarketWatch"
],
"macro":false,
"big":false
},
{
"title":"Digital Chamber Spends $261,229 Lobbying Amid Bitcoin Reserve Push - Legis1",
"link":"https://news.google.com/rss/articles/CBMifkFVX3lxTE1KSnRqYnBSOXNObDB5OERxaTdURzJHU180Z3pLYXlzMWJWekVPb1FUeG11alVOallJQkpka0FWc0dFQWtxS0pUUWE4dURfRXk1U0pfdkdUOGZSUmx5YTZfU3BxTGF6LVc5ZEFxRjZ1M1FzQ3p0WDdXQTlFMUVkQQ?oc=5",
"source":"Google News: bitcoin",
"published":1796058557,
"score":0.422,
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
"title":"China to Require Licenses for Some Legged Robot Exports",
"link":"https://thedefiant.io/frontier/technology/china-to-require-licenses-for-some-legged-robot-exports",
"source":"The Defiant",
"published":1796058523,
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
"title":"104.60: US Dollar extends rally as markets price in further Fed tightening - www.tmgm.com",
"link":"https://news.google.com/rss/articles/CBMi2AFBVV95cUxOZmphMWZzRk9qc3lDY0IxcVBxVVFVSHBhNHpJQjg4YklDQ0pQME5PWFgwdklRNG81RFpGNXd1aUZDbDZSOGF6OWwydGhDZHp3RUxCMWZfSGFidkc2ejNDRW9sbDg0X2tidkRBNjA2cVdHRmVWbnQyRzNsNkhxeUczaVZ1YXZNSWdtbjFxX2cwQUhrX3lXT2tuUlJ2eW9Wc09QOHFfalM5aC15Y1lKc0tweWNQQTdZMGNKNlU1OUV4bHlCNmlSUGdmUm1sU3NfU3c3anp2bHMzb0M?oc=5",
"source":"Google News: Fed rate",
"published":1796058417,
"score":0.782,
"coins":[],
"count":1,
"sources":[
"Google News: Fed rate"
],
"macro":true,
"big":false
},
{
"title":"XRP wallets are safe from AI-driven RSA crack r... - Pluang",
"link":"https://news.google.com/rss/articles/CBMiqAFBVV95cUxQUGxxVkFzdU9ZLUV3X0FyNENNbDVKU0MtRkpoY0lVa2dxU0NqWjYzM1VETVNrU0hFM0NZYUFfcW5XYng2REpNNnlFUDJLNFpaR2xHSUxqSlpTR1hkZklOSTVjZ2lvRXBldTFMNm51OEtvV0ZrSndGN2JzUS12MS04RnA4bkNNOE5NNzZKSHlEa1dySE5uMk9qdi1kZ3ZBR3FnNnRwRFFOczA?oc=5",
"source":"Google News: XRP",
"published":1796058367,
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
"title":"Why stock-market jitters may not stop Fed rate hikes - Mezha.net",
"link":"https://news.google.com/rss/articles/CBMiiwFBVV95cUxQR3RHVHl6RjlyenNmSHFWWUxDZE9fem53anlXUjVPam5PQzN0SUw4cjRBQmRQMEhQZ2RLSi1QQTYyNk5JTEZ3SDhvRWFGcTZpYV9HaFBGWXA4YlloN3FxSGk5aHRDZnRHUUVMWkVwZnlmTHpub29jMV9MdzhKcmJHdVVGNWZOX01zUjQw?oc=5",
"source":"Google News: Fed rate",
"published":1796058266,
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
"title":"Punchbowl News to host three lawmakers for crypto policy talk - Crypto Briefing",
"link":"https://news.google.com/rss/articles/CBMigwFBVV95cUxQaHVFODU2RkpSODRlUnNIMjA0Nm9rRjNCc1hFcFBTZnBnLTdfZUlzdnFhU1JWbi1pYVkzcUtNSmRHN25HQmF6WGdTdklMX1FHWERWT0otLV9zNjk2Z2xSSEJIUHAtY0pyTVVvVUZCRDZDUG1DTEZZTlpGUHdwN3VfQkd4Zw?oc=5",
"source":"Google News: crypto regulation",
"published":1796058174,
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
"title":"Quantum-resistant signatures for bitcoin wallets proposed by Localhost",
"link":"https://www.coindesk.com/markets/2026/11/30/do-not-publish-quantum-resistant-signatures-for-bitcoin-wallets-proposed-by-localhost",
"source":"CoinDesk",
"published":1796058135,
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
"title":"Bitcoin quantum defense proposal aims to preserve wallet features - CoinDesk",
"link":"https://news.google.com/rss/articles/CBMiyAFBVV95cUxNOHVrRmxIM3VhdFJWTFNUa2VyVDlzLVdCX3NfMzdHdzZwWkxRR1pJYkZvUXRfQllqRzRkNFMybXk1TjlBSXlkMEppYlV6YjBETkpodmVjOXRlTE9qYy1wbEk0YlZEczNVRHdaN0EydTVUX29yNFFINm9kTWY4cVZGNWE2THBqeVZlcVBIdFFidENrZUEtNkxKSERtZ09iazV1MUNIQVU5ZzlySF9fdUswNEw0UTBFTkxUdjlQU05fMFN5OFJNMjREag?oc=5",
"source":"Google News: bitcoin",
"published":1796058135,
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
"title":"Google to Add Separate AI Training Opt-Out for Search",
"link":"https://thedefiant.io/frontier/ai/google-to-add-separate-ai-training-opt-out-for-search",
"source":"The Defiant",
"published":1796058085,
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
"title":"These were the worst-performing stocks during a November marked by market mood swings",
"link":"https://www.marketwatch.com/story/these-were-the-worst-performing-stocks-during-a-november-marked-by-market-mood-swings-31df505f?mod=mw_rss_topstories",
"source":"MarketWatch",
"published":1796058000,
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
"title":"AI Is Forcing Ethereum To Rethink Its Security Roadmap - Forbes",
"link":"https://news.google.com/rss/articles/CBMirwFBVV95cUxQbFByZ3l1OGZrZ2xVQUFfQ2xUYmRFVmc1RXpYbDFKbEhlOUlZYXpScEk1YUg2RUo2a29rZG80WkpBSDM5MWFiY3RPam1jY0QtMjVTNnlkNnJHS2lHY3kybEZKUnJackQ0aTlsWmhQS0RfUHZqb0V3M3htSmVUaDFzbGczcFJOdHNiN1NDT1R5N2QyWnFvbmN3aVl3c1RaTkVRT3ZjLU9CTXVHRzl6QVY0?oc=5",
"source":"Google News: ethereum",
"published":1796058000,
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
"title":"Charles Hoskinson Warns of the 'Mother of All Investigations' as ADA Sits Near $0.14 - CryptoDaily",
"link":"https://news.google.com/rss/articles/CBMitgFBVV95cUxQOHF0bUxGd1lxZGVBdzktSU1uZ1Z5U2JUWV8wdThWMkJWNTZzS2NNb19OLXRpT1BLVGlLMFgzR2x0SFozSG9uVnpQb0J4SDlfU2xKSWdJQ0xqbWVHVExjM1Z6VXpiS0lVZTZtdi1ka0Y0VTJEaDJnOEViZEkwM2pGWkJ4eTVMUmkxdFBubmswREt3Xy1oa0NxLS1oUkpxdDNranJZTlNJamFGbEJLNkU4LUdTeXI0Zw?oc=5",
"source":"Google News: cardano",
"published":1796058000,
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
"title":"How much further can the US Dollar rally as Fed rate hike bets persist? - FXStreet",
"link":"https://news.google.com/rss/articles/CBMitgFBVV95cUxON0dKY2VDUEUydERKcnA3dFpRektvZG5vNTZkMTFpODdsSWh4NWZzZVRjcTU4d3dCRGZfSk1fSHBUZF9oS3BaYXlJU25mREtUdnFxTXUxdGhYbUVDNTJIZE9pdjJUUGl4WERudFNrdlBreDhpQ2NLaTNXZlg4NWhhN3FvSGhlTmFRQTk0UXZXOWtIc0NsVVNaaG9ZNWVEREVBcFVJSmZVXzlnZkdwTG5KS1Rvek42QQ?oc=5",
"source":"Google News: Fed rate",
"published":1796057903,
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
"title":"Cardano partners launch free MiCA whitepaper editor for crypto projects - Crypto Briefing",
"link":"https://news.google.com/rss/articles/CBMicEFVX3lxTFAxdXpsTmFfbENKLVJoX1hlODFwRlFPa0JYSkVDODBOdHJ0QWw5V1NkYk9WeTlCRlRQenEtdGN1S2NWSDMxNHk0eTNiRVlmTS14cDNMa01MZ3YwcU1RVEJmXzktM1NKeG5GU2VhNmhjQ0E?oc=5",
"source":"Google News: cardano",
"published":1796057902,
"score":0.55,
"coins":[
"ADA"
],
"count":2,
"sources":[
"Google News: cardano",
"Google News: crypto regulation"
],
"macro":false,
"big":false
},
{
"title":"CryptoQuant data shows Bitcoin whales buying into a 29.5% drawdown - Crypto Briefing",
"link":"https://news.google.com/rss/articles/CBMigAFBVV95cUxOUTl3VVBfd29ZSDc4ckVYUTNsR1VhZjEzVlpIOXJyVjNnR0dQSlJfb2xOa0hIRDhUQWtOZFdtd2VaN3RyZV93U1hoV1VQNTlmcFE2MTdMRzVLOFFKNEk1dkE2NFExb3JtdjZlbEpCa2U3Rnhld2sxSFoxdDdnZFV2MA?oc=5",
"source":"Google News: bitcoin",
"published":1796057856,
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
"title":"What a wobbling stock market means for Fed rate hikes - Axios",
"link":"https://news.google.com/rss/articles/CBMibkFVX3lxTE93LXpIZXNsclZ1UlpwN251b1FzdDZuMHZrWXV0ZUlzV0hWU0c4ZUFGamhVWW5nczREM2lvbWp5U1dXM2M5MUFhaVVnWnNBamc4Q2V4VkFQMkdOTVRhNEoyYzBxb0lpRW0zYjliMEJn?oc=5",
"source":"Google News: Fed rate",
"published":1796057791,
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
"title":"Jensen Huang’s Comeback Took 11 Days. The Groundwork Took 33 Years - Inc.com",
"link":"https://news.google.com/rss/articles/CBMikAFBVV95cUxNVHFMTmxnMG41SEZoRDJjWE9TdF9MTXBxeEVHODl4RGE4UkltSWtFY1hMZVREZjBCSW5SNV9lbzVDLVFlbVc1U3ptZVhvVUw0RlBDTUt2WjNfQTNNLU9PX3RNbWc1OUVHemhUZ2dRVnE1OEFHV2RCVlRmNXBzS2djWE9PODhIX0loaC1QREdxLVY?oc=5",
"source":"Google News: Nvidia",
"published":1796057696,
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
"title":"Ethereum Price Slides To $1,630 Amid Ongoing ETF Withdrawals - MarketForces Africa",
"link":"https://news.google.com/rss/articles/CBMijgFBVV95cUxNVFVGaWFtYWp4aC1pTEp0Z1Z2SXZZRVNlQmJlNlVLZEwxZ2lMX3VBbS13clBZaDZDQmhfbWcyTTlYd0xlM3lvQ1k1aDQwTkJhX3lSTXA3eVRYSGRuM1VHS3ZYZ0VtOHJ5Qlo3MzVWTVhfMDY3alAxRldjcnJ2VTk4TC05aTdya3E2UVZFaDJR?oc=5",
"source":"Google News: ethereum",
"published":1796057612,
"score":-0.537,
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
"title":"Market expert analyzes Nvidia, Anthropic stock performance - Fox Business",
"link":"https://news.google.com/rss/articles/CBMiW0FVX3lxTE4wZ1dlbmRTNS1KLWFDdUVNWGE3dmJkLXlmXzJ4MzN5a3hYWXM4WUl4enJKdV9vVzBsYWltR0hnVVFRUVpnRjRWSXdEcl81Y01Sa2FaVks4OTVYTWM?oc=5",
"source":"Google News: Nvidia",
"published":1796057531,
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
"title":"U.S. Debt Refinancing Wall Raises Stakes for the Fed's Inflation Fight - StoneX",
"link":"https://news.google.com/rss/articles/CBMirAFBVV95cUxQMlpIS0hWVGctLTlzRzJUT2tXUGpnT1lKOUhrUHdoNUFXV0UteEZfS3lHODc2U25DS2YzVGx4NDdVQVk0OGo3YXkwRkNHcnlpaGlHZTZUQXhWQ1pjZ0ptWVp6VDVyWXVzZWJVbGphOGk0X1U2bzF3RmlqVDYxVUx3c0tGMEVYLTVzV1FDSmdQSC1yVlI1NEFfMDNETnNERzBWVVBxRFJCUWdEVXkx?oc=5",
"source":"Google News: Fed rate",
"published":1796057528,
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
"title":"Trump-backed World Liberty owed $100 million to a pool where it held 54% of deposits",
"link":"https://www.coindesk.com/markets/2026/11/30/trump-backed-world-liberty-owed-usd100-million-to-a-pool-where-it-held-54-of-deposits",
"source":"CoinDesk",
"published":1796057400,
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
"title":"Fed Expected To Continue Raising Rates, Shining Spotlight On Xtrackers’ T-Bill ETF TRSY - Benzinga",
"link":"https://news.google.com/rss/articles/CBMi4AFBVV95cUxNTWtuSnAxcjhPazJCdGN4XzZBZnRMSDNXV0I4blhISTdnbUttdnB0Zkx6WnZFTUpGS2FOTFFFZmZjZVZrLTdveWdPdWJGRUtGUEtJNENkcWY5TFg2OUFsV0VYWnBybXAyejVfaHdjM01ZMzZ4N0lZdFJOX2p3elo1clhjZFpFenZfSTByTWxOdlNXV2RzQkJGaDdDeWtKMEUybUxvTEwwaFJLSEE4WGRpbFF0c2dOTzJZbUF6R2FYcWxPbU14R1RmazdhajRiT2U0OVk0SFhGbDlILVVfazZlRg?oc=5",
"source":"Google News: Fed rate",
"published":1796057384,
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
"title":"What Bitcoin Did the Last Time It Fell Below $60,000 - 24/7 Wall St.",
"link":"https://news.google.com/rss/articles/CBMirgFBVV95cUxOVE1KaDB5bEtsZUxvbjNtSmpJakpLSGw3OTN3X241S205YVEzYTRLM1NjMk9Wdkw2VzJia2djRzJoTjVPQUhjeU1HdTZPeVNOZUVlbTJNelJoYTk4ZXJOZFhXcV9tNjVJazlhQm9jcFI1YXo4VDVFUVFVTmcyZ3dBdDlSaXF1WXdkSWZBNWk2a1VyOGZrWkdEN2VFUDc2UFZxMDg0VWN3cFJPMmtUNmc?oc=5",
"source":"Google News: bitcoin",
"published":1796057340,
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
"title":"Galaxy Digital leads $103 million deal to help unfreeze Sky's stUSDS lending pool",
"link":"https://www.coindesk.com/business/2026/11/30/galaxy-digital-leads-usd103-million-deal-to-help-unfreeze-sky-s-stusds-lending-pool",
"source":"CoinDesk",
"published":1796057232,
"score":0.0,
"coins":[],
"count":2,
"sources":[
"CoinDesk",
"Google News: ethereum"
],
"macro":false,
"big":false
},
{
"title":"A $36 Billion Black Hole for Crypto Firms With No Easy Way Out - Bloomberg",
"link":"https://news.google.com/rss/articles/CBMisgFBVV95cUxOTzJWYnVKRTVreU85OHJEN2xtRndFWFdCd0lLS1ozU0RmVnMzMWJWZy1fOHRrSUFfa3R5TVE5Y2FTeTBCZmVMS0VOaFVnRHhRNWZlWk9Db3BJTnZkZ0FvN3E0VGlfWURBMzc5YnFvZlhBRXAtUGU4MGhjWEtERzJLbF9sb0haVWRKN0wtLWF0cnlGWXhVbUV0VDEzckFDYTlla2xoUDdMeTlQM0JiS3picmVB?oc=5",
"source":"Google News: bitcoin",
"published":1796057143,
"score":0.0,
"coins":[],
"count":1,
"sources":[
"Google News: bitcoin"
],
"macro":false,
"big":false
},
{
"title":"Nvidia Strengthens Export Controls Before Congressional Grilling - Investor's Business Daily",
"link":"https://news.google.com/rss/articles/CBMimAFBVV95cUxQdHhhRzdqVUN6ci0tTzRneWZnNWlFN1AxNmctMmhXcFZ6Z1BkMUlBYTYwQThYdEI4N3RLNEVuamZCUGRtVWVfMVprWlZoRW9vS19hVDJtVnF6MlFLd1lnSExOQUtuVWJTaGlNeXlCc2tIeExQOWkzTDNHWXFWTUo5OU1kaFRwM245RFpGaFNwNGdYdEZNa2QwRQ?oc=5",
"source":"Google News: Nvidia",
"published":1796057100,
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
"title":"This is how the AI boom could end badly",
"link":"https://www.marketwatch.com/story/this-is-how-the-ai-boom-could-end-badly-03e932dd?mod=mw_rss_topstories",
"source":"MarketWatch",
"published":1796057040,
"score":-0.1,
"coins":[],
"count":1,
"sources":[
"MarketWatch"
],
"macro":false,
"big":false
},
{
"title":"Dogecoin Hits Four-Year Low Near $0.05 - Wisevoter",
"link":"https://news.google.com/rss/articles/CBMiekFVX3lxTE9feERBYnhBVGlMMUlJSGpWZWdaRjUwOUtZXzlUY1pwcXEtQWwxbHQzQlFWNUtSTm9UT005c3lYMHhCUW1lUDBWc3dFN2lZRHVCalpiMXRXLXdmQXNJbDY4OUI5ajN2OGVKUk0wb3ZOeXdWd002R1hlZWVR?oc=5",
"source":"Google News: dogecoin",
"published":1796057037,
"score":0.0,
"coins":[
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
"title":"Extended’s XTEN Debuts Near 13 Cents in Spot Trading",
"link":"https://thedefiant.io/news/tokens/extended-s-xten-debuts-near-13-cents-in-spot-trading",
"source":"The Defiant",
"published":1796056929,
"score":0.124,
"coins":[],
"count":1,
"sources":[
"The Defiant"
],
"macro":false,
"big":false
},
{
"title":"Nvidia CEO Jensen Huang heads to Capitol Hill as chipmaker faces scrutiny over China - Fox Business",
"link":"https://news.google.com/rss/articles/CBMivAFBVV95cUxNajV0VFgtT2VxNjJqTmFGbzFjYzZ6UjlsMXNNYVlPU0pfMlUtaWZRVExxNGIteGxOS1hvRkY5am1BNEVmQ2ppa0JBUXQ3QUh0c1lvbVUwTWh0YUdZWmFyZ0U5WGRtN042T0t3bmxSVFdDM0VyVGFuNnNta3lWU3FxT2FOWGplclAxWXlLbTlVNWZxcVpwSVpIM2l5S1Q4dHFodG83bkFrdXdLNWxxb3Nqb005LWxNMFhjbHlkNdIBwgFBVV95cUxPdXAtaEoxeU53UzY1Tmo5ZlNiczZfM0hRWUJsT3pUeHlKb2o1ejdjUUNOOEZoeEhYbXBGaWFqZEJtakY4M2ZXQnlmazFrU3Z6aU5zTWh2UGdaamRjR2dNaWN2QVB0OTlraGxPNV81a1hkeG9yd2l1UlA5SjVsUkRGQjlIU2tlaW45WV9MakxsRUJISDhmMlV5bEY2S2RycTFzY3VKNWZWakU0OTc1a3Q5enVwdllCMEJnVHBGU0I0ZVRaQQ?oc=5",
"source":"Google News: Nvidia",
"published":1796056920,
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
"title":"Ripple targets $900 million revenue run rate while XRP keeps sliding - Crypto Briefing",
"link":"https://news.google.com/rss/articles/CBMic0FVX3lxTE50Y2E1amw2aVJjUmN3LVZOeE5Db0ZvRi1KeVktUktpMW9YcFBoRUxTZUQzbmU5ZEFjd1VnWU5zVW5LQ3hTakVEcVN4d0h4TmItWnpLLXFvRXRDaHlEdE9DMFAxM1Y1aEdLZEZQbm1WalFYZFU?oc=5",
"source":"Google News: XRP",
"published":1796056911,
"score":0.0,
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
"title":"Bitcoin Enters Week on Extended Pullback by ETFs -- Market Talk - Moomoo",
"link":"https://news.google.com/rss/articles/CBMipwFBVV95cUxNWDBHMk5FRldMbHdIaGVrdGNWd291RHU1V3lxT0J3d1hTQTJuTEhYNmtTMGxhcm16bDNlMmdhX0EtTk5JeTF0R3k4ZjB4WFpBX1IwSmFWQm9wdUNYbDI4V2Rlc2ZlTVRKeEFhamdDUHc4eGlhVGZ6a0NQMkpwczNIejczcEVFcWJfbGRTMjg1QUxja1JNWUxGbDVYcUJfSEhTUURlY0tLRQ?oc=5",
"source":"Google News: bitcoin",
"published":1796056899,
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
"title":"Nvidia Filing Confirms Huang’s Return to CEO and Board Roles",
"link":"https://thedefiant.io/frontier/ai/nvidia-filing-confirms-huang-s-return-to-ceo-and-board-roles",
"source":"The Defiant",
"published":1796056879,
"score":-0.245,
"coins":[],
"count":1,
"sources":[
"The Defiant"
],
"macro":false,
"big":false
},
{
"title":"BitMine Adds 7,640 ETH as Tom Lee Says AI Encryption Fears Will Speed Tokenization - CryptoPotato",
"link":"https://news.google.com/rss/articles/CBMiqwFBVV95cUxNQ2MwUEkwTFdBcmhHeEptMDRHS2pxZjQ1NmtxR1Y1UXJ6aGdDWTJvWmRMQk1Yc1VZR3VPcFAtcHk1SUNsRnpkXzd4NXByUnFYUERVRE5yV1JsdF9rLVk0MDZMVHNiVUFpSU1JNWJjemVINnFfbnRyTFUwOG5TcDZZZ2g3eFk1RXNtN21fTEo1cGVUem9CMlRyVTU5OE9JUm1zSUk1T1EtSEZjRTg?oc=5",
"source":"Google News: ethereum",
"published":1796056860,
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
"title":"Russia Sets Crypto Curbs for 'Unfriendly' Nonresidents",
"link":"https://thedefiant.io/converge/regulation/russia-sets-crypto-curbs-for-unfriendly-nonresidents",
"source":"The Defiant",
"published":1796056844,
"score":0.037,
"coins":[],
"count":2,
"sources":[
"Google News: crypto regulation",
"The Defiant"
],
"macro":false,
"big":false
},
{
"title":"Ghana Cuts Bank and Wallet Limits After Cyberattacks",
"link":"https://thedefiant.io/frontier/ai/ghana-cuts-bank-and-wallet-limits-after-cyberattacks",
"source":"The Defiant",
"published":1796056824,
"score":0.149,
"coins":[],
"count":1,
"sources":[
"The Defiant"
],
"macro":false,
"big":false
},
{
"title":"Anthropic’s impending cryptanalysis discovery threatens Bitcoin’s quantum-proof future – reports",
"link":"https://cryptoslate.com/bitcoins-quantum-proof-future-could-be-challenged-within-hours-by-a-new-anthropic-discovery/",
"source":"CryptoSlate",
"published":1796056821,
"score":0.0,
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
"title":"Chainlink tests $9 after a bruising November. What’s next? - Crypto News",
"link":"https://news.google.com/rss/articles/CBMickFVX3lxTE9VcFkwTU44TGFUdmlFaTFMRFc4Y19xTWRuV0RuNEFwdEpzVjE4UFpjTUR1RWRQYVJGWHVKSmpLSEZGOUJwcEZEX1hZZDY4dVBoMDhhR1JCRDNkbDBiVUxiUVNPSy1jc2JiQnI3b20tVXc4dw?oc=5",
"source":"Google News: chainlink",
"published":1796056785,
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
"title":"ETF Investors Pull $5.8 Billion, Long-Term Holders Capitulate as Bitcoin Stalls Below $60K - Finance Magnates",
"link":"https://news.google.com/rss/articles/CBMixwFBVV95cUxQOWF1RmVGS2I2cktZcU5PYm9JT19UQm00cXczLXo4d1ZyUHRiVjVuVV9KUHlieDNFdHBKSmZDdUo5d1RTeWlRRmpVVFNMeEhWSGNKVU9Oa2NTT21HUFVyVG9iVEJHeUNKMXVydkoyYXMtT2dmOFFLY05EYzFUYkUzNzd1bl9LOTFGR2pvNjZ3YWdxMkcxLWVhTmVLZHlPbDhBRGcza2pFOW9BeUFhalJ3S0hNWFcyeFdvNXNBd3ZlVE93TG9xY2tN?oc=5",
"source":"Google News: bitcoin",
"published":1796056740,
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
"title":"Ethereum Holders Pass 215M While Price Lags Cost Basis - TradingView",
"link":"https://news.google.com/rss/articles/CBMitAFBVV95cUxOb05ScVpseXdBTkxESFlLOTFwNGdqRjFVbmJKNUhtcDF4Y0hxcF8tck1IbXRJN0RYdXpJRmppQXQwdGRfY2xSS3NmZEhGQmFYVHB3NFRkNThOc2liN1JyRTZEZDNSeFl3b2VRUjlUQTNBZ1BudzJjT1AxM3JnYjl0c3JFTEdRZmZEdHp1WVcxUVdaZ01TR1pQTzRZSjhTd09GUVJlVGhJdUQ5Qkd0Zkw4algtdE0?oc=5",
"source":"Google News: ethereum",
"published":1796056680,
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
"title":"3 Reasons XRP Could Bounce Back in 2027 - The Motley Fool",
"link":"https://news.google.com/rss/articles/CBMiigFBVV95cUxPd3FoTkRqbW5KOUNpYjFQanlxZmdOT1ZIamVKa09nWHo1T3owU2J2a2tVaS1XSzByamQ0YXR3QUdMOWJlclFVcmNpc0dUOS1ZNG1CaFp4cTJVbUZtZ3Vka2JLVEZLSFdhU0hTLUgyV1dzOHkyUmxZbGN5VXBZZ3ZMeXhnVVFtR3N6cUE?oc=5",
"source":"Google News: XRP",
"published":1796056622,
"score":0.0,
"coins":[
"XRP"
],
"count":5,
"sources":[
"Google News: XRP"
],
"macro":false,
"big":false
},
{
"title":"Anthropic’s Rumored Crypto Breakthrough Is Real, But Bitcoin Is Safe, Cryptographer Says",
"link":"https://decrypt.co/384254/anthropic-crypto-breakthrough-real-bitcoin-safe-cryptography",
"source":"Decrypt",
"published":1796056587,
"score":0.0,
"coins":[
"BTC",
"ETH"
],
"count":2,
"sources":[
"Decrypt",
"Google News: bitcoin"
],
"macro":false,
"big":false
},
{
"title":"LayerZero Sets 10 Trading Venues for Zero’s Debut",
"link":"https://thedefiant.io/news/blockchains/layerzero-sets-10-trading-venues-for-zero-s-debut",
"source":"The Defiant",
"published":1796056555,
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
"title":"Dolomite’s $105 Million USD1 Pool Remains Nearly Dry",
"link":"https://thedefiant.io/news/defi/dolomite-s-105-million-usd1-pool-remains-nearly-dry",
"source":"The Defiant",
"published":1796056513,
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
"title":"XRP Faces $1 Test as Analyst Warns Token Could Mirror Cardano's Slide - BigGo Finance",
"link":"https://news.google.com/rss/articles/CBMidkFVX3lxTFBrUFFUQkhUOHNjaGdBeDVpNkpEZXFWaDNOR0ZVbGlKY0JDeUkwbHBRVWd2dXluM0xNTEpWTkoxWHphWG81ZmJpcjVPUEltY2R0NGdqRk9lWkZWQ0MtZ1E4Ql9RLXIxekVfUFVFdkRseWtkNjAwMVE?oc=5",
"source":"Google News: XRP",
"published":1796056500,
"score":-0.482,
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
"title":"US Treasury yields mixed as investors await November jobs report and key economic data ahead of Fed rate decision | Hindustan Times - Hindustan Times",
"link":"https://news.google.com/rss/articles/CBMikgJBVV95cUxOZGpiRHBBUnZBUTZjaFpSLWRvYUpBSnVONDB0c3g0QlFCMFJWZ3Q5M1R4M2hibnFWaDR0cVl2S0hhdHJCZnJQelo0VWFqQ1pIZVcxSV9Za29zbTlvZWNmSExNT3owc1NuWWN5VEVJYzNsOTJMUG1wTzFKMmY4a282QzRKZE5QVTRJQXIxZU45cHZGUzVtU0N3SmpkUUFTQ1Z3TFpQUWotblJJYUptQmdqc0pOazUzRUpHX2NiQl9UeTM3Q1JOcUFmLVFKdF9CNXl5aFlMSWNaQzdLN250akNEdV9rSVM2Y0xOWS03ODJtRjBWMjJhcE03OU1JZ1RQc09hTHRwMzhKdHd2ZWhvNjl4SjZR0gGXAkFVX3lxTE81N2psQ3lmMTdEMEc5STNuaVllR3NfSmlXVHV3aFp6aHNad2JSMkc3S0RfTUdxTDNabkZRd2ZaRWJRV0YwSGdvdkp1bnNMQlhlaWtGSzlWRnVQdzcxM2xXN3RMVmJxNTlZVzRGOFRVTEdIejhISUJycUJEU1kyUUQyaUo5dWxUQ0pwZXN5WWpiSFRiWVEwUDk0eFBRTTE5Z1ZhcEV2MnJwUjBfdXVjMEgyYm0zUm1JVDlNSDdMX2pkLXVZcTltazlNZ2g2MHpPc05CdEtweUg2NkpiVG5URXdCQk1Idld5OWRrZjBFaEx0YXBKNi1VZk8zTlNWUFA2WGJYcTFyOUpiMG94ZHpOUm95UnlUVjF6Yw?oc=5",
"source":"Google News: Fed rate",
"published":1796056483,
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
"title":"India Names Aspora, Dodo Payments in Stablecoin Probe",
"link":"https://thedefiant.io/converge/regulation/india-names-aspora-dodo-payments-in-stablecoin-probe",
"source":"The Defiant",
"published":1796056321,
"score":-0.462,
"coins":[],
"count":1,
"sources":[
"The Defiant"
],
"macro":false,
"big":false
},
{
"title":"UK AI Advisers Warn AI Could Outrun Human Oversight",
"link":"https://thedefiant.io/frontier/ai/uk-ai-advisers-warn-ai-could-outrun-human-oversight",
"source":"The Defiant",
"published":1796056317,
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
"title":"Michael Saylor's Strategy buys $71.5M in bitcoin this week - Yahoo Finance UK",
"link":"https://news.google.com/rss/articles/CBMiqAFBVV95cUxPUF9XQ0MxSFQwanZSUGZ6dExVeWp5ZS1QNVc2b0tvYjREa3VvcmZTcXZVM3ZzT0hfYjBjUXhBdU9jMk1KaldlR1FRbnh6R3U5dl9HRzBYeUVmVDBFVEJ1Y194Sy1ObjFiY2lRcWs3QkRsY05ZaVMzTHBfNkdTamdBOUlYN0FlcmVheXExM0VSOHZBREdVQ0ZTU3d6cndKcjNidjZYOWI0djg?oc=5",
"source":"Google News: bitcoin",
"published":1796056295,
"score":0.482,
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
"title":"Galaxy-led investors agree to buy $103 million in SKY to replenish stUSDS pool",
"link":"https://www.theblock.co/news/defi/2026-11-30-galaxy-led-investors-agree-buy-103-million-sky-replenish-stusds-pool-448105",
"source":"The Block",
"published":1796056224,
"score":0.197,
"coins":[],
"count":1,
"sources":[
"The Block"
],
"macro":false,
"big":false
},
{
"title":"Bitcoin Can Bounce but $8B USDT Supply Drop Spells Trouble: CryptoQuant - Benzinga",
"link":"https://news.google.com/rss/articles/CBMiywFBVV95cUxQWGprNlpwWDE2R3EwTjJPVDlEUlJBam9kMVVtSWNET1prenRRY0tCVHNWV1NTV1N3N21McmFBald3YXczTk5zRmF6Skc1VHRkZzB0WTZGdkZUanczM0lKd096d1Q4eDNaNElPX21mUmFRVWpfS2hZam1aR181d3RKT0ViQ1JEbEctSEd4SEZXYXRMOThTTnVJRnQzdzVvNFJESUF5djU5WUFXSzNwYnpPMnh3Q0V5elV1ZUZORldGQ1U0RkY1YTRiVDlvYw?oc=5",
"source":"Google News: bitcoin",
"published":1796056207,
"score":-0.537,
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
"title":"BlackRock sells $325M in Bitcoin and $57M in Et... - Pluang",
"link":"https://news.google.com/rss/articles/CBMigAFBVV95cUxNWEpUSTFNbEU0UFo0Yng1WXREemk2VlpRLW9hWHlRTmU1YncySFJva0NiWGZqOXlUbWFlUGlWS2NrYy1XTWU3UEkwQmFfdW5zc2VVdV9OS0xSdlExUjJZMS1kajRKTFBtRm1fWGh0YkxNYnZreFkxc3d0Um5reFJETQ?oc=5",
"source":"Google News: ethereum",
"published":1796055958,
"score":0.0,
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
"title":"Bitcoin closes its worst month since 2022 as Trump's token sinks - Yahoo Finance",
"link":"https://news.google.com/rss/articles/CBMihgFBVV95cUxOTkFlaTlNclJqQ0Q1SW1RTzZLYmVZZlJvcTQ5WmI0cFk3cVFQTHZQMXRpMUdzdWZIYzNoQm1QTUhuNzlWQXVKU1FzTHFTVUlxRGlia01jUW9CWDZuOFRWVEIySFJMM1czNmozdDdQS0ZRNEtxd2M2WG4tejFpWWxkU3RPa2dsQQ?oc=5",
"source":"Google News: bitcoin",
"published":1796055923,
"score":-0.358,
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
"title":"Stock Market Today: Dow, S&P 500, and Nasdaq in Focus at the Opening Bell - 24/7 Wall St.",
"link":"https://news.google.com/rss/articles/CBMitgFBVV95cUxNbjVFWjZPU2lWNWlOODRYWDViVlhZRXBxZ2tuZjJPZEtYR1hDSmxOVTFvYWhraFAtY19LTl80RWhpMFpOWl9ZVFJJT3BoSm00eGJLb1N2RzR6VTZPZ0Y1aVVHUjVHSDh2NFlTcmJQa2dTT3ZZN2dGelduNkxUVE13dW40eEROUU1OTC1DLWVib2lobFJPZFFVY3hBMF9kU1ZlSFQzZU4wTS0yV1VBSHdtZEREWGtGQQ?oc=5",
"source":"Google News: Nvidia",
"published":1796055540,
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
"title":"Bitcoin, Ether, RSA Not Broken by Looming Anthropic Result, Cryptographer Says - unchainedcrypto.com",
"link":"https://news.google.com/rss/articles/CBMipwFBVV95cUxPaTRyX0ZIQmhXTUZzZ0pRX1BMa0t1S0pJTXVkazNmTWVOVTJBQmRfVmJjeU9PdXRoRzM3UWxWM2twTkFVbTZzMVZLanBUaHdMQ2FtRnRJSTRIODlYUWc1MVJDOGlNV21fY1JZYjZhTmVrUjBzZzRKUEE5ZnZqMzBfb0J0UExubXhxNUxETnJHWWI0OVZ1UTlTZFdRVzRsSDR3QzhVZTVGcw?oc=5",
"source":"Google News: bitcoin",
"published":1796055360,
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
"title":"Tiny Caribbean island considers $1B deal with Belgian Bitcoin tycoon - The Independent",
"link":"https://news.google.com/rss/articles/CBMipAFBVV95cUxNSU14ZVFYdzRTVUVwTFBRWE1iRnlkSHJ0SlFlWGxNazgzbGZqbTRlS2pVcWl6TTJ4Y1BscEdCU3h1aVBjRlVLNUNvNjdBYXpjY0w3dlRpWVgwYlVidmdUaDh3S204RGx0UDhLSWo2Wk5PYkplMlRXclFfdmlJNnVYcWdQVkdwQnp5NjRmZzY1OGk2WjhJc2hlQlZfczVkQmpyOVAyZg?oc=5",
"source":"Google News: bitcoin",
"published":1796055120,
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
"title":"Morgan Stanley adjusts its investment strategy for the semiconductor sector, replacing NVIDIA (NVDA.US) with Broadcom (AVGO.US) as its top pick. The $505 price target implies an upside potential of over 61%. - Moomoo",
"link":"https://news.google.com/rss/articles/CBMiuwFBVV95cUxQRm9sZVJRenhCN3lubnJPUE14UDZsNERIaTNrX1Q5ZDRxNUdnUlVUUTdxamY1NGx3ek5aaTJVLTZOMENObF95NS16ZnhVM0hwUDVzOEVoS19PMnZta3dIaVFBS1BqVkNkcVVVLXpOeWkzb2xUOE54UkxXV2JfaUlxR1hwS01jMWNYaV9zVVdMTnZuNEw4RFpOenRMSnJxalZXcEZoT2xQT3BNalFwcjdfNG5zcGgwUVc2TUtN?oc=5",
"source":"Google News: Nvidia",
"published":1796054977,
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
"title":"WhiteArmor claims Foxconn data theft, demands $15M in Bitcoin - Crypto News",
"link":"https://news.google.com/rss/articles/CBMiZEFVX3lxTE1CYWozb3FoMEV4a3E2cHpJdW5wUWlkcWJvSTdrYnlSalpsbm0yWG5seVQ2LTQ0NWU5aGNsQU1YcERFcHNuY2dTSzU2cVZHSmdsWEdvOXdCTmJVYzQyQXNuVV9vWG0?oc=5",
"source":"Google News: bitcoin",
"published":1796054798,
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
"title":"JUST IN: 🇺🇸 Coinbase CEO Brian Armstrong says Bitcoin may have bottomed and could reach $400,000 by 2030 👀 - Moomoo",
"link":"https://news.google.com/rss/articles/CBMisgFBVV95cUxNVVY3bWlPd2J1b1ZGZHN4LTRBd1V2SThSN2VlUkZfU1dkMTQtR281QXF1R3R3bmdrY0pzMW16Q2RZYTFXLW5USC1BWVY3Wk9EZXVacXB3ZUU1UVRNRjNWNnRtU1c3VGlFODZjNW9teGFacGdIMkNQY04zR0VkRXpJOWYyNVBOLVd0ekJzOWxLS210VlZvdDBxeWZUSzc2UWJGMTl2UjRabW13ZGNkMzRWcFp3?oc=5",
"source":"Google News: bitcoin",
"published":1796054723,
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
"title":"Nvidia Stock Is Getting Crushed. These 2 Numbers Say the Business Is Fine. - The Motley Fool",
"link":"https://news.google.com/rss/articles/CBMitgFBVV95cUxNcnVESVViMlprbk9MakNwSjRMUFpOc2plSWlGM0E1OFpGZDgzRk9RZk5UOUQ0Rk1WUlZKazZlWjNXNTZZY0ZFMWZvNXdvc0hUSDNFZXJfRDNVWkEyRzRzWlBSUzhkX1VKQ1ZRNmE2V3hnbEppcGsyNmQ3VVA4dkx3aGoxMXl6c1ZGR3lFZzNuT011Sk9kYWM2dG5NSlY4TzhuaDF5czJpYlFsU0g0X3dLbDBnQ3haQQ?oc=5",
"source":"Google News: Nvidia",
"published":1796054702,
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
"title":"Bitcoin vs Gold Outlook: BTC and XAU retreat amid overhanging macro uncertainty - FXStreet",
"link":"https://news.google.com/rss/articles/CBMi1AFBVV95cUxNbzQyeDdUXzE5ODR0c3NHYlNveVJ5OUVSa29JaDVEUmFfTS1CNWNJbFpsWW1PdkRULUlRTy1FMVAxUnlsMnNQcUlkcG1FQXkzVDN4LUNhQm9MTEZJN1Y3SGVyNmp3T3RsLU9semE4LWQzTzlWMFhqb1lGNUNvZklVYWllUWZOLXBQMkI1UVdXOS1SRndERGtpRlBjRktCQm9fbTJlN2hUN0gxa3dsdHdnQ3B3bjV5dHo5enNCY1JlQzJkWVg0Vl96eEd0Y2V1U242ZHUtNg?oc=5",
"source":"Google News: bitcoin",
"published":1796054594,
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
"title":"This AI Stock Has a Different Path to Doubling Than Nvidia - 24/7 Wall St.",
"link":"https://news.google.com/rss/articles/CBMipAFBVV95cUxNeXdGSzJQSjRhSkNwdWtabGFDOExYNzQ4OEMwX2V1eTFXRGhOeWtWSlR2amF1TFJlNkFtNmVfS3JncWR5ZklVUWFIY0QyZW9xN3E5SlJDZjlMei1pRWZWRXl5OWg4cjJaUmtsTExoR3kxZm9EX2RaUGpkM0NUNnFib2E5aUN0VFphSTgxMGxVZjNkaEZmdnlSLV9qdEpiQVNTX3haUg?oc=5",
"source":"Google News: Nvidia",
"published":1796054580,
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
"count":2,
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
"count":5,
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
"title":"Bitcoin: Boom or Bust - CNBC",
"link":"https://news.google.com/rss/articles/CBMiVEFVX3lxTE4ydGtxaEdsV2RRYUdSVlBGWWs4ZVlJdkxDNE5OenNrRnFsa3FZWmhvbUtZZUFBWURNRFVVckJyU2d2dEE2TUI2dzZTYVVpaVlnc2ZXeQ?oc=5",
"source":"Google News: bitcoin",
"published":1796054436,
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
"title":"Bitcoin Price Analysis: BTC Loses $60K as Weak Coinbase Premium Raises a Red Flag - CryptoPotato",
"link":"https://news.google.com/rss/articles/CBMiqAFBVV95cUxPdFVJQUJlOTdMV1duZVdQQzhuQ1R4bTVvbmdKLVBzQzIyMHE1cnJsY0g0VjlXcEJxdHZlbzUyc3A0dU9tRDI3SDk4TkhaRHJXazY0b2VVVzZUR25rVE5YbElMQzRKMUx3NE44elRLejMzeTJkSTBUQm1VWWdZaXNxWWhiSXF2NVhhZDhsR25ZbzFhbV8wcVc2a0hRcHBrVHczaE5XNFpQU2Q?oc=5",
"source":"Google News: bitcoin",
"published":1796054400,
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
"title":"NVIDIA Upgraded, Five Below Downgraded: Updated Rankings on Top Blue-Chip Stocks - InvestorPlace",
"link":"https://news.google.com/rss/articles/CBMiiwFBVV95cUxQUjYwSjZJSHQ2MzZxX1dFMkZVOTZjblIyY2lVYTZ4aXVfTHdkUUtFSm1OZjJtay1FUldRTzlJcW9JOF9oNEdCbVIwYnVWbVJmZVZYeUZPSUlQRDU1Z0ppUXVUQ0dscFF0YmVGYVNtQTJuc3B1YlVmZnpaajdUV1QybTNLSW1faXk5QjRj?oc=5",
"source":"Google News: Nvidia",
"published":1796054381,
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
"title":"Russia Restricts Crypto Purchases by Some Foreigners for Six Months - www.tokenpost.com",
"link":"https://news.google.com/rss/articles/CBMiW0FVX3lxTE5YVV9rdUxZRF9PYUFDY2hJbzRXLThzUjlfZWZLSW5NUk0zcWJUN2ladGJkZ0tsMjZ4bzd1WC1SeTZBUkJLV2k4U2x0SS1JT1FBOVJmVnBpeDF4TlU?oc=5",
"source":"Google News: crypto regulation",
"published":1796054356,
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
"count":2,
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
"title":"Taiwan’s Gigabyte says Nvidia server reportedly in China was shipped to Malaysia - Yahoo Finance",
"link":"https://news.google.com/rss/articles/CBMinwFBVV95cUxPcG9yMnYteHE1alliZHZLbTFNbHd4TXMzRnFtb2gxVUM4VUJ4d096X1V6cEJwNThGdXlhb2VmRzc2X050Y2FMekdaemZGbUFIVFBBTVBxLXp3S1JIRGY0ZmdXUnpjdndxcTh5LUpWVUxrenhTV0JsVUFISUR0Tzl6UXE1eGNxLTNiZHlpNGxwY2ppelJyVExtSTJ4dVVZT2M?oc=5",
"source":"Google News: Nvidia",
"published":1796053519,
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
"title":"Crypto Crash Is NOT What You Think... Ethereum Has Only Done This 4 Times (All 4 Were BOTTOMS) - Howl.Link",
"link":"https://news.google.com/rss/articles/CBMiO0FVX3lxTE9iNmN0RVBBYXhPQW9ZS2hnU0tMZ2doNmRZa2dSRXlHalR5Z3hISmFHNy1XT2t5VWxfcFFN?oc=5",
"source":"Google News: ethereum",
"published":1796053119,
"score":-0.929,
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
"title":"Ripple's RLUSD stablecoin circulation rises $39... - Pluang",
"link":"https://news.google.com/rss/articles/CBMikgFBVV95cUxQbzVnTTFRYm56RExma0FvYmEyV0pHM1NhRm42Z1ZzUWp0dkVwbWM1TC1SVTQ5ZDl4Q0lRX0hFbzFWcUVUdldibUx6blE0Yk1kaFNUc2lDbGdLX0FJOERodWQ1d01hR1JYcC0xQktjY3ZFSWR1QXktbnpQR3NIeXdrWkxkOHFkNzh6bXl4bWZ4N2U5Zw?oc=5",
"source":"Google News: XRP",
"published":1796053066,
"score":0.241,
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
"title":"A First for Malaysia: Bitcoin Investment Comes to Stock Brokerage Accounts - Koin Bülteni",
"link":"https://news.google.com/rss/articles/CBMisgFBVV95cUxPaXdoQWEzT1phaHdGWGRLLTVldWxMbGl6V0ZIakQ4bzg4c1JuUENfeGxqYnZhU1FSaHFjRm5aZkc5YUdjTkV5U2FwdjEzbXBZMW5Fb2FvLTdqRXFqbVJza01HUGZYcG9nSHh2Ti1sa3lkcXNyMkR6dGd3XzBxLXRQdUxzUHo5LUxkV1VjNERPcW9aZ3dEVlRGRnUxc2x0TTVEWGNsbFdzTUVTajVIRE55dV9R?oc=5",
"source":"Google News: avalanche",
"published":1796052919,
"score":0.0,
"coins":[
"BTC"
],
"count":1,
"sources":[
"Google News: avalanche"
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
"count":3,
"sources":[
"Google News: Fed rate"
],
"macro":true,
"big":false
},
{
"title":"What it may mean for Nvidia stock if Huang invokes 5th Amendment right - TradingView",
"link":"https://news.google.com/rss/articles/CBMixgFBVV95cUxOX3dGN2NLRFpnM2VzellUT1FoM1pCMVo2QTh2cmN6RGIwWVk3cWVJTGRQMnpiUVNkZ19wWHlPNEFTcDN0MFhBaHBsRzZyUEdYWVRabHgwWXUwZTNiN3VsUWZuLTNmRTN3SUZ3UDByc01aYjRneW4zbGxDMnhicHh0SjVLV0xGZXlBMFkySWhQaEhPTUZ1bjY0ZGtsMVNFUmNRTjdSVTVpaWZmN0pVSU9sTFZWMENWQUgxUXJaUHpGMnUweldSYmc?oc=5",
"source":"Google News: Nvidia",
"published":1796052474,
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
"title":"Tiny Caribbean island turns to Bitcoin tycoon to save economy - WJTV",
"link":"https://news.google.com/rss/articles/CBMikgFBVV95cUxQdl8tQTFYQnJOdFgxVFFQb0dsaUVnaGFQVmhDZnZxT2VGMEllQ0hEMFBFZ2h3MWlPMXZ1ZjRlTldkNXhaaFNtYndzd1FDcm5OV18yY1ZSUTdYb0M0UmFiaFRHY3RXSU5fdkNBaS04ZzFhaXhZSnZWOEFkcU1NdnFZTUt0aDY2eXd0ekVBcjA4RTJ4QdIBlwFBVV95cUxPQ3dRZDgxaEoxRnJCSlBWQkwzYnR3bVFVWlBRbEx1YlRjVG43YWpXd05yT245akRNMk5UTHFidDZOanNKY1RWWHNkQWNhYnhDVXhrODQtRnlJNGJuOXhYLWR4ZS14SS1wTXBhZEZESk9sMF94ZDAtdXZjRGlCZHg0c1Z2ajJmMUFCT2dKTzYxMlJaMVdSbWFn?oc=5",
"source":"Google News: bitcoin",
"published":1796051750,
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
"ADA",
"DOGE",
"ETH",
"SOL",
"XRP"
],
"count":6,
"sources":[
"Google News: XRP",
"Google News: dogecoin",
"Google News: ethereum",
"Google News: solana"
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
"count":2,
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
"title":"XRP Completes Death Cross After 25% Drop as November Ends: Will Slide Continue? - TradingView",
"link":"https://news.google.com/rss/articles/CBMizwFBVV95cUxPTkVqV3V1M1pjTEdsejk2YlBuZGJwY1d0WDNMU0ZoX2hKNTJmMEF1cEtKNUlaTnB4dmhPNjluRWkxenhJZTFPZUJLR0VJM1hRNUhrZW8yOG4wUDN0d09IdDlER3lKVnZFQURWUHFoTlZBNk1aZDdmclhMelJQakZxX09Qd3NESGxYWWZSRWlBVU9XTkxhUUI2NXdEWVJNT1V2a1RPZ25wV1NodjJtRl9Kb2w5Z1Z6dUNjVGpxMVhhaEFENmFMN3ZKdjY0Vm8tZnM?oc=5",
"source":"Google News: XRP",
"published":1796049909,
"score":-0.537,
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
"title":"Nasdaq rises as AI stocks recover, but Wall Street remains set for November losses - TradingView",
"link":"https://news.google.com/rss/articles/CBMi1AFBVV95cUxNNWtSLVBJUTVIdG5SWWo3WWdIMFFaNmJXbnFDRFl3djZsNV9VbS1XNF9IZWQ1SC1MNHN4cFdxVlZncVpURjNjSGdBZFlmdmozcExrX19qWmlacW5UN2w5VlI4WGlxcHRtUmhqaHA0VkpNT2JFRnpaMVVGbjRzLTFCZUFSMmFpdkx4M19VV2VtY29SSllDMVNUbkxNSDNfRzJOcU5EOTB3aDZkZ283RUExTkNKMzYtMEFwVEhNbGFuT3JCOVBRcnAzNTJBNHVpZU8wRXI4TQ?oc=5",
"source":"Google News: Fed rate",
"published":1796049744,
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
"new":1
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
"new":5
},
{
"name":"Google News: ethereum",
"kind":"krypto",
"ok":false,
"error":"429 Client Error: Too Many Requests for url: https://news.google.com/rss/search?q=ethereum+when:1d&hl=en-US&gl=US&ceid=U"
},
{
"name":"Google News: solana",
"kind":"krypto",
"ok":true,
"items":60,
"new":1
},
{
"name":"Google News: XRP",
"kind":"krypto",
"ok":true,
"items":60,
"new":2
},
{
"name":"Google News: BNB",
"kind":"krypto",
"ok":true,
"items":30,
"new":0
},
{
"name":"Google News: dogecoin",
"kind":"krypto",
"ok":true,
"items":58,
"new":0
},
{
"name":"Google News: cardano",
"kind":"krypto",
"ok":true,
"items":49,
"new":0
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
"items":28,
"new":1
},
{
"name":"Google News: litecoin",
"kind":"krypto",
"ok":true,
"items":18,
"new":1
},
{
"name":"Google News: crypto regulation",
"kind":"regulace",
"ok":true,
"items":47,
"new":0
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
"new":0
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
"nazev":"Pracovní trh USA (NFP, nezaměstnanost, mzdy)",
"ts":1796391000,
"min":5418.9,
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
"min":12948.9,
"druh":"fed",
"detail":[],
"reakce":"Trh reaguje hlavně na odchylku od očekávání a na tón: jestřábí (déle vysoké sazby) = negativní, holubičí = pozitivní. Volatilita trvá i během tiskové konference.",
"zdroj":"ručně"
},
{
"nazev":"Inflace USA (CPI)",
"ts":1796909400,
"min":14058.9,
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
"sl":59247,
"sl_initial":59834.001250048335,
"tp1":58366.49812492749,
"tp2":58072.99749990333,
"qty":0.03407147769847697,
"risk_usd":20.0,
"notional":2018.63,
"entry_ts":1796041672,
"unrealized":31.18,
"tp1_hit":true,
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
"exit":59440.55468326942,
"exit_ts":1796059080,
"exit_reason":"stop-loss",
"pnl":-20.0,
"r":-1.0,
"unrealized":0.0,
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
"unrealized":12.34,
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
"unrealized":12.34,
"tp1_hit":false,
"reason":"„Blockaid Detects Ongoing Atoshi Router Proxy Exploit on Ethereum - Tekedia“; sentiment ETH −0,04 (23 zpráv za 24 h); trend: cena 1 640 $ pod 50h průměrem 1 652 $; RSI 14: 42",
"quality":70,
"kind":"moje",
"suggestion_id":"5"
}
],
"SOL":[
{
"id":5,
"coin":"SOL",
"direction":"long",
"entry":71.24,
"sl":70.36757182076653,
"sl_initial":70.36757182076653,
"tp1":72.5486422688502,
"tp2":72.98485635846693,
"qty":18.735314633139154,
"risk_usd":18.2,
"notional":1334.7,
"entry_ts":1796059250,
"exit":70.36757182076653,
"exit_ts":1796065869,
"exit_reason":"stop-loss",
"pnl":-18.21,
"r":-1.0,
"unrealized":0.0,
"tp1_hit":false,
"reason":"„Tokenized equity holders on Solana jump 26.9% to a record 2.2 million - Crypto Briefing“; sentiment SOL +0,31 (20 zpráv za 24 h); trend: cena 71,24 $ nad 50h průměrem 71,07 $; RSI 14: 52",
"quality":67,
"kind":"papir",
"signal_type":"zpravy",
"suggestion_id":null
}
],
"XRP":[
{
"id":4,
"coin":"XRP",
"direction":"short",
"entry":0.929905,
"sl":0.940122706557552,
"sl_initial":0.940122706557552,
"tp1":0.914578440163672,
"tp2":0.9094695868848959,
"qty":978.693207098306,
"risk_usd":10.0,
"notional":910.09,
"entry_ts":1796056854,
"unrealized":4.51,
"tp1_hit":false,
"reason":"„Ripple (XRP) Price Analysis: Will $0.92 Support Hold or Trigger Another Drop Crash? - Cryp“; sentiment XRP +0,09 (26 zpráv za 24 h); trend: cena 0,9299 $ pod 50h průměrem 0,9368 $; RSI 14: 42",
"quality":68,
"kind":"moje",
"signal_type":"zpravy",
"suggestion_id":"10"
}
],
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
"exit":0.14547130923557616,
"exit_ts":1796059080,
"exit_reason":"stop-loss",
"pnl":-10.0,
"r":-1.0,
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
"exit":0.14547130923557616,
"exit_ts":1796059080,
"exit_reason":"stop-loss",
"pnl":-10.0,
"r":-1.0,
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
"LTC":[
{
"id":4,
"coin":"LTC",
"direction":"short",
"entry":43.34,
"sl":43.34,
"sl_initial":43.82466691125434,
"tp1":42.6129996331185,
"tp2":42.37066617749133,
"qty":18.234057111387923,
"risk_usd":9.95,
"notional":790.26,
"entry_ts":1796059250,
"unrealized":10.82,
"tp1_hit":true,
"reason":"„Bitcoin spot ETFs see $5.7 billion outflows in November; Zcash, Litecoin, XRP at risk - 디지“; sentiment LTC −0,47 (3 zpráv za 24 h); trend: cena 43,34 $ pod 50h průměrem 43,56 $; RSI 14: 49",
"quality":71,
"kind":"papir",
"signal_type":"zpravy",
"suggestion_id":null
}
]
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
],
[
1796056268,
58841.0
],
[
1796056854,
58789.0
],
[
1796057456,
58735.0
],
[
1796058087,
58892.0
],
[
1796058569,
58880.0
],
[
1796059250,
59219.0
],
[
1796059808,
58939.0
],
[
1796060450,
59003.0
],
[
1796061054,
58861.0
],
[
1796061708,
58849.0
],
[
1796062265,
58574.0
],
[
1796062862,
58553.0
],
[
1796063498,
58424.0
],
[
1796064053,
58298.0
],
[
1796064652,
58379.0
],
[
1796065281,
58251.0
],
[
1796065869,
58244.0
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
],
[
1796056268,
1633.95
],
[
1796056854,
1631.32
],
[
1796057456,
1630.52
],
[
1796058087,
1634.16
],
[
1796058569,
1635.53
],
[
1796059250,
1645.96
],
[
1796059808,
1639.75
],
[
1796060450,
1642.92
],
[
1796061054,
1640.63
],
[
1796061708,
1643.24
],
[
1796062265,
1638.09
],
[
1796062862,
1638.44
],
[
1796063498,
1635.15
],
[
1796064053,
1631.3
],
[
1796064652,
1633.15
],
[
1796065281,
1628.39
],
[
1796065869,
1628.45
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
],
[
1796056268,
70.77
],
[
1796056854,
70.74
],
[
1796057456,
70.59
],
[
1796058087,
70.85
],
[
1796058569,
70.87
],
[
1796059250,
71.24
],
[
1796059808,
70.97
],
[
1796060450,
70.94
],
[
1796061054,
70.84
],
[
1796061708,
70.92
],
[
1796062265,
70.71
],
[
1796062862,
70.77
],
[
1796063498,
70.62
],
[
1796064053,
70.52
],
[
1796064652,
70.52
],
[
1796065281,
70.42
],
[
1796065869,
70.36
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
],
[
1796056268,
0.927275
],
[
1796056854,
0.927743
],
[
1796057456,
0.926778
],
[
1796058087,
0.928712
],
[
1796058569,
0.927919
],
[
1796059250,
0.932178
],
[
1796059808,
0.928481
],
[
1796060450,
0.929389
],
[
1796061054,
0.92743
],
[
1796061708,
0.928423
],
[
1796062265,
0.925586
],
[
1796062862,
0.926833
],
[
1796063498,
0.925491
],
[
1796064053,
0.924501
],
[
1796064652,
0.926279
],
[
1796065281,
0.924355
],
[
1796065869,
0.923892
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
],
[
1796056268,
551.49
],
[
1796056854,
550.42
],
[
1796057456,
549.9
],
[
1796058087,
551.2
],
[
1796058569,
551.81
],
[
1796059250,
553.62
],
[
1796059808,
552.44
],
[
1796060450,
552.57
],
[
1796061054,
551.97
],
[
1796061708,
552.33
],
[
1796062265,
550.32
],
[
1796062862,
550.0
],
[
1796063498,
549.24
],
[
1796064053,
548.29
],
[
1796064652,
548.73
],
[
1796065281,
547.74
],
[
1796065869,
546.92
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
],
[
1796056268,
0.057566
],
[
1796056854,
0.057723
],
[
1796057456,
0.057601
],
[
1796058087,
0.057854
],
[
1796058569,
0.058022
],
[
1796059250,
0.058467
],
[
1796059808,
0.058165
],
[
1796060450,
0.058293
],
[
1796061054,
0.058121
],
[
1796061708,
0.058192
],
[
1796062265,
0.058027
],
[
1796062862,
0.057986
],
[
1796063498,
0.057866
],
[
1796064053,
0.057825
],
[
1796064652,
0.057949
],
[
1796065281,
0.057759
],
[
1796065869,
0.057727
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
],
[
1796056268,
0.143283
],
[
1796056854,
0.143223
],
[
1796057456,
0.142933
],
[
1796058087,
0.143573
],
[
1796058569,
0.144099
],
[
1796059250,
0.144988
],
[
1796059808,
0.144218
],
[
1796060450,
0.144232
],
[
1796061054,
0.143972
],
[
1796061708,
0.14441
],
[
1796062265,
0.144029
],
[
1796062862,
0.143972
],
[
1796063498,
0.14364
],
[
1796064053,
0.143537
],
[
1796064652,
0.143691
],
[
1796065281,
0.143481
],
[
1796065869,
0.143339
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
],
[
1796056268,
6.37
],
[
1796056854,
6.36
],
[
1796057456,
6.35
],
[
1796058087,
6.38
],
[
1796058569,
6.4
],
[
1796059250,
6.45
],
[
1796059808,
6.42
],
[
1796060450,
6.42
],
[
1796061054,
6.4
],
[
1796061708,
6.43
],
[
1796062265,
6.42
],
[
1796062862,
6.42
],
[
1796063498,
6.41
],
[
1796064053,
6.41
],
[
1796064652,
6.4
],
[
1796065281,
6.39
],
[
1796065869,
6.4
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
],
[
1796056268,
9.03
],
[
1796056854,
9.04
],
[
1796057456,
9.03
],
[
1796058087,
9.06
],
[
1796058569,
9.09
],
[
1796059250,
9.13
],
[
1796059808,
9.1
],
[
1796060450,
9.1
],
[
1796061054,
9.1
],
[
1796061708,
9.11
],
[
1796062265,
9.09
],
[
1796062862,
9.09
],
[
1796063498,
9.07
],
[
1796064053,
9.05
],
[
1796064652,
9.05
],
[
1796065281,
9.02
],
[
1796065869,
9.02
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
],
[
1796056268,
43.08
],
[
1796056854,
43.02
],
[
1796057456,
42.98
],
[
1796058087,
43.06
],
[
1796058569,
43.16
],
[
1796059250,
43.34
],
[
1796059808,
43.04
],
[
1796060450,
43.03
],
[
1796061054,
42.98
],
[
1796061708,
42.95
],
[
1796062265,
43.03
],
[
1796062862,
43.01
],
[
1796063498,
42.75
],
[
1796064053,
43.09
],
[
1796064652,
43.2
],
[
1796065281,
43.11
],
[
1796065869,
42.68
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
"ADA historie: CoinGecko /coins/cardano/market_chart: 429 Too Many Requests – použita uložená data"
],
"results":{
"papir":{
"costs":{
"fees":1.33,
"slippage":0.53,
"funding":0.0,
"total":1.86,
"gross":-26.35,
"share_of_gross_pct":null
},
"sizing_compare":{
"with":-28.21,
"without":-46.42,
"n":2
},
"time_exits":{
"n":0,
"avg_r":null
},
"by_config":[
{
"key":"v3",
"n":1,
"winrate":0.0,
"pnl":-10.0,
"avg_r":-1.0
},
{
"key":"v4.0",
"n":1,
"winrate":0.0,
"pnl":-18.21,
"avg_r":-1.0
}
],
"by_confidence":[
{
"key":"1/5",
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
},
{
"key":"2/5",
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
},
{
"key":"3/5",
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
},
{
"key":"4/5",
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
},
{
"key":"5/5",
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
}
],
"by_plan":[],
"shadow":{
"A2":{
"block":{
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
},
"allow":{
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
}
},
"A3":{
"block":{
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
},
"allow":{
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
}
},
"A4":{
"block":{
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
},
"allow":{
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
}
}
},
"start":2000.0,
"equity":2026.13,
"realized":-28.21,
"unrealized":54.34,
"pnl_total":26.13,
"pnl_pct":1.31,
"n":2,
"reliable":false,
"reliable_n":30,
"open":3,
"wins":0,
"losses":2,
"winrate":0.0,
"avg_win":null,
"avg_loss":-14.11,
"avg_r":-1.0,
"sum_r":-2.0,
"profit_factor":0.0,
"max_dd_usd":35.56,
"max_dd_pct":1.76,
"streak_win":0,
"streak_loss":2,
"avg_hold_h":1.4,
"exits":{
"cíl 2":0,
"stop-loss":2,
"break-even":0,
"čas":0,
"ručně":0,
"cíl 1 (částečně)":2
},
"by_coin":[
{
"key":"ADA",
"n":1,
"winrate":0.0,
"pnl":-10.0,
"avg_r":-1.0
},
{
"key":"SOL",
"n":1,
"winrate":0.0,
"pnl":-18.21,
"avg_r":-1.0
}
],
"by_direction":[
{
"key":"long",
"n":1,
"winrate":0.0,
"pnl":-18.21,
"avg_r":-1.0
},
{
"key":"short",
"n":1,
"winrate":0.0,
"pnl":-10.0,
"avg_r":-1.0
}
],
"by_quality":[
{
"key":"60–69",
"n":1,
"winrate":0.0,
"pnl":-18.21,
"avg_r":-1.0
},
{
"key":"70–79",
"n":1,
"winrate":0.0,
"pnl":-10.0,
"avg_r":-1.0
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
"n":2,
"winrate":0.0,
"pnl":-28.21,
"avg_r":-1.0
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
"n":2,
"winrate":0.0,
"pnl":-28.21,
"avg_r":-1.0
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
1987.6
],
[
1796059808,
2014.03
],
[
1796063498,
2026.13
],
[
1796065869,
2026.13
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
-1.758
],
[
1796059808,
-0.451
],
[
1796063498,
-0.0
],
[
1796065869,
-0.0
]
]
},
"moje":{
"costs":{
"fees":0.0,
"slippage":0.0,
"funding":0.0,
"total":0.0,
"gross":-30.0,
"share_of_gross_pct":null
},
"sizing_compare":{
"with":-30.0,
"without":-30.0,
"n":2
},
"time_exits":{
"n":0,
"avg_r":null
},
"by_config":[
{
"key":"v3",
"n":2,
"winrate":0.0,
"pnl":-30.0,
"avg_r":-1.0
}
],
"by_confidence":[
{
"key":"1/5",
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
},
{
"key":"2/5",
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
},
{
"key":"3/5",
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
},
{
"key":"4/5",
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
},
{
"key":"5/5",
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
}
],
"by_plan":[],
"shadow":{
"A2":{
"block":{
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
},
"allow":{
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
}
},
"A3":{
"block":{
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
},
"allow":{
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
}
},
"A4":{
"block":{
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
},
"allow":{
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
}
}
},
"start":2000.0,
"equity":1986.85,
"realized":-30.0,
"unrealized":16.85,
"pnl_total":-13.15,
"pnl_pct":-0.66,
"n":2,
"reliable":false,
"reliable_n":30,
"open":2,
"wins":0,
"losses":2,
"winrate":0.0,
"avg_win":null,
"avg_loss":-15.0,
"avg_r":-1.0,
"sum_r":-2.0,
"profit_factor":0.0,
"max_dd_usd":37.19,
"max_dd_pct":1.86,
"streak_win":0,
"streak_loss":2,
"avg_hold_h":1.3,
"exits":{
"cíl 2":0,
"stop-loss":2,
"break-even":0,
"čas":0,
"ručně":0,
"cíl 1 (částečně)":0
},
"by_coin":[
{
"key":"ADA",
"n":1,
"winrate":0.0,
"pnl":-10.0,
"avg_r":-1.0
},
{
"key":"BTC",
"n":1,
"winrate":0.0,
"pnl":-20.0,
"avg_r":-1.0
}
],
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
"n":2,
"winrate":0.0,
"pnl":-30.0,
"avg_r":-1.0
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
"n":2,
"winrate":0.0,
"pnl":-30.0,
"avg_r":-1.0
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
"n":2,
"winrate":0.0,
"pnl":-30.0,
"avg_r":-1.0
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
"n":2,
"winrate":0.0,
"pnl":-30.0,
"avg_r":-1.0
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
1962.81
],
[
1796059808,
1974.67
],
[
1796063498,
1986.85
],
[
1796065869,
1986.85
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
-1.86
],
[
1796059808,
-1.266
],
[
1796063498,
-0.658
],
[
1796065869,
-0.658
]
]
},
"odmitnute":{
"costs":{
"fees":5.29,
"slippage":2.12,
"funding":0.0,
"total":7.41,
"gross":-71.69,
"share_of_gross_pct":null
},
"sizing_compare":{
"with":-79.1,
"without":-138.2,
"n":4
},
"time_exits":{
"n":0,
"avg_r":null
},
"by_config":[
{
"key":"v3",
"n":1,
"winrate":0.0,
"pnl":-20.0,
"avg_r":-1.0
},
{
"key":"v4.0",
"n":1,
"winrate":0.0,
"pnl":-19.7,
"avg_r":-1.0
},
{
"key":"v5.0",
"n":2,
"winrate":0.0,
"pnl":-39.4,
"avg_r":-1.0
}
],
"by_confidence":[
{
"key":"1/5",
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
},
{
"key":"2/5",
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
},
{
"key":"3/5",
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
},
{
"key":"4/5",
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
},
{
"key":"5/5",
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
}
],
"by_plan":[],
"shadow":{
"A2":{
"block":{
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
},
"allow":{
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
}
},
"A3":{
"block":{
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
},
"allow":{
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
}
},
"A4":{
"block":{
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
},
"allow":{
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
}
}
},
"start":2000.0,
"equity":1927.02,
"realized":-79.1,
"unrealized":6.12,
"pnl_total":-72.98,
"pnl_pct":-3.65,
"n":4,
"reliable":false,
"reliable_n":30,
"open":1,
"wins":0,
"losses":4,
"winrate":0.0,
"avg_win":null,
"avg_loss":-19.77,
"avg_r":-1.0,
"sum_r":-4.0,
"profit_factor":0.0,
"max_dd_usd":79.1,
"max_dd_pct":3.96,
"streak_win":0,
"streak_loss":4,
"avg_hold_h":1.3,
"exits":{
"cíl 2":0,
"stop-loss":4,
"break-even":0,
"čas":0,
"ručně":0,
"cíl 1 (částečně)":0
},
"by_coin":[
{
"key":"BNB",
"n":2,
"winrate":0.0,
"pnl":-39.4,
"avg_r":-1.0
},
{
"key":"ETH",
"n":1,
"winrate":0.0,
"pnl":-20.0,
"avg_r":-1.0
},
{
"key":"SOL",
"n":1,
"winrate":0.0,
"pnl":-19.7,
"avg_r":-1.0
}
],
"by_direction":[
{
"key":"long",
"n":3,
"winrate":0.0,
"pnl":-59.1,
"avg_r":-1.0
},
{
"key":"short",
"n":1,
"winrate":0.0,
"pnl":-20.0,
"avg_r":-1.0
}
],
"by_quality":[
{
"key":"60–69",
"n":3,
"winrate":0.0,
"pnl":-59.1,
"avg_r":-1.0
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
"n":1,
"winrate":0.0,
"pnl":-20.0,
"avg_r":-1.0
}
],
"by_type":[
{
"key":"zpravy",
"n":4,
"winrate":0.0,
"pnl":-79.1,
"avg_r":-1.0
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
"n":4,
"winrate":0.0,
"pnl":-79.1,
"avg_r":-1.0
},
{
"key":"20–24",
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
}
],
"by_reason":[
{
"key":"ETH už je v otevřených obchodech",
"n":1,
"winrate":0.0,
"pnl":-20.0,
"avg_r":-1.0
},
{
"key":"cena je pod 50h průměrem, skóre kvality 44 < 60, jen 2 zpráv za 24 h (plná váha od 5)",
"n":2,
"winrate":0.0,
"pnl":-39.4,
"avg_r":-1.0
},
{
"key":"cena je pod 50h průměrem, skóre kvality 49 < 60",
"n":1,
"winrate":0.0,
"pnl":-19.7,
"avg_r":-1.0
}
],
"by_source":[
{
"key":"neplatny",
"n":4,
"winrate":0.0,
"pnl":-79.1,
"avg_r":-1.0
}
],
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
1974.25
],
[
1796059808,
1950.75
],
[
1796063498,
1927.02
],
[
1796065869,
1927.02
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
-1.287
],
[
1796059808,
-2.462
],
[
1796063498,
-3.649
],
[
1796065869,
-3.649
]
]
},
"papir_graf":{
"costs":{
"fees":0,
"slippage":0,
"funding":0,
"total":0,
"gross":0,
"share_of_gross_pct":null
},
"sizing_compare":{
"with":0,
"without":0,
"n":0
},
"time_exits":{
"n":0,
"avg_r":null
},
"by_config":[],
"by_confidence":[
{
"key":"1/5",
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
},
{
"key":"2/5",
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
},
{
"key":"3/5",
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
},
{
"key":"4/5",
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
},
{
"key":"5/5",
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
}
],
"by_plan":[],
"shadow":{
"A2":{
"block":{
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
},
"allow":{
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
}
},
"A3":{
"block":{
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
},
"allow":{
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
}
},
"A4":{
"block":{
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
},
"allow":{
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
}
}
},
"start":2000.0,
"equity":2005.31,
"realized":0,
"unrealized":5.31,
"pnl_total":5.31,
"pnl_pct":0.27,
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
"max_dd_usd":4.97,
"max_dd_pct":0.25,
"streak_win":0,
"streak_loss":0,
"avg_hold_h":null,
"exits":{
"cíl 2":0,
"stop-loss":0,
"break-even":0,
"čas":0,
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
1796060450,
1995.03
],
[
1796064053,
2005.31
],
[
1796065869,
2005.31
]
],
"drawdown":[
[
1796060450,
-0.249
],
[
1796064053,
-0.0
],
[
1796065869,
-0.0
]
]
},
"stin_posuvny":{
"costs":{
"fees":0,
"slippage":0,
"funding":0,
"total":0,
"gross":0,
"share_of_gross_pct":null
},
"sizing_compare":{
"with":0,
"without":0,
"n":0
},
"time_exits":{
"n":0,
"avg_r":null
},
"by_config":[],
"by_confidence":[
{
"key":"1/5",
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
},
{
"key":"2/5",
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
},
{
"key":"3/5",
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
},
{
"key":"4/5",
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
},
{
"key":"5/5",
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
}
],
"by_plan":[],
"shadow":{
"A2":{
"block":{
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
},
"allow":{
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
}
},
"A3":{
"block":{
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
},
"allow":{
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
}
},
"A4":{
"block":{
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
},
"allow":{
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
}
}
},
"start":2000.0,
"equity":2000.0,
"realized":0,
"unrealized":0,
"pnl_total":0.0,
"pnl_pct":0.0,
"n":0,
"reliable":false,
"reliable_n":30,
"open":0,
"wins":0,
"losses":0,
"winrate":null,
"avg_win":null,
"avg_loss":null,
"avg_r":null,
"sum_r":0,
"profit_factor":null,
"max_dd_usd":0.0,
"max_dd_pct":0.0,
"streak_win":0,
"streak_loss":0,
"avg_hold_h":null,
"exits":{
"cíl 2":0,
"stop-loss":0,
"break-even":0,
"čas":0,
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
1796065869,
2000.0
],
[
1796065869,
2000.0
]
],
"drawdown":[
[
1796065869,
-0.0
],
[
1796065869,
-0.0
]
]
}
},
"calibration":{
"60–69":{
"key":"60–69",
"bucket":"60–69",
"signal_type":"zpravy",
"phase":"A",
"factor":0.5,
"n":1,
"min_n":50,
"winrate":0.0,
"winrate_low":0.0,
"winrate_high":73.0,
"avg_r":-1.0,
"avg_win_r":null,
"avg_loss_r":1.0,
"kelly":null,
"why":"zatím neověřeno – 1/50 obchodů"
},
"70–79":{
"key":"70–79",
"bucket":"70–79",
"signal_type":"zpravy",
"phase":"A",
"factor":1.0,
"n":1,
"min_n":50,
"winrate":0.0,
"winrate_low":0.0,
"winrate_high":73.0,
"avg_r":-1.0,
"avg_win_r":null,
"avg_loss_r":1.0,
"kelly":null,
"why":"zatím neověřeno – 1/50 obchodů"
},
"80+":{
"key":"80+",
"bucket":"80+",
"signal_type":"zpravy",
"phase":"A",
"factor":1.0,
"n":0,
"min_n":50,
"winrate":null,
"winrate_low":null,
"winrate_high":null,
"avg_r":null,
"avg_win_r":null,
"avg_loss_r":null,
"kelly":null,
"why":"zatím neověřeno – 0/50 obchodů"
},
"graf 60–69":{
"key":"graf 60–69",
"bucket":"60–69",
"signal_type":"graf",
"phase":"A",
"factor":0.5,
"n":0,
"min_n":50,
"winrate":null,
"winrate_low":null,
"winrate_high":null,
"avg_r":null,
"avg_win_r":null,
"avg_loss_r":null,
"kelly":null,
"why":"zatím neověřeno – 0/50 obchodů"
},
"graf 70–79":{
"key":"graf 70–79",
"bucket":"70–79",
"signal_type":"graf",
"phase":"A",
"factor":1.0,
"n":0,
"min_n":50,
"winrate":null,
"winrate_low":null,
"winrate_high":null,
"avg_r":null,
"avg_win_r":null,
"avg_loss_r":null,
"kelly":null,
"why":"zatím neověřeno – 0/50 obchodů"
},
"graf 80+":{
"key":"graf 80+",
"bucket":"80+",
"signal_type":"graf",
"phase":"A",
"factor":1.0,
"n":0,
"min_n":50,
"winrate":null,
"winrate_low":null,
"winrate_high":null,
"avg_r":null,
"avg_win_r":null,
"avg_loss_r":null,
"kelly":null,
"why":"zatím neověřeno – 0/50 obchodů"
}
},
"sizing_guard":null,
"health":{
"runs":35,
"ok":31,
"errors":4,
"on_time":29,
"on_time_of":34,
"on_time_pct":85,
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
"id":"11",
"coin":"LTC",
"direction":"short",
"quality":82,
"components":{
"shoda zpráv a trendu":30.0,
"síla sentimentu":16.6,
"RSI":10.0,
"zisk : riziko":5.0,
"riziko trhu":10.0,
"volatilita":10.0
},
"why":"shoda zpráv a trendu 30, síla sentimentu 17",
"reasons":[
"sentiment LTC −0,47 (3 zpráv za 24 h)",
"trend: cena 42,68 $ pod 50h průměrem 43,49 $ (−1,87 %)",
"RSI 14: 38",
"ATR 14 h: 0,3627 $ (0,85 %)",
"riziko trhu: 🟢 Nízké (25/100)"
],
"news":[
{
"title":"Bitcoin spot ETFs see $5.7 billion outflows in November; Zcash, Litecoin, XRP at risk - 디지털투데이",
"link":"https://news.google.com/rss/articles/CBMixgFBVV95cUxQTzN1eXFlbFV1YkNUUVJNYU41TjFXQ3dQRjAwbV9yN09XQnFWRGRDSncwZ09Wb1JhVzFVQ29iMUZRNHRfa0xxSmxDbjRKQXJ5WGZWZUJYNlZrbGpqY1hDMnA2ZXBPMG96ZE5TcjBrOXlWNWpkTklBdzhiVjJxdVVGOWVqV0l6Y285SFAxX0NkMlhlNlpJaVNwR25yLTRWci1paWk5Rk5NMmtnZ0RGdy0xSUgtWHI4OEN3RHBsTDgwalpWTjFOX1E?oc=5",
"source":"Google News: litecoin",
"score":-0.716,
"count":1
},
{
"title":"Zcash, Litecoin, and XRP face continued pressure, trading below key support levels amid weak altcoin market. - Pluang",
"link":"https://news.google.com/rss/articles/CBMiigFBVV95cUxNVEVpeDNkS3FmTEJLX3VsckR3Z0NwZ1JLSTJZVWNGc0d0eVNkVnpZdmdnU3VvNmVoMlNhWUhMRFVIT2o5OUd0YTNCRWtjbUxrLWJzVmV3clo1TXljU1E1cVpfSDJPQ3UxWE9GZll0TEJ3QkxfWm1LN3VSdlhvbEtYVjNyUjRwNS1NR2c?oc=5",
"source":"Google News: litecoin",
"score":-0.422,
"count":1
}
],
"invalidation":"Neplatí, pokud cena před vstupem stoupne nad 43,22 $ nebo se hodinová svíčka uzavře nad 50h průměrem 43,49 $.",
"entry":42.68,
"sl":43.224083738531796,
"tp1":41.863874392202305,
"tp2":41.59183252293641,
"qty":16.30210101225465,
"notional":695.7736712030285,
"risk_usd":9.85,
"profit_tp1":7.387499999999999,
"profit_full":17.237499999999997,
"rr":2.0,
"size_factor":0.25,
"portfolio":{
"same_dir":[
"ETH short",
"XRP short"
],
"factor":0.25,
"notes":[
"Už máš otevřeno: ETH short, XRP short. Velikost snížena na 25 % kvůli korelaci."
],
"risk_after_pct":2.02,
"risk_limit_pct":4.0,
"notional_after":3432.26
},
"signal_type":"zpravy",
"ts":1796059250,
"valid_until":1796073069,
"updated_ts":1796065869,
"checked_ts":1796065869,
"status":"novy",
"invalid_reason":null,
"reject_reason":null,
"closed_ts":null,
"decided_ts":null,
"trade_id":null,
"atr":0.3627224923545299,
"sma50":43.493022,
"rsi":38.09859681441102,
"spark":[
[
1795896000,
43.7805
],
[
1795899600,
43.7601
],
[
1795903200,
43.5227
],
[
1795906800,
43.6896
],
[
1795910400,
43.7725
],
[
1795914000,
43.8705
],
[
1795917600,
43.9536
],
[
1795921200,
43.7137
],
[
1795924800,
43.656
],
[
1795928400,
43.7748
],
[
1795932000,
43.8301
],
[
1795935600,
43.6113
],
[
1795939200,
43.4177
],
[
1795942800,
43.2415
],
[
1795946400,
43.1089
],
[
1795950000,
42.9455
],
[
1795953600,
42.9319
],
[
1795957200,
43.217
],
[
1795960800,
43.944
],
[
1795964400,
44.1479
],
[
1795968000,
44.2262
],
[
1795971600,
44.16
],
[
1795975200,
44.1158
],
[
1795978800,
44.2389
],
[
1795982400,
43.8889
],
[
1795986000,
44.1255
],
[
1795989600,
43.3139
],
[
1795993200,
43.2478
],
[
1795996800,
43.6268
],
[
1796000400,
43.634
],
[
1796004000,
43.4244
],
[
1796007600,
43.5851
],
[
1796011200,
43.5962
],
[
1796014800,
43.4998
],
[
1796018400,
43.4708
],
[
1796022000,
43.5914
],
[
1796025600,
43.5753
],
[
1796029200,
43.4147
],
[
1796032800,
43.266
],
[
1796036400,
43.6001
],
[
1796040000,
43.0898
],
[
1796043600,
43.1506
],
[
1796047200,
42.8635
],
[
1796050800,
42.8634
],
[
1796054400,
42.9252
],
[
1796056810,
42.9906
],
[
1796058000,
43.0778
],
[
1796060380,
43.0562
],
[
1796061600,
42.961
],
[
1796064020,
43.2821
],
[
1796064053,
43.09
],
[
1796064652,
43.2
],
[
1796065281,
43.11
],
[
1796065869,
42.68
]
]
},
{
"id":"14",
"coin":"BTC",
"direction":"short",
"quality":70,
"components":{
"shoda zpráv a trendu":30.0,
"síla sentimentu":10.0,
"RSI":4.9,
"zisk : riziko":5.0,
"riziko trhu":10.0,
"volatilita":10.0
},
"why":"shoda zpráv a trendu 30, síla sentimentu 10",
"reasons":[
"sentiment BTC +0,03 (115 zpráv za 24 h)",
"trend: cena 58 244 $ pod 50h průměrem 59 465 $ (−2,05 %)",
"RSI 14: 33",
"ATR 14 h: 420,13 $ (0,72 %)",
"riziko trhu: 🟢 Nízké (25/100)"
],
"news":[
{
"title":"Bitcoin ETFs near $6B in outflows before November’s final session",
"link":"https://cointelegraph.com/markets/btc-etf-near-6b-outflow-november-last-session?utm_source=rss_feed&utm_medium=rss&utm_campaign=rss_partner_inbound",
"source":"Cointelegraph",
"score":-0.716,
"count":2
},
{
"title":"Bitcoin ETF Outflows, USDC Seizure, WLFI Crash & Monero Delisting - StealthEX",
"link":"https://news.google.com/rss/articles/CBMikgFBVV95cUxOSEtVbTlCWDhNTFVuazJwNEx1MUQ3VzFzaGRXZlhYTURKN2RUbTZ6MXExNHpYczZLdmR1SGlEbDZyR0g2QkFiSkNKaDdPSGoyN3M4cEJzVzZsajRhQTE0QmhLWHRpcWhFWTR6ZHlIY0JXMGFLYmROamxHUlF2eHNJX19nbS1INjNPMFkzY3VZUE5CQQ?oc=5",
"source":"Google News: ethereum",
"score":-0.999,
"count":1
}
],
"invalidation":"Neplatí, pokud cena před vstupem stoupne nad 58 961 $ nebo se hodinová svíčka uzavře nad 50h průměrem 59 479 $.",
"entry":58298,
"sl":58961.09041249888,
"tp1":57303.36438125168,
"tp2":56971.81917500224,
"qty":0.013218428716773076,
"notional":770.6079573304368,
"risk_usd":9.85,
"profit_tp1":7.387499999999999,
"profit_full":17.237499999999997,
"rr":2.0,
"size_factor":0.25,
"portfolio":{
"same_dir":[
"ETH short",
"XRP short"
],
"factor":0.25,
"notes":[
"Už máš otevřeno: ETH short, XRP short. Velikost snížena na 25 % kvůli korelaci."
],
"risk_after_pct":2.02,
"risk_limit_pct":4.0,
"notional_after":3542.06
},
"signal_type":"zpravy",
"ts":1796059808,
"valid_until":1796073069,
"updated_ts":1796064053,
"checked_ts":1796065869,
"status":"novy",
"invalid_reason":null,
"reject_reason":null,
"closed_ts":null,
"decided_ts":null,
"trade_id":null,
"atr":442.06027499925375,
"sma50":59479.38,
"rsi":34.107442317557286,
"spark":[
[
1795896000,
59313.0
],
[
1795899600,
59255.7
],
[
1795903200,
59298.6
],
[
1795906800,
59376.0
],
[
1795910400,
59331.4
],
[
1795914000,
59195.9
],
[
1795917600,
59210.4
],
[
1795921200,
59314.3
],
[
1795924800,
59255.7
],
[
1795928400,
59291.3
],
[
1795932000,
59535.2
],
[
1795935600,
59428.1
],
[
1795939200,
59340.8
],
[
1795942800,
58689.8
],
[
1795946400,
58595.9
],
[
1795950000,
58465.6
],
[
1795953600,
59045.5
],
[
1795957200,
58914.5
],
[
1795960800,
59640.1
],
[
1795964400,
59888.2
],
[
1795968000,
59951.4
],
[
1795971600,
60078.4
],
[
1795975200,
60015.5
],
[
1795978800,
60589.4
],
[
1795982400,
60416.4
],
[
1795986000,
60204.1
],
[
1795989600,
59464.8
],
[
1795993200,
59367.6
],
[
1795996800,
59962.5
],
[
1796000400,
60120.3
],
[
1796004000,
59889.3
],
[
1796007600,
60401.1
],
[
1796011200,
60400.3
],
[
1796014800,
60293.5
],
[
1796018400,
60056.7
],
[
1796022000,
60026.8
],
[
1796025600,
59650.6
],
[
1796029200,
59509.2
],
[
1796032800,
59224.0
],
[
1796036400,
59647.6
],
[
1796038570,
59597.5
],
[
1796039090,
59585.4
],
[
1796040000,
59338.2
],
[
1796041580,
59316.5
],
[
1796043600,
59555.8
],
[
1796046130,
59288.4
],
[
1796047200,
59119.6
],
[
1796050800,
59033.3
],
[
1796051410,
58823.4
],
[
1796054400,
58863.0
],
[
1796055770,
59076.9
],
[
1796058000,
58898.2
],
[
1796059160,
59219.4
],
[
1796061600,
58874.6
],
[
1796062770,
58552.9
],
[
1796062862,
58553.0
],
[
1796063498,
58424.0
],
[
1796064053,
58298.0
],
[
1796064652,
58379.0
],
[
1796065281,
58251.0
],
[
1796065869,
58244.0
]
]
}
],
"watch":[
{
"coin":"LINK",
"direction":"short",
"quality":89,
"components":{
"shoda zpráv a trendu":28.6,
"síla sentimentu":0.0,
"RSI":20.0,
"zisk : riziko":10.0,
"riziko trhu":15.0,
"volatilita":15.0
},
"missing":[
"čeká na další běh"
],
"signal_type":"graf",
"min_quality":70
},
{
"coin":"ETH",
"direction":"short",
"quality":82,
"components":{
"shoda zpráv a trendu":30.0,
"síla sentimentu":17.1,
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
"coin":"DOGE",
"direction":"long",
"quality":79,
"components":{
"shoda zpráv a trendu":19.4,
"síla sentimentu":0.0,
"RSI":20.0,
"zisk : riziko":10.0,
"riziko trhu":15.0,
"volatilita":15.0
},
"missing":[
"čeká na další běh"
],
"signal_type":"graf",
"min_quality":70
},
{
"coin":"AVAX",
"direction":"short",
"quality":65,
"components":{
"shoda zpráv a trendu":4.7,
"síla sentimentu":0.0,
"RSI":20.0,
"zisk : riziko":10.0,
"riziko trhu":15.0,
"volatilita":15.0
},
"missing":[
"skóre kvality 65 < 70 (návrh jen z grafu)"
],
"signal_type":"graf",
"min_quality":70
},
{
"coin":"AVAX",
"direction":"long",
"quality":52,
"components":{
"shoda zpráv a trendu":0.0,
"síla sentimentu":0.0,
"RSI":12.0,
"zisk : riziko":10.0,
"riziko trhu":15.0,
"volatilita":15.0
},
"missing":[
"cena je pod 50h průměrem",
"skóre kvality 52 < 70 (návrh jen z grafu)"
],
"signal_type":"graf",
"min_quality":70
},
{
"coin":"LINK",
"direction":"long",
"quality":52,
"components":{
"shoda zpráv a trendu":0.0,
"síla sentimentu":0.0,
"RSI":12.0,
"zisk : riziko":10.0,
"riziko trhu":15.0,
"volatilita":15.0
},
"missing":[
"cena je pod 50h průměrem",
"skóre kvality 52 < 70 (návrh jen z grafu)"
],
"signal_type":"graf",
"min_quality":70
}
],
"invalid":[
{
"id":"15",
"coin":"BNB",
"direction":"long",
"quality":60,
"components":{
"shoda zpráv a trendu":11.1,
"síla sentimentu":13.5,
"RSI":10.0,
"zisk : riziko":5.0,
"riziko trhu":10.0,
"volatilita":10.0
},
"why":"síla sentimentu 14, shoda zpráv a trendu 11",
"reasons":[
"sentiment BNB +0,58 (2 zpráv za 24 h)",
"trend: cena 552,33 $ nad 50h průměrem 552,07 $ (+0,05 %)",
"RSI 14: 51",
"ATR 14 h: 3,144 $ (0,57 %)",
"riziko trhu: 🟢 Nízké (23/100)"
],
"news":[
{
"title":"USDC and USD1 lead crypto inflows; BNB sees not... - Pluang",
"link":"https://news.google.com/rss/articles/CBMihwFBVV95cUxNMDh2U3A4emdjbmhzMG9peXpweW9lQVZPaVVBUE5oWTNDVjZYZVV2TjdSWGw1d3JjR3pNMFZyaUlmaEtzSzlmbHNCaElPemNBNm50SzN6eHpFZ2lfcWd2VkRIWURXVm9LOWViamlLOVpwQkhTTHoxV2piNTBlckpJUXlvcW90SEk?oc=5",
"source":"Google News: ethereum",
"score":0.716,
"count":1
},
{
"title":"Team Up, Go Solo or Go Live — Split Up to $2,400,000 in USDC and BNB Token Vouchers! - Binance",
"link":"https://news.google.com/rss/articles/CBMikAFBVV95cUxQa1F3UTE4cTBfX195bzVHSXA0MGd5STRWNU1zXzF6UUhONmVNRGVpdWZqMU53NWJ5bFdKUGx2NU1Oa09naGp0eFM1VjdIdkJVZF9lX2l2aEJCdXBkcU1PdnJkS0hydjVLcGZoUk1LQU90TWJlbFhscTFucXhnczBPeGF0QkJXb2hmRWxrODljZ00?oc=5",
"source":"Google News: BNB",
"score":0.422,
"count":1
}
],
"invalidation":"Neplatí, pokud cena před vstupem klesne pod 547,61 $ nebo se hodinová svíčka uzavře pod 50h průměrem 552,07 $.",
"entry":552.33,
"sl":547.6140730696414,
"tp1":559.4038903955378,
"tp2":561.7618538607171,
"qty":3.5910322603403837,
"notional":1983.4348483538042,
"risk_usd":19.7,
"profit_tp1":14.774999999999999,
"profit_full":34.474999999999994,
"rr":2.0,
"size_factor":1.0,
"portfolio":{
"same_dir":[],
"factor":0.5,
"notes":[],
"risk_after_pct":2.52,
"risk_limit_pct":4.0,
"notional_after":4719.93
},
"signal_type":"zpravy",
"ts":1796061708,
"valid_until":1796068908,
"updated_ts":null,
"checked_ts":1796061708,
"status":"neplatny",
"invalid_reason":"cena je pod 50h průměrem, skóre kvality 44 < 60, jen 2 zpráv za 24 h (plná váha od 5)",
"reject_reason":null,
"closed_ts":1796062265,
"decided_ts":null,
"trade_id":6,
"atr":3.143951286905698,
"sma50":552.0711,
"rsi":50.679548572953436,
"outcome":{
"book":"odmitnute",
"pnl":-19.7,
"r":-1.0,
"closed":true,
"exit_reason":"stop-loss",
"tp1_hit":false
}
},
{
"id":"13",
"coin":"BNB",
"direction":"long",
"quality":60,
"components":{
"shoda zpráv a trendu":12.0,
"síla sentimentu":13.5,
"RSI":10.0,
"zisk : riziko":5.0,
"riziko trhu":10.0,
"volatilita":10.0
},
"why":"síla sentimentu 14, shoda zpráv a trendu 12",
"reasons":[
"sentiment BNB +0,58 (2 zpráv za 24 h)",
"trend: cena 552,57 $ nad 50h průměrem 552,08 $ (+0,09 %)",
"RSI 14: 51",
"ATR 14 h: 3,358 $ (0,61 %)",
"riziko trhu: 🟢 Nízké (24/100)"
],
"news":[
{
"title":"USDC and USD1 lead crypto inflows; BNB sees not... - Pluang",
"link":"https://news.google.com/rss/articles/CBMihwFBVV95cUxNMDh2U3A4emdjbmhzMG9peXpweW9lQVZPaVVBUE5oWTNDVjZYZVV2TjdSWGw1d3JjR3pNMFZyaUlmaEtzSzlmbHNCaElPemNBNm50SzN6eHpFZ2lfcWd2VkRIWURXVm9LOWViamlLOVpwQkhTTHoxV2piNTBlckpJUXlvcW90SEk?oc=5",
"source":"Google News: ethereum",
"score":0.716,
"count":1
},
{
"title":"Team Up, Go Solo or Go Live — Split Up to $2,400,000 in USDC and BNB Token Vouchers! - Binance",
"link":"https://news.google.com/rss/articles/CBMikAFBVV95cUxQa1F3UTE4cTBfX195bzVHSXA0MGd5STRWNU1zXzF6UUhONmVNRGVpdWZqMU53NWJ5bFdKUGx2NU1Oa09naGp0eFM1VjdIdkJVZF9lX2l2aEJCdXBkcU1PdnJkS0hydjVLcGZoUk1LQU90TWJlbFhscTFucXhnczBPeGF0QkJXb2hmRWxrODljZ00?oc=5",
"source":"Google News: BNB",
"score":0.422,
"count":1
}
],
"invalidation":"Neplatí, pokud cena před vstupem klesne pod 548,62 $ nebo se hodinová svíčka uzavře pod 50h průměrem 552,08 $.",
"entry":553.62,
"sl":548.6233154544473,
"tp1":561.115026818329,
"tp2":563.6133690911054,
"qty":3.4152443774375776,
"notional":1890.7475922369917,
"risk_usd":19.7,
"profit_tp1":14.774999999999999,
"profit_full":34.474999999999994,
"rr":2.0,
"size_factor":1.0,
"portfolio":{
"same_dir":[],
"factor":0.5,
"notes":[],
"risk_after_pct":2.52,
"risk_limit_pct":4.0,
"notional_after":4610.99
},
"signal_type":"zpravy",
"ts":1796059250,
"valid_until":1796067650,
"updated_ts":null,
"checked_ts":1796060450,
"status":"neplatny",
"invalid_reason":"cena je pod 50h průměrem, skóre kvality 44 < 60, jen 2 zpráv za 24 h (plná váha od 5)",
"reject_reason":null,
"closed_ts":1796061054,
"decided_ts":null,
"trade_id":5,
"atr":3.331123030368456,
"sma50":552.0822800000001,
"rsi":53.59958221294528,
"outcome":{
"book":"odmitnute",
"pnl":-19.7,
"r":-1.0,
"closed":true,
"exit_reason":"stop-loss",
"tp1_hit":false
}
},
{
"id":"12",
"coin":"SOL",
"direction":"long",
"quality":67,
"components":{
"shoda zpráv a trendu":13.9,
"síla sentimentu":18.0,
"RSI":10.0,
"zisk : riziko":5.0,
"riziko trhu":10.0,
"volatilita":10.0
},
"why":"síla sentimentu 18, shoda zpráv a trendu 14",
"reasons":[
"sentiment SOL +0,31 (20 zpráv za 24 h)",
"trend: cena 71,24 $ nad 50h průměrem 71,07 $ (+0,24 %)",
"RSI 14: 52",
"ATR 14 h: 0,5816 $ (0,82 %)",
"riziko trhu: 🟢 Nízké (25/100)"
],
"news":[
{
"title":"Tokenized equity holders on Solana jump 26.9% to a record 2.2 million - Crypto Briefing",
"link":"https://news.google.com/rss/articles/CBMihAFBVV95cUxOc0w0THp5QmRzc0VaSXFUcC1UeTcyVzdxQnd6MnBoQlB1SEp0aTF1TEZhQkFocThnNHRaaTVhNVZTNm9xYXJ4UERla19JZURwNHRvaFg5M01Sc3JxWGV1QXpNYTBISUg5RzE4d1pITTZVdURxMjlPd25wZTFkU3ZReXBtcGI?oc=5",
"source":"Google News: solana",
"score":0.834,
"count":1
},
{
"title":"Solana Stablecoin Senders Jump 80%, Average Tracked Supply Rises 0.3%",
"link":"https://bitcoinist.com/solana-stablecoin-senders-growth-supply/",
"source":"Bitcoinist",
"score":0.791,
"count":1
}
],
"invalidation":"Neplatí, pokud cena před vstupem klesne pod 70,37 $ nebo se hodinová svíčka uzavře pod 50h průměrem 71,07 $.",
"entry":71.24,
"sl":70.36757182076653,
"tp1":72.5486422688502,
"tp2":72.98485635846693,
"qty":20.27680453573809,
"notional":1444.5195551259815,
"risk_usd":19.7,
"profit_tp1":14.774999999999999,
"profit_full":34.474999999999994,
"rr":2.0,
"size_factor":1.0,
"portfolio":{
"same_dir":[],
"factor":0.5,
"notes":[],
"risk_after_pct":2.52,
"risk_limit_pct":4.0,
"notional_after":4181.01
},
"signal_type":"zpravy",
"ts":1796059250,
"valid_until":1796066450,
"updated_ts":null,
"checked_ts":1796059250,
"status":"neplatny",
"invalid_reason":"cena je pod 50h průměrem, skóre kvality 49 < 60",
"reject_reason":null,
"closed_ts":1796059808,
"decided_ts":null,
"trade_id":4,
"atr":0.5816187861556459,
"sma50":71.06998800000001,
"rsi":51.583887652490056,
"outcome":{
"book":"odmitnute",
"pnl":-19.7,
"r":-1.0,
"closed":true,
"exit_reason":"stop-loss",
"tp1_hit":false
}
},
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
"pnl":6.12,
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
"pnl":-20.0,
"r":-1.0,
"closed":true,
"exit_reason":"stop-loss",
"tp1_hit":false
}
}
],
"history":[
{
"id":"15",
"coin":"BNB",
"direction":"long",
"quality":60,
"ts":1796061708,
"status":"neplatny",
"entry":552.33,
"invalid_reason":"cena je pod 50h průměrem, skóre kvality 44 < 60, jen 2 zpráv za 24 h (plná váha od 5)",
"reject_reason":null,
"signal_type":"zpravy",
"outcome":{
"book":"odmitnute",
"pnl":-19.7,
"r":-1.0,
"closed":true,
"exit_reason":"stop-loss",
"tp1_hit":false
}
},
{
"id":"12",
"coin":"SOL",
"direction":"long",
"quality":67,
"ts":1796059250,
"status":"neplatny",
"entry":71.24,
"invalid_reason":"cena je pod 50h průměrem, skóre kvality 49 < 60",
"reject_reason":null,
"signal_type":"zpravy",
"outcome":{
"book":"odmitnute",
"pnl":-19.7,
"r":-1.0,
"closed":true,
"exit_reason":"stop-loss",
"tp1_hit":false
}
},
{
"id":"13",
"coin":"BNB",
"direction":"long",
"quality":60,
"ts":1796059250,
"status":"neplatny",
"entry":553.62,
"invalid_reason":"cena je pod 50h průměrem, skóre kvality 44 < 60, jen 2 zpráv za 24 h (plná váha od 5)",
"reject_reason":null,
"signal_type":"zpravy",
"outcome":{
"book":"odmitnute",
"pnl":-19.7,
"r":-1.0,
"closed":true,
"exit_reason":"stop-loss",
"tp1_hit":false
}
},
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
"pnl":-10.0,
"r":-1.0,
"closed":true,
"exit_reason":"stop-loss",
"tp1_hit":false
}
},
{
"id":"10",
"coin":"XRP",
"direction":"short",
"quality":68,
"ts":1796055869,
"status":"beru",
"entry":0.929905,
"invalid_reason":"po snížení kvůli korelaci a limitům by byl obchod příliš malý",
"reject_reason":null,
"signal_type":"zpravy",
"outcome":{
"book":"moje",
"pnl":4.51,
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
"pnl":-20.0,
"r":-1.0,
"closed":true,
"exit_reason":"stop-loss",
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
"pnl":6.12,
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
"pnl":-20.0,
"r":-1.0,
"closed":true,
"exit_reason":"stop-loss",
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
"pnl":12.34,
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
},
"backtest_buckets":{
"graf 80+":{
"n":1275,
"winrate":40.1,
"avg_r":-0.14
},
"graf 70–79":{
"n":202,
"winrate":42.1,
"avg_r":-0.09
}
},
"v6":{
"flags":{
"A1":false,
"A2":false,
"A3":false,
"A4":false,
"B1":true,
"B2":true
},
"a1":{
"n":0
},
"hours":[
{
"key":"00–04",
"n":0,
"avg_r":null,
"blocked":false
},
{
"key":"04–08",
"n":0,
"avg_r":null,
"blocked":false
},
{
"key":"08–12",
"n":0,
"avg_r":null,
"blocked":false
},
{
"key":"12–16",
"n":0,
"avg_r":null,
"blocked":false
},
{
"key":"16–20",
"n":2,
"avg_r":-1.0,
"blocked":false
},
{
"key":"20–24",
"n":0,
"avg_r":null,
"blocked":false
},
{
"key":"víkend",
"n":0,
"avg_r":null,
"blocked":false
}
],
"hours_blocked":[],
"hour_min_n":20,
"hour_max_r":-0.2,
"sources":[
{
"source":"Google News: solana",
"n":1,
"avg_r":-1.0,
"target":1.0,
"weight":1.0
}
],
"source_min_n":15,
"ruin":{
"day":"2026-11-30",
"enough":false,
"n":2,
"min_n":30
},
"btc_hold":{
"papir":{
"since":1796038689,
"btc_start":59597.5,
"btc_now":58244,
"hold_pnl":-45.42,
"hold_pct":-2.27,
"account_pnl":26.13,
"diff_pct":3.58,
"curve":[
[
1796038689,
2000.0
],
[
1796039205,
1999.59
],
[
1796043657,
1998.6
],
[
1796048342,
1983.96
],
[
1796052161,
1974.02
],
[
1796055869,
1982.53
],
[
1796059808,
1987.31
],
[
1796063498,
1964.94
],
[
1796065869,
1954.58
]
]
},
"moje":{
"since":1796041672,
"btc_start":59316.5,
"btc_now":58244,
"hold_pnl":-36.16,
"hold_pct":-1.81,
"account_pnl":-13.15,
"diff_pct":1.15,
"curve":[
[
1796041672,
2000.0
],
[
1796046233,
1999.05
],
[
1796051489,
1983.37
],
[
1796055869,
1991.92
],
[
1796059808,
1996.73
],
[
1796063498,
1974.25
],
[
1796065869,
1963.84
]
]
},
"papir_graf":{
"since":1796060450,
"btc_start":59219.4,
"btc_now":58244,
"hold_pnl":-32.94,
"hold_pct":-1.65,
"account_pnl":5.31,
"diff_pct":1.91,
"curve":[
[
1796060450,
2000.0
],
[
1796064053,
1977.49
],
[
1796065869,
1967.06
]
]
}
},
"journal_n":0
}
};
