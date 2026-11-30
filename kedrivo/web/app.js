/* Společné funkce dashboardu Kedrivo */
(function () {
  const D = window.KEDRIVO || {};
  const nf = (d) => new Intl.NumberFormat("cs-CZ", { minimumFractionDigits: d, maximumFractionDigits: d });
  const K = {
    D,
    num(x, d = 2, sign = false) {
      if (x === null || x === undefined || isNaN(x)) return "–";
      if (Math.abs(x) < 0.5 * Math.pow(10, -d)) x = 0; // žádné „−0,00“
      const s = nf(d).format(x);
      return sign && x > 0 ? "+" + s : s;
    },
    price(x) {
      if (x === null || x === undefined) return "–";
      const d = x >= 1000 ? 0 : x >= 10 ? 2 : x >= 1 ? 3 : 4;
      return K.num(x, d) + " $";
    },
    usd(x, sign = false) { return K.num(x, 2, sign) + " $"; },
    pct(x, d = 1) { return x === null || x === undefined ? "–" : K.num(x, d, true) + " %"; },
    cls(x) { return x > 0 ? "up" : x < 0 ? "down" : "muted"; },
    dt(ts) {
      const d = new Date(ts * 1000);
      return d.toLocaleString("cs-CZ", { timeZone: "Europe/Prague", day: "numeric", month: "numeric", hour: "2-digit", minute: "2-digit" });
    },
    time(ts) {
      return new Date(ts * 1000).toLocaleTimeString("cs-CZ", { timeZone: "Europe/Prague", hour: "2-digit", minute: "2-digit" });
    },
    ago(ts) {
      const m = Math.round((Date.now() / 1000 - ts) / 60);
      if (m < 60) return `před ${m} min`;
      const h = Math.floor(m / 60);
      return h < 48 ? `před ${h} h` : `před ${Math.floor(h / 24)} dny`;
    },
    esc(s) {
      return String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    },
    levelCls(l) { return { green: "green", yellow: "yellow", red: "red" }[l] || ""; },
    sentWord(s) { return s >= 0.25 ? "pozitivní" : s <= -0.25 ? "negativní" : "neutrální"; },
    sentBar(s) {
      const w = Math.min(50, Math.abs(s) * 50);
      const left = s >= 0 ? 50 : 50 - w;
      return `<div class="sentbar"><i style="left:${left}%;width:${w}%;background:${s >= 0 ? "var(--up)" : "var(--down)"}"></i></div>`;
    },
    header(active) {
      const pages = [["index.html", "Mapa"], ["charts.html", "Grafy"], ["risk.html", "Rizika"], ["news.html", "Zprávy"]];
      const nav = pages.map(([h, t]) => `<a href="${h}" class="${h === active ? "active" : ""}">${t}</a>`).join("");
      let html = `<header class="top"><span class="brand">Kedrivo</span><nav>${nav}</nav>
        <span class="updated">Aktualizováno ${K.esc(D.generated_text || "–")}</span></header>`;
      if (D.generated && Date.now() / 1000 - D.generated > 2.5 * 3600) {
        html += `<div class="stale">⚠️ Data jsou stará (${K.ago(D.generated)}). Zkontroluj běh v GitHub Actions.</div>`;
      }
      if (D.errors && D.errors.length) {
        html += `<div class="errors">Problémy posledního běhu: ${K.esc(D.errors.join("; "))}</div>`;
      }
      document.getElementById("hdr").innerHTML = html;
    },
    sparkline(points, opts = {}) {
      // points: [[t, v], ...] -> jednoduchý SVG graf
      if (!points || points.length < 2) return `<div class="muted">Zatím málo dat – graf se naplní během dalších hodin.</div>`;
      const W = opts.w || 600, H = opts.h || 140, pad = 6;
      const xs = points.map((p) => p[0]), ys = points.map((p) => p[1]);
      const x0 = Math.min(...xs), x1 = Math.max(...xs);
      let y0 = opts.min ?? Math.min(...ys), y1 = opts.max ?? Math.max(...ys);
      if (y1 === y0) { y1 += 1; y0 -= 1; }
      const X = (x) => pad + ((x - x0) / (x1 - x0 || 1)) * (W - 2 * pad);
      const Y = (y) => H - pad - ((y - y0) / (y1 - y0)) * (H - 2 * pad);
      const d = points.map((p, i) => `${i ? "L" : "M"}${X(p[0]).toFixed(1)},${Y(p[1]).toFixed(1)}`).join(" ");
      let extra = "";
      (opts.hlines || []).forEach(([v, col]) => {
        extra += `<line x1="${pad}" x2="${W - pad}" y1="${Y(v)}" y2="${Y(v)}" stroke="${col}" stroke-dasharray="4 4" stroke-width="1"/>`;
      });
      return `<svg viewBox="0 0 ${W} ${H}" width="100%" height="${H}" preserveAspectRatio="none" role="img">
        ${extra}<path d="${d}" fill="none" stroke="${opts.color || "var(--accent)"}" stroke-width="2.2" vector-effect="non-scaling-stroke"/></svg>`;
    },
  };
  window.K = K;
})();
