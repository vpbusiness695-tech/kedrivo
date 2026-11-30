"""Nastavení Kedriva. Hodnoty označené „lze změnit“ upravuj tady."""
from pathlib import Path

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

# --- Korelace a celkové riziko (verze 3) -----------------------------------
CORRELATED_SIZE_FACTOR = 0.5   # každý další obchod stejným směrem má poloviční velikost (lze změnit)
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
