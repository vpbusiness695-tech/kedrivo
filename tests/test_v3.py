"""Testy verze 3: korelace, přísnější zprávy, SL/cíle podle svíček, /start beru, výsledky."""
import pytest

from kedrivo import bot, notify, results, sentiment, signals, trades
from kedrivo.config import MIN_NEWS_COUNT, RISK_PER_TRADE

NOW = 1_800_000_000


# ------------------------------------------------------------ pomocné

def sug(coin="BTC", direction="short", entry=100.0, sl_dist=2.0, risk=20.0, **kw):
    sign = 1 if direction == "long" else -1
    qty = risk / sl_dist
    s = {"coin": coin, "direction": direction, "quality": 70, "entry": entry, "sl": entry - sign * sl_dist,
         "tp1": entry + sign * 1.5 * sl_dist, "tp2": entry + sign * 2 * sl_dist, "tp": entry + sign * 2 * sl_dist,
         "sl_dist": sl_dist, "qty": qty, "notional": qty * entry, "risk_usd": risk, "profit_tp1": 15.0,
         "profit_full": 35.0, "size_factor": 1.0, "reason_short": "test", "signal_type": "zpravy"}
    s.update(kw)
    return s


def open_trade(coin, direction, entry=100.0, sl_dist=2.0, risk=20.0):
    b = {"next_id": 1, "open": [], "closed": []}
    return trades.new_trade(b, sug(coin, direction, entry, sl_dist, risk), NOW - 3600, "papir")


# ------------------------------------------------------------ korelace a celkové riziko

def test_first_trade_full_size():
    s, why = signals.apply_portfolio(sug("BTC"), [], 2000)
    assert why is None and s["risk_usd"] == pytest.approx(20)


def test_second_same_direction_half():
    s, why = signals.apply_portfolio(sug("ETH"), [open_trade("BTC", "short")], 2000)
    assert why is None
    assert s["risk_usd"] == pytest.approx(10)
    assert s["qty"] == pytest.approx(5)
    assert "korelac" in s["portfolio"]["notes"][0]
    assert s["portfolio"]["risk_after_pct"] == pytest.approx(1.5)


def test_opposite_direction_not_reduced():
    s, _ = signals.apply_portfolio(sug("ETH", "long"), [open_trade("BTC", "short")], 2000)
    assert s["risk_usd"] == pytest.approx(20)


def test_total_risk_limit_blocks_third():
    # dva plné obchody = 2 % → nic volného
    o = [open_trade("BTC", "short"), open_trade("ETH", "long")]
    s, why = signals.apply_portfolio(sug("SOL", "long"), o, 2000)
    assert s is None and "vyčerpané" in why


def test_third_same_direction_too_small():
    o = [open_trade("BTC", "short", risk=10), open_trade("ETH", "short", risk=5)]
    # 0,5^2 = 25 % → 5 $ = přesně hranice 25 % normální velikosti (20 $) → ještě projde
    s, why = signals.apply_portfolio(sug("SOL"), o, 2000)
    assert s is not None and s["risk_usd"] == pytest.approx(5)
    o.append(open_trade("XRP", "short", risk=5))
    s, why = signals.apply_portfolio(sug("BNB"), o, 2000)
    assert s is None


def test_break_even_counts_zero_risk():
    t = open_trade("BTC", "short")
    t["sl"] = t["entry"]
    assert signals.open_risk(t) == 0
    s, _ = signals.apply_portfolio(sug("ETH", "long"), [t], 2000)
    assert s["portfolio"]["risk_after_pct"] == pytest.approx(1.0)


def test_same_coin_rejected():
    s, why = signals.apply_portfolio(sug("BTC", "long"), [open_trade("BTC", "short")], 2000)
    assert s is None and "BTC" in why


def test_notional_limit():
    # SL velmi blízko → obrovská pozice; limit 1,5 × kapitál ji zmenší
    s, _ = signals.apply_portfolio(sug("BTC", sl_dist=0.5), [], 2000)
    assert s["notional"] <= 3000 + 1e-6


# ------------------------------------------------------------ přísnější zprávy

def ind(price=100.0, sma=101.0, rsi=45.0, atr=0.6):
    return {"ok": True, "price": price, "sma50": sma, "rsi": rsi, "atr_h": atr, "atr_h_pct": atr / price * 100}


def sent_for(score, n, events=()):
    return {"coins": {"BTC": {"score": score, "n": n, "top": None}}, "events": list(events)}


MR = {"level": "green", "score": 20}


def test_deadzone_is_chart_only():
    c = signals.candidate("BTC", "short", ind(), sent_for(-0.05, 40), MR, NOW)
    assert c["signal_type"] == "graf"
    assert c["components"]["síla sentimentu"] == 0
    assert c["components"]["shoda zpráv a trendu"] <= 15
    assert c["min_quality"] == 70


def test_few_news_scaled():
    many = signals.candidate("BTC", "short", ind(), sent_for(-0.6, 10), MR, NOW)
    few = signals.candidate("BTC", "short", ind(), sent_for(-0.6, 2), MR, NOW)
    assert few["components"]["síla sentimentu"] == pytest.approx(many["components"]["síla sentimentu"] * 2 / MIN_NEWS_COUNT, abs=0.1)


def test_exploit_of_protocol_low_relevance():
    assert sentiment.relevance("Blockaid Detects Ongoing Atoshi Router Proxy Exploit on Ethereum") == pytest.approx(0.3)
    assert sentiment.relevance("Solana network halted after attack") == 1.0
    assert sentiment.relevance("Bitcoin ETFs see record outflows") == 1.0


def test_protocol_exploit_is_not_strong_news():
    ev = {"title": "Router exploit on Ethereum", "coins": ["BTC"], "published": NOW - 600, "sources": ["a", "b"],
          "big": True, "score": -0.9, "relevance": 0.3, "weight": 2.0, "link": "", "source": "a", "count": 2}
    c = signals.candidate("BTC", "short", ind(), sent_for(-0.04, 30, [ev]), MR, NOW)
    assert c["strong_news"] is None
    assert c["signal_type"] == "graf"


def test_new_coin_patterns():
    assert sentiment.coins_in("Cardano ADA jumps") == ["ADA"]
    assert sentiment.coins_in("Ada Lovelace day") == []
    assert sentiment.coins_in("click the link") == []
    assert "LINK" in sentiment.coins_in("Chainlink rallies")
    assert "DOGE" in sentiment.coins_in("Dogecoin surges")


# ------------------------------------------------------------ SL a cíle podle svíček

def trade(direction="long"):
    b = {"next_id": 1, "open": [], "closed": []}
    t = trades.new_trade(b, sug("BTC", direction, 100, 1.0), NOW, "papir")
    t["checked"] = NOW
    return t


def test_wick_hits_stop_between_runs():
    t = trade("long")
    ev = trades.advance(t, [[NOW + 60, 100.5, 98.9, 100.2, NOW + 120], [NOW + 600, 100.3]], now_s=NOW + 600)
    assert ev and ev[0][0] == "close" and t["exit_reason"] == "stop-loss"


def test_points_alone_miss_wick():
    t = trade("long")
    assert trades.advance(t, [[NOW + 600, 100.2]], now_s=NOW + 600) == []


def test_stop_and_target_same_candle_counts_stop():
    t = trade("long")
    trades.advance(t, [[NOW + 60, 102.5, 98.5, 100, NOW + 120]], now_s=NOW + 600)
    assert t["exit_reason"] == "stop-loss" and t["pnl"] < 0


def test_tp1_then_breakeven_same_candle_conservative():
    t = trade("long")
    trades.advance(t, [[NOW + 60, 101.6, 99.9, 101, NOW + 120]], now_s=NOW + 600)
    assert t["tp1_hit"] and t["exit_reason"] == "break-even"


def test_short_tp2():
    t = trade("short")
    trades.advance(t, [[NOW + 60, 99.8, 98.4, 98.6, NOW + 120], [NOW + 180, 99.0, 97.9, 98, NOW + 240]], now_s=NOW + 600)
    assert t["exit_reason"] == "cíl 2" and t["pnl"] > 0


# ------------------------------------------------------------ /start beru_<id> a neberu

@pytest.fixture
def ctx(monkeypatch):
    notify.TEST_OUTBOX = []
    item = {**sug("ETH"), "id": "5", "status": "novy", "ts": NOW, "valid_until": NOW + 7200, "messages": [11],
            "text": "návrh"}
    books = {k: {"start_capital": 2000.0, "open": [], "closed": [], "next_id": 1, "equity": []}
             for k in ("papir", "moje", "odmitnute")}
    c = {"now": NOW + 60, "suggestions": {"next_id": 6, "items": {"5": item}}, "books": books,
         "limits": {"moje": {"blocks": []}}, "bot_state": {}}
    yield c
    notify.TEST_OUTBOX = None


def test_deeplink_beru(ctx):
    bot.cmd_start(ctx, ["beru_5"])
    it = ctx["suggestions"]["items"]["5"]
    assert it["status"] == "beru"
    assert ctx["books"]["moje"]["open"][0]["coin"] == "ETH"
    # druhé klepnutí nic nezmění
    bot.cmd_start(ctx, ["beru_5"])
    assert len(ctx["books"]["moje"]["open"]) == 1


def test_deeplink_neberu_tracks_and_reason(ctx):
    bot.cmd_start(ctx, ["neberu_5"])
    it = ctx["suggestions"]["items"]["5"]
    assert it["status"] == "neberu"
    t = ctx["books"]["odmitnute"]["open"][0]
    assert t["source"] == "neberu"
    bot._callback(ctx, {"id": "c", "data": "r:5:z", "message": {"message_id": 3, "text": ""}})
    assert t["reject_reason"] == "nevěřím zprávě"
    assert bot.recently_rejected(ctx["suggestions"], "ETH", "short", NOW + 600)


def test_unknown_deeplink(ctx):
    bot.cmd_start(ctx, ["beru_99"])
    assert any("neexistuje" in (x[2].get("text") or "") for x in notify.TEST_OUTBOX)


# ------------------------------------------------------------ výsledky

def closed(pnl, r, coin="BTC", direction="long", q=70, entry_ts=NOW, hold=3600):
    return {"coin": coin, "direction": direction, "pnl": pnl, "r": r, "quality": q, "entry_ts": entry_ts,
            "exit_ts": entry_ts + hold, "exit_reason": "cíl 2" if pnl > 0 else "stop-loss", "tp1_hit": pnl > 0,
            "signal_type": "zpravy"}


def test_results_stats():
    b = {"start_capital": 2000.0, "open": [], "equity": [],
         "closed": [closed(35, 1.75), closed(-20, -1, "ETH", "short", 62, NOW + 4000), closed(-20, -1, q=85, entry_ts=NOW + 9000),
                    closed(35, 1.75, "ETH", entry_ts=NOW + 20000)]}
    r = results.book_results(b, NOW + 30000)
    assert r["n"] == 4 and r["winrate"] == 50
    assert r["profit_factor"] == pytest.approx(70 / 40)
    assert r["max_dd_usd"] == pytest.approx(40)
    assert r["streak_loss"] == 2 and r["streak_win"] == 1
    assert r["sum_r"] == pytest.approx(1.5)
    assert not r["reliable"]
    q = {x["key"]: x for x in r["by_quality"]}
    assert q["80+"]["n"] == 1 and q["60–69"]["n"] == 1
    assert {x["key"] for x in r["by_coin"]} == {"BTC", "ETH"}


def test_results_empty():
    r = results.book_results({"start_capital": 2000.0, "open": [], "closed": [], "equity": []}, NOW)
    assert r["n"] == 0 and r["winrate"] is None and r["profit_factor"] is None
