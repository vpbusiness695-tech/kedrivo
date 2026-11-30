/* Společné funkce dashboardu Kedrivo */
(function () {
  const D = window.KEDRIVO || {};
  const nf = (d) => new Intl.NumberFormat("cs-CZ", { minimumFractionDigits: d, maximumFractionDigits: d });
  const K = {
    D,
    num(x, d = 2, sign = false) {
      if (x === null || x === undefined || isNaN(x)) return "–";
      if (Math.abs(x) < 0.5 * Math.pow(10, -d)) x = 0;
      const s = nf(d).format(x);
      return sign && x > 0 ? "+" + s : s;
    },
    price(x) {
      if (x === null || x === undefined) return "–";
      const d = x >= 1000 ? 0 : x >= 10 ? 2 : x >= 1 ? 3 : 4;
      return K.num(x, d) + " $";
    },
    usd(x, sign = false) { return K.num(x, 2, sign) + " $"; },
    musd(x) {
      if (x === null || x === undefined) return "–";
      if (x >= 1e9) return K.num(x / 1e9, 2) + " mld. $";
      if (x >= 1e6) return K.num(x / 1e6, 1) + " mil. $";
      return K.num(x / 1e3, 0) + " tis. $";
    },
    pct(x, d = 1) { return x === null || x === undefined ? "–" : K.num(x, d, true) + " %"; },
    cls(x) { return x > 0 ? "pos" : x < 0 ? "neg" : "muted"; },
    dt(ts) {
      return new Date(ts * 1000).toLocaleString("cs-CZ", { timeZone: "Europe/Prague", day: "numeric", month: "numeric", hour: "2-digit", minute: "2-digit" });
    },
    day(ts) {
      return new Date(ts * 1000).toLocaleDateString("cs-CZ", { timeZone: "Europe/Prague", weekday: "short", day: "numeric", month: "numeric" });
    },
    time(ts) {
      return new Date(ts * 1000).toLocaleTimeString("cs-CZ", { timeZone: "Europe/Prague", hour: "2-digit", minute: "2-digit" });
    },
    ago(ts) {
      const m = Math.round((Date.now() / 1000 - ts) / 60);
      if (m < 1) return "teď";
      if (m < 60) return `před ${m} min`;
      const h = Math.floor(m / 60);
      return h < 48 ? `před ${h} h` : `před ${Math.floor(h / 24)} dny`;
    },
    esc(s) {
      return String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    },
    riskBadge(r) { return r ? `<span class="badge ${r.level}"><span class="dot ${r.level}"></span>Riziko ${K.esc(r.label.toLowerCase())} · ${r.score}</span>` : ""; },
    sentWord(s) { return s >= 0.25 ? "pozitivní" : s <= -0.25 ? "negativní" : "neutrální"; },
    sentBar(s) {
      const w = Math.min(50, Math.abs(s) * 50), left = s >= 0 ? 50 : 50 - w;
      return `<div class="sentbar"><i style="left:${left}%;width:${w}%;background:${s >= 0 ? "var(--pos)" : "var(--neg)"}"></i></div>`;
    },
    dir(d) { return d === "long" ? "Long" : "Short"; },
    header(active, opts = {}) {
      const pages = [["index.html", "Přehled"], ["mapa.html", "Mapa"], ["navrhy.html", "Návrhy"], ["vysledky.html", "Výsledky"], ["charts.html", "Grafy"],
        ["obchody.html", "Obchody"], ["risk.html", "Rizika"], ["news.html", "Zprávy"], ["kalendar.html", "Kalendář"],
        ["backtest.html", "Zpětný test"]];
      const nav = pages.map(([h, t]) => `<a href="${h}" class="${h === active ? "active" : ""}">${t}</a>`).join("");
      const stale = D.generated && Date.now() / 1000 - D.generated > 45 * 60;
      let html = `<header class="top"><div class="bar"><span class="brand"><span class="logo"></span>Kedrivo</span>
        <nav class="tabs-nav">${nav}</nav>
        <span class="status" title="${D.generated ? "Aktualizováno " + K.esc(D.generated_text) : ""}"><span class="dot ${stale ? "bad" : "ok"}"></span><span class="txt">${D.generated ? "Aktualizováno " + K.esc(D.generated_text) : "–"}</span></span></div></header>`;
      if (stale) html += `<div class="notice warn">Data jsou stará (${K.ago(D.generated)}). Kedrivo běží každých 10 minut – zkontroluj GitHub Actions.</div>`;
      if (D.errors && D.errors.length) html += `<div class="notice err">Problémy posledního běhu: ${K.esc(D.errors.join("; "))}</div>`;
      if (D.warnings && D.warnings.length && opts.warnings) html += `<div class="notice warn">Varování: ${K.esc(D.warnings.join("; "))}</div>`;
      document.getElementById("hdr").innerHTML = html;
    },
    sparkline(points, opts = {}) {
      if (!points || points.length < 2) return `<div class="hint">Zatím málo dat – graf se naplní během dalších hodin.</div>`;
      const W = opts.w || 600, H = opts.h || 120, pad = 4;
      const xs = points.map((p) => p[0]), ys = points.map((p) => p[1]);
      const x0 = Math.min(...xs), x1 = Math.max(...xs);
      let y0 = opts.min ?? Math.min(...ys), y1 = opts.max ?? Math.max(...ys);
      if (opts.minRange && y1 - y0 < opts.minRange) { const mid = (y0 + y1) / 2; y0 = mid - opts.minRange / 2; y1 = mid + opts.minRange / 2; }
      if (y1 === y0) { y1 += 1; y0 -= 1; }
      const X = (x) => pad + ((x - x0) / (x1 - x0 || 1)) * (W - 2 * pad);
      const Y = (y) => H - pad - ((y - y0) / (y1 - y0)) * (H - 2 * pad);
      const d = points.map((p, i) => `${i ? "L" : "M"}${X(p[0]).toFixed(1)},${Y(p[1]).toFixed(1)}`).join(" ");
      let extra = "";
      (opts.hlines || []).forEach(([v, col]) => {
        extra += `<line x1="${pad}" x2="${W - pad}" y1="${Y(v)}" y2="${Y(v)}" stroke="${col}" stroke-dasharray="3 4" stroke-width="1" vector-effect="non-scaling-stroke"/>`;
      });
      return `<svg viewBox="0 0 ${W} ${H}" width="100%" height="${H}" preserveAspectRatio="none" role="img">
        ${extra}<path d="${d}" fill="none" stroke="${opts.color || "var(--accent)"}" stroke-width="1.8" vector-effect="non-scaling-stroke"/></svg>`;
    },
    // verze 3: tlačítka Beru/Neberu na webu otevřou Telegram bota (web je statický, nemůže zapisovat)
    tgLink(id, kind) {
      const u = D.bot && D.bot.username;
      return u ? `https://t.me/${encodeURIComponent(u)}?start=${kind}_${id}` : null;
    },
    typeBadge(t) {
      return t === "graf" ? '<span class="badge">📈 jen graf</span>' : '<span class="badge blue">📰 + 📈 zprávy i graf</span>';
    },
    statusBadge(st) {
      const m = { novy: ["blue", "čeká"], beru: ["green", "✅ vzato"], neberu: ["", "❌ odmítnuto"], vyprsel: ["", "⌛ vypršelo"], neplatny: ["yellow", "🚫 neplatné"] };
      const [c, t] = m[st] || ["", st];
      return `<span class="badge ${c}">${t}</span>`;
    },
    lwc(el, height) {
      const css = (v) => getComputedStyle(document.documentElement).getPropertyValue(v).trim() || undefined;
      return LightweightCharts.createChart(el, {
        height, autoSize: true,
        layout: { background: { color: "transparent" }, textColor: css("--muted") || "#8b95a5", fontFamily: "Inter, sans-serif" },
        grid: { vertLines: { color: "rgba(46,55,68,.35)" }, horzLines: { color: "rgba(46,55,68,.35)" } },
        rightPriceScale: { borderColor: "#2e3744" },
        timeScale: { borderColor: "#2e3744", timeVisible: true, tickMarkFormatter: (t) => { const d = new Date(t * 1000); return d.getUTCHours() === 0 && d.getUTCMinutes() === 0 ? K.day(t) : K.time(t); } },
        localization: { locale: "cs-CZ", timeFormatter: (t) => K.dt(t) },
      });
    },
    tradeTable(rows, opts = {}) {
      if (!rows.length) return `<div class="empty">${opts.empty || "Žádné obchody."}</div>`;
      return `<div class="tablewrap"><table><thead><tr>${opts.id ? "<th>Č.</th>" : ""}<th>Vstup</th><th>Mince</th><th>Směr</th><th class="r">Vstup</th><th class="r">SL</th>
        <th class="r">Cíl 1</th><th class="r">Cíl 2</th><th class="r">Výstup</th><th class="r">Výsledek</th><th class="r">R</th><th>Důvod</th></tr></thead><tbody>
        ${rows.map((t) => {
          const open = !t.exit_ts;
          const res = open ? t.unrealized : t.pnl;
          const exit = open ? `<span class="badge blue">otevřený${t.tp1_hit ? " · cíl 1 ✓" : ""}</span>` : `${K.price(t.exit)}<div class="hint">${K.esc(t.exit_reason)}</div>`;
          return `<tr>${opts.id ? `<td class="muted">${t.id}</td>` : ""}<td>${K.dt(t.entry_ts)}</td><td><b>${t.coin}</b></td><td>${K.dir(t.direction)}</td>
            <td class="r num">${K.price(t.entry)}</td><td class="r num">${K.price(t.sl)}</td><td class="r num">${K.price(t.tp1)}</td><td class="r num">${K.price(t.tp2)}</td>
            <td class="r num">${exit}</td><td class="r num ${K.cls(res)}">${K.usd(res, true)}</td><td class="r num">${open ? "–" : K.num(t.r, 2, true)}</td>
            <td class="wrap">${K.esc(t.reason)}</td></tr>`;
        }).join("")}</tbody></table></div>`;
    },
  };
  window.K = K;
})();
