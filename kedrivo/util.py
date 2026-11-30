"""Pomocné funkce: čas a české formátování čísel."""
from datetime import datetime, timezone
from zoneinfo import ZoneInfo

from .config import TIMEZONE

TZ = ZoneInfo(TIMEZONE)
NBSP = " "


def now_utc():
    return datetime.now(timezone.utc)


def ts(dt):
    """datetime -> unix sekundy (int)."""
    return int(dt.timestamp())


def from_ts(t):
    return datetime.fromtimestamp(t, timezone.utc)


def local(dt_or_ts):
    dt = from_ts(dt_or_ts) if isinstance(dt_or_ts, (int, float)) else dt_or_ts
    return dt.astimezone(TZ)


def fmt_dt(dt_or_ts):
    d = local(dt_or_ts)
    return f"{d.day}. {d.month}. {d.year} {d:%H:%M}"


def fmt_time(dt_or_ts):
    return f"{local(dt_or_ts):%H:%M}"


def num(x, dec=2, sign=False):
    """Číslo po česku: mezera jako oddělovač tisíců, čárka jako desetinná."""
    if x is None:
        return "–"
    s = f"{abs(x):,.{dec}f}".replace(",", NBSP).replace(".", ",")
    if x < 0 and float(s.replace(NBSP, "").replace(",", ".")) != 0:
        return "−" + s
    return ("+" + s) if sign else s


def price(x):
    """Cena v USD s rozumným počtem desetinných míst."""
    if x is None:
        return "–"
    if x >= 1000:
        dec = 0
    elif x >= 10:
        dec = 2
    elif x >= 1:
        dec = 3
    else:
        dec = 4
    return num(x, dec) + NBSP + "$"


def usd(x, sign=False):
    return num(x, 2, sign) + NBSP + "$"


def pct(x, dec=1, sign=True):
    return num(x, dec, sign) + NBSP + "%"
