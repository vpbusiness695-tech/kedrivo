"""Hlídač funkčnosti: každý běh zapíše čas a výsledek do data/zdravi.json.

- 3 selhání po sobě → 🚨 „Kedrivo nefunguje“ (posílá scripts/selhani.py z kroku workflow,
  takže to funguje i když program spadne nebo se ani nespustí),
- po obnovení → „✅ Kedrivo znovu běží“,
- mezera mezi běhy delší než 45 min (GitHub běh vynechal) → upozornění.
"""
import os
import traceback

from . import storage
from .config import MISSED_RUN_MIN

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


def record_ok(h, now_s):
    """Vrací True, pokud se tím Kedrivo zotavilo z ohlášeného výpadku."""
    recovered = h.get("alerted_down", False)
    h.update(last_run=now_s, last_ok=now_s, consecutive_failures=0, alerted_down=False)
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
