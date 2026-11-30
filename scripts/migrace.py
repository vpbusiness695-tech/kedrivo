"""Kontrola stavu účtů před a po přesunu dat (verze 6 / B6).

  python scripts/migrace.py souhrn <složka_data>             → vypíše kapitál a otevřené obchody účtů
  python scripts/migrace.py porovnej <složka_A> <složka_B>   → skončí chybou, když stav nesedí na korunu

Používá jen standardní knihovnu (běží ve workflow i bez instalace balíčků).
"""
import json
import sys
from pathlib import Path

BOOKS = ["papir.json", "moje_obchody.json", "odmitnute.json", "papir_graf.json"]


def summary(folder):
    folder = Path(folder)
    out = {}
    for f in BOOKS:
        p = folder / f
        if not p.exists():
            continue
        b = json.loads(p.read_text(encoding="utf-8"))
        capital = round(b.get("start_capital", 0) + sum(t.get("pnl", 0) for t in b.get("closed", [])), 2)
        out[f] = {
            "kapital": capital,
            "uzavreno": len(b.get("closed", [])),
            "otevrene": sorted([t["id"], t["coin"], t["direction"], round(t["entry"], 8), round(t["sl"], 8),
                                round(t.get("qty", 0), 10)] for t in b.get("open", [])),
        }
    return out


def main(argv):
    if len(argv) >= 2 and argv[0] == "souhrn":
        print(json.dumps(summary(argv[1]), ensure_ascii=False, indent=1))
        return 0
    if len(argv) >= 3 and argv[0] == "porovnej":
        a, b = summary(argv[1]), summary(argv[2])
        for f in sorted(set(a) | set(b)):
            sa, sb = a.get(f), b.get(f)
            ok = sa == sb
            label = "OK " if ok else "CHYBA"
            cap = f"kapitál {sa['kapital'] if sa else '–'} / {sb['kapital'] if sb else '–'}"
            op = f"otevřené {len(sa['otevrene']) if sa else '–'} / {len(sb['otevrene']) if sb else '–'}"
            print(f"{label} {f}: {cap}, {op}")
        if a != b:
            print("Stav účtů po přesunu NESEDÍ – přesun zastaven.")
            return 1
        print("Stav účtů sedí na korunu.")
        return 0
    print(__doc__)
    return 2


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
