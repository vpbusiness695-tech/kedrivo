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
}
COIN_NAMES = {"BTC": "Bitcoin", "ETH": "Ethereum", "SOL": "Solana", "XRP": "XRP", "BNB": "BNB"}
PAPER_COINS = ["BTC", "ETH"]  # papírové obchody jen BTC a ETH

# --- Účet a pravidla rizika (kedrivo.md, sekce 3) -----------------------
START_CAPITAL = 2000.0
RISK_PER_TRADE = 0.01          # 1 % kapitálu na obchod
MIN_REWARD_RISK = 2.0          # poměr zisk : riziko minimálně 2 : 1
MAX_OPEN_TRADES = 2
DAILY_LOSS_LIMIT = 0.03        # 3 % kapitálu (lze změnit)
WEEKLY_LOSS_LIMIT = 0.06       # 6 % kapitálu (lze změnit)
LOSS_STREAK = 3                # po 3 ztrátách v řadě ...
LOSS_STREAK_PAUSE_H = 24       # ... pauza 24 h
YELLOW_SIZE_FACTOR = 0.5       # při středním riziku poloviční pozice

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
MISSED_RUN_MIN = 45            # mezera mezi běhy delší než 45 min = upozornění
MIN_RUN_GAP_MIN = 6            # běh do 6 min po předchozím úspěšném se přeskočí (cron-job.org + plán GitHubu)

# --- Fear & Greed, likvidace, funding -------------------------------------
FNG_URL = "https://api.alternative.me/fng/?limit=8"
OKX_BASE = "https://www.okx.com"
LIQ_BIG_USD_H = 50_000_000     # likvidace za hodinu (5 mincí, OKX) nad tímto = vysoké
FUNDING_EXTREME = 0.0005       # |funding| nad 0,05 % za 8 h = extrémní

# --- Ceny ---------------------------------------------------------------
COINGECKO_BASE = "https://api.coingecko.com/api/v3"
DAILY_REFRESH_H = 12           # roční (denní) data stačí obnovit 2× denně
HISTORY_REFRESH_MIN = 55       # 5min a hodinové řady jen jednou za hodinu (limity CoinGecko)
HTTP_USER_AGENT = "Mozilla/5.0 (X11; Linux x86_64) Kedrivo/1.0 (osobni projekt)"
