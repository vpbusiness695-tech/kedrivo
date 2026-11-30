window.KEDRIVO = {
"generated":1796039205,
"generated_text":"30. 11. 2026 12:46",
"url":"https://vpbusiness695-tech.github.io/kedrivo/",
"risk":{
"score":17,
"level":"green",
"emoji":"🟢",
"label":"Nízké",
"popis":"klidný trh, neutrální až pozitivní zprávy",
"components":[
{
"nazev":"Volatilita za poslední hodiny (14 h)",
"body":1.0,
"max":25,
"hodnota":"1,06× běžné úrovně (ATR BTC 0,65 %, ETH 0,69 %)",
"popis":"Průměrný hodinový pohyb BTC/ETH za 14 h dělený průměrem za 30 dní; 1× = normál, 2,5× a víc = bouře."
},
{
"nazev":"Volatilita za poslední dny (ATR 14 dní)",
"body":10.5,
"max":20,
"hodnota":"4,09 % ceny",
"popis":"Průměrný denní rozsah BTC/ETH v % ceny; 2 % = klid, 6 % a víc = bouře."
},
{
"nazev":"Sentiment zpráv",
"body":3.0,
"max":25,
"hodnota":"−0,09 z 126 událostí (kladné 22 %, záporné 37 %)",
"popis":"Negativní nálada zvyšuje riziko; smíšené zprávy (aspoň 35 % silně kladných i záporných) přidají 5 bodů."
},
{
"nazev":"Náhlý pohyb ceny (1 h)",
"body":2.5,
"max":20,
"hodnota":"0,37 % (SOL)",
"popis":"Největší hodinová změna z 5 mincí; nad 3 % u BTC/ETH = vysoké riziko."
},
{
"nazev":"Blížící se makro událost",
"body":0.0,
"max":20,
"hodnota":"Fed – rozhodnutí o sazbách (FOMC) za 223 h",
"popis":"Fed (FOMC) a inflace CPI z data/makro_kalendar.json; ±2 h kolem události = vysoké riziko."
}
],
"hard_red":[],
"macro":[
{
"nazev":"Fed – rozhodnutí o sazbách (FOMC)",
"ts":1796842800,
"hodin":223.2
},
{
"nazev":"Inflace USA (CPI)",
"ts":1796909400,
"hodin":241.7
}
]
},
"limits":{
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
"trading_allowed":true
},
"stats":{
"equity":2000.0,
"realized":0,
"unrealized":0,
"pnl_hour":0.0,
"pnl_day":0.0,
"pnl_total":0.0,
"trades":0,
"wins":0,
"winrate":null,
"max_dd":0.0,
"cur_dd":0.0,
"avg_r":null
},
"coins":[
{
"sym":"BTC",
"name":"Bitcoin",
"paper":true,
"price":59581,
"change1h":-0.023659663294461897,
"change24h":1.0314157380474136,
"sma50":59538.624,
"rsi":47.226941544858825,
"atr_h":384.4043689216124,
"atr_h_pct":0.6451794513714312,
"atr_d_pct":3.7314168378344252,
"stale":false,
"sentiment":-0.047,
"news_n":58,
"top":{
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
"status":"negativní zprávy, ale graf nesouhlasí",
"checks":[
{
"nazev":"Sentiment / zpráva",
"ok":true,
"text":"sentiment −0,05 + silná zpráva"
},
{
"nazev":"Cena vs. 50h průměr",
"ok":null,
"text":"59 581 $ nad 59 539 $"
},
{
"nazev":"RSI 14",
"ok":null,
"text":"47"
}
],
"blocked":null,
"signal":null,
"sizing":{
"sl_dist":576.6065533824186,
"sl_pct":0.9677691770571468,
"tp_dist":1153.2131067648372,
"risk_usd":20.0,
"qty":0.034685696655160185,
"notional":2066.608492411099
}
},
{
"sym":"ETH",
"name":"Ethereum",
"paper":true,
"price":1661.31,
"change1h":-0.0763873016636829,
"change24h":1.72665434962691,
"sma50":1650.7523999999999,
"rsi":51.477178991645054,
"atr_h":11.526591542849895,
"atr_h_pct":0.6938254475594497,
"atr_d_pct":4.453980858969183,
"stale":false,
"sentiment":0.243,
"news_n":20,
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
"status":"bez signálu",
"checks":[
{
"nazev":"Sentiment / zpráva",
"ok":false,
"text":"sentiment +0,24"
},
{
"nazev":"Cena vs. 50h průměr",
"ok":null,
"text":"1 661 $ nad 1 651 $"
},
{
"nazev":"RSI 14",
"ok":null,
"text":"51"
}
],
"blocked":null,
"signal":null,
"sizing":{
"sl_dist":17.289887314274843,
"sl_pct":1.0407381713391748,
"tp_dist":34.579774628549686,
"risk_usd":20.0,
"qty":1.1567455378085454,
"notional":1921.7129294167146
}
},
{
"sym":"SOL",
"name":"Solana",
"paper":false,
"price":71.29,
"change1h":-0.3735467939679049,
"change24h":1.3477065914114996,
"sma50":70.98728799999999,
"rsi":48.555278496287464,
"atr_h":0.5179651520401797,
"atr_h_pct":0.7265607406931963,
"atr_d_pct":4.649639486691022,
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
"status":"negativní zprávy, ale graf nesouhlasí",
"checks":[
{
"nazev":"Sentiment / zpráva",
"ok":true,
"text":"sentiment −0,47"
},
{
"nazev":"Cena vs. 50h průměr",
"ok":null,
"text":"71,29 $ nad 70,99 $"
},
{
"nazev":"RSI 14",
"ok":null,
"text":"49"
}
],
"blocked":null,
"signal":null,
"sizing":{
"sl_dist":0.7769477280602695,
"sl_pct":1.0898411110397943,
"tp_dist":1.553895456120539,
"risk_usd":20.0,
"qty":25.741757492401803,
"notional":1835.1298916333246
}
},
{
"sym":"XRP",
"name":"XRP",
"paper":false,
"price":0.938979,
"change1h":-0.22134567116725012,
"change24h":1.6017295367188076,
"sma50":0.9374988999999999,
"rsi":49.472517583896675,
"atr_h":0.006823884312242981,
"atr_h_pct":0.7267344969635083,
"atr_d_pct":4.500351765186478,
"stale":false,
"sentiment":0.185,
"news_n":6,
"top":{
"title":"Bitcoin nears eighth losing week amid Fed rate hike anticipation and major XRP token unlock. - Pluang",
"link":"https://news.google.com/rss/articles/CBMijAFBVV95cUxNSDdRQVBxMEZCRmlJSExGQWpwX291MUo4VU9PdVdNajd0Ml93bm90anpDRzNHRzRjYTZLR21GbC1SNUlyanVsTzh2VndNUGdNMzNGeXBHVVRoMFloZy1ib1Rha2x4VzFUTk5iVWdINHo3em84RWhneTBRRWRkZkQ2NmtXMkhKaXkzaGJ5UQ?oc=5",
"source":"Google News: Fed rate",
"published":1796002465,
"score":-0.834,
"coins":[
"BTC",
"XRP"
],
"count":1,
"sources":[
"Google News: Fed rate"
],
"macro":true,
"big":true
},
"status":"bez signálu",
"checks":[
{
"nazev":"Sentiment / zpráva",
"ok":false,
"text":"sentiment +0,18"
},
{
"nazev":"Cena vs. 50h průměr",
"ok":null,
"text":"0,9390 $ nad 0,9375 $"
},
{
"nazev":"RSI 14",
"ok":null,
"text":"49"
}
],
"blocked":null,
"signal":null,
"sizing":{
"sl_dist":0.010235826468364472,
"sl_pct":1.0901017454452626,
"tp_dist":0.020471652936728944,
"risk_usd":20.0,
"qty":1953.9213625605448,
"notional":1834.6911270957378
}
},
{
"sym":"BNB",
"name":"BNB",
"paper":false,
"price":552.37,
"change1h":-0.14823116831469418,
"change24h":1.1852517142517585,
"sma50":551.91578,
"rsi":47.889455076256105,
"atr_h":3.101546987870077,
"atr_h_pct":0.5614980878523593,
"atr_d_pct":3.5189698860294687,
"stale":false,
"sentiment":-0.045,
"news_n":0,
"top":null,
"status":"bez signálu",
"checks":[
{
"nazev":"Sentiment / zpráva",
"ok":false,
"text":"sentiment −0,04"
},
{
"nazev":"Cena vs. 50h průměr",
"ok":null,
"text":"552,37 $ nad 551,92 $"
},
{
"nazev":"RSI 14",
"ok":null,
"text":"48"
}
],
"blocked":null,
"signal":null,
"sizing":{
"sl_dist":4.652320481805116,
"sl_pct":0.842247131778539,
"tp_dist":9.304640963610233,
"risk_usd":20.0,
"qty":4.298929980902763,
"notional":2374.599953551259
}
}
],
"sentiment":{
"overall":-0.091,
"n":126,
"pos_share":0.222,
"neg_share":0.373
},
"paper":{
"open":[],
"closed":[],
"start_capital":2000.0
},
"equity":[
[
1796038689,
2000.0
],
[
1796039205,
2000.0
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
17,
"green"
]
],
"news":[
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
"title":"Lagging Governments Risk Becoming 'Part of the Threat' on Crypto Crime: RUSI",
"link":"https://decrypt.co/384239/lagging-governments-risk-becoming-part-of-the-threat-on-crypto-crime-rusi",
"source":"Decrypt",
"published":1796038453,
"score":-0.358,
"coins":[],
"count":1,
"sources":[
"Decrypt"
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
"count":1,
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
"score":-0.173,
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
"count":2,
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
"count":2,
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
"count":1,
"sources":[
"Google News: bitcoin"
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
"title":"Bitcoin Sheds $350 Billion in Worst Month Since 2022 Crypto Rout - Bloomberg.com",
"link":"https://news.google.com/rss/articles/CBMitAFBVV95cUxQaV82OXJqTlVrc2EtOEJGMWZnN200cVdJR0JSeXhrbjRBLWs3eV9jZDI2UkNMa2RFZzV3U2w4WnJ2LTNCc1UwTWZIM3JFRk5lOVoxc21vXzkweUtmOFJsSUpUb3VKSHpkY1ptWURhREdvUFkxX18zdFZRdHlEa3JuUDRqRzBMQ0xWN0UydWJRR2xkWXVVMXZQMHAzRVNUdXhjU2Rsajg5STFiMjFCNnJ0OTBFYjc?oc=5",
"source":"Google News: bitcoin",
"published":1796034642,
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
"title":"Prediction: Dec. 1 Will Be a Massive Day for the Stock Market - The Motley Fool",
"link":"https://news.google.com/rss/articles/CBMipAFBVV95cUxQZFA5Zk5YNDJyQ1NEQ0U2Zm5mODdFRk9kdzBUTzJ2MnRFd0pRN2tnMS0xS1RnTVZVX3ZSNHJOMnh2Q1pHQTJpbWNxZ3JWTnJsclVqeGszXzlzWHh2ZF9Ycl8zY3M3TnZRVkNPd3FjN1YzMEVwWnJUa041ZDM3MVNTMGpUbUVmYjFfNVBoUzdwbE96X1MwbU5nLWozYWY1a2lnVTZJNQ?oc=5",
"source":"Google News: Nvidia",
"published":1796034602,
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
"title":"Nvidia Stock: Congress and GTC Collide This Week - The Motley Fool",
"link":"https://news.google.com/rss/articles/CBMilAFBVV95cUxQUHlxMExHRHFBeWh1blkwRW1SbW5oY2NCbVhFMlJlbWJTRUNqTXkxYTU0THZrYjBFU2kweWRwQnpLenhNUkc3UWw2T2paa2ZyQ2hocGJhTmNHeXU3WXQwaUV3cGV0M1BROHYtSTlDSmZkeVRYWHZHaTNCb0JoR29EWGJTSDN3WGpJUHA3N1JsSlNtdjhK?oc=5",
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
"count":1,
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
},
{
"title":"Bitcoin Clings to $60K as Jobs Report, Huang Testimony and Fed Decision Loom - BigGo Finance",
"link":"https://news.google.com/rss/articles/CBMidkFVX3lxTE1KS3pqVGhxakd4amQ4ZDB2WnR6WllNNDJDR0VGMnRiU1RRUkNFV1QwWkFPQzg2VjlpVmtRN2UzNVNWbWhjMEppNGtYYkNvM1ZwUHBBWTBQOEt5MDAyZ3QxeWItSC15U1NZV3J5X0dvQUNkeDlGV1E?oc=5",
"source":"Google News: bitcoin",
"published":1796028300,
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
"title":"Nvidia's $150 Bounce After Huang's Return - Money Morning",
"link":"https://news.google.com/rss/articles/CBMifEFVX3lxTE5OcDhKaW1ubUVkaFp4eXZMVGlubnhlVGE5LXEyaGhiay1mVTlvZWY5RzIxSEt3a1NaSWRSVERJUnk2T0JkYXNGVjRKZFZxWHRfZ2NkSjB6cHEwMHVOaXpNT05mYmlMc1pHcGhVOW1NdzJFUENsWVdYMHNXRTE?oc=5",
"source":"Google News: Nvidia",
"published":1796028183,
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
"title":"CertiK Pitches Brazil’s CVM on a Shared Framework for Testing Tokenized Securities - Coinpedia",
"link":"https://news.google.com/rss/articles/CBMivAFBVV95cUxQbEJqQXlEVFE2aGFIMWFxa3RTWXQ3QWJ1NTB2YkZMTldfWWFlZ3BwUTVxMGM5Rk5iTTVTX2Y3RUhmcExWaW9NZTQ2S0wtQkJqOERDWk54dWlRR0xOeDdUT2VieVlCQnJ1SU10SHE1dVpSdENzU21XUlVxdHlJXzhwdUpSZVlQZ0xHdlN3ZXMyZXRQS2ZhNlU0WkRNZ0NlVU44T0NxQ0ZLTXFVWC1FLUduVmZJOXhEbkJSTFNIatIBvAFBVV95cUxQbEJqQXlEVFE2aGFIMWFxa3RTWXQ3QWJ1NTB2YkZMTldfWWFlZ3BwUTVxMGM5Rk5iTTVTX2Y3RUhmcExWaW9NZTQ2S0wtQkJqOERDWk54dWlRR0xOeDdUT2VieVlCQnJ1SU10SHE1dVpSdENzU21XUlVxdHlJXzhwdUpSZVlQZ0xHdlN3ZXMyZXRQS2ZhNlU0WkRNZ0NlVU44T0NxQ0ZLTXFVWC1FLUduVmZJOXhEbkJSTFNIag?oc=5",
"source":"Google News: crypto regulation",
"published":1796028167,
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
"title":"New York asks Fed to let some stablecoin issuers return to state oversight",
"link":"https://cryptoslate.com/new-york-asks-fed-to-let-some-stablecoin-issuers-return-to-state-oversight/",
"source":"CryptoSlate",
"published":1796028030,
"score":0.0,
"coins":[],
"count":1,
"sources":[
"CryptoSlate"
],
"macro":true,
"big":false
},
{
"title":"Asian Markets Rebound as Nvidia Faces Scrutiny and Investors Brace for Fed Rate Hikes - Modern Diplomacy",
"link":"https://news.google.com/rss/articles/CBMiwgFBVV95cUxPQk1YRHhaSzF1X05Ia0NrQ1RhNWY3UTNRc29ENl84b3lrMlo1cmNMLW5fUzZTWkZQNGplcS1RTmpRQ2t5ZkZjdzBkLWQwbkJFMF8zZWMwU2ttV3FKSkt2U1ZYUUNUVnYySnRNc2FMMnpjOFlCMHdkQ0luSDhHWkREemNfUGZuaDJuNGlNQnhtZkpJNFBLSzVKSHNvZTdDR291SDZ0dy12Z1Foby02YXdFWUl3cDJtQmtmTzFqZ2p5R2Nydw?oc=5",
"source":"Google News: Fed rate",
"published":1796027998,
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
"title":"US Crypto ETFs Lose $459 Million as BlackRock Leads Bitcoin and Ethereum Withdrawals - FinanceFeeds",
"link":"https://news.google.com/rss/articles/CBMirgFBVV95cUxQSjJIZmlZaEhvUEtGSmFEbUkwWF80VjN5eDBULWVWbk9lTUdYdmppZ2NYeW9ZdWxfMm9DNU1tUlNvU2Vwd19ySThJYkZKSlNnNWt2N1dQREdyRTdpQm9vSzlDNk10bVRpWFhGR3lUeDA3UncyakJmMGs1Zjhhb2p5dlFVYWNKSC0ySU1GZlZqdkxvRk5WNFZnRlR6enhXNnhaVHlFdkc2OEJZdU8wVHc?oc=5",
"source":"Google News: ethereum",
"published":1796027819,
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
"title":"CBA seeks to attract legitimate crypto businesses to Azerbaijan - Latest news from Azerbaijan",
"link":"https://news.google.com/rss/articles/CBMijAFBVV95cUxNTGF2V0FiaVJJZTB2cHp1a2UyYXNOWFBtMGt5NlhwZ1lycG5xWGJXdHdhX0czOXZ3cVM2YzNRVFMwZkRRSF9XWHpzR1EwSFdUR1I1U1h2d2ZUeVFFVl9ieDM0TTh6cUlFSU9yaFlUbnJfckF4dl9GcEs1OGpMbzUyTTRCUWFXemkwQVlmbA?oc=5",
"source":"Google News: crypto regulation",
"published":1796027741,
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
"title":"Ripple's Schwartz Mocks Claim That AI Cracked Bitcoin's Cryptography - BigGo Finance",
"link":"https://news.google.com/rss/articles/CBMidkFVX3lxTFA0WkZ3X1RXcFIySG0weTZlVkxINThjdjI4M0xMUXhsSjNBckFrQ21UaVlSSWxrbTRSVmZJeFVoYTBUSno5MGV2NUp4RG1PX2l5QjhMa0FyYk5oMzlad19lMU16OW1ReUd3MUpPdG1kTmdWVkw3enc?oc=5",
"source":"Google News: bitcoin",
"published":1796027700,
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
"title":"Broadcom Stock Is Down 30% and Is a Beneficiary of Nvidia's Fall. Here's What I'm Doing With the Stock. - The Motley Fool",
"link":"https://news.google.com/rss/articles/CBMi2wFBVV95cUxQZlJ3NzBMQ0o0UExlU01QdGp3R2FjZXRDRk9SWnZqUWpqSXRndzNoeDVHNkc2eTM2OHY3MHQ1SlpjVldpQ1JTSmVZSlI5Z0tacEQzUGdsTWtaQnpHYU80Q2w0WGN6RjVjWDE0VUU0NWZDVURWWlBCUnk0WFNUMWxvekxQSnZKY0txd0ZiWnB6X21Kam11Tk1MNllVTXdSejA0bXU4dWxVMUsxTk5wNEd2VGdhZmpnSmRIWkZHOTNDWFZ6RktKdm1mbkRIQVZXZXBjY2ZCOE41UDZ6ZjQ?oc=5",
"source":"Google News: Nvidia",
"published":1796027402,
"score":-0.588,
"coins":[],
"count":1,
"sources":[
"Google News: Nvidia"
],
"macro":false,
"big":false
},
{
"title":"Bitcoin Falls 32%, Gold Drops 16%: Why Safe-Haven Assets Are Lagging Behind - Moomoo",
"link":"https://news.google.com/rss/articles/CBMinAFBVV95cUxQU2ZyVW1BSGc5NE43bDNHNXZPWUs4YUltY211ckVTbWktVHdGOFg2eHdRUFd6bmlZXzd5U2hNTWxYUl82bmtnLW5TaFRGbWItRVNkbXlxSG5lV0FoOVRCNllJb2VUdG9wdW1kQVFjWmdOa3J1eDVkZlFNWmJJTV9lczl4NV9zLTRmQ01aWkw1RGpNSUVWUFkzSnU3TWI?oc=5",
"source":"Google News: bitcoin",
"published":1796027274,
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
"title":"Two dormant Ethereum wallets transferred 4,823 ETH worth $8.08M to Coinbase after a year of inactivity - Pluang",
"link":"https://news.google.com/rss/articles/CBMiigFBVV95cUxPYWwxNlpRUDRqR0hoWldBZWZYUjQ0aDE3bE1OYTMzLTM3X2I1TG1kS08tdnpNQnI4VFk2elNfT1N4dnh6ZEhfaUY2eVFPWVBPSk96OUdkZ3Y2MVlUOW5Tc1p0d2RLWXlMQk1OUXh6OXo3VVlmSF9ha2EyaUlLLTVFQTdnSFk2Q2hNUmc?oc=5",
"source":"Google News: ethereum",
"published":1796027160,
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
"title":"Two dormant addresses sent 4,823 ETH worth $8.0... - Pluang",
"link":"https://news.google.com/rss/articles/CBMiiAFBVV95cUxPWWM1YkxvVHJMamtFVDlvX2FPbm9GTk92VjJhNnJqMEVZOUhzNUdNTWFtZlNhSnhDYnpRSWhKenF1VktSbEdOODlNTnVjZE1landUcjJ6S1EwTWo3U18zX2RyQ3llaGw0QlJpN2p2a0pRMDk4TGJCQWIyUG9hYl9mTldvRVBacnY5?oc=5",
"source":"Google News: ethereum",
"published":1796027160,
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
"title":"Liquid L-BTC Peg-Outs: Supply Shrinks 43% Amid Redemptions - Bitcoin Foundation",
"link":"https://news.google.com/rss/articles/CBMiqwFBVV95cUxOVHpSNzllY21kaGFJQ3l1ZlhBYTR6OGlSNlIwX3NWckExNXNPaC0zQUlOZy1NUzJzY3NVU0NiM3pjcE9jQW5fanUtak83QmFwS3c4aGNiWXc3dHVMMEM3enpBN2hVME02WUh5QU4wQzNheDd5enVOcHZkU250RGs0cTBCbFdhNk01bzZ4c3Z0N1ZjZmNOcEVNRFNGV29NZ0NhZ0JodHMtV3B4VkE?oc=5",
"source":"Google News: bitcoin",
"published":1796027126,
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
"title":"Nvidia Stock Price Outlook Ahead of Jensen Huang’s Senate Hearing This Week - CoinGape",
"link":"https://news.google.com/rss/articles/CBMipwFBVV95cUxOdGczRTNRRi1zTHVhM2RGUk5oS0lqWkQ3VDFFeGxxRTB6UHY4X21EdF9OWFZvRFNOVTg4QXMxS0w5TGgwa3V0cWtNY2JGWFgwWWI0TmpKV1ZXOVZnTGFoTHpIeWMtcS1JRS1JTV95SEZqSnBmc1UwSkFvam5xV2JNcDRyYVJtSEY1dnM0bGl5VDRnZXBvdmctUWdHQm1jNHM3VTFSVGJ5Zw?oc=5",
"source":"Google News: Nvidia",
"published":1796027113,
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
"title":"Ethereum Classic weekly forecast: Resistance near the 20-day average caps recovery attempts - Traders Union",
"link":"https://news.google.com/rss/articles/CBMipgFBVV95cUxPYWp1S3RMWGZrSDBBb0tXR1hGb0N4VzJ5VkgyQ3AxNXRRb1pGb2NBRGF2a281SkJRQ3dKYzdBemZtN0p2b1ZTanlZcU5ZZS1zSFFDUkVwQld4NjVQSnhvbnlsSnZCV3NOalZYVTFQSmwtOUhVTE5wQU5sMXRWUlluelBfTDJFQldYNFNyNGhfeDRxTC1iMjlwZndLSWtEemI0RHMzWDV3?oc=5",
"source":"Google News: ethereum",
"published":1796026438,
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
"title":"Russia Crypto Sanctions: Has The A7 Network Adapted To US Sanctions? - Coinpedia",
"link":"https://news.google.com/rss/articles/CBMinwFBVV95cUxPOVpYMUIxdjgxdGZfbnlTUUlSbG1fWVVEQnNqbTdub0dRT041UjF0eWZvRC1rbEpOTlh1T19qeURlcm5SLW1UUTFCdFUwRUwtYW1kUXZZYTh4ZzJyODM4dGFWeG11RVdKZWtTZmc4eGplYVJEZUFmbWhzaVVSTHFXYmNtTk1WcElFTGF4N0g3WllKdTEyNVpVS19XNzh3MG_SAZ8BQVVfeXFMTzlaWDFCMXY4MXRmX255U1FJUmxtX1lVREJzam03bm9HUU9ONVIxdHlmb0Qta2xKTk5YdU9fanlEZXJuUi1tVFExQnRVMEVMLWFtZFF2WWE4eGcycjgzOHRhVnhtdUVXSmVrU2ZnOHhqZWFSRGVBZm1oc2lVUkxxV2JjbU5NVnBJRUxheDdIN1pZSnUxMjVaVUtfVzc4dzBv?oc=5",
"source":"Google News: crypto regulation",
"published":1796026359,
"score":-0.834,
"coins":[],
"count":1,
"sources":[
"Google News: crypto regulation"
],
"macro":false,
"big":false
},
{
"title":"Fed Rate Hike December 2026: What It Means for Stocks, AI and Bitcoin Into 2027 - Investing.com",
"link":"https://news.google.com/rss/articles/CBMivwFBVV95cUxQbDVOVUZ5OWFiS214a3g1RkZ5bzc3UlFLWkoycjU2WW5jRWZLemZwOGFVYzBSZHJPMlJSdEsxU0lBd0JUS0N4R1k4azhnVE9JSldrNWM0djBkZEFOdVlHMUFxdlNERWkyT09jWXRYelozRlpQOGFaSkI2SDRSUmJycndRbzhjUE85NFFDeGxEZENUeHlENnVFemJZdDRIUmh0TmltVUpuNVRDNFRUYTJzTGI2MW5SRk9GaktpT245MA?oc=5",
"source":"Google News: Fed rate",
"published":1796025499,
"score":-0.834,
"coins":[
"BTC"
],
"count":1,
"sources":[
"Google News: Fed rate"
],
"macro":true,
"big":true
},
{
"title":"Ethereum price prediction: Can buyers reclaim $1,850 before Fed meeting? - Traders Union",
"link":"https://news.google.com/rss/articles/CBMimAFBVV95cUxNYmhNTFZ2MURTUWQwb250VUdfcVoyRHMwMV9hZEhUSVR3WGJNSlZOb0lPUk93VElMaEhncFdGMi1HYTdkdmFxcVJxcWcyR0pBVHdfUHpXWnZ5ay1wVkYtT0o0RUQ5LW9zZjloRmNWUTc5SkV0X0dkb253dlhfRmR3Nnl0Y0J2bE91OFphcWQ1ZGU2Y1JVU0tYVw?oc=5",
"source":"Google News: ethereum",
"published":1796025383,
"score":0.0,
"coins":[
"ETH"
],
"count":1,
"sources":[
"Google News: ethereum"
],
"macro":true,
"big":false
},
{
"title":"Capital B Buys 7 More Bitcoin, Raising Total Holdings to 3,561 BTC - bloomingbit",
"link":"https://news.google.com/rss/articles/CBMiVEFVX3lxTE9UM0ZUQXVIU3ZqWFpRVy05bzdNc0w4OUN5U2MzLXdsRVhzZDB4cXB1SVJQRmxhZGVNUzloSk1VREdDVnZEUzJqRTh4X3hwNEVSMF9haA?oc=5",
"source":"Google News: bitcoin",
"published":1796025360,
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
"title":"Bitcoin Recovers to $60,000 but Buyers Vanish… 7.7 Trillion Won Flees ETFs - BigGo Finance",
"link":"https://news.google.com/rss/articles/CBMidkFVX3lxTFAtTnZidGROcnNET0dlVkt1QWtJdVZFMFRRMU9TbTRlZVZnbndqTXhtWTQ4LXJzb3ZhYnV3YXIzVXVSbUxqbWNNSEhKRWRfZnpRUldmcGNOUzJuTl8yTFVHMVJ4V29qajVjWDY0cFA3WHVBWUVLbnc?oc=5",
"source":"Google News: bitcoin",
"published":1796025360,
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
"title":"Caught Between Tariffs and Energy Costs, Richard Koo Says Fed Rate Hikes Can Only Be \"Slower and Longer\" - BigGo Finance",
"link":"https://news.google.com/rss/articles/CBMidkFVX3lxTE9VZmZ2dTZST0tLa1dhbDN2YTZFelA3eWZaN1lZdUxlUTdNSERUNzlCRGlpaVAxamlTVlpiREhuNGk5eThtajFhaWZaNFJJY3BXY0wyX1Nyc1R4UlExTjBiSExyc2VwMm53bjltaVMwMlZlYm14RUE?oc=5",
"source":"Google News: Fed rate",
"published":1796025360,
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
"title":"Gold edges higher but remains on track for third straight monthly loss - Investing.com",
"link":"https://news.google.com/rss/articles/CBMixwFBVV95cUxPekJtWGQ4Tmc1Y1plWklxTlQ2V2FTQlpUYlpTcG83dWtzV0k0Z1k5Qkl2SEZaREFkb1ZRMWMzNzBDcXlkOTBaSEdwS2pGNnJYN3NWekpWN1hDLU53ci1yR2k5OHZYMVNHT2lwQ1ZKVko2R2dPYkQxMVRMUUNtY2p5WW1ib3NjNnhQUGJfVDJJYkpLbHFqLUY2NThsblBUQVVUbEhYeDFQMkpkLVZJSjFKZmplNUxJUXQtOFBBeW13NVJsaTR0WmlF?oc=5",
"source":"Google News: Fed rate",
"published":1796025250,
"score":-0.221,
"coins":[],
"count":1,
"sources":[
"Google News: Fed rate"
],
"macro":false,
"big":false
},
{
"title":"598.5 BTC From Liquid’s September Hack Moves Again",
"link":"https://thedefiant.io/news/hacks/598-5-btc-from-liquid-s-september-hack-moves-again",
"source":"The Defiant",
"published":1796024967,
"score":-0.848,
"coins":[
"BTC"
],
"count":1,
"sources":[
"The Defiant"
],
"macro":false,
"big":true
},
{
"title":"Anthropic's IPO Was Supposed to Boost the AI Trade. Nvidia's Rebound Did Instead. Here's What I'm Doing With ANT. - The Motley Fool",
"link":"https://news.google.com/rss/articles/CBMi6AFBVV95cUxQR3AyUVB5aXhCTS1pNEJTR2pIeXZrdE10ek1GLVFYYnRZbXJtR2M2Zm0yLUdwWl9ad1BGT3k2clRNSlN1UTZqbmhLbFptNGhJLWRKWENNUFZQbTYwdnVWajJlT3cyaE9rNkFaMXIwNjlGTUJZci11OUJaLW1aSG5iY1NNUG0zUGIyVlY0dlRzMEY1OWZZSGZpc090bW1ENUVPa0JUVm1abmFBeHNWVTJJcWpPdHZjVjV0R0lDZzhNaDl5aFBGRnFfanVTODkzNmM5cVlKRnFja21ha1hzQU9ObllEc05IUEF0?oc=5",
"source":"Google News: Nvidia",
"published":1796024822,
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
"title":"Bitcoin treasury firm Capital B buys more BTC despite €117M in unrealized losses - Crypto News",
"link":"https://news.google.com/rss/articles/CBMid0FVX3lxTE12ZWVkN1JWSTJuZC1JNmxVSTRmbWVwZnhrSVktYmlhVkoySnNsOER0R1BESDJiT2V4WHhLM1NkYkgyd3Z3UUxsQTFjVkR1N19acUtZbkxsNWE0RGNBSVJaRC15TVFfX1NMejNSU2xEcmlCanpMZHI0?oc=5",
"source":"Google News: bitcoin",
"published":1796024820,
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
"title":"Bitcoin Braces for a Big Week: Jobs Data, Nvidia Drama, and the Fed in Focus - CryptoPotato",
"link":"https://news.google.com/rss/articles/CBMioAFBVV95cUxQSUpPbmR2cjZzXzZPUl9XNWwwLVQxSUhPYThuUzNKcThmLXRCX0dwVTI5RUVQbjRnYzY2V2JRS3pzLWtpWmhIeTZQNjJNZGtRNFJNWVlNU1lPNWlLbUs1WHF2OTZvQlJUQlhNbDlLQlBUVHIwNDV4RnRxa1ZzZzRCWE1LTVZ1WWEyRUs1Sk1DUjZCVzlBcnpJdS1BMUp2YzUt?oc=5",
"source":"Google News: bitcoin",
"published":1796024820,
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
"title":"US Fed enters quiet period as policymakers see inflation broadening - The National",
"link":"https://news.google.com/rss/articles/CBMixwFBVV95cUxPdzlPUHF5bHAyM3ZnXzVlb2sxU1BmQzRpTmJ2TDVSM29zdll6VVpscFdWYkhXSXNKdmh3U0NSM3V1b0ZsVUpOZFo4U1FyMmtyTnpZeEtWZFJrUzQ2Ukc2d0xtZmZ1UlZPMURqTHRWMEdXMTRTZmczZ2cxOFA3NFRnNmhnYXFkMFNFYWhDMjRNSEdMdk9UWWdvX005bFhCbjVZX0NJX01taDUzc1BUa3JLcVhjbVo5TjVvMmF4M0ZuY1lhaGk0clhN?oc=5",
"source":"Google News: Fed rate",
"published":1796024458,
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
"title":"Ethereum Price Prediction: Will ETH Aim at $2K or Dump Toward $1.5K This Week? - CryptoRank",
"link":"https://news.google.com/rss/articles/CBMisgFBVV95cUxOZEIxWE53NlFJNTNpbkJwMTIwWkU1cTRUcno0NjM2YzFXMVdZMU9lclY2WEZxSnpoZzBhQV96bFlHMkwwNks4Qmh0VDVjX2ZMLXVPMlBhVjBNSnJja2dxZmFzQUREY2ZRanhPSVlXMGZmSWhvSEpSbEJNejhJZzBKeHo4a3NjN2pQREJsVTVreTFIOXU1VnpqNUtfMjVhT0oxN3JxWU1PUlg2WFV5T2RMUmZB?oc=5",
"source":"Google News: ethereum",
"published":1796023471,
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
"title":"'Big Short' Investor Steve Eisman Reveals That He Owns A 'Token Amount' Of Bitcoin – But Says Crypto Has ‘No Thesis’ - TradingView",
"link":"https://news.google.com/rss/articles/CBMi_gFBVV95cUxNQ3p6ckc0ZlVhc2FXMlVaYi1hUkJSd0xtam1jYVZaZkl4QU9kbWlPRHRXSFU1WElTQ2t1bnZmZlEwOXVxTnpLUEptb1dlb3FaMDRPWW5SeHVndGJMb21ZS0dPYURzOEFXenRnNDdPU2hXYmhMNy1MZXp4aEVxbktONFg2aWVtcW90VmtCb0thTWhiTThDMWw2eHdZdEYtdWxQUFM0WUJDWXBYRkFsa2pnbkhkLVA5UW1RTkM5aG9lME9hUHM4UDY2UDFTaXZXM3Y4emhIQkNPTG5CYWZEeWFGZW9lclBJX3hFeHRQYTVtRm1IV3hTTXlIRHpGQXdkdw?oc=5",
"source":"Google News: bitcoin",
"published":1796023440,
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
"title":"A Solana update can cut off one supply feed while servers still look healthy",
"link":"https://cryptoslate.com/a-solana-update-can-cut-off-one-supply-feed-while-servers-still-look-healthy/",
"source":"CryptoSlate",
"published":1796023206,
"score":0.0,
"coins":[
"SOL"
],
"count":1,
"sources":[
"CryptoSlate"
],
"macro":false,
"big":false
},
{
"title":"Bitcoin Price Forecast: Can BTC find direction after eight consecutive weeks of losses? - www.tmgm.com",
"link":"https://news.google.com/rss/articles/CBMi6gFBVV95cUxPTElXb0cwcF8xREdDSE5MRGV5QzZ1VFhta3hGa3Z3YnFNeU1WbXNwclR3NkMtMlEtU0EwUFRzOTlNZUlyUlY3VS1pM0p2N0pWZ25rTWV5OGpmdU53akgtX2pBeXN0UWVfcV9qN01QWWtEUDlKbnVGX1hjYWtjNUNXWWRhUVhKc1htS2JSclA3OHJ3azZUOWliYTdkWGw3R0pucWpNR3ZheDkzeDlab0ROLW9FTWhMX01BdDUzMjRWbnBqQmQzdl9tcnJWNjhkY2pobHljdkxPQ2hDaVdjNjl2T3hnb29MT3ZpRHc?oc=5",
"source":"Google News: bitcoin",
"published":1796022765,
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
"title":"Bitcoin Vulnerable to AI Attacks? Cathie Wood Says It Is Faring Better Than Banks, Calls It an 'Anti-Fragile’ Asset - Benzinga",
"link":"https://news.google.com/rss/articles/CBMirAFBVV95cUxNS1I0dzhHQ2FiU1ZKa2FmaURIemVGZ2haQWJsdjFaREkySklQcjA3VXllT2hBNG1aYUdDd0twb0t2NGNpSEZvbHUyVHJHZ3o5Z1FWSEplbkFqRWhSaWVSWTE5bjlFZHl6OWJfa0w0eFNtQmsxWTVvX2ppMXc5VGhmcWlBeXJ6aWotYXgtbWgyODZSMUYzdXVxQjdld3BJdFJhSktLYjNiVDZaQ0J4?oc=5",
"source":"Google News: bitcoin",
"published":1796022433,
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
"title":"USD/JPY Weekly Outlook: Fed Hikes, AI Volatility and a Sleeping Yen - Investing.com UK",
"link":"https://news.google.com/rss/articles/CBMirAFBVV95cUxQbXA5dTEyTGlMaTZXZTZPcFlYRnNFM2dxQTZmM3JlVnYwUEJzdEU5ZUowREhMdnBHUWxlWm5fZXJhbDFINWJyQ0ZTTzRQTGtLdXdraXZqYjNab2lObkhQU0c5dEJmcDhOQ015a182MG1EcEdXU1Z4OVFPZUt5RzVNdE51eG03djdES2J5YTFpeUR6WjBLekNKeldxYVBUenB6NGFZS2U4b3NvSnlq?oc=5",
"source":"Google News: Fed rate",
"published":1796022360,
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
"title":"Nvidia's Biggest Stock Holding Isn't a Chipmaker. With Jensen Huang Back, That Bet Looks Even Bigger. (SPCX) - The Motley Fool",
"link":"https://news.google.com/rss/articles/CBMi3AFBVV95cUxPYnFiLXhvQS1DWVlVbkVBaFg0TnNINWlQUlBKel9NLWZmNjhoeFpac3ZQUWRfLTBYX2E1UlJMY2FZR2p5NDVmbEVxcDZOeWxKMGE0Qk40U3haMVlEVWdjV0pmRHlGYVRGemh6dW9YQlBpcXQyNWtHMGhRU3Q1Ry1hTEdQdXNrbUNtdlVnZ3dFZGloTnZCZE9BMVRXVWtYRU9KZzdYaEdpVnRfNWlRMUlRX25FbldEQUdqSXowc2FuSVhjYmphWElqTjVZcTNHQjd5LTVBRFZfaU9veEx1?oc=5",
"source":"Google News: Nvidia",
"published":1796022302,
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
"title":"Toss Bank Completes USDC Inter-Institutional Transfer Proof of Concept with SC Group's Zodia Markets - BigGo Finance",
"link":"https://news.google.com/rss/articles/CBMidkFVX3lxTE5tSHV0ZmpPOWNFcWJmWG5aOHBOTjhZSW9YTTl6ZVVJaG41TW5RSm9JNGxEQjhVV0VTZzhrbl93RGRmVi1ZYlFzTlNQVXNCU0NKVElGUDc5aUJTWTFIUllhdVJGeXZBdWJJX3pUM0YyZWdSTGkxN0E?oc=5",
"source":"Google News: ethereum",
"published":1796022300,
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
"title":"US dollar nears 20-month high, supported by AI stocks - IDNFinancials",
"link":"https://news.google.com/rss/articles/CBMimAFBVV95cUxNdnUwYjRKNGhudnQwSkhXaWxORTJNTlVMNFZLanpSYlBTbFl4VnpqQnJBQ1U2Rklncmthc204ZGNvU3Rpd2xvc2VNcU9rdmZpMjJ5RUVuRGlybDRkMlFDVnhycWlyM0FqaXk2NnlETzIyQnFFOFAwLXlUX01FSkpGRzhVVTZqMDZHZ21YYUZqYW9YX21rRGdmYw?oc=5",
"source":"Google News: Fed rate",
"published":1796022000,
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
"title":"South Korea Digital Asset Basic Act Faces Growing Ruling-Party Rift Over Exchange Ownership Caps - bloomingbit",
"link":"https://news.google.com/rss/articles/CBMiVEFVX3lxTE9NSHpoYTRoV0toTENVd0tQX0ljUTlPdEdoWEdfU0tSWXNfN1hlZ0k3Uko0OXdnak1Ib3B4QTAtOTE2N3pQcmFRRHRrSXFqVE5BcTVhbA?oc=5",
"source":"Google News: crypto regulation",
"published":1796021956,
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
"title":"Bitcoin Price Forecast: BTC struggles to find direction after eight-week losing streak - FXStreet",
"link":"https://news.google.com/rss/articles/CBMi3gFBVV95cUxNMFhlR1M0RUxhdmNwM2p3Q0dCdE1GQ3NlMTNqX2RHWGgzZXQ0amlXWnd4cWwyTE8xU2l2WWdrOGYzU0FwX1JERG1OUTkxRTMyZDR2QVlzaHRNNEZqOGhBd2k1SDB5UWRLUG5tQnU1N21oVVF6T1BuYnFBWlJZU1FnckVfdjl6VTlaUENGbnVSc1Zrb3dTelViVHpmRzdPVHVqT3hpVjBuUmR0Ym44bV9nMnV1X2twZTZrcEJ4TndWUDBFVkNNVkh6NUd0b2hBUkpvU3kxV2w4STRhbThSd0E?oc=5",
"source":"Google News: bitcoin",
"published":1796021706,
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
"title":"Today’s Refinance Mortgage Rates | Rates Chart - NerdWallet",
"link":"https://news.google.com/rss/articles/CBMidkFVX3lxTE5fWlF1X1h3N25UOUQ2SXphbHpiZXlHb1l4eWdZOFhvT1FkTkNFNXVtc1pOVWhPRGNoYlJzcU1yZVp6NU83VUtoY3kzODItcDFIRWIta241QVFiNUc3dkdwOV9ydDlHWHhBWnBkeTlMQzlJM3YzY3c?oc=5",
"source":"Google News: Fed rate",
"published":1796021647,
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
"title":"Dollar hovers near 20-month high on AI rally, hawkish Fed bets - Yahoo Finance",
"link":"https://news.google.com/rss/articles/CBMinAFBVV95cUxOXzB3WG1kMXV1T045QjIxRzc3WUxkcUREeWRXSXE3NWJUZ1YxYXZqYjdZVkxLRXh0bDRPUFh0T1p1T0RDejQwZXFkeUE5NGxSeXo4X0ZvUEUzODZTRXdsZ1ZHV29iUjlWdzk0b3M4OUdhb1RNUzExd2xEWnlRY0ptbUR5ckp6eHkzRDI5WUdwY1k4bkpQNDlNeGI3dVk?oc=5",
"source":"Google News: Fed rate",
"published":1796021220,
"score":0.149,
"coins":[],
"count":1,
"sources":[
"Google News: Fed rate"
],
"macro":true,
"big":false
},
{
"title":"Bank of Japan flags monthly core inflation could exceed 3% in 2027, raising rate hike expectations",
"link":"https://www.cnbc.com/2026/11/30/japan-inflation-boj-kazuo-ueda.html",
"source":"CNBC Markets",
"published":1796020994,
"score":-0.664,
"coins":[],
"count":1,
"sources":[
"CNBC Markets"
],
"macro":true,
"big":true
},
{
"title":"Chainlink Set to End CCIP Support for 11 Blockchains",
"link":"https://thedefiant.io/news/infrastructure/chainlink-set-to-end-ccip-support-for-11-blockchains",
"source":"The Defiant",
"published":1796020923,
"score":0.052,
"coins":[],
"count":1,
"sources":[
"The Defiant"
],
"macro":false,
"big":false
},
{
"title":"Bitcoin Reclaims $60,000 as 56% of Supply Sits Underwater and ETF Outflows Hit Record $5.78 Billion - BigGo Finance",
"link":"https://news.google.com/rss/articles/CBMidkFVX3lxTFBmc1ZqTnAtczZmZjAxRW1Fa0g1X0l0eElWcnFJazItQzZWbnVaTF81LU54RFltb2trUXlScWc2M3RBRkdJdzNmOGlISndKR05CN3RlWXNpOVVxX0gxNTZfX21MWUZzY0ZFT2JDUWdoc05VNmNoVXc?oc=5",
"source":"Google News: bitcoin",
"published":1796020500,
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
"title":"Jensen Huang's Comeback Proves Nvidia's Biggest Strength Is Also Its Biggest Risk - Yahoo Finance",
"link":"https://news.google.com/rss/articles/CBMipAFBVV95cUxQVlhHQklfYlJmSGJSYVVQR3pfMmxFY2t5alNmN1RqYzEwOVNRamZ6bUVDYXhJWXpuSWRCNzc2bDBzZzBqMC1nNUNHWnNKUUI0NjhmcVdRcFFYRFo2bmZlSVBPSTJXdi1pcDF1bDdKSXM1NnBKWXh6Y0NJZUZJWEkxTFNkTVdXd0RWUmxEM2h6ZWp6WnBtdzRwZmZKekZKMGdJQ3MyYg?oc=5",
"source":"Google News: Nvidia",
"published":1796020500,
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
"title":"Bitcoin steadies above $60k but set for deep November losses - Investing.com",
"link":"https://news.google.com/rss/articles/CBMiugFBVV95cUxPZTQ1cTdBdGs4QlhVSkVHWkMtNDVjZFZKTkdwN2tzakdaYzdnWVRaamdkMlk5NWFEdTZJakRFX0x1TldFLXdIQ0xpcDdVTk1xb3hhcmYtTjVleG5tQklrMGxMSUloYXVMWmloeXpuU0ZFMFgtWHZpaUdyZ1NyM2hMcjdFUGp6WV9Ra3NfbVpoN0FUU1BjeWxpbExHcDN2b0pXX2xxVEdoNXRoVWUxLUhpQk5UUUczR0VsU3c?oc=5",
"source":"Google News: bitcoin",
"published":1796020425,
"score":-0.409,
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
"title":"Bitcoin’s AI Security Debate Heats Up: Cathie Wood Backs ‘Anti-Fragile’ Thesis As Hackers Target Crypto Infrastructure - Yahoo Finance",
"link":"https://news.google.com/rss/articles/CBMingFBVV95cUxQcmpYMnVIcE93MF8ycE1rUjcxWnRiNFZrVVZTUGJNajdJSy1kcGMtcWRsVWpmaUhPSjZCQkMwVlJTY2w5S3dfWGNveUhpVUE0SFREWUxLYjV0Wjk4c2RUeW5Rb1ZoZmRLV3Z0djVkRWtaNldOLWlRMmwzSV9OSVNzSEM3bVFVOVRPWGdJMjd6UUZoZ0lmRGFXaGYxX3UtUQ?oc=5",
"source":"Google News: bitcoin",
"published":1796020320,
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
"title":"Rep. Ro Khanna says, ‘absolutely not,’ to knowing about Nvidia CEO Huang’s affair before Nvidia stock sale involving family trust - شبكة تواصل الإخبارية",
"link":"https://news.google.com/rss/articles/CBMiU0FVX3lxTE1HM2dHMnp4X21sQjY4bzljNTRHX2FLanNRR3prX0lGVGFvZ2hPR1NDWGNWTG8zb2NLekItQ2R5eXI2Rk8zTnlXMjlWbS1zY1BVWWUw?oc=5",
"source":"Google News: Nvidia",
"published":1796020008,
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
"title":"Chainlink Drops Support for 11 Blockchains Today. What Went Wrong?",
"link":"https://bitcoinist.com/chainlink-ccip-11-blockchains/",
"source":"Bitcoinist",
"published":1796019833,
"score":-0.38,
"coins":[],
"count":1,
"sources":[
"Bitcoinist"
],
"macro":false,
"big":false
},
{
"title":"MiCA Compliance Deadline: After 1 July 2026 Plan - Global Advisory Experts",
"link":"https://news.google.com/rss/articles/CBMilwFBVV95cUxPdGVKQjk4VU1VV3hYUFYxZm5aZVFWNThFLTd1SmpsbkM4dWFYbnJtT1ZiVzA2NHRpU3hTck9HM2xwYUU2bjgzY2MwMnh0VDItUERKeXJGVWVxalRKN2NFWS1wdkJwZk4wc095SkR6SHVhY01DNTV2YVZaLU1pSWxYX01WOU9Ea1hobzNQMXpoZTVPd0FjZ200?oc=5",
"source":"Google News: crypto regulation",
"published":1796019604,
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
"title":"Binance’s emergency fund adds 500 million USDC as 7,500 BTC moves out - CryptoSlate",
"link":"https://news.google.com/rss/articles/CBMilwFBVV95cUxQYmJTTFBXczhTLUVHZllFNDhXVTQ1b2lDSHRvQkhWNndYcFp5aDhIdFZ1Ti1wLTJpZ2lKT2tXN0xNN2hwRUo1NFZ0LUhoaW81Qk4zTkRSV29Oc2l1b1NYZ1BBOFN3YVVUX0xrbFZ0R04zaXFvSmZ1eEUwX3BQaHFpRHI0ZjQxeXQ4ZXlZbERPZjZTR3RYcDRR?oc=5",
"source":"Google News: ethereum",
"published":1796019600,
"score":0.0,
"coins":[
"BTC"
],
"count":2,
"sources":[
"CryptoSlate",
"Google News: ethereum"
],
"macro":false,
"big":false
},
{
"title":"What Is the Federal Funds Rate? Corridor, IORB & Simulator - MLQ.ai",
"link":"https://news.google.com/rss/articles/CBMiVkFVX3lxTE4wVk5MRFpJZEFlZ1FlMHZ5T0J4eVlsVjJYMjdjcDJoU3FCTmpWU2JhSzNNVUpkRlVBTkthNzhjNWM0bjg4TG1SWHdpV0tBNjl6M0dyNUFn?oc=5",
"source":"Google News: Fed rate",
"published":1796019566,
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
"title":"Jensen Huang’s Congress Hearings, Reports From Marvell And Salesforce To Keep AI Investors Busy This Week - Yahoo Finance",
"link":"https://news.google.com/rss/articles/CBMipAFBVV95cUxOUmpNbjJzNUpaZGpZLUd6YzJoSmp6OFljbGZ6RUgtUF9mOHExcUlycTJTRUQzblpuakc0aFRHSlo5dnZ1UmlqTGxvTGxTb1BwdEpaVThzM2p1SnBHejg0Ty1manVCb0hVTExmVVZNZ2xjeW5SVTdJQWhPbHluNGc4MGpJaFRqSVBDa0hhcllER0dKVXQ1cjNaQUQ0aGpwendDVWJVbw?oc=5",
"source":"Google News: Nvidia",
"published":1796019300,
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
"title":"Ethereum posts upward price move while overbought conditions may cap further gains - Traders Union",
"link":"https://news.google.com/rss/articles/CBMipgFBVV95cUxPam1tWTdzNU9rMVhrdWxiY2JYM3cwMUh5ZFpJR09iT3FKQi1Zd213SzJFRUVjbHdBaDZ4cGh4SlNfVEdZS01WUnBxa1hmVlZpemVLU2xNWlhvaFM1MFFmbDAtWTlUNllCVFZUNnBDSGZGMUpZOHk3bUtKOUxzeWRxbXZ5TlJORENneF9udEkwTWFHbWhoejdTMjZHcFd3M0kwRUoyQXBn?oc=5",
"source":"Google News: ethereum",
"published":1796019143,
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
"title":"Trump Media Faces $883.5 Million Test of Its Bitcoin Treasury Strategy",
"link":"https://bitcoinist.com/trump-media-bitcoin-treasury-debt-test/",
"source":"Bitcoinist",
"published":1796019093,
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
"title":"Here’s what happened in crypto today",
"link":"https://cointelegraph.com/news/what-happened-in-crypto-today?utm_source=rss_feed&utm_medium=rss&utm_campaign=rss_partner_inbound",
"source":"Cointelegraph",
"published":1796018400,
"score":0.0,
"coins":[
"BTC"
],
"count":1,
"sources":[
"Cointelegraph"
],
"macro":false,
"big":false
},
{
"title":"BlackRock’s ETF Sell-Off Could Be Keeping Bitcoin Price Below $60,000 - BeInCrypto",
"link":"https://news.google.com/rss/articles/CBMigAFBVV95cUxOZHBRZjJZcWhvNUNkWjZqQ1Q0UnZCRnE2OVBpa2RicG9nTXZaYlF2eDhLUmZXT1NjWkFURDdpdzBDbU9BQlJKREk3Y0dUN1oyeEhYX2dBSmtpSEFtWDRlblNEc0JEX013V2YweEhqS3gyYXJYakttcGU2M08wS0hfSg?oc=5",
"source":"Google News: bitcoin",
"published":1796018400,
"score":-0.809,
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
"title":"Switzerland picks 57 crypto tax partners for 2028 - CoinGeek",
"link":"https://news.google.com/rss/articles/CBMie0FVX3lxTE5Mb2NGbTk1NGVXS0lVUm9LQnQyNVlVckV6LUhRRzVNM2J2UWRBckdiU0MxYS03VHAwNVItdHBQN21TemRVNnFHOTlZdTJUYnZFSllvWi1CZGdBU1BrR2ktQmROS1FGdS0xY2FBazdBOGZVZGpldlZ4bFR3QQ?oc=5",
"source":"Google News: crypto regulation",
"published":1796018400,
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
"title":"Bonanza Factory Signs MOU With Police University's Financial Crime Analysis Center on AML, Fraud Prevention - bloomingbit",
"link":"https://news.google.com/rss/articles/CBMiVEFVX3lxTE5TcXlFbzRvYWFMako4WW1GaS1MeFFZVTR3U2pkdGtEWENHR1ZnTkxKVjRuNVMtbDhndGZDSTN1cE9yZ0g2OGpSa1FvVmtNUXhTb2doQQ?oc=5",
"source":"Google News: crypto regulation",
"published":1796018202,
"score":-0.905,
"coins":[],
"count":1,
"sources":[
"Google News: crypto regulation"
],
"macro":false,
"big":false
},
{
"title":"Affirm: Fed Rate Hikes Are A Headwind, Not A DealBreaker (NASDAQ:AFRM) - Seeking Alpha",
"link":"https://news.google.com/rss/articles/CBMimAFBVV95cUxNdk54RFF4OFY1QktxYUJTeU83bVRhVnRrVXdzR2tacUVFekVXMkdmdFFmd3dzdlJHWXRVNEwwMGMtZW5CdFZsNGU2STVHZ3N5Wk9MTlNoV2FwNmdWcmJvc25fN2lfcTJubnJ6NzNyVGZoVzUxSThiWDVvcVo5V3Z4bUxrRDlBSFkwYk9Nam9iMHo5SkFaNm1NQg?oc=5",
"source":"Google News: Fed rate",
"published":1796018164,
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
"title":"Strive's Matt Cole Teases Bitcoin Treasury News With Cryptic Chart Post - BigGo Finance",
"link":"https://news.google.com/rss/articles/CBMidkFVX3lxTE95eFJqTHdLTzRBT2NvNFhxZXp4WkdFMVdMdFpSOHBBbFR6bWk0ZFdVS0FZMF9LOE9IMVQ0bzZsX2NlS3BKUU5Wd05ZOHA4UXNvVmI2X0lMV2FkZGRLOU9CNVNFMHd0cWEzWkMtcmpwbmtJb3Q1R1E?oc=5",
"source":"Google News: bitcoin",
"published":1796018160,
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
"title":"Bitcoin price reclaims $60K as analyst eyes $72K rally while 56% of supply remains underwater - Crypto News",
"link":"https://news.google.com/rss/articles/CBMiekFVX3lxTFBMcFVKQ3BYaXJINlhkZ1prTmZyYzliRThESmc4UTVqcElJMkpTZkIwYVVZazd4bW1iaTd3ci1yRThEaW9XWE5ocDhyYnI5Y29ULUk0ZEFSOXVJUFRTTEZjbE1TY0tYelI3THJPaXRPR0RLZWxJUVB6MDJn?oc=5",
"source":"Google News: bitcoin",
"published":1796017920,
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
"title":"OCBC to raise 360 Account interest rate to up to 5.25% from Dec 1 - CNA",
"link":"https://news.google.com/rss/articles/CBMiowFBVV95cUxNVWpaMGprVWsxR2l3MzNna1FaUU10NlBtNG5sRE93QV9JdjZHOUstcjRUQUFvdF9hcE05cDU1OHFFSVNaQkltV3BLc3NqZ1FFbm5hRFU3SVEyY3RrWnNQZUdtNE5MMnVqMWx1OWFHR0VRVl9lLXBjVWlGbmNocmUtd3dVUlVuX3J6T3ZDRm5GaEphZzltQlpuSnVOa1BVWnRRYnJr?oc=5",
"source":"Google News: Fed rate",
"published":1796017800,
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
"title":"Ethereum futures volume doubles in 24 hours des... - Pluang",
"link":"https://news.google.com/rss/articles/CBMijAFBVV95cUxOX0VsY2ZaOUwxaVR6OGU5aGJWSGcxRE9UYmxJY2RTWGlNRGZpTEkteTBvaHA0ZWZ0Z0JkZzBOTlBuaTRnQWlZT2RIR3prMXlkNHozbjJaUHZSYWJKMFNRZVRDSnk1MGVFS0ZzZW14aUk5bG5GdDZqckRxV1pjWmlLNjI1YWF3OGFFN0JhRw?oc=5",
"source":"Google News: ethereum",
"published":1796017528,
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
"title":"Cake Wallet launches Kelex for direct Monero-Bi... - Pluang",
"link":"https://news.google.com/rss/articles/CBMikwFBVV95cUxQd1EtYVpzS0EyQjM3bFdtdG1nYmF4MHhURng1VWJOX2lRZzV1Um15WXUyS0M4blo0aWJNSlJtaldfbnBSeGdneUV0Q0R4OWZDUzYyVThOY1lqNF9KWjRlQWZoTzdvSlRJNXdTdU5Bd2o3WUFsb2tFOFdNM01yS1FQSkJoZmhQakg0V0dfdVc4QnRkeFU?oc=5",
"source":"Google News: ethereum",
"published":1796017528,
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
"title":"Bank of Japan’s Ueda Signals Possible December Rate Hike",
"link":"https://thedefiant.io/news/markets/bank-of-japan-s-ueda-signals-possible-december-rate-hike",
"source":"The Defiant",
"published":1796017377,
"score":-0.664,
"coins":[],
"count":1,
"sources":[
"The Defiant"
],
"macro":true,
"big":true
},
{
"title":"Bitcoin ETFs bleed $1.64 billion in a week as November outflows set a record - TradingView",
"link":"https://news.google.com/rss/articles/CBMi1wFBVV95cUxOYUhUSHEzM0hhaGN6dXBrX2FxS0QxZkZjTGh1RnhuYUEwUGMyM3ZFV0Q5Uk83SkdYUHYwQUZHWjRsVmxQVE8yQzBidlBOdEp3ZWFpdDVDLUswWFhIRGlVMmRSM0RJZTdyVGxwd1F2S0NiQ2UzdHdEZkY1WnVuY0tGUE1JNmVSVDBsUFlselE2elo3ZFZ0TU5IUlRzZlBraHl5dVBpWHFQLWs1TkhzRUJsNUVqV1RCRFhBRXNyOHBSSDVzcTRDV1IyR2p6Sk1XdGM0OVRWc2xraw?oc=5",
"source":"Google News: bitcoin",
"published":1796017348,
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
"title":"Morning Bid: Mr Huang goes to Washington - Reuters",
"link":"https://news.google.com/rss/articles/CBMigwFBVV95cUxOdjRHNmVIUUlGVmJ2Rm1heTI2Mk5aNEwxQVFFZUgzREpjNVpmRW52WlRTTDVBMXFnWmViaHZvcm9VN1ZtN21FSlhBZUVTTUxSLWRRN1pHR01HUzVBalRSa2h1bDBxX296dUlYN0JtUWVKNXpCZjJJWmwtMHlObjdDZkxIQQ?oc=5",
"source":"Google News: Nvidia",
"published":1796016660,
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
"title":"Gold price heads for third monthly fall as Fed hike bets swamp war fears - Startup Fortune",
"link":"https://news.google.com/rss/articles/CBMiogFBVV95cUxQNzFhNDRkbURMUVp5Q2Jtb2NsZXl3SnZ0VzRZOWZVNnRYczRWY1RmMFl0V3BTUVg5NDF0czNsdmxSWGZsOFUxOEhWdFZhS0FEYjFLRHFScUVxalp1NWUxSW5KX0xUaG16VDUySHVWcXRNM2tKOEszWjFWbE1yWENtc19oWEZiUTFHX1ZzYTlRQWYtend4S0pMZ1JOclpXcm81Wnc?oc=5",
"source":"Google News: Fed rate",
"published":1796016112,
"score":-0.874,
"coins":[],
"count":1,
"sources":[
"Google News: Fed rate"
],
"macro":true,
"big":false
},
{
"title":"GBP/USD Price Forecast: Softens below 1.3100, bearish tone prevails under 100-day SMA - FXStreet",
"link":"https://news.google.com/rss/articles/CBMiwwFBVV95cUxNT3BfN1gzVGt2bWVES2ItZkx4c1EyaGJzSERVSEdjMzVDamgyNzdzQVliOXdDc1lRQy1LdXVvUkNudzdvZFlvNGlTNm0tQ1ZteWlESjBfamItS0c5MVhXLVJKX0FPUHpDSjFoNXZacTNlV19CYlQ2RzV4cjVLMWkyc0NzUnAyU055ZGhwbHBXVURsVVhOREpLdldXdEVfMDU1NkdyRFBJUmNpcW5qaWJsOW1jMDN5Y3JNUXRrR3BZS1pmWXM?oc=5",
"source":"Google News: Fed rate",
"published":1796015993,
"score":-0.716,
"coins":[],
"count":1,
"sources":[
"Google News: Fed rate"
],
"macro":false,
"big":false
},
{
"title":"Ripple's lending system wins enough votes to bring interest payments to XRP Ledger",
"link":"https://www.coindesk.com/tech/2026/11/30/ripple-s-lending-system-wins-enough-votes-to-bring-interest-payments-to-xrp-ledger",
"source":"CoinDesk",
"published":1796015606,
"score":0.462,
"coins":[
"XRP"
],
"count":1,
"sources":[
"CoinDesk"
],
"macro":false,
"big":false
},
{
"title":"Taiwan’s Gigabyte slides amid row over banned Nvidia AI chips in China - Yahoo Finance",
"link":"https://news.google.com/rss/articles/CBMimwFBVV95cUxOeHpybDFSU0J4SlFnS014OUpFRTI3WXY3ZzJGaHRmUWQ3eHVNRkNmdlAyell1U05ZQlQwbV9hcFYyd19UVW9zd3d5QmZXbUxfSVpFaFBraE9OS21aeTZNSmY4eG4xU3NaVF9vc25iTHE3dVljemkwNFkyV0lGTU9PSWJfb1BCdVpiYkRiU01sUG4wc2dSRU56T2lxdw?oc=5",
"source":"Google News: Nvidia",
"published":1796015220,
"score":-0.97,
"coins":[],
"count":1,
"sources":[
"Google News: Nvidia"
],
"macro":false,
"big":true
},
{
"title":"Most Americans believe their finances will get better next year. Here’s how to make that happen.",
"link":"https://www.marketwatch.com/story/most-americans-believe-their-finances-will-get-better-next-year-heres-how-to-make-that-happen-d61f21d6?mod=mw_rss_topstories",
"source":"MarketWatch",
"published":1796014860,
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
"title":"REALITY CHECK | A7 Network Remains Active Despite U.S. Sanctions Designation, Admits an EU Regulatory Body - BitKE",
"link":"https://news.google.com/rss/articles/CBMiggFBVV95cUxQZXpMNWxtUXhyQTA3MW4xd0xrSW00WkVyNTY2cVV6YmI1WWliWnozcXllcW8yMFE4dUxyMG02S21HZ2Rwc3c3LUtCUUV4Wl9aMnlLRXhFYWRwVUhfNFJ1cDktX2VVb3pvOHZwWlQyMWQ5clpxS1BlRHhuQ1VUVXVCSnh3?oc=5",
"source":"Google News: crypto regulation",
"published":1796014830,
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
"title":"REALITY CHECK | ~90% of Recovered Stolen Crypto Remain Frozen Years Later - BitKE",
"link":"https://news.google.com/rss/articles/CBMiakFVX3lxTFBvNjZwVmg1MUVKazN3bDd4Qy1MNllRY0VBTGZYdkxNallQZWd4dGFzN3pPOTI5WnZ0dDZ0WXl6d2xZc1JNNXVLaUtpaS1hQlNRTF9DbEpTczFZNFVTZlg5RUhQV21uVV80dWc?oc=5",
"source":"Google News: crypto regulation",
"published":1796014821,
"score":-0.991,
"coins":[],
"count":1,
"sources":[
"Google News: crypto regulation"
],
"macro":false,
"big":false
},
{
"title":"Anthropic’s Unique Corporate Governance Structure Insulates the Company From a Leadership Crisis Like Nvidia Had With Jensen Huang. Is That Reason Alone to Buy the Stock? - The Motley Fool",
"link":"https://news.google.com/rss/articles/CBMitgJBVV95cUxQTEdyZGIteVo1VEp3R2swNDk5WW9GS2U5dWpWQmRSVVlLQWd3YUtJMlhLaDFWUDJyNGZhVERXVnU5cnpfUkk3V3lmay0zbTVaM0E4RC05cXBoZHNhLVhqeGJUTWJ1X3BINmNoRk55aExILWIya09yQjVwQ21UQVB5QlpMY1BESlczWHNZeER5WklMX3c1dVdHM3AzVTFnVWlCVTdadndLdmozbDNvMWZhUXdnaDR3RUF2NWlzYWV3VThvLUpxMnhQOWJXSzViV01pOVRULXduSklUc0RUZmlKVVFSYTdjZ2tBRzNTOUhqMWhiNVE1TlNHQ2RzRUhjYU5PcVJDOEdjMUoyOFFEeTlNUnBMdmFMdVNpSVJUZEdmWnBLY0hzdHB2ZUdxSlVoN2ExU1BlQWJn?oc=5",
"source":"Google News: Nvidia",
"published":1796014802,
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
"title":"Buda says hacker accessed 190K customers’ data by guessing a password",
"link":"https://cointelegraph.com/news/buda-says-hacker-accessed-190k-customers-data-by-guessing-password?utm_source=rss_feed&utm_medium=rss&utm_campaign=rss_partner_inbound",
"source":"Cointelegraph",
"published":1796013894,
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
"title":"Gold falters near $3,700 as USD gains support from Fed hike bets and geopolitical risks - www.tmgm.com",
"link":"https://news.google.com/rss/articles/CBMi2gFBVV95cUxPZ0RvSnVsOFZBOFg3bGJnLTJnRDZ1RFJENVFvb0JONV9vMkl6dzh2RmcyMzBMSmhIc1BiRHZMY2lFT1pjbzBEUEJjVVY0cEZzdXNVWUFhSWJzZ2JUX093Smh6YWJzYW5kY0FUYzJ5TmNxMzZBTXFTS3ZtYUpsNlVfUDl5TXFsR29ha1VWSm1lcmJWa3JhUzJPdGZzWTRnMHpQNV81bkU3SXBTZFgteWJ6TTFrSXpvVDlrTFlkRUFLUGlPR0Uwb0M0T1hRendVY2Z2aXVlRzc3WUZBUQ?oc=5",
"source":"Google News: Fed rate",
"published":1796013488,
"score":0.179,
"coins":[],
"count":3,
"sources":[
"Google News: Fed rate"
],
"macro":true,
"big":false
},
{
"title":"NVDA Stock: Cathie Wood Sees 25% Five-Year Returns, CEO Jensen Huang Faces Congress In High-Stakes AI Week - Yahoo Finance",
"link":"https://news.google.com/rss/articles/CBMilwFBVV95cUxNazZETHJCaTUtNFc5REVtTzJ1cnBHT3k2dWdGSVNNbjJlZHRQZk1XdE1tRmEyN2dSOV83R1dTR1ZGZWktdXoxakE2bEw0RkhrcDBJQW9aaklqNG84bWNyTGU2eVVveThJbDg5dWlEOUNJZEl0N3hSZGt1SjdEMmFXemloMFNYNDk3WGQzb3ZkZktZZ3lQQURB?oc=5",
"source":"Google News: Nvidia",
"published":1796013420,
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
"title":"What Is Optimism (OP)? The Layer 2 Governance Token - Phemex",
"link":"https://news.google.com/rss/articles/CBMiWkFVX3lxTE1FcGJYMUpzUlBSOFRlVXYzOXQyT2oydzA4VU1PSjM1SUgyazZFa3pPcVRwTm5mMk91U2VsdnY3aGdDVk52OFAyeXpZYWwwZ3kyWnRUdG0xek1sdw?oc=5",
"source":"Google News: ethereum",
"published":1796013267,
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
"title":"Ether and Bitcoin may rally if Anthropic's stoc... - Pluang",
"link":"https://news.google.com/rss/articles/CBMijAFBVV95cUxOSlRTd1NIN2kyYVhKc3NuQXlabEdmZnBYa2VaX3Q4QUsxT2NrZ1hnVGU3TDRiQXUyNXJBcUpVMk5xTllEcTFzamQ5aWljYXh2NC01dFVMTy1wbnVhWFNrSmFjX1R1WS1NdHlwSU5zT241aFpxZG80OF9idkZRWHpQcUlBcnFSUVFFTXMxaQ?oc=5",
"source":"Google News: ethereum",
"published":1796012707,
"score":0.782,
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
"title":"Coinbase CEO sees regulatory progress, adoption boosting crypto industry - Crypto Briefing",
"link":"https://news.google.com/rss/articles/CBMioAFBVV95cUxQQzJ5WGFSNkVZSkpBSHhONXlxdjFwcllScXctRkdxcnNPYjdpb1hfaVhBaWR0bzd2OHhacjRsV05BbmMzR1JDY2tWMW8yTVBBZl9EdHkwRk9YOU9zTEN3N1p4WlQxc0hWZV83S2NHY2lmZ3ZqalhFdTVzOVk1Z1dyTUV0VjFCR1VoMXVLUHB3WnRJdmx4RHJINmR3Y0ZsSTlQ?oc=5",
"source":"Google News: crypto regulation",
"published":1796012608,
"score":0.635,
"coins":[],
"count":1,
"sources":[
"Google News: crypto regulation"
],
"macro":false,
"big":false
},
{
"title":"Top 3 price forecasts: Bitcoin, Ethereum, Ripple – BTC, ETH and XRP seek stability amid a fragile recovery - www.tmgm.com",
"link":"https://news.google.com/rss/articles/CBMijAJBVV95cUxNeGxVLXZXSHlwN3R1RDRxRWZ1MDhtS1NRMVlTVGtILU5UMnRWenAzakE5UllYLVF2dkVuRFhkUVk5MjdpWXVEWGViM0xBZVYwdndhNzdhY0dRSzFSbnZHLXJKYkJ4ZWFHMGQ5cS1hbWdqM2RfbkRNQkFfYngwQ0RFWk9FYVpqWHY4TlcwZlZRalBNeXAxTUZCa2RDVEtKWTlVdnlQMlJNY19RTWFGaWRmSGU5TmpLTUtVbXBJdG5mUHNBdkRaaG1ITWh2b3hiYVpYYWFETnRFZ1oyWjdYZmEtRHBIbTF0Ynh0Q29nSmJZVDdESEZTTThzX0VidENNX0ZfVWRvNkhfQko5NTdi?oc=5",
"source":"Google News: ethereum",
"published":1796012163,
"score":0.537,
"coins":[
"BTC",
"ETH",
"XRP"
],
"count":2,
"sources":[
"Google News: ethereum"
],
"macro":false,
"big":false
},
{
"title":"Bitcoin drops to $59,000 as AI rebound lifts Asian stocks",
"link":"https://www.coindesk.com/markets/2026/11/30/bitcoin-climbs-back-above-usd60-000-as-ai-rebound-lifts-asian-stocks",
"source":"CoinDesk",
"published":1796012123,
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
"title":"How to Get a Crypto License in Estonia: A Founder's Budget and Project Plan - Global Advisory Experts",
"link":"https://news.google.com/rss/articles/CBMilgFBVV95cUxNZXRvbWplUTBqY090d3BKUlhoYUFjcnBlNmZObG0zVVQtV1J1TE5kRWtfTU84YUZCb0N2anpybEFUNHBlWUdscUs5RTc4VlZINlRNdkprYWlqYkRfa050bnFCXzVJcF9DMVNwQWh6blU1WVNjN1N4NGJ2VlVhQjFQT2gxX29RSDR1TkkxQnIxdW8xNk5USWc?oc=5",
"source":"Google News: crypto regulation",
"published":1796011814,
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
"title":"Dow Jones Futures Rise After Big Market Rally. SpaceX-Tesla Merger Seen Close. - Investor's Business Daily",
"link":"https://news.google.com/rss/articles/CBMi0wFBVV95cUxORUw2UENCSElIblk0WmtuRDBlTTg4UE5OWWlHcmpWanQ4TFpyX0tRRWxSRnNyNHA4ZkhBOWlVWkFOeVFsNWRqOE5mUG1icVVEeF9YQ0RWN1FEMUtjYjBiSmJrSHQtUWpqNGFqdUhtd1l6eGpaZzU1YnNQY0VWcTNlelBCNlhrSFYzajloem02ODd2YXpmZFZWVmNtLXhoWFVQMnJnSF9FY2xKNzYwRWhxS1cwVHJPdFF5LVJxVjJIQ1VLMjlmclpXVERoQzY1VFI1NWNZ?oc=5",
"source":"Google News: Nvidia",
"published":1796011560,
"score":0.905,
"coins":[],
"count":1,
"sources":[
"Google News: Nvidia"
],
"macro":false,
"big":false
},
{
"title":"Analyst Paul Meeks Backs Nvidia Stock, With One China Condition - BeInCrypto",
"link":"https://news.google.com/rss/articles/CBMib0FVX3lxTE9lMXZSa0VIMDF6d1lfeUtwYnAzMzF4SEdwT0lwMWgzMF9WTDhjcEZPT1doazVPeXpFWEJMbWlFbUF1alVtbEdSWGhJbk5wbGU5WGQtOWdyNDdIb2t0NlhLUHJnTWtKbWhvYlpXMjR5Yw?oc=5",
"source":"Google News: Nvidia",
"published":1796011200,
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
"title":"Bitcoin Reclaims US$60,000 As Crypto Market Stages Cautious Recovery - BusinessToday Malaysia",
"link":"https://news.google.com/rss/articles/CBMisAFBVV95cUxNaUN5QmpxMEJfV1dXTkhkZDBud3JIb0lBNFJxTV9ielpNTS1aaEJXbXBMbDNHVjJrTlFCX1JrNkc3SUpYQ3J4UGJkS014VDRlZVh3eDg1WTFPbEY2OEtxbHJGOHd1OFlYc1JzcFBtZ1ROZDlkSEkyWXMtUlE0anh2Uk40VlpPMHhGblRZQjg0Y0xNSUhKa2VydWRPc1VHODUyNGYwX21ESUtmcjVzeUdrZQ?oc=5",
"source":"Google News: ethereum",
"published":1796010726,
"score":0.537,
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
"title":"Ethereum Futures Volume Doubles to $27.7 Billion: Is ETH Finally Recovering? - Cryptonews.net",
"link":"https://news.google.com/rss/articles/CBMiWkFVX3lxTE80MllLZWVWRjZoU0pmSjhSZFgxNzBPT1JaY3NXUTBsZXdlX012WkVtQW82UGp2d05ISWx4TnNFeXg0UlBkRTY5TE1MX0FodmxKd1NwQi1DRFJDQQ?oc=5",
"source":"Google News: ethereum",
"published":1796010720,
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
"title":"Top 3 Price Prediction: Bitcoin, Ethereum, Ripple – BTC, ETH and XRP attempt to stabilize as recovery remains fragile - FXStreet",
"link":"https://news.google.com/rss/articles/CBMigAJBVV95cUxQQjRDY1NtQmdTNTRkdTV1djZxdUMwc0xMbXdfZThVcTVuOWc3S3AyNmZVVkFvOFA4RFNkLWtQaGhpWk8tVFo5a2QybXRpQkxzNGdpOUJodFRRTXVPdTFHUjZEZUZvZG5aNTRjbHFXQ25UaUp1UWlxQnNoQnFlZkVndHhmU0NyN0wtV1I3R3g2QjJVX2lUY1p6SXluWWtIWnBvMVotaDBvM0hRMEFTOUVBX296UEtEZ2ZUU2duWjZpZzN0VVcxUDZpUVVMUkg3OHhFVmEtbmFYRzZIemRleFo0b3U4VlVzT2hYazQ5bXVPVFhJTmRMYWJrM3UzZGlhX2lm?oc=5",
"source":"Google News: bitcoin",
"published":1796010469,
"score":0.537,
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
"title":"Gold Gains As Trump Opens Door To Iran Diplomacy Despite Fed Rate Hike Concerns By Kedia Advisory - Investing.com India",
"link":"https://news.google.com/rss/articles/CBMizwFBVV95cUxNd2UyTHc0SXlkUmdOYUNMc05DNldIMlNIR2xQS01MZmk3eUVHdDF5Zzl1X0lwTTEwMXh4N1VtaHBELUg0dzV1MjR0OE1LdVZ3cGYtX0M2R2l3aHJkaUhUNGRad0Z1Y3RfNGRiNzZHZHdrc2k0dDZHT3RmWXJ4el90MmphLXFtYjBiSmlNWVFqMEVzUWFmNXNJSlJseUwtTXRCNlRyU254QWJkT0ZSWTN0S1QwemlDRGw5ekxCdWtMUWJYcnZOaktPdDZzVFdCNmc?oc=5",
"source":"Google News: Fed rate",
"published":1796010443,
"score":-0.537,
"coins":[],
"count":1,
"sources":[
"Google News: Fed rate"
],
"macro":true,
"big":true
},
{
"title":"On the Chain: Bitcoin reclaims US$60,000 as November ETF withdrawals hit record US$5.78 billion - Yahoo Finance Australia",
"link":"https://news.google.com/rss/articles/CBMigwFBVV95cUxQVmdsd1BPZ29YMmotNGVrSGpyQWluUVlMZUQxVHg3RldqblVnOVc4Zk9hLTIxWHNIcFJybHFOSnNwakVHX0hENzBMcEx3YkZRa0Q4c0tPSjc0bkN2cHJacHFnbG5zRDlRb2dCTEdvZDloamY5OEgwaTdvSC1lb1hrU09wOA?oc=5",
"source":"Google News: bitcoin",
"published":1796009820,
"score":0.422,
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
"title":"Clearing out my parents’ house was a legal nightmare. How can I downsize without putting my kids through the same ordeal?",
"link":"https://www.marketwatch.com/story/clearing-out-my-parents-house-was-a-legal-nightmare-how-can-i-downsize-without-putting-my-children-through-the-same-ordeal-6537d804?mod=mw_rss_topstories",
"source":"MarketWatch",
"published":1796009400,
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
"title":"This Week in Crypto Law (November 29, 2026) - Bitcoin News",
"link":"https://news.google.com/rss/articles/CBMikAFBVV95cUxQYjMzc1FQWENLQmRTMmJJNjk4bElUZ0lmNHRGSWFOVmgyRDJ0ajRsVmU2OEFjQUp4ZjNwOUx0T0ZmRkhidUJVTWpjZDRIc0hwZlp4cERhZjR5UTR4a3NjV1J3b0V0dFQ1QXhSeG9IRnlYNjZ6TEo1MWFQdTM3ckJlWnZ2TnhkTmJWSzZOYXRxclQ?oc=5",
"source":"Google News: crypto regulation",
"published":1796009400,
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
"title":"Liquid Confirms Large Peg-Outs as L-BTC Supply Falls 43%",
"link":"https://thedefiant.io/news/security/liquid-confirms-large-peg-outs-as-l-btc-supply-falls-43",
"source":"The Defiant",
"published":1796009323,
"score":-0.38,
"coins":[
"BTC"
],
"count":1,
"sources":[
"The Defiant"
],
"macro":false,
"big":false
},
{
"title":"Fed Enters Blackout Period as Market Bets on Three More Rate Hikes, U.S. Stock Rally Faces Test - BigGo Finance",
"link":"https://news.google.com/rss/articles/CBMidkFVX3lxTE9kZnB3R3o5ZTktSkJDMmFfRlVtZEJWcDB2SHdVUU9OcnRmQ0ktVU1jSjNjWk1Bb194UHp1dzdaREdSb3pnbEI3Ny1ONWJsejFUV2kxTVI4a1RVMXZ1d1Qtb1dTaEcycWdlM0NvS1FfZE1MZERYVXc?oc=5",
"source":"Google News: Fed rate",
"published":1796009100,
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
"title":"Rupiah Starts Week Weaker Amid Rising Fed Rate Hike Bets - Tempo.co English",
"link":"https://news.google.com/rss/articles/CBMikwFBVV95cUxQWkZPWmM0alJtdXVQdTRXdXpyaUpZWXlGQTZhaFNmT1FUaXZSUHAyTWxua2NTMkw0T1ZnbnN0OGhnMTB3czZTN1BNTU9FS1JVLVpHblQyTWhuSXNUYVpZME9PM0xhdUpZTHI5WV8xOFQ0UWZxenNseGlscVpxdk1iRGI0MV9MMVlpcmphRU1MZ3N5bFk?oc=5",
"source":"Google News: Fed rate",
"published":1796009094,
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
"title":"Bayern Munich vs Hertha: Regulation Time Team Total - Coinbase",
"link":"https://news.google.com/rss/articles/CBMiigFBVV95cUxQUHF4V0JIMElnUVRrNm5UZ0VESVJWRDNtekZHWEp6TE5vREMzYmNwcDlnUWdnZV9tS1lVb284VkZlNF9JdzlrVVBVaWF6OUJtYV9iSUxkODliZzNObkcxdjBEUlhQa1htM3JEM21PNThWWV9tMWZXVi1QQUpMaV83TTJfbS1LSDhPa3c?oc=5",
"source":"Google News: crypto regulation",
"published":1796008583,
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
"title":"Spain's conservative party wins election; Bitco... - Pluang",
"link":"https://news.google.com/rss/articles/CBMimwFBVV95cUxQd1cydXdCMy1yTmpyWFpEQlRmWGhRZjV4Z2tBVktBNjV2bkN2YXAtdllLLTJqakxhNzJoX01hdWhKY0tHQml4Z0tRN0V2SjJJNTd1aDVidGNLUlZ2R0Z6YW56dHJ6NVF2eFhMY25VYXAwNmJpTlVkWWZDbUMtWGtLREJJMHB5YU1NalRnc0l4elM5Wm5rMkg2V0FSbw?oc=5",
"source":"Google News: crypto regulation",
"published":1796008071,
"score":0.635,
"coins":[],
"count":1,
"sources":[
"Google News: crypto regulation"
],
"macro":false,
"big":false
},
{
"title":"Asia shares build a bounce, Nvidia in focus - Merced Sun-Star",
"link":"https://news.google.com/rss/articles/CBMihAFBVV95cUxQS29aYVFmMmwzR2VRU1JlUUJRVlUyc2lqU0VhVTBMZk5VTWZIYUVFd0dnb3ZFNWxSMnJmcDhtcFE1MGZHUEFxUUw5Z2N2QkZEY2hDZzhlTUhlWVhYUUZYbXoyWVFZU1gyX3Bxd1ZZWXc1UnhLU3pOdWxEejJ0eEFvcUhranQ?oc=5",
"source":"Google News: Nvidia",
"published":1796007788,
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
"title":"RBA Interest Rate Forecast: Inflation Rises as Australian Growth Slows - FXEmpire",
"link":"https://news.google.com/rss/articles/CBMivAFBVV95cUxPTlJacWUyTkFRbkh5d2djVGRPMEd1VHRfT2pNM3FvclVKZGhVbWxXY0ZlNGExOUdQaEVWV1U4UzNWM2o2UUdkWEFrSXR4aE5tRFVTYWlQT29Lcnp1blFFT3Q3ekhMdkhleTlhZjJ6M3dBV05NemxCUDFpSkZEZlc2R2h0M2NVc2psY29uQjVmM0t1WGJyMXR0bDF3UTh2a05LUkVHNGdJLVBYZE1jbi1STHQ5a2w1cF9KV2FncA?oc=5",
"source":"Google News: Fed rate",
"published":1796007660,
"score":-0.635,
"coins":[],
"count":1,
"sources":[
"Google News: Fed rate"
],
"macro":true,
"big":false
},
{
"title":"SpaceX, Tesla merger could come as early as year-end: WSJ",
"link":"https://cointelegraph.com/news/spacex-tesla-merger-could-come-as-early-as-year-end-wsj?utm_source=rss_feed&utm_medium=rss&utm_campaign=rss_partner_inbound",
"source":"Cointelegraph",
"published":1796007646,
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
"title":"Trump helped bring Nvidia’s CEO back. But Washington is making its business more complicated - investingLive",
"link":"https://news.google.com/rss/articles/CBMiwAFBVV95cUxPcjJBM2cxYTg0bWwzdThlX0J0RzNCVkNVQUhIaC03RHZDR2thcDRxeGs5NlAtLTlfVkliM2VtcXNoR2VLb0M1ZDh4QTZlejAxMTFfRUZPZENLbC1qMVBQWUpfRGpjMnlrbGRxUW11Vm1JMkFfOTdhUEp6SGttV1dZenVXam1mLVM1NExFOHd3MVpZUHBibnBNd3hHT0xrRGdlRUVXd0dWY29ZcGhIc2V0SmtjUEVrejhmeW5ZeUNYN1U?oc=5",
"source":"Google News: Nvidia",
"published":1796007623,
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
"title":"Spain’s Feijóo Wins Election as Bitcoin Recovers From 2% Dip - www.tokenpost.com",
"link":"https://news.google.com/rss/articles/CBMiWkFVX3lxTE05RU5PWmJzYkRvaF9ZcEI3c3hpVXFYNTlxVFM1SUZVVzE1VEZkRW9XdEdNem1wc0lxOG1CbkJ1YWdHT2ZLQk5IQTBoS1hONGM2TkR2OGJYQ1h4Zw?oc=5",
"source":"Google News: crypto regulation",
"published":1796007060,
"score":0.905,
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
"title":"Crypto news: Feijóo wins Spain with 187 seats, will Bitcoin care? - CryptoTicker.io",
"link":"https://news.google.com/rss/articles/CBMie0FVX3lxTE1vV2lwOEZrekZmRTZ6SnRSYXN5bDVCUjVNMWt3R0VaWHYxTmdlenJEbFBZR1ZwbHlERU43NXFicFVPLW9kUE5QQ3hpZWFfY0dqbU1SVEkyRjI0bkRuM2VXdTloRUpfcnJZdktQOXNGVUhvMzl2V0Z3ZjNfaw?oc=5",
"source":"Google News: crypto regulation",
"published":1796006724,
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
"title":"South Korea’s Upbit and Bithumb Set to Delist BLUR",
"link":"https://thedefiant.io/news/cefi/south-korea-s-upbit-and-bithumb-set-to-delist-blur",
"source":"The Defiant",
"published":1796006478,
"score":-0.716,
"coins":[],
"count":1,
"sources":[
"The Defiant"
],
"macro":false,
"big":false
},
{
"title":"Solana Privacy Rings Hold Over $600,000 as Helius Targets Business Payments - CCN.com",
"link":"https://news.google.com/rss/articles/CBMihAFBVV95cUxQSlh1MC1qR1R1LTNKVFNhVVVwUV91YnVmZXp0SkNVVXN2NWNISHJzZTVNeVJwblQ5THlEQ3Y2QndFYkhZUlhFQkhNcmhLNnY2NGI4dEVGV3pLeHhEcDE2Y1BLbjhveUtkcTZLbUEzMmJwLUttYXlOcDhCOGI3ZnNEdWZmdHM?oc=5",
"source":"Google News: crypto regulation",
"published":1796006068,
"score":0.0,
"coins":[
"SOL"
],
"count":1,
"sources":[
"Google News: crypto regulation"
],
"macro":false,
"big":false
},
{
"title":"Nvidia stock is dancing around $150. What should investors make of it? - investingLive",
"link":"https://news.google.com/rss/articles/CBMiowFBVV95cUxNdFlzWGpTYl9sdHFFMEVQUzVYcHY5YlMtWndkRHhEX0t0cmVTY0V2NmczUm1YUkNhODB3LVBITC1Ga3Ftb2pzaXc3ZFFfd2dxVzFqcTNITGZRckhwZ0FCa2l3dVNBdm1ua01JWFNuS2ZNZ2Nud0F0WGNVN0NWTVRQLXFuWXlrcDd5RlNhN0VVT09oSXRZMDNRM1JrbGhvdmlkOXZZ?oc=5",
"source":"Google News: Nvidia",
"published":1796006000,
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
"title":"Crypto's Three Biggest Startup Failures Made Forbes' Hall of Shame - BeInCrypto",
"link":"https://news.google.com/rss/articles/CBMibEFVX3lxTE1ZZm1Mb3U1WUpGa0pqclhGLWxNUWZLNUxFOHRhMjg4R3JiWlJZVi04OURhdVRVMXR5ZlpjU3dvVnVxYTRpTVE3WFM0VmxocC1BNkJmeFlQS2VoLWtray0ySzJHcVZ6ZW9ac0JKag?oc=5",
"source":"Google News: crypto regulation",
"published":1796005740,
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
"title":"Senate Democrats Blocked Plan to Protect Bitcoin From Quantum Attacks - BeInCrypto",
"link":"https://news.google.com/rss/articles/CBMif0FVX3lxTE5od3RteEVBQ1A2VE8zbjNycVhEZUhhLUplYVRSN0ZpbmNSUkpGQVB1ZFIyMHN2LU1TWEJ5R0FmcXRTRENjWDhqbHIxVEs2eXFNRFVDVXNScUtQUUI2ZnBjdkFuMzRqVE1wdWlna2VXUktUYlVnR21FMDZnaGZRbWc?oc=5",
"source":"Google News: crypto regulation",
"published":1796005740,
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
"title":"Hoskinson Warns Crypto of 2027 Probes Over Trump's ‘Unending Graft and Corruption' - BeInCrypto",
"link":"https://news.google.com/rss/articles/CBMickFVX3lxTE1Cd25nVTdTUGVMQW1xeGpHZktJMlk0UkJXTVNlOUVzVXM2SkYxX2RsRXF3a1o5SGlwSnR4ajloWGdwLWFJZEYtYTlfc0J2YjdhSko5UGZzY2ZiVE5BYzZtQlNnODlmZHVZVHh6aVVUQlFOZw?oc=5",
"source":"Google News: crypto regulation",
"published":1796005740,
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
"title":"Ethena’s USDe stablecoin supply on Ethereum hits $3.25B, ranking third globally after USDT and USDC. - Pluang",
"link":"https://news.google.com/rss/articles/CBMikgFBVV95cUxPT3dHZkE3R2FCT1RfdFA3RGZ6dXlLSTFYbnA1QjhmU09IR2t6UVVTNzhvd2trbEZESS1hQjFXOVFid0tGVXlLdlZWY1lzb0NHaEEzbXhKZDJoZ3FSWWJCOTBVVGNJeVJKWjZTYkRtb2tZcmZod3BDM0gtT244NVNyMV9sNTllWnpRVEM4cko5blk5UQ?oc=5",
"source":"Google News: ethereum",
"published":1796005491,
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
"title":"Latvijas Banka cools talk of a national Bitcoin reserve and 2027 tokenized bonds - Crypto Briefing",
"link":"https://news.google.com/rss/articles/CBMie0FVX3lxTE8xOHpvOURGNHRJbk5jeDF3clFueXl4LW9lWmtzNFZxNjd3NlkwVGh3dHkwa2RMM1hkMDM1Qjd3VnVmWEhJUksyTVFvbWoxLTJ2U2poc1YzSXVMRlFFNkhUcWpuaHFiVTBpcFk1Q1EtQ3pqUzRRWndDenl5QQ?oc=5",
"source":"Google News: crypto regulation",
"published":1796005004,
"score":0.422,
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
"title":"Sakana AI Sets Up Defense and Intelligence Subsidiary",
"link":"https://thedefiant.io/frontier/ai/sakana-ai-sets-up-defense-and-intelligence-subsidiary",
"source":"The Defiant",
"published":1796004673,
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
"title":"BoJ governor Ueda watches stock volatility as US AI rules stay murky - Crypto Briefing",
"link":"https://news.google.com/rss/articles/CBMiekFVX3lxTE5wTmFWLTVlQ2NKRkVvZVRSNkY2YmxXN25kbjF2QnVkRDYxTkFLb0lENjlmdXo4Y3dSZ2dMSjlhWVRlLUdLY2t5SGFSWVFLdE9xNmRzdnhKOUc2WV9XZWhKQlFJRnhZVGxuUWtqdTJZVzVja2hNVE9aQnJR?oc=5",
"source":"Google News: crypto regulation",
"published":1796004167,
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
"title":"AI scare clouds US Fed’s hike call as market turmoil raises financial stability risks - Telegraph India",
"link":"https://news.google.com/rss/articles/CBMi2AFBVV95cUxNOEdic1RKT1J5bEFSZE9HTGQ3cTdHalAxYmduWm1GbG5BNmhhZ0Jic1RMRng3MUZ3TW9TSVU3WjZ4Z2xQa3UzMlI1SHdjREd2dEM0VTIyVUtpMnpicWZPbjlWOGtMQ2hIVU85LVhTb001VTJCTjBUZmY5cDNTajNDYWpVUXBNSGREQVE1OC1XOWJBLWNvYmdHYmQ0aUlMUE9YQmJja1VlNlJ2TE56MVhjcXVMYmFDb19NSFJMQ1djQXZvdGRWSmU2SnFmcUUtUFphTDZHQlIzM2rSAd4BQVVfeXFMTmIzVVJFaFhSUUNydER5U0xmTFYwZzRuRXJZVldDTmVVVmNjc3EtSTJxR2FJc3cxZFJZUE12UGZaTG5sc1hrTXozU0s0ZjdkXzhudV9oR0xoaGlQQVNLNjI5Zm9EaGt4eURidU9Vb0JWcHJlRzN0WEZlcDh5eVdOWGxpY20wYmM1T2RjZGtiaW5NRDF0RVhhSnp4ZTdHQ19Rdk1vaUdzREZJZGM5bnNIMjJlcUhHclEtcW9VRlJ5NXMtRWxNY3B5ZjJ1R3d0b2hHbUVFZjd2cXdib1lFa2Zn?oc=5",
"source":"Google News: Fed rate",
"published":1796003622,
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
"title":"Bitcoin, Ethereum, XRP, Dogecoin Gain, but ‘Extreme Fear’ Persists: Analyst Explains Why BTC on the ‘Verg - Benzinga",
"link":"https://news.google.com/rss/articles/CBMiqwFBVV95cUxQc05UZi1ZUEU3YzRqbnZJZG1fTnlQYl8yUHhOX1FtRmlLZW9md3QzeWZsNjFYTmtZaDZLZGJPMHNRSTU5MEhDdm1VRGV1RWZQT1RaUG1OX0pGcG5jZGhLOHNtbUV5TkllbjFNRF81aERWYkNBSDA0WWJ3N2NMbHFTMXJWbE02alVjTHNrdHg3NnN6SGtLQmgwYXh2c1hrX1BZZUowYXAxVDdCLTA?oc=5",
"source":"Google News: ethereum",
"published":1796003480,
"score":-0.537,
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
"title":"Markets Face Fed Rate Hike Risks as Nvidia Testifies - cwibc.co.id",
"link":"https://news.google.com/rss/articles/CBMiYEFVX3lxTE5hVEZBakNpYy12QnR5bzA4V2k3YVZVUERvMHM0dUI1cDdpUS1jalNXd25XaFlaajFwcEczVjBieFBFVUpzcjJGMGs1Uy1qVDU4RmgybUNHdnVPZnNkMWdHVg?oc=5",
"source":"Google News: Fed rate",
"published":1796003081,
"score":-0.417,
"coins":[],
"count":2,
"sources":[
"Google News: Fed rate"
],
"macro":true,
"big":true
},
{
"title":"Jim Himes Questions Trump's Nvidia Stake After Huang's Return - NVIDIA (NASDAQ:NVDA) - Benzinga",
"link":"https://news.google.com/rss/articles/CBMiugFBVV95cUxOYmVmRkc0U3FMMjFjM0NSd21hZk9iTWltTUoxekJJRlpDd1g0ZGNhT0tpZVY1UjQxYW11azNmRWxfLVFiMVdMRjdmekNCVEQwOEJDSHZ2M1E4VTh5UkJaQkhybklnNUV2b3ZObEttRldsNVJhMV83SjU0bVFzWVVwNnBXNGZRZHAwMTBiWDhSaHhibFlrZ18teE84ZjJhYTJrdmwtVTg4Mk96NHJCVTk0M2hZNXdySi0zNWc?oc=5",
"source":"Google News: Nvidia",
"published":1796002860,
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
"title":"Analysis: Ethereum Short Liquidations Surge; Whether Daily Average Holds Above 8,500 ETH Is Key - bloomingbit",
"link":"https://news.google.com/rss/articles/CBMiVEFVX3lxTE9wMmFrLXQtOURYTDZIZVNvMXlGS040d2xDTnRHS0x5WjZxZjNlNkIzZlh2S01mTHNxZHFqY1BLOS1FeXlsQ1ozVWpiaHluOV93WGtuUg?oc=5",
"source":"Google News: ethereum",
"published":1796002578,
"score":0.149,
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
"title":"Bitcoin nears eighth losing week amid Fed rate hike anticipation and major XRP token unlock. - Pluang",
"link":"https://news.google.com/rss/articles/CBMijAFBVV95cUxNSDdRQVBxMEZCRmlJSExGQWpwX291MUo4VU9PdVdNajd0Ml93bm90anpDRzNHRzRjYTZLR21GbC1SNUlyanVsTzh2VndNUGdNMzNGeXBHVVRoMFloZy1ib1Rha2x4VzFUTk5iVWdINHo3em84RWhneTBRRWRkZkQ2NmtXMkhKaXkzaGJ5UQ?oc=5",
"source":"Google News: Fed rate",
"published":1796002465,
"score":-0.834,
"coins":[
"BTC",
"XRP"
],
"count":1,
"sources":[
"Google News: Fed rate"
],
"macro":true,
"big":true
},
{
"title":"Asia Stocks Rebound, But Nvidia And Fed Rate Hikes Keep Investors On Edge - BusinessToday Malaysia",
"link":"https://news.google.com/rss/articles/CBMiuAFBVV95cUxPcmtIV0ZzWXQwYVZJVnY3TGNrTXFOTVFLU1puODN4dWJkYkR1OXYySnhORTdGUDRMVjlrcUlvcjAwZHZiZ3VEUjlIaml6WkV5VnlkUlAtRlJiQ3ZodzNNSkVnQUg4eU9oQnBlWlRubWxPWDhMd09hSFVvQ2F2TWtTTHBBamNzbHpzWTRwUkFlR1RvY2xYcE9Ea2U2Sm9HX2ZJTlJEeGhUYnB6djAzSUxiVWNnMDJTeTZa?oc=5",
"source":"Google News: Fed rate",
"published":1796002292,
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
"title":"BOJ chief signals strong chance of December rate hike - Reuters",
"link":"https://news.google.com/rss/articles/CBMiuwFBVV95cUxOSjhTY21VMDNRY3c3N2NlZGZRMkZ5UW0weldRM2g3Ukt0YjVEV2RDdFFiV3hFa0FSRC0tWTJMX1pLYVlIcEtxMjVYdG53MTBOaUM5bUhmV3NNbENUZGxCOEtFNl9nS2pRekpNdnJnT2I3R0RSdmhlT05wVDN3TUdJMGNncTVha3B2eHl1bk9Kd0NjZkNNc2gyUnRXLW16NGdrbEJxU3dfNEpNVzh4VGRoOTNnb2N5WDFYbGN3?oc=5",
"source":"Google News: Fed rate",
"published":1796001960,
"score":-0.678,
"coins":[],
"count":1,
"sources":[
"Google News: Fed rate"
],
"macro":true,
"big":true
},
{
"title":"Destiny Plans Approximately $1 Billion Special Economic Zone in Nevis - TOKENPOST",
"link":"https://news.google.com/rss/articles/CBMiW0FVX3lxTFBmYWhhZzJXVHpkRVNYQWNkeDVUQWx6TzFmVkVyUzlQWS1zVURFRnVtZ0lMUFFKUDFsSkY2RU1MWnpPdk83Z1lvVG5kZmVOWnpNZDQ3eW1vcGhOYVE?oc=5",
"source":"Google News: crypto regulation",
"published":1796001840,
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
"title":"Brazil’s stock exchange wants a stablecoin to settle tokenized trades around the clock",
"link":"https://cryptoslate.com/brazils-stock-exchange-wants-a-stablecoin-to-settle-tokenized-trades-around-the-clock/",
"source":"CryptoSlate",
"published":1796001038,
"score":0.149,
"coins":[],
"count":1,
"sources":[
"CryptoSlate"
],
"macro":false,
"big":false
},
{
"title":"British Pound struggles below 1.3100 as Fed hike bets and geopolitical risks support USD - FXStreet",
"link":"https://news.google.com/rss/articles/CBMiygFBVV95cUxQYS1mZFA4cHc1bzZxRFY5WkNuQW9NekZVMElONFFySnJyeW82RnpaYlYtYzhheHd2Zl9ZbmZ6NFZGc0tYeDVpZ0o4Z1BWbjY0N2liTk9hdWVUT2JPMFpGZ0JEN0ZlSGR5aFFjWTJ4dW1SYmVUeURWbHg4cFdtQ01NN3hMREQ1b1F6NHJKRkt3QjBvYW9MV0tHMjQwX2EyeFFpZGgtMDhmdGVaMkdRaW9BUGYyWVpQLUswelhpV1QzRF9ER2JfZlJ6bDJ3?oc=5",
"source":"Google News: Fed rate",
"published":1796001027,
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
"title":"South Korea’s Crypto Tax Delay Clears Key Committee",
"link":"https://thedefiant.io/news/regulation/south-korea-s-crypto-tax-delay-clears-key-committee",
"source":"The Defiant",
"published":1796000800,
"score":-0.432,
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
"title":"Web3.0 & AI Issues: Major Trend Forecast for 2027 - Iolite（アイオライト）",
"link":"https://news.google.com/rss/articles/CBMiiAFBVV95cUxQUFJkbGNKX0IzeHNIY1RqR01QcDFQbkJoaVFlbWVOdVJ0c3VQZU1haklPaU5zNVV2SmtDTElkVHBrSEhvSHp5T2FtUEFnMDlZNEtWcW1vTEpLdWZYWVZpYm5oWk55TU50SjJ2SFNMUWpOR2lNNlh5VHJJaEwtTHBlMkZVME9BVmtY?oc=5",
"source":"Google News: crypto regulation",
"published":1796000400,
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
"title":"Stocks bounce in risk-heavy week, Nvidia back in spotlight - Reuters",
"link":"https://news.google.com/rss/articles/CBMigwFBVV95cUxNTkxmREhBQXU1TzhXLV8xUXB5bGhjZ0VfbVd4ZVlPbFRQWkdKTzdpV2U0c2ZocTVTWkZSUkpzSUYzZ3BZRWN5R0NGNVR3clJaOW5GSU1oRk9nbXl4OXNTMnI4bzBUOVgzY295SDhrd19DXzVWUnA5M1lHZjNoU25WQnhFaw?oc=5",
"source":"Google News: Nvidia",
"published":1796000340,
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
"title":"Asia shares extend rally, Nvidia remains a risk - Yahoo Finance",
"link":"https://news.google.com/rss/articles/CBMipgFBVV95cUxOcHJsZkVMeERPVUJmZ3VkWXRld2lkbE9xVmxUc1dlWVdfNVV3S3RsU2R4ZWFMWmFEdUtNamVWalh1NnFmTDcySDhuQWdTbXZmX090c1hfcEVvZlI4clZYU2kwTHhOMTh1VUJFRmFidk1TZ0VNdGJyTUZDSERxOUZNRXhCam10eVNrbktWM2s4U2pmX2YyLTBkLWFjQi1ZTkRHVlNGV2JR?oc=5",
"source":"Google News: Nvidia",
"published":1796000340,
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
"title":"Massachusetts pushes statewide ban on cryptocurrency ATMs as deadline nears - 디지털투데이",
"link":"https://news.google.com/rss/articles/CBMiugFBVV95cUxQT2V0NW11eEIzcC11WWF5NUhzTE1JaGMzV1M1YlAwMW8yeVFpNnV1TTBnQ3cwdDBmQkpGME13Y0duV1NHaWRTeXdKTVFYd3lueU55Z0lSX0k0a3NuOU5kSEs0Nng1QVJQb0x2azljUkhLMTFwMThodzE1c0lJUEtqM1RCaG9BOVI1TFY2NFFFR1JXSzVGTF8wZmdrM2JvdXdLRXVWTEIwWHprQ3RnWUZ4a3NiZGs1Q3lScHc?oc=5",
"source":"Google News: crypto regulation",
"published":1796000325,
"score":-0.905,
"coins":[],
"count":1,
"sources":[
"Google News: crypto regulation"
],
"macro":false,
"big":true
},
{
"title":"Bitcoin Posts Eighth Straight Weekly Loss, Ends Below $60,000",
"link":"https://thedefiant.io/news/markets/bitcoin-posts-eighth-straight-weekly-loss-ends-below-60-000",
"source":"The Defiant",
"published":1795999158,
"score":-0.291,
"coins":[
"BTC"
],
"count":1,
"sources":[
"The Defiant"
],
"macro":false,
"big":false
},
{
"title":"Gold, Bitcoin Weaken on Rate Hike Fears - 조선일보",
"link":"https://news.google.com/rss/articles/CBMijgFBVV95cUxNR3BSRVdVeDdXNFR4LUdXaDdDaVJ0REtnZUg1LTNsVkxIS0JfQzFoc0toN2stUWh5dE1MQzBPaEE3cDM1R2JUa0YyaXFTVERkYm9EcDZtWWV1WDFwN2N0ZzJ3UFE4d3NVS3p6VjBuUWhtWTNzblVsTllhdjF6Z1RjZFBYazFyU1FmTGw1MjZ3?oc=5",
"source":"Google News: Fed rate",
"published":1795998416,
"score":-0.834,
"coins":[
"BTC"
],
"count":1,
"sources":[
"Google News: Fed rate"
],
"macro":true,
"big":true
},
{
"title":"TradeFlow Capital Begins US$100 Million Note Programme on Ethereum - Securities.io",
"link":"https://news.google.com/rss/articles/CBMimAFBVV95cUxNdTNtVnpyeU5iaWxqWndrMFVtWENuMks1MGk0bWxOR3ZlV1lRUnlkWXJ5bi1vRk5JRGZRMXVMaDhxcW9tN0ZsQ244OWNGbVotcnVjRWF1aXB6T1BRMmc4NTJOMjJGNllocXF2NWVqazllSnp1ZlpWdlhXUm5ZSDFjdnIyMzEzVUota3FfdHNBbVg4ZUNvMnRkYQ?oc=5",
"source":"Google News: ethereum",
"published":1795998246,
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
"title":"Latvian FIU Official Says Russia’s Crypto Shift Shows Sanctions Working - TOKENPOST",
"link":"https://news.google.com/rss/articles/CBMiW0FVX3lxTE5SemVIcWMzTVZKSmZhaEZkMGNMcnFZT3FlNlhyeGxhNTdnTzZmSHU0ZnFmc2lkdkM5WmJLeHNNZlNpemhONzQtYUJpS2djUTJzdllycG1iV2hLUEU?oc=5",
"source":"Google News: crypto regulation",
"published":1795997640,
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
"title":"Tether converts pre-funded warrants into nearly 120 million Rumble shares",
"link":"https://cryptoslate.com/tether-converts-pre-funded-warrants-into-nearly-120-million-rumble-shares/",
"source":"CryptoSlate",
"published":1795997454,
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
"title":"Ethereum price rises 1.27% in one hour, market cap hits $201.6B - Pluang",
"link":"https://news.google.com/rss/articles/CBMimwFBVV95cUxORDR2MWJOMzlvN2dMOTc3OU1oTGdERm91Vkp6MzVkYTZnV1ZZMEE5cm5GZ3lNSUNhWUZmTXQ2YUItNDhGMTkwS3IyclBBSjkxOFotWXBSek1mOTdvazFIYTJRdkNOZXlVdno1bHpRdHVXM3BGbTA2MEhBekM2c29NSTdZT0lpUnZBTlVKWkxHOUNfOG5NaGFzWGs5NA?oc=5",
"source":"Google News: ethereum",
"published":1795997276,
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
"title":"3 Cryptos That Could Double in 2027 Before Bitcoin Does - 24/7 Wall St.",
"link":"https://news.google.com/rss/articles/CBMitAFBVV95cUxPM2VoZkFxT2d3cmhPYzE0Y3BON0hXclN2ci1PNWtXOHBSY0FnUUJOZUZ5VFY2cXdXRXVPR3VWekg1TkNyd2c1eHpJQnBJRVZvSmJHbFpMNmJROE1BdzVQbHkwS3FFbkFVLXhZdmVRcVlybjRaeWFNN3IyUUJyWWI4ZHFOU0UxVFZ0Z29rSFdpaFJscm1RUlhhWmxTMTVRZ1kwb000UFU4Q096dGl3Qk1VcXc3Q0c?oc=5",
"source":"Google News: ethereum",
"published":1795995780,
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
"title":"Anthropic lattice breakthrough report, K-shaped crypto recovery: Hodler’s Digest",
"link":"https://cointelegraph.com/magazine/anthropic-lattice-breakthrough-report-but-many-rumors-wrong-hodlers-digest?utm_source=rss_feed&utm_medium=rss&utm_campaign=rss_partner_inbound",
"source":"Cointelegraph",
"published":1795993847,
"score":0.38,
"coins":[
"ETH"
],
"count":1,
"sources":[
"Cointelegraph"
],
"macro":false,
"big":false
},
{
"title":"Zcash proposal would close an older privacy pool to deposits and keep withdrawals open",
"link":"https://cryptoslate.com/zcash-proposal-would-close-an-older-privacy-pool-to-deposits-and-keep-withdrawals-open/",
"source":"CryptoSlate",
"published":1795993802,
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
"title":"Where Will Bitcoin and Cardano Be in 3 Years? - Yahoo Finance",
"link":"https://news.google.com/rss/articles/CBMimgFBVV95cUxNd3ZFTDhDeTI0VDF3NFN3dlY0V1FBRFowS1ItNFRnNjJLdllBTmJIaWpoSlNqS2ZvYXA3VW1yVGlUR0VVR19lb3ZnbFdEU0E5QUtBbHVsQ19tUzJ2VUpJaVh1ZWRhLXl0b0RYUFE5SG9lUERJalFhelZ5N3dTZG9DWG9LbHNubVBPVEFBNWpLMTJHQmZ6UjdHaEdB?oc=5",
"source":"Google News: bitcoin",
"published":1795993775,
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
"title":"Russia Crypto Legalization Shows Western Sanctions Are Working, Latvia FIU Says - bloomingbit",
"link":"https://news.google.com/rss/articles/CBMiVEFVX3lxTE9YalNaVG41S24yVk1VZnM5bVA2MlRUaC1zM1J6ZjRGYmh4bzZRRnl2UHZqWTI5VnZqMS1WOUs2MHYyS3VHTXI5R2tfbVp0dENPUlVEVQ?oc=5",
"source":"Google News: crypto regulation",
"published":1795993526,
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
"title":"Nvidia Is Down 30% Over the Past Month. Is This a Buying Opportunity or Is More Downside Ahead? - The Motley Fool",
"link":"https://news.google.com/rss/articles/CBMizwFBVV95cUxNWGNPOXN5TGZVSlc4RzdzaDlRd1JnaWMzeDA3alF3OXVnd0ZKekxYTV9Bb1VKaTRXbWZORnhQM25EVzBuVnBoTlpTblk4X2xYQ2Jja0dXVjVIcW9Cc3dnSV9Da09qdFQ5MVl5UFlKMEY3emJiWnpSZ1ZtUGRpU0JCN3lBOFpVbF9LMms3ZHgwUUoxNHY4MExWTkxYVmNtd3hxcFZVeFYtMHhTZjFBVnBEN1V3THlmVjdwLW1POEFnTWpIYXBnVzAwQUZndFA2b00?oc=5",
"source":"Google News: Nvidia",
"published":1795993502,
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
"title":"Why Jensen Huang May Not Be Nvidia CEO For Much Longer - Forbes",
"link":"https://news.google.com/rss/articles/CBMipwFBVV95cUxNbnpUM2FfbUdWeFNJOWdhbTE1ZEZneFQ3bHF2SzBHcFdEM3kzN0pjS1dzSHZsT1ZSTXVGSUJ0LW5CdjdOX0xMVkxxRTRUckVvMVZ5VkNpV0N2ZXQ4eUNjbER6VEV1R1JFSkRGUWgtVDZWNFdXRUVjMExFTmdEWkRSVjMySEZqNkpEZXB0NV9WODhLMVM2TlZFRXZWNFVMQ0luMlFTV3l4Zw?oc=5",
"source":"Google News: Nvidia",
"published":1795993228,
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
"title":"Philippine Peso Support From Rate Hikes Is Fading, Analysts Say - Bloomberg.com",
"link":"https://news.google.com/rss/articles/CBMiswFBVV95cUxNTTJodUtsdURaOEJOdEhfYnppMDJIRW5xbGFvNXlKcnlod2labFhTc3VPODZ1Y3BVWDVBMVpTR2pXcVo3aG9CSmhadjBUSG0zZnB5NGQ4SFVQS0VPeVVSa0hUT0xnZ2J6bjFUemY5X3p2amtBdXc3ZWFBOC04bzFObUVUdnBIWjlUQzQwb1U3empCQVhSTHhxMTBoUzFqQnZxb0VjVG92X2NvdjBHRkVVWUpwQQ?oc=5",
"source":"Google News: Fed rate",
"published":1795993200,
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
"title":"Kalshi court fights over prediction markets point to prolonged U.S. regulatory risk - Traders Union",
"link":"https://news.google.com/rss/articles/CBMirAFBVV95cUxNNXFoa2NiYl9hbFhkSTNLNlNBeE0xS1ZYTDZLQ05sV0Q3cl9wd29GaE9BZWZzbXZzejVCWnhOSV9tX3pmRXBoRlQ3d210dzNlbFUzNFM3bnhnOHpLM1k0M2FQbzdjOFpvNTZCM21OZHJoU1N6YnRkd1MwUGdiODN2a2tZODg5amltblBLaXd4MDRRRnBSaTZKNGJybTlKZFNDdmgtTnRLZ1BLX0Nv?oc=5",
"source":"Google News: crypto regulation",
"published":1795992928,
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
"title":"Huawei Convicted in US Sanctions and Fraud Case",
"link":"https://thedefiant.io/frontier/regulation/huawei-convicted-in-us-sanctions-and-fraud-case",
"source":"The Defiant",
"published":1795992876,
"score":-0.885,
"coins":[],
"count":1,
"sources":[
"The Defiant"
],
"macro":false,
"big":false
},
{
"title":"Instead of Rushing to Buy Nvidia, Here Are 3 Artificial Intelligence (AI) Stocks Down More Than 50% to Buy Instead - Yahoo Finance",
"link":"https://news.google.com/rss/articles/CBMilwFBVV95cUxOTmdja1NJSDl0RTh1Tlh6UnVkWGhEVWhoNDV1bHBBZmh0QUd3ZHpQS29TOGpHRnhIX2UtbjBGa1NLMmRFVVlaN1N6X2dMTHBnMktKejdGQks0enpDdlBQX3Y2bGl6U3BqckdQU1VlODJ2NExHLWRvNGFndjdZR0RFd19IOWNDcmtTZlR6UDB6anVTaS0taHBF?oc=5",
"source":"Google News: Nvidia",
"published":1795992295,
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
"title":"Cryptographers Form Group to Advise on Disclosing Breaks",
"link":"https://thedefiant.io/news/security/cryptographers-form-group-to-advise-on-disclosing-breaks",
"source":"The Defiant",
"published":1795992185,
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
"title":"$1.8 Trillion Asset Manager Franklin Templeton Adds HYPE to Crypto ETF - Bitcoin News",
"link":"https://news.google.com/rss/articles/CBMipgFBVV95cUxNdGZVT1lEYlBGWWJudGpqVVFURlVQM2tqaFJwQ2lhYWphb2x3NVJXa0tXTkVwcjRQMFY3QnQtajhRd09HWHdlUm9XdzlwMVZrdk12VGsxb3pSNk5fU0hpVlB3dUpidVhKNGJhRlFaRWwtVE1NX1F2bUQzOWNSSlNNUm9SRU5UemRaQlE2TmJNZkNMQ1lrVDZlU3F6QTFRNkdTSmltOE53?oc=5",
"source":"Google News: crypto regulation",
"published":1795992000,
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
"title":"Russia's crypto pivot shows sanctions work as evasion networks evolve, Latvia FIU says",
"link":"https://www.coindesk.com/policy/2026/11/28/russia-s-crypto-pivot-shows-sanctions-work-as-evasion-networks-evolve-latvia-fiu-says",
"source":"CoinDesk",
"published":1795991820,
"score":-0.38,
"coins":[],
"count":1,
"sources":[
"CoinDesk"
],
"macro":false,
"big":false
},
{
"title":"Telegram's Pavel Durov Faces Another Government Clash - BeInCrypto",
"link":"https://news.google.com/rss/articles/CBMibkFVX3lxTFBEVTlPV0t4VzNJM3NTWjZkT0dOVDFiMnVndWhIbVVwN1p4MTBPdDhheHRYam51bTdlWlMwTEVPQXVwODlSb25DQ3JOR2w2dzdfdHZKSEdmNHktbzM2QWEyQUhTUy1lanRKTDFBOUpB?oc=5",
"source":"Google News: crypto regulation",
"published":1795991725,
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
"title":"Prediction market court moves will take some time: State of Crypto",
"link":"https://www.coindesk.com/policy/2026/11/29/prediction-market-court-moves-will-take-some-time-state-of-crypto",
"source":"CoinDesk",
"published":1795990964,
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
"title":"A 27-billion-parameter AI model runs faster on some PCs without a graphics card",
"link":"https://cryptoslate.com/a-27-billion-parameter-ai-model-runs-faster-on-some-pcs-without-a-graphics-card/",
"source":"CryptoSlate",
"published":1795990216,
"score":0.075,
"coins":[],
"count":1,
"sources":[
"CryptoSlate"
],
"macro":false,
"big":false
},
{
"title":"What Is the Best Crypto to Buy With $50 a Week in 2027? - 24/7 Wall St.",
"link":"https://news.google.com/rss/articles/CBMisgFBVV95cUxNUHhRR014dTk4Q3VTTkxfYjlLSnhrbXhtbGZtRUUxN1NmQXdmR1RUeWFDQUpjVXJuRWh6RDJNd3JwWnMtQWp6V2RNcEYwdThjTENyenNMUGlwNkZ4LTNVYlNjLVppYUVwUl9iMDRfOFp3bHhpNWxrZF9DWTlzTDNsX1NRcWs2VWVuRlZoeGdseDM0RVp2TDZfWjJfTnJFUzl2Z21sNURFSjU2NDI3alViTmFB?oc=5",
"source":"Google News: ethereum",
"published":1795989480,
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
"title":"Kuwait Seizes 362 Bitcoin Mining Machines From Five Homes - TOKENPOST",
"link":"https://news.google.com/rss/articles/CBMiW0FVX3lxTFBQeTJOVWUtS1l5V1RJUGpKZVJrQ0ZwX0dOLXFqMm1zT0VyaVB1eFdxNmJxSC16LUotMkhIeUZ2SjZKTGx1dUdiWXk1NFFuVnVnQmdLZEMwQk1LVms?oc=5",
"source":"Google News: crypto regulation",
"published":1795988836,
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
"title":"Cramer: Why Friday's market rally, which even lifted Nvidia, looks like a turning point - CNBC",
"link":"https://news.google.com/rss/articles/CBMi1AFBVV95cUxPSzBmVkNrNV9ja2Rfb05pNk1meG1FbWd4Y3huRFMxQVQ2alJYaFBMdUNIQnJVd1RxZ1BRRVVJOC0yakxVMWdhem1uZTR1b1VONnczcmZSWVkwMnBKX0hxb3VKSS1uWjRnT21VWEF3ZWY1ZG9FLWlRLVBkQS1NWHlfUFNxYVZoMnFvcXRxcmVqcWszcTlvejhiTVlveGg3X3Vxd3pOa1NacUtlUENMUHhwV0xvdWpPUVVZSHZZRVpiSWNfYlpXeUNyQ29aWWprRkhsUXlRNA?oc=5",
"source":"Google News: Nvidia",
"published":1795988035,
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
"title":"Moreno calls on Khanna to sell stocks, bonds, equities, business interests ‘immediately’ - The Hill",
"link":"https://news.google.com/rss/articles/CBMiggFBVV95cUxNcWVkWVo2TzdZejZxUnVFeVFFQkVYenZLRWtlak5sSGhPandvMDM5a2h1TjBxTlAtYUtFOTFJaGpKdDU3bVpXR0t6MFJNa0NvdERWamxNQVAxb0ZGcXNDUlVuYkVBMHp2UDN1eGZVOG9LYl81WG12dUxJYlR2X3FYS2h30gGHAUFVX3lxTE95TUhiVzg0SVhVaWgyZnpWQ2k2N0szRXVQUWVmenRhYXZfcHAtZjRoRDhjWEcxRjhydUk5TV9tZ0dndFZPbFN3eTZnMXhtcmdxSmJlMWpRRzFVbWdxOWZvQU1faE9qb3dMZTR1YWxwN1ZYSHdxVDNscnJTaU1GWnhLTmVFTk1haw?oc=5",
"source":"Google News: Nvidia",
"published":1795987680,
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
"title":"CZ-backed YZi Labs sent more capital to robotics startups than crypto firms over the last two years",
"link":"https://www.theblock.co/news/deals/2026-11-29-cz-backed-yzi-labs-sent-more-capital-to-robotics-startups-than-crypto-firms-over-the-last-two-years-447626",
"source":"The Block",
"published":1795987282,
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
"title":"'The Dots Add Up': Saylor Hints at Fresh Bitcoin Buy as Strategy Sits Underwater - Bitcoin News",
"link":"https://news.google.com/rss/articles/CBMisgFBVV95cUxPMDJSekNzWHAwaG9lQTVEWjFOZ1RZSGRGSHZOSG9mb3FPSEtPMExWcS1nX3VCS3dVM3ZyQ2ZYZFdQZnZCdVQ2Qy1LV0FmajdZYUhSWUtod3dSR1JMcWZPZzRFSGJDV2lUSWpoeHVfaS1ENWFub1Bub3RwcVI1TUJsUWt5T0dpdlNLdERoUm16MXFvamZXUlEtSW9UbTB3c3JBVGpKSmtfS2NYUG5rVjI2VXJR?oc=5",
"source":"Google News: crypto regulation",
"published":1795987231,
"score":0.221,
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
"title":"Bitcoin price hovers near $59k as investor losses fuel bottom debate",
"link":"https://www.investing.com/news/cryptocurrency-news/bitcoin-price-hovers-near-59k-as-investor-losses-fuel-bottom-debate-5054491",
"source":"Investing.com krypto",
"published":1795986729,
"score":-0.336,
"coins":[
"BTC"
],
"count":1,
"sources":[
"Investing.com krypto"
],
"macro":false,
"big":false
},
{
"title":"India’s Scaler used AI agents to make about 650,000 call attempts in three months",
"link":"https://cryptoslate.com/indias-scaler-used-ai-agents-to-make-about-650000-call-attempts-in-three-months/",
"source":"CryptoSlate",
"published":1795986647,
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
"title":"College class finds that Khanna trades more stocks than anyone in Congress - The Hill",
"link":"https://news.google.com/rss/articles/CBMimwFBVV95cUxPQkFyTEJORGt0THYxcDE4czZmaXFJZV80ZGRqZk0xNjVSQ0pBaHIyN2pfTC1zY3NIRGI4a3I3MmRiUHBYekpiTVRuTC1XcWR3UWZhWEt2QVpLSFFRNU82dXh5RHhlaFBUOGljOTdQMWZkUVd6SGxXRXh5UVY4Tmp6T1lIZ2FMcUlXUmM1Ni1LTElVWkc5SEo0YVNuTdIBoAFBVV95cUxQeV9EOE9hVnJJNWZYXzlJY0x1OXVodnhPSVg3ak1BdHJFVXZwNnV4Z3JsT3pSRWRpbExCMnItZ1lEd2xVN2NPdEdMWmZDbkFZcFA3RDNhZXlieFFZdURxN1NnTHc3b0Q1dTYwbEVOOHcyMjJVc25aVlVta3BqRmNsWE9oX1hHelZNSldfX0s4alpERUs4SEpueGhhREdqYXRl?oc=5",
"source":"Google News: Nvidia",
"published":1795986360,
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
"title":"Korean crypto exchanges seek legal advice on proposed ownership cap - Chosunbiz",
"link":"https://news.google.com/rss/articles/CBMigAFBVV95cUxObE04UGtidVBFaEV0d0FNc1k5ZjNyOExHRFVtRk9PUjhvZXowbEJDWnpZcnFZblF5eDM3OEtZVko5QlY5RGgzcFlQazFrWEREa2FSVVczVFhxRXJDSDAyaGFRX0NLUlVGc21odkY1Y0YzX3RzOEdSLW1XVGJLTmh1NdIBlAFBVV95cUxPMHZkZTk2akd1dTJpalgzV3lYU3I4UkpwTC1FZHhvR3BhM3FKMzl3R1JlRW1WRS0yZGpoRDN1RXZOV2VmeVUwQmhTRU5VUFVudlRBYjJLQ3p6ZWlIaG5jYTNQWDkwMjIwTWNrSnZ1WnlDczFsWGRCSFZ5WU05YmhHWmtOVzZNZ2RrY3l0Mlh4RTB1cEV3?oc=5",
"source":"Google News: crypto regulation",
"published":1795986000,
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
"title":"The Fed Is All but Guaranteed to Hike Rates in December. Here's the Good News for Investors. - The Motley Fool",
"link":"https://news.google.com/rss/articles/CBMisgFBVV95cUxOVi1teFZVZW5rLVRRNDdrNHItLVh0cmJwQ1pnYk5NRFg5dXJyV0FST0R3WUxySnBLQzBLdXpacjZ3bEgyVTZMTWR5UzB0MlF2Q282TFhoblhCNmxDaVc3RVdpV3NOZ0hGaEhHN0c4N2pKazFHWF9VZnVaTFAydFdpSFQ2aTdDNFFkUlJvcUVCZ1ptN3lZQ3VJbjVvTEpjS2tlNHFzcVRnS21ERDVmdFJEYWRn?oc=5",
"source":"Google News: Fed rate",
"published":1795985102,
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
"title":"Nevis Weighs Proposed $1 Billion Tax-Free Crypto Zone - TOKENPOST",
"link":"https://news.google.com/rss/articles/CBMiW0FVX3lxTE1aVEw4a0pFQjlpXzJvdVg3SUdrSV8wZDFDb2ZjRFFnd2RZWkxNdjRTZzNoQm4xTTk2VnM2bmZGdW5pYjBhWGJTdnBLSGI2ZjNCUzNZY0dUVFg5eFE?oc=5",
"source":"Google News: crypto regulation",
"published":1795984824,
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
"title":"Which Top 10 Crypto Has Held Up Best Since Bitcoin Peaked? - 24/7 Wall St.",
"link":"https://news.google.com/rss/articles/CBMitwFBVV95cUxQTGVoMzhZTkx1UTlkSW5NeTk3bjE4VDM0Um52eUdSN1NXaTRZWV9hZy1HVjBNZTFkazFoWV94SzlkVFJYUzIwb0Fnei00a3VId1dpOTJUa0NJNkNxaHFielBBVXh6WWRkMlljdGQtWFpzUU84UEt1UDhMaDZiS3NqdGtPcXpIWHE0NzAtdmRCU3g4OG10aE5lcVRvLTB2ejRwZ2NrZVdCd3ZQYTdYVno4alBHdzVmNWs?oc=5",
"source":"Google News: ethereum",
"published":1795984440,
"score":0.221,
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
"title":"What Jensen Huang's Return Means for Nvidia Investors - The Motley Fool",
"link":"https://news.google.com/rss/articles/CBMinAFBVV95cUxOemlPbTNzbzJyYTdwX1Q3bDZCYjhHSFJHOGRhQ0lJM01VYmFpZTZwaTJKcDJoSzVMRjZKRTlhcGxwNF9hWWhpbU8xaVFOYmZJbU1DaVUwZWxHazR1emVrZ01ZMDB0WFhTRThnSEh0NWxDYjhtR1VEWDg4QW1CQmpJSi11NWRTYk1mejdiRkhqRGF4ZEVpTEhhVDZPOEk?oc=5",
"source":"Google News: Nvidia",
"published":1795982702,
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
"title":"Bond Traders Look to Jobs Data for Clues on Fed’s Rate-Hike Path - Yahoo Finance",
"link":"https://news.google.com/rss/articles/CBMilwFBVV95cUxQU2Q3blJORENUTVFrWG0wb1dySVJOVWYxOWJabGhXTERDdmJtS1EwallVcjM3NWJ6c1VDempSRFlIMTVsb2FlenRLTXBsazVSXzQzWDFtN080LU9XdDFqWjQ1d29BbXY1UG40N0U0SlYxWi1TSUZ1SUtXVmZKc0lEVkdkNEoxMEZnaURRTVc2VmR0cTFJQjNz?oc=5",
"source":"Google News: Fed rate",
"published":1795982400,
"score":0.0,
"coins":[],
"count":3,
"sources":[
"Google News: Fed rate"
],
"macro":true,
"big":false
},
{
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
{
"title":"Leading cryptography researchers launch group for disclosing cryptographic breaks",
"link":"https://www.theblock.co/news/ecosystems/2026-11-29-leading-cryptography-researchers-launch-group-for-disclosing-cryptographic-breaks-447622",
"source":"The Block",
"published":1795981987,
"score":0.245,
"coins":[],
"count":1,
"sources":[
"The Block"
],
"macro":false,
"big":false
},
{
"title":"Binance wins in-principle approval for Bhutan Asia hub - Coinspeaker",
"link":"https://news.google.com/rss/articles/CBMihAFBVV95cUxNdmZ6RUhIQ1hONWpvRGVDTjFkbUNRV013bTNjUTNLdjdJSnZUM01BaTY5NmRRcUM2U3VCWnMtdlp1WThGU3JOblhPM244N1lqektPMFBRcXJsVzFCekVwc1RRWS01MHdDY05DYjVYLU9TVWN2ZGx2MFZ6SHpmN3h5bmNibE7SAYQBQVVfeXFMTXZmekVISENYTjVqb0RlQ04xZG1DUVdNd20zY1EzS3Y3SUp2VDNNQWk2OTZkUXFDNlN1QlpzLXZadVk4RlNyTm5YTzNuODdZanpLTzBQUXFybFcxQnpFcHNUUVktNTB3Q2NOQ2I1WC1PU1VjdmRsdjBWekh6Zjd4eW5jYmxO?oc=5",
"source":"Google News: crypto regulation",
"published":1795981578,
"score":0.77,
"coins":[],
"count":2,
"sources":[
"Google News: crypto regulation"
],
"macro":false,
"big":false
},
{
"title":"Binance secures conditional approval to build regulated Asia hub in Bhutan - Holder.io",
"link":"https://news.google.com/rss/articles/CBMiW0FVX3lxTE11bnJDQjNDZjNISFBpeHdfUzJ5ZTFQeHlVNU5NaXlTTDhsTmFSOEhwUktORkJqcnZtNWxuS01Kb19KTTBldDIwdjc2U01MMzdpMHBCM0tuQzdiYTA?oc=5",
"source":"Google News: crypto regulation",
"published":1795981566,
"score":0.635,
"coins":[],
"count":1,
"sources":[
"Google News: crypto regulation"
],
"macro":false,
"big":false
},
{
"title":"Will Spain's Right-Wing Win Bring a Crypto-Friendly Turn for Bitcoin? - BeInCrypto",
"link":"https://news.google.com/rss/articles/CBMickFVX3lxTE50bF9jTUJvSUUtS1Jkb1o0SHRNdW5RRXRfaFZyeTBRVzVCWE1UczB6a1hUWVpsWndFT2I1UlpWU2lpWnpmaXAyYTE4Wkc3YkpJaWRxSlA5RDNZTG9qNTlQWHJFQnlFN0w0TlQxWW5YUjRZQQ?oc=5",
"source":"Google News: crypto regulation",
"published":1795980414,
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
"title":"Nvidia Is Back Near $150. Here’s What $1,000 Could Be Worth in 5 Years, and the Price I’d Pay to Buy More. - The Motley Fool",
"link":"https://news.google.com/rss/articles/CBMi5AFBVV95cUxPZ3l2aFdaQjJjMk1QVjFqUE9haS1tWnM2Z2VHQjdScXdlRnlLZ3NvR1lZSG9NWjlaZnhxU2I5NzFTb0FBdE1FYTBFLUtmNTdjVHFwUUhZd0ZDeUczWDBkcndtamNWZVVwRjhRN3F2cXNlRFBYZ3U4aWNlNGRKOWR1OGlDaEZhT21sSzY5SUlyei11YnY3S29BRUlzaTdGaGRrb2lhZk5EU1NGeUxtOEIyZmV6R1pScDJzWnR6SmFwNk1mWS1UbW1CZkpXMkFIYnRXQ09DaGNHX205UTZjX2JwbnFWNGY?oc=5",
"source":"Google News: Nvidia",
"published":1795979702,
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
"title":"I’ve been married for 58 years. It’s ‘our’ money, not ‘his’ and ‘hers.’ Why do so many couples keep their finances separate?",
"link":"https://www.marketwatch.com/story/ive-been-married-for-58-years-its-our-money-not-his-and-hers-why-dont-others-feel-the-same-c5745889?mod=mw_rss_topstories",
"source":"MarketWatch",
"published":1795979700,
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
"title":"Ethereum vs Bitcoin: Which Could Recover Faster in 2027? - 24/7 Wall St.",
"link":"https://news.google.com/rss/articles/CBMiswFBVV95cUxQbGVNLWFPN0k1ajVVQjNlQUM3MGRSeE1NM3RaaWdIaVY0QVZWY3cwcFpzZkYzUFZPdXlNUzRGTldUcXVhWmt3STVoRjFuTDJZSk8tellCemd4YmpLNWJqc1VyRFBXNUNWdUZ3R2lYVUh5c0hoMm12b1hGbm11NW5JeW14bUgzQjI3Y3ZZRW5LcVV3anFtSUhQUUxyRGhLVVNud2R0SExUcUo1VmU4eEN6YlV4OA?oc=5",
"source":"Google News: ethereum",
"published":1795979580,
"score":0.0,
"coins":[
"BTC",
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
"title":"I hate that Jensen Huang is back at Nvidia, but I love what it’s done for my 401(k). Am I a hypocrite?",
"link":"https://www.marketwatch.com/story/i-hate-that-jensen-huang-is-back-at-nvidia-but-i-love-what-its-done-for-my-401-k-am-i-a-hypocrite-f63c0303?mod=mw_rss_topstories",
"source":"MarketWatch",
"published":1795978800,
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
"title":"Tiny Caribbean island turns to Bitcoin tycoon to help save its economy as citizenship program ends - ABC News - Breaking News, Latest News and Videos",
"link":"https://news.google.com/rss/articles/CBMipwFBVV95cUxOaG51TUNTWGRKcXVLWTlLeC1seHVQV2ZDdWtIY2hOZldIQTBNQ1RPanl6VnNaNXhXWWxsbzFYT09RRFF2NmRQNnh1ZTdyRTlKQ0tEeE15UmxfSG1fUk1ITmJCOFFYMDJySFBrdVRTMGRyakNiNXlsS0IyN0hRVkdHd01GOG9vU1RSZ0N1Y0pGNkd1S25JbnlUV0txdXdnWmFkUTdXOEJIa9IBrAFBVV95cUxNYVZ3YXFYbnRaMlJKWEE5MFk1OWVURmlDTjZHOXIwTTA4VHlvVnZOd2lHT2pUTFhkWDFpSGF3M211dEhXc1lydjdSLTRURDJqRjRRd0MxYWQwU0RzVS03UW5KUmJrM2ZQN1EwMk5pTUNwNk5QS3drUUNjNU1aeGFzSHFUSHJNVDZEZnpUUFhrY0JSUGtuOFpucVpNcEVnMHZZaGFFdUthUWYzcTNZ?oc=5",
"source":"Google News: bitcoin",
"published":1795977754,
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
"title":"Top cryptographers form review group as rumors swirl over AI breakthroughs in encryption",
"link":"https://www.coindesk.com/tech/2026/11/29/top-cryptographers-form-review-group-as-rumors-swirl-over-ai-breakthroughs-in-encryption",
"source":"CoinDesk",
"published":1795976825,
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
"title":"Nvidia, the OpenAI crystal ball, and a curiously strong US consumer: What to watch this week - Yahoo Finance",
"link":"https://news.google.com/rss/articles/CBMi4wFBVV95cUxQVjlPWm1xUzZ2R0E0X0VHNE9wX29WT2tQdGszeERpZ2NPUERoeEN4TEcxak1yZEpPQnllVFp1QlJ5SU5PVlNqTkFMRGlxVE9EYVFyYU5lRnJQVExFd09lZUtjUzdudkhrQTUwZGUwTEFWREFqeG1SNDVkYmxKZktKNVBVTHVzMkMtMi1RZXNvdzZRemVyU19uVTJ6czIyR0pnNXNjaG5meFpHZml5TzlBMFhSVjllWm8zY2ZwSHJrQ2RBeGJ5eUkyU19INGlMdUdyanlOT0REQjFheUZvUy14LV9Fbw?oc=5",
"source":"Google News: Nvidia",
"published":1795975126,
"score":0.358,
"coins":[],
"count":1,
"sources":[
"Google News: Nvidia"
],
"macro":false,
"big":false
},
{
"title":"Ethereum faces ETF outflow risk as traders consider further impacts on supply dynamics - Traders Union",
"link":"https://news.google.com/rss/articles/CBMimgFBVV95cUxPYzNfSlQyQ2dnUlB1WXg2T1lHVUw2alVYZ2p5V1JodWZabjJzT244dkVGbUFicXpvVXZJY3d3ODZIS0NwMjZ1UGRuUThfUEM1b3JJdFlrZWs3X2xaSllQZTBUOUlyQ1ZmV2RrSUVyMWhzeXdZYWtBQ3RFZ0FLTkMxYXZWcVFDbXFuZ1lDVnVJNDdHVmpNT3V1NGxR?oc=5",
"source":"Google News: ethereum",
"published":1795975101,
"score":-0.635,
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
"title":"Khanna denies knowing Huang allegations before selling Nvidia stock - The Hill",
"link":"https://news.google.com/rss/articles/CBMihwFBVV95cUxQOUtxNHF6ZUw5ZnFxdUNOcUhTSWFxNHdlcXltel9vM1VOWGpmTHRYbEZETUFxYTlOQ0lHVENmMUc4ZmN0OVQ5LVlDeHRtSjd0bUN3bi1xeGFsWWRhOTNjVHM1X29fa25ieUNpU3pyN1FKbV91TGttaVBrVzRnd3JicUxEOHByQlHSAYwBQVVfeXFMTWdGUjBLWUVVMk9HOHRpdEZjaklQWkFmZnF4Q09sUC1qUVNYSHBwOWpCcDlMZDZkS3g0VEtpa1JwOXRoZGJpZ3B1SVl2Ym9JR0FudGw3cDBGWkRWam5BOGN6d2VmclBlTnVta0s4LVN1VmJBM1g3S2MwbDZLc3pwZmdfbFhXS0s1aExZNTY?oc=5",
"source":"Google News: Nvidia",
"published":1795974900,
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
"title":"Fed Rate Hike Fears Pressure S&P 500 and Nasdaq - cwibc.co.id",
"link":"https://news.google.com/rss/articles/CBMibEFVX3lxTE9Ldi1UMC1XeWZ2MVdtWENtSEp6TThUVHR3V282aWVWWkpKb0Jkem9CRUlEM0lhUjNhRVVSTjdfbnREQ0YwR2RpNzdUcV9zNWtTOTlTSnEweEhIWEFhSjJrRUtyTHFFYnJsX09vag?oc=5",
"source":"Google News: Fed rate",
"published":1795974540,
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
"title":"Bitcoin Heads for Its Worst Month Since June 2022",
"link":"https://thedefiant.io/news/markets/bitcoin-heads-for-its-worst-month-since-june-2022",
"source":"The Defiant",
"published":1795974438,
"score":-0.245,
"coins":[
"BTC"
],
"count":1,
"sources":[
"The Defiant"
],
"macro":false,
"big":false
},
{
"title":"Tether burned 4 billion USDT. Global circulation fell by 491 million that day - Cryptonews.net",
"link":"https://news.google.com/rss/articles/CBMiWkFVX3lxTE1rdnlQODdvS2JXdTI0YURyaEJBeU4tNktKWDdQNlBOUWQ2RUNYSDNpaVBwR0RZUTYwVHhzSVpGWl9hWTVXY2w4QUwxaDFEcS14b0tOUndRRzVkZw?oc=5",
"source":"Google News: ethereum",
"published":1795972269,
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
"title":"Asia Crypto Regulation Races Ahead as the U.S. CLARITY Act Remains Stalled - Blockonomi",
"link":"https://news.google.com/rss/articles/CBMingFBVV95cUxNVWdiX0h4dUM2bnR0LXRxYWN5a25fRFNNMlJPZ1FycWlncmNqV0xPZUJCNlZsanUyRFRZQWNySF9Tci16R3VPY1B6OUZFM0hCdmgzUDJnWWsxQm4ybDhySGZLeGFKVjhONXJqVG5Gd2hyUW1mUXhjQXg2Sm1rV29RTElBNXVEWEc2QlFiTC1EM0Nxbnp3R2tNUUxRcGE3UQ?oc=5",
"source":"Google News: crypto regulation",
"published":1795971839,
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
"title":"Bitcoin ETFs Shatter Monthly Outflow Record With $5.5 Billion Exit in November",
"link":"https://decrypt.co/384229/bitcoin-etfs-worst-month-ever-outflows-top-5-billion",
"source":"Decrypt",
"published":1795971662,
"score":-0.336,
"coins":[
"BTC"
],
"count":1,
"sources":[
"Decrypt"
],
"macro":false,
"big":false
},
{
"title":"Steady US Job Growth Set to Keep the Fed’s Focus on Inflation - Bloomberg.com",
"link":"https://news.google.com/rss/articles/CBMisgFBVV95cUxOWFZHUS1tZm51Tm9uSVRDODVGVHFLRWduTjdZMEJQRFpOQW9hSnJweE0yNnJpUlpzal9jblpZNEpBbUUxbDVmTkstZF8yWHlqRG5VSmFpQmlhTzZuTlhtZzhEN0RhM1dSOHlMTkFDRnpEUklna29Rb05KRHB4UDJ2MzFYWWJMXzk0NWdkNEl6QkstUENtbEV3NFF0a1duRlNZRWNRMWFtNUZvT3ZYZEhGcHVn?oc=5",
"source":"Google News: Fed rate",
"published":1795971254,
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
"title":"Dow Futures Brace for Crucial December Open as Fed Rate Fears, Key Technical Ceilings Collide - FXLeaders",
"link":"https://news.google.com/rss/articles/CBMi0AFBVV95cUxOSFFFTFpHRHg5Wk5xN1Y2MU5CVUI1aDlVQkFWbXVqcXJaX0FCSC00dnFkUWpqRXZ0SXJLdVpPSmRfYjF3Ym1aa2VxOGZib3NkVWlHNXMxcWRSc3M2OHpwSDNfbXlmTnd1cURjZWJYZWFKYUdmS012dTljTGlwdmFmNklVRS1sX09oTDlYMUVMTG0tNEtraDRabFBFYWZicy1UR0g2ZUlQV2pXMFc0X1lSS05td0RweHlsUkVlRnRyb3UyazVpSmNpWWRpdXcxRzhR?oc=5",
"source":"Google News: Fed rate",
"published":1795970789,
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
"title":"MARKETS ARE PRICING IN A 99.2% CHANCE OF A FED RATE HIKE. - KuCoin",
"link":"https://news.google.com/rss/articles/CBMickFVX3lxTE8tMEk1dldvZHowUS00d1JPMjRuWER5ZEpLWmxtandvQldfWmM5aTdXZU9nNTJfek44VFNvRFcxQnAtdnhQa0Y1cVlHc05obWN4VnpBNXUzVmZPRXQ1ZmVjcGtVdmRXeGR5ZUpOUGc0U3ppUQ?oc=5",
"source":"Google News: Fed rate",
"published":1795970595,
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
"title":"Nvidia Stock Fell Nearly 33% Without Jensen Huang, Then Jumped 35% on His Return - Yahoo Finance",
"link":"https://news.google.com/rss/articles/CBMilwFBVV95cUxPcUN2TWNqM0s1X1dpVkpYbnVlS2EzTGZzQ0p4c2thZmdiSkhnMU4xaFpxR3hJdG55aHgtdWV6LU15NnR0cDlnVTQ4VEdZcWlEaEhHeVdjMDJHTi1TZEZveEU2dGFrMmpSQmxfYjEzQzJDbTFRME5Va0M3emk3amRwelNvMTVpdFhfWkVaal9IbWtLbzYxa3J3?oc=5",
"source":"Google News: Nvidia",
"published":1795970582,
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
"title":"US Stock Market Faces Major Test This Week as Nvidia CEO Heads to Congress and Fed Rate Hike Fears Mount - Stocks Down Under",
"link":"https://news.google.com/rss/articles/CBMigAFBVV95cUxOWktGbVVhN294ODRqcFJHM3lkSUpXdFpHbElaeER3VDRvTnJacDhpNW1UeUtIeHJ0dXg3cGtBQ1FOdGQxNllxUUdzNG4wc0p1cENEVU5mSXN0YTEzTzdJMTl5My1PQ2FNNXotemZDb3VrZUp0TXpuM0tLeXZrYzN0Mg?oc=5",
"source":"Google News: Fed rate",
"published":1795969830,
"score":-0.891,
"coins":[],
"count":1,
"sources":[
"Google News: Fed rate"
],
"macro":true,
"big":true
},
{
"title":"Bitcoin struggles as Tether's USDT supply on Et... - Pluang",
"link":"https://news.google.com/rss/articles/CBMilwFBVV95cUxOa0U2U3pNMDRMcnJTMWtWYjJOZGNJLUk4c0dCcHNwQ2txZWZjcHFxc0VnMnVvUERXcnNyYVZLVlZneW1Ud1V2OUlObXdwa2ZnbTJ4LU53eUtRR1h4OTE3LVkzT0pDYnNHaUtHenlmUmVjc3lyeXFhajJEdWZOWlpSWkd6NEZyMm1MX3JWcExfOGp5cUJqOVhV?oc=5",
"source":"Google News: ethereum",
"published":1795968383,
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
"title":"What Is Qwen? A Guide to Alibaba’s AI Model Family",
"link":"https://decrypt.co/resources/what-is-qwen-guide-alibaba-ai-model-family",
"source":"Decrypt",
"published":1795968062,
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
"title":"I’m in my 70s and buying a new BMW X1. Should I put my only son on the title?",
"link":"https://www.marketwatch.com/story/im-in-my-70s-and-buying-a-new-bmw-x1-should-i-put-my-only-son-on-the-title-25731040?mod=mw_rss_topstories",
"source":"MarketWatch",
"published":1795968060,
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
"title":"RBC Forecasts 16.5% S&P 500 Upside Despite Interest Rate and Technology Sector Concerns - Yahoo Finance UK",
"link":"https://news.google.com/rss/articles/CBMieEFVX3lxTE5oR0tKSzY5cVd2eDR0RmZ4MVB2MUJ3aUdjRHl3TGNJY2JSSENSbHJObHlYS2luRnB4TzhoeXcyNldKQzdwNkpRVU1GSzBrNmkwSE1NSE9oU2Q5VlJrUVpLS0YyejJiaG1yc1cxRFktZHp0RnNhWml0Xw?oc=5",
"source":"Google News: Fed rate",
"published":1795967520,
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
"title":"How the Fed Sets Rates: EFFR, IORB, ON RRP and SOFR - MLQ.ai",
"link":"https://news.google.com/rss/articles/CBMikwFBVV95cUxPWV8zYXM2TE1EMzRlUk5DNkZfekFPbU5BdGoyUnhFZWRQUy1rYzk4NDFyQV85Si1uYzFtekxFX3lObDh5RVpfT3Z5STZ0ZGZmWU5ma0JFMmM2aFVMOTczY1RRcTdKM1JqOEdtRG5VTTN5UlpCTmp2d2pYUWxqWTBqaVNFTFVCMU5hTUhEM2g5bjRrTGc?oc=5",
"source":"Google News: Fed rate",
"published":1795967309,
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
"title":"A 66-year-old nurse is facing down retirement with just $500 saved. Who’s to blame?",
"link":"https://www.marketwatch.com/story/a-66-year-old-nurse-faces-retirement-with-just-500-saved-whos-to-blame-4249a0fd?mod=mw_rss_topstories",
"source":"MarketWatch",
"published":1795967100,
"score":-0.149,
"coins":[],
"count":1,
"sources":[
"MarketWatch"
],
"macro":false,
"big":false
},
{
"title":"Nvidia Stock Forms Death Cross Ahead of GTC, Jensen Huang Testimony - Benzinga",
"link":"https://news.google.com/rss/articles/CBMisAFBVV95cUxONDhTdlNkaVZTenEtaXN4QkFfVENnWEdaNlZlNUt1VU1sM1ZaOVo3SVNYUVlLcTNBR2duZmNnSW1FdWZzdTZ6dFhRR1o3QVh1MVR0ZUNMR1BnamJGenNKMERma2hqS1FoOHZTaTE3b0FKUTlWckVTR0l3UFFHa3VmdGFpemVyTHVaNU1RZzRlLVRhWW1GTmZoVzg1aE1PWExhTEZMbjliUFZSVWc0Vmw2Tg?oc=5",
"source":"Google News: Nvidia",
"published":1795966207,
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
"title":"My husband secretly sends his ex-wife $1,500 a month after she lost her job. We have $2.4 million saved. Has he lied by omission?",
"link":"https://www.marketwatch.com/story/my-husband-secretly-sends-his-ex-wife-1-500-a-month-after-she-lost-her-job-we-have-2-4-million-saved-has-he-lied-by-omission-ede1972a?mod=mw_rss_topstories",
"source":"MarketWatch",
"published":1795965300,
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
"title":"SocGen says stocks won’t see a sustained rally until March, and shares 2 smart trades to make in the meantime - Business Insider",
"link":"https://news.google.com/rss/articles/CBMipwFBVV95cUxPeXBGNy1JT1VxU09pQ1NVR1JsNHBDcElLTFRKa3lfbEw2Ml95bXM4a0p2NFo3ZHVNSDhTOURzRmZWVzM2QUUyNnhGcjY5ajdfWllVR2FOZTgwVXp3UU10SkdmMmhYNWpKdkZOUzBKQXluYm9ESDNacktSaXhOOEhUcVk2VUt3LUd0STB2ckY5S3hfVld0dzVKQW9nY2U2a24yUFdWZzJGdw?oc=5",
"source":"Google News: Fed rate",
"published":1795965000,
"score":0.782,
"coins":[],
"count":1,
"sources":[
"Google News: Fed rate"
],
"macro":false,
"big":false
},
{
"title":"Samsung Wallet Supports USDC on Both Solana and Sui",
"link":"https://thedefiant.io/converge/tradfi-and-fintech/samsung-wallet-supports-usdc-on-both-solana-and-sui",
"source":"The Defiant",
"published":1795964973,
"score":0.124,
"coins":[
"SOL"
],
"count":1,
"sources":[
"The Defiant"
],
"macro":false,
"big":false
},
{
"title":"🚨 Asia is racing to regulate crypto while America is falling behind. - Moomoo",
"link":"https://news.google.com/rss/articles/CBMisgFBVV95cUxOMTVDUktFMkZ4RWdGeXRVdTM2WXcxTnktcGx3RnZVa3BrWXFjbFRrclBKYmNVZzZZNFRxcE1MdTRNMFFyQmMwODVHemFSejZ4Z3B0aUd4UGZOalhmM042WlpabmxGbXJIMktOblh6QXFWWnJhOU85bkJ6MlBTUEstc1VINHlRUk1fYzFfZmN4bHJ2cUJoZy0wemF2andWQ0tsSnEyQ09CYVR4TGhBd0NJVV9B?oc=5",
"source":"Google News: crypto regulation",
"published":1795964882,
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
"title":"Daniel Lacalle: The Coming “Monetary Tsunami” – When to Buy Bitcoin & Gold",
"link":"https://bitcoinmagazine.com/videos/daniel-lacalle-the-coming-monetary-tsunami-when-to-buy-bitcoin-gold",
"source":"Bitcoin Magazine",
"published":1795964429,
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
"title":"AI stock turmoil, Fed rate fears: What investors are watching on Wall Street next week - The Times of India",
"link":"https://news.google.com/rss/articles/CBMiigJBVV95cUxOczZqc3lrV3Fhd0djajV6VGdfMXhBckhLSjBBV01WdldjN2lkSUp6dVBIbWhVTWpla0Y5MVJXV1RUd0JfcXdEUFNHbFJ1VzdHN2xnbVp5dG1EenNYaXFPOGltZkl3WXY2Rm9neTJ2b3pqZzNWNGR2YTQ5Z09mZGE2UDBlSFBZOUtpNWo4Q1FZQUpTSUUxTEViUEpET0dJUXlBczhJNV94dmdHRjNTd0FDUFVqTXE2Q2UwU1BRV1psUG5XbGlBNEZRaEJxMmhoQ1J6YTlqN3ZVa1p4ZHh6Q3JVTzdZT3c0ZXBnbU9ubHktblNWaTQ0Z0tkZzAySW16TGFHbHhCX3g1M0h1d9IBjwJBVV95cUxNSjRpUUZGY1hYUkc2eXRLcEN4VEI0S2xHRGlIU0wtbFNJanZUWk92OUhjTUFMNlZvdHh0RlVsMU01UzEzZGdvTG1oMXdJQ21kQkJxT3QwRVVtc0lOZVQ3YnpKaDF1QXZBenRMOTFCcFoweVRxTjlSUnFEMjZoVC1CbVZSZDRfZDJ1THI2ZTJrdjFnb0RoNGVRWWQ3bzVhVmtrR1VjN0Zod0VlUkZKNUNGV2JnYzlqUVQtbWFaWWl0RkV1Rk12TVpQUWREdkFPWDdrTkxMRGVhTUd1R0xfVXFndkkydUhadWRhd3BkeUZfWGRkV2c2YlhvMnFYQ1VTT1NNWmRBNkpXQlZYXzVVNGVJ?oc=5",
"source":"Google News: Fed rate",
"published":1795963380,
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
"title":"Ethereum whale unlocks $18M after 4 years amid ongoing market weakness and ETF outflows - Pluang",
"link":"https://news.google.com/rss/articles/CBMiogFBVV95cUxPVTd6QkJKVHBOVmZ6cnU3cnJFUjVUcmk3V1BKQk9jLWxSaDMyRHk5bVExQUdqYXBHd1pkMDFUUnMtNkdrbmktajZIOXdQWnoxQ05CVnhfbUktenZjRUZ2VjhVd1lCWXZGa2EyVjlydEo1TjZqUGJsbnVHSk9IQzZCdWQ3aU1QS1c3R0tKN1M3YUY1UVB3UzUzTDA0alR0LUJ0RGc?oc=5",
"source":"Google News: ethereum",
"published":1795961278,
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
"title":"Fed rate hike uncertainty weighs on S&P 500, NASDAQ amid market declines - Crypto Briefing",
"link":"https://news.google.com/rss/articles/CBMinwFBVV95cUxNcDgzUDZZdERUb2tnU3RIOUVJZzRPUzV4YTN2OWJuaF9CdkJ6N2JNMVlEWjhKQUEtcXliSjAweUd2aFdtNkxoa0Z0SjZRNndIQ1JJNll0NVpTdUg3aHpvYmFRcFlWcUJHT2RrUlN4WHE5Q0xYOTBQa3J5WHZFWU51eTFPejBDVkZiVGE3ZFItR3RGUDRrdGdzOWN2Z2EyWlE?oc=5",
"source":"Google News: Fed rate",
"published":1795961127,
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
"title":"A stock-market bottom could be forming — but the Fed remains a wild card - MarketWatch",
"link":"https://news.google.com/rss/articles/CBMiswFBVV95cUxQYnBOLWFqYURfdG14ZU9kbjdnUUtCMUdQYTNucWt3eDV0WWV4YVZVNDFQb2lpdnJvTDJyTG90VExDNmtGamdPVEtBa0RuN3dFXzVmMVVRdDhJTWtwRlBRWVVwTEp3OWNVNlJrQWRHNlNnM1lSbUN0bkFkeVE3STUyY1BpNWRtaXBVYXZNQjhDMF9GbGlEXy1EaEVWS0lZMFVoanVzalJqRnlOd2cyV0lvaldNRQ?oc=5",
"source":"Google News: Fed rate",
"published":1795960800,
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
"title":"Ethereum Price Prediction: Whale Unstakes 11,106 ETH After Four Years - Coinpaper",
"link":"https://news.google.com/rss/articles/CBMinAFBVV95cUxOamd3Rzd6VVpyUUdZRFZLdnEtWE1uZkZiNXJEOUI5MnhueFpBaF9JUHdlQ2h0M0lqTk9lTTRBaGE4UXJPYm5BVFdZNm51bWpKT05HcHMtN2lxVFpPbnM0UWdKMlVNMXMwbUd0TWN6cnZKVDFVMFZZX0R4T3lsSDM3T2hSTW80a1ZTWnJQTjdlSGNOdFJPNXljY0FNdXc?oc=5",
"source":"Google News: ethereum",
"published":1795960614,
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
"title":"Nvidia Stock Fell Below $150 Again, Even With Jensen Huang Back. Is It a Bargain Buy? - The Motley Fool",
"link":"https://news.google.com/rss/articles/CBMixgFBVV95cUxNcEVaM1hEMDRrWXpxVUxZdzI1UHdHVTdUMHZlX0cxTnp4V2RYWlN5TWVVcEVCY0tTcDkwRnRMWGVHV3pnS1BvNEM2cVc3dXBveWVGSXJLenZnRUE0YVNnSThFYk5nS2w3a2ZNNFRKbXROSEgyM2NEY1pCdUg1SHoxWTJyem1Jc1RCXzFuSjNlM3RpM2hoeFQ1UTRtZmRSWDY5VE81dlZYTnFaNUlmVHgxQ2RYVkRyczZzYjdpRzVGSmlDLXZrN2c?oc=5",
"source":"Google News: Nvidia",
"published":1795959721,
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
"title":"Is XRP a Security or a Commodity? The SEC's Answer Comes With an Important Catch - Coinpaper",
"link":"https://news.google.com/rss/articles/CBMitAFBVV95cUxNaGQ2U09nbEFhZVBDdU1EeU4zdUNXcWRnR0taSFJyM3BvVUQ2WHpTR1oycE9palZaYTNieFFQTGJvOUM4VHltbFJlRlBqa3lVRWNELTVOUGlhSzMteWpRNFFPNmRudC1WaUEyTFpObGFaNXVXbElpcjVyc2czQms2U2RHZ0xDQ1ZvekNzOTl2VmE0UEctaEQtc1lZR2tsaXo5ZHNLNjZvMy1LWENTX1lFRnUtc1I?oc=5",
"source":"Google News: crypto regulation",
"published":1795959711,
"score":0.0,
"coins":[
"XRP"
],
"count":1,
"sources":[
"Google News: crypto regulation"
],
"macro":false,
"big":false
},
{
"title":"Massachusetts Crypto ATM Ban Faces Jan. 5 Passage, Signing Deadline - TOKENPOST",
"link":"https://news.google.com/rss/articles/CBMiW0FVX3lxTE9qYjFTZjN1UGlrYWVjOC1fUXJkZFlVRmZyMUlpZGZoT0hvdnJmclJlM2YyN1Y2VC1JMlhmbThDQkt0eFN0dEJQLWdZZDJkT3dGOGNNUGtmTDRkZ1E?oc=5",
"source":"Google News: crypto regulation",
"published":1795958934,
"score":-0.905,
"coins":[],
"count":1,
"sources":[
"Google News: crypto regulation"
],
"macro":false,
"big":true
},
{
"title":"Ethereum and Bitcoin prices may rise post-Anthr... - Pluang",
"link":"https://news.google.com/rss/articles/CBMinAFBVV95cUxNdjdBS2VVZjNZX2hMam9zN3JuNm1ZdkgwVVNtRldUenpBaXg5MmpNZU02SnNXZGlJWVNFVGlESmYwcTNSRS1KRHNzbjBQMlZpMjdZbGZPeEd5Y0FFd3hsOFdyTVhuaVVUcmNzVmJ2SmZHUkhDcHRYWTFJbFEtWWF0V3JCUHA5SUlUSWcyVXdzM0RJa2g2Vjc5bTZfeDA?oc=5",
"source":"Google News: ethereum",
"published":1795958749,
"score":0.422,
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
"title":"Ethereum risks dropping below $1,000 if it brea... - Pluang",
"link":"https://news.google.com/rss/articles/CBMipgFBVV95cUxQN1VHaXZPenJJM1hMSFlhMk1JNW1EYkNSdmVhRXFTY3A4MGxtSnE4TXBlemp3NVEyclkwVHdSc3hub1J1UzVmS2FuT2lRdzVKNDM2UjJPeU1WaVhfWGZiSW5YVUZVX1lVdlRxdlJwWm1MaGFHNVNLTUx2VEdlbVpZNEk0cHYzRXk3MnM0T3pKZFo2YmhZclNWOWpqWlkwZm5FTjFPc1F3?oc=5",
"source":"Google News: ethereum",
"published":1795958668,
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
"title":"Massachusetts Crypto ATM Ban Bill Faces Jan. 5 Deadline - TradingView",
"link":"https://news.google.com/rss/articles/CBMiuAFBVV95cUxNWHpoMWZtbG5BSTg3TS1MbXlSYTh2R3hTXzU2a0h6QmNUY2pRTkRuTThHeTRGN2hSX1B2ZEFQd011NUw2OWp6X2xuekxQYzJ3eE5VZXNFQzlJY0d2M0V6S2hBN1RXUk5WaGk1aDNpMTk5Z2lSTGE1a1psM1VPVkNmbjNoWmJ3NDlCVWdLaE5OMUdjNjBhMUVJbjdyZ3Jyc29HLVR6bjZhUERkanJ3RUlIYVVkZEVXMS1E?oc=5",
"source":"Google News: crypto regulation",
"published":1795958648,
"score":-0.905,
"coins":[],
"count":1,
"sources":[
"Google News: crypto regulation"
],
"macro":false,
"big":true
},
{
"title":"Cyprus subsidiary vs branch for crypto (2026): a founder's cost and set-up plan - Global Advisory Experts",
"link":"https://news.google.com/rss/articles/CBMipgFBVV95cUxPNl9zOUFKNl9mS1BjdTV5ckFLdWd1VFVfSHBpOWd0VTVRZ0o4eS15NEVwakVIYzBtTlZXMmhkZlZkcjFWNVJ5ODdVZzNTVjJTenFJekFnRTJodHZjZXhxWU5BVHJOcmhyX3dEVDE2LXg5S2Zxcl9HRmYyM0g3OHVaTlVlbktJVVNUVHNGSktwWTJYYWd1amttREJPRGhzc2xFY0VNenp3?oc=5",
"source":"Google News: crypto regulation",
"published":1795958367,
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
"title":"Crypto ATM kiosks face potential January deadline in Massachusetts: Report",
"link":"https://cointelegraph.com/news/crypto-atm-kiosks-face-potential-january-deadline-in-massachusetts?utm_source=rss_feed&utm_medium=rss&utm_campaign=rss_partner_inbound",
"source":"Cointelegraph",
"published":1795958280,
"score":-0.037,
"coins":[],
"count":2,
"sources":[
"Cointelegraph",
"Google News: crypto regulation"
],
"macro":false,
"big":false
},
{
"title":"Bank of Japan Warns Stablecoins Could Fragment Global Money - BeInCrypto",
"link":"https://news.google.com/rss/articles/CBMicEFVX3lxTE1vUlpOa2F0dVRfNDlrZ1IwdlJyTU9aZ1FZYkNtXzhzUmFveUtjQlpZaDRtR2lBUEhLZDZjdThVQjVMRkRRQnR2RkdUS19NMVRVbHJHM295eHp4X1J4QTRLZTZ3dlU0U2NNLW9WajVQRDM?oc=5",
"source":"Google News: crypto regulation",
"published":1795958150,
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
"title":"Ethereum Whale Exits 11,106 ETH Stake as $25M Loss Estimate Faces Questions - Bitcoin Foundation",
"link":"https://news.google.com/rss/articles/CBMiuwFBVV95cUxQNlVKTHFVWnozbWNUekM0Sm9MVlpaM0QyV1ZoalRaNjEtQkp6cjRiM1NNNGpya09UeVhBbWFjYWlERmdiRjVwMjZRZVo1YnUyVVB5WU02eG8tQ09IQjdqbGhkU1VMcjNMWGJQdDFsTFJuRWNiRUtDcDNKRE1JN3ZseGJvcm1lZFczR3lybk9ET095VHVlVG9lZEhkMjd0aTJfaUQ2Q2I4NVJJNjlvNGE2cmhsLXA0bk9IaFow?oc=5",
"source":"Google News: ethereum",
"published":1795957814,
"score":-0.422,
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
"title":"China to Shift Digital Identity to Blockchain in March 2027 - Cointribune",
"link":"https://news.google.com/rss/articles/CBMilgFBVV95cUxQSEZmQzY0M3VjTE1BX3F5QlZweC16TWd3TVRSXy00MFVvN0VhWUlJX1Vmem05X3NZRFc0aHM5YTM2bzdtWnZyZ0E0Rl9ra1NmcngtT2VsczdHdlYyaE1YOFp1QjFEdldIMWV4a3lSODBJR1BWc2ttLWQxcGV2OXkyaEtRUTBRZzVqWEZLa0o2dXJFUkFOY0E?oc=5",
"source":"Google News: crypto regulation",
"published":1795957500,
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
"title":"Crypto market faces longest weekly losing streak since 2022 - Traders Union",
"link":"https://news.google.com/rss/articles/CBMilgFBVV95cUxNUDZvZmlTVDhVMzZOcnJmX1NRRFFIOWtCdS1GdmRZT3pab1U5OWdacGVkWXRxN3lZNGlFZmlpT3hKTFBMakZVV3l6aGNxUzZVNHhBc3RvTVVXUjVwd250SERpdnlaNno1YXhmODhuQWpKclV2M2ljQjVMZ2NHOVMtUndlLVFJQ3lYYkRuVzJsNDlVZ3FkZUE?oc=5",
"source":"Google News: ethereum",
"published":1795957098,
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
"title":"USD/CHF Climbs as Fed Rate-Hike Bets Lift Treasury Yields, Eyes Break Above 0.8400 - VT Markets",
"link":"https://news.google.com/rss/articles/CBMixgFBVV95cUxPbDhKRXlMZ3BZNV85RkVzdGZPclU0T002TVZfRksyM2o3ZkltbnVSSnBxUlp4cGFpUkYwaU5OMjR1ckgwODR3WUx6b1h1MmZHcmp2UkQ1Xzd2NnJEUU1ELXJvV0pqOC02SFkzNHdHeGViOEdOU0lpa2N0MEg5UVlwMjNiRGJCQ0RxTmFORDVRbmNMSWx5azZyQ1BCNXNjTXJOdzVtSS1kWGk5OWM4WXZWbDRHOTFyRExRNHZQUHBSdkt1QW1ybFE?oc=5",
"source":"Google News: Fed rate",
"published":1795957048,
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
"title":"Prediction: Here's What $1,000 Invested in Nvidia Could Be Worth by 2030 - The Motley Fool",
"link":"https://news.google.com/rss/articles/CBMimAFBVV95cUxNaFYxaVZKZE9HdFJ0QmdCMnJiS2NTVHIxd0ZpMEEwRmw3NDdULWN2ZlNjbFc2Wm5FSVRDcnU1dC1yaEJpSktUSHI1MGZGYkdkMHA4eGJUeDB1eGZjdFdFVzk5X3ROVEtwRVlOWndHSWxVbEMteVJUallLcm5rZXhncGx3LVZxNTFmdC1DbmZZazlhaU5sWHlKQw?oc=5",
"source":"Google News: Nvidia",
"published":1795956300,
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
"title":"Tether Burns 4 Billion USDT from Ethereum Treasury - KuCoin",
"link":"https://news.google.com/rss/articles/CBMijAFBVV95cUxPcEdOS1FzMmVzZ2tIVzU5TXNOSW1WeEk1LXBWUXV1SXhWaUtvUXhOTmFKWUdoV1VsTm40SnlSUGR1MFVFVExZTUYyMnpWRnBrOFE0VlBwOU1hVkEwUE5naU1jR29SOU03V20zdG56aGl2WE5vZXZRc21VeDVsQ19IZEN1M05ab01SVHQzcg?oc=5",
"source":"Google News: ethereum",
"published":1795956245,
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
"title":"Binance founder CZ blasts ‘outrageously false’ Netflix FTX show ‘The Altruists’",
"link":"https://www.coindesk.com/business/2026/11/29/former-binance-boss-cz-blasts-outrageously-false-netflix-ftx-show-the-altruists",
"source":"CoinDesk",
"published":1795956237,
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
"title":"XRP and Ethereum long positions dip slightly; S... - Pluang",
"link":"https://news.google.com/rss/articles/CBMijgFBVV95cUxPMGdTM244S2pLTWJIRVBwLTBVeUkza2Z4SlZlRDBSWmp1WEI5WlQ2dkdNbW9KaHl5OFdMNE4zVC12cDRzbkwybTNYOGNHeFJQeDRTemtXb2xmc01DRk9scmFqZjVKVER6dW1XQXVVUVdZeFpkTUhMNXpvN1BkMVViM20xaklvYXJTSXlPT2hn?oc=5",
"source":"Google News: ethereum",
"published":1795955975,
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
"title":"The SEC’s custody proposal could leave some client crypto unstaked - CryptoSlate",
"link":"https://news.google.com/rss/articles/CBMilAFBVV95cUxOUzdBVzlBc0JXMEFzX2FQWlBNSExOeEFxc2loMVJvZDZ3VHE4VUlaWlFXM3RVNXZnWUNDNUEybmgtMENEeWdXN0VJclVBOHFvbmlaYmhTaWxEU1Ruc0hDUm9hcTVCM3M3NXp1Q2tNTldYd0piQWthX0t1ZGtNaUh4dFJxMGxBa2FlUFEtQUgzNVZ0ZmJ6?oc=5",
"source":"Google News: crypto regulation",
"published":1795954852,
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
"title":"Ethereum price drops 46% in 2026, risks falling to $1,000 amid Fed hikes and ETF outflows - Pluang",
"link":"https://news.google.com/rss/articles/CBMihAFBVV95cUxNLW1QQlY2Si1Uenhoc0NJUFNTWmRYNmxORTJtMmF4Zkd6eGNTZld4ejE4YlAyVUo5MzdOYXFUQkRDaFJlQ3BKQkJKNUZzRHYzMTl1TjlXa0xDLWRLei1GSjEta2lHSmlwQkViSUFhMUxLczE2WUxCbGVLaTQyc3k2V00yaEw?oc=5",
"source":"Google News: ethereum",
"published":1795954047,
"score":-0.905,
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
"title":"Ethereum Price Prediction: Could ETH Drop to $1,000? - KuCoin",
"link":"https://news.google.com/rss/articles/CBMiiwFBVV95cUxPNnEtYkluazVpNlQzakg1QUxvbFNhYkZCMDNwalRvMmFOSnEyV2tyM3dOTk1JY1pjZGFOVEhJZDNGYS1uZjU0dWZ6RElFYTN1LTZjeFZKMUlQYjdwamRNWXBJeDhNMDFUY2M2QUZleWZsVzVJUTh4TllOMWNSWllkcXBOd0lwN3I3UnVJ?oc=5",
"source":"Google News: ethereum",
"published":1795953795,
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
"title":"Ether (ETH) rises 1.25% in one hour to $1,626 d... - Pluang",
"link":"https://news.google.com/rss/articles/CBMiqwFBVV95cUxOd1NqWTRZb04wcVJIM0tabmFRektMb0N1ZmNuWVIyQ0tpZUUtRjVNaS1CNFFidVFIYVAycmhVQ1A5a3JybUMxbWVVLXZCTlVjZW1fYnJBVkE0QmMtaEItMWktenFJbjR2aDBmTUZIWjIzZHdfeEgxWXU5a1hYNHMyOWlib0hKSmJkWm0xLWpsZm5WNzFOcXYwQnRueWxaVWNnN0dDU2xROHMtVVU?oc=5",
"source":"Google News: ethereum",
"published":1795953781,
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
}
],
"trending":{
"title":"Trendy na CoinGecko: EVAA Protocol (EVAA), World Liberty Financial (WLFI), Euler (EUL), Pudgy Penguins (PENGU), FIGHT (FIGHT), Pons (PONS), Bitcoin (BTC)",
"link":"https://www.coingecko.com/en/highlights/trending-crypto",
"summary":"Nejhledanější mince za posledních 24 h (bez sentimentu).",
"published":1796036400,
"source":"CoinGecko trending",
"kind":"trend",
"first_seen":1796038689,
"id":"d0b6c695be239451",
"score":0.0,
"words":[],
"coins":[],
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
"new":1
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
"new":0
},
{
"name":"Google News: crypto regulation",
"kind":"regulace",
"ok":true,
"items":60,
"new":25
},
{
"name":"Google News: Nvidia",
"kind":"trhy",
"ok":true,
"items":60,
"new":7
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
"new":2
}
],
"errors":[],
"rules":{
"risk_per_trade":0.01,
"sl_atr":1.5,
"tp_sl":2.0
}
};
