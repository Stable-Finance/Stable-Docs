// Builds docs.trystable.co from the GitBook-format markdown in this repo.
//   cd site && npm ci && npm run build      → site/dist
// Only files tracked by git are read, so untracked drafts (PDFs, old _book builds)
// can never be published. URLs match the old GitBook site exactly.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { Marked } from "marked";

const HERE = import.meta.dirname;
const ROOT = path.resolve(HERE, "..");
const OUT = path.join(HERE, "dist");
const SITE = "https://docs.trystable.co";
const git = (...a) => execFileSync("git", a, { cwd: ROOT }).toString();

const tracked = new Set(git("ls-files", "-z").split("\0").filter(Boolean));
const sha = git("rev-parse", "HEAD").trim();
const read = (f) => {
  if (!tracked.has(f)) throw new Error(`refusing untracked source file: ${f}`);
  return fs.readFileSync(path.join(ROOT, f), "utf8");
};
const warnings = [];
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const slugify = (s) =>
  s.toLowerCase().replace(/<[^>]+>/g, "").replace(/&[a-z#0-9]+;/g, "").replace(/[^\p{L}\p{N}\s-]/gu, "").trim().replace(/\s+/g, "-").replace(/-+/g, "-");

// ---------- navigation (SUMMARY.md) ----------
const groups = [];
const pages = []; // reading order
for (const line of read("SUMMARY.md").split("\n")) {
  const g = line.match(/^##\s+(.+)/);
  if (g) { groups.push({ title: g[1].trim(), slug: slugify(g[1]), items: [] }); continue; }
  const m = line.match(/^(\s*)[*-]\s+\[(.+?)\]\((.+?)\)/);
  if (!m || !groups.length) continue;
  const depth = Math.floor(m[1].replace(/\t/g, "  ").length / 2);
  const group = groups.at(-1);
  const node = { title: m[2], file: decodeURI(m[3]), depth, children: [], group };
  let list = group.items;
  for (let d = 0; d < depth; d++) list = list.at(-1).children;
  list.push(node);
  pages.push(node);
}
const urlFor = (node) => {
  if (node.file === "README.md") return "/";
  const rest = node.file.replace(/^stable-docs\//, "").replace(/(^|\/)README\.md$/, "").replace(/\.md$/, "");
  return `/${node.group.slug}/${rest}`;
};
const byFile = new Map();
for (const p of pages) { p.url = urlFor(p); byFile.set(p.file, p); }

// ---------- links ----------
function resolve(href, from) {
  if (!href || /^(https?:|mailto:|tel:|#|\/\/|data:)/i.test(href)) return href;
  if (href.startsWith("/")) return href;
  const [rawPath, hash] = href.split("#");
  let p;
  try { p = decodeURI(rawPath); } catch { p = rawPath; }
  p = path.posix.normalize(path.posix.join(path.posix.dirname(from), p));
  if (p.includes(".gitbook/assets/")) return `/assets/${encodeURIComponent(path.posix.basename(p))}`;
  const page = byFile.get(p) ?? byFile.get(p.replace(/\/$/, "") + "/README.md") ?? byFile.get(p + ".md") ?? (p === "." ? byFile.get("README.md") : null);
  if (page) return page.url + (hash ? `#${hash}` : "");
  warnings.push(`broken link in ${from}: ${href}`);
  return href;
}

// ---------- markdown ----------
function frontMatter(src) {
  const m = src.match(/^---\n([\s\S]*?)\n---\n/);
  if (!m) return { body: src, description: "" };
  let description = "";
  const d = m[1].match(/^description:[ \t]*(>-?|\|-?)?[ \t]*(.*)$/m);
  if (d) {
    if (d[1]) {
      const after = m[1].slice(m[1].indexOf(d[0]) + d[0].length).split("\n").slice(1);
      description = after.filter((l) => /^\s+/.test(l)).map((l) => l.trim()).join(" ");
    } else description = d[2].replace(/^["']|["']$/g, "");
  }
  return { body: src.slice(m[0].length), description };
}

function gitbookBlocks(md, file) {
  return md
    .replace(/&#x20;/g, "")
    .replace(/\{%\s*hint\s+style="(\w+)"\s*%\}/g, '\n<div class="hint hint-$1">\n\n')
    .replace(/\{%\s*stepper\s*%\}/g, '\n<div class="stepper">\n\n')
    .replace(/\{%\s*step\s*%\}/g, '\n<div class="step">\n\n')
    .replace(/\{%\s*end(hint|step|stepper)\s*%\}/g, "\n\n</div>\n")
    .replace(/\{%[^%]*%\}/g, (t) => { warnings.push(`unhandled GitBook block in ${file}: ${t}`); return ""; });
}

function cardTables(html) {
  return html.replace(/<table data-view="cards">([\s\S]*?)<\/table>/g, (_, inner) => {
    const ths = [...inner.matchAll(/<th\b([^>]*)>/g)].map((m) => m[1]);
    const target = ths.findIndex((a) => /data-card-target/.test(a));
    const rows = [...inner.matchAll(/<tr>([\s\S]*?)<\/tr>/g)].map((r) => [...r[1].matchAll(/<td>([\s\S]*?)<\/td>/g)].map((c) => c[1].trim())).filter((r) => r.length);
    const cards = rows.map((cells) => {
      const link = target >= 0 ? cells[target]?.match(/href="([^"]*)"/)?.[1] : null;
      const shown = cells.filter((_, i) => i !== target).filter(Boolean);
      const [head, ...rest] = shown;
      const bodyHtml = `<span class="card-title">${head ?? ""}</span>${rest.map((c) => `<span class="card-text">${c}</span>`).join("")}`;
      return link ? `<a class="card" href="${link}">${bodyHtml}</a>` : `<div class="card">${bodyHtml}</div>`;
    });
    return `<div class="cards${cards.length % 2 === 0 ? " cards-even" : ""}">${cards.join("")}</div>`;
  });
}

function render(page) {
  const { body, description } = frontMatter(read(page.file));
  const toc = [];
  const used = new Map();
  let sawH1 = false;
  const marked = new Marked({ gfm: true });
  marked.use({
    renderer: {
      heading({ tokens, depth }) {
        const inner = this.parser.parseInline(tokens);
        if (depth === 1 && !sawH1) {
          sawH1 = true;
          return `<h1>${inner}</h1>${description ? `<p class="lede">${esc(description)}</p>` : ""}`;
        }
        let id = slugify(inner) || "section";
        const n = used.get(id) ?? 0;
        used.set(id, n + 1);
        if (n) id += `-${n}`;
        if (depth === 2 || depth === 3) toc.push({ depth, id, text: inner.replace(/<[^>]+>/g, "") });
        return `<h${depth} id="${id}"><a class="anchor" href="#${id}" aria-label="Link to this section">#</a>${inner}</h${depth}>`;
      },
    },
  });
  let html = marked.parse(gitbookBlocks(body, page.file));
  if (!sawH1) html = `<h1>${esc(page.title)}</h1>${description ? `<p class="lede">${esc(description)}</p>` : ""}` + html;
  html = cardTables(html)
    .replace(/<table\b[^>]*>/g, '<div class="table-wrap"><table>')
    .replace(/<\/table>/g, "</table></div>")
    .replace(/<th\b[^>]*?(data-hidden)[^>]*>[\s\S]*?<\/th>/g, "")
    .replace(/<(th|td|col|tr)\b[^>]*>/g, (tag) => tag.replace(/\s(width|data-[\w-]+)(="[^"]*")?(?=[\s>])/g, ""))
    .replace(/(href|src)="([^"]*)"/g, (_, a, v) => `${a}="${resolve(v.replace(/&amp;/g, "&"), page.file).replace(/&(?!amp;)/g, "&amp;")}"`)
    .replace(/<a href="(https?:\/\/(?!docs\.trystable\.co)[^"]*)"/g, '<a href="$1" target="_blank" rel="noopener"')
    .replace(/<img /g, '<img loading="lazy" ');
  const text = html.replace(/<a class="anchor"[^>]*>#<\/a>/g, "").replace(/<(script|style)[\s\S]*?<\/\1>/g, " ").replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/\s+/g, " ").trim();
  return { html, toc, description, text };
}

// ---------- layout ----------
const isAncestor = (node, current) => node === current || node.children.some((c) => isAncestor(c, current));
function navList(items, current) {
  return `<ul>${items.map((n) => {
    const here = n === current ? ' aria-current="page"' : "";
    const link = `<a href="${n.url}"${here}>${esc(n.title)}</a>`;
    if (!n.children.length) return `<li>${link}</li>`;
    return `<li><details${isAncestor(n, current) ? " open" : ""}><summary>${link}</summary>${navList(n.children, current)}</details></li>`;
  }).join("")}</ul>`;
}
const nav = (current) => groups.map((g) => `<div class="nav-group"><p class="nav-label">${esc(g.title)}</p>${navList(g.items, current)}</div>`).join("");

const HEADER_LINKS = `<a href="https://trystable.co/reserves">Reserves</a><a href="/research/usdx-whitepaper">Whitepaper</a><a href="https://x.com/trystable" target="_blank" rel="noopener">X</a>`;

function layout({ title, description, url, body, current, toc = [], updated }) {
  const idx = current ? pages.indexOf(current) : -1;
  const prev = idx > 0 ? pages[idx - 1] : null, next = idx >= 0 && idx < pages.length - 1 ? pages[idx + 1] : null;
  const pageTitle = url === "/" ? "Stable Docs" : `${title} | Stable Docs`;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(pageTitle)}</title>
${description ? `<meta name="description" content="${esc(description)}">` : ""}
${url ? `<link rel="canonical" href="${SITE}${url}">` : ""}
<meta property="og:title" content="${esc(pageTitle)}">
${description ? `<meta property="og:description" content="${esc(description)}">` : ""}
<meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#0a101e" media="(prefers-color-scheme: dark)">
<script>try{var t=localStorage.getItem("stable-docs-theme");if(t==="daylight"||t==="cinematic")document.documentElement.dataset.theme=t}catch(e){}</script>
<link rel="icon" type="image/png" href="/favicon.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@400;500;600;700&family=Instrument+Serif&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/site.css?v=${sha.slice(0, 8)}">
<script defer src="https://deck.trystable.co/t.js"></script>
<script defer src="/site.js?v=${sha.slice(0, 8)}"></script>
</head>
<body>
<header class="top">
  <button class="menu" aria-label="Open navigation" aria-expanded="false" aria-controls="sidebar"><span></span><span></span><span></span></button>
  <a class="brand" href="https://trystable.co">Stable</a><a class="brand-docs" href="/">Docs</a>
  <div class="search" role="search">
    <input id="q" type="search" placeholder="Search docs" autocomplete="off" spellcheck="false" aria-label="Search docs" aria-controls="results">
    <kbd>/</kbd>
    <div id="results" class="results" role="listbox" hidden></div>
  </div>
  <nav class="links">${HEADER_LINKS}<a class="app" href="https://app.trystable.co">Open app</a></nav>
  <button class="theme" type="button" aria-label="Switch theme" title="Switch theme"><svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5Z"/></svg><svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg></button>
</header>
<div class="shell">
  <aside id="sidebar" class="sidebar"><nav aria-label="Docs">${nav(current)}</nav><div class="sidebar-links">${HEADER_LINKS}<a href="https://app.trystable.co">Open app</a></div></aside>
  <div class="scrim" hidden></div>
  <main class="content">
    ${current && url !== "/" ? `<p class="crumb">${esc(current.group.title)}</p>` : ""}
    <article>${body}</article>
    ${updated ? `<p class="updated">Last updated ${updated}</p>` : ""}
    ${prev || next ? `<nav class="pager">${prev ? `<a class="prev" href="${prev.url}"><span>Previous</span>${esc(prev.title)}</a>` : "<span></span>"}${next ? `<a class="next" href="${next.url}"><span>Next</span>${esc(next.title)}</a>` : ""}</nav>` : ""}
    <footer class="foot">© Stable Finance · <a href="https://trystable.co">Website</a> · <a href="https://trystable.co/reserves">Reserves</a> · <a href="/reference/official-accounts">Official accounts</a> · <a href="https://trystable.co/tos">Terms</a> · <a href="https://trystable.co/privacy">Privacy</a></footer>
  </main>
  ${toc.length > 1 ? `<aside class="toc"><p class="nav-label">On this page</p><ul>${toc.map((t) => `<li class="d${t.depth}"><a href="#${t.id}">${t.text}</a></li>`).join("")}</ul></aside>` : ""}
</div>
</body>
</html>
`;
}

// ---------- build ----------
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
const write = (rel, data) => { const f = path.join(OUT, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, data); };

const index = [];
for (const page of pages) {
  const { html, toc, description, text } = render(page);
  const updated = git("log", "-1", "--format=%cs", "--", page.file).trim();
  write(path.join(page.url, "index.html"), layout({ title: page.title, description, url: page.url, body: html, current: page, toc, updated }));
  index.push({ t: page.title, u: page.url, g: page.group.title, h: toc.map((x) => [x.text, x.id]), x: text.slice(0, 30000) });
}
write("search.json", JSON.stringify(index));
write("404.html", layout({ title: "Page not found", body: `<h1>Page not found</h1><p class="lede">That page moved or never existed. Try the search above, or start from the <a href="/">docs home</a>.</p>` }));

for (const f of tracked) if (f.startsWith(".gitbook/assets/")) write(path.join("assets", path.basename(f)), fs.readFileSync(path.join(ROOT, f)));
fs.copyFileSync(path.join(HERE, "favicon.png"), path.join(OUT, "favicon.png"));
fs.copyFileSync(path.join(HERE, "site.css"), path.join(OUT, "site.css"));
fs.copyFileSync(path.join(HERE, "site.js"), path.join(OUT, "site.js"));
write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((p) => `  <url><loc>${SITE}${p.url === "/" ? "" : p.url}</loc></url>`).join("\n")}\n</urlset>\n`);
write("robots.txt", `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
write("version.txt", sha + "\n");

// ---------- guards ----------
const all = [];
const walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const f = path.join(d, e.name); e.isDirectory() ? walk(f) : all.push(f); } };
walk(OUT);
const leak = all.filter((f) => /rates-whitepaper|RATES_Whitepaper|\.pdf$/i.test(path.relative(OUT, f)) || /RATES_Whitepaper/.test(fs.readFileSync(f, "latin1")));
if (leak.length) { console.error("UNRELEASED CONTENT IN BUILD, aborting:\n" + leak.join("\n")); fs.rmSync(OUT, { recursive: true, force: true }); process.exit(1); }
const urls = new Set(pages.map((p) => p.url));
for (const f of all.filter((f) => f.endsWith(".html"))) {
  for (const [, href] of fs.readFileSync(f, "utf8").matchAll(/href="(\/[^"#?]*)/g)) {
    const h = href.replace(/\/$/, "") || "/";
    if (!urls.has(h) && !fs.existsSync(path.join(OUT, decodeURIComponent(h)))) warnings.push(`dead internal link in ${path.relative(OUT, f)}: ${href}`);
  }
}
const uniq = [...new Set(warnings)];
if (uniq.length) console.warn(uniq.map((w) => "warning: " + w).join("\n"));
console.log(`built ${pages.length} pages from ${sha.slice(0, 8)} → ${path.relative(ROOT, OUT)}`);
if (process.env.STRICT && uniq.length) process.exit(1);
