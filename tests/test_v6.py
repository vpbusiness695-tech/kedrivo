"""Testy verze 6: pravidla A1–A4 (zapnutá/vypnutá, stín), B1 váhy zdrojů, B2 hodiny, B3 Monte Carlo, B5 deník."""
import math

import pytest

from kedrivo import config as cfg
from kedrivo import insights, rules, signals, sizing, trades
from scripts import backtest as bt

H = 3600
NOW = 1_800_000_000 // 86400 * 86400 + 12 * H  # poledne UTC


# ------------------------------------------------------------------ A1 posuvný stop

def _sug(direction="long", entry=100.0, sl_dist=2.0, atr=1.0):
    sign = 1 if direction == "long" else -1
    sl = entry - sign * sl_dist
    qty = sizing.qty_for_risk(40, entry, sl)
    return {"coin": "BTC", "direction": direction, "entry": entry, "sl": sl, "tp1": entry + sign * 1.5 * sl_dist,
            "tp2": entry + sign * 2 * sl_dist, "qty": qty, "notional": qty * entry, "risk_usd": 40.0,
            "quality": 75, "quality_factor": 1.0, "atr": atr}


def _trade(trailing, atr=1.0):
    b = {"next_id": 1, "open": [], "closed": []}
    t = trades.new_trade(b, _sug(atr=atr), NOW, "papir")
    t["trailing"] = trailing
    return t


def test_a1_trailing_off_closes_at_tp2():
    t = _trade(False)
    trades.advance(t, [[NOW + 600, 103.1], [NOW + 1200, 108.0], [NOW + 1800, 104.0]], now_s=NOW + 1800)
    assert t["exit_reason"] == "cíl 2" and t["exit"] == pytest.approx(104.0)


def test_a1_trailing_on_rides_further():
    t = _trade(True)
    trades.advance(t, [[NOW + 600, 103.1], [NOW + 1200, 108.0], [NOW + 1800, 106.0]], now_s=NOW + 1800)
    assert t["exit_reason"] == "posuvný stop"
    assert t["exit"] == pytest.approx(108.0 - cfg.TRAILING_ATR_MULT * 1.0)  # nejlepší cena − 1,5 ATR
    assert t["sl"] >= t["entry"]


def test_a1_trailing_never_below_entry():
    t = _trade(True, atr=3.0)  # nejlepší cena 103,05 − 1,5 × 3 = 98,55 < vstup → stop zůstává na vstupu
    trades.advance(t, [[NOW + 600, 103.05], [NOW + 1200, 99.0]], now_s=NOW + 1200)
    assert t["exit_reason"] == "break-even" and t["exit"] == pytest.approx(100.0)


# ------------------------------------------------------------------ A2, A3

def _h1_trend(up=True, days=30):
    out, p = [], 100.0
    for i in range(days * 24):
        p *= 1.001 if up else 0.999
        out.append([NOW - (days * 24 - i) * H, p])
    return out


def test_a2_htf_filter():
    up = _h1_trend(True)
    assert rules.htf_check("long", up, NOW)[0] is True
    assert rules.htf_check("short", up, NOW)[0] is False
    assert rules.htf_check("long", up[-24 * 5:], NOW)[0] is None  # málo dnů


def test_a3_btc_leader():
    btc = [[NOW - 5 * H, 100.0], [NOW - 4 * H, 100.0], [NOW - H, 103.0]]
    assert rules.btc_leader_check("SOL", "short", btc, 103.0, 2.0, NOW)[0] is False  # BTC +1,5 ATR
    assert rules.btc_leader_check("SOL", "long", btc, 103.0, 2.0, NOW)[0] is True
    assert rules.btc_leader_check("BTC", "short", btc, 103.0, 2.0, NOW)[0] is True  # na BTC se nevztahuje


def _eval(rctx):
    i = {"ok": True, "price": 102.0, "sma50": 100.0, "rsi": 56.0, "atr_h": 2.0, "atr_h_pct": 0.6}
    sent = {"coins": {"ETH": {"score": 0.0, "n": 0, "top": None}}, "events": []}
    mr = {"level": "green", "hard_red": [], "emoji": "🟢", "label": "Nízké", "score": 10}
    return signals.evaluate({"ETH": i}, sent, mr, NOW, 2000, {"closed": [], "equity": [], "start_capital": 2000},
                            rctx=rctx)


def test_disabled_rule_only_records_shadow():
    rctx = {"h1": {"ETH": _h1_trend(False)}, "btc": {}}  # denní trend dolů → A2 by long zablokovalo
    ev = _eval(rctx)
    s = next(x for x in ev["valid"] if x["direction"] == "long")
    assert s["shadow_rules"]["A2"]["ok"] is False  # stín zapsán, ale návrh dál platí (pravidlo vypnuté)


def test_enabled_rule_blocks(monkeypatch):
    monkeypatch.setattr(cfg, "HTF_FILTER_ENABLED", True)
    ev = _eval({"h1": {"ETH": _h1_trend(False)}, "btc": {}})
    assert not any(x["direction"] == "long" for x in ev["valid"])
    c = next(x for x in ev["candidates"] if x["direction"] == "long")
    assert any(f.startswith("A2") for f in c["failed"])


# ------------------------------------------------------------------ A4

def _candles(vol_spike):
    out = []
    for i in range(30):
        ts = NOW - (30 - i) * H
        out.append((ts, 100, 100.5, 99.5, 100, 10.0))
    # svíčka po signálu prorazí maximum předchozí
    out.append((NOW, 100, 101.0, 99.8, 100.9, 30.0 if vol_spike else 10.0))
    return out


def test_a4_confirm_with_volume():
    ok, ts_c, px = rules.confirm_check("long", _candles(True), NOW, NOW + 2 * H)
    assert ok is True and px == pytest.approx(100.9)


def test_a4_no_volume_no_confirm():
    c = _candles(False) + [(NOW + H, 100.9, 100.95, 100.5, 100.6, 10.0)]
    ok, _, _ = rules.confirm_check("long", c, NOW, NOW + 2 * H)
    assert ok is False


def test_a4_gate_waits_then_allows():
    store = {"pending": {}}
    s = {"coin": "ETH", "direction": "long"}
    assert rules.a4_gate(store, s, NOW)[0] == "wait"
    rules.a4_update(store, {"ETH": _candles(True)}, NOW + H + 60)
    assert rules.a4_gate(store, s, NOW + H + 60)[0] == "allow"


# ------------------------------------------------------------------ A1–A4 ve zpětném testu (zapnuto/vypnuto)

def _walk(n, seed):
    out, p = [], 100.0
    for i in range(n):
        drift = 0.004 * math.sin(i / 40.0 + seed)
        o = p
        p = p * (1 + drift + 0.002 * math.sin(i * 1.7 + seed * 3))
        out.append((NOW + i * H, o, max(o, p) * 1.002, min(o, p) * 0.998, p, 10.0 + 5 * (i % 7 == 0) * 4))
    return out


@pytest.mark.parametrize("flag", ["TRAILING_ENABLED", "HTF_FILTER_ENABLED", "BTC_LEADER_ENABLED", "PRICE_CONFIRM_ENABLED"])
def test_backtest_rule_on_off_runs(flag):
    data = {"BTC": _walk(700, 1), "ETH": _walk(700, 2)}
    off = bt.simulate(data, record=False)
    with bt.patched({flag: True}):
        on = bt.simulate(data, record=False)
    n_off = len(off["book"]["closed"]) + len(off["book"]["open"])
    n_on = len(on["book"]["closed"]) + len(on["book"]["open"])
    assert n_off > 0
    if flag in ("HTF_FILTER_ENABLED", "PRICE_CONFIRM_ENABLED"):
        assert n_on <= n_off  # filtr obchody jen ubírá
    if flag == "TRAILING_ENABLED":
        assert all(t.get("trailing") for t in on["book"]["closed"] + on["book"]["open"])
        assert not any(t.get("trailing") for t in off["book"]["closed"] + off["book"]["open"])
    assert getattr(cfg, flag) is False  # po testu zase vypnuto


# ------------------------------------------------------------------ B1 – B5

def test_b1_weights_bounded_and_slow():
    good = [{"news_source": "A", "r": 1.8} for _ in range(cfg.SOURCE_MIN_N)]
    bad = [{"news_source": "B", "r": -1.5} for _ in range(cfg.SOURCE_MIN_N)]
    few = [{"news_source": "C", "r": 2.0} for _ in range(cfg.SOURCE_MIN_N - 1)]
    book = {"closed": good + bad + few}
    store = {}
    insights.update_source_weights(store, book, "2026-12-01")
    w = insights.weights_map(store)
    assert w["A"] == pytest.approx(1.1) and w["B"] == pytest.approx(0.9) and w["C"] == pytest.approx(1.0)
    insights.update_source_weights(store, book, "2026-12-01")  # stejný den → beze změny
    assert insights.weights_map(store)["A"] == pytest.approx(1.1)
    for d in range(2, 20):
        insights.update_source_weights(store, book, f"2026-12-{d:02d}")
    w = insights.weights_map(store)
    assert cfg.SOURCE_WEIGHT_MIN <= w["B"] <= w["A"] <= cfg.SOURCE_WEIGHT_MAX
    assert w["A"] == pytest.approx(cfg.SOURCE_WEIGHT_MAX) and w["B"] == pytest.approx(cfg.SOURCE_WEIGHT_MIN)


def test_b2_losing_hours_block_only_mine():
    ts = NOW  # pracovní den, poledne UTC
    key = insights.hour_key(ts)
    closed = [{"entry_ts": ts, "r": -0.5} for _ in range(cfg.HOUR_FILTER_MIN_N)]
    assert key in insights.blocked_hours({"closed": closed})
    assert key not in insights.blocked_hours({"closed": closed[:-1]})  # málo dat
    # papír se neblokuje: paper_entries hodiny nezná (blokace je jen v __main__ pro můj účet)
    import inspect
    assert "hour" not in inspect.getsource(signals.paper_entries)


def test_b3_monte_carlo_deterministic():
    rs = [1.75, -1.0, 0.75, -1.0, 1.75, -1.0] * 10
    a = insights.monte_carlo(rs, 0.02, runs=500, n_trades=100)
    b = insights.monte_carlo(rs, 0.02, runs=500, n_trades=100)
    assert a == b
    assert 0 <= a["p_dd50"] <= a["p_dd20"] <= 100
    assert insights.risk_of_ruin({"closed": []})["enough"] is False


def test_b5_trade_without_answers_saves(tmp_path):
    b = {"next_id": 1, "open": [], "closed": [], "equity": [], "start_capital": 2000}
    trades.new_trade(b, _sug(), NOW, "moje")
    trades.write_journal("moje", b, path=tmp_path / "d.csv")
    text = (tmp_path / "d.csv").read_text(encoding="utf-8-sig")
    assert "Jistota (1–5)" in text and "Dodržel plán" in text


def test_b4_btc_hold():
    book = {"start_capital": 2000.0, "equity": [[NOW, 2000.0], [NOW + H, 2100.0]]}
    h = insights.btc_hold(book, [[NOW - H, 100.0], [NOW, 100.0], [NOW + H, 110.0]], NOW + H, 110.0)
    assert h["hold_pnl"] == pytest.approx(200.0) and h["account_pnl"] == pytest.approx(100.0)
    assert h["diff_pct"] == pytest.approx(-5.0)


def test_alarm_percent_and_note():
    from kedrivo import alarms
    lvl, pct = alarms.parse_level("-5%", 80.0)
    assert lvl == pytest.approx(76.0) and pct == -5
    assert alarms.parse_level("69,5", 80.0) == (69.5, None)
    a = {"next_id": 1, "active": [], "done": []}
    al = alarms.add(a, "SOL", lvl, 80.0, NOW, note="koupit 4000 Kč", pct=pct)
    assert al["dir"] == "pod" and al["note"] == "koupit 4000 Kč"
    market = {"coins": {"SOL": {"current": {"price": 75.9}, "points": []}}}
    import kedrivo.prices as pr
    orig = pr.points_since
    pr.points_since = lambda rec, since: []
    try:
        hit = alarms.check(a, market, NOW + 600)
    finally:
        pr.points_since = orig
    assert hit and hit[0]["note"] == "koupit 4000 Kč" and not a["active"]


def test_cmd_alarm_percent(monkeypatch):
    from kedrivo import bot
    sent = []
    monkeypatch.setattr(bot.notify, "send", lambda text, **kw: sent.append(text))
    ctx = {"ind": {"SOL": {"price": 100.0}}, "alarms": {"next_id": 1, "active": [], "done": []}, "now": NOW}
    bot.cmd_alarm(ctx, ["SOL", "-5", "%", "koupit", "4000", "Kč"])
    al = ctx["alarms"]["active"][0]
    assert al["level"] == pytest.approx(95.0) and al["note"] == "koupit 4000 Kč"
    assert "−5" in sent[0] or "-5" in sent[0]


def test_alarm_other_coin_from_okx():
    from kedrivo import alarms
    a = {"next_id": 1, "active": [], "done": []}
    alarms.add(a, "TAO", 170.0, 188.0, NOW, note="koupit", pct=-10)
    market = {"coins": {}}
    hit = alarms.check(a, market, NOW + 600, fetch=lambda s, t: ([[NOW + 300, 175.0]], 180.0))
    assert hit == [] and a["active"][0]["checked"] == NOW + 600
    hit = alarms.check(a, market, NOW + 1200, fetch=lambda s, t: ([[NOW + 900, 169.0]], 172.0))
    assert len(hit) == 1 and hit[0]["coin"] == "TAO"
