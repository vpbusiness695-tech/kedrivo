window.KEDRIVO = {
"generated":1796083285,
"generated_text":"1. 12. 2026 01:01",
"url":"https://vpbusiness695-tech.github.io/kedrivo/",
"risk":{
"score":26,
"level":"green",
"emoji":"🟢",
"label":"Nízké",
"popis":"klidný trh, neutrální až pozitivní zprávy",
"components":[
{
"nazev":"Volatilita za poslední hodiny (14 h)",
"body":0.9,
"max":20,
"hodnota":"1,07× běžné úrovně (ATR BTC 0,68 %, ETH 0,72 %)",
"popis":"Průměrný hodinový pohyb BTC/ETH za 14 h dělený průměrem za 30 dní; 1× = normál, 2,5× a víc = bouře."
},
{
"nazev":"Volatilita za poslední dny (ATR 14 dní)",
"body":8.3,
"max":15,
"hodnota":"4,21 % ceny",
"popis":"Průměrný denní rozsah BTC/ETH v % ceny; 2 % = klid, 6 % a víc = bouře."
},
{
"nazev":"Sentiment zpráv",
"body":3.0,
"max":20,
"hodnota":"−0,12 z 374 událostí (kladné 23 %, záporné 35 %)",
"popis":"Negativní nálada zvyšuje riziko; smíšené zprávy (aspoň 35 % silně kladných i záporných) přidají 5 bodů."
},
{
"nazev":"Náhlý pohyb ceny (1 h)",
"body":3.9,
"max":15,
"hodnota":"0,78 % (SOL)",
"popis":"Největší hodinová změna ze všech sledovaných mincí; nad 3 % u BTC/ETH = vysoké riziko."
},
{
"nazev":"Makro událost (Fed, CPI, NFP…)",
"body":0.0,
"max":10,
"hodnota":"Pracovní trh USA (NFP, nezaměstnanost, mzdy) za 85 h",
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
"body":0.2,
"max":10,
"hodnota":"likvidace 1 h 1,3 mil. $, 24 h 33,4 mil. $; funding max +0,010 %",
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
"min":5128.6,
"hodin":85.5,
"reakce":"Silný trh práce = méně důvodů snižovat sazby (spíš negativní pro krypto), slabý = naopak. Reakce bývá prudká v prvních minutách."
},
{
"nazev":"Fed – rozhodnutí o sazbách (FOMC)",
"ts":1796842800,
"druh":"fed",
"detail":[],
"zdroj":"ručně",
"min":12658.6,
"hodin":211.0,
"reakce":"Trh reaguje hlavně na odchylku od očekávání a na tón: jestřábí (déle vysoké sazby) = negativní, holubičí = pozitivní. Volatilita trvá i během tiskové konference."
},
{
"nazev":"Inflace USA (CPI)",
"ts":1796909400,
"druh":"cpi",
"detail":[],
"zdroj":"ručně",
"min":13768.6,
"hodin":229.5,
"reakce":"Vyšší než očekávaná inflace obvykle znamená déle vysoké sazby → tlak na krypto i akcie; nižší bývá pro krypto pozitivní. Pohyb 1–3 % během minut není výjimkou."
}
]
},
"limits":{
"papir":{
"capital":2001.35,
"realized":1.3500000000000005,
"pnl_day":19.060000000000002,
"pnl_week":1.3500000000000005,
"day_limit":118.9374,
"week_limit":240.0,
"day_used_pct":0.0,
"week_used_pct":0.0,
"streak":0,
"streak_max":3,
"pause_until":1796166300,
"open":1,
"open_max":4,
"day_hit":false,
"week_hit":false,
"pause":true,
"blocks":[
"papír: pauza po 3 ztrátách v řadě"
],
"trading_allowed":false,
"label":"papír"
},
"moje":{
"capital":1930.15,
"realized":-69.85,
"pnl_day":0,
"pnl_week":-69.85,
"day_limit":115.809,
"week_limit":240.0,
"day_used_pct":0.0,
"week_used_pct":29.104166666666664,
"streak":2,
"streak_max":3,
"pause_until":1796163060,
"open":0,
"open_max":4,
"day_hit":false,
"week_hit":false,
"pause":true,
"blocks":[
"moje: pauza po 3 ztrátách v řadě"
],
"trading_allowed":false,
"label":"moje"
},
"papir_graf":{
"capital":2018.82,
"realized":18.82,
"pnl_day":58.82,
"pnl_week":18.82,
"day_limit":117.6,
"week_limit":240.0,
"day_used_pct":0.0,
"week_used_pct":0.0,
"streak":0,
"streak_max":3,
"pause_until":null,
"open":0,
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
"equity":1999.27,
"realized":1.3500000000000005,
"unrealized":-2.08,
"pnl_hour":-3.490000000000009,
"pnl_day":-3.490000000000009,
"pnl_total":-0.7300000000000182,
"trades":8,
"wins":3,
"losses":5,
"winrate":37.5,
"max_dd":2.3338117614675298,
"cur_dd":1.7287312479109764,
"avg_r":-0.155,
"avg_win":23.2,
"avg_loss":-13.65,
"open":1
},
"moje":{
"equity":1930.15,
"realized":-69.85,
"unrealized":0,
"pnl_hour":0.0,
"pnl_day":0.0,
"pnl_total":-69.84999999999991,
"trades":5,
"wins":0,
"losses":5,
"winrate":0.0,
"max_dd":3.4924999999999957,
"cur_dd":3.4924999999999957,
"avg_r":-1.0,
"avg_win":null,
"avg_loss":-13.969999999999999,
"open":0
},
"odmitnute":{
"equity":1951.79,
"realized":-48.209999999999994,
"unrealized":0,
"pnl_hour":0.0,
"pnl_day":0.0,
"pnl_total":-48.210000000000036,
"trades":9,
"wins":2,
"losses":7,
"winrate":22.22222222222222,
"max_dd":4.841499999999996,
"cur_dd":2.410500000000002,
"avg_r":-0.4555555555555555,
"avg_win":35.295,
"avg_loss":-16.97142857142857,
"open":0
},
"papir_graf":{
"equity":2018.82,
"realized":18.82,
"unrealized":0,
"pnl_hour":0.0,
"pnl_day":12.279999999999973,
"pnl_total":18.819999999999936,
"trades":2,
"wins":1,
"losses":1,
"winrate":50.0,
"max_dd":0.8150149493906054,
"cur_dd":0.0,
"avg_r":0.235,
"avg_win":58.82,
"avg_loss":-40.0,
"open":0
},
"stin_posuvny":{
"equity":2004.2,
"realized":-20.04,
"unrealized":24.240000000000002,
"pnl_hour":-5.129999999999882,
"pnl_day":0.4700000000000273,
"pnl_total":4.2000000000000455,
"trades":2,
"wins":0,
"losses":2,
"winrate":0.0,
"max_dd":0.5014999999999986,
"cur_dd":0.2553089835915396,
"avg_r":-1.0,
"avg_win":null,
"avg_loss":-10.02,
"open":2
}
},
"coins":[
{
"sym":"BTC",
"name":"Bitcoin",
"paper":true,
"price":59553,
"change1h":0.4878180477491334,
"change24h":-0.6298067258305371,
"sma50":59397.337999999996,
"rsi":58.67749060796772,
"atr_h":405.73456494570803,
"atr_h_pct":0.6812999596085975,
"atr_d_pct":3.885760406229002,
"stale":false,
"sentiment":-0.09,
"news_n":143,
"top":{
"title":"Mercado Bitcoin Restores Order-Book Trading After Hack - The Defiant",
"link":"https://news.google.com/rss/articles/CBMikAFBVV95cUxPSzJlMy1iVEJQUlZURXpkQ25fY0NKWGFaVUszYV9DMGJ1V0ozQ2V3TExZYTZKVG9YODRFZEV3OVBmSThNTDhvRmJvS2cwOXpVbFdOTUR2TXg3aXlrOGNkeC01LU1Qd2hwdHowVU1tdEFIUlVId1VkOUJhd2RtcGplTDZVbDhSQXo3ZllLSDdYcFQ?oc=5",
"source":"Google News: bitcoin",
"published":1796067616,
"score":-0.905,
"coins":[
"BTC"
],
"count":3,
"sources":[
"Cointelegraph",
"Google News: bitcoin",
"The Defiant"
],
"macro":false,
"big":true
},
"status":"long by prošel, ale je blokován",
"quality":60,
"suggestion":null,
"sizing":{
"sl_dist":608.6018474185621,
"sl_pct":1.0219499394128961,
"risk_usd":19.3015,
"qty":0.027910489871778108,
"notional":1662.1534033340017,
"quality_factor":0.5
}
},
{
"sym":"ETH",
"name":"Ethereum",
"paper":true,
"price":1663.71,
"change1h":0.26637899342489835,
"change24h":0.6142349538376216,
"sma50":1650.1660000000002,
"rsi":59.87219267697258,
"atr_h":11.961215932209116,
"atr_h_pct":0.7189483703415328,
"atr_d_pct":4.525179146580203,
"stale":false,
"sentiment":-0.105,
"news_n":48,
"top":{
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
"status":"bez návrhu – nejlepší short skóre 44: cena je nad 50h průměrem, skóre kvality 44 < 60",
"quality":44,
"suggestion":null,
"sizing":{
"sl_dist":17.941823898313675,
"sl_pct":1.0784225555122993,
"risk_usd":38.603,
"qty":1.905525031350087,
"notional":3170.2410499074535,
"quality_factor":1.0
}
},
{
"sym":"SOL",
"name":"Solana",
"paper":true,
"price":72.48,
"change1h":0.7789231894415938,
"change24h":1.699414184408794,
"sma50":71.293042,
"rsi":69.42965650512409,
"atr_h":0.5205803342988122,
"atr_h_pct":0.7182399755778314,
"atr_d_pct":4.6280640827882,
"stale":false,
"sentiment":0.315,
"news_n":17,
"top":{
"title":"Tokenized equity holders on Solana jump 26.9% to a record 2.2 million - Crypto Briefing",
"link":"https://news.google.com/rss/articles/CBMihAFBVV95cUxOc0w0THp5QmRzc0VaSXFUcC1UeTcyVzdxQnd6MnBoQlB1SEp0aTF1TEZhQkFocThnNHRaaTVhNVZTNm9xYXJ4UERla19JZURwNHRvaFg5M01Sc3JxWGV1QXpNYTBISUg5RzE4d1pITTZVdURxMjlPd25wZTFkU3ZReXBtcGI?oc=5",
"source":"Google News: solana",
"published":1796036159,
"score":0.834,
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
"status":"long by prošel, ale je blokován",
"quality":75,
"suggestion":null,
"sizing":{
"sl_dist":0.7808705014482183,
"sl_pct":1.077359963366747,
"risk_usd":38.603,
"qty":43.77770450731986,
"notional":3173.008022690544,
"quality_factor":1.0
}
},
{
"sym":"XRP",
"name":"XRP",
"paper":true,
"price":0.942183,
"change1h":0.17958647264095795,
"change24h":0.455755136786687,
"sma50":0.9356156400000001,
"rsi":62.70427924129027,
"atr_h":0.00610273401679645,
"atr_h_pct":0.6477227902431322,
"atr_d_pct":4.528252943409271,
"stale":false,
"sentiment":0.251,
"news_n":47,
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
"status":"long by prošel, ale je blokován",
"quality":83,
"suggestion":null,
"sizing":{
"sl_dist":0.009154101025194674,
"sl_pct":0.9715841853646983,
"risk_usd":38.603,
"qty":3688.1555765437415,
"notional":3474.917485574712,
"quality_factor":1.0
}
},
{
"sym":"BNB",
"name":"BNB",
"paper":true,
"price":554.2,
"change1h":0.12701062517053163,
"change24h":-0.010276446719954214,
"sma50":551.93658,
"rsi":60.05823158700822,
"atr_h":2.8289525190401252,
"atr_h_pct":0.5104569684301922,
"atr_d_pct":3.5582599813431663,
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
"status":"long by prošel, ale je blokován",
"quality":69,
"suggestion":null,
"sizing":{
"sl_dist":4.243428778560188,
"sl_pct":0.7656854526452882,
"risk_usd":19.3015,
"qty":3.8477268764508357,
"notional":2132.4102349290533,
"quality_factor":0.5
}
},
{
"sym":"DOGE",
"name":"Dogecoin",
"paper":true,
"price":0.059268,
"change1h":0.5645173605631992,
"change24h":3.19964382357531,
"sma50":0.057564354,
"rsi":69.00444674719954,
"atr_h":0.0004631969630458594,
"atr_h_pct":0.781529599523958,
"atr_d_pct":4.645805296365923,
"stale":false,
"sentiment":-0.264,
"news_n":13,
"top":{
"title":"90% crash: Can Dogecoin (DOGE) survive its collapse? - www.tmgm.com",
"link":"https://news.google.com/rss/articles/CBMixwFBVV95cUxPMWFPSnRmb2pzeExyQXJEVEJvczFBQ3dOd0lHWXg3aE8wWTFXRmtjTnVBbjM1eXAyUGEtSHdUNnZQazRLenhNV25rTElBT1RqVnUxY1pOQ1pRSFVOR0ZhODd4TnZ5ZUNNRnZRbDRTY3Q4Z1gyTWVqRlNMNHhjbTNEMklxb0g0aEJmRlNobzNicTU4VGlOSkREZVdQTGFOa2FRRGNxaWtZX0lpNFhvN2dJWGk2TmowZ2ZHVVctcl9KR0FqYkp5RGNF?oc=5",
"source":"Google News: dogecoin",
"published":1796049690,
"score":-0.952,
"coins":[
"DOGE"
],
"count":3,
"sources":[
"Google News: dogecoin"
],
"macro":false,
"big":true
},
"status":"bez návrhu – nejlepší short skóre 43: cena je nad 50h průměrem, skóre kvality 43 < 60",
"quality":43,
"suggestion":null,
"sizing":{
"sl_dist":0.0006947954445687891,
"sl_pct":1.172294399285937,
"risk_usd":38.603,
"qty":49663.939703923315,
"notional":2943.482378372127,
"quality_factor":1.0
}
},
{
"sym":"ADA",
"name":"Cardano",
"paper":true,
"price":0.147171,
"change1h":0.6510781772546714,
"change24h":2.1356795704535654,
"sma50":0.14392792,
"rsi":65.74555851503816,
"atr_h":0.0012054854940939583,
"atr_h_pct":0.8191053224439314,
"atr_d_pct":4.805364106634257,
"stale":false,
"sentiment":-0.161,
"news_n":14,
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
"status":"bez návrhu – nejlepší short skóre 37: zprávy nepodporují short (sentiment −0,16), cena je nad 50h průměrem, skóre kvality 37 < 60",
"quality":37,
"suggestion":null,
"sizing":{
"sl_dist":0.0018082282411409373,
"sl_pct":1.228657983665897,
"risk_usd":38.603,
"qty":19176.832549051946,
"notional":2822.273623076524,
"quality_factor":1.0
}
},
{
"sym":"AVAX",
"name":"Avalanche",
"paper":true,
"price":6.58,
"change1h":0.6528669240606133,
"change24h":3.1472153232326177,
"sma50":6.4131172,
"rsi":67.74979832634179,
"atr_h":0.050525963221154706,
"atr_h_pct":0.7678717814765152,
"atr_d_pct":5.4848301414791,
"stale":false,
"sentiment":-0.157,
"news_n":2,
"top":{
"title":"Crypto Evening Wrap: Bitcoin Slides While Dogecoin and Avalanche Climb - Business Upturn",
"link":"https://news.google.com/rss/articles/CBMixAFBVV95cUxPMnR6MF9wOUlzalh5bnYzV0ZUcHR4UllWOF80NkpFLWpSeDdETUE2NXhObGhXcjRDWllKZ2pUNWRDUjdWVXBpU0FoZl9VOHc2SVNZSE1fNTdjRXV6UUNYZWF5VGpINFo4S09PR1l4Nk5HNXVSRkZ1V0xyREtiM05XN01yNDc4VnZlRmlGOUM0Y0VNdkhVNGhGeVV5elk1Ri10MTRUZVI3MEg0M3VoeElEXzZYSlhCekZwRkQ0anFsc3llUld5?oc=5",
"source":"Google News: dogecoin",
"published":1796079300,
"score":-0.537,
"coins":[
"AVAX",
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
"status":"bez návrhu – nejlepší short skóre 32: zprávy nepodporují short (sentiment −0,16), cena je nad 50h průměrem, skóre kvality 32 < 60, jen 2 zpráv za 24 h (plná váha od 5)",
"quality":32,
"suggestion":null,
"sizing":{
"sl_dist":0.07578894483173206,
"sl_pct":1.151807672214773,
"risk_usd":38.603,
"qty":454.4315206881768,
"notional":2990.1594061282035,
"quality_factor":1.0
}
},
{
"sym":"LINK",
"name":"Chainlink",
"paper":true,
"price":9.21,
"change1h":0.10869565217392907,
"change24h":0.7079683693454205,
"sma50":9.131051,
"rsi":61.03581533784036,
"atr_h":0.0696332851293983,
"atr_h_pct":0.7560617277893409,
"atr_d_pct":4.794277457856825,
"stale":false,
"sentiment":-0.196,
"news_n":10,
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
"status":"bez návrhu – nejlepší short skóre 39: zprávy nepodporují short (sentiment −0,20), cena je nad 50h průměrem, skóre kvality 39 < 60",
"quality":39,
"suggestion":null,
"sizing":{
"sl_dist":0.10444992769409744,
"sl_pct":1.1340925916840112,
"risk_usd":38.603,
"qty":329.1782421942887,
"notional":3031.7316106093995,
"quality_factor":1.0
}
},
{
"sym":"LTC",
"name":"Litecoin",
"paper":true,
"price":43.85,
"change1h":0.2856482889690426,
"change24h":0.6101589364092961,
"sma50":43.428757999999995,
"rsi":61.86356847721111,
"atr_h":0.3260390061134485,
"atr_h_pct":0.7435325110911025,
"atr_d_pct":4.600222870459549,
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
"status":"bez návrhu – nejlepší short skóre 45: cena je nad 50h průměrem, skóre kvality 45 < 60, jen 3 zpráv za 24 h (plná váha od 5)",
"quality":45,
"suggestion":null,
"sizing":{
"sl_dist":0.48905850917017274,
"sl_pct":1.1152987666366538,
"risk_usd":38.603,
"qty":70.17372687411904,
"notional":3077.11792343012,
"quality_factor":1.0
}
}
],
"blocks":[
"papír: pauza po 3 ztrátách v řadě",
"moje: pauza po 3 ztrátách v řadě"
],
"candidates":[
{
"coin":"XRP",
"direction":"long",
"quality":83,
"components":{
"shoda zpráv a trendu":24.3,
"síla sentimentu":24.6,
"RSI":9.2,
"zisk : riziko":5.0,
"riziko trhu":10.0,
"volatilita":10.0
},
"failed":[],
"valid":true
},
{
"coin":"SOL",
"direction":"long",
"quality":75,
"components":{
"shoda zpráv a trendu":30.0,
"síla sentimentu":18.4,
"RSI":1.8,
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
"quality":69,
"components":{
"shoda zpráv a trendu":20.7,
"síla sentimentu":13.5,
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
"direction":"long",
"quality":60,
"components":{
"shoda zpráv a trendu":15.1,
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
"coin":"LTC",
"direction":"short",
"quality":45,
"components":{
"shoda zpráv a trendu":0.0,
"síla sentimentu":16.6,
"RSI":3.0,
"zisk : riziko":5.0,
"riziko trhu":10.0,
"volatilita":10.0
},
"failed":[
"cena je nad 50h průměrem",
"skóre kvality 45 < 60",
"jen 3 zpráv za 24 h (plná váha od 5)"
],
"valid":false
},
{
"coin":"ETH",
"direction":"short",
"quality":44,
"components":{
"shoda zpráv a trendu":0.0,
"síla sentimentu":16.1,
"RSI":3.0,
"zisk : riziko":5.0,
"riziko trhu":10.0,
"volatilita":10.0
},
"failed":[
"cena je nad 50h průměrem",
"skóre kvality 44 < 60"
],
"valid":false
},
{
"coin":"BTC",
"direction":"short",
"quality":43,
"components":{
"shoda zpráv a trendu":0.0,
"síla sentimentu":15.2,
"RSI":3.0,
"zisk : riziko":5.0,
"riziko trhu":10.0,
"volatilita":10.0
},
"failed":[
"cena je nad 50h průměrem",
"skóre kvality 43 < 60"
],
"valid":false
},
{
"coin":"DOGE",
"direction":"short",
"quality":43,
"components":{
"shoda zpráv a trendu":0.0,
"síla sentimentu":15.4,
"RSI":3.0,
"zisk : riziko":5.0,
"riziko trhu":10.0,
"volatilita":10.0
},
"failed":[
"cena je nad 50h průměrem",
"skóre kvality 43 < 60"
],
"valid":false
},
{
"coin":"LINK",
"direction":"short",
"quality":39,
"components":{
"shoda zpráv a trendu":0.0,
"síla sentimentu":11.4,
"RSI":3.0,
"zisk : riziko":5.0,
"riziko trhu":10.0,
"volatilita":10.0
},
"failed":[
"zprávy nepodporují short (sentiment −0,20)",
"cena je nad 50h průměrem",
"skóre kvality 39 < 60"
],
"valid":false
},
{
"coin":"XRP",
"direction":"short",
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
"zprávy nepodporují short (sentiment +0,25)",
"cena je nad 50h průměrem",
"skóre kvality 38 < 60"
],
"valid":false
},
{
"coin":"ADA",
"direction":"short",
"quality":37,
"components":{
"shoda zpráv a trendu":0.0,
"síla sentimentu":9.4,
"RSI":3.0,
"zisk : riziko":5.0,
"riziko trhu":10.0,
"volatilita":10.0
},
"failed":[
"zprávy nepodporují short (sentiment −0,16)",
"cena je nad 50h průměrem",
"skóre kvality 37 < 60"
],
"valid":false
},
{
"coin":"ETH",
"direction":"long",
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
"zprávy nepodporují long (sentiment −0,10)",
"skóre kvality 35 < 60"
],
"valid":false
},
{
"coin":"LINK",
"direction":"long",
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
"zprávy nepodporují long (sentiment −0,20)",
"skóre kvality 35 < 60"
],
"valid":false
},
{
"coin":"LTC",
"direction":"long",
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
"zprávy nepodporují long (sentiment −0,47)",
"skóre kvality 35 < 60",
"jen 3 zpráv za 24 h (plná váha od 5)"
],
"valid":false
},
{
"coin":"AVAX",
"direction":"short",
"quality":32,
"components":{
"shoda zpráv a trendu":0.0,
"síla sentimentu":3.7,
"RSI":3.0,
"zisk : riziko":5.0,
"riziko trhu":10.0,
"volatilita":10.0
},
"failed":[
"zprávy nepodporují short (sentiment −0,16)",
"cena je nad 50h průměrem",
"skóre kvality 32 < 60",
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
"RSI":5.9,
"zisk : riziko":5.0,
"riziko trhu":10.0,
"volatilita":10.0
},
"failed":[
"zprávy nepodporují long (sentiment −0,16)",
"skóre kvality 31 < 60"
],
"valid":false
},
{
"coin":"AVAX",
"direction":"long",
"quality":29,
"components":{
"shoda zpráv a trendu":0.0,
"síla sentimentu":0.0,
"RSI":3.7,
"zisk : riziko":5.0,
"riziko trhu":10.0,
"volatilita":10.0
},
"failed":[
"zprávy nepodporují long (sentiment −0,16)",
"skóre kvality 29 < 60",
"jen 2 zpráv za 24 h (plná váha od 5)"
],
"valid":false
},
{
"coin":"SOL",
"direction":"short",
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
"zprávy nepodporují short (sentiment +0,32)",
"cena je nad 50h průměrem",
"skóre kvality 28 < 60"
],
"valid":false
},
{
"coin":"BNB",
"direction":"short",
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
"zprávy nepodporují short (sentiment +0,58)",
"cena je nad 50h průměrem",
"skóre kvality 28 < 60",
"jen 2 zpráv za 24 h (plná váha od 5)"
],
"valid":false
},
{
"coin":"DOGE",
"direction":"long",
"quality":27,
"components":{
"shoda zpráv a trendu":0.0,
"síla sentimentu":0.0,
"RSI":2.3,
"zisk : riziko":5.0,
"riziko trhu":10.0,
"volatilita":10.0
},
"failed":[
"zprávy nepodporují long (sentiment −0,26)",
"skóre kvality 27 < 60"
],
"valid":false
}
],
"suggestions_active":[],
"sentiment":{
"overall":-0.121,
"n":374,
"pos_share":0.233,
"neg_share":0.348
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
"fetched":1796080259
},
"liq":{
"h1_usd":1266278.4692688887,
"h24_usd":33391169.20538,
"h24_long":25160376.20538,
"h24_short":8230792.0,
"partial":false,
"last2h":1296496.20538,
"now":1796083285,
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
1848803
],
[
1796068800,
1417430
],
[
1796072400,
650140
],
[
1796076000,
2759416
],
[
1796079600,
1279810
],
[
1796083200,
16686
]
],
"funding":{
"BTC":-1.70604080742e-05,
"ETH":3.32670071625e-05,
"SOL":9.10824222738e-05,
"XRP":6.78834128311e-05,
"BNB":3.35970653851e-05,
"DOGE":5.17849301366e-05,
"ADA":7.68470905602e-05,
"AVAX":-4.17730833193e-05,
"LINK":2.5369770065e-05,
"LTC":9.85917331677e-05
}
},
"funding":{
"BTC":-1.70604080742e-05,
"ETH":3.32670071625e-05,
"SOL":9.10824222738e-05,
"XRP":6.78834128311e-05,
"BNB":3.35970653851e-05,
"DOGE":5.17849301366e-05,
"ADA":7.68470905602e-05,
"AVAX":-4.17730833193e-05,
"LINK":2.5369770065e-05,
"LTC":9.85917331677e-05
}
},
"books":{
"papir":{
"open":[
{
"id":9,
"coin":"XRP",
"direction":"long",
"entry":0.942499,
"sl":0.9322875121085064,
"sl_initial":0.9322875121085064,
"tp1":0.9578162318372405,
"tp2":0.9629219757829873,
"qty":860.0823452211938,
"risk_usd":9.91,
"notional":810.63,
"entry_ts":1796077259,
"unrealized":-2.08,
"tp1_hit":false,
"reason":"„XRP News Today: $2.87B RLUSD Supply Surges as XRP Price Rebounds - CoinGabbar“; sentiment XRP +0,20 (45 zpráv za 24 h); trend: cena 0,9425 $ nad 50h průměrem 0,9348 $; RSI 14: 62",
"quality":77,
"kind":"papir",
"signal_type":"zpravy",
"suggestion_id":null
}
],
"closed":[
{
"id":7,
"coin":"AVAX",
"direction":"long",
"entry":6.46,
"sl":6.46,
"sl_initial":6.385576202250986,
"tp1":6.571635696623521,
"tp2":6.608847595498028,
"qty":240.03754375036786,
"risk_usd":20.02,
"notional":1550.64,
"entry_ts":1796076086,
"exit":6.608847595498028,
"exit_ts":1796080560,
"exit_reason":"cíl 2",
"pnl":29.07,
"r":1.45,
"unrealized":0.0,
"tp1_hit":true,
"reason":"„Avalanche targets institutional finance with to... - Pluang“; sentiment AVAX +0,36 (1 zpráv za 24 h); trend: cena 6,460 $ nad 50h průměrem 6,407 $; RSI 14: 57",
"quality":63,
"kind":"papir",
"signal_type":"zpravy",
"suggestion_id":null
},
{
"id":8,
"coin":"BTC",
"direction":"short",
"entry":58983,
"sl":59603.2340114772,
"sl_initial":59603.2340114772,
"tp1":58052.648982784194,
"tp2":57742.5319770456,
"qty":0.014236089689219855,
"risk_usd":10.01,
"notional":839.69,
"entry_ts":1796076666,
"exit":59603.2340114772,
"exit_ts":1796079900,
"exit_reason":"stop-loss",
"pnl":-10.01,
"r":-1.0,
"unrealized":0.0,
"tp1_hit":false,
"reason":"„Anthropic’s AI ‘Bombshell’ Has Already Hit Bitcoin As Traders Brace For $2 Trillion Crypto“; sentiment BTC −0,04 (131 zpráv za 24 h); trend: cena 58 983 $ pod 50h průměrem 59 347 $; RSI 14: 51",
"quality":65,
"kind":"papir",
"signal_type":"zpravy",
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
"exit":1657.999270899954,
"exit_ts":1796076960,
"exit_reason":"stop-loss",
"pnl":-20.0,
"r":-1.0,
"unrealized":0.0,
"tp1_hit":false,
"reason":"„Blockaid Detects Ongoing Atoshi Router Proxy Exploit on Ethereum - Tekedia“; sentiment ETH −0,04 (23 zpráv za 24 h); trend: cena 1 640 $ pod 50h průměrem 1 652 $; RSI 14: 42",
"quality":70,
"kind":"papir",
"suggestion_id":null
},
{
"id":6,
"coin":"BTC",
"direction":"short",
"entry":58188,
"sl":58840.43027594859,
"sl_initial":58840.43027594859,
"tp1":57209.35458607712,
"tp2":56883.13944810282,
"qty":0.013663712915620567,
"risk_usd":10.03,
"notional":795.06,
"entry_ts":1796071262,
"exit":58840.43027594859,
"exit_ts":1796073180,
"exit_reason":"stop-loss",
"pnl":-10.03,
"r":-1.0,
"unrealized":0.0,
"tp1_hit":false,
"reason":"„Trader who nailed 2018 Bitcoin crash admits his model is broken - Yahoo Finance“; sentiment BTC +0,00 (126 zpráv za 24 h); trend: cena 58 188 $ pod 50h průměrem 59 398 $; RSI 14: 35",
"quality":71,
"kind":"papir",
"signal_type":"zpravy",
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
"exit":43.34,
"exit_ts":1796071980,
"exit_reason":"break-even",
"pnl":5.53,
"r":0.56,
"unrealized":0.0,
"tp1_hit":true,
"reason":"„Bitcoin spot ETFs see $5.7 billion outflows in November; Zcash, Litecoin, XRP at risk - 디지“; sentiment LTC −0,47 (3 zpráv za 24 h); trend: cena 43,34 $ pod 50h průměrem 43,56 $; RSI 14: 49",
"quality":71,
"kind":"papir",
"signal_type":"zpravy",
"suggestion_id":null
},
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
"exit":58072.99749990333,
"exit_ts":1796067561,
"exit_reason":"cíl 2",
"pnl":35.0,
"r":1.75,
"unrealized":0.0,
"tp1_hit":true,
"reason":"„Bitcoin ETFs near $6B in outflows before November’s final session“; sentiment BTC −0,06 (62 zpráv za 24 h); trend: cena 59 247 $ pod 50h průměrem 59 548 $; RSI 14: 42",
"quality":68,
"kind":"papir",
"suggestion_id":null
},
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
"open":[],
"closed":[
{
"id":5,
"coin":"BTC",
"direction":"short",
"entry":58748,
"sl":59413.26178685022,
"sl_initial":59413.26178685022,
"tp1":57750.107319724666,
"tp2":57417.47642629956,
"qty":0.013168895142758964,
"risk_usd":9.85,
"notional":773.65,
"entry_ts":1796073071,
"exit":59413.26178685022,
"exit_ts":1796077080,
"exit_reason":"stop-loss",
"pnl":-9.85,
"r":-1.0,
"unrealized":0.0,
"tp1_hit":false,
"reason":"„Trader who nailed 2018 Bitcoin crash admits his model is broken - Yahoo Finance“; sentiment BTC +0,01 (127 zpráv za 24 h); trend: cena 58 748 $ pod 50h průměrem 59 383 $; RSI 14: 46",
"quality":74,
"kind":"moje",
"signal_type":"zpravy",
"suggestion_id":"16"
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
"exit":1657.999270899954,
"exit_ts":1796076960,
"exit_reason":"stop-loss",
"pnl":-20.0,
"r":-1.0,
"unrealized":0.0,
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
"exit":0.940122706557552,
"exit_ts":1796076660,
"exit_reason":"stop-loss",
"pnl":-10.0,
"r":-1.0,
"unrealized":0.0,
"tp1_hit":false,
"reason":"„Ripple (XRP) Price Analysis: Will $0.92 Support Hold or Trigger Another Drop Crash? - Cryp“; sentiment XRP +0,09 (26 zpráv za 24 h); trend: cena 0,9299 $ pod 50h průměrem 0,9368 $; RSI 14: 42",
"quality":68,
"kind":"moje",
"signal_type":"zpravy",
"suggestion_id":"10"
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
"open":[],
"closed":[
{
"id":9,
"coin":"SOL",
"direction":"long",
"entry":71.16,
"sl":71.16,
"sl_initial":70.36085319723988,
"tp1":72.35872020414018,
"tp2":72.75829360552024,
"qty":32.34294713375319,
"risk_usd":29.05,
"notional":2301.52,
"entry_ts":1796075460,
"exit":72.75829360552024,
"exit_ts":1796081880,
"exit_reason":"cíl 2",
"pnl":41.99,
"r":1.45,
"unrealized":0.0,
"tp1_hit":true,
"reason":"„Tokenized equity holders on Solana jump 26.9% to a record 2.2 million - Crypto Briefing“; sentiment SOL +0,33 (17 zpráv za 24 h); trend: cena 71,37 $ nad 50h průměrem 71,11 $; RSI 14: 57",
"quality":71,
"kind":"odmitnute",
"signal_type":"zpravy",
"source":"neplatny",
"reject_reason":"moje: pauza po 3 ztrátách v řadě",
"suggestion_id":"17"
},
{
"id":10,
"coin":"AVAX",
"direction":"long",
"entry":6.46,
"sl":6.46,
"sl_initial":6.385576202250986,
"tp1":6.571635696623521,
"tp2":6.608847595498028,
"qty":236.16656987160934,
"risk_usd":19.7,
"notional":1525.64,
"entry_ts":1796076086,
"exit":6.608847595498028,
"exit_ts":1796080560,
"exit_reason":"cíl 2",
"pnl":28.6,
"r":1.45,
"unrealized":0.0,
"tp1_hit":true,
"reason":"„Avalanche targets institutional finance with to... - Pluang“; sentiment AVAX +0,36 (1 zpráv za 24 h); trend: cena 6,460 $ nad 50h průměrem 6,407 $; RSI 14: 57",
"quality":63,
"kind":"odmitnute",
"signal_type":"zpravy",
"source":"neplatny",
"reject_reason":"moje: pauza po 3 ztrátách v řadě",
"suggestion_id":"18"
},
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
"exit":0.9391595686004406,
"exit_ts":1796076600,
"exit_reason":"stop-loss",
"pnl":-20.0,
"r":-1.0,
"unrealized":0.0,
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
"id":8,
"coin":"LTC",
"direction":"short",
"entry":43.04,
"sl":43.58390205087396,
"sl_initial":43.58390205087396,
"tp1":42.22414692368906,
"tp2":41.952195898252086,
"qty":16.293412909539384,
"risk_usd":9.85,
"notional":701.27,
"entry_ts":1796059250,
"exit":43.58390205087396,
"exit_ts":1796076180,
"exit_reason":"stop-loss",
"pnl":-9.85,
"r":-1.0,
"unrealized":0.0,
"tp1_hit":false,
"reason":"„Bitcoin spot ETFs see $5.7 billion outflows in November; Zcash, Litecoin, XRP at risk - 디지“; sentiment LTC −0,47 (3 zpráv za 24 h); trend: cena 43,18 $ pod 50h průměrem 43,45 $; RSI 14: 49",
"quality":72,
"kind":"odmitnute",
"signal_type":"zpravy",
"source":"neplatny",
"reject_reason":"po snížení kvůli korelaci a limitům by byl obchod příliš malý",
"suggestion_id":"11"
},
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
"id":7,
"coin":"BTC",
"direction":"short",
"entry":58298,
"sl":58961.09041249888,
"sl_initial":58961.09041249888,
"tp1":57303.36438125168,
"tp2":56971.81917500224,
"qty":0.013218428716773076,
"risk_usd":9.85,
"notional":770.61,
"entry_ts":1796059808,
"exit":58961.09041249888,
"exit_ts":1796059920,
"exit_reason":"stop-loss",
"pnl":-9.85,
"r":-1.0,
"unrealized":0.0,
"tp1_hit":false,
"reason":"„Bitcoin ETFs near $6B in outflows before November’s final session“; sentiment BTC +0,03 (115 zpráv za 24 h); trend: cena 58 244 $ pod 50h průměrem 59 465 $; RSI 14: 33",
"quality":70,
"kind":"odmitnute",
"signal_type":"zpravy",
"source":"neplatny",
"reject_reason":"po snížení kvůli korelaci a limitům by byl obchod příliš malý",
"suggestion_id":"14"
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
"open":[],
"closed":[
{
"id":1,
"coin":"DOGE",
"direction":"long",
"entry":0.057986,
"sl":0.057986,
"sl_initial":0.05726801955290307,
"tp1":0.05906297067064541,
"tp2":0.059421960894193875,
"qty":50083.99958292016,
"risk_usd":40.0,
"notional":2904.17,
"entry_ts":1796062862,
"exit":0.059421960894193875,
"exit_ts":1796080500,
"exit_reason":"cíl 2",
"pnl":58.82,
"r":1.47,
"unrealized":0.0,
"tp1_hit":true,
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
"exit":9.199622881593783,
"exit_ts":1796076660,
"exit_reason":"stop-loss",
"pnl":-40.0,
"r":-1.0,
"unrealized":0.0,
"tp1_hit":false,
"reason":"„Chainlink to drop CCIP support for 11 blockchains as LINK price falls below $9 - Crypto Ne“; sentiment LINK −0,04 (9 zpráv za 24 h); trend: cena 9,090 $ pod 50h průměrem 9,125 $; RSI 14: 49",
"quality":70,
"kind":"papir_graf",
"signal_type":"graf",
"suggestion_id":null
}
]
},
"stin_posuvny":{
"open":[
{
"id":2,
"coin":"AVAX",
"direction":"long",
"entry":6.46,
"sl":6.545576202250986,
"sl_initial":6.385576202250986,
"tp1":6.571635696623521,
"tp2":6.608847595498028,
"qty":240.03754375036786,
"risk_usd":20.02,
"notional":1550.64,
"entry_ts":1796076086,
"unrealized":26.32,
"tp1_hit":true,
"reason":"„Avalanche targets institutional finance with to... - Pluang“; sentiment AVAX +0,36 (1 zpráv za 24 h); trend: cena 6,460 $ nad 50h průměrem 6,407 $; RSI 14: 57",
"quality":63,
"kind":"stin",
"signal_type":"zpravy",
"suggestion_id":null
},
{
"id":4,
"coin":"XRP",
"direction":"long",
"entry":0.942499,
"sl":0.9322875121085064,
"sl_initial":0.9322875121085064,
"tp1":0.9578162318372405,
"tp2":0.9629219757829873,
"qty":860.0823452211938,
"risk_usd":9.91,
"notional":810.63,
"entry_ts":1796077259,
"unrealized":-2.08,
"tp1_hit":false,
"reason":"„XRP News Today: $2.87B RLUSD Supply Surges as XRP Price Rebounds - CoinGabbar“; sentiment XRP +0,20 (45 zpráv za 24 h); trend: cena 0,9425 $ nad 50h průměrem 0,9348 $; RSI 14: 62",
"quality":77,
"kind":"stin",
"signal_type":"zpravy",
"suggestion_id":null
}
],
"closed":[
{
"id":3,
"coin":"BTC",
"direction":"short",
"entry":58983,
"sl":59603.2340114772,
"sl_initial":59603.2340114772,
"tp1":58052.648982784194,
"tp2":57742.5319770456,
"qty":0.014236089689219855,
"risk_usd":10.01,
"notional":839.69,
"entry_ts":1796076666,
"exit":59603.2340114772,
"exit_ts":1796079900,
"exit_reason":"stop-loss",
"pnl":-10.01,
"r":-1.0,
"unrealized":0.0,
"tp1_hit":false,
"reason":"„Anthropic’s AI ‘Bombshell’ Has Already Hit Bitcoin As Traders Brace For $2 Trillion Crypto“; sentiment BTC −0,04 (131 zpráv za 24 h); trend: cena 58 983 $ pod 50h průměrem 59 347 $; RSI 14: 51",
"quality":65,
"kind":"stin",
"signal_type":"zpravy",
"suggestion_id":null
},
{
"id":1,
"coin":"BTC",
"direction":"short",
"entry":58188,
"sl":58840.43027594859,
"sl_initial":58840.43027594859,
"tp1":57209.35458607712,
"tp2":56883.13944810282,
"qty":0.013663712915620567,
"risk_usd":10.03,
"notional":795.06,
"entry_ts":1796071262,
"exit":58840.43027594859,
"exit_ts":1796073180,
"exit_reason":"stop-loss",
"pnl":-10.03,
"r":-1.0,
"unrealized":0.0,
"tp1_hit":false,
"reason":"„Trader who nailed 2018 Bitcoin crash admits his model is broken - Yahoo Finance“; sentiment BTC +0,00 (126 zpráv za 24 h); trend: cena 58 188 $ pod 50h průměrem 59 398 $; RSI 14: 35",
"quality":71,
"kind":"stin",
"signal_type":"zpravy",
"suggestion_id":null
}
]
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
2025.43
],
[
1796067561,
2034.44
],
[
1796071262,
2004.66
],
[
1796074870,
1986.96
],
[
1796079058,
2002.76
],
[
1796083285,
1999.27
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
],
[
1796068883,
31,
"green"
],
[
1796072486,
33,
"green"
],
[
1796076086,
36,
"green"
],
[
1796079685,
29,
"green"
],
[
1796083285,
26,
"green"
]
],
"news":[
{
"title":"CFTC nominees clear Senate Committee as prediction markets, staffing take center stage",
"link":"https://www.theblock.co/news/regulation/2026-11-30-cftc-nominees-clear-senate-committee-prediction-markets-staffing-take-center-stage-448148",
"source":"The Block",
"published":1796082640,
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
"title":"Solana proposes 2-of-3 multisig with post-quant... - Pluang",
"link":"https://news.google.com/rss/articles/CBMikgFBVV95cUxOaU5TV3NjTXNQTnk5d1N6WEI0VEJmUG53bk5lUjhpaHFvS1A3S3V3M2JULUp1YVY3LTdlV1VqS1FWcmdWWjllUzl2WmNIR19sSkNRYzctYU1XTWdBOWhUQVlYX3RwaHlsWm1LeVdiSTRkdlp1VTYyWnZyOGVhejRwbUV2LXJUTVBNZC1OWEY3Y1FKZw?oc=5",
"source":"Google News: solana",
"published":1796082207,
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
"title":"Ro Khanna denies knowing about Jensen Huang allegations before selling Nvidia stock - Fox Business",
"link":"https://news.google.com/rss/articles/CBMiW0FVX3lxTE1ZcWtxUFowTlZCSjZncF9kamZtYk9UM0ZndlR5X3piUDBlTDVtNUJ3cS12RU00ellxelZuckFiQ1JOZzBxV3JoRHFhMW1heHhvUDhhS2haT2VNdDg?oc=5",
"source":"Google News: Nvidia",
"published":1796082129,
"score":-0.537,
"coins":[],
"count":1,
"sources":[
"Google News: Nvidia"
],
"macro":false,
"big":false
},
{
"title":"XRP or Shiba Inu: Where Could $500 Grow More by 2028? - 24/7 Wall St.",
"link":"https://news.google.com/rss/articles/CBMirgFBVV95cUxQTzBQQWZMeWdvZ3Fod0JCOUpGb3BxdWRUaE1pR1lfdGY0Z0ptNXlxYkRvVDNYdmpRNk9Uenh3dWgxNkRIUW5xNE9Gdm9WT2tZVm1qUmpobUMtMmVlNmlrMEJvRkRLQWoyYzBuWGRfQzFBZUZ3T3dHbXBZZ3JnOTBLV1JmdVpldXBMc2ZfbkdyNzVRb1ZPdzg2ZmpESm1vbXFDS0FiZzZQMFYwUjNBM1E?oc=5",
"source":"Google News: XRP",
"published":1796082060,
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
"title":"ChatGPT took 22 minutes to find a likely artist behind a 218-year-old sketchbook",
"link":"https://cryptoslate.com/chatgpt-took-22-minutes-to-find-a-likely-artist-behind-a-218-year-old-sketchbook/",
"source":"CryptoSlate",
"published":1796082040,
"score":0.0,
"coins":[],
"count":1,
"sources":[
"CryptoSlate"
],
"macro":false,
"big":false
},
{
"title":"Trump Media Borrows Against Bitcoin to Retire 2028 Notes",
"link":"https://thedefiant.io/converge/tradfi-and-fintech/trump-media-borrows-against-bitcoin-to-retire-2028-notes",
"source":"The Defiant",
"published":1796081799,
"score":0.0,
"coins":[
"BTC"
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
"title":"US Senate Agriculture Committee Advances 2 CFTC Nominees, Sending Picks to Full Senate - bloomingbit",
"link":"https://news.google.com/rss/articles/CBMiVEFVX3lxTE05ZVpLZlRPXzJMaEJkUXk2X1lSWmNzR25UTUIzZFpEc3BNTk9OQVVwV0xMRGVlMlVwMTRtWnpmbXFhbURqYVVHV19maDRHSGpUS0JJcw?oc=5",
"source":"Google News: crypto regulation",
"published":1796081751,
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
"title":"Khanna stock trading scrutiny complicates 2028 prospects - The Hill",
"link":"https://news.google.com/rss/articles/CBMijAFBVV95cUxNdlNzWV90dkZhb1RNYUZiMkNINWF0VDc2cV81bm5ZTWRHQVpUTkZMZ3BPQlIyRWFacl9Tck5QRTRocU9VWWZuZ1VHakswbW5lTmo4ZmxzWlI5eXg5R3Q4LVdHallDQW01R3k3YjZGUXFzc1dIaVZFSkQ1WU9qeEY2MF9pU0F1ZmxhWVI3TdIBkgFBVV95cUxNMzdXVkxaZkg5ajFDYl80Q2JfNGo2RFBIQ1FyV0ZLcnN0VEJaRTRKck5RUF9lNXlIUFJISHpYZmZEX3JyVkRjTnk3SlFYMjR4d3R4QTRMWWlLd1doOHplUUVYbDBXRkUzSzBNeHZZME05SF9BR2xWVUF1cElWNFJJMnFJLVU1UFJUZTdZVW8tTElBdw?oc=5",
"source":"Google News: Nvidia",
"published":1796081580,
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
"title":"Anthropic's AI finds new way to attack encryption but poses no 'real-world' consequences",
"link":"https://www.coindesk.com/tech/2026/11/30/anthropic-s-ai-finds-new-way-to-attack-encryption-but-poses-no-real-world-consequences",
"source":"CoinDesk",
"published":1796081367,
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
"title":"Solana leads crypto perpetual-futures with high... - Pluang",
"link":"https://news.google.com/rss/articles/CBMilgFBVV95cUxPLXVXTkxTVFVZS0xHNENUUERsWkdsTU4tdE1zbVBkQ3NDdnN3WlA3dWVGZVF0U3lEYnUwM3B5Nm5wY2hQWFEzaXpsajUtdF9jRUd6aTRJLTVURlRmNmt1TVo1YVluT0Q5bF96aDhNRHdQNTc1TFZDWUp6VkZRNUdiOE1OMmJaMkUyZm80NTlTcnNKcnJST1E?oc=5",
"source":"Google News: solana",
"published":1796081367,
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
"title":"Bitcoin Researchers Propose Quantum-Resistant Signatures That Preserve Wallet Features",
"link":"https://decrypt.co/384286/bitcoin-researchers-propose-quantum-resistant-signatures",
"source":"Decrypt",
"published":1796081162,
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
"title":"Solana CEO urges blockchain developers to build products that drive network demand and value for users. - Pluang",
"link":"https://news.google.com/rss/articles/CBMiowFBVV95cUxQUWFZRFFQeG1pUzNQUVdBek1fUDY0MWY4S1FCemFOM0xLcmxSR0FUR0xsd1lQYlRkUzJucFpBMW9LSEcxN1ZYZUtDLVFoU1d4czhwQUZLQS0yajlZTEtxV0lWcU5xWDE4WkxNYTY4WTFfZlNCOG5fcnJMV013cXJuRTBMQWpyZF8tTTJJX1o1LUx0WTMweXRVZmpERmx0T1VKS2tF?oc=5",
"source":"Google News: solana",
"published":1796081128,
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
"title":"Gold loses ground below $3,650 on stronger US Dollar, Fed rate-hike bets - FXStreet",
"link":"https://news.google.com/rss/articles/CBMiswFBVV95cUxPNTByb3pRTnRLNU5FcEl6YTQ0MXZZTjc3RFRUdkJ0Ni1vbkgtaUZkWnZpa3dBazZUbDlXVkd4T1VHYzk0TnU0b2ZNRDY2dmpyYXk3YzQ0ZkIwWlF0bDMxcWJSYl9YZnZ3SXhZcGk5a1dQNzFRdW9qU0lKUWl0bTRyX1B6clMxZVdkNl9VMWZTVWZxMWoxcTgzMER2NU1xbUROQ21lZGlnYmtwM0lVUXZDRkU2MA?oc=5",
"source":"Google News: Fed rate",
"published":1796080919,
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
"title":"XRP Ledger Tokenized Funds Surge 10-Fold to $3.2 Billion, Credit Strategies Lead: how 7 outlets framed it - NewsCord",
"link":"https://news.google.com/rss/articles/CBMi5gFBVV95cUxNZjVrenB0ZWhnNTFBcjAwODlveVlZcHlhUVFCd1YxUDZDMkJjS2VwdEExR1JWSFVHMnRUVFh2NFhFWFFXSDNvaWNkSk5IakZmUWRuQmgwcFd0dUZRdW9DanZya3pLYS1MUGJFcG5Ycmt1VFdONGZGYmNIMUhnRHRUMXNrcGRaeEs5anE5dlVGNGJ0ejJCcC0yUmh5YVFwdG5jbnVWZU5QN21ManFyd3BIN2RxVUdyd2pBN0ZWZGNoWTRHSFpXbWxqV05OOG1ScE0yQThYR1J1Rm1BTDdtYzdFaUdoaWxFUQ?oc=5",
"source":"Google News: XRP",
"published":1796080867,
"score":0.834,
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
"title":"Bitcoin Ends Worst Month in Four Years -- WSJ - Moomoo",
"link":"https://news.google.com/rss/articles/CBMijwFBVV95cUxNa1l4Znc3OVo1UjIzdG5yQUlGSS1GQkJiRl9DZjVzNzBaWkw3RUNqYUg0ZEdYRmRZMGRtYkFtbmNMekE0eG5VWGdYS3ZDcXR4ZW5FaDdqQ21WWHo2UnRBRmFCeWgtUkd2Q1BqVl8yMTlNUlZmZE8tYWVGcVRhSElISHVJcVAycGRXVHU1ckR2aw?oc=5",
"source":"Google News: bitcoin",
"published":1796080520,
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
"title":"U.S. Senate committee advances CFTC nominees to final vote",
"link":"https://www.coindesk.com/policy/2026/11/30/u-s-senate-committee-advances-cftc-nominees-to-final-vote",
"source":"CoinDesk",
"published":1796080471,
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
"title":"Sky Halts New stUSDS Borrowing to Preserve Withdrawals",
"link":"https://thedefiant.io/news/defi/sky-halts-new-stusds-borrowing-to-preserve-withdrawals",
"source":"The Defiant",
"published":1796080198,
"score":-0.604,
"coins":[],
"count":1,
"sources":[
"The Defiant"
],
"macro":false,
"big":false
},
{
"title":"Could Buying Bitcoin Under $60,000 Set You Up for Life in 10 Years? - 24/7 Wall St.",
"link":"https://news.google.com/rss/articles/CBMiwAFBVV95cUxPM29hYTRhMDNEMVpIRjA0ekZTSmNKUE5Sd01sdmR2QWJKWGo5el94alNnaThWU0ktVDR4dnlKQy1LZjNOSnIzOFBCMUdiYzRnYkM1eTFsd3ZoRG52RWNKZXU1X1RkV0NqVTk1dHZraXN1em85WFRPdTN1eEdIa3d5V1ZOSXhRVjlSRU5DVmhsRk9RWG43ckVQV2owYmZWY1J2dE9mb0lDZ1lFMGVKTmNoRnF4U3JRdWt4NlZFTl9keE8?oc=5",
"source":"Google News: bitcoin",
"published":1796080140,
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
"title":"Gold notches another monthly loss ahead of expected rate hike - TradingView",
"link":"https://news.google.com/rss/articles/CBMiwgFBVV95cUxPb2p6UkYwa2NpdWpIbXVJbFowNXU4ZEdXd1FZUWFhc3NFZ2QwZjJBbWdWaVY1ODNraDFWcEk5Vm5PcGxLT0UzRklhZTJ3VWM5UVp5ZU41ZUtyLWVyaU1pRDFCTXAwVzhyTm1BdU5QcVdUT2c5V1QySGluTklGT2E4eGFyX0FvSjQwWkxaQ1ZiamVYV2xoVUJTMkF5T0poVVBreGhGZEUwLXJOMldvVGR0MVpsOFI5M1lFc3dYOHpQckdTZw?oc=5",
"source":"Google News: Fed rate",
"published":1796080066,
"score":-0.929,
"coins":[],
"count":1,
"sources":[
"Google News: Fed rate"
],
"macro":true,
"big":true
},
{
"title":"Cosmos Hub validators halt blockchain to patch security flaw",
"link":"https://cointelegraph.com/news/cosmos-hub-validators-halt-blockchain-to-patch-security-flaw?utm_source=rss_feed&utm_medium=rss&utm_campaign=rss_partner_inbound",
"source":"Cointelegraph",
"published":1796079968,
"score":-0.595,
"coins":[],
"count":2,
"sources":[
"Cointelegraph",
"The Defiant"
],
"macro":false,
"big":false
},
{
"title":"Franklin Templeton says that fiscal spending will outrun any AI slowdown - Investor Strategy News",
"link":"https://news.google.com/rss/articles/CBMilwFBVV95cUxOSE5jdWNYN0lkZHFab0FvZFA4ZzNNZlRwaGFzaUV1ZDQ5WmNXMU9IbGNVZ2pUQ2ZMNG5fVWozV2wzbUk3SVBXU0VKc0YzSnNSV2FXejhMdHJ4WTZ5cWNxQjEwaGllYm4wd2dvZFhqc3NCTkpxR1o4aWZCS21DenBkd0dNa2NlREJGX1gtbnFfNnVvSzZzLVRR?oc=5",
"source":"Google News: Fed rate",
"published":1796079849,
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
"title":"Gold and Silver crash? Mark Thornton says the Fed will blink - FXStreet",
"link":"https://news.google.com/rss/articles/CBMiqgFBVV95cUxQT1FRcnZidVBsaWFJemZESk9meU80RGZhWllManFVbkFMWFJET2JncFpGOURtU2tpVWJ1S2JfMkFoQ2pkNDU5VWJnTFAzamlra0wwbW9PM3JMVlpQTkptdi1ZYmUyY0RuYzBOSFNxV0JWQ0xKcXI2Ylg4OHhFLUtsVWstUGNxU1k2STRMOEFnVlhteVlrNElPWUNwa01uQmstNmEyU1ZhOTlhQQ?oc=5",
"source":"Google News: Fed rate",
"published":1796079796,
"score":-0.929,
"coins":[],
"count":1,
"sources":[
"Google News: Fed rate"
],
"macro":true,
"big":true
},
{
"title":"Bitmine Adds 7,640 ETH as Tom Lee Says AI Security Fears Could Speed Move to Blockchain - Yahoo Finance",
"link":"https://news.google.com/rss/articles/CBMikAFBVV95cUxQZk1oSmhJVDBUZVZKTnRjaFFKV000UmlJaDJ3SkFQU2tXeExtOXNNWlpZb2NYT3B3LUVZU0pFYndBeVo1dUlUTkthMHlfYjNQSzBYQjdiR1hRSGRWTGQ1RFYzWnUwMkR3QWh5S0pRV1pBWHhCTWJyOV8zdDhpTW1Fd3NSQTVhSWVsSldJdGgxbDI?oc=5",
"source":"Google News: ethereum",
"published":1796079420,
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
"title":"Crypto Evening Wrap: Bitcoin Slides While Dogecoin and Avalanche Climb - Business Upturn",
"link":"https://news.google.com/rss/articles/CBMixAFBVV95cUxPMnR6MF9wOUlzalh5bnYzV0ZUcHR4UllWOF80NkpFLWpSeDdETUE2NXhObGhXcjRDWllKZ2pUNWRDUjdWVXBpU0FoZl9VOHc2SVNZSE1fNTdjRXV6UUNYZWF5VGpINFo4S09PR1l4Nk5HNXVSRkZ1V0xyREtiM05XN01yNDc4VnZlRmlGOUM0Y0VNdkhVNGhGeVV5elk1Ri10MTRUZVI3MEg0M3VoeElEXzZYSlhCekZwRkQ0anFsc3llUld5?oc=5",
"source":"Google News: dogecoin",
"published":1796079300,
"score":-0.537,
"coins":[
"AVAX",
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
"title":"Trump Media Pays Off Nearly $900 Million In Debt With Bitcoin Financing And Cash Ahead Of Merger - Forbes",
"link":"https://news.google.com/rss/articles/CBMi6AFBVV95cUxPemFUc19FMTFDQWJDakhCQ0RnaVVvREZCdGVxdC1sNnpxNnVVak8tNDI2ZWZGbXlVc0JKVTF6N0RRd1l2UWx1ci1tbFRTUDk5cDEyeHNQTDBEY0tUcUtNbW93Q1hJVjhxMWktZmgzY0FJQXlFaFpOZkZKVDVlWTRucXlUWnc3amFYT1BVUEdBQVB5di1jeGFQeXJtdFhMQzN6RTVZcVdCLXA4aHdGUkp5RWU1QTF2S3MtVnJ6Nk5jaHJncEhZdzFpUEpSSGZ5TDl3Ml9GREpTWHpyVGNQR3BQRVluMWlZVzlS?oc=5",
"source":"Google News: bitcoin",
"published":1796079189,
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
"title":"Solana co-founder says blockchain scaling hinges on building products that attract heavy user demand. - Pluang",
"link":"https://news.google.com/rss/articles/CBMioAFBVV95cUxOV2xQMzNwcjNoRm91UWJrYVEyTDMya3RxN0FvdTlaZUN0eWp2Y3BGLVpBb1lzVWQtWnJ6dldtNEprZ1R0R29zMWtLd1h2YkZWd1prNldfUXRMY1ZNUHNzOFp6TERaZjFUbHpsWmdiMVA1NExTUWxoXzQzZEhtaEZlbHpPd2lPUFlrUU9DSUJwNzdPdm95Z1FSSmw1ZjlBLTRS?oc=5",
"source":"Google News: solana",
"published":1796079083,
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
"title":"US banks tap Fed repo facility for $65 billion as month-end funding pressure weighs - Yahoo Finance",
"link":"https://news.google.com/rss/articles/CBMijwFBVV95cUxOOC05bDB2dHBFMkhuRW1IcTNTSWx3WnNYYVlEcGl4VDJhZmlGaU9CanVxU3FCN1oyNGFaUzZuV1piZ09QSXA2MFFuVGQ3R0RrME56QmhvRkdmN0dWSE5lUllEZk44S3c3cl8zUmdVN2toWFNvZXJKZzN6SGk0dDVaZnc5LXVZNHYtS3NDYjVMNA?oc=5",
"source":"Google News: Fed rate",
"published":1796079055,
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
"title":"'Patient buyers' waiting to buy Bitcoin's encryption fear, analyst says - Yahoo Finance",
"link":"https://news.google.com/rss/articles/CBMiogFBVV95cUxPd0lhcmI5TWtPc25FWEgtbEF3MUotMG4xQTJnSzhINnY5WFpoVF9GX1VGLVo5ZVRzanFGLWszaURPZEJ4MzJkeXlrejJhTjVnOGYyMGhmTjliY3hPc0JQa3FIVHo3OFNHYk43UlRLTFhFZEx2NnZDUDJ0MEtPZUJadHNYZ3NfeS1xN1plc2Y5eTdWUGhSZkNSYzJFS3FESXRTNHc?oc=5",
"source":"Google News: bitcoin",
"published":1796079000,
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
"title":"SpaceX and Tesla Near Record Merger That Would Combine 30,000 Bitcoin - Yahoo Finance",
"link":"https://news.google.com/rss/articles/CBMinAFBVV95cUxOcmRxSy1UWUVjUXl1VUx0NEFyRnBLdHBTdkwzbFMxNnZheU1zc19vQUlGSkFjZy1sdTlfM1pXT0FxY3pWbkpxM2lxZXNJd3FHQkZxOGVKYkl6MkYyaGpqcnJzTFpjRlpKY2VLMkJESmdqZVhrMXg1cVY1YUVxOG83bkJrY0xrbDRLT1NiT2c2MWVBaEtXVkJEdXpjTDg?oc=5",
"source":"Google News: bitcoin",
"published":1796078940,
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
"title":"FBI Launches Campaign Against AI-Enabled Cyberattacks",
"link":"https://thedefiant.io/frontier/ai/fbi-launches-campaign-against-ai-enabled-cyberattacks",
"source":"The Defiant",
"published":1796078929,
"score":0.245,
"coins":[],
"count":1,
"sources":[
"The Defiant"
],
"macro":false,
"big":false
},
{
"title":"$10,000 in Bitcoin 5 years ago is still worth $10,000, but you actually lost money - Cryptonews.net",
"link":"https://news.google.com/rss/articles/CBMiWEFVX3lxTE8tOUxkV1VUbUZQQlJwS2hGb3pmdnJiWGtBNExxbk9CN0h5VVZPdVRuVlN5eE5pS3pWN1RFT1NnZkVCN3JyWlZKOWRyZi1oVzQxUEVIeHhmLXI?oc=5",
"source":"Google News: bitcoin",
"published":1796078852,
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
"title":"This AI Chatbot Can Process Encrypted Prompts—But Don't Share Your Secrets With It Just Yet",
"link":"https://decrypt.co/384276/ai-chatbot-process-encrypted-prompts-dont-share-your-secrets",
"source":"Decrypt",
"published":1796078763,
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
"title":"Dogecoin Slides 23% in November: What's Going On? - Benzinga",
"link":"https://news.google.com/rss/articles/CBMiqwFBVV95cUxOSktEOGZXcmVqaFJvMWkxZEpzVVlCSXpmSm9PVzFCYVAtTkNJSlpHXzdfMzdvZWV5OG13R3dXcTRCN2ZCTUlVM3RSckdqNFlpVDB4S2x6OXY3bThMa01yalVMMlllWTVNSmV2MzN3NE9abkpza2FxcmhlUmFNc0pwdkpUY2JOeThfQ2hISTFRMlZQaktlR01mX1BKSU1RTHRYSzBrTGVMazZEN3c?oc=5",
"source":"Google News: dogecoin",
"published":1796078705,
"score":-0.537,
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
"title":"Nvidia's Jensen Huang Is About To Testify Before Congress. Here's What Investors Need To Know. - The Motley Fool",
"link":"https://news.google.com/rss/articles/CBMi0AFBVV95cUxPUEFKQkNKa1FXMVVzRWpLcnJHREI3bmY5Tlhqb25lOWxraHpPY3laOGJubUJ6ZXUxY0RId0JnUTB1VzZneFhlLW1FNkpRQl9HcXhkM2diNmdtbFozLTFFamw5TWE5YjVDVEx0WndBLXMySFJXNWNXN05iT0JUMWhSMFF1QkJTWFhpVzh1RVFMSk9EUDdUY2N3R2c2M1c3d3gtV2huRTBOX3lZQXczMWpMNTQtZDJWaEtfekU4dk5KV0RtcVctYlRNbWpwMFNJd1gx?oc=5",
"source":"Google News: Nvidia",
"published":1796078702,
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
"title":"Midnight Network launches private NFT minting a... - Pluang",
"link":"https://news.google.com/rss/articles/CBMioAFBVV95cUxQMTVobkRoRmN4b3dpSGlhVjNwdFd1RVl2OFJRWjFPSGlBcTl0OUFZeF9MeTR1bHF5UFdEenM0ZFNoUHB4MUQzbVg0eEVBaVpYdjhMMFVFWDh6Q1dJaHhYNkYyVFNXbEJVN2pxblRsZ3F2WERneDQ2ZXRFa2IyeWlpWkpjd0Q1MTZPaEVxa3pyOXdyckZ4MmlBdUs1SVdwOERJ?oc=5",
"source":"Google News: cardano",
"published":1796078601,
"score":0.358,
"coins":[],
"count":1,
"sources":[
"Google News: cardano"
],
"macro":false,
"big":false
},
{
"title":"USD1 recovered its peg, but can Gate’s customers get their tokens back on time?",
"link":"https://cointelegraph.com/news/usd1-recovered-peg-can-gates-customers-get-tokens-back-time?utm_source=rss_feed&utm_medium=rss&utm_campaign=rss_partner_inbound",
"source":"Cointelegraph",
"published":1796078555,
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
"title":"What's behind Bitcoin's worst month in four years? - www.marketplace.org",
"link":"https://news.google.com/rss/articles/CBMijwFBVV95cUxNVGNBeVVYRVptV0xiaGlUUlRldTNlWW9feU5rUmNuMlVzWXNoTzlDb3V2aDNETDlYNmVZWS0xQ3NPY2NldXpvcGhwSlVtUFUwc0NzRkJiX1N4WHFPMWg1bjh1TWNWM242RC14Y0lOZkdPd2piNVJTX3NRTEFkbGRCYVd3ZEhpVjNHeml5ZkR0aw?oc=5",
"source":"Google News: bitcoin",
"published":1796078400,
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
"title":"XRP or Ethereum: Which Is the Better Buy for the Next 10 Years? - 24/7 Wall St.",
"link":"https://news.google.com/rss/articles/CBMivAFBVV95cUxOUkZhUW1zb0ZPVktXUWFGeXdkcnoxMVVfY3M4VDNSS2JJZlkySWFkc0J5WnM5VnNVaDR3dC1IQmxJZmtOTVA2Z09saXBhYUVpaGQ0T0s5Y1R0anRZSWFKRmZzbnBsVmt0eVlSWDQtekxvak11cUtjTVdtbTcwc2k0WFRZR1luLWhTRnF6Y0R3LXdNRXl0dzg5QmNITlM4S3JQeEpXOGVpb2pwQk1FZkNCbWVtVExmdC1lZ3dNaA?oc=5",
"source":"Google News: ethereum",
"published":1796078340,
"score":0.0,
"coins":[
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
"title":"Paradigm Discloses 7.3% Stake in Hyperliquid Strategies",
"link":"https://thedefiant.io/news/tokens/paradigm-discloses-7-3-stake-in-hyperliquid-strategies",
"source":"The Defiant",
"published":1796078291,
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
"title":"XRP Ledger Lending Vote Holds Steady, Could Launch in 11 Days - Bitcoin News",
"link":"https://news.google.com/rss/articles/CBMimwFBVV95cUxOMVhpYVo4eldOZUJwbklFWG5yeEMycmNsS05iZkcxQTg3MVlFNDd0R0dxdmFGT1dldXptWDdiSmlRb1pEVEVLYS1HWE5EVU5nQkdnS2dPWDI4ZjYyOUg1N1h0MjJ2ZmN1cGtwQ1BiSHdrNmVzUDBTSnBiQ0xrUXRiYlJSWWZ4WG5jQ09ES3E3ZVZkRjJnM2p5eDZ4MA?oc=5",
"source":"Google News: XRP",
"published":1796078187,
"score":0.358,
"coins":[
"BTC",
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
"title":"Valve Cancels February Steam Next Fest Over Review Delays",
"link":"https://thedefiant.io/frontier/ai/valve-cancels-february-steam-next-fest-over-review-delays",
"source":"The Defiant",
"published":1796078020,
"score":-0.291,
"coins":[],
"count":1,
"sources":[
"The Defiant"
],
"macro":false,
"big":false
},
{
"title":"Belfort’s Encrypted AI Demo Comes With a Shared Key",
"link":"https://thedefiant.io/frontier/ai/belfort-s-encrypted-ai-demo-comes-with-a-shared-key",
"source":"The Defiant",
"published":1796077954,
"score":-0.173,
"coins":[],
"count":1,
"sources":[
"The Defiant"
],
"macro":false,
"big":false
},
{
"title":"Will stocks go up in December? What history shows for the Dow, S&P 500 and Nasdaq.",
"link":"https://www.marketwatch.com/story/will-stocks-go-up-in-december-what-history-shows-for-the-dow-s-p-500-and-nasdaq-2dd8622a?mod=mw_rss_topstories",
"source":"MarketWatch",
"published":1796077740,
"score":0.149,
"coins":[],
"count":1,
"sources":[
"MarketWatch"
],
"macro":false,
"big":false
},
{
"title":"Trump Media locks in $450M bitcoin-backed loan to clear $883.5M debt - Dealroom",
"link":"https://news.google.com/rss/articles/CBMiogFBVV95cUxOYjZXeVFQa05sR3U2SmE3Q09QNTdTVFpDb1ZPWHNfUjZkbUt1SVAyNjctXzZLX0NCcHJvODRCVFB6QnBTeV9fSDEteUhqNEZHNzlMNFZHVjA1U2RWcUhucERHUTExMUJhSmg4TkFWR3lnVjJ6VEplTDlGZEFtQ3lBNlU3NHNyczdzZ0lkNWVsYksteXg4ZVR1cnVOVkRWek1CMkE?oc=5",
"source":"Google News: bitcoin",
"published":1796077376,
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
"title":"Bitcoin Whales Hit Biggest Q4 Buying Spree Since 2020 Amid 30% Drop - Coinpedia",
"link":"https://news.google.com/rss/articles/CBMimgFBVV95cUxNZnRqU213dmE0VWxHWXpZQTZxY005SHdjZy1GdTdtemtVMkxWOGJUam93VjdUUm1qRGdZa3FScmRxMG9yeGNyWk9YeHM0REprTGFoMUtEMUdQazhDY01FR1ktZjlXVHJwUkxxWXlDN1NHbUtyVnI2SmRBMnNGOUtNTXpUN2cwLTlfQm92NWFQLXhMbmtwTjNuLWpn0gGfAUFVX3lxTE42eElRdG0wUnRmRFVzLUN5S2NKZFVnb3cxSEotdUVfcXlTdHBhcW1oWk5UMnFTcy1CY3hlQ3VjT21YOGxpUVZISGZaQVhkNG00X3d0eGEzQVduWkN2a1pfd3UtbXhkU1doUzdVOTk0dm05bEZLc0NrQTRHUnRac2FFNDZ2SkpHQmY5ZWhwbjU3YnctblFfZWI0b3FSZXFkTQ?oc=5",
"source":"Google News: bitcoin",
"published":1796077366,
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
"title":"Bitcoin faces worst month since 2022 as sell-off deepens - TradingView",
"link":"https://news.google.com/rss/articles/CBMivgFBVV95cUxQbDkxeVlEZ01NX1JvSm0xODRDT3pXR24tT3IzelNmMk00NTlRWmlQQ240N1hHUWpFQzd1U3A4UkRkSk1JTUV4R0pHcVI4dzEyeXk0RkhiVk11S1VPVmlWNkxfTW1YeldYSFJFRXRydUQxYlJGcHJGSFRCdG5pOE55QzgxWlg5VVB4MXZmMWFEdDV2dVNYOUd4SUJRRl9leWRJTndjQnZOYWRvZHIyYzdueXB6N2RtSDBnT0h5M2xR?oc=5",
"source":"Google News: bitcoin",
"published":1796077307,
"score":-0.809,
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
"title":"Jensen Huang Survived His Affair Scandal. Nvidia’s Board May Not Be So Lucky",
"link":"https://decrypt.co/384277/jensen-huang-affair-scandal-nvidia-board-could-lose-seats",
"source":"Decrypt",
"published":1796077174,
"score":0.0,
"coins":[],
"count":2,
"sources":[
"Decrypt",
"Google News: Nvidia"
],
"macro":false,
"big":false
},
{
"title":"Fluid Details Pricing Flaw That Prompted DEX v1 Pause",
"link":"https://thedefiant.io/news/security/fluid-details-pricing-flaw-that-prompted-dex-v1-pause",
"source":"The Defiant",
"published":1796077129,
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
"title":"New Wave of Sales from Trump’s Cryptocurrency Project: They’re Selling Ethereum and Solana - Cryptonews.net",
"link":"https://news.google.com/rss/articles/CBMiWEFVX3lxTE1jR0FOcXBGd3lwZ3A5eEh1Uno0SmZvZzFTMXFqMnY1NDNZTk1TcXRPOTkwVFlJNXlBQ1pCX0hDTzNlQUg2LWF5b01qN3dPSlpTV0d6bkktTUU?oc=5",
"source":"Google News: ethereum",
"published":1796077105,
"score":0.0,
"coins":[
"ETH",
"SOL"
],
"count":1,
"sources":[
"Google News: ethereum"
],
"macro":false,
"big":false
},
{
"title":"Crypto Market Today, Nov. 30: Crypto Sell-Off Deepens as Bitcoin Heads for Its Worst Month Since 2022. Is More Pain Ahead for Crypto Investors? - The Motley Fool",
"link":"https://news.google.com/rss/articles/CBMipgJBVV95cUxNM1Vma3MzdjR5NEI0MHJLZkE4bVhpYWNzbWx2bE5lMThEeHNza3k1OHkyY2o4MGZrRDExYkgwcENHZV82UmJ6eVREM2xQaFhtMmg2NzA4ZldkdmlVQlBrWlBzdk8weUktX0MxcE1RT01fTXRlYzR3RGl2MGlDY0NOQTlpeUhpT0hhUUNncmZaYUlJSFFZQWFla0U1V1lQZHByTlUwTFRTNTA0LVZlUC1IanZWWHkzMWpoazEtU29KVjRmcjFGa1djMEM5MEViZWxsSHRKNGFHaEFva2hTaDlDUnVEdVVIVWZ5SXF5UFZqRjRwaGxVeUFXNEVvSU1ZY2w0dFhrd3FKR19qTHBFQlU4eVRmN2VCbW52dFNYOGNUajVoZDBVMkE?oc=5",
"source":"Google News: bitcoin",
"published":1796077053,
"score":-0.809,
"coins":[
"BTC"
],
"count":3,
"sources":[
"Google News: bitcoin",
"Google News: ethereum"
],
"macro":false,
"big":false
},
{
"title":"Galaxy-led investors buy $103M in SKY tokens to ease liquidity crunch",
"link":"https://cointelegraph.com/news/galaxy-leads-103m-sky-token-deal-to-repay-sky-co-founders-debt?utm_source=rss_feed&utm_medium=rss&utm_campaign=rss_partner_inbound",
"source":"Cointelegraph",
"published":1796076984,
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
"title":"Russia Imposes Six-Month Crypto Restrictions On Foreign Investors: Report - TronWeekly",
"link":"https://news.google.com/rss/articles/CBMifEFVX3lxTE9ZMHlFTjNHZmZ6V2lUMEMtdWZZOEJ4eklVaUlIRjc3cXhXUGRpRXRZcjQwTTdKSzZibDNQdm9YTHF4OHdLTWw4YzNfWlBvR0Z5eVBQNUx1aU1QZ1RCNzdwN1JOSU90MG5Vd0ozX1o5VkFZWDJIeE5lNGdXRXo?oc=5",
"source":"Google News: crypto regulation",
"published":1796076799,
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
"title":"Nvidia Requires Neocloud Customer Lists for GPUs: Report",
"link":"https://thedefiant.io/frontier/ai/nvidia-requires-neocloud-customer-lists-for-gpus-report",
"source":"The Defiant",
"published":1796076785,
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
"title":"XRP Cafe’s 19,400 XRP hack left NFT creators chasing proof of payment",
"link":"https://cryptoslate.com/xrp-cafes-19400-xrp-hack-left-nft-creators-chasing-proof-of-payment/",
"source":"CryptoSlate",
"published":1796076601,
"score":-0.848,
"coins":[
"XRP"
],
"count":1,
"sources":[
"CryptoSlate"
],
"macro":false,
"big":true
},
{
"title":"XRP ETF Price Forecast — XRP ($10.32), XRPR ($7.56), XRPI ($4.92) $12.56 Upside Target on Returning Inflows - TradingNEWS",
"link":"https://news.google.com/rss/articles/CBMiywFBVV95cUxPMTZLWXdKS2dtU3ZSN214c3ZDUDZkMmRwVUtBX2c4bU10dTZwdHZiVlZlYWtuTXI4R3BNTENBQXF0WDB4Z3cwbVJGTk1BOHdSTWtmWTJSdm5fenhoNmlrb3RuTm9DNzZweGs3T0xXVEh6bThqVUdXV20zcFdIUjJaNHJGOHhILUpCd0pqUGNUMVU4cDdlbHU1ei1JVHFCVEZFVk1TWVAwZW82NFVpaXMxbm1qdFpFbzhpVkI3Uml5N1VyY09fdjRZUG9SWQ?oc=5",
"source":"Google News: XRP",
"published":1796076541,
"score":0.716,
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
{
"title":"DXY Forecast: US CPI, Fed Rate Hike and Dollar Outlook - www.equiti.com",
"link":"https://news.google.com/rss/articles/CBMiogFBVV95cUxQanlMR0Q0LVdrcEdQLXNZMENRakU1STZrZTlzOTJmV2VnSVdzd1V1YURUSnhNUkhKMXF5ZlFLejVfa194NEQ3M3FHai11V2JzYnpfQXg3UE5iWnJMT3ltLTZJSlJaVllsSWZ1VzViYU4tbklOVGNFZ3F5UXV3blZYSEw3eEl2aXdRbGZZMy1sVkUxM3dybTFpZEIwSkZBZVBfa0E?oc=5",
"source":"Google News: Fed rate",
"published":1796076516,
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
"title":"DeFi Development Adds 4,308 Solana, Extends Holdings Increase to 12 Straight Weeks - bloomingbit",
"link":"https://news.google.com/rss/articles/CBMiVEFVX3lxTFBXYU9CUkZNNG9GNnBhcnVVQ1BVbzJhZDBRQ1dtZHhFYVUtUW1fTTdkSDhDaDZnZHBUdlJ5aUVMTkZiLTJmZmhEUXhCMUdDUnFBVmxhRQ?oc=5",
"source":"Google News: solana",
"published":1796076499,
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
"title":"Not Nvidia. Not Alphabet. This Is the Artificial Intelligence (AI) Stock Most Exposed to Anthropic's Success. - The Motley Fool",
"link":"https://news.google.com/rss/articles/CBMi3wFBVV95cUxQT3hTVlFxdF8xV2RIbS1wSXgxSHp3ZmFuWGxhQzhRczFFNXBBcDA5WWtSWVQ1WWhfWnduaHdMTzFmbEVMaXdYRnRYZ0M3dWhUTjhFek1kNF9TckdISWNISXJKdUxkeWhILW9pc1VfZU9BU2Iza084QVB1WDRhQXRNRjBrd2szcVYtaG12RU54blZqbVJjX1BpMXFaemlweUZNZG50WHBLSi1zNmgtUXhGZXpuQ2lzQ2h3V2NwdWxNTG9NSE80b2VCZkNVWWNESGJjcWNDZWFfMF9NV2VGc0xR?oc=5",
"source":"Google News: Nvidia",
"published":1796076302,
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
"title":"Solana’s rent reduction could go live on mainnet soon - Crypto Briefing",
"link":"https://news.google.com/rss/articles/CBMib0FVX3lxTE5nRTZ3R0x6RTR1dkRTWERXVnRKZXUwbGIyOXpmT0kweDdVdWJiRnFFSTE2dzNkZUdWa3RNOUJYTXJRdURGU1VrN0M3ODNybWU0bno1MjFXLUM4T3BrLUJSSzNHcy1PSU5kejMxZ3Q3TQ?oc=5",
"source":"Google News: solana",
"published":1796076225,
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
"title":"Stock Market Today, Nov. 30: Strategy's Bitcoin Bet Faces New Risks as MSCI Removal Threatens $2.8 Billion in Stock Outflows - The Motley Fool",
"link":"https://news.google.com/rss/articles/CBMikgJBVV95cUxPUF9TSnl1dENwNU5lY01jNjZidm1mNll3eVRDQzBPUjdpMEE2c1lzYzI1dmQ4Y1dsQl9tYVdKSEc5RHAzbUtteTlacjRnZjFDc1BSYXpzWFZ1TTdCaWR6SzlRWER0OTdXZXlyYU96bGc3ZFdEVTNfeVpCZjM0UVNlVm1pdzRIY0FmcWhmVXY2NVNnZ1BWWDhJTmhzLTB2bXRYcFNrU01PZF9PMzBPUlN1RHFjOFdCN1JtTVQ1MWh1cE5sNDNUbTVQRHh1bXY5cTI5OFFGNzhPbC1HUVhpVE8xZDRDcTJXR3NkYklLNlBGWGoyTEtSLWVNM0RCb1BxV3J5eXRjTzNjTUtRd0hMcE1USkpn?oc=5",
"source":"Google News: bitcoin",
"published":1796076183,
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
"title":"Trump Media clears $883.5 million debt with bitcoin-backed loan as WLFI and TRUMP tokens slide - The Block",
"link":"https://news.google.com/rss/articles/CBMi4wFBVV95cUxQQk1YY0tYd3VyNUdnTkVjSl9mTmFBb2JybnJPWENXNGw2dENWUUZYcEVXRTVmN3JrRFpha1RhdXFSVDJoM3F4QmZlQkpPNzFQOFF5UFlMOHpQX184MlFKUzkwbThtelY5X1V3bDdXSklMa2M3TTlUNDhQZjBMc1dXRWh6dzFjWDlWUlIzUHM1ZDhRWHJack5VcGJOZFMzOFJmV0V2YnZSNFBRTnpmZXF0X196a0VzM2xxYUNjeG5naVM4cHJ6TkNySkZ5djRvcElTOVNsd2NPdnBpMG1tR3pJa2NuYw?oc=5",
"source":"Google News: bitcoin",
"published":1796076120,
"score":0.0,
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
"title":"Best Crypto to Buy in December 2026 - 24/7 Wall St.",
"link":"https://news.google.com/rss/articles/CBMimgFBVV95cUxNdWUxOGtZRmFvaFlVeHZJeGZIalFnU3ptWDMzN1IwdnVwZUJxS1hMSGVtY0c1cEZvc0xrRFIwLWd5X3gtc0hzdHZjNFZSaVpBaXRmazdRbnpYQmk5RENFUFlxeWlkYTZKSHoyNmY4eEp0SUx1enpBVURld2p6M0l5VkhyLTV6aXUwcmFqWC11UVFfcDRxSWZycndn?oc=5",
"source":"Google News: solana",
"published":1796076060,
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
"title":"Dow Jones Futures: Anthropic, Elon Musk-Led SpaceX, Tesla Rally; Nvidia's Jensen Huang Set To Testify - Investor's Business Daily",
"link":"https://news.google.com/rss/articles/CBMiuwFBVV95cUxPS2RzZHYyUTJpcnY5VHhDcEFFQXgwN2dSTG1kWkk4dUJmRUVBRVF6LXgtRWRFUDFkOWNYbVZ4bDJldlFRbjFlSno0cUtwN2dpdVF2XzJNZVM4U0NBS01xeGtnZURMb1g3VU9kSzJ5V0dob3k1Zkd6eDZIblZiZXp1dG5HS0Y3dFVQSUNKbk9uOExoQmVuQ1Y5cXZfS0RlMks1c1hNUjltdzZ2NDZBRmhxVllfNHNZSFloMUM4?oc=5",
"source":"Google News: Nvidia",
"published":1796076000,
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
"title":"Moscow and SPB Set Dec. 1 Start for Spot Crypto Trading",
"link":"https://thedefiant.io/converge/tradfi-and-fintech/moscow-and-spb-set-dec-1-start-for-spot-crypto-trading",
"source":"The Defiant",
"published":1796075888,
"score":0.149,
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
"title":"Anthropic’s AI ‘Bombshell’ Has Already Hit Bitcoin As Traders Brace For $2 Trillion Crypto Price Crash - Forbes",
"link":"https://news.google.com/rss/articles/CBMi6gFBVV95cUxONDAxdEJQTnZzZTI3NXRRQmhfZVhzM1lBaHZyemxtUzRKQmU4cEdjSWhRaUlEb0w1NjJSWUxmcE8zR1dONGNhdHZqUzJLa0Q5bHJoWDM4STR5bTB4VE5YSWhEcHdqS2EtZVhQa2h2alNpRlZicXJkQXNTeDJsX3kxcm1UOUJraXp3clY4VnhORzZPeDV5RGIwdWpOSVM4Q3M3MHA0OVN6NkN2R3VGQk9QeE1Ed1U1SjhrOFdCQUNlYUxPcC14MjN3eE1KSkoyRkFEX0tmNG1hS0RMZUFNYXJPZkxuWGFLbVltc2c?oc=5",
"source":"Google News: bitcoin",
"published":1796075487,
"score":-0.929,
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
"title":"Has AI cracked digital encryption? Cybersecurity stocks are soaring, but the situation isn’t so clear.",
"link":"https://www.marketwatch.com/story/has-ai-cracked-digital-encryption-cybersecurity-stocks-are-soaring-but-the-situation-isnt-so-clear-c38c4743?mod=mw_rss_topstories",
"source":"MarketWatch",
"published":1796075400,
"score":0.336,
"coins":[],
"count":1,
"sources":[
"MarketWatch"
],
"macro":false,
"big":false
},
{
"title":"XRP Ledger Tokenized Fund Market Cap Jumps More Than 10-Fold in a Year, Ranks Fifth Among Blockchains - bloomingbit",
"link":"https://news.google.com/rss/articles/CBMiVEFVX3lxTFBxN2FnOUlBNFN6eUNoTWhHVzNla0N4YVo3ZjNGYlJfVzcwdWdxXy1PMHd5RGwzNXl2YjBRZjJkUk9TVUdEVzF0bnAyZHNIckJGamVFdQ?oc=5",
"source":"Google News: XRP",
"published":1796075291,
"score":0.635,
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
"title":"The S&P 500’s 200-day moving average used to predict bear markets. Not anymore — here’s what broke it.",
"link":"https://www.marketwatch.com/story/the-s-p-500s-200-day-moving-average-used-to-predict-bear-markets-not-anymore-heres-what-broke-it-6a89be34?mod=mw_rss_topstories",
"source":"MarketWatch",
"published":1796075280,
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
"title":"Solana Price Forecast — SOL-USD ($71.63) $78.35 Upside Target on Positive Funding and Solana 1.0 - TradingNEWS",
"link":"https://news.google.com/rss/articles/CBMizwFBVV95cUxOWUx5bnl1TFNVdS1WVUpwd3poNTlyMlMtaFZmb1ZKMnpUNHNEeHl2SVhTZENPd3QxZDRicXA5OGRJNzNhLTNEUVB2SHB0Ympmblc4MVc0UXQ4T2JyZk1oUmdZX0JDbHZ3S2g3dU95VWZMMG5nNzFZQVRoWkhYQU1NTHh6c204YnN1dDlRYVlZX1l6WXBTSUNuOWtlbVVZOGZBRmtzd0ExYmZTbktTalNVVGdBckg5a3lobV83OWJsRWdRaHpWTmxVMkd2N2xlUlk?oc=5",
"source":"Google News: solana",
"published":1796075100,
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
"title":"U.S. Spot Bitcoin ETFs Shed $1.64 Billion in Thanksgiving Week as November Becomes the Worst Month on Record for the Funds - HedgeCo.Net",
"link":"https://news.google.com/rss/articles/CBMi7wFBVV95cUxONnlnXzAyaGZ1UGtOejdCVWdtQTEzZEwzYXlHU01hSS1tV21XbnVyZDJFaTN0blNGSXhRZlZEdTkyWUc1REdKUURDTFBhSHdnQ05oVmpaQVNXNFh4NC1VTlZKTGQ1MVAwV2k4WGxSMWsyVTQ1cnVkN2Jnc3FHR1JpTklBWG8wTE1LcnpDYVJ2Ti0zbHNuVy1WMnctNVNIa09SZk9mYy13UHRrT0dfVzk4Q0lpVkNDWkFPczFyb05qVmpnaUFORU1CNEZRWTF4R3ZxNXRlYVJsQnFVMUNCaHYxVXh3V3d6X1hQRUZDbDRScw?oc=5",
"source":"Google News: bitcoin",
"published":1796075100,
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
"title":"Is XRP Safer Than Bitcoin From Quantum Computers? - 24/7 Wall St.",
"link":"https://news.google.com/rss/articles/CBMiqwFBVV95cUxQTHZVeDVKV1ctNzVuQkp3ODFwc2trM2pFaXJjU05rdmZHWTU4SDFTcVlaUXBqTHRkM0xrSmVNZ2hibEkzOTRjZXZsSFdfOHpDZHk5VUpkVE5pMDlIbkVWUUNIUGxhQVI4VW80U3QxcHhxYVY5cGgtS0FtbzBVRF94U0UwM3dpTHdsMFJ5MU5JMkhYMnFGUXpkWUdicTM0ZzhSQ1Y3emt4a3pQQ28?oc=5",
"source":"Google News: bitcoin",
"published":1796074980,
"score":0.0,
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
"title":"Fed Rate Hike Dec. 9: 95.9% Odds of Quarter-Point Increase - News and Statistics - IndexBox",
"link":"https://news.google.com/rss/articles/CBMilwFBVV95cUxQYVBGMy1GdnJMY0R1VFRUcUhaMUs2aXhEU1Y0QURWSjZ3RHVzTXREaWp5czhBZDl6dlVCMjdnOXJSekgzbzJtT2p5WDJRVDNLdEp4UGVMUU1KaXRNYkxrRGg0SEJiSUloTjdHYmZ1d00xQ0JDSGdoMGJXb2h0TDg1anZTaUFXaUduSWdvZUJNa1RFcVJ5UUtF?oc=5",
"source":"Google News: Fed rate",
"published":1796074934,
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
"title":"More Than Half of Bitcoin’s Supply Is at a Loss: How Did Prices Move at Past Bottoms? - Koin Bülteni",
"link":"https://news.google.com/rss/articles/CBMivgFBVV95cUxQOVFybWZBanBtaXdQN1JQOGNMSEZrdXlBQUR6UC1UWnhrdTBqUkZtYWthNERPZ0h1ZzhGSnRZc3lEUlJicUNKU2EwbnlPNEM4cFlPRUJTaDhPbENQaHpxZHdaYXZTOHlzNUFwNk5aNkgyZ1doRmZ2UWtMZ3ZWaWdRLW5TZ0x3OUlpWGR4bDhVLThQWFlGYVVBU0l5ZWhWX0sta21uZ3V2cnBBMjBHX2NIRi1uQzh3clIxYTBYb1Fn?oc=5",
"source":"Google News: litecoin",
"published":1796074628,
"score":-0.422,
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
"title":"Micron’s stock took a beating in November. Here’s how December could change its fortunes.",
"link":"https://www.marketwatch.com/story/microns-stock-took-a-beating-in-november-heres-how-december-could-change-its-fortunes-5404da8e?mod=mw_rss_topstories",
"source":"MarketWatch",
"published":1796074560,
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
"title":"We asked readers if Jensen Huang deserved a second chance as Nvidia's CEO. Most said no. - Business Insider",
"link":"https://news.google.com/rss/articles/CBMinAFBVV95cUxOcTVQR1RCZVVhRmt4S0paMDhsMVBfMjZRV3NfOHpoSWdZOElZMkRBOTZRRW1RbG9iZ1pmQWd2SWhSWThSTkloUnptaUF1emtMb01iYU9EMGNFVEwxbzBTczVUeHk5LU85MFFXa1c3NngtdnRTQUpvcDdOQ0g1NGY4ak5BYmc1YmY1MDBjUXk3a2JrdWlEMnVhemlEb3A?oc=5",
"source":"Google News: Nvidia",
"published":1796074560,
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
"title":"Ripple’s XRP escrow unlock releases 1B tokens; net supply impact may be $275M - Cryptonews.net",
"link":"https://news.google.com/rss/articles/CBMiWkFVX3lxTE9TR3NzRDNfU0xLOUxLWTJNVEdRY1dXV2VVaDlyYmQwcV8zZHdoRm4wakJUUTJzRUxVR0tFMmlnZ3FtRE5FYVphTlh5dTVubVNBcEtqdUx0WGwtQQ?oc=5",
"source":"Google News: XRP",
"published":1796074400,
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
"title":"$472 Billion AUM Standard Chartered’s Kendrick: The Case for a Bitcoin Bottom",
"link":"https://bitcoinmagazine.com/videos/472-billion-aum-standard-chartereds-kendrick-the-case-for-a-bitcoin-bottom",
"source":"Bitcoin Magazine",
"published":1796074224,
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
"title":"This new $1,000 tax break is another great reason to donate on Giving Tuesday — and beyond",
"link":"https://www.marketwatch.com/story/this-new-1-000-tax-break-is-another-great-reason-to-donate-on-giving-tuesday-and-beyond-b5491de2?mod=mw_rss_topstories",
"source":"MarketWatch",
"published":1796074020,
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
"title":"Anthropic Delays Its Next AI Model’s Training, Puts Speed Limit on Self-Improving AI",
"link":"https://decrypt.co/384274/anthropic-delays-next-ai-models-training-puts-speed-limit-self-improving-ai",
"source":"Decrypt",
"published":1796073962,
"score":-0.291,
"coins":[],
"count":1,
"sources":[
"Decrypt"
],
"macro":false,
"big":false
},
{
"title":"Anthropic pushes for AI regulation, and Cleo Capital’s Sarah Kunst calls it lobbying - Crypto Briefing",
"link":"https://news.google.com/rss/articles/CBMifkFVX3lxTE5WUW42Q3pQYUZwMjR4M19vbmxIMG0zYnNKeFFCN1NtQTA1cUxNdFNLX1htVGpRRW54bmFzTVYzZ2FmT3JObUNtbzltV1JuLUwxTnRZSndQY2szVzUxNjZiUUppUlJMdUUxUzN3MzN0SXlTTkZIamZDLTRFRnJWUQ?oc=5",
"source":"Google News: crypto regulation",
"published":1796073920,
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
"title":"Odds Fed will hike benchmark rate on Dec. 9 are 100%: Futures traders - CFO Dive",
"link":"https://news.google.com/rss/articles/CBMiogFBVV95cUxQNUtKZzhtLWliVXNrc1U3angxaHQ0SHJicTl3dW9HU09iMWhDR3E1RGJlbnJqTEpmQW1TaXZHYnJGdjNreTN6aDRpZWQxTl83aUF1cFV2clAyaTBRZFM1NVZRS21GZTJBdjRST1psU0l6ZDN4alJkQ0pISHItOG50NDBOQVh4Z2I0X2xrYjdfN3YtakE0d0FhOTloM2JiZXFGX3c?oc=5",
"source":"Google News: Fed rate",
"published":1796073529,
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
"title":"Grant Cardone Targets 20% ROI With Bitcoin-Real Estate 'Trojan Horse' Strategy - Benzinga",
"link":"https://news.google.com/rss/articles/CBMi0wFBVV95cUxOYzRHdnV1NzJlM1haaHoyYUZOaEVzbmRvcjFybHdJem5aY3UxVHdZNV90RDVlamFPZF90MzFWYnB3VWZmaHI2X1ZYMlZvYlc4dC02ZTZPNHY5Qms2VkdMOTFLNDBvZDBoVWRyTWdkV1VCcXllYkNrOV9OU3A1M2wzNU9WSlZqbkhaR1RKZ3lkazFpTTVhY0VoWmhFRDlaLXl3UjJ0MDY4NkhabHEzbm9UczlObFYybHd4NllKTDFTWHZwUEtTTXlXUHJGcEctV1VxZWw0?oc=5",
"source":"Google News: bitcoin",
"published":1796073307,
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
"title":"ASTER Price Prediction: Can Aster Hold $0.50 After Its Latest 5% Decline? - CryptoRank",
"link":"https://news.google.com/rss/articles/CBMiqwFBVV95cUxNWXNuV1kzbUJhdTEyRkUwMk53bU1MOHVZcWlIWlNOYUV4Z2dCREs2S2s5QVFEVlJnSjBNUkRPZWpLRG1jaVI5YjY5Wk1OOVNmdlpWalZwY3RiQ0NTWEl5eDlnZW5LNTVQX1pOUUl3XzZiQVpDVFdKcFlId1o1ZGxnRnE1OUdSdkIxdGE5SHg0NGVTeXhNRi1rVmNtWUhUbmEyYkpqNmU3NDJaT28?oc=5",
"source":"Google News: ethereum",
"published":1796073061,
"score":-0.482,
"coins":[],
"count":1,
"sources":[
"Google News: ethereum"
],
"macro":false,
"big":false
},
{
"title":"What Could 10,000, 50,000 and 100,000 Dogecoin Be Worth by 2035? - 24/7 Wall St.",
"link":"https://news.google.com/rss/articles/CBMiugFBVV95cUxOcVEyR3hEWnNHbTdXTnJVcTE3M3h4TTJUMTZiVENBYkhsWGNFOHMtSm12MEt1UDJxSWxYNDBEbUt3NjhOWEoyVzhGNklKcjk2Y210RlBJR3pza1lrVGlENWpMOXBMZzdudHRmX05HcU9Xb0xtUGNJTkMxdW84R1oxUVh5SnlGQnRWUDloTXFRc21EOElhZllNRm9GUWszc1BpWUxQazUwa24xMXppZUlHNzdhemtCMWlRbnc?oc=5",
"source":"Google News: dogecoin",
"published":1796073060,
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
"title":"Anthropic plans announcement on post-quantum encryption security: Reuters",
"link":"https://cointelegraph.com/news/anthropic-plans-announcement-post-quantum-encryption-security-reuters?utm_source=rss_feed&utm_medium=rss&utm_campaign=rss_partner_inbound",
"source":"Cointelegraph",
"published":1796072917,
"score":-0.149,
"coins":[],
"count":1,
"sources":[
"Cointelegraph"
],
"macro":false,
"big":false
},
{
"title":"Galaxy-Led SKY Deal Closes, Easing stUSDS Squeeze",
"link":"https://thedefiant.io/news/defi/galaxy-led-sky-deal-closes-easing-stusds-squeeze",
"source":"The Defiant",
"published":1796072683,
"score":0.38,
"coins":[],
"count":1,
"sources":[
"The Defiant"
],
"macro":false,
"big":false
},
{
"title":"Anthropic’s Claude-assisted paper targets lattice cryptography, not Bitcoin or Ethereum - PrimeXBT",
"link":"https://news.google.com/rss/articles/CBMiqwFBVV95cUxOR2R0T1pmT1haUEtxbm9ZeXU4WXBrZURCdjY0SWFlNnVIa3A0RWluZDk1Q3JMcFdLZ0w3dzV1OEZMY3JjNjA0ZHFwaUo1OFU4NV93SlVlWG5Lc0VNalJWamxwZmI2dFJXNDBhdlg4bF9qMWdFUDBZd2lJQTc3eDRMc0VkS3htT3Rfc3cyekxZVWM4OEVuRUMzZHpBenQ4Z0dsQktCNWdYMDRMbnM?oc=5",
"source":"Google News: ethereum",
"published":1796072540,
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
"title":"Nvidia Stock Could Be Better Off Without Jensen Huang - Forbes",
"link":"https://news.google.com/rss/articles/CBMipgFBVV95cUxNTmFvSGVURDVVYm5NdURYUGk4WXRoLWZrNUlBTFlRa05JTnRJZ0NCNGhtb1lJalNZNlBRQmFKX1dkZUZWVFVPaGpjWG5mNEVrdUtvZ21KR1dpaVV3LWtNaGFNMVRSR0xEUU5HdGdvV2lfbzRpVDNhNV9PSndUS3FHMlBuM05xS0FkVGd4UnJGS3VIbkp6dnJYX3VPalA5MExSN3NKME1B?oc=5",
"source":"Google News: Nvidia",
"published":1796072403,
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
"title":"Researchers say Claude AI model research poses no threat to Bitcoin and Ethereum — CoinDesk - UA.NEWS",
"link":"https://news.google.com/rss/articles/CBMixgFBVV95cUxOQzVvRnZ5Vm1vUHZBV05SaHpzdENCeF9aWnN1SEJNQjJvcnlnSEZ2bHBZZGhEYnNrcU1DN1hhZ0xHR3ItLVRmNWNMbmJzM2NfUHowaDIyQS1RYmpxNTJYN0liMEpxRjIybEI2c1NrM0gwanMwN2tKeTEyRDVTWGNKbXM3QzgxUXhhbEdfYjY5VDM0LXkyN09sRV9nbHpYUmwwUkdBTXNvZnFxR0tBQTdoX2k4T3dId0cwWnZRUkhOTUFBR3Y0TlE?oc=5",
"source":"Google News: ethereum",
"published":1796072172,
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
"title":"WLFI crash may spark Democratic probe and stall US crypto rules - Cryptopolitan",
"link":"https://news.google.com/rss/articles/CBMimgFBVV95cUxPNnA2S3N5c0ZvSjZ3SnJlQTNnX3AzU294c2JsSHE1Y3ZFRElqaDk1eG40c05weDR3SGtJRmdtR1ZzaVI4WmxEMGlabGtWTEpWYzBGUk8tYlViYVN6T2lBZHlMLU5CTkhQTXZSTFpBLW1VQjZFYk1hVV9uMExMV25RaVNsT1VhSzBmcDRVbWVTbmhiS1FMYWhNcTZ3?oc=5",
"source":"Google News: crypto regulation",
"published":1796072125,
"score":-0.984,
"coins":[],
"count":1,
"sources":[
"Google News: crypto regulation"
],
"macro":false,
"big":true
},
{
"title":"Launch of ‘GTA 6’ was so big it kept people from going to the gym",
"link":"https://www.marketwatch.com/story/launch-of-gta-6-was-so-big-it-kept-people-from-going-to-the-gym-eac8cb7e?mod=mw_rss_topstories",
"source":"MarketWatch",
"published":1796072100,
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
"title":"Bitcoin Notches Eight Straight Weekly Losses, Longest Slide Since 2022 - BigGo Finance",
"link":"https://news.google.com/rss/articles/CBMidkFVX3lxTE9rU1FsRHh4LWs4eGpaY1VnWG1Pb2MtMktDSXd2dWNsa0tzMkRWSlg4eFU1UWd4WnlzUVBBZWtSd1l2QmxiOHlWWHNyam13SlRUeGV1QUhOejBOZGlrQ2xFWUsxLWZyY3d2bjdDZE9UaWhVb1k0T3c?oc=5",
"source":"Google News: bitcoin",
"published":1796072100,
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
"title":"XRP Ledger Tokenized Funds Jump 10x to $3.2 Billion as Credit Strategies Dominate - BigGo Finance",
"link":"https://news.google.com/rss/articles/CBMidkFVX3lxTFBLd1V1SkFwZUZLeTN2N0x0eENYOU9vNmdfTVhaM0FZNjRpLTRnbXBieVVUQndQSWxNbFU4b3BPcXYybVlrN1l2aHBCdHdSZnNiTFAyVS0zNmQtZzA5TjlqM2hXVmhFQVl5WnVRRVJiX0R3T25TLWc?oc=5",
"source":"Google News: XRP",
"published":1796072100,
"score":0.635,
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
"title":"Bitcoin Hits 2024 Low as Wall Street Buys Quantum Stocks - D-Wave Quantum (NASDAQ:QBTS) - Benzinga",
"link":"https://news.google.com/rss/articles/CBMitwFBVV95cUxQNEs4Q0ZoMXBfb2pjV1dmaGgxTnBqb2lpdUE0TGRydUdZaVdUSUpvaHg5Q19uSDlZSTc3em0wNlRHSjVGM29YWGJ0d0I3TGUwQjR4WnJVX2s2WnJkYU9SaEJhNHdmSUxXdHNHcm5yYzl5S3o5aHprZ1VHRjJQWGJCa0hZc0l4a0RyRXI1dXFMMTJfWGt4SmtJWEV3WlRyeGFteWRycDJieXVVU0kyTjYtTGpTYWhKRjg?oc=5",
"source":"Google News: bitcoin",
"published":1796071944,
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
"title":"Robinhood Targets January for Weekend Trading: WSJ",
"link":"https://thedefiant.io/converge/tradfi-and-fintech/robinhood-targets-january-for-weekend-trading-wsj",
"source":"The Defiant",
"published":1796071822,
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
"title":"AI adoption in US health care is lagging where it could ease the administrative burden",
"link":"https://cryptoslate.com/ai-adoption-in-us-health-care-is-lagging-where-it-could-ease-the-administrative-burden/",
"source":"CryptoSlate",
"published":1796071816,
"score":0.462,
"coins":[],
"count":1,
"sources":[
"CryptoSlate"
],
"macro":false,
"big":false
},
{
"title":"Tesla's Bitcoin holding loses 98% of last quarter's gain - Yahoo Finance Singapore",
"link":"https://news.google.com/rss/articles/CBMihwFBVV95cUxOUkxoV0hQN28zSHVPOGk4S09YZUs0eGlBSFZGZkplQ1pMVlFXOTh2SFpLa0lTajM5QUFUd1cyQ0ltMk00MEFVdGI5X0JCU3hZOEc0dEVQYkVyZW0zWHhGNG0zUzF1aVYxbE1abFI2alBiNnJvUVJtSzBzczYtVnViN3lrcFMycUE?oc=5",
"source":"Google News: bitcoin",
"published":1796071800,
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
"title":"Could XRP’s Market Value Reach $500 Billion by 2035? - 24/7 Wall St.",
"link":"https://news.google.com/rss/articles/CBMirAFBVV95cUxQcTEybmdERTBRZl9EUm9NTTAzZzk4WElKcXdPa3RpNnU2WjBZelFXd1JacnE4a0NGa0F0RXZ3UWRQZlBMQ2k3UVJYTTFYMWUtZFltYWVheHpidjhRMHF2Q0pXeWtZa3lxZXJwQXdXRkQ0NXVPcjU3V0lweEIxWURVNU1FdjAxaDdzZ29LWHhONnUxOTNHT3V3aU5weEotQWtsY015YmRqdFJfRHFq?oc=5",
"source":"Google News: solana",
"published":1796071740,
"score":0.0,
"coins":[
"XRP"
],
"count":2,
"sources":[
"Google News: XRP",
"Google News: solana"
],
"macro":false,
"big":false
},
{
"title":"Ethereum Price Forecast: BitMine faces $10B loss as ETH ETFs outflows top $3B - FXStreet",
"link":"https://news.google.com/rss/articles/CBMizwFBVV95cUxNTnI3Nkh3bGhTdGd0a1pNajdtbDZrZlRVY19vNTFvZ3c4V0FFR1BUbVhmNXhoRi1mQ1A1dTdYVmN6SlZSQVRiWHFGSzNSVlpGYXhkRnhjdk5kb1RKWTl6R2tNY2J4QzJsVE8tSDJsb19qUGs5bV9QZFNMMkZSaXRNdTNKajlfOE1xSlgyWDVCR2w0LV8zWGlPcFpRUHlKUVFLSTdfN0c5WHNuY3JoeHRwd3h4bW9mMmFWaTBQVlhKTDFwMGhhQXgyS1ZrQW1RVnc?oc=5",
"source":"Google News: ethereum",
"published":1796071690,
"score":-0.874,
"coins":[
"ETH"
],
"count":4,
"sources":[
"Google News: ethereum"
],
"macro":false,
"big":true
},
{
"title":"Bitcoin Update: Is Demand Still Disappearing? - FOREX.com",
"link":"https://news.google.com/rss/articles/CBMikAFBVV95cUxQQUM4SjJoU2p0a0lyOHdtSEpEMUhkbUxiTnQ2dGFNUkV3TkkzTGdDTVN1NGEtTE1wYzlFQml1ZWpZRl80TkFTU3lFZGhkY3JxOEdENl9jeWxSbXB1cktScjRkYTRHaVBJOTlraUItZjJLY3lCdE1qVnR4NmJRZ09KX0Z4OUhaVVRHVjVQYVVCTVbSAZwBQVVfeXFMTjlUcTNjR0lQT3JzVGIycmFvWGE3dV9wSmkwdzFEeXRxclFaenRPQ0lPR09hOFp6ek1rSzN3STZPeTlkQ2FKS0JpY2lMREJhenFxQldKbHZyN1JCcnFaRldPcUUyWjNJWXRVWlhUMnR5N1RhLWJYSk5aRDZIMjgzbFpGcnF0aWQtQjZQRXVma3Q0YnY2YTlTd3BheTdn?oc=5",
"source":"Google News: bitcoin",
"published":1796071611,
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
"title":"COTI to end Cardano's DJED and SHEN stablecoins by Dec 31, 2026, with redemptions open now. - Pluang",
"link":"https://news.google.com/rss/articles/CBMigwFBVV95cUxOYXNxYnRVSFpzcV82dFdfSGN1U1JHMko2UGh2SUVocTVrdVBiZEM4TGpkbEFDSWVmMzN4RUY1M1Y4VWdzVlByOWpFQzNaVHF4bjBlOG9uczJvTXhFZUZ4M2RXQ0JZdGRZNVBPR3d4WG1lX3FRRi15dDdGRC11c19Uc2VzZw?oc=5",
"source":"Google News: cardano",
"published":1796071499,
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
"title":"Google Sets New Gmail Access Rules for Outside AI Agents",
"link":"https://thedefiant.io/frontier/ai/google-sets-new-gmail-access-rules-for-outside-ai-agents",
"source":"The Defiant",
"published":1796071305,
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
"title":"Sky’s stUSDS Pool Shows $25.5M Available for Withdrawals",
"link":"https://thedefiant.io/news/defi/sky-s-stusds-pool-shows-25-5m-available-for-withdrawals",
"source":"The Defiant",
"published":1796071217,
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
"title":"Bitcoin Is Struggling to Find a Bottom as Billions Flow Out of ETFs - CryptoRank",
"link":"https://news.google.com/rss/articles/CBMiqAFBVV95cUxQSWF4Q3d6VjZKRkI4eWYwWnhVTnJrYlJzd1NMcGRWQ3BJZUY4ZUFPeG9Dd3pVbUVpWGJ6WXhaT0tmVHJRLVh1b3VCbm9VcHZYZ3hUV2pqV2lGc3FZbkZZbWhueVRJQlQ0c3M1Sk1adjBFRHQ5R1Ita1RhR2ZpVTZHWmNtS0FCbFRQY0hhTFpWS3pOOU9RNkI0VXE3NWRCOTdRYkMwbnpoTE8?oc=5",
"source":"Google News: ethereum",
"published":1796071140,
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
"title":"Anthropic's Claude discovers major cryptography breakthrough, but researchers say Bitcoin and Ethereum are safe",
"link":"https://www.coindesk.com/tech/2026/11/30/anthropic-s-claude-discovers-major-cryptography-breakthrough-but-researchers-say-bitcoin-and-ethereum-are-safe",
"source":"CoinDesk",
"published":1796071081,
"score":0.0,
"coins":[
"BTC",
"ETH"
],
"count":3,
"sources":[
"CoinDesk",
"Google News: bitcoin",
"Google News: ethereum"
],
"macro":false,
"big":false
},
{
"title":"Bitcoin, Gold Look to End 2026 in the Red—And the Fed May Make Things Worse - Benzinga",
"link":"https://news.google.com/rss/articles/CBMi0gFBVV95cUxQakhPS0p0U0lIdFVnN0pDTGdSXzBzbS0zYU55UTF6VzB2dDhmSkpmYk9xd2dkMDJ2Q29nWFdfTUZjY0RGZGtMay1JMWsyTVFKYzFRU2EzQ0xWWGZSamVxbUw3TjROcDd2SURtSTRTVE92QVlqUjJxU0g1M3Zkd2V2SU9sLVdjTWhfR0VERGJJbkZrUFR1a21nT29QTXh4eFd4WjB1Y0xfaUlHcUR0OExhVjlDQTVGWndPOHAzd1ZpUXJCOTVJRXVvaHVCLXdiSURVSHc?oc=5",
"source":"Google News: Fed rate",
"published":1796071025,
"score":0.0,
"coins":[
"BTC"
],
"count":1,
"sources":[
"Google News: Fed rate"
],
"macro":true,
"big":false
},
{
"title":"World Liberty Sells Ether as Dolomite’s USD1 Pool Stays Nearly Dry",
"link":"https://thedefiant.io/news/defi/world-liberty-sells-ether-as-dolomite-s-usd1-pool-stays-nearly-dry",
"source":"The Defiant",
"published":1796070999,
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
"title":"Ukraine’s parliament approves bill to regulate and tax crypto assets - DL News",
"link":"https://news.google.com/rss/articles/CBMisAFBVV95cUxOSzkwQ1J4YWJJOFJHa01oQWRkdU4wQUxYbFNhSjFJSGl5YVk4N1R2aWltcExfWWtlM2NXdDczTzNJam5iNGxIRlVPa2hyUHM3NUVuSHUxSEttVV9oNnpMS0U4aUV4ZGVVU2ZKU04zNlpNbVpOYm0waEthb21aMDU0Y3dYczRWTXpOQXc2YjlqNVJfWVpxR3QySDd2VzFscVJ4aWJhT2o4NkE4TVJySjEwVA?oc=5",
"source":"Google News: crypto regulation",
"published":1796070854,
"score":0.716,
"coins":[],
"count":1,
"sources":[
"Google News: crypto regulation"
],
"macro":false,
"big":false
},
{
"title":"Tesla and SpaceX in merger talks amid valuation, regulatory hurdles: CNBC - Crypto Briefing",
"link":"https://news.google.com/rss/articles/CBMioAFBVV95cUxNWHZHNWxNay1jSWZ5REZxNHgxaUlDNGx5dTdib0RfbkpLNHdncUdEdFdnQmFiUzJOZWx2WURYWGJmV3BMenhkanBEMmRScnFfenZ6VjdndTFTV3VrdjduQjRZb0Y1ODJHZHpkVG85MVFoV19fNHJSVzZBcHJUZi1XMUtqTEJqUnRFUnRTcWlmWW14TmRVNzRJWEhEa2dRNGJk?oc=5",
"source":"Google News: crypto regulation",
"published":1796070675,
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
"title":"Robinhood’s Johann Kerbrat: Private Equity — Tokenization’s Next Frontier",
"link":"https://bitcoinmagazine.com/videos/robinhoods-johann-kerbrat-private-equity-tokenizations-next-frontier",
"source":"Bitcoin Magazine",
"published":1796070636,
"score":0.0,
"coins":[
"BTC"
],
"count":1,
"sources":[
"Bitcoin Magazine"
],
"macro":false,
"big":false
},
{
"title":"Nvidia vs. Taiwan Semiconductor: Which Is the Better Buy for 2027? - The Motley Fool",
"link":"https://news.google.com/rss/articles/CBMiqgFBVV95cUxPV3c3Uzdselp3ZHE2dEp4eURUZHo5TDBHSXY1elFHamJaUG12NkRWQXpSZ1BrZWMxbDRrR2ZvUmYtNTR5QVktTFVCYlFLd1JzTFV0aTRxTmYxZzgya3JKcnNoeGZMaXFiaHpqVmZhZUhRUDMwczEwWFNoaTJHbThiNjNUSUdsVFhmbzVqNnNTajA1UEdyVDVub3JJMEtsWTRMbFU3NV8xZnFIUQ?oc=5",
"source":"Google News: Nvidia",
"published":1796070601,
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
"title":"XRP price slides near $0.92 despite $1.8B inflo... - Pluang",
"link":"https://news.google.com/rss/articles/CBMikAFBVV95cUxPbzZxWWkybWs3bHVlaXprMXBnTFBobWVWUkV5eGRhS0xwRWZsN0FVbEtsVTJwdjRldnhOUzJKN0FRSmEtV0J4RUpnNVNHcG1IQ09kYkRtYWF1M3FrTnA3clFWdGZqOFFjb3Zid3pHTjNLZl9IdHRMbFN2MU1MMm00N3R1UE9TMW5KZFZZZWFQbGQ?oc=5",
"source":"Google News: XRP",
"published":1796070533,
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
"title":"Ethereum Price Prediction: Could ETH Fall Below $1,500 in December? - Coinpaper",
"link":"https://news.google.com/rss/articles/CBMilwFBVV95cUxOYzR6dXIyWE10R0VyTVE5S0I1dWVmUkdnNzJnT2oxWjR5RS1YZXRPUE1OMFZpY1ZCcGVIWlZMQ3BmT3pXMDAxbTdHMDJmNUJ4ME9NQlc5RkFYSTg5clRpTnppV0R1UHZ2b3NiQWpiYUJjaXRoLV9hTTNVN2stQTlUMm94cE1Ja21EeTU5VmZISjVIaUlFSUVZ?oc=5",
"source":"Google News: ethereum",
"published":1796070468,
"score":-0.422,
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
"title":"Bitcoin Heads for Worst Month Since June 2022 as Price Crashes 25% in November - Decrypt",
"link":"https://news.google.com/rss/articles/CBMigAFBVV95cUxNUTBfWFZWblUyZTFNUC03dk5ydHIzZ2ZKYVUxMG5BWXBZMTJXTl9CSl9SNi1qMnBkNk5TN1poN1BVWG5qeUlINkozVUxQNXNYeUY4TVljY0U1eFlya3JqS0hzTndWQm9jU0ZLWWdEUzlzV2MwQ0xXSkpTV0MxSk5Odg?oc=5",
"source":"Google News: bitcoin",
"published":1796070362,
"score":-0.866,
"coins":[
"BTC"
],
"count":3,
"sources":[
"Decrypt",
"Google News: bitcoin"
],
"macro":false,
"big":false
},
{
"title":"Cardano's DJED Stablecoin Shuts Down on 31 December - Altcoin Buzz",
"link":"https://news.google.com/rss/articles/CBMihAFBVV95cUxPemRCMmZ2VThjMkh5MEdqQVY2ZUxGeVFPck9zdmZWY0RWYzk5MFRFZVp4dUpEM2lJemN6aURBV3JEenlIR085ZmVYZDlYVXVxQV9saDFnSEoxMU5rb1BIcmo4VUZwYWpTbExGYXJwbTJybEFIT1hmeC12bHhtWjV6c3RXN3A?oc=5",
"source":"Google News: cardano",
"published":1796070254,
"score":-0.221,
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
"title":"Hedera, Chainlink and Avalanche Price Predictions for December 2026 - 24/7 Wall St.",
"link":"https://news.google.com/rss/articles/CBMiwwFBVV95cUxPVFhtd3hrT3pkZTJwcDZ1d3BxWkU4MGVKR2Y1dmF4b015d2dyd3hfczE2Z1ZRYnRhTUZjYVR6YV9mTnM5T0tVOEFKMDVPUFdXeEU3anl6dnFIVmppY25OOVh5QU04MG9rYTFuanQtMHg1MlBHdzRKOHNGYi10WTM5ZTNZbFRkb0NaVVBkc2dsdm9LbjhVYUxBVVJ5M3JRVTNjejZadDVqWW9UZUg5Qkg4LVhOMm1ZdDdmYmRCYnprdEoxMzA?oc=5",
"source":"Google News: chainlink",
"published":1796069940,
"score":0.0,
"coins":[
"AVAX",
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
"title":"The Anthropic IPO Isn’t Why Bitcoin Is Falling: Abra CEO - Yahoo Finance",
"link":"https://news.google.com/rss/articles/CBMikgFBVV95cUxNLTZhb3p1YnpyVDQ0M0tWV3NCZ0t1eXJwdUhsNGFnb0ZoaEFWOFdBTGs2U3NfWVJPazVhdXZ3SGctVXZfeVk5bjRfejYxSzhmTDZuMXpyNlloM1JlWUVqNGU1M1BWZEx4NDdHeXdQc2xhcTFsNFNpS2ZySGhFMmxRT2xVOUhKcV9kQUVhdmJIaEgzQQ?oc=5",
"source":"Google News: bitcoin",
"published":1796069820,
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
"title":"Did SpaceX and Anthropic IPOs Drive Bitcoin’s Selloff? - Yahoo Finance",
"link":"https://news.google.com/rss/articles/CBMihAFBVV95cUxPOGJ6ZDV2MHkzQzB1QjJvMjRMM1R4VGU4TDQzeTdCM3YtTHVibjk1V0RhUGdITWc2Y3B5MVdnSWVLdGhiNThBSkhNTHdzbndHZkhESmlFY0dUemZfelBjWjFzWEladDdueTQ4S2haSy1nc09HdnI1QVhsWi1HcHFIcldrTHo?oc=5",
"source":"Google News: bitcoin",
"published":1796069820,
"score":-0.809,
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
"title":"Avalanche targets institutional finance with to... - Pluang",
"link":"https://news.google.com/rss/articles/CBMilAFBVV95cUxNN0x4bjZ3V1FtVDVQcnBjN0R6N1BXSzdKLW5jcXNZNTM2ODNOblVfM2hvNWtYcWNfY01MRzQ1VUh3ZlRnYjQ0Zzd0RTR5QlpCbW1tTndQMGduaW93MGtiMXNvSDFvZG1pYkZrR283QUVHM0J6bU9BZG8xTWJLV2dkcnRJUDlNOS0xNkNEdm40X0twdGxv?oc=5",
"source":"Google News: avalanche",
"published":1796069813,
"score":0.358,
"coins":[
"AVAX"
],
"count":1,
"sources":[
"Google News: avalanche"
],
"macro":false,
"big":false
},
{
"title":"Ripple's RLUSD stablecoin nears $3B supply whil... - Pluang",
"link":"https://news.google.com/rss/articles/CBMiqwFBVV95cUxNci10dERLMkpwZlZoNF8xX19fNEJOMnpNUTBMR29GbzVoTm4ycF9qMS01QTA5ZVZHN01RNzJBLU9MS0ladnlVYVJOcndqNnhyNEFVc19RbmVGNGhhSWdFNTVfOHJhenAyQ3p6SGxpalp3NlQ3MW9FdWhjWDI5X0swYWxuSHlwSlpZNzE0aTh3Wk1iS3B1QVdsZDB4WTYtU1BTTVYzdkhxYU1xZW8?oc=5",
"source":"Google News: XRP",
"published":1796069812,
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
"title":"Ethereum Sets Dec. 15 Hoodi Test for Glamsterdam",
"link":"https://thedefiant.io/news/blockchains/ethereum-sets-dec-15-hoodi-test-for-glamsterdam",
"source":"The Defiant",
"published":1796069796,
"score":0.0,
"coins":[
"ETH"
],
"count":2,
"sources":[
"Google News: ethereum",
"The Defiant"
],
"macro":false,
"big":false
},
{
"title":"Best Crypto Casinos in 2026 – Top Bitcoin Gambling Sites Compared - Houston Press",
"link":"https://news.google.com/rss/articles/CBMipgFBVV95cUxQeGt1UmNWNHZCOS1LNmJOQnRKMU9NTmFXNkllSlhmTklUVlMtOTdkVF9ydzR3RUV6WXY2dFFxOUxnYlZ4NFg5NjRlc1RsbUtjR21KVExDNkdMYXZ2bjQ5UDJpR0ppZVF1RlNpN0VLUnJ6MFZnbWc4amlkalZ4UjNoLUI5ZnAyNjN1WlNGX3NsOXlGNUExamppbUQxX1FBTWpZMmtzX2RB?oc=5",
"source":"Google News: bitcoin",
"published":1796069475,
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
"title":"Silvia Inc sells 375 Bitcoin, has now repurchased 25% of its shares - TradingView",
"link":"https://news.google.com/rss/articles/CBMiygFBVV95cUxNWGhiTTVYSUpQdTRJc0tpSC1yT1pOd3hEQ1JSOEpHNzl6QTNGQkFMMkVMVEdDYTNSUHJfWk5XbWVsc3I0NDRtbm9NN25LaVVmYnFoeVNQSEtIcHJndm4wWnZHUFpyWEF0Zm9LYjdqczBVbzhqVUF2U0dRZXA5ZDRxNzFKR2lPeEhfM1hIUTY2Tmd3amZWeHZfS0JueU1VcUNETktxT3NPM0J3OUdvUjFSc0FDRjRFTkQ3N3o5OEpLNU5EcTR3Z0xiMVJn?oc=5",
"source":"Google News: bitcoin",
"published":1796069351,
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
"title":"XRP’s Price Carries On Sliding: Wall Street Inflows Dip - DailyCoin",
"link":"https://news.google.com/rss/articles/CBMiggFBVV95cUxPdXduRV8xbFl6eFh4NmNwZHlwZ1ZYeG9GTUFQeWtHMExBNS1BR0UzSldZMi1HQWVhejBSSDJ0YXZZaFhZMFFuSHhOOG5QRFVCYzdheFVBVXgySDhXM09kbFloNkdhVDQ3QmFkdHpmb3dyTUdvNko1ZWhFdThaUl9qVG13?oc=5",
"source":"Google News: litecoin",
"published":1796069340,
"score":0.716,
"coins":[
"XRP"
],
"count":1,
"sources":[
"Google News: litecoin"
],
"macro":false,
"big":false
},
{
"title":"Cardano Slips 4% to $0.1464 as Sellers Press June Support; $37.96M Changes Hands - BigGo Finance",
"link":"https://news.google.com/rss/articles/CBMidkFVX3lxTFBTVE90VktsbmpWdTZ5Ty1KWW5OUVlaeVhzd0t3cnNqTjZjNEJ0SU5rUTFBbHFRWVp4ZFZ5c3p2Q3NqNUw2di13VlpnME9Zc0x4V29tNDRBQ0hxU2gtY2VMaW9LWWFoMlpsajA1TnJ3VktyTXlNNnc?oc=5",
"source":"Google News: cardano",
"published":1796069100,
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
"title":"Bitcoin Slides to $58,000 in Its Worst Month Since 2022 - www.trendingtopics.eu",
"link":"https://news.google.com/rss/articles/CBMigAFBVV95cUxNUlNxWVppeElfR1pEUDhjQTVqel9pZDZOcGdzajk3Tk1ja0J0NUFBOTBDLUgwWWprZ3d2VnFhNGpkVG5rRHE4QnF4ZW5GdERaVkFmZVJlTHJZZ0tpSnhqcGQ1Y3RoYXk1T2JmSmVvdmk5SURKS1RsTExBbU4wUWN3OA?oc=5",
"source":"Google News: bitcoin",
"published":1796069086,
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
"title":"Ripple holds 31.1B XRP in escrow; 1B XRP releas... - Pluang",
"link":"https://news.google.com/rss/articles/CBMisgFBVV95cUxPd1NramFMa1M2WVF1aDVFVU9oMG5BNHRIWGs5cHVTeDBWbWxYTFhIcUFXQlpfbjdVZ0Fsa1NFeFdvZ1VIaE1OcDdvMHJ3OXR4V2Q3RVVBSVVvby1yNHVrTi0zTTdpc2pMcmpCWmlweXBBN1lHQk9Pb1NFZEVweFNVb1RFMHVtbkxoYm52UmxxOE9fQVhvbU9IV21XUlF0MlJVMk95czNBck1aS1NQdExmZ2lB?oc=5",
"source":"Google News: XRP",
"published":1796069086,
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
"title":"Ripple’s RLUSD Approaches $3 Billion: Why Is XRP Still Trading Below $1? - Coinpaper",
"link":"https://news.google.com/rss/articles/CBMinAFBVV95cUxPc29tS05mNnRRRHBUOHY5MGN4SHI1dHk0eTJoczhraVZIUG9IQlRQbUV0U1NnbU54SW96cGd1ckt2UDhqU1REdXF3a0gzRDJKOXFjdURCMThoVk8yd2Fiams4SjZRYXZDcTBhV1JraHZLY2VhTzZBeXpMSFZWQWxqWUI4LVhoZkJ1VEJaV1d2aGtnczNSWjRBdGJJWG0?oc=5",
"source":"Google News: XRP",
"published":1796069009,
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
"title":"Bond traders are betting on more Fed rate hikes beyond December",
"link":"https://www.marketwatch.com/story/bond-traders-are-betting-on-more-fed-rate-hikes-beyond-december-06a06c4e?mod=mw_rss_topstories",
"source":"MarketWatch",
"published":1796068980,
"score":0.0,
"coins":[],
"count":2,
"sources":[
"Google News: Fed rate",
"MarketWatch"
],
"macro":true,
"big":false
},
{
"title":"Bond Buyers Are Pulling the 10-Year Treasury Yield Lower Even as the Fed Gets Ready to Hike - 24/7 Wall St.",
"link":"https://news.google.com/rss/articles/CBMi0AFBVV95cUxQNGphTjU1R2xjMTk5ZWROVFFMLWNNU1JlQXRnQkdMN2dlMnhmRVRTSnZqRnFZdVhjRU9zclpoOU9wU1IzNFlhbml0dG1ORmJ2MF95bV8tUGIzMTQ1cjZVajNRVGVoc3YwZjFTU3lOQ2RHU3pHSnk0TTRvc19fTTU5MVJMY0JfaFlPZ2ZiUWJVYUZaQjhYQmdxckwwbWNOelNFQXNTQTJIZkQzNWpxX1ZPU3JkU05ubVZJVkZWVVNJZWpVdUg5cGFRYm1jczR3S3Z1?oc=5",
"source":"Google News: Fed rate",
"published":1796068980,
"score":-0.221,
"coins":[],
"count":2,
"sources":[
"Google News: Fed rate"
],
"macro":true,
"big":false
},
{
"title":"Pois: Funding, Investors, Team and Key Events - CryptoRank",
"link":"https://news.google.com/rss/articles/CBMiR0FVX3lxTE50OHo5S3V4cHZ4bXRsekNlREdYN2dSb1dJd1pwU3BBTE9wVGVwaVhoSTdKaEJmTzhXdkk2aVFyNFQ2V1JGa2Vj?oc=5",
"source":"Google News: solana",
"published":1796068851,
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
"title":"Avalanche Shows Promising Focus On 3 Pillars For Growth - TronWeekly",
"link":"https://news.google.com/rss/articles/CBMifEFVX3lxTFA2OUdzalBEdzA4bFJBNEFJeUNOSWpxaUFCTlAzd3JIQ0szeFE3c3A4bUllZHFxNHBLSlRsSE9NXzlMN3RwNlkxZmFsSEVGUmo1LUZXYXpteWZtMDhyZkNGQkdpQk9keFppbmJpaEZhNl9lMktLdnRMSHZ6M0E?oc=5",
"source":"Google News: avalanche",
"published":1796068800,
"score":0.0,
"coins":[
"AVAX"
],
"count":1,
"sources":[
"Google News: avalanche"
],
"macro":false,
"big":false
},
{
"title":"How Much XRP Does Ripple Still Control Ahead of Its December Escrow Release? - Coinpaper",
"link":"https://news.google.com/rss/articles/CBMipgFBVV95cUxQMlFqU21ZYnFDcEhkbzhPeTlhZkZCWTR3UmdQWXJ0QWhIR19GZ29TaExodUV4aVY0bmNZUUU4c0VhWnJSS2xhTi1DVmVaQXFGNXNZR0xXYkZ2djNvNzI5UFdjRWtXVDVYQzZVOUV1M3hlemtBVnlNb3JabHRyRFViUFVlQ2N4NW9oOVJUODIyMW5zd0FxRVJ2OHNxWWNKX2taRzNYS2dn?oc=5",
"source":"Google News: XRP",
"published":1796068665,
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
"title":"Solana's Yakovenko Proposes Quantum 'Bunker Mode' to Shield Staked SOL - BigGo Finance",
"link":"https://news.google.com/rss/articles/CBMidkFVX3lxTE9WRF93VXlERmFCRFBTNDNsT2dhelVRQk1hakoxUDNUbmpDTDlRZXI3Z084WmZTc2pFYnExbjJQTms2QjM3MjdIZ1U5aWRkTnhfc2NJUHhxWjg4MFN1b1p3TGNiWWRia2xCMXlqZ3lWa1IyUkVwQnc?oc=5",
"source":"Google News: solana",
"published":1796068500,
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
"title":"Crypto Stocks Track Bitcoin’s Bear Market, Not the S&P 500 - ETF Database",
"link":"https://news.google.com/rss/articles/CBMitAFBVV95cUxPQm1ZdEUtNlFackdOdS1yeUwzRG1yR1VuZWJCSUxiRTFoaU43NUlEUFlVeGU1Tmk4N29yVDdORHlTU2ZFa29NQ3hlRU9YbU14WVEzMjFrTHlMNllEWGQyRDEtQ0xTNE9WeGxnbUhicmUzMHpJT0dqTzVCQTVOY2tCS2R3eXg5QlFKUWhhSk94LWR4ZGVCTFZfdm8ta2k5dWxfVXJIdnVFTFFUZU96UmI3UlV4SzE?oc=5",
"source":"Google News: bitcoin",
"published":1796068489,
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
"title":"Sweden’s Center Party Joins New Government After Deadlock - www.tokenpost.com",
"link":"https://news.google.com/rss/articles/CBMiW0FVX3lxTFBkcVRCMmxxRjFCaGVnRHh4Wmh3LUpUblkzSUNZMUM1Mng0TEVfdFpVMzFhZUdtRy0wcTNSU0tCWUV6OGhfbGs1M3QzV281MTYta0pHT1lEeVdNUEE?oc=5",
"source":"Google News: crypto regulation",
"published":1796068432,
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
"title":"EU CryptoReg roundup: October 2026 - JD Supra",
"link":"https://news.google.com/rss/articles/CBMiggFBVV95cUxNMlpzSGNleW1veVN3ZHpYVlpfWm80Y3hGMXFFR1gxT1BPSWliUXRFU2oyQUNFMXo3NkRvOG5BQUpJOHBkeUl6VUxJZjY3cWtVMjktcWMyRlVoZUJTc3dPbW1JZTN3blVFRTVzTTBsMElfdEVZaEwzR2hhUi15SGtJWWRR?oc=5",
"source":"Google News: crypto regulation",
"published":1796068350,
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
"title":"Sberbank Crypto Wallet Puts Bitcoin, Ethereum, and USDT in Front of 100 Million Russian Customers - genfinity.io",
"link":"https://news.google.com/rss/articles/CBMikgFBVV95cUxQa3BSZGU4MkZtSGExS0tJVGNBQWRtWmdFLV9mb2VXb2llQVZjU3d2Sjk3R3VfWTVkbVBINjVFOFZic0dkRGVWSktoclJaZ21SQTJiVU5RUHh1c3lKbzdKVWNqZy0yZWp3UlNSMWt0eDFxSnBvUmFrVENUZ1JSRlR4ZG1xV3U2SXRYTlQ5dF9SSG5tZw?oc=5",
"source":"Google News: ethereum",
"published":1796068211,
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
"title":"A SpaceX-Tesla merger would finally give Musk the control he seeks",
"link":"https://www.marketwatch.com/story/a-spacex-tesla-merger-would-finally-give-musk-the-control-he-seeks-596cffa6?mod=mw_rss_topstories",
"source":"MarketWatch",
"published":1796068020,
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
"title":"XRP, Litecoin or Bitcoin Cash: Which Could Recover First in 2027? - 24/7 Wall St.",
"link":"https://news.google.com/rss/articles/CBMi7AFBVV95cUxQZlUtemo3UlN3VlJWS2xlODNyQTh1eW1EbjNGTXk1TlV4aXFFLVQyWUdvdHdhTjloVFdiMjBMSGpFQnpyaUlyNllHajdQdWZudzdjbkprWXhUOWxrTGs1alBuLVBSTm4ySU1YN093ZUJZLVdKN0psV2VkNHpsR2xXSlhVU2ktSlc4NnBGX2pabXJZSXNraUw3eUd4VXozNkVucG1vOTlsdmZFaUVLSC1DWHVLR21lajRKeUFyOG1Gdjg3Yi1QVERlN2ZpQ3NYTk1aYjlYanFWU2JLalJZdU9qQVpqSzJSZnAtYWd1Tw?oc=5",
"source":"Google News: XRP",
"published":1796068020,
"score":0.0,
"coins":[
"BTC",
"LTC",
"XRP"
],
"count":2,
"sources":[
"Google News: XRP",
"Google News: litecoin"
],
"macro":false,
"big":false
},
{
"title":"Trader who nailed 2018 Bitcoin crash admits his model is broken - Yahoo Finance",
"link":"https://news.google.com/rss/articles/CBMingFBVV95cUxOTzkySkh4R1U2V0d3aTc4Z2JLOHg4cFJmMjBvTmp1Tm9QNy0yMjRkZjhSOWlONnJHTkVJWExKQ1BoYkpQMzdWNU50ZGhFRm9zQlBPMFltM1Q5Mkc0Z2lZTHJnSDBVVThJUDZzb180SHZNeTFlWkw5Tjg5NjZNMzcxWXJ5YTlRZkNSV1JIb3N1eC1HZjl3WktPa2dyMHRTdw?oc=5",
"source":"Google News: bitcoin",
"published":1796068002,
"score":-0.929,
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
"title":"Ethereum (ETH) Price Prediction: $1,650 Support Holds as Oversold RSI Signals Recovery Toward $1,850 - Brave New Coin",
"link":"https://news.google.com/rss/articles/CBMixgFBVV95cUxQakpaMEVVZU14U2JvRndHTGlnQk1aRmRZZjR1VERHT0dPdWx3SDNZR0JyYkh2bXJkNlZZV2E0VWVRc1laaXEtNi00TlBDZUU4VVJBYkp6MjZqWU11SHl1Zzh3anY3Nm96VXBmZ3BfZXBFaV8xRy1ZUGEyblJ2WkdCTzIxSjNSNHc0Q2tRSjhGUUQ4RlUzTG9XT3REQmZWaW00ZXl6Nk5VcGpBbldTTVRvODdIcGg1STQ4VTljWW5oTWg4WElzbEE?oc=5",
"source":"Google News: ethereum",
"published":1796067967,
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
"title":"Mercado Bitcoin Restores Order-Book Trading After Hack - The Defiant",
"link":"https://news.google.com/rss/articles/CBMikAFBVV95cUxPSzJlMy1iVEJQUlZURXpkQ25fY0NKWGFaVUszYV9DMGJ1V0ozQ2V3TExZYTZKVG9YODRFZEV3OVBmSThNTDhvRmJvS2cwOXpVbFdOTUR2TXg3aXlrOGNkeC01LU1Qd2hwdHowVU1tdEFIUlVId1VkOUJhd2RtcGplTDZVbDhSQXo3ZllLSDdYcFQ?oc=5",
"source":"Google News: bitcoin",
"published":1796067616,
"score":-0.905,
"coins":[
"BTC"
],
"count":3,
"sources":[
"Cointelegraph",
"Google News: bitcoin",
"The Defiant"
],
"macro":false,
"big":true
},
{
"title":"Should You Buy Nvidia Stock Now That Jensen Huang Is Back? - The Motley Fool",
"link":"https://news.google.com/rss/articles/CBMiogFBVV95cUxOWVFwQV9icnFDWDJlTGQ2YU1XT2VzUGtLM1NCVXh5WXRneVhGa3JVSEdLaE50U01oR0VFeUdEckxRNWVoY2JIUUhqNXBuSkhFR2pjM1ZwQUVvVk45OFdCZG1ybEIyZHJ3LUtlOXVXWTZIbzRwdlhaeE12aW8ycUU0WTJEaWZHUW5tbTkxZHpIZzJxNTlWdHVUUy16bHd1LU40alE?oc=5",
"source":"Google News: Nvidia",
"published":1796067433,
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
"title":"Markets price Fed rate hike as Treasury bill yi... - Pluang",
"link":"https://news.google.com/rss/articles/CBMilAFBVV95cUxNQ25uV3Q2SkcwTTV4VU9QVjFGYzdMWmpTa1JtTGxla1g5d011WWM2RWR3R182ZjNnQUllZkRISDI5b1NiY3VlcjVzTlRzZGpCZzNXcTVnSXF2azR2RFRYUWFpZE1ZQnl6bXI5YTRTSmp3Slp2QXVJY1ZMdVJib1Nrel9UVUFPcm40ZU9CZnRMbGFEUUhS?oc=5",
"source":"Google News: Fed rate",
"published":1796067401,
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
"title":"This AI System Automatically Finds Ways to Beat Nation-State Internet Censorship",
"link":"https://decrypt.co/384265/ai-system-circumvolve-beat-nation-state-internet-censorship",
"source":"Decrypt",
"published":1796067362,
"score":-0.245,
"coins":[],
"count":1,
"sources":[
"Decrypt"
],
"macro":false,
"big":false
},
{
"title":"Nvidia vs. Anthropic: There May Only Be Room for 1 Winner - The Motley Fool",
"link":"https://news.google.com/rss/articles/CBMinwFBVV95cUxPSy1rLXE0SVNWX2dtRXJCWUxzNXlBekRCY01mdGYxb3gzZDNoaXA0TlJpbktPcHk2V3dpbW4wcjZYbDVSSjI0Sm5EN3ctcU1ic0ZVcW1CMGlqV2JpNlRTQW42XzNtSllEUkNHSWdrTWFaVjBPUkxNcVBBcERLcW5wZWtBcG45UGpha18yTVhVZWszQ0lrT25nbWRQbHdIWUE?oc=5",
"source":"Google News: Nvidia",
"published":1796067302,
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
"title":"Chainlink Stalls Near $9.14 as $9.72 Ceiling Caps Recovery; Liquidation Clusters Build on Both Sides - BigGo Finance",
"link":"https://news.google.com/rss/articles/CBMidkFVX3lxTE5ZYzRxSVBMQWM1TWJRbzZIOUJ5bFQ5dmZlZmVoNHBiMVl2b1FOak9wTFBPUmdpWmdoay1mdzM0SDBMSzczUnRqRkZCS1g4aVZYejE0OG5FdFAzMTQ3VmpoSGxBeHN6RkxDdDdlVTU5ZlFvOGNoLVE?oc=5",
"source":"Google News: chainlink",
"published":1796067300,
"score":-0.291,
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
"title":"XRP Ledger tokenized fund market jumps 10-fold, led by credit funds - Traders Union",
"link":"https://news.google.com/rss/articles/CBMingFBVV95cUxOdS1udG9kQnEwUGdxN2tMSXNHeDh1SEFyQ0ZjM3B5eDdCRDVzbnVIQ2lfSTlVU1BUSlNRZkgxbjkxMVF3UWFKU0duMWVvV3dmUTd2ZTZPRm5tUncxMjdtWlByQkpIMzdzMDUzeVRiM1hyTjhPUFowQTAyVVRJSzlabE9PLUNnTHpPRmZnT2VRelVYSEpuN3dVeGtsQUdjdw?oc=5",
"source":"Google News: XRP",
"published":1796067216,
"score":0.635,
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
"title":"Trump Says a Pardon for Jensen Huang Is ‘Always an Option.’ What It Means for Nvidia Stock. - Barchart.com",
"link":"https://news.google.com/rss/articles/CBMiywFBVV95cUxNdTR2N3dkSlpZOU05MEg0RndVVFIyR3dGeUIzTlVaTEdqZDBCRXk5QnN2dFAzR2pZSy10amJ5YlZMeXFITTdqNnhzbXpxc1Zac09PX28xaDdTbUFoaWJ4LTltRFA0RlZndkFXcTZ0U1VKOEoxT3FaMFlaazM2Sjg3blo0a0Y5d0lpWHBJVnA5VFp5RmgySVgwblBrZWxDdnB1bjU3T2R3LVhtcGlzUHVscUZiWkZ4dkY2N2xlMGF3TGZuU00yMUxQQkFoTQ?oc=5",
"source":"Google News: Nvidia",
"published":1796067109,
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
"title":"Bitcoin whales defy market crash with 121,000 BTC accumulation but face a critical test - CryptoSlate",
"link":"https://news.google.com/rss/articles/CBMisAFBVV95cUxQdlBBZXhnWkFldW9VRENsbW9DQ3JhUENXSnFXa3ppLUtoNkJjVXJpWkVnNk9qNkhHb1ZKNVpKV3FpLVV6VnZ0OGRxZmtTc1lJeU9PY3NwMDh1Zzhkb19OVlBxWmItbmJiLTRYV0pNSjl1bFFLdlVaRjM4RGc5WXhMVlk0Z045VjNyd0NUMzZscTQ2bUR6cGdTMmZScHdqLXNrOG1qYnh5bXJpUG85ZkZLNg?oc=5",
"source":"Google News: bitcoin",
"published":1796067004,
"score":-0.693,
"coins":[
"BTC"
],
"count":2,
"sources":[
"CryptoSlate",
"Google News: bitcoin"
],
"macro":true,
"big":true
},
{
"title":"Crypto mining and AI-related stocks surge as bitcoin trades below $60,000 - The Block",
"link":"https://news.google.com/rss/articles/CBMipwFBVV95cUxPbThKUzlocDJyR3hZR25MS3ZmdWlYOFZzY2lBQ242MjVjM3k3c3VkdDFyUkFwUy0wd1BrYnE5bWFJWnFoX0JZcGNVTHBHMVJiUm5NcTJuZjNVREs5X2MtNXU1bC1ULXE0V21VdnBKWm9ncDdnQ3c2M3R3b01HbThVc1VRSHpNZ3M1Q0tHZTJQeWZ3bW5rTnVNbUcxcS1CTno1Y2pwWDc0Yw?oc=5",
"source":"Google News: bitcoin",
"published":1796067000,
"score":0.808,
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
"title":"Nvidia Weighs Sweeping Board Shake-Up Following Jensen Huang’s Reinstatement: Report - Yahoo Finance",
"link":"https://news.google.com/rss/articles/CBMioAFBVV95cUxNdVpNQl9TdGdQZGlmZG1JUlVEemY4T2ZNbWI3U1F5cVRDOVJFVWs3cXl3T2ZFeWttTjVBUXNDVzY2SVZSVnFTcHpCOTVLeXo1VTZSdmQxSXR3UGJuWEZBVVNhWU9ZMktNOEVKQ1VLYmJaLXhHU3daRGoyMHdMMlpSNHN3QnZWNWlpdW02YlJEbUs4b0F3S2FCUmJnOVJOTDBz?oc=5",
"source":"Google News: Nvidia",
"published":1796066948,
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
"title":"Elon Musk Could Jump Into Bitcoin’s Top 5 With a $1.8 Billion Tesla-SpaceX Merger - Benzinga",
"link":"https://news.google.com/rss/articles/CBMioAFBVV95cUxNSFRROHU5ZDRrbHA2TEVUR3hqVWFLNVNqRUF1QmdkQXZtUGlUN0JlQUhqNzlVWG9kN3hrQ19LcUlQNmtTLWVObEFub1lOcWxUVzhWQmFBOGFyOWtKYWJQXzU1TERhNWVFRk0tZ3I2VkZFekttMHFzNlY4OHFKSjVhODFWbDVUMHVHNk1Db2FFb3hTTUUxMnRUT0tNNkpnSzhW?oc=5",
"source":"Google News: bitcoin",
"published":1796066935,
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
"title":"XRP Ledger’s tokenized fund market posts 10x annual growth, led by credit funds",
"link":"https://cointelegraph.com/news/xrp-ledgers-tokenized-fund-market-posts-10x-annual-growth-credit-funds?utm_source=rss_feed&utm_medium=rss&utm_campaign=rss_partner_inbound",
"source":"Cointelegraph",
"published":1796066805,
"score":0.0,
"coins":[
"XRP"
],
"count":2,
"sources":[
"Cointelegraph",
"Google News: XRP"
],
"macro":false,
"big":false
},
{
"title":"Nvidia hosts GTC DC event, as CEO Jensen Huang testifies across town - Yahoo Finance",
"link":"https://news.google.com/rss/articles/CBMixgFBVV95cUxOWmtmMHZtZnhTQkZua2JoUC0wVDRLUlVIbUJ1M2xhSVhZbk5lS0ZHU3hOMDVLM0hBZ2MyT0JMdF9KenhVZE1CQm5wV0YyNF9WT1BOZHFoSC1lSDhfcUxDVTdoRnU5RUZ2RXdyNGFzTmZXLTg2RF9GcUhOZkhMQUJpNndjakFyQ25COVRicHo2YjNmYlVZNkdUMDVjdVFEVG9LWkFmeFFkRHA5dm12cG1Vc1NUdEFzS3JpWENkZHlMLTBMVUdabUE?oc=5",
"source":"Google News: Nvidia",
"published":1796066635,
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
"title":"Brian Armstrong Says Money Could Rotate Back Into Bitcoin After the IPO Wave - 24/7 Wall St.",
"link":"https://news.google.com/rss/articles/CBMi0AFBVV95cUxNeXNqa0JuMXJrVVBMQkFISkNIUmNja1hUTzJlWDY5MU5OOWxGZUNTLVQzamdGX2FJYWEzTWZzT0lDX1ZBVmRndVh1MmJjalplLVI3a093QTJSWkhmOUNpbmdPcl85YjY3Wkh1bUx6SS1yNHBSRVJXQl9TT2hGNzZVa2wxdjI4UENidXh2cF9HcFRVQzI4Y01Kby1xakNRbDREbkQtNHUtSlhRNlotZEN0WUNPOGFNaDA3RlYxLTV0ZjV6THR0MjRJV0UxS3BjNjJM?oc=5",
"source":"Google News: bitcoin",
"published":1796066580,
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
"title":"Bitcoin price falls below $59,000 as Strategy exits the MSCI indices - CryptoTicker.io",
"link":"https://news.google.com/rss/articles/CBMihAFBVV95cUxOLVAyVDhRSTdIOF9fLXlXcm9sMmphdHNXU3JmYWVtZTVXanN0dkJ6ZjBsX3Btc0dzRFN2eGFfY3ZRbnhVMkFLcVpUTnhNaFp6ZEdybXlrY0JqVkY0VjMxYnlDZXV1Z2ZMaHBidjRzQ3pCcWpJVHpJbURRbF9wdmJHRDNGSlY?oc=5",
"source":"Google News: bitcoin",
"published":1796066555,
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
"title":"Cardinal Turns Real-world Assets Into Yield Markets As Season 2 Kicks Off",
"link":"https://www.investing.com/news/cryptocurrency-news/cardinal-turns-realworld-assets-into-yield-markets-as-season-2-kicks-off-5056613",
"source":"Investing.com krypto",
"published":1796066418,
"score":0.0,
"coins":[],
"count":1,
"sources":[
"Investing.com krypto"
],
"macro":false,
"big":false
},
{
"title":"New proposal ‘would fundamentally change Medicare as we now know it’",
"link":"https://www.marketwatch.com/story/new-proposal-would-fundamentally-change-medicare-as-we-now-know-it-26de6152?mod=mw_rss_topstories",
"source":"MarketWatch",
"published":1796066340,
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
"title":"Sequent Publishes Proof for Vyper’s Compiler Model",
"link":"https://thedefiant.io/news/security/sequent-publishes-proof-for-vyper-s-compiler-model",
"source":"The Defiant",
"published":1796066177,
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
"title":"Bitcoin: Santa Claus Rally, or Coal for Christmas?",
"link":"https://bitcoinmagazine.com/videos/bitcoin-santa-claus-rally-or-coal-for-christmas",
"source":"Bitcoin Magazine",
"published":1796066126,
"score":0.861,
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
"title":"Micheal Saylor intends to purchase all Bitcoin and drive price to $10 million, Saylor claims - Traders Union",
"link":"https://news.google.com/rss/articles/CBMiigFBVV95cUxOWDRRRmgyV09tekZzZXN4V2Z5MFlvbmN1OHlPMnpjS2t1bmplRHNTanp1Q1JtUE1hQnhRM21sdFVvLTR0QmdzUnJLYWpJaDJwaGNwX1NPbFM1OXRWRmhqTlVvb2xDUFR4LUdZVi1oeWV3UVpUUkk5UlZVOTBoSXctZnNJbnhiQmE1V3c?oc=5",
"source":"Google News: bitcoin",
"published":1796065857,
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
"title":"Tom Lee Sees Nvidia Stock at Cisco’s 1997 Moment: Could Another 10X Rally Be Ahead? - Benzinga",
"link":"https://news.google.com/rss/articles/CBMimwFBVV95cUxPNzJHamkxSWZtYTRTWU96eVYwNlBqOWdMZTlkdXMxbmc4LVpHaXJnUGZ6bmplbXI0NFdtNVU5NXNuT0JaRWJCQjd5Z2t2ejlrOFQwMGNLQ0R5ZTliZzdaUTdJaXhLRENhcTF6N3B2b3Y3ZGdNbl9Fa1VjZnJYUkpGLUZwWkplWm9fNnFLN2kycGlpNG5KcGgxeWZWTQ?oc=5",
"source":"Google News: Nvidia",
"published":1796065628,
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
"title":"BlackRock Moves $400M in Bitcoin, Ether to Coinbase as ETF Withdrawals Hit Record - BigGo Finance",
"link":"https://news.google.com/rss/articles/CBMidkFVX3lxTE5ncWxmTWU0Rkk4TDFjT3hxa3l3am0zWlhKZVo2b254VUM2cXI1MG1lVnFQalVfUXdHel9CS25jQzBzZlNaaDQ1RHZUaEotUWNhXzlmbEo2TjlYWlpKZHZyNGNLcktPUGphOTJ6ell4Vm04ejMxZkE?oc=5",
"source":"Google News: bitcoin",
"published":1796065500,
"score":0.422,
"coins":[
"BTC",
"ETH"
],
"count":1,
"sources":[
"Google News: bitcoin"
],
"macro":false,
"big":true
},
{
"title":"Chainlink’s LINK Trades Near $9 as Liquidation Levels Shape Recovery - www.tokenpost.com",
"link":"https://news.google.com/rss/articles/CBMiWkFVX3lxTE9KcDZ4azY3NHVwVWl4Qk9LbFJTX2N5RlJySENYaXpRNGlMUWV4dmJmUEM1SGhBX0RienpuSUVJM3pySEJ4UWdUVm5WYTdoMWpPSVFjTWZMQXg1dw?oc=5",
"source":"Google News: chainlink",
"published":1796065481,
"score":-0.291,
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
"count":2,
"sources":[
"Google News: bitcoin",
"Google News: ethereum"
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
"count":2,
"sources":[
"Google News: Nvidia"
],
"macro":false,
"big":false
},
{
"title":"Australian Dollar finds little support as Fed rate hike expectations strengthen - www.tmgm.com",
"link":"https://news.google.com/rss/articles/CBMi1AFBVV95cUxQaXlJcDZ3Y3pXSkZ3R25sNGVoazV6bnJueVFSdmhqZ2s2QWhHRElEMEhhQXdCQ1BSSUhMblpQVXlpVU1WNFkzV3ZMdm1UVWZ5bHg3d1psaUVpVHM5cXNOcjdCSFJTR1NUQTROUGNrNVNObnB2WmhBUU5qYS1KRG5WVGdsWXplbHM3MERqNFBkZUtMdkxjS1ZsN1FLaTFvdVk2MDhXb0hPTnl6TG5SRDlvZnBZRlRDQkZzVUFTUC01M2d0REtoMWV0ZjVhM19iQ1F1YVQ4NA?oc=5",
"source":"Google News: Fed rate",
"published":1796065190,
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
"title":"DeFi Development Corp. adds 4,308 SOL, raising reserves to 2.63M SOL, second-largest public Solana treasury. - Pluang",
"link":"https://news.google.com/rss/articles/CBMipwFBVV95cUxOa1RfTXliZWI2U2pSb0pvTTZLNGJVQlpPS25KODZGVXJ6bl9ERmhoT3NyeFhGaWhldVpqanVpdW9pbkwySFkwVkFQVE4tUHAyalc4R1U2ejZSVElqazlCNFh6V3Y1ekVEZndXcFBkeDR5ME4taVREVHRzVDVSZmdjdlNUSVI2d3RGVFRXcGhWLXBKV3daeUhXbHV3TzgzRi1kbUYxQ3JUYw?oc=5",
"source":"Google News: solana",
"published":1796065117,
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
"title":"Foxconn Faces $15M Bitcoin Ransom Claim From New Extortion Group WhiteArmor - BigGo Finance",
"link":"https://news.google.com/rss/articles/CBMidkFVX3lxTE1iaHJrYlBlQlVGd2I4anRnS1l0SWRGc2U5UGN6QXJfMWtzT1NsZzhWR2Z2MUp0Z0hWUXVtbmxoZW5Cek43aExjbjFjcTU5WlJoRVliVnVIZTJic0tuQ1k0VXlhemduOEdQcEJ1OWFzUlRJeVo0VWc?oc=5",
"source":"Google News: bitcoin",
"published":1796064900,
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
"title":"Prediction: Nvidia Will Beat the S&P 500 Again in 2027. Here’s the Math - The Motley Fool",
"link":"https://news.google.com/rss/articles/CBMirwFBVV95cUxPaG5EVEdOS0xXUDJQbDc2enZxTUVBNkk1Vkx1aWdHeXJFcUw4N1UydkIwM2xYeTIzd09MWUZ5Yjg5cWw5MFpYdV9tZThHdmo5bWExQnRzOFhFdUoyOExDbUd5MlpGaTJZeUVycmVqVG84S2VzeW95c1pHN0JoTjNWQnU1UGxxNEV0UldPN19GVTBKOEhQYnNIRUNUcFA2ajYyUGljeEFHZVVUaklOT1Q0?oc=5",
"source":"Google News: Nvidia",
"published":1796064782,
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
"title":"6 Reasons Why Nvidia Stock Could Stage a Major Comeback in 2027 - BeInCrypto",
"link":"https://news.google.com/rss/articles/CBMiakFVX3lxTE1wTWUwanhfX1FtY0ZfTjdPcElFb2xJV2tjVjl1dlJEbEVmRmw5bkZ6Wm5fSFdXb2lnTzlXYW5yQVpoeGVBWDBxWXhnN1hxWDcyN0dUSWkwbU02b01mYks4RXIzY2dpRFMwS1E?oc=5",
"source":"Google News: Nvidia",
"published":1796064720,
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
"title":"Bitcoin Drops 2% to $58K as Anthropic Leads Tech Stock Rebound - Bitbo",
"link":"https://news.google.com/rss/articles/CBMiXkFVX3lxTE55R2JhTlpZMlI5OU11T09VS3EyNWYweGJYTVhpTTI1Rmo2SXBKRFM0OXp2T0QtQnB4UG4xRkl1TzFiRHBCUWdsejNWbUg1VVZJbkFvVEJZWGdGRy1PM1E?oc=5",
"source":"Google News: bitcoin",
"published":1796064600,
"score":0.149,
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
"title":"Not Anthropic. Not Nvidia. The $1,100 Industrial Stock That Builds the Data Centers Both of Them Can’t Live Without. - The Motley Fool",
"link":"https://news.google.com/rss/articles/CBMi7wFBVV95cUxOSU9iNUszQlNCekxBckNpcFVGUHFuT3R0ZmlQWVFHYW9HNzhMbGQtY3ZWekFIamFvZ0Jva3ZaSlJCNXhXVjdPT3NJUEVNUnZxY2RlNzkwNU5tcFNhejhVb25NaUVYZmRkR0VMMjBqZ3hLcmF2WENlb1VEQTRDOTZqZ2lBQXlMVFN5b1AwS3hxNXJOYTFYc2JCdTRVMmJkNVRKUm05RzRySzIxZnp2VmlqWEN5dkZsRFJMaVE1Q1NIc0k1S2lLSm1YeHNhTnF2Wi1Hd19UMEJxSHNGX3pSU3djejJWMDJLX0tTYVZyZmVDQQ?oc=5",
"source":"Google News: Nvidia",
"published":1796064301,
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
"count":2,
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
"title":"Matt Dines: Bitcoin and the “Dollar Squeeze” – Bitcoin’s 2027 Outlook",
"link":"https://bitcoinmagazine.com/videos/matt-dines-bitcoin-and-the-dollar-squeeze-bitcoins-2027-outlook",
"source":"Bitcoin Magazine",
"published":1796063593,
"score":0.0,
"coins":[
"BTC"
],
"count":3,
"sources":[
"Bitcoin Magazine",
"Google News: bitcoin"
],
"macro":true,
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
"title":"Fed Rate Hike Expected December 9 As Inflation Stays High - Yahoo Finance Singapore",
"link":"https://news.google.com/rss/articles/CBMihwFBVV95cUxONHBaU1ZGMktNREp0THZGQmZ3ZWV2YjI2U2dFdUZlMDFTX21idUxqUzNwVUFGWGl4MHo4UndPRVltWTljYXhET2xiU2FFTy1uOTl6SjlPdTdpVlk0UkMzeVZnUXZ0a2hfLXJ1WGtZb3Z1Sl9RXzQ5U0NfakVvM1hjNlpidVVJd0U?oc=5",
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
"title":"XRP Clings to $0.93 as ETF Inflows Return and XRPL Lending Launch Puts $1.13 Upside in Focus - TradingNEWS",
"link":"https://news.google.com/rss/articles/CBMixgFBVV95cUxPajBzeHhJZkhWNm9RYWN5ek9GczJJTko0dE1KRDFJSm14R2pRTU9kbTE5LUNMT1lKMUItUGZYeGhUNlNhQjdhT1lvc0tYWi1MNHZiMkY5M1h1WjVwMnRtdW9Zb2o2cG10UXgwTG1DMHlwcTNjcHZ0ZTMwYVZGZGNEbjh5RGVEUmZRdUtkNHFzVExjd1FwelRCM3ZsSnctbUIxMTlJODBZd1VLSDZMQTQzdUpHS2tFc0NMQ0JyZW1BUGVHWXFpdEE?oc=5",
"source":"Google News: XRP",
"published":1796063491,
"score":0.855,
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
"title":"Jensen Huang Is Back at Nvidia. The Stock Is Surging, but the Problems Remain. - Barron's",
"link":"https://news.google.com/rss/articles/CBMic0FVX3lxTE9fN3hxWUc4RGwweVk4bk9Kak9VT21rd0czY1V3bzQ4anFGUERTYlJNRzk5eUozQ2dPU0oxMzk4Xzk0akJrQU8ya2w5clZWYnlFNHJ1amhkenU1QUt5T3BseGlueHZBNHVFTjNkajJzQnpwTkk?oc=5",
"source":"Google News: Nvidia",
"published":1796063347,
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
"title":"DeFi Development Adds 4,308 SOL for a 12th Straight Week - Altcoin Buzz",
"link":"https://news.google.com/rss/articles/CBMiiwFBVV95cUxQekVDakxrYURFX0IxanNxUVJGeFFFbUVzNGF2SDhkY3Z2VWtQVXkzTE9OVVNRRlFPUTdhOEJva1Jfa2NuS1BqVG9YQXlpbXlIX1RyTER3ZVY2MmNxRHZzVXJ6QS1ma3BTOGZ3VFRTS1JFTmhiUUhxRlhwSnAxMURXZUZ6anpYSEZ1ZHpR?oc=5",
"source":"Google News: solana",
"published":1796063294,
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
"title":"Solana DeFi's stablecoin and tokenized asset ma... - Pluang",
"link":"https://news.google.com/rss/articles/CBMimwFBVV95cUxQaDUyalBTWUtmU3c4R3BXam5jM2toVXJNZHVxS3pQcE0yMzFIc05YRkNhVkJjQVhEamdELVlsdmEwWnhuNVlMLXRBX3M5NzdMdDhxRURPMEFoaG43V0lfNmJUSExQM19sRjBwUmh4VlFDU3EwUUY1SFd2aWJiM1JwYUo2NENBdzhrRG1Nd0dsSDNIclIySkF6RUNOTQ?oc=5",
"source":"Google News: solana",
"published":1796063230,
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
"title":"XRP’s Striking $100 Scenario: Analyst Reveals Three Price Targets - Kriptofoni",
"link":"https://news.google.com/rss/articles/CBMiakFVX3lxTE5uRm44RGFQU2RzOE04YkxleTZNVTRmRllmQ0tOelA5b1gxbzdPbmhlUVdfWHAxOG80VEJ2bTJyMkR1aHo0MXJKX19Md0V6andoalJQTzVXSjItd1cwWVJmZHJ3U2VVMEhfX0E?oc=5",
"source":"Google News: XRP",
"published":1796062860,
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
"title":"Solana survived FTX to win over Wall Street. Now Toly wants every market’s stocks onchain - Yahoo! Finance Canada",
"link":"https://news.google.com/rss/articles/CBMihAFBVV95cUxQYkFmRVBCdEQ5eG1GMWFuNnl2VWdTS2hWVVJ6Ulh3ODJTR1ltVWRLeGlLVnA1R01HbmVYWkVfdk5MVzE5WGV3c0M2cmhETm9rOU5pRVJ6WUZkRnc3MEg1cmdfRTRlVVMzbHp0NnFfdE16TkI5SEF2QVJOb1dPT3BKSkxsNzM?oc=5",
"source":"Google News: solana",
"published":1796062705,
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
"title":"How Is Crypto TVL Really Built? Crypto News - Zippy Robot Project - Howl.Link",
"link":"https://news.google.com/rss/articles/CBMiO0FVX3lxTE9SQzByNzJfdDJHMHNncDNVYldTTDRocmZhbEhvalVrU3EySl82elFTZXBJVjVNZTdPOUU4?oc=5",
"source":"Google News: cardano",
"published":1796062313,
"score":0.0,
"coins":[],
"count":1,
"sources":[
"Google News: cardano"
],
"macro":false,
"big":false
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
"title":"TD Cowen Analyst Sees Democratic Probe After WLFI Token Crash - www.tokenpost.com",
"link":"https://news.google.com/rss/articles/CBMiW0FVX3lxTE9GQzIwQi1IWUR4QnlEMkxhNFNacVZ3VWY5eGVnV05KQXp2X0RIc1U3aFVfU3pBVlRPbWhvZGFNTmNDSmQ2YmsyQlJmZHNUQjdMbEg2ZXZhQUROWVU?oc=5",
"source":"Google News: crypto regulation",
"published":1796062167,
"score":-0.984,
"coins":[],
"count":1,
"sources":[
"Google News: crypto regulation"
],
"macro":false,
"big":true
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
"ETH",
"XRP"
],
"count":4,
"sources":[
"Google News: XRP",
"Google News: ethereum"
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
"title":"Cardano's fork now has a Q1 2027 target. ADA is LOADING! | Cardano Feed - Howl.Link",
"link":"https://news.google.com/rss/articles/CBMiO0FVX3lxTE0xOEw2ZjFYWG1hTlJ6ZW5yOEpoSGlZT25JWkFjbm41NmwwVjVRcy1KcmdVMmJGU0tIdktR?oc=5",
"source":"Google News: cardano",
"published":1796061632,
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
"title":"2 AI Stocks Down More Than 25% to Buy Instead of Rushing Into Nvidia - The Motley Fool",
"link":"https://news.google.com/rss/articles/CBMirwFBVV95cUxQVnphT2RUN0RqQUNVZnAyeTRHWTRGVTR0VTJqaUJJUHRqNlAwR2RrWnBDQ2lLUElSb0ZrVGh0YWVXSFZLNmY4eEp1eHZvTnZEcFJZbXdFQzdBaGxvVlEzT19ZSUxUbVF3M2hVS2V3cWo5UU5MSEZJTHRlZFlCeGxiNkxwVjRXemxjNWtfWjdhNm5MUHRseGRCTDZWSXZZNk5wSzhiandocFduLUswTlJR?oc=5",
"source":"Google News: Nvidia",
"published":1796061606,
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
"count":2,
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
"title":"ADA peaked before each of its last 7 hard forks - Howl.Link",
"link":"https://news.google.com/rss/articles/CBMiO0FVX3lxTE1RV0prUkhsTXFvWlM1azVheTdvWjFoRjNUQ1psS1Z4aEs0RWxLNHlEMmFhMkdLdDZoc1Nz?oc=5",
"source":"Google News: cardano",
"published":1796060706,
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
"count":3,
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
"new":1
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
"items":37,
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
"ok":false,
"error":"429 Client Error: Too Many Requests for url: https://news.google.com/rss/search?q=bitcoin+when:1d&hl=en-US&gl=US&ceid=US"
},
{
"name":"Google News: ethereum",
"kind":"krypto",
"ok":true,
"items":60,
"new":0
},
{
"name":"Google News: solana",
"kind":"krypto",
"ok":false,
"error":"429 Client Error: Too Many Requests for url: https://news.google.com/rss/search?q=solana+crypto+when:1d&hl=en-US&gl=US&c"
},
{
"name":"Google News: XRP",
"kind":"krypto",
"ok":false,
"error":"429 Client Error: Too Many Requests for url: https://news.google.com/rss/search?q=XRP+ripple+when:1d&hl=en-US&gl=US&ceid"
},
{
"name":"Google News: BNB",
"kind":"krypto",
"ok":false,
"error":"429 Client Error: Too Many Requests for url: https://news.google.com/rss/search?q=BNB+binance+coin+when:1d&hl=en-US&gl=U"
},
{
"name":"Google News: dogecoin",
"kind":"krypto",
"ok":true,
"items":51,
"new":0
},
{
"name":"Google News: cardano",
"kind":"krypto",
"ok":false,
"error":"429 Client Error: Too Many Requests for url: https://news.google.com/rss/search?q=cardano+ADA+when:1d&hl=en-US&gl=US&cei"
},
{
"name":"Google News: avalanche",
"kind":"krypto",
"ok":false,
"error":"429 Client Error: Too Many Requests for url: https://news.google.com/rss/search?q=avalanche+AVAX+crypto+when:1d&hl=en-US"
},
{
"name":"Google News: chainlink",
"kind":"krypto",
"ok":true,
"items":30,
"new":0
},
{
"name":"Google News: litecoin",
"kind":"krypto",
"ok":false,
"error":"429 Client Error: Too Many Requests for url: https://news.google.com/rss/search?q=litecoin+when:1d&hl=en-US&gl=US&ceid=U"
},
{
"name":"Google News: crypto regulation",
"kind":"regulace",
"ok":true,
"items":48,
"new":0
},
{
"name":"Google News: Nvidia",
"kind":"trhy",
"ok":true,
"items":60,
"new":0
},
{
"name":"Google News: Fed rate",
"kind":"makro",
"ok":true,
"items":60,
"new":2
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
"min":5128.6,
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
"min":12658.6,
"druh":"fed",
"detail":[],
"reakce":"Trh reaguje hlavně na odchylku od očekávání a na tón: jestřábí (déle vysoké sazby) = negativní, holubičí = pozitivní. Volatilita trvá i během tiskové konference.",
"zdroj":"ručně"
},
{
"nazev":"Inflace USA (CPI)",
"ts":1796909400,
"min":13768.6,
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
"exit":58072.99749990333,
"exit_ts":1796067561,
"exit_reason":"cíl 2",
"pnl":35.0,
"r":1.75,
"unrealized":0.0,
"tp1_hit":true,
"reason":"„Bitcoin ETFs near $6B in outflows before November’s final session“; sentiment BTC −0,06 (62 zpráv za 24 h); trend: cena 59 247 $ pod 50h průměrem 59 548 $; RSI 14: 42",
"quality":68,
"kind":"papir",
"suggestion_id":null
},
{
"id":6,
"coin":"BTC",
"direction":"short",
"entry":58188,
"sl":58840.43027594859,
"sl_initial":58840.43027594859,
"tp1":57209.35458607712,
"tp2":56883.13944810282,
"qty":0.013663712915620567,
"risk_usd":10.03,
"notional":795.06,
"entry_ts":1796071262,
"exit":58840.43027594859,
"exit_ts":1796073180,
"exit_reason":"stop-loss",
"pnl":-10.03,
"r":-1.0,
"unrealized":0.0,
"tp1_hit":false,
"reason":"„Trader who nailed 2018 Bitcoin crash admits his model is broken - Yahoo Finance“; sentiment BTC +0,00 (126 zpráv za 24 h); trend: cena 58 188 $ pod 50h průměrem 59 398 $; RSI 14: 35",
"quality":71,
"kind":"papir",
"signal_type":"zpravy",
"suggestion_id":null
},
{
"id":8,
"coin":"BTC",
"direction":"short",
"entry":58983,
"sl":59603.2340114772,
"sl_initial":59603.2340114772,
"tp1":58052.648982784194,
"tp2":57742.5319770456,
"qty":0.014236089689219855,
"risk_usd":10.01,
"notional":839.69,
"entry_ts":1796076666,
"exit":59603.2340114772,
"exit_ts":1796079900,
"exit_reason":"stop-loss",
"pnl":-10.01,
"r":-1.0,
"unrealized":0.0,
"tp1_hit":false,
"reason":"„Anthropic’s AI ‘Bombshell’ Has Already Hit Bitcoin As Traders Brace For $2 Trillion Crypto“; sentiment BTC −0,04 (131 zpráv za 24 h); trend: cena 58 983 $ pod 50h průměrem 59 347 $; RSI 14: 51",
"quality":65,
"kind":"papir",
"signal_type":"zpravy",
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
},
{
"id":5,
"coin":"BTC",
"direction":"short",
"entry":58748,
"sl":59413.26178685022,
"sl_initial":59413.26178685022,
"tp1":57750.107319724666,
"tp2":57417.47642629956,
"qty":0.013168895142758964,
"risk_usd":9.85,
"notional":773.65,
"entry_ts":1796073071,
"exit":59413.26178685022,
"exit_ts":1796077080,
"exit_reason":"stop-loss",
"pnl":-9.85,
"r":-1.0,
"unrealized":0.0,
"tp1_hit":false,
"reason":"„Trader who nailed 2018 Bitcoin crash admits his model is broken - Yahoo Finance“; sentiment BTC +0,01 (127 zpráv za 24 h); trend: cena 58 748 $ pod 50h průměrem 59 383 $; RSI 14: 46",
"quality":74,
"kind":"moje",
"signal_type":"zpravy",
"suggestion_id":"16"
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
"exit":1657.999270899954,
"exit_ts":1796076960,
"exit_reason":"stop-loss",
"pnl":-20.0,
"r":-1.0,
"unrealized":0.0,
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
"exit":1657.999270899954,
"exit_ts":1796076960,
"exit_reason":"stop-loss",
"pnl":-20.0,
"r":-1.0,
"unrealized":0.0,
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
"id":9,
"coin":"XRP",
"direction":"long",
"entry":0.942499,
"sl":0.9322875121085064,
"sl_initial":0.9322875121085064,
"tp1":0.9578162318372405,
"tp2":0.9629219757829873,
"qty":860.0823452211938,
"risk_usd":9.91,
"notional":810.63,
"entry_ts":1796077259,
"unrealized":-2.08,
"tp1_hit":false,
"reason":"„XRP News Today: $2.87B RLUSD Supply Surges as XRP Price Rebounds - CoinGabbar“; sentiment XRP +0,20 (45 zpráv za 24 h); trend: cena 0,9425 $ nad 50h průměrem 0,9348 $; RSI 14: 62",
"quality":77,
"kind":"papir",
"signal_type":"zpravy",
"suggestion_id":null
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
"exit":0.940122706557552,
"exit_ts":1796076660,
"exit_reason":"stop-loss",
"pnl":-10.0,
"r":-1.0,
"unrealized":0.0,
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
"AVAX":[
{
"id":7,
"coin":"AVAX",
"direction":"long",
"entry":6.46,
"sl":6.46,
"sl_initial":6.385576202250986,
"tp1":6.571635696623521,
"tp2":6.608847595498028,
"qty":240.03754375036786,
"risk_usd":20.02,
"notional":1550.64,
"entry_ts":1796076086,
"exit":6.608847595498028,
"exit_ts":1796080560,
"exit_reason":"cíl 2",
"pnl":29.07,
"r":1.45,
"unrealized":0.0,
"tp1_hit":true,
"reason":"„Avalanche targets institutional finance with to... - Pluang“; sentiment AVAX +0,36 (1 zpráv za 24 h); trend: cena 6,460 $ nad 50h průměrem 6,407 $; RSI 14: 57",
"quality":63,
"kind":"papir",
"signal_type":"zpravy",
"suggestion_id":null
}
],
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
"exit":43.34,
"exit_ts":1796071980,
"exit_reason":"break-even",
"pnl":5.53,
"r":0.56,
"unrealized":0.0,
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
],
[
1796066468,
58119.0
],
[
1796067084,
58122.0
],
[
1796067561,
58039.0
],
[
1796068260,
58053.0
],
[
1796068883,
58034.0
],
[
1796069462,
57997.0
],
[
1796070056,
57952.0
],
[
1796070685,
57853.0
],
[
1796071262,
58188.0
],
[
1796071860,
58262.0
],
[
1796072486,
58301.0
],
[
1796073071,
58748.0
],
[
1796073527,
58683.0
],
[
1796074272,
58637.0
],
[
1796074870,
58809.0
],
[
1796075460,
58848.0
],
[
1796076086,
58942.0
],
[
1796076666,
58983.0
],
[
1796077259,
59164.0
],
[
1796077667,
58898.0
],
[
1796078458,
58870.0
],
[
1796079058,
58936.0
],
[
1796079685,
59269.0
],
[
1796080259,
59460.0
],
[
1796080859,
59689.0
],
[
1796081468,
59546.0
],
[
1796082060,
59674.0
],
[
1796082653,
59678.0
],
[
1796083285,
59553.0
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
],
[
1796066468,
1625.1
],
[
1796067084,
1626.04
],
[
1796067561,
1623.59
],
[
1796068260,
1622.37
],
[
1796068883,
1621.69
],
[
1796069462,
1620.8
],
[
1796070056,
1620.21
],
[
1796070685,
1619.68
],
[
1796071262,
1625.78
],
[
1796071860,
1630.29
],
[
1796072486,
1629.87
],
[
1796073071,
1640.04
],
[
1796073527,
1638.02
],
[
1796074272,
1636.12
],
[
1796074870,
1639.59
],
[
1796075460,
1642.37
],
[
1796076086,
1645.18
],
[
1796076666,
1646.3
],
[
1796077259,
1660.03
],
[
1796077667,
1652.96
],
[
1796078458,
1651.04
],
[
1796079058,
1652.44
],
[
1796079685,
1659.31
],
[
1796080259,
1664.58
],
[
1796080859,
1670.55
],
[
1796081468,
1663.91
],
[
1796082060,
1665.79
],
[
1796082653,
1665.68
],
[
1796083285,
1663.71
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
],
[
1796066468,
70.31
],
[
1796067084,
70.49
],
[
1796067561,
70.28
],
[
1796068260,
70.25
],
[
1796068883,
70.26
],
[
1796069462,
70.26
],
[
1796070056,
70.33
],
[
1796070685,
70.24
],
[
1796071262,
70.57
],
[
1796071860,
70.8
],
[
1796072486,
70.72
],
[
1796073071,
71.1
],
[
1796073527,
71.0
],
[
1796074272,
70.94
],
[
1796074870,
71.05
],
[
1796075460,
71.16
],
[
1796076086,
71.37
],
[
1796076666,
71.46
],
[
1796077259,
72.05
],
[
1796077667,
71.75
],
[
1796078458,
71.66
],
[
1796079058,
71.63
],
[
1796079685,
71.92
],
[
1796080259,
72.03
],
[
1796080859,
72.43
],
[
1796081468,
72.34
],
[
1796082060,
72.66
],
[
1796082653,
72.6
],
[
1796083285,
72.48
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
],
[
1796066468,
0.923594
],
[
1796067084,
0.927202
],
[
1796067561,
0.924766
],
[
1796068260,
0.923505
],
[
1796068883,
0.923448
],
[
1796069462,
0.922888
],
[
1796070056,
0.923448
],
[
1796070685,
0.922201
],
[
1796071262,
0.926842
],
[
1796071860,
0.927443
],
[
1796072486,
0.9269
],
[
1796073071,
0.932986
],
[
1796073527,
0.931142
],
[
1796074272,
0.93001
],
[
1796074870,
0.931317
],
[
1796075460,
0.932124
],
[
1796076086,
0.933385
],
[
1796076666,
0.935248
],
[
1796077259,
0.942499
],
[
1796077667,
0.939374
],
[
1796078458,
0.93696
],
[
1796079058,
0.936564
],
[
1796079685,
0.940615
],
[
1796080259,
0.942099
],
[
1796080859,
0.94475
],
[
1796081468,
0.942387
],
[
1796082060,
0.943245
],
[
1796082653,
0.943748
],
[
1796083285,
0.942183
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
],
[
1796066468,
546.03
],
[
1796067084,
545.89
],
[
1796067561,
545.7
],
[
1796068260,
545.77
],
[
1796068883,
545.85
],
[
1796069462,
545.52
],
[
1796070056,
545.05
],
[
1796070685,
544.56
],
[
1796071262,
546.45
],
[
1796071860,
547.24
],
[
1796072486,
547.32
],
[
1796073071,
549.66
],
[
1796073527,
549.09
],
[
1796074272,
548.53
],
[
1796074870,
549.58
],
[
1796075460,
550.03
],
[
1796076086,
550.64
],
[
1796076666,
551.45
],
[
1796077259,
554.1
],
[
1796077667,
552.38
],
[
1796078458,
551.89
],
[
1796079058,
551.75
],
[
1796079685,
553.5
],
[
1796080259,
554.37
],
[
1796080859,
554.87
],
[
1796081468,
554.01
],
[
1796082060,
554.57
],
[
1796082653,
554.72
],
[
1796083285,
554.2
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
],
[
1796066468,
0.057707
],
[
1796067084,
0.05782
],
[
1796067561,
0.057709
],
[
1796068260,
0.057441
],
[
1796068883,
0.057454
],
[
1796069462,
0.057492
],
[
1796070056,
0.057634
],
[
1796070685,
0.057518
],
[
1796071262,
0.057883
],
[
1796071860,
0.057955
],
[
1796072486,
0.057828
],
[
1796073071,
0.058114
],
[
1796073527,
0.057991
],
[
1796074272,
0.057926
],
[
1796074870,
0.058102
],
[
1796075460,
0.058127
],
[
1796076086,
0.05824
],
[
1796076666,
0.058376
],
[
1796077259,
0.058897
],
[
1796077667,
0.058673
],
[
1796078458,
0.0587
],
[
1796079058,
0.058711
],
[
1796079685,
0.058941
],
[
1796080259,
0.059118
],
[
1796080859,
0.059553
],
[
1796081468,
0.05925
],
[
1796082060,
0.059395
],
[
1796082653,
0.059398
],
[
1796083285,
0.059268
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
],
[
1796066468,
0.143097
],
[
1796067084,
0.143214
],
[
1796067561,
0.142951
],
[
1796068260,
0.142493
],
[
1796068883,
0.142422
],
[
1796069462,
0.142589
],
[
1796070056,
0.142678
],
[
1796070685,
0.142707
],
[
1796071262,
0.143624
],
[
1796071860,
0.143691
],
[
1796072486,
0.143376
],
[
1796073071,
0.144115
],
[
1796073527,
0.143997
],
[
1796074272,
0.143667
],
[
1796074870,
0.144104
],
[
1796075460,
0.144334
],
[
1796076086,
0.144588
],
[
1796076666,
0.14491
],
[
1796077259,
0.146424
],
[
1796077667,
0.145778
],
[
1796078458,
0.145546
],
[
1796079058,
0.145794
],
[
1796079685,
0.146232
],
[
1796080259,
0.146825
],
[
1796080859,
0.14769
],
[
1796081468,
0.147134
],
[
1796082060,
0.147472
],
[
1796082653,
0.147674
],
[
1796083285,
0.147171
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
],
[
1796066468,
6.39
],
[
1796067084,
6.39
],
[
1796067561,
6.39
],
[
1796068260,
6.37
],
[
1796068883,
6.37
],
[
1796069462,
6.37
],
[
1796070056,
6.36
],
[
1796070685,
6.35
],
[
1796071262,
6.39
],
[
1796071860,
6.41
],
[
1796072486,
6.4
],
[
1796073071,
6.44
],
[
1796073527,
6.42
],
[
1796074272,
6.41
],
[
1796074870,
6.43
],
[
1796075460,
6.44
],
[
1796076086,
6.46
],
[
1796076666,
6.48
],
[
1796077259,
6.54
],
[
1796077667,
6.51
],
[
1796078458,
6.5
],
[
1796079058,
6.5
],
[
1796079685,
6.54
],
[
1796080259,
6.57
],
[
1796080859,
6.6
],
[
1796081468,
6.57
],
[
1796082060,
6.58
],
[
1796082653,
6.59
],
[
1796083285,
6.58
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
],
[
1796066468,
9.0
],
[
1796067084,
9.01
],
[
1796067561,
8.99
],
[
1796068260,
8.99
],
[
1796068883,
8.99
],
[
1796069462,
9.01
],
[
1796070056,
9.0
],
[
1796070685,
9.01
],
[
1796071262,
9.06
],
[
1796071860,
9.08
],
[
1796072486,
9.07
],
[
1796073071,
9.11
],
[
1796073527,
9.09
],
[
1796074272,
9.08
],
[
1796074870,
9.1
],
[
1796075460,
9.11
],
[
1796076086,
9.12
],
[
1796076666,
9.14
],
[
1796077259,
9.22
],
[
1796077667,
9.19
],
[
1796078458,
9.15
],
[
1796079058,
9.15
],
[
1796079685,
9.2
],
[
1796080259,
9.21
],
[
1796080859,
9.25
],
[
1796081468,
9.22
],
[
1796082060,
9.25
],
[
1796082653,
9.25
],
[
1796083285,
9.21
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
],
[
1796066468,
42.73
],
[
1796067084,
42.83
],
[
1796067561,
42.8
],
[
1796068260,
42.72
],
[
1796068883,
42.68
],
[
1796069462,
42.73
],
[
1796070056,
42.83
],
[
1796070685,
42.84
],
[
1796071262,
43.04
],
[
1796071860,
43.21
],
[
1796072486,
43.18
],
[
1796073071,
43.39
],
[
1796073527,
43.29
],
[
1796074272,
43.16
],
[
1796074870,
43.26
],
[
1796075460,
43.3
],
[
1796076086,
43.42
],
[
1796076666,
43.56
],
[
1796077259,
43.87
],
[
1796077667,
43.71
],
[
1796078458,
43.59
],
[
1796079058,
43.59
],
[
1796079685,
43.73
],
[
1796080259,
43.85
],
[
1796080859,
44.01
],
[
1796081468,
43.92
],
[
1796082060,
44.0
],
[
1796082653,
43.95
],
[
1796083285,
43.85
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
"AVAX historie: CoinGecko /coins/avalanche-2/market_chart: 429 Too Many Requests – použita uložená data",
"LINK historie: CoinGecko /coins/chainlink/market_chart: 429 Too Many Requests – použita uložená data"
],
"results":{
"papir":{
"costs":{
"fees":5.32,
"slippage":2.13,
"funding":0.0,
"total":7.45,
"gross":8.8,
"share_of_gross_pct":10.2
},
"sizing_compare":{
"with":1.35,
"without":2.2,
"n":8
},
"time_exits":{
"n":0,
"avg_r":null
},
"by_config":[
{
"key":"v3",
"n":3,
"winrate":33.3,
"pnl":5.0,
"avg_r":-0.08
},
{
"key":"v4.0",
"n":2,
"winrate":50.0,
"pnl":-12.68,
"avg_r":-0.22
},
{
"key":"v6.0",
"n":3,
"winrate":33.3,
"pnl":9.03,
"avg_r":-0.18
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
"n":1,
"winrate":100.0,
"pnl":29.07,
"avg_r":1.45
},
"allow":{
"n":2,
"winrate":0.0,
"pnl":-20.04,
"avg_r":-1.0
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
"n":3,
"winrate":33.3,
"pnl":9.03,
"avg_r":-0.18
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
"n":2,
"winrate":0.0,
"pnl":-20.04,
"avg_r":-1.0
}
}
},
"start":2000.0,
"equity":1999.27,
"realized":1.35,
"unrealized":-2.08,
"pnl_total":-0.73,
"pnl_pct":-0.04,
"n":8,
"reliable":false,
"reliable_n":30,
"open":1,
"wins":3,
"losses":5,
"winrate":37.5,
"avg_win":23.2,
"avg_loss":-13.65,
"avg_r":-0.15,
"sum_r":-1.24,
"profit_factor":1.02,
"max_dd_usd":47.48,
"max_dd_pct":2.33,
"streak_win":2,
"streak_loss":3,
"avg_hold_h":3.0,
"exits":{
"cíl 2":2,
"stop-loss":5,
"break-even":1,
"čas":0,
"ručně":0,
"cíl 1 (částečně)":3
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
"key":"AVAX",
"n":1,
"winrate":100.0,
"pnl":29.07,
"avg_r":1.45
},
{
"key":"BTC",
"n":3,
"winrate":33.3,
"pnl":14.96,
"avg_r":-0.08
},
{
"key":"ETH",
"n":1,
"winrate":0.0,
"pnl":-20.0,
"avg_r":-1.0
},
{
"key":"LTC",
"n":1,
"winrate":100.0,
"pnl":5.53,
"avg_r":0.56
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
"n":2,
"winrate":50.0,
"pnl":10.86,
"avg_r":0.22
},
{
"key":"short",
"n":6,
"winrate":33.3,
"pnl":-9.51,
"avg_r":-0.28
}
],
"by_quality":[
{
"key":"60–69",
"n":4,
"winrate":50.0,
"pnl":35.85,
"avg_r":0.3
},
{
"key":"70–79",
"n":4,
"winrate":25.0,
"pnl":-34.5,
"avg_r":-0.61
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
"n":8,
"winrate":37.5,
"pnl":1.35,
"avg_r":-0.15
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
"n":2,
"winrate":50.0,
"pnl":15.0,
"avg_r":0.38
},
{
"key":"16–20",
"n":3,
"winrate":33.3,
"pnl":-22.68,
"avg_r":-0.48
},
{
"key":"20–24",
"n":3,
"winrate":33.3,
"pnl":9.03,
"avg_r":-0.18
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
2025.43
],
[
1796067561,
2034.44
],
[
1796071262,
2004.66
],
[
1796074870,
1986.96
],
[
1796079058,
2002.76
],
[
1796083285,
1999.27
],
[
1796083285,
1999.27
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
1796067561,
-0.0
],
[
1796071262,
-1.464
],
[
1796074870,
-2.334
],
[
1796079058,
-1.557
],
[
1796083285,
-1.729
],
[
1796083285,
-1.729
]
]
},
"moje":{
"costs":{
"fees":0.78,
"slippage":0.31,
"funding":0.0,
"total":1.09,
"gross":-68.76,
"share_of_gross_pct":null
},
"sizing_compare":{
"with":-69.85,
"without":-69.85,
"n":5
},
"time_exits":{
"n":0,
"avg_r":null
},
"by_config":[
{
"key":"v3",
"n":4,
"winrate":0.0,
"pnl":-60.0,
"avg_r":-1.0
},
{
"key":"v6.0",
"n":1,
"winrate":0.0,
"pnl":-9.85,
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
"n":1,
"winrate":0.0,
"pnl":-9.85,
"avg_r":-1.0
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
"n":1,
"winrate":0.0,
"pnl":-9.85,
"avg_r":-1.0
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
"n":1,
"winrate":0.0,
"pnl":-9.85,
"avg_r":-1.0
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
"equity":1930.15,
"realized":-69.85,
"unrealized":0,
"pnl_total":-69.85,
"pnl_pct":-3.49,
"n":5,
"reliable":false,
"reliable_n":30,
"open":0,
"wins":0,
"losses":5,
"winrate":0.0,
"avg_win":null,
"avg_loss":-13.97,
"avg_r":-1.0,
"sum_r":-5.0,
"profit_factor":0.0,
"max_dd_usd":69.85,
"max_dd_pct":3.49,
"streak_win":0,
"streak_loss":5,
"avg_hold_h":3.2,
"exits":{
"cíl 2":0,
"stop-loss":5,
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
"n":2,
"winrate":0.0,
"pnl":-29.85,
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
"key":"XRP",
"n":1,
"winrate":0.0,
"pnl":-10.0,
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
"n":5,
"winrate":0.0,
"pnl":-69.85,
"avg_r":-1.0
}
],
"by_quality":[
{
"key":"60–69",
"n":1,
"winrate":0.0,
"pnl":-10.0,
"avg_r":-1.0
},
{
"key":"70–79",
"n":4,
"winrate":0.0,
"pnl":-59.85,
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
"n":5,
"winrate":0.0,
"pnl":-69.85,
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
"pnl":-60.0,
"avg_r":-1.0
},
{
"key":"20–24",
"n":1,
"winrate":0.0,
"pnl":-9.85,
"avg_r":-1.0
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
1982.73
],
[
1796067561,
1993.58
],
[
1796071262,
1970.92
],
[
1796074870,
1930.15
],
[
1796079058,
1930.15
],
[
1796083285,
1930.15
],
[
1796083285,
1930.15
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
-0.863
],
[
1796067561,
-0.321
],
[
1796071262,
-1.454
],
[
1796074870,
-3.492
],
[
1796079058,
-3.492
],
[
1796083285,
-3.492
],
[
1796083285,
-3.492
]
]
},
"odmitnute":{
"costs":{
"fees":10.64,
"slippage":4.26,
"funding":0.0,
"total":14.89,
"gross":-33.32,
"share_of_gross_pct":19.6
},
"sizing_compare":{
"with":-48.21,
"without":-78.71,
"n":9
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
"pnl":-40.0,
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
},
{
"key":"v6.0",
"n":4,
"winrate":50.0,
"pnl":50.89,
"avg_r":0.22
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
"n":2,
"winrate":100.0,
"pnl":70.59,
"avg_r":1.45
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
"n":2,
"winrate":100.0,
"pnl":70.59,
"avg_r":1.45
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
"equity":1951.79,
"realized":-48.21,
"unrealized":0,
"pnl_total":-48.21,
"pnl_pct":-2.41,
"n":9,
"reliable":false,
"reliable_n":30,
"open":0,
"wins":2,
"losses":7,
"winrate":22.2,
"avg_win":35.3,
"avg_loss":-16.97,
"avg_r":-0.46,
"sum_r":-4.1,
"profit_factor":0.59,
"max_dd_usd":118.8,
"max_dd_pct":5.94,
"streak_win":2,
"streak_loss":7,
"avg_hold_h":2.2,
"exits":{
"cíl 2":2,
"stop-loss":7,
"break-even":0,
"čas":0,
"ručně":0,
"cíl 1 (částečně)":2
},
"by_coin":[
{
"key":"AVAX",
"n":1,
"winrate":100.0,
"pnl":28.6,
"avg_r":1.45
},
{
"key":"BNB",
"n":2,
"winrate":0.0,
"pnl":-39.4,
"avg_r":-1.0
},
{
"key":"BTC",
"n":1,
"winrate":0.0,
"pnl":-9.85,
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
"key":"LTC",
"n":1,
"winrate":0.0,
"pnl":-9.85,
"avg_r":-1.0
},
{
"key":"SOL",
"n":2,
"winrate":50.0,
"pnl":22.29,
"avg_r":0.22
},
{
"key":"XRP",
"n":1,
"winrate":0.0,
"pnl":-20.0,
"avg_r":-1.0
}
],
"by_direction":[
{
"key":"long",
"n":5,
"winrate":40.0,
"pnl":11.49,
"avg_r":-0.02
},
{
"key":"short",
"n":4,
"winrate":0.0,
"pnl":-59.7,
"avg_r":-1.0
}
],
"by_quality":[
{
"key":"60–69",
"n":4,
"winrate":25.0,
"pnl":-30.5,
"avg_r":-0.39
},
{
"key":"70–79",
"n":4,
"winrate":25.0,
"pnl":2.29,
"avg_r":-0.39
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
"n":9,
"winrate":22.2,
"pnl":-48.21,
"avg_r":-0.46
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
"n":7,
"winrate":0.0,
"pnl":-118.8,
"avg_r":-1.0
},
{
"key":"20–24",
"n":2,
"winrate":100.0,
"pnl":70.59,
"avg_r":1.45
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
"key":"celkové riziko účtu je vyčerpané",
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
},
{
"key":"moje: pauza po 3 ztrátách v řadě",
"n":2,
"winrate":100.0,
"pnl":70.59,
"avg_r":1.45
},
{
"key":"po snížení kvůli korelaci a limitům by byl obchod příliš malý",
"n":2,
"winrate":0.0,
"pnl":-19.7,
"avg_r":-1.0
}
],
"by_source":[
{
"key":"neplatny",
"n":9,
"winrate":22.2,
"pnl":-48.21,
"avg_r":-0.46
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
1910.58
],
[
1796067561,
1918.68
],
[
1796071262,
1903.17
],
[
1796074870,
1916.21
],
[
1796079058,
1951.79
],
[
1796083285,
1951.79
],
[
1796083285,
1951.79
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
-4.471
],
[
1796067561,
-4.066
],
[
1796071262,
-4.841
],
[
1796074870,
-4.189
],
[
1796079058,
-2.411
],
[
1796083285,
-2.411
],
[
1796083285,
-2.411
]
]
},
"papir_graf":{
"costs":{
"fees":5.92,
"slippage":2.37,
"funding":0.0,
"total":8.29,
"gross":27.11,
"share_of_gross_pct":13.2
},
"sizing_compare":{
"with":18.82,
"without":18.82,
"n":2
},
"time_exits":{
"n":0,
"avg_r":null
},
"by_config":[
{
"key":"v5.0",
"n":2,
"winrate":50.0,
"pnl":18.82,
"avg_r":0.23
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
"equity":2018.82,
"realized":18.82,
"unrealized":0,
"pnl_total":18.82,
"pnl_pct":0.94,
"n":2,
"reliable":false,
"reliable_n":30,
"open":0,
"wins":1,
"losses":1,
"winrate":50.0,
"avg_win":58.82,
"avg_loss":-40.0,
"avg_r":0.23,
"sum_r":0.47,
"profit_factor":1.47,
"max_dd_usd":40.0,
"max_dd_pct":2.0,
"streak_win":1,
"streak_loss":1,
"avg_hold_h":4.4,
"exits":{
"cíl 2":1,
"stop-loss":1,
"break-even":0,
"čas":0,
"ručně":0,
"cíl 1 (částečně)":1
},
"by_coin":[
{
"key":"DOGE",
"n":1,
"winrate":100.0,
"pnl":58.82,
"avg_r":1.47
},
{
"key":"LINK",
"n":1,
"winrate":0.0,
"pnl":-40.0,
"avg_r":-1.0
}
],
"by_direction":[
{
"key":"long",
"n":1,
"winrate":100.0,
"pnl":58.82,
"avg_r":1.47
},
{
"key":"short",
"n":1,
"winrate":0.0,
"pnl":-40.0,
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
"n":1,
"winrate":0.0,
"pnl":-40.0,
"avg_r":-1.0
},
{
"key":"80+",
"n":1,
"winrate":100.0,
"pnl":58.82,
"avg_r":1.47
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
"n":2,
"winrate":50.0,
"pnl":18.82,
"avg_r":0.23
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
"winrate":50.0,
"pnl":18.82,
"avg_r":0.23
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
2013.46
],
[
1796068260,
1999.94
],
[
1796071860,
1997.05
],
[
1796075460,
2006.54
],
[
1796079685,
2018.82
],
[
1796083285,
2018.82
],
[
1796083285,
2018.82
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
1796068260,
-0.671
],
[
1796071860,
-0.815
],
[
1796075460,
-0.344
],
[
1796079685,
-0.0
],
[
1796083285,
-0.0
],
[
1796083285,
-0.0
]
]
},
"stin_posuvny":{
"costs":{
"fees":1.64,
"slippage":0.66,
"funding":0.0,
"total":2.3,
"gross":-17.74,
"share_of_gross_pct":null
},
"sizing_compare":{
"with":-20.04,
"without":-30.05,
"n":2
},
"time_exits":{
"n":0,
"avg_r":null
},
"by_config":[
{
"key":"v6.0",
"n":2,
"winrate":0.0,
"pnl":-20.04,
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
"n":2,
"winrate":0.0,
"pnl":-20.04,
"avg_r":-1.0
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
"n":2,
"winrate":0.0,
"pnl":-20.04,
"avg_r":-1.0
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
"n":1,
"winrate":0.0,
"pnl":-10.01,
"avg_r":-1.0
}
}
},
"start":2000.0,
"equity":2004.2,
"realized":-20.04,
"unrealized":24.24,
"pnl_total":4.2,
"pnl_pct":0.21,
"n":2,
"reliable":false,
"reliable_n":30,
"open":2,
"wins":0,
"losses":2,
"winrate":0.0,
"avg_win":null,
"avg_loss":-10.02,
"avg_r":-1.0,
"sum_r":-2.0,
"profit_factor":0.0,
"max_dd_usd":20.04,
"max_dd_pct":1.0,
"streak_win":0,
"streak_loss":2,
"avg_hold_h":0.7,
"exits":{
"cíl 2":0,
"stop-loss":2,
"break-even":0,
"čas":0,
"ručně":0,
"cíl 1 (částečně)":1
},
"by_coin":[
{
"key":"BTC",
"n":2,
"winrate":0.0,
"pnl":-20.04,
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
"pnl":-20.04,
"avg_r":-1.0
}
],
"by_quality":[
{
"key":"60–69",
"n":1,
"winrate":0.0,
"pnl":-10.01,
"avg_r":-1.0
},
{
"key":"70–79",
"n":1,
"winrate":0.0,
"pnl":-10.03,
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
"pnl":-20.04,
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
"n":0,
"winrate":null,
"pnl":0.0,
"avg_r":null
},
{
"key":"20–24",
"n":2,
"winrate":0.0,
"pnl":-20.04,
"avg_r":-1.0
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
1796070056,
1989.97
],
[
1796074272,
1998.31
],
[
1796078458,
2003.73
],
[
1796082060,
2004.2
],
[
1796083285,
2004.2
]
],
"drawdown":[
[
1796065869,
-0.0
],
[
1796070056,
-0.501
],
[
1796074272,
-0.085
],
[
1796078458,
-0.0
],
[
1796082060,
-0.0
],
[
1796083285,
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
"n":4,
"min_n":50,
"winrate":50.0,
"winrate_low":18.2,
"winrate_high":81.8,
"avg_r":0.3,
"avg_win_r":1.6,
"avg_loss_r":1.0,
"kelly":null,
"why":"zatím neověřeno – 4/50 obchodů"
},
"70–79":{
"key":"70–79",
"bucket":"70–79",
"signal_type":"zpravy",
"phase":"A",
"factor":1.0,
"n":4,
"min_n":50,
"winrate":25.0,
"winrate_low":5.8,
"winrate_high":64.4,
"avg_r":-0.61,
"avg_win_r":0.56,
"avg_loss_r":1.0,
"kelly":null,
"why":"zatím neověřeno – 4/50 obchodů"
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
"graf 80+":{
"key":"graf 80+",
"bucket":"80+",
"signal_type":"graf",
"phase":"A",
"factor":1.0,
"n":1,
"min_n":50,
"winrate":100.0,
"winrate_low":27.0,
"winrate_high":100.0,
"avg_r":1.47,
"avg_win_r":1.47,
"avg_loss_r":null,
"kelly":null,
"why":"zatím neověřeno – 1/50 obchodů"
}
},
"sizing_guard":"pauza po sérii ztrát",
"health":{
"runs":64,
"ok":60,
"errors":4,
"on_time":58,
"on_time_of":63,
"on_time_pct":92,
"max_gap_min":52,
"expected":144,
"last_error":"Běh selhal mimo program (instalace, síť nebo GitHub). Podrobnosti v záložce Actions.",
"last_error_ts":1796055650,
"warnings":[
"ADA historie: CoinGecko /coins/cardano/market_chart: 429 Too Many Requests – použita uložená data"
]
},
"bot":{
"username":"kedrivo_vp_bot"
},
"proposals":{
"active":[],
"watch":[
{
"coin":"XRP",
"direction":"long",
"quality":83,
"components":{
"shoda zpráv a trendu":24.3,
"síla sentimentu":24.6,
"RSI":9.2,
"zisk : riziko":5.0,
"riziko trhu":10.0,
"volatilita":10.0
},
"missing":[
"papír: pauza po 3 ztrátách v řadě; moje: pauza po 3 ztrátách v řadě"
],
"signal_type":"zpravy",
"min_quality":60
},
{
"coin":"SOL",
"direction":"long",
"quality":75,
"components":{
"shoda zpráv a trendu":30.0,
"síla sentimentu":18.4,
"RSI":1.8,
"zisk : riziko":5.0,
"riziko trhu":10.0,
"volatilita":10.0
},
"missing":[
"papír: pauza po 3 ztrátách v řadě; moje: pauza po 3 ztrátách v řadě"
],
"signal_type":"zpravy",
"min_quality":60
},
{
"coin":"BNB",
"direction":"long",
"quality":69,
"components":{
"shoda zpráv a trendu":20.7,
"síla sentimentu":13.5,
"RSI":10.0,
"zisk : riziko":5.0,
"riziko trhu":10.0,
"volatilita":10.0
},
"missing":[
"papír: pauza po 3 ztrátách v řadě; moje: pauza po 3 ztrátách v řadě"
],
"signal_type":"zpravy",
"min_quality":60
},
{
"coin":"BTC",
"direction":"long",
"quality":60,
"components":{
"shoda zpráv a trendu":15.1,
"síla sentimentu":10.0,
"RSI":10.0,
"zisk : riziko":5.0,
"riziko trhu":10.0,
"volatilita":10.0
},
"missing":[
"papír: pauza po 3 ztrátách v řadě; moje: pauza po 3 ztrátách v řadě"
],
"signal_type":"zpravy",
"min_quality":60
}
],
"invalid":[
{
"id":"17",
"coin":"SOL",
"direction":"long",
"quality":71,
"components":{
"shoda zpráv a trendu":16.8,
"síla sentimentu":19.2,
"RSI":10.0,
"zisk : riziko":5.0,
"riziko trhu":10.0,
"volatilita":10.0
},
"why":"síla sentimentu 19, shoda zpráv a trendu 17",
"reasons":[
"sentiment SOL +0,33 (17 zpráv za 24 h)",
"trend: cena 71,37 $ nad 50h průměrem 71,11 $ (+0,36 %)",
"RSI 14: 57",
"ATR 14 h: 0,5097 $ (0,71 %)",
"riziko trhu: 🟢 Nízké (31/100)"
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
"invalidation":"Neplatí, pokud cena před vstupem klesne pod 70,36 $ nebo se hodinová svíčka uzavře pod 50h průměrem 71,10 $.",
"entry":71.16,
"sl":70.36085319723988,
"tp1":72.35872020414018,
"tp2":72.75829360552024,
"qty":32.34294713375319,
"notional":2301.524118037877,
"risk_usd":29.05080382507584,
"profit_tp1":21.788102868806877,
"profit_full":50.83890669388271,
"rr":2.0,
"size_factor":0.7373300463217218,
"portfolio":{
"same_dir":[],
"factor":0.737,
"notes":[
"Zmenšeno kvůli limitu hodnoty pozic 3 × kapitál."
],
"risk_after_pct":3.44,
"risk_limit_pct":4.0,
"notional_after":5910.0
},
"signal_type":"zpravy",
"ts":1796075460,
"valid_until":1796083286,
"updated_ts":null,
"checked_ts":1796076086,
"status":"neplatny",
"invalid_reason":"moje: pauza po 3 ztrátách v řadě",
"reject_reason":null,
"closed_ts":1796076666,
"decided_ts":null,
"trade_id":9,
"atr":0.5327645351734144,
"sma50":71.10077199999999,
"rsi":54.48969860402908,
"outcome":{
"book":"odmitnute",
"pnl":41.99,
"r":1.45,
"closed":true,
"exit_reason":"cíl 2",
"tp1_hit":true
}
},
{
"id":"18",
"coin":"AVAX",
"direction":"long",
"quality":63,
"components":{
"shoda zpráv a trendu":24.1,
"síla sentimentu":4.2,
"RSI":10.0,
"zisk : riziko":5.0,
"riziko trhu":10.0,
"volatilita":10.0
},
"why":"shoda zpráv a trendu 24, RSI 10",
"reasons":[
"sentiment AVAX +0,36 (1 zpráv za 24 h)",
"trend: cena 6,460 $ nad 50h průměrem 6,407 $ (+0,82 %)",
"RSI 14: 57",
"ATR 14 h: 0,0496 $ (0,77 %)",
"riziko trhu: 🟢 Nízké (31/100)"
],
"news":[
{
"title":"Avalanche targets institutional finance with to... - Pluang",
"link":"https://news.google.com/rss/articles/CBMilAFBVV95cUxNN0x4bjZ3V1FtVDVQcnBjN0R6N1BXSzdKLW5jcXNZNTM2ODNOblVfM2hvNWtYcWNfY01MRzQ1VUh3ZlRnYjQ0Zzd0RTR5QlpCbW1tTndQMGduaW93MGtiMXNvSDFvZG1pYkZrR283QUVHM0J6bU9BZG8xTWJLV2dkcnRJUDlNOS0xNkNEdm40X0twdGxv?oc=5",
"source":"Google News: avalanche",
"score":0.358,
"count":1
}
],
"invalidation":"Neplatí, pokud cena před vstupem klesne pod 6,386 $ nebo se hodinová svíčka uzavře pod 50h průměrem 6,407 $.",
"entry":6.46,
"sl":6.385576202250986,
"tp1":6.571635696623521,
"tp2":6.608847595498028,
"qty":236.16656987160934,
"notional":1525.6360413705963,
"risk_usd":19.7,
"profit_tp1":14.774999999999999,
"profit_full":34.474999999999994,
"rr":2.0,
"size_factor":1.0,
"portfolio":{
"same_dir":[],
"factor":0.5,
"notes":[],
"risk_after_pct":2.97,
"risk_limit_pct":4.0,
"notional_after":5035.77
},
"signal_type":"zpravy",
"ts":1796076086,
"valid_until":1796083286,
"updated_ts":null,
"checked_ts":1796076086,
"status":"neplatny",
"invalid_reason":"moje: pauza po 3 ztrátách v řadě",
"reject_reason":null,
"closed_ts":1796076666,
"decided_ts":null,
"trade_id":10,
"atr":0.049615865166009285,
"sma50":6.4074843999999995,
"rsi":57.02650579106819,
"outcome":{
"book":"odmitnute",
"pnl":28.6,
"r":1.45,
"closed":true,
"exit_reason":"cíl 2",
"tp1_hit":true
}
},
{
"id":"11",
"coin":"LTC",
"direction":"short",
"quality":72,
"components":{
"shoda zpráv a trendu":20.9,
"síla sentimentu":16.6,
"RSI":10.0,
"zisk : riziko":5.0,
"riziko trhu":10.0,
"volatilita":10.0
},
"why":"shoda zpráv a trendu 21, síla sentimentu 17",
"reasons":[
"sentiment LTC −0,47 (3 zpráv za 24 h)",
"trend: cena 43,18 $ pod 50h průměrem 43,45 $ (−0,63 %)",
"RSI 14: 49",
"ATR 14 h: 0,3340 $ (0,77 %)",
"riziko trhu: 🟢 Nízké (31/100)"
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
"invalidation":"Neplatí, pokud cena před vstupem stoupne nad 43,58 $ nebo se hodinová svíčka uzavře nad 50h průměrem 43,47 $.",
"entry":43.04,
"sl":43.58390205087396,
"tp1":42.22414692368906,
"tp2":41.952195898252086,
"qty":16.293412909539384,
"notional":701.268491626575,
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
"notional_after":3493.54
},
"signal_type":"zpravy",
"ts":1796059250,
"valid_until":1796079686,
"updated_ts":1796071262,
"checked_ts":1796072486,
"status":"neplatny",
"invalid_reason":"po snížení kvůli korelaci a limitům by byl obchod příliš malý",
"reject_reason":null,
"closed_ts":1796073071,
"decided_ts":null,
"trade_id":8,
"atr":0.3626013672493049,
"sma50":43.470278,
"rsi":46.03527101049029,
"outcome":{
"book":"odmitnute",
"pnl":-9.85,
"r":-1.0,
"closed":true,
"exit_reason":"stop-loss",
"tp1_hit":false
}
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
"status":"neplatny",
"invalid_reason":"po snížení kvůli korelaci a limitům by byl obchod příliš malý",
"reject_reason":null,
"closed_ts":1796066468,
"decided_ts":null,
"trade_id":7,
"atr":442.06027499925375,
"sma50":59479.38,
"rsi":34.107442317557286,
"outcome":{
"book":"odmitnute",
"pnl":-9.85,
"r":-1.0,
"closed":true,
"exit_reason":"stop-loss",
"tp1_hit":false
}
},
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
"pnl":-20.0,
"r":-1.0,
"closed":true,
"exit_reason":"stop-loss",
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
"id":"18",
"coin":"AVAX",
"direction":"long",
"quality":63,
"ts":1796076086,
"status":"neplatny",
"entry":6.46,
"invalid_reason":"moje: pauza po 3 ztrátách v řadě",
"reject_reason":null,
"signal_type":"zpravy",
"outcome":{
"book":"odmitnute",
"pnl":28.6,
"r":1.45,
"closed":true,
"exit_reason":"cíl 2",
"tp1_hit":true
}
},
{
"id":"17",
"coin":"SOL",
"direction":"long",
"quality":71,
"ts":1796075460,
"status":"neplatny",
"entry":71.16,
"invalid_reason":"moje: pauza po 3 ztrátách v řadě",
"reject_reason":null,
"signal_type":"zpravy",
"outcome":{
"book":"odmitnute",
"pnl":41.99,
"r":1.45,
"closed":true,
"exit_reason":"cíl 2",
"tp1_hit":true
}
},
{
"id":"16",
"coin":"BTC",
"direction":"short",
"quality":74,
"ts":1796071262,
"status":"beru",
"entry":58748,
"invalid_reason":null,
"reject_reason":null,
"signal_type":"zpravy",
"outcome":{
"book":"moje",
"pnl":-9.85,
"r":-1.0,
"closed":true,
"exit_reason":"stop-loss",
"tp1_hit":false
}
},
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
"id":"14",
"coin":"BTC",
"direction":"short",
"quality":70,
"ts":1796059808,
"status":"neplatny",
"entry":58298,
"invalid_reason":"po snížení kvůli korelaci a limitům by byl obchod příliš malý",
"reject_reason":null,
"signal_type":"zpravy",
"outcome":{
"book":"odmitnute",
"pnl":-9.85,
"r":-1.0,
"closed":true,
"exit_reason":"stop-loss",
"tp1_hit":false
}
},
{
"id":"11",
"coin":"LTC",
"direction":"short",
"quality":72,
"ts":1796059250,
"status":"neplatny",
"entry":43.04,
"invalid_reason":"po snížení kvůli korelaci a limitům by byl obchod příliš malý",
"reject_reason":null,
"signal_type":"zpravy",
"outcome":{
"book":"odmitnute",
"pnl":-9.85,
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
"pnl":-10.0,
"r":-1.0,
"closed":true,
"exit_reason":"stop-loss",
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
"pnl":-20.0,
"r":-1.0,
"closed":true,
"exit_reason":"stop-loss",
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
"pnl":-20.0,
"r":-1.0,
"closed":true,
"exit_reason":"stop-loss",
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
"blocks":[
"papír: pauza po 3 ztrátách v řadě",
"moje: pauza po 3 ztrátách v řadě"
]
},
"backtest_buckets":{
"graf 80+":{
"n":1277,
"winrate":39.9,
"avg_r":-0.15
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
"n":2,
"real_pnl":-20.04,
"shadow_pnl":-20.04,
"real_r":-1.0,
"shadow_r":-1.0,
"trailing_exits":0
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
"n":2,
"avg_r":0.375,
"blocked":false
},
{
"key":"16–20",
"n":3,
"avg_r":-0.48,
"blocked":false
},
{
"key":"20–24",
"n":3,
"avg_r":-0.183,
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
"source":"Google News: bitcoin",
"n":1,
"avg_r":-1.0,
"target":1.0,
"weight":1.0
},
{
"source":"Google News: litecoin",
"n":1,
"avg_r":0.56,
"target":1.0,
"weight":1.0
},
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
"day":"2026-12-01",
"enough":false,
"n":6,
"min_n":30
},
"btc_hold":{
"papir":{
"since":1796038689,
"btc_start":59597.5,
"btc_now":59553,
"hold_pnl":-1.49,
"hold_pct":-0.07,
"account_pnl":-0.73,
"diff_pct":0.04,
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
1796067561,
1951.77
],
[
1796071262,
1944.77
],
[
1796074870,
1969.07
],
[
1796079058,
1985.35
],
[
1796083285,
2002.73
],
[
1796083285,
1998.51
]
]
},
"moje":{
"since":1796041672,
"btc_start":59316.5,
"btc_now":59553,
"hold_pnl":7.97,
"hold_pct":0.4,
"account_pnl":-69.85,
"diff_pct":-3.89,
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
1796067561,
1961.02
],
[
1796071262,
1953.99
],
[
1796074870,
1978.39
],
[
1796079058,
1994.75
],
[
1796083285,
2012.22
],
[
1796083285,
2007.97
]
]
},
"papir_graf":{
"since":1796060450,
"btc_start":59219.4,
"btc_now":59553,
"hold_pnl":11.27,
"hold_pct":0.56,
"account_pnl":18.82,
"diff_pct":0.38,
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
1796068260,
1964.23
],
[
1796071860,
1957.19
],
[
1796075460,
1981.64
],
[
1796079685,
2001.5
],
[
1796083285,
2015.52
],
[
1796083285,
2011.27
]
]
}
},
"journal_n":3
}
};
