"""Makro kalendář: automaticky z ForexFactory (veřejný JSON, tento týden) + ruční záznamy.

Soubor data/makro_kalendar.json:
  "udalosti": ruční záznamy (dlouhodobý kalendář FOMC/CPI) – upravuj ručně,
  "auto": stažené události (přepisují se), "auto_updated": čas posledního stažení.
"""
import re
from datetime import datetime

import requests

from . import storage
from .config import HTTP_USER_AGENT

FILE = "makro_kalendar.json"
FF_URL = "https://nfs.faireconomy.media/ff_calendar_thisweek.json"
REFRESH_S = 6 * 3600

# (regex na anglický název, český název, druh)
TYPES = [
    (r"^Core CPI", "Jádrová inflace USA (CPI)", "cpi"),
    (r"^CPI", "Inflace USA (CPI)", "cpi"),
    (r"Core PCE", "Inflace PCE (sleduje ji Fed)", "pce"),
    (r"^PCE", "Inflace PCE", "pce"),
    (r"Federal Funds Rate", "Fed – rozhodnutí o sazbách (FOMC)", "fed"),
    (r"FOMC Statement", "Fed – prohlášení FOMC", "fed"),
    (r"FOMC Press Conference", "Fed – tisková konference", "fed"),
    (r"FOMC Meeting Minutes", "Zápis z jednání Fedu (FOMC)", "minutes"),
    (r"Fed Chair", "Projev šéfa Fedu", "fed_speech"),
    (r"Non-Farm Employment Change", "Pracovní trh USA (NFP)", "nfp"),
    (r"Unemployment Rate", "Nezaměstnanost USA", "nfp"),
    (r"Average Hourly Earnings", "Mzdy USA", "nfp"),
    (r"^PPI|Core PPI", "Ceny výrobců USA (PPI)", "ppi"),
    (r"Advance GDP|Prelim GDP|Final GDP", "HDP USA", "gdp"),
    (r"Retail Sales", "Maloobchodní tržby USA", "retail"),
    (r"Main Refinancing Rate", "ECB – rozhodnutí o sazbách", "ecb"),
    (r"ECB Press Conference|Monetary Policy Statement", "ECB – tisková konference", "ecb"),
]
EUR_TYPES = {"ecb"}
GROUP_NAME = {"cpi": "Inflace USA (CPI)", "nfp": "Pracovní trh USA (NFP, nezaměstnanost, mzdy)",
              "pce": "Inflace PCE (sleduje ji Fed)", "ppi": "Ceny výrobců USA (PPI)"}

REACTION = {
    "cpi": "Vyšší než očekávaná inflace obvykle znamená déle vysoké sazby → tlak na krypto i akcie; nižší bývá pro krypto pozitivní. Pohyb 1–3 % během minut není výjimkou.",
    "pce": "PCE je inflace, kterou sleduje Fed: vyšší než očekávání = negativní pro krypto, nižší = pozitivní. Reakce bývá menší než u CPI.",
    "fed": "Trh reaguje hlavně na odchylku od očekávání a na tón: jestřábí (déle vysoké sazby) = negativní, holubičí = pozitivní. Volatilita trvá i během tiskové konference.",
    "minutes": "Zápis z FOMC hýbe trhem méně než samotné rozhodnutí, ale jestřábí tón může srazit riziková aktiva.",
    "fed_speech": "Projev šéfa Fedu může trh rozhoupat, pokud naznačí změnu směru sazeb.",
    "nfp": "Silný trh práce = méně důvodů snižovat sazby (spíš negativní pro krypto), slabý = naopak. Reakce bývá prudká v prvních minutách.",
    "ppi": "Ceny výrobců předznamenávají inflaci; vyšší než očekávání = spíš negativní.",
    "gdp": "Velké překvapení v HDP může změnit očekávání sazeb; jinak bývá reakce mírná.",
    "retail": "Silná spotřeba = méně prostoru pro snížení sazeb; reakce krypta bývá mírná.",
    "ecb": "Na krypto má menší vliv než Fed; sleduj hlavně EUR/USD a celkovou náladu.",
    "jine": "Očekávej zvýšenou volatilitu kolem zveřejnění.",
}


def _classify(title, country):
    for rx, name, kind in TYPES:
        if re.search(rx, title):
            if (kind in EUR_TYPES) != (country == "EUR"):
                continue
            return name, kind
    return None, None


def _ts(iso):
    return int(datetime.fromisoformat(iso.replace("Z", "+00:00")).timestamp())


def update(now_s, errors, force=False):
    cal = storage.load(FILE, {"udalosti": []})
    if not force and now_s - cal.get("auto_updated", 0) < REFRESH_S:
        return cal
    try:
        r = requests.get(FF_URL, headers={"User-Agent": HTTP_USER_AGENT}, timeout=20)
        r.raise_for_status()
        raw = r.json()
    except (requests.RequestException, ValueError) as exc:
        errors.append(f"Makro kalendář (ForexFactory): {str(exc)[:80]}")
        return cal
    groups = {}
    for ev in raw:
        country = ev.get("country")
        if country not in ("USD", "EUR"):
            continue
        name, kind = _classify(ev.get("title", ""), country)
        if not name or (country == "USD" and ev.get("impact") not in ("High", "Medium")):
            continue
        try:
            t = _ts(ev["date"])
        except (KeyError, ValueError):
            continue
        key = (t, kind)
        if key in groups and kind in GROUP_NAME:
            groups[key]["nazev"] = GROUP_NAME[kind]
        if kind == "fed" and "Federal Funds Rate" in ev.get("title", ""):
            name = "Fed – rozhodnutí o sazbách (FOMC)"
            if key in groups:
                groups[key]["nazev"] = name
        g = groups.setdefault(key, {"nazev": name, "cas_ts": t, "druh": kind, "detail": [], "zdroj": "ForexFactory"})
        if ev.get("forecast") or ev.get("previous"):
            g["detail"].append({"co": ev["title"], "ocekavani": ev.get("forecast", ""), "predchozi": ev.get("previous", "")})
    cal["auto"] = sorted(groups.values(), key=lambda x: x["cas_ts"])
    cal["auto_updated"] = now_s
    storage.save(FILE, cal)
    return cal


def events(now_s, cal=None, past_min=60, ahead_days=14):
    """Sloučené události (ruční + automatické), seřazené podle času."""
    cal = cal or storage.load(FILE, {"udalosti": []})
    out = []
    for a in cal.get("auto", []):
        out.append({**a, "ts": a["cas_ts"]})
    for m in cal.get("udalosti", []):
        try:
            t = _ts(m["cas"])
        except (KeyError, ValueError):
            continue
        kind = m.get("druh") or ("fed" if "FOMC" in m.get("nazev", "") or "Fed" in m.get("nazev", "") else
                                 "cpi" if "CPI" in m.get("nazev", "") else "jine")
        if any(abs(a["ts"] - t) <= 90 * 60 and a["druh"] == kind for a in out):
            continue  # automatický záznam má přednost (obsahuje očekávání)
        out.append({"nazev": m.get("nazev", "Makro událost"), "ts": t, "druh": kind, "detail": [], "zdroj": "ručně"})
    res = []
    for e_ in out:
        minutes = (e_["ts"] - now_s) / 60
        if -past_min <= minutes <= ahead_days * 1440:
            e_["min"] = round(minutes, 1)
            e_["hodin"] = round(minutes / 60, 1)
            e_["reakce"] = REACTION.get(e_["druh"], REACTION["jine"])
            res.append(e_)
    return sorted(res, key=lambda x: x["ts"])
