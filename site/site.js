// Stable docs: phone menu, "on this page" highlight, and search.
(() => {
  const $ = (s) => document.querySelector(s);

  // ---- phone menu ----
  const menu = $(".menu"), scrim = $(".scrim");
  const setNav = (open) => {
    document.body.classList.toggle("nav-open", open);
    menu.setAttribute("aria-expanded", String(open));
    scrim.hidden = !open;
  };
  menu.addEventListener("click", () => setNav(!document.body.classList.contains("nav-open")));
  scrim.addEventListener("click", () => setNav(false));
  $(".sidebar [aria-current]")?.scrollIntoView({ block: "center" });

  // ---- theme: one tap between Daylight and Cinematic (from system dark, a tap goes to Daylight) ----
  $(".theme")?.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "daylight" ? "cinematic" : "daylight";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("stable-docs-theme", next); } catch (e) {}
  });

  // ---- on this page ----
  const tocLinks = [...document.querySelectorAll(".toc a")];
  if (tocLinks.length) {
    const heads = tocLinks.map((a) => document.getElementById(decodeURIComponent(a.hash.slice(1)))).filter(Boolean);
    const spy = () => {
      let cur = heads[0];
      for (const h of heads) if (h.getBoundingClientRect().top < 120) cur = h;
      tocLinks.forEach((a) => a.classList.toggle("on", a.hash === "#" + cur.id));
    };
    addEventListener("scroll", spy, { passive: true });
    spy();
  }

  // ---- search ----
  const input = $("#q"), box = $("#results");
  let index = null, loading = null, hits = [], sel = -1, lastLogged = "", idle = 0;
  const load = () => loading ??= fetch("/search.json").then((r) => r.json()).then((d) => (index = d));
  const escH = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const reEsc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

  function search(q) {
    const terms = q.toLowerCase().split(/\s+/).filter((t) => t.length > 1);
    if (!terms.length || !index) return [];
    const out = [];
    for (const p of index) {
      const title = p.t.toLowerCase(), text = p.x.toLowerCase();
      let score = 0, head = null, ok = true;
      for (const t of terms) {
        let s = 0;
        if (title.includes(t)) s += 12;
        const h = p.h.find(([ht]) => ht.toLowerCase().includes(t));
        if (h) { s += 6; head ??= h; }
        let n = 0, i = -1;
        while ((i = text.indexOf(t, i + 1)) !== -1 && n < 20) n++;
        s += n;
        if (!s) { ok = false; break; }
        score += s;
      }
      if (ok) out.push({ p, score, head });
    }
    return out.sort((a, b) => b.score - a.score).slice(0, 8).map(({ p, head }) => {
      const lower = p.x.toLowerCase();
      const at = Math.max(0, Math.min(...terms.map((t) => { const i = lower.indexOf(t); return i < 0 ? Infinity : i; })));
      const start = Number.isFinite(at) ? Math.max(0, at - 60) : 0;
      let snip = p.x.slice(start, start + 170);
      snip = (start ? "…" : "") + escH(snip) + (start + 170 < p.x.length ? "…" : "");
      snip = snip.replace(new RegExp(`(${terms.map(reEsc).join("|")})`, "gi"), "<mark>$1</mark>");
      return { url: head ? `${p.u}#${head[1]}` : p.u, title: p.t, where: head ? `${p.g} · ${head[0]}` : p.g, snip };
    });
  }

  function log(q) {
    q = q.trim();
    if (q.length < 2 || q.toLowerCase() === lastLogged) return;
    lastLogged = q.toLowerCase();
    window.stableTrack && window.stableTrack("search", { q, n: hits.length });
  }

  function draw() {
    const q = input.value.trim();
    if (!q) { box.hidden = true; return; }
    hits = search(q);
    sel = hits.length ? 0 : -1;
    box.innerHTML = hits.length
      ? hits.map((h, i) => `<a href="${h.url}" role="option" aria-selected="${i === sel}"><span class="r-where">${escH(h.where)}</span><span class="r-title">${escH(h.title)}</span><span class="r-snip">${h.snip}</span></a>`).join("")
      : `<div class="empty">No results for “${escH(q)}”</div>`;
    box.hidden = false;
    clearTimeout(idle);
    if (q.length >= 3) idle = setTimeout(() => log(q), 1200);
  }
  const mark = () => [...box.querySelectorAll("a")].forEach((a, i) => { a.setAttribute("aria-selected", String(i === sel)); if (i === sel) a.scrollIntoView({ block: "nearest" }); });

  input.addEventListener("focus", load);
  input.addEventListener("input", () => (index ? draw() : load().then(draw)));
  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown" && hits.length) { e.preventDefault(); sel = (sel + 1) % hits.length; mark(); }
    else if (e.key === "ArrowUp" && hits.length) { e.preventDefault(); sel = (sel - 1 + hits.length) % hits.length; mark(); }
    else if (e.key === "Enter") { e.preventDefault(); log(input.value); if (hits[sel]) location.href = hits[sel].url; }
    else if (e.key === "Escape") { box.hidden = true; input.blur(); }
  });
  box.addEventListener("mousedown", (e) => { if (e.target.closest("a")) log(input.value); });
  document.addEventListener("click", (e) => { if (!e.target.closest(".search")) box.hidden = true; });
  document.addEventListener("keydown", (e) => {
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName) || document.activeElement?.isContentEditable;
    if ((e.key === "/" && !typing) || (e.key === "k" && (e.metaKey || e.ctrlKey))) { e.preventDefault(); input.focus(); input.select(); }
  });
  addEventListener("pagehide", () => { const q = input.value.trim(); if (q.length >= 3) log(q); });
})();
