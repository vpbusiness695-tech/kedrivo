"""Papír – denní graf: návrhy z denních svíček jednou denně, vstup za aktuální cenu, časový stop 10 dní."""
import math

import pytest

from kedrivo import config as cfg
from kedrivo import daily, storage, trades

DAY = 86400
NOW = 1_800_000_000 // DAY * DAY + 600  # 10 minut po půlnoci UTC


def _rows(sym, n=120, up=True):
    out, p = [], 100.0
    for i in range(n):
        o = p
        p *= (1.004 if up else 0.996) + 0.02 * math.sin(i * 1.3 + len(sym))
        out.append((NOW // DAY * DAY - (n - i) * DAY, o, max(o, p) * 1.01, min(o, p) * 0.99, p, 100.0))
    return out


@pytest.fixture
def mem(monkeypatch):
    store = {}
    monkeypatch.setattr(storage, "load", lambda f, d=None: store.get(f, d))
    monkeypatch.setattr(storage, "save", lambda f, v: store.__setitem__(f, v))
    return store


def _book():
    return {"start_capital": 2000.0, "open": [], "closed": [], "equity": [], "next_id": 1}


def test_indicators_use_only_closed_days():
    rows = _rows("BTC")
    a = daily.indicators_daily(rows, NOW // DAY * DAY)
    b = daily.indicators_daily(rows + [(NOW // DAY * DAY, 1, 1, 1, 1, 1)], NOW // DAY * DAY)  # rozběhnutý den
    assert a and a["price"] == b["price"] == pytest.approx(rows[-1][4])
    assert daily.indicators_daily(rows[:30], NOW // DAY * DAY) is None  # málo historie


def test_run_once_per_day_and_trades_are_daily(mem):
    book = _book()
    data = {s: _rows(s) for s in cfg.COINS}
    live = {s: {"price": data[s][-1][4] * 1.002} for s in cfg.COINS}
    w = []
    opened = daily.run(book, live, {"value": 50, "label": "neutrální"}, NOW, w, fetch=lambda s: data[s])
    assert mem[daily.STATE_FILE]["last_day"] == NOW // DAY * DAY
    for t in opened:
        assert t["max_hold_h"] == daily.MAX_HOLD_H and t["timeframe"] == "1D"
        assert t["entry"] == pytest.approx(live[t["coin"]]["price"])  # vstup za aktuální cenu
    assert opened, w  # při jasném trendu vznikne aspoň jeden obchod
    # druhý běh téhož dne nic nedělá
    assert daily.run(book, live, {"value": 50, "label": "neutrální"}, NOW + 600, w, fetch=lambda s: data[s]) == []


def test_book_registered():
    assert "papir_denni" in trades.BOOKS and not trades.BOOKS["papir_denni"].get("hidden")


def test_daily_correlation_factor_only_for_daily():
    from kedrivo import signals
    s = {"coin": "ETH", "direction": "short", "entry": 100.0, "sl": 102.0, "tp1": 97.0, "tp2": 96.0, "qty": 20.0,
         "notional": 2000.0, "risk_usd": 40.0, "quality": 80, "profit_tp1": 30.0, "profit_full": 70.0}
    open_t = [{"coin": "BTC", "direction": "short", "entry": 100.0, "sl": 102.0, "qty": 5.0, "qty_open": 5.0,
               "risk_usd": 10.0}]
    a, _ = signals.apply_portfolio(dict(s), open_t, 2000.0)
    b, _ = signals.apply_portfolio(dict(s), open_t, 2000.0, corr_factor=cfg.DAILY_CORRELATED_SIZE_FACTOR)
    assert b["risk_usd"] > a["risk_usd"]
    assert b["risk_usd"] == pytest.approx(a["risk_usd"] / cfg.CORRELATED_SIZE_FACTOR * cfg.DAILY_CORRELATED_SIZE_FACTOR, rel=0.02)


def test_coin_pause_expires():
    p = cfg.paused_coins(1798300000)  # 26. 12. 2026
    assert set(p) == {"LINK", "SOL"}
    assert cfg.paused_coins(p["SOL"] + 1) == {}
