"""Testy verze 4: dávkování podle šance, strop rizika, náklady, časový stop, pozdní vstup, jedna zpráva."""
import pytest

from kedrivo import bot, news_reuse, signals, sizing, trades
from kedrivo.config import (CALIBRATION_MIN_N, FEE_RATE, KELLY_FRACTION, MAX_ENTRY_DRIFT_R, MAX_HOLD_H,
                            MAX_RISK_PER_TRADE, QUALITY_FACTOR_MAX, RISK_PER_TRADE, SLIPPAGE_RATE,
                            YELLOW_SIZE_FACTOR)

NOW = 1_800_000_000
CAP = 2000.0


def closed(q, win, r_win=1.75, r_loss=-1.0, st="zpravy", i=0):
    return {"quality": q, "signal_type": st, "coin": "ETH", "direction": "long",
            "pnl": 10.0 if win else -10.0, "r": r_win if win else r_loss,
            "exit_ts": NOW - 10_000 + i}


def book(trades_=(), equity=()):
    return {"start_capital": CAP, "closed": list(trades_), "open": [], "equity": list(equity)}


# ------------------------------------------------------------------ fáze A

def test_phase_a_low_bucket_half():
    q = sizing.quality_factor(65, book())
    assert q["phase"] == "A" and q["factor"] == pytest.approx(0.5)


def test_phase_a_never_upsizes():
    q = sizing.quality_factor(85, book())
    assert q["phase"] == "A" and q["factor"] == pytest.approx(1.0)
    # i se spoustou výher, ale pod CALIBRATION_MIN_N obchodů
    q = sizing.quality_factor(85, book([closed(85, True, i=i) for i in range(CALIBRATION_MIN_N - 1)]))
    assert q["phase"] == "A" and q["factor"] <= 1.0


def test_chart_only_has_own_stats_and_max_1():
    many = [closed(75, True, i=i) for i in range(CALIBRATION_MIN_N + 10)]
    q = sizing.quality_factor(75, book(many), "graf")
    assert q["phase"] == "A" and q["factor"] <= 1.0  # zpravy-obchody se do grafu nepočítají


# ------------------------------------------------------------------ fáze B

def test_phase_b_kelly_formula_capped():
    n = 60
    tr = [closed(85, i < 36, r_win=2.0, r_loss=-1.0, i=i) for i in range(n)]  # 60 % výher, B = 2
    q = sizing.quality_factor(85, book(tr))
    w = sizing.wilson_lower(36, n)
    f = w - (1 - w) / 2.0
    expect = min(QUALITY_FACTOR_MAX, max(0.5, KELLY_FRACTION * f / RISK_PER_TRADE))
    assert q["phase"] == "B"
    assert q["factor"] == pytest.approx(expect, abs=1e-3)
    assert q["factor"] <= QUALITY_FACTOR_MAX


def test_phase_b_losing_bucket_zero_and_no_suggestion():
    tr = [closed(72, i < 15, r_win=1.5, r_loss=-1.0, i=i) for i in range(CALIBRATION_MIN_N)]  # 30 % výher
    table, _ = sizing.calibrate(book(tr), {})
    assert table["70–79"]["phase"] == "B" and table["70–79"]["factor"] == 0
    i = {"ok": True, "price": 110.0, "sma50": 100.0, "rsi": 55.0, "atr_h": 2.0, "atr_h_pct": 1.0}
    sent = {"coins": {"BTC": {"score": 0.5, "n": 20, "top": None}}, "events": []}
    mr = {"level": "green", "hard_red": [], "emoji": "🟢", "label": "Nízké", "score": 10}
    ev = signals.evaluate({"BTC": i}, sent, mr, NOW, CAP, book(tr), table=table)
    long_ = next(c for c in ev["candidates"] if c["direction"] == "long")
    if 70 <= long_["quality"] <= 79:
        assert not any(s["coin"] == "BTC" and s["direction"] == "long" for s in ev["valid"])
        assert any("ztrátové" in f for f in long_["failed"])


def test_back_to_phase_a_after_streak():
    tr = [closed(72, i < 15, i=i) for i in range(CALIBRATION_MIN_N)]
    state = {}
    events = []
    for _ in range(20):
        _, ev = sizing.calibrate(book(tr), state)
        events += ev
    table, _ = sizing.calibrate(book(tr), state)
    assert table["70–79"]["phase"] == "A"
    assert any(e[0] == "A" for e in events)


# ------------------------------------------------------------------ pojistky a strop

def test_max_risk_never_exceeded():
    for level in ("green", "yellow"):
        for qf in (0.5, 1.0, 1.5, 3.0):
            r, _ = sizing.risk_for(CAP, level, qf)
            assert r <= CAP * MAX_RISK_PER_TRADE + 1e-9
    r, _ = sizing.risk_for(CAP, "yellow", 1.5)
    assert r == pytest.approx(CAP * RISK_PER_TRADE * YELLOW_SIZE_FACTOR * 1.5)


def test_drawdown_caps_factor():
    tr = [closed(85, i < 45, r_win=2.0, i=i) for i in range(60)]
    b = book(tr, equity=[[NOW - 7200, 2200.0], [NOW - 3600, 2050.0]])  # propad 6,8 %
    guard = sizing.guard_active(b)
    assert guard
    q = sizing.quality_factor(85, b, guard=guard)
    assert q["factor"] <= 1.0


def test_old_trade_without_quality_factor_loads():
    t = {"id": 1, "coin": "BTC", "direction": "long", "entry": 100, "sl": 98, "tp": 104, "qty": 1, "risk_usd": 2,
         "entry_ts": NOW, "reason": "x"}
    trades._migrate(t)
    assert t["quality_factor"] == 1.0 and t["config_version"] == "v3" and t["fees"] == 0.0
    assert "costs" not in t  # staré obchody bez nákladů


# ------------------------------------------------------------------ náklady

def sug(direction="long", entry=100.0, sl_dist=2.0, risk=40.0):
    sign = 1 if direction == "long" else -1
    sl = entry - sign * sl_dist
    qty = sizing.qty_for_risk(risk, entry, sl)
    return {"coin": "BTC", "direction": direction, "entry": entry, "sl": sl, "tp1": entry + sign * 1.5 * sl_dist,
            "tp2": entry + sign * 2 * sl_dist, "qty": qty, "notional": qty * entry, "risk_usd": risk,
            "quality": 70, "quality_factor": 1.0}


def test_stop_loss_loses_exactly_risk_incl_costs():
    for d in ("long", "short"):
        b = {"next_id": 1, "open": [], "closed": []}
        s = sug(d)
        t = trades.new_trade(b, s, NOW, "papir")
        sign = 1 if d == "long" else -1
        trades.advance(t, [[NOW + 60, s["sl"] - sign * 0.01]], now_s=NOW + 60)
        assert t["exit_reason"] == "stop-loss"
        assert t["pnl"] == pytest.approx(-s["risk_usd"], rel=0.01)
        assert t["fees"] > 0 and t["slippage"] > 0


def test_funding_short_receives_long_pays():
    for d, expect_sign in (("long", 1), ("short", -1)):
        b = {"next_id": 1, "open": [], "closed": []}
        t = trades.new_trade(b, sug(d), 1_800_000_000 - (1_800_000_000 % 28800) + 60, "papir")
        trades.apply_funding(t, t["entry_ts"] + 8 * 3600, {"BTC": 0.0001})
        assert t["funding"] * expect_sign > 0  # kladné = zaplaceno, záporné = přijato


def test_time_stop_without_tp1():
    b = {"next_id": 1, "open": [], "closed": []}
    t = trades.new_trade(b, sug("long"), NOW, "papir")
    trades.advance(t, [[NOW + MAX_HOLD_H * 3600 + 60, 100.5]], now_s=NOW + MAX_HOLD_H * 3600 + 60)
    assert t.get("exit_reason") == "čas"


def test_time_stop_not_after_tp1():
    b = {"next_id": 1, "open": [], "closed": []}
    s = sug("long")
    t = trades.new_trade(b, s, NOW, "papir")
    trades.advance(t, [[NOW + 600, s["tp1"] + 0.01]], now_s=NOW + 600)
    assert t["tp1_hit"]
    trades.advance(t, [[NOW + MAX_HOLD_H * 3600 + 3600, 101.0]], now_s=NOW + MAX_HOLD_H * 3600 + 3600)
    assert "exit_ts" not in t


def test_old_trade_has_no_time_stop_or_costs():
    t = {"id": 1, "coin": "BTC", "direction": "long", "entry": 100, "sl": 98, "tp": 104, "qty": 1, "risk_usd": 2,
         "entry_ts": NOW, "checked": NOW, "reason": "x"}
    trades._migrate(t)
    trades.advance(t, [[NOW + 48 * 3600, 100.5]], now_s=NOW + 48 * 3600)
    assert "exit_ts" not in t and t["unrealized"] == pytest.approx(0.5)


# ------------------------------------------------------------------ pozdní vstup

def suggestion_it(entry=100.0, sl_dist=2.0):
    s = sug("long", entry, sl_dist)
    s.update({"id": "1", "status": "novy", "valid_until": NOW + 3600, "ts": NOW, "messages": []})
    return s


def test_late_entry_rejected_after_drift():
    it = suggestion_it()
    _, why, _ = bot.late_entry(it, 100 + 0.5 * 2.0)  # posun 0,5 R
    assert why and "ujela" in why


def test_late_entry_small_drift_resized():
    it = suggestion_it()
    s, why, note = bot.late_entry(it, 100 + 0.1 * 2.0)  # posun 0,1 R
    assert why is None and s["entry"] == pytest.approx(100.2)
    assert s["sl"] == it["sl"] and s["tp2"] == it["tp2"]
    # riziko v $ zůstává stejné (větší vzdálenost ke SL nebo menší → jiná velikost)
    loss = (s["entry"] - s["sl"]) * s["qty"] + (s["entry"] + s["sl"]) * s["qty"] * (FEE_RATE + SLIPPAGE_RATE)
    assert loss == pytest.approx(it["risk_usd"], rel=1e-6)
    assert note
    assert MAX_ENTRY_DRIFT_R == pytest.approx(0.3)


# ------------------------------------------------------------------ jedna zpráva = jeden obchod

def test_same_news_goes_to_watch():
    d = {"papir": [], "moje": []}
    s = {"coin": "BTC", "direction": "long", "news_title": "Bitcoin ETF sees record inflows - CoinDesk"}
    news_reuse.register(d, "moje", s, 7, NOW)
    s2 = {"coin": "BTC", "direction": "long", "news_title": "Bitcoin ETF sees record inflows - Yahoo Finance"}
    x = news_reuse.used_by(d, "moje", s2, NOW + 3600)
    assert x and "obchod č. 7" in news_reuse.reason(x)
    assert news_reuse.used_by(d, "papir", s2, NOW + 3600) is None       # jiný účet
    assert news_reuse.used_by(d, "moje", {**s2, "direction": "short"}, NOW) is None
    assert news_reuse.used_by(d, "moje", s2, NOW + 25 * 3600) is None  # po NEWS_REUSE_H
