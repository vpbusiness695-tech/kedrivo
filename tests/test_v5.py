"""Testy verze 5: zpětný test na krátké vymyšlené řadě cen."""
import math

import pytest

from kedrivo import signals, sizing
from kedrivo.config import FEE_RATE, MAX_HOLD_H, SLIPPAGE_RATE
from scripts import backtest as bt

H = 3600
T0 = 1_700_000_000 // H * H


def flat(n, price=100.0, coin="BTC"):
    return {coin: [(T0 + i * H, price, price + 0.05, price - 0.05, price, 1.0) for i in range(n)]}


def one_signal_at(k, coin="BTC", direction="long", sl_dist=2.0, risk=40.0):
    """signal_fn, která dá jeden návrh na konci hodiny k (vstup tedy na otevření hodiny k+1)."""
    fired = {"done": False}

    def fn(ind_all, close_ts, book, fng, **kw):
        if fired["done"] or close_ts != T0 + (k + 1) * H:
            return [], {"valid": []}, {}
        fired["done"] = True
        p = ind_all[coin]["price"]
        sign = 1 if direction == "long" else -1
        s = {"coin": coin, "direction": direction, "entry": p, "sl": p - sign * sl_dist,
             "tp1": p + sign * 1.5 * sl_dist, "tp2": p + sign * 2 * sl_dist, "risk_usd": risk,
             "qty": sizing.qty_for_risk(risk, p, p - sign * sl_dist), "quality": 75, "quality_factor": 1.0,
             "signal_type": "graf", "ts": close_ts}
        s["notional"] = s["qty"] * p
        return [s], {"valid": [s]}, {}
    return fn


def test_entry_on_next_candle_open():
    c = flat(bt.MIN_HISTORY + 10)
    k = bt.MIN_HISTORY + 2
    rows = list(c["BTC"])
    t, o, h, lo, cl, v = rows[k + 1]
    rows[k + 1] = (t, 101.0, 101.2, 100.9, 101.0, v)  # otevření další svíčky jinde než signál
    c["BTC"] = rows
    sim = bt.simulate(c, signal_fn=one_signal_at(k))
    tr = (sim["book"]["open"] + sim["book"]["closed"])[0]
    assert tr["entry_ts"] == T0 + (k + 1) * H
    assert tr["entry"] == pytest.approx(101.0)
    assert tr["sl"] == pytest.approx(99.0)  # úrovně posunuté se vstupem


def test_stop_loss_has_priority_in_same_candle():
    c = flat(bt.MIN_HISTORY + 10)
    k = bt.MIN_HISTORY + 2
    rows = list(c["BTC"])
    t = rows[k + 2][0]
    rows[k + 2] = (t, 100.0, 105.0, 97.0, 100.0, 1.0)  # zasáhne SL (98) i oba cíle (103, 104)
    c["BTC"] = rows
    sim = bt.simulate(c, signal_fn=one_signal_at(k))
    tr = sim["book"]["closed"][0]
    assert tr["exit_reason"] == "stop-loss"


def test_time_stop_in_backtest():
    c = flat(bt.MIN_HISTORY + MAX_HOLD_H + 10)
    sim = bt.simulate(c, signal_fn=one_signal_at(bt.MIN_HISTORY + 2))
    tr = sim["book"]["closed"][0]
    assert tr["exit_reason"] == "čas"
    assert tr["exit_ts"] - tr["entry_ts"] >= MAX_HOLD_H * H


def test_fees_in_backtest():
    c = flat(bt.MIN_HISTORY + 10)
    k = bt.MIN_HISTORY + 2
    rows = list(c["BTC"])
    t = rows[k + 2][0]
    rows[k + 2] = (t, 100.0, 100.1, 97.0, 97.5, 1.0)  # jen SL
    c["BTC"] = rows
    sim = bt.simulate(c, signal_fn=one_signal_at(k))
    tr = sim["book"]["closed"][0]
    assert tr["fees"] == pytest.approx((tr["qty"] * tr["entry"] + tr["qty"] * tr["sl"]) * FEE_RATE, rel=1e-6)
    assert tr["slippage"] == pytest.approx((tr["qty"] * tr["entry"] + tr["qty"] * tr["sl"]) * SLIPPAGE_RATE, rel=1e-6)
    assert tr["pnl"] == pytest.approx(-40.0, rel=0.01)  # SL včetně nákladů = riziko


def _walk(n, seed, coin):
    # deterministická „náhodná“ procházka se střídavými trendy, aby vznikaly grafové návrhy
    out, p = [], 100.0
    for i in range(n):
        drift = 0.004 * math.sin(i / 40.0 + seed)
        o = p
        p = p * (1 + drift + 0.002 * math.sin(i * 1.7 + seed * 3))
        out.append((T0 + i * H, o, max(o, p) * 1.002, min(o, p) * 0.998, p, 1.0))
    return out


def test_no_lookahead():
    n = 400
    base = {"BTC": _walk(n, 1, "BTC"), "ETH": _walk(n, 2, "ETH")}
    cut = T0 + 300 * H
    changed = {s: [r if r[0] < cut else (r[0], r[1] * 1.3, r[2] * 1.3, r[3] * 0.7, r[4] * 0.6, r[5]) for r in rows]
               for s, rows in base.items()}
    a = bt.simulate(base)
    b = bt.simulate(changed)
    la = [x for x in a["log"] if x[0] <= cut]
    lb = [x for x in b["log"] if x[0] <= cut]
    assert la == lb
    # obchody otevřené do T jsou stejné (vstupy, úrovně)
    ta = [(t["coin"], t["entry_ts"], round(t["entry"], 8)) for t in a["book"]["open"] + a["book"]["closed"]
          if t["entry_ts"] <= cut]
    tb = [(t["coin"], t["entry_ts"], round(t["entry"], 8)) for t in b["book"]["open"] + b["book"]["closed"]
          if t["entry_ts"] <= cut]
    assert ta == tb


def test_chart_only_can_reach_threshold():
    # verze 5: grafový návrh má vlastní skóre – při jasném trendu dosáhne prahu 70
    i = {"price": 102.0, "sma50": 100.0, "rsi": 56.0, "atr_h": 2.0, "atr_h_pct": 0.6}
    sent = {"coins": {"BTC": {"score": 0.0, "n": 0}}, "events": []}
    c = signals.candidate("BTC", "long", i, sent, {"level": "green"}, 0)
    assert c["signal_type"] == "graf" and c["quality"] >= 70 and c["rules_ok"]


def test_chart_only_goes_to_separate_paper_not_to_me():
    g = {"coin": "BTC", "direction": "long", "signal_type": "graf", "quality": 80}
    n = {"coin": "ETH", "direction": "short", "signal_type": "zpravy", "quality": 75}
    ev = {"valid": [g, n], "suggestions": [g, n], "per_coin": {"BTC": {"suggestion": g, "status": "x"}}}
    graf, news = signals.split_chart_only(ev, for_me=False)
    assert graf == [g] and news == [n]
    assert ev["suggestions"] == [n]
    assert ev["per_coin"]["BTC"]["suggestion"] is None and "Papír – jen graf" in ev["per_coin"]["BTC"]["status"]
    from kedrivo import trades as tr
    assert "papir_graf" in tr.BOOKS


def test_to_daily_aggregates_and_skips_partial_days():
    D = 86400
    d0 = T0 // D * D + D
    rows = [(d0 + h * H, 100 + h, 101 + h, 99 + h, 100.5 + h, 2.0) for h in range(24)]
    rows += [(d0 + D + h * H, 50.0, 51.0, 49.0, 50.0, 1.0) for h in range(5)]  # neúplný den
    d = bt.to_daily({"BTC": rows})["BTC"]
    assert len(d) == 1
    assert d[0] == (d0, 100, 124, 99, 123.5, 48.0)


def test_daily_simulation_enters_next_day():
    D = 86400
    c = {"BTC": [(T0 // D * D + i * D, 100.0, 100.5, 99.5, 100.0, 1.0) for i in range(bt.MIN_HISTORY + 10)]}
    k = bt.MIN_HISTORY + 2
    fired = {"done": False}

    def fn(ind_all, close_ts, book, fng, **kw):
        if fired["done"] or close_ts != c["BTC"][k][0] + D:
            return [], {"valid": []}, {}
        fired["done"] = True
        p = ind_all["BTC"]["price"]
        s = {"coin": "BTC", "direction": "long", "entry": p, "sl": p - 2, "tp1": p + 3, "tp2": p + 4,
             "risk_usd": 40.0, "qty": sizing.qty_for_risk(40.0, p, p - 2), "quality": 75, "quality_factor": 1.0,
             "signal_type": "graf", "ts": close_ts}
        s["notional"] = s["qty"] * p
        return [s], {"valid": [s]}, {}
    sim = bt.simulate(c, signal_fn=fn, bar=D)
    tr = (sim["book"]["open"] + sim["book"]["closed"])[0]
    assert tr["entry_ts"] == c["BTC"][k + 1][0]
