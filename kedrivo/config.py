"""Nastavení Kedriva. Hodnoty označené „lze změnit“ upravuj tady.

PRAVIDLO ZMĚN (PLAN.md): parametry obchodování se mění nejdřív po 30 uzavřených obchodech od poslední
změny, vždy jen jeden parametr najednou, a každá změna = nová CONFIG_VERSION + řádek v CONFIG_CHANGES.
Kedrivo hlídá, jestli se parametr obchodování nezměnil bez zvýšení CONFIG_VERSION (pošle upozornění).
"""
from pathlib import Path

# Seznam změn nastavení obchodování (datum, verze, co, proč). Nejnovější nahoře.
CONFIG_CHANGES = [
    ("27. 12. 2026", "v6.2", "„Papír – jen graf“ zastaven (žádné nové obchody, historie zůstává); účet Odmítnuté "
                             "se zobrazuje jako součet „kolik by stály odmítnuté návrhy“ místo kapitálu",
     "jen graf: naživo ze +17 % na −12 % za měsíc, ve zpětném testu na ověření ztráta; odmítnuté bez limitů "
     "spadly pod nulu, kapitál tam nedává smysl"),
    ("24. 12. 2026", "v6.1", "jen účet „Papír – denní graf“: každý další obchod stejným směrem má 70 % velikosti "
                             "(dřív 50 %, hodinové účty beze změny); hodinové návrhy v Telegramu nesou upozornění, "
                             "že jsou jen informace",
     "zpětný test denního grafu: lepší ve vývoji (−115 $ místo −276 $) i v ověření (+465 $ místo +101 $), "
     "propad podobný (7,2 % místo 8,2 %); viz kedrivo-v6.md"),
    ("30. 11. 2026", "v6.0", "pravidla A1–A4 přidána VYPNUTÁ (jen ve stínu a ve zpětném testu); bezpečná vylepšení: "
                             "váhy zdrojů zpráv, ztrátové hodiny (jen můj účet), riziko krachu, srovnání s BTC, deník "
                             "rozhodnutí", "kedrivo-v6.md"),
    ("30. 11. 2026", "v5.0", "návrh „jen z grafu“ má vlastní skóre 0–100 z grafových složek (trend 40, RSI 20, "
                             "volatilita 15, riziko trhu 15, zisk:riziko 10), práh 70 beze změny; obchoduje ho jen "
                             "samostatný papírový účet „Papír – jen graf“, mně se nenavrhuje",
     "kedrivo-v5.md – dřív měl strop 35 bodů a nemohl nikdy vzniknout; zpětný test: na ověření −0,06 R"),
    ("30. 11. 2026", "v4.0", "dávkování podle šance (faktor kvality), strop 3 % na obchod, poplatky, skluz, "
                             "funding, časový stop 24 h, kontrola pozdního vstupu, jedna zpráva = jeden obchod",
     "kedrivo-v4.md"),
    ("30. 11. 2026", "v3.1", "riziko na obchod 2 %, denní limit 6 %, týdenní 12 %, celkové riziko 4 %, pozice 3× kapitál",
     "moje rozhodnutí"),
    ("30. 11. 2026", "v3.0", "10 mincí, korelace, celkové riziko, přísnější zprávy", "kedrivo-v3.md"),
]
CONFIG_VERSION = "v6.2"

ROOT = Path(__file__).resolve().parent.parent
DATA_DIR = ROOT / "data"
DOCS_DIR = ROOT / "docs"
WEB_DIR = Path(__file__).resolve().parent / "web"

TIMEZONE = "Europe/Prague"

# --- Mince ---------------------------------------------------------------
# zkratka -> id na CoinGecko
COINS = {
    "BTC": "bitcoin",
    "ETH": "ethereum",
    "SOL": "solana",
    "XRP": "ripple",
    "BNB": "binancecoin",
    "DOGE": "dogecoin",
    "ADA": "cardano",
    "AVAX": "avalanche-2",
    "LINK": "chainlink",
    "LTC": "litecoin",
}
COIN_NAMES = {"BTC": "Bitcoin", "ETH": "Ethereum", "SOL": "Solana", "XRP": "XRP", "BNB": "BNB",
              "DOGE": "Dogecoin", "ADA": "Cardano", "AVAX": "Avalanche", "LINK": "Chainlink", "LTC": "Litecoin"}
PAPER_COINS = list(COINS)      # verze 3: papírový účet obchoduje všechny mince
MAJOR_COINS = ["BTC", "ETH"]   # podle nich se počítá volatilita v riziku trhu
MAP_COINS = ["BTC", "ETH", "SOL", "XRP", "BNB"]  # velké větve myšlenkové mapy, ostatní v jedné větvi

# --- Účet a pravidla rizika (kedrivo.md, sekce 3) -----------------------
START_CAPITAL = 2000.0
RISK_PER_TRADE = 0.02          # 2 % kapitálu na obchod (lze změnit; 30. 11. 2026 zvýšeno z 1 %)
MIN_REWARD_RISK = 2.0          # poměr zisk : riziko minimálně 2 : 1
MAX_OPEN_TRADES = 4            # verze 3: víc mincí; celkové riziko hlídá MAX_TOTAL_RISK
DAILY_LOSS_LIMIT = 0.06        # 6 % kapitálu (lze změnit; dřív 3 %)
WEEKLY_LOSS_LIMIT = 0.12       # 12 % kapitálu (lze změnit; dřív 6 %)
LOSS_STREAK = 3                # po 3 ztrátách v řadě ...
LOSS_STREAK_PAUSE_H = 24       # ... pauza 24 h
YELLOW_SIZE_FACTOR = 0.5       # při středním riziku poloviční pozice
MAX_RISK_PER_TRADE = 0.03      # tvrdý strop na jeden obchod po všech úpravách (lze změnit)

# --- Dávkování podle šance (verze 4) ---------------------------------------
# pásma skóre kvality (dřív results.QUALITY_BUCKETS): (od, do včetně, popisek)
QUALITY_BUCKETS = [(60, 69, "60–69"), (70, 79, "70–79"), (80, 101, "80+")]
QUALITY_SIZE_TABLE = {         # faktor podle pásma skóre ve fázi A (lze změnit)
    "60–69": 0.5,
    "70–79": 1.0,
    "80+": 1.0,                # ve fázi A se NIKDY nezvětšuje
}
CALIBRATION_MIN_N = 50         # od kolika uzavřených obchodů v pásmu se smí přejít do fáze B (lze změnit)
KELLY_FRACTION = 0.25          # čtvrtinový Kelly (lze změnit)
QUALITY_FACTOR_MIN = 0.5       # (lze změnit)
QUALITY_FACTOR_MAX = 1.5       # nikdy víc než 1,5× normální velikost (lze změnit)
CALIBRATION_WINDOW = 200       # počítá se z posledních N uzavřených obchodů pásma (lze změnit)
CALIBRATION_Z = 1.645          # Wilsonův interval 90 % (oboustranný) → dolní hranice
DRAWDOWN_NO_UPSIZE = 0.05      # propad nad 5 % od maxima → faktor kvality max 1,0 (lze změnit)
CALIBRATION_FAIL_STREAK = 20   # fáze B s f ≤ 0 tolikrát po sobě → pásmo zpět do fáze A

# --- Náklady (verze 4): platí jen pro obchody otevřené od verze 4 ----------------
FEE_RATE = 0.0005              # poplatek za stranu (taker), 0,05 % z hodnoty pozice (lze změnit)
SLIPPAGE_RATE = 0.0002         # skluz za stranu, 0,02 % (lze změnit)
APPLY_FUNDING = True           # započítávat funding futures každých 8 h (lze změnit)
FUNDING_HOURS_UTC = (0, 8, 16)

# --- Časový stop, pozdní vstup, jedna zpráva = jeden obchod (verze 4) --------
MAX_HOLD_H = 24                # obchod bez cíle 1 se po 24 h zavře (lze změnit)
MAX_ENTRY_DRIFT_R = 0.3        # max posun ceny od návrhu ve prospěch obchodu, v R (lze změnit)
NEWS_REUSE_H = 24              # (lze změnit)
NEWS_SIMILARITY = 0.8          # podobnost titulků, od které jde o tutéž zprávu

# --- Korelace a celkové riziko (verze 3) -----------------------------------
CORRELATED_SIZE_FACTOR = 0.5   # každý další obchod stejným směrem má poloviční velikost (lze změnit)
# 26. 12. 2026: ruční pozastavení mincí (moje rozhodnutí) – žádné nové návrhy ani papírové obchody do daného času
# (Praha); otevřené obchody běží dál. Po uplynutí se mince sama zase zapne.
COIN_PAUSE = {"LINK": "2027-01-02 22:00", "SOL": "2027-01-02 22:00"}


def paused_coins(now_s):
    """Mince ručně pozastavené v čase now_s → {mince: čas konce (unix s)}."""
    from datetime import datetime
    from zoneinfo import ZoneInfo
    out = {}
    for sym, until in COIN_PAUSE.items():
        ts = datetime.strptime(until, "%Y-%m-%d %H:%M").replace(tzinfo=ZoneInfo(TIMEZONE)).timestamp()
        if now_s < ts:
            out[sym] = int(ts)
    return out


# 27. 12. 2026 (moje rozhodnutí): „Papír – jen graf“ už neotevírá nové obchody – hodinové návrhy jen z grafu
# prodělávají naživo (−12 % za měsíc) i ve zpětném testu. Historie zůstává, otevřené obchody by doběhly.
PAPIR_GRAF_ACTIVE = False

DAILY_CORRELATED_SIZE_FACTOR = 0.7  # v6.1: jen „Papír – denní graf“ (obchody drží až 10 dní, 0,5 je skoro nepouštělo)
MAX_TOTAL_RISK = 0.04          # součet rizika otevřených obchodů max 4 % kapitálu (lze změnit; dřív 2 %)
MAX_NOTIONAL_MULT = 3.0        # součet hodnoty pozic max 3 × kapitál (lze změnit; dřív 1,5×)
MIN_SIZE_SHARE = 0.25          # menší než 25 % normální velikosti → návrh se nedá

# --- Taktika (sekce 5, verze 2) -------------------------------------------
SMA_PERIOD = 50                # 50hodinový průměr
RSI_PERIOD = 14
ATR_PERIOD = 14
RSI_OVERBOUGHT = 70
RSI_OVERSOLD = 30
SL_ATR_MULT = 1.5              # stop-loss 1,5 × ATR
TP1_R = 1.5                    # cíl 1 = 1,5R (částečný výstup)
TP2_R = 2.0                    # cíl 2 = 2R (minimálně 2 : 1)
TP_SL_MULT = TP2_R             # zpětná kompatibilita
TP1_EXIT_SHARE = 0.5           # u cíle 1 se zavře polovina pozice, SL jde na vstup
MIN_QUALITY = 60               # minimální skóre kvality návrhu (0–100)
SUGGESTION_VALID_H = 2         # návrh platí 2 hodiny
SENTIMENT_SIGNAL = 0.25        # „silný“ sentiment mince
STRONG_NEWS = 0.6              # „silná“ jednotlivá zpráva (|skóre|)
STRONG_NEWS_MAX_AGE_H = 6      # silná zpráva se počítá jen pár hodin
SUGGESTION_COOLDOWN_H = 2      # stejná mince a směr se znovu navrhne až po vypršení platnosti

# --- Přísnější zprávy (verze 3) --------------------------------------------
MIN_NEWS_COUNT = 5             # sentiment mince se plně počítá až od 5 zpráv za 24 h
SENTIMENT_DEADZONE = 0.10      # |sentiment| pod 0,10 = žádný signál ze zpráv
MIN_QUALITY_CHART_ONLY = 70    # návrh „jen graf“ potřebuje vyšší skóre
CHART_ONLY_FOR_ME = False      # verze 5: návrhy „jen z grafu“ mně do Telegramu NEchodí – obchoduje je jen
                               # samostatný papírový účet „Papír – jen graf“ (zpětný test: −0,06 R) (lze změnit)
INCIDENT_WEIGHT = 0.3          # zpráva o hacku protokolu/mostu/peněženky váží pro minci jen 30 %

# --- Návrhy na webu (verze 3) ---------------------------------------------
WATCH_MIN_QUALITY = 50         # „Sledované“: kandidáti od tohoto skóre
REPRICE_ATR = 0.5              # návrh se přepočítá, když se cena vzdálí o víc než 0,5 × ATR
INVALID_HYSTERESIS = 5         # návrh zneplatní až skóre pod MIN_QUALITY − 5 (ne při každém zakolísání)

# --- Riziko trhu (sekce 3) ----------------------------------------------
SUDDEN_MOVE_PCT = 3.0          # náhlý pohyb: víc než 3 % za hodinu
RISK_YELLOW_FROM = 35          # skóre 0–100
RISK_RED_FROM = 60
STRONG_NEGATIVE_SENTIMENT = -0.5
MACRO_BLOCK_MIN = 30           # ±30 min kolem makro události: žádné návrhy, riziko min. 🟡
MACRO_ALERT_MIN = 30           # 🚨 upozornění 30 min před událostí
MACRO_WATCH_H = 48

# --- Zprávy ---------------------------------------------------------------
NEWS_KEEP_H = 48               # jak dlouho si pamatovat zpracované zprávy
NEWS_WINDOW_H = 24             # sentiment a dashboard: posledních 24 h
LLM_ENABLED = False            # vrstva 2 (jazykový model) – ve verzi 1 vypnuto

# --- Důležité zprávy (verze 2) -------------------------------------------
IMPORTANT_NEWS_SCORE = 0.6     # |skóre| >= 0,6 → 🚨
IMPORTANT_NEWS_MAX_AGE_H = 3   # posílat jen čerstvé zprávy
QUIET_SUMMARY_DEFAULT = True   # 10minutové souhrny chodí potichu (vypnout /ticho)

# --- Plánované přehledy (Europe/Prague) ----------------------------------
MORNING_HOUR = 8               # ranní přehled v 8:00
WEEKLY_WEEKDAY = 6             # neděle
WEEKLY_HOUR = 20               # týdenní report ve 20:00

# --- Hlídač funkčnosti ----------------------------------------------------
FAIL_ALERT_AFTER = 3           # po 3 selháních v řadě 🚨 „Kedrivo nefunguje“
MISSED_RUN_MIN = 25            # mezera mezi běhy delší než 25 min = upozornění
ON_TIME_GAP_MIN = 15           # běh „včas“ = do 15 min po předchozím
MIN_RUN_GAP_MIN = 6            # běh do 6 min po předchozím úspěšném se přeskočí (cron-job.org + plán GitHubu)

# --- Fear & Greed, likvidace, funding -------------------------------------
FNG_URL = "https://api.alternative.me/fng/?limit=8"
OKX_BASE = "https://www.okx.com"
LIQ_BIG_USD_H = 50_000_000     # likvidace za hodinu (všechny mince, OKX) nad tímto = vysoké
FUNDING_EXTREME = 0.0005       # |funding| nad 0,05 % za 8 h = extrémní

# --- Ceny ---------------------------------------------------------------
COINGECKO_BASE = "https://api.coingecko.com/api/v3"
DAILY_REFRESH_H = 12           # roční (denní) data stačí obnovit 2× denně
HISTORY_REFRESH_MIN = 55       # 5min a hodinové řady jen jednou za hodinu (limity CoinGecko)
HIST_COINS_PER_RUN = 4         # historie se stahuje postupně, nejvýš 4 mince za běh
DAILY_COINS_PER_RUN = 2        # roční řady nejvýš 2 mince za běh
OKX_CANDLES = True             # stop-loss a cíle podle 1min svíček OKX (nejvyšší/nejnižší cena)
HTTP_USER_AGENT = "Mozilla/5.0 (X11; Linux x86_64) Kedrivo/1.0 (osobni projekt)"


# --- Verze 6 / A: pravidla obchodování – VYPNUTÁ, dokud je neověří zpětný test ------------------
# Zapnout jen když na ověřovacích datech zlepší průměrné R a nezhorší max. propad o víc než 20 %;
# zapnutí = nová CONFIG_VERSION, vždy jen jedno pravidlo. Vypnutá pravidla se počítají „ve stínu“.
TRAILING_ENABLED = False       # A1 posuvný stop-loss po cíli 1 (lze změnit)
TRAILING_ATR_MULT = 1.5        # vzdálenost posuvného stopu v ATR (lze změnit)
HTF_FILTER_ENABLED = False     # A2 filtr vyššího (denního) trendu (lze změnit)
HTF_SMA_DAYS = 20              # denní průměr (lze změnit)
BTC_LEADER_ENABLED = False     # A3 bitcoin jako vůdce – jen altcoiny (lze změnit)
BTC_LEADER_MOVE_ATR = 1.0      # (lze změnit)
BTC_LEADER_HOURS = 4
PRICE_CONFIRM_ENABLED = False  # A4 potvrzení reakce ceny na zprávu (lze změnit)
PRICE_CONFIRM_VOL_MULT = 1.5   # objem svíčky vs. průměr 20 svíček (lze změnit)
PRICE_CONFIRM_WAIT_H = 2       # jak dlouho čekat na potvrzení (lze změnit)
RULE_MAX_DD_WORSE = 0.20       # pravidlo nesmí zhoršit max. propad o víc než 20 % (zpětný test)

# --- Verze 6 / B: bezpečná vylepšení (zapnutá) --------------------------------------------------
SOURCE_WEIGHTING_ENABLED = True  # B1 váha zdrojů zpráv podle výsledků (lze změnit)
SOURCE_MIN_N = 15              # (lze změnit)
SOURCE_WEIGHT_MIN = 0.5        # (lze změnit)
SOURCE_WEIGHT_MAX = 1.5        # (lze změnit)
SOURCE_WEIGHT_STEP = 0.1       # váha se mění nejvýš o 0,1 za den
HOUR_FILTER_ENABLED = True     # B2 obchodní hodiny podle dat – blokuje jen můj účet (lze změnit)
HOUR_FILTER_MIN_N = 20         # (lze změnit)
HOUR_FILTER_MAX_R = -0.2       # pásmo s průměrným R pod −0,2 se blokuje
MC_RUNS = 5000                 # B3 riziko krachu: počet simulací
MC_TRADES = 200                # … obchodů v jedné simulaci
MC_MIN_N = 30                  # … minimum uzavřených papírových obchodů
MC_SEED = 42
JOURNAL_ANSWER_H = 6           # B5 na otázky deníku se čeká nejvýš 6 h

# --- Parametry obchodování hlídané kvůli CONFIG_VERSION (verze 4) ------------------
TRADING_PARAMS = [
    "RISK_PER_TRADE", "MAX_RISK_PER_TRADE", "MIN_REWARD_RISK", "MAX_OPEN_TRADES", "DAILY_LOSS_LIMIT",
    "WEEKLY_LOSS_LIMIT", "LOSS_STREAK", "LOSS_STREAK_PAUSE_H", "YELLOW_SIZE_FACTOR", "CORRELATED_SIZE_FACTOR", "DAILY_CORRELATED_SIZE_FACTOR", "PAPIR_GRAF_ACTIVE",
    "MAX_TOTAL_RISK", "MAX_NOTIONAL_MULT", "MIN_SIZE_SHARE", "SMA_PERIOD", "RSI_PERIOD", "ATR_PERIOD",
    "RSI_OVERBOUGHT", "RSI_OVERSOLD", "SL_ATR_MULT", "TP1_R", "TP2_R", "TP1_EXIT_SHARE", "MIN_QUALITY",
    "MIN_QUALITY_CHART_ONLY", "CHART_ONLY_FOR_ME", "SENTIMENT_SIGNAL", "STRONG_NEWS", "MIN_NEWS_COUNT", "SENTIMENT_DEADZONE",
    "QUALITY_BUCKETS", "QUALITY_SIZE_TABLE", "CALIBRATION_MIN_N", "KELLY_FRACTION", "QUALITY_FACTOR_MIN",
    "QUALITY_FACTOR_MAX", "CALIBRATION_WINDOW", "DRAWDOWN_NO_UPSIZE", "FEE_RATE", "SLIPPAGE_RATE",
    "APPLY_FUNDING", "MAX_HOLD_H", "MAX_ENTRY_DRIFT_R", "NEWS_REUSE_H",
    "TRAILING_ENABLED", "TRAILING_ATR_MULT", "HTF_FILTER_ENABLED", "HTF_SMA_DAYS", "BTC_LEADER_ENABLED",
    "BTC_LEADER_MOVE_ATR", "PRICE_CONFIRM_ENABLED", "PRICE_CONFIRM_VOL_MULT", "PRICE_CONFIRM_WAIT_H",
    "SOURCE_WEIGHTING_ENABLED", "SOURCE_MIN_N", "SOURCE_WEIGHT_MIN", "SOURCE_WEIGHT_MAX",
    "HOUR_FILTER_ENABLED", "HOUR_FILTER_MIN_N", "HOUR_FILTER_MAX_R",
]


def trading_params_hash():
    """Otisk hodnot parametrů obchodování – změna bez nové CONFIG_VERSION se ohlásí."""
    import hashlib
    import json
    g = globals()
    vals = {k: g.get(k) for k in TRADING_PARAMS}
    return hashlib.sha1(json.dumps(vals, sort_keys=True, default=str).encode()).hexdigest()[:12]
