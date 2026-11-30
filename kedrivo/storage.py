"""Ukládání stavu jako JSON do složky data/."""
import json
import os
import tempfile

from .config import DATA_DIR


def load(name, default):
    path = DATA_DIR / name
    if not path.exists():
        return default
    try:
        with open(path, encoding="utf-8") as f:
            return json.load(f)
    except (OSError, json.JSONDecodeError) as exc:
        print(f"[varování] {name} nejde načíst ({exc}), začínám s výchozí hodnotou")
        return default


def save(name, obj, compact=False, lines=False):
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    path = DATA_DIR / name
    fd, tmp = tempfile.mkstemp(dir=DATA_DIR, suffix=".tmp")
    with os.fdopen(fd, "w", encoding="utf-8") as f:
        if lines:
            json.dump(obj, f, ensure_ascii=False, indent=0, separators=(",", ":"))
        elif compact:
            json.dump(obj, f, ensure_ascii=False, separators=(",", ":"))
        else:
            json.dump(obj, f, ensure_ascii=False, indent=1)
    os.chmod(tmp, 0o644)
    os.replace(tmp, path)
