"""Hlídač funkčnosti: každý běh zapíše čas a výsledek do data/zdravi.json.

- 3 selhání po sobě → 🚨 „Kedrivo nefunguje“ (posílá scripts/selhani.py z kroku workflow,
  takže to funguje i když program spadne nebo se ani nespustí),
- po obnovení → „✅ Kedrivo znovu běží“,
- mezera mezi běhy delší než MISSED_RUN_MIN (25 min) → upozornění,
- verze 3: statistika za 24 h (počet běhů, kolik včas, nejdelší mezera) a varování posledního běhu.
"""
import os
import traceback

from . import storage
from .config import MISSED_RUN_MIN, ON_TIME_GAP_MIN

FILE = "zdravi.json"
TEST_FILE = "test_selhani.json"


def load():
    return storage.load(FILE, {"last_run": 0, "last_ok": 0, "consecutive_failures": 0,
                               "last_error": "", "alerted_down": False, "history": []})


def check_test_switch():
    """Testovací přepínač: data/test_selhani.json {"aktivni": true} → běh úmyslně selže."""
    t = storage.load(TEST_FILE, {"aktivni": False})
    if t.get("aktivni"):
        raise RuntimeError("Testovací selhání (data/test_selhani.json – přepínač „aktivni“)")


def gap_minutes(h, now_s):
    if not h.get("last_run"):
        return 0
    return (now_s - h["last_run"]) / 60


def record_ok(h, now_s, warnings=None):
    """Vrací True, pokud se tím Kedrivo zotavilo z ohlášeného výpadku."""
    recovered = h.get("alerted_down", False)
    h.update(last_run=now_s, last_ok=now_s, consecutive_failures=0, alerted_down=False)
    h["warnings"] = list(warnings or [])[:20]
    if warnings:
        h["last_warning"] = [now_s, "; ".join(warnings)[:500]]
    h["history"] = (h.get("history", []) + [[now_s, "ok", ""]])[-300:]
    storage.save(FILE, h)
    return recovered


def record_fail(now_s, exc):
    h = load()
    msg = "".join(traceback.format_exception_only(type(exc), exc)).strip()[:500]
    h["consecutive_failures"] = h.get("consecutive_failures", 0) + 1
    h["last_run"] = now_s
    h["last_error"] = msg
    h["recorded_run"] = os.environ.get("GITHUB_RUN_ID", "")
    h["history"] = (h.get("history", []) + [[now_s, "chyba", msg]])[-300:]
    storage.save(FILE, h)


def missed(h, now_s):
    g = gap_minutes(h, now_s)
    return g if g > MISSED_RUN_MIN else None


def stats_24h(h, now_s):
    """Běhy za posledních 24 h: kolik jich bylo, kolik přišlo včas (≤ ON_TIME_GAP_MIN po předchozím),
    nejdelší mezera (včetně mezery od posledního běhu do teď) a poslední chyba."""
    since = now_s - 24 * 3600
    hist = sorted(x for x in h.get("history", []) if x[0] >= since - 3 * 3600)
    times = [x[0] for x in hist]
    runs = [x for x in hist if x[0] >= since]
    gaps = []
    for a, b in zip(times, times[1:]):
        if b >= since:
            gaps.append((b - a) / 60)
    on_time = sum(1 for g in gaps if g <= ON_TIME_GAP_MIN)
    tail = (now_s - times[-1]) / 60 if times else None
    max_gap = max(gaps + ([tail] if tail is not None else []), default=None)
    errs = [x for x in runs if x[1] != "ok"]
    return {
        "runs": len(runs), "ok": sum(1 for x in runs if x[1] == "ok"), "errors": len(errs),
        "on_time": on_time, "on_time_of": len(gaps),
        "on_time_pct": round(on_time / len(gaps) * 100) if gaps else None,
        "max_gap_min": round(max_gap) if max_gap is not None else None,
        "expected": 24 * 60 // 10,
        "last_error": h.get("last_error", "") if errs else "",
        "last_error_ts": errs[-1][0] if errs else None,
        "warnings": h.get("warnings", []),
    }
