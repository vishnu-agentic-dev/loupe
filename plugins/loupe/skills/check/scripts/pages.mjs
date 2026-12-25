#!/usr/bin/env node
// pages.mjs: browser check for AI tells and layout faults. Rules: ../references/tells.md
// Usage: node pages.mjs (--base <url> | --serve <dir>) [--routes / /about] [--routes-file <file>] [--out <dir>]
//   [--widths 390,1280] [--dark] [--reduced-motion] [--zoom 1.2] [--no-lenses] [--playwright <node_modules dir>] [--json]
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import http from 'node:http';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';

const USAGE = 'usage: node pages.mjs (--base <url> | --serve <dir>) [--routes / /about] [--routes-file <file>] [--out <dir>] [--widths 390,1280] [--dark] [--reduced-motion] [--zoom 1.2] [--no-lenses] [--playwright <node_modules dir>] [--json]';
const argv = process.argv.slice(2);
const opt = { base: null, serve: null, routes: [], routesFile: null, out: null, widths: [390, 1280], dark: false, reduced: false, zoom: null, lenses: true, pw: null, json: false };
for (let i = 0; i < argv.length; i++) {
  const a = argv[i];
  if (a === '--base') opt.base = argv[++i];
  else if (a === '--serve') opt.serve = argv[++i];
  else if (a === '--routes') { while (argv[i + 1] && !argv[i + 1].startsWith('--')) opt.routes.push(argv[++i]); }
  else if (a === '--routes-file') opt.routesFile = argv[++i];
  else if (a === '--out') opt.out = argv[++i];
  else if (a === '--widths') opt.widths = (argv[++i] || '').split(',').map(Number).filter(Boolean);
  else if (a === '--dark') opt.dark = true;
  else if (a === '--reduced-motion') opt.reduced = true;
  else if (a === '--zoom') opt.zoom = Number(argv[++i]);
  else if (a === '--no-lenses') opt.lenses = false;
  else if (a === '--playwright') opt.pw = argv[++i];
  else if (a === '--json') opt.json = true;
  else { console.error(USAGE); process.exit(2); }
}
if (!opt.base && !opt.serve) { console.error(USAGE); process.exit(2); }
if (opt.routesFile) opt.routes.push(...fs.readFileSync(opt.routesFile, 'utf8').split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('#')));
if (!opt.routes.length) opt.routes = ['/'];
if (!opt.widths.length) opt.widths = [390, 1280];

// ---- find Playwright
async function loadPlaywright() {
  const pick = (m) => m && (m.chromium ? m : m.default && m.default.chromium ? m.default : null);
  try { const m = pick(await import('playwright')); if (m) return m; } catch {}
  try {
    const req = createRequire(path.join(process.cwd(), 'package.json'));
    for (const n of ['playwright', 'playwright-core']) {
      try { const m = pick(req(n)); if (m) return m; } catch {}
    }
  } catch {}
  if (opt.pw) {
    const req = createRequire(path.join(path.resolve(opt.pw), 'noop.js'));
    for (const n of ['playwright', 'playwright-core', '@playwright/test']) {
      for (const p of [path.join(path.resolve(opt.pw), n), n]) {
        try { const m = pick(req(p)); if (m) return m; } catch {}
      }
    }
  }
  // Parent folders of the current directory, then LOUPE_PLAYWRIGHT, then the global npm root.
  const dirs = [];
  for (let d = path.resolve(process.cwd()); ; d = path.dirname(d)) { dirs.push(path.join(d, 'node_modules')); if (path.dirname(d) === d) break; }
  if (process.env.LOUPE_PLAYWRIGHT) dirs.push(path.resolve(process.env.LOUPE_PLAYWRIGHT));
  try {
    const g = execFileSync('npm', ['root', '-g'], { encoding: 'utf8', timeout: 5000, stdio: ['ignore', 'pipe', 'ignore'] }).trim();
    if (g) dirs.push(g);
  } catch {}
  for (const dir of dirs) {
    if (!fs.existsSync(dir)) continue;
    const req = createRequire(path.join(dir, 'noop.js'));
    for (const n of ['playwright', 'playwright-core']) {
      try { const m = pick(req(path.join(dir, n))); if (m) return m; } catch {}
    }
  }
  return null;
}
const pw = await loadPlaywright();
if (!pw) {
  console.error('pages: Playwright not found. Loupe installs nothing. Pass --playwright <node_modules dir> to use a copy that is already there, or check the screens from screenshots.');
  process.exit(2);
}

// ---- static server with root containment
const MIME = { '.html': 'text/html; charset=utf-8', '.htm': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.gif': 'image/gif', '.webp': 'image/webp', '.avif': 'image/avif', '.ico': 'image/x-icon', '.woff': 'font/woff', '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.txt': 'text/plain; charset=utf-8', '.map': 'application/json' };
let server = null;
async function startServer(dir) {
  const rootDir = fs.realpathSync(path.resolve(dir));
  server = http.createServer((req, res) => {
    let rel;
    try { rel = decodeURIComponent(new URL(req.url, 'http://x').pathname); } catch { return res.writeHead(400).end(); }
    let file = path.normalize(path.join(rootDir, rel));
    if (file !== rootDir && !file.startsWith(rootDir + path.sep)) return res.writeHead(403).end('Forbidden');
    const tryFiles = [file, file + '.html', path.join(file, 'index.html')];
    const hit = tryFiles.find((f) => { try { return fs.statSync(f).isFile(); } catch { return false; } });
    if (!hit) return res.writeHead(404).end('Not found');
    let real;
    try { real = fs.realpathSync(hit); } catch { return res.writeHead(404).end(); }
    if (real !== rootDir && !real.startsWith(rootDir + path.sep)) return res.writeHead(403).end('Forbidden');
    res.writeHead(200, { 'content-type': MIME[path.extname(hit).toLowerCase()] || 'application/octet-stream', 'cache-control': 'no-store' });
    fs.createReadStream(hit).pipe(res);
  });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  return `http://127.0.0.1:${server.address().port}`;
}

// ---- checks that run inside the page (no outside references)
function pageChecks(o) {
  const out = [];
  const add = (id, severity, title, details = []) => out.push({ id, severity, title, details });
  const vw = window.innerWidth;
  const css = (el) => getComputedStyle(el);
  const sel = (el) => {
    let s = el.tagName.toLowerCase();
    if (el.id) return s + '#' + el.id;
    const c = [...el.classList].slice(0, 2);
    return c.length ? s + '.' + c.join('.') : s;
  };
  const rect = (el) => el.getBoundingClientRect();
  const visible = (el) => {
    const r = rect(el);
    if (r.width <= 0 || r.height <= 0) return false;
    const c = css(el);
    return c.visibility !== 'hidden' && c.display !== 'none' && parseFloat(c.opacity) > 0;
  };
  const cv = document.createElement('canvas'); cv.width = cv.height = 1;
  const cx = cv.getContext('2d', { willReadFrequently: true });
  const parse = (s) => {
    let m = s.match(/^rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:\s*[,/]\s*([\d.]+%?))?\s*\)$/);
    if (m) return { r: +m[1], g: +m[2], b: +m[3], a: m[4] == null ? 1 : m[4].endsWith('%') ? parseFloat(m[4]) / 100 : +m[4] };
    m = s.match(/^color\(srgb\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)(?:\s*\/\s*([\d.]+))?\)$/);
    if (m) return { r: m[1] * 255, g: m[2] * 255, b: m[3] * 255, a: m[4] == null ? 1 : +m[4] };
    cx.clearRect(0, 0, 1, 1); cx.fillStyle = '#000'; cx.fillStyle = s; cx.fillRect(0, 0, 1, 1);
    const d = cx.getImageData(0, 0, 1, 1).data;
    return { r: d[0], g: d[1], b: d[2], a: d[3] / 255 };
  };
  const over = (f, b, a) => ({ r: f.r * a + b.r * (1 - a), g: f.g * a + b.g * (1 - a), b: f.b * a + b.b * (1 - a) });
  const lum = (c) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b); };
  const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
  const hex = (c) => '#' + [c.r, c.g, c.b].map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');
  const dark = /dark/.test(css(document.documentElement).colorScheme || '');
  const canvas = dark ? { r: 18, g: 18, b: 18 } : { r: 255, g: 255, b: 255 };
  // effective background colour, or null when an image is in the way
  const bgOf = (el) => {
    const layers = [];
    for (let n = el; n; n = n.parentElement) {
      const c = css(n);
      if (c.backgroundImage !== 'none') return null;
      const col = parse(c.backgroundColor);
      if (col.a > 0) { layers.push(col); if (col.a >= 0.999) break; }
    }
    let base = canvas;
    for (let i = layers.length - 1; i >= 0; i--) base = over(layers[i], base, layers[i].a);
    return base;
  };
  const solidBg = (el) => {
    for (let n = el; n; n = n.parentElement) { const c = parse(css(n).backgroundColor); if (c.a > 0.05) return c; }
    return canvas;
  };
  const dist = (a, b) => Math.abs(a.r - b.r) + Math.abs(a.g - b.g) + Math.abs(a.b - b.b);
  const ownBg = (el) => { const c = parse(css(el).backgroundColor); return c.a > 0.05 && el.parentElement && dist(c, solidBg(el.parentElement)) > 12; };
  const radius = (el) => parseFloat(css(el).borderTopLeftRadius) || 0;
  const all = [...document.body.querySelectorAll('*')].filter((e) => !/^(SCRIPT|STYLE|NOSCRIPT|LINK|META|TEMPLATE|BR|PATH|DEFS|USE|TITLE)$/i.test(e.tagName) && !(e instanceof SVGElement && e.tagName.toLowerCase() !== 'svg'));
  const vis = all.filter(visible);

  // L7: sideways scroll and broken words
  {
    const sw = document.documentElement.scrollWidth;
    const clipped = (el) => { for (let n = el.parentElement; n && n !== document.body && n !== document.documentElement; n = n.parentElement) { const c = css(n); if (c.overflowX !== 'visible') return true; if (c.position === 'fixed') return true; } return false; };
    const off = [];
    for (const el of vis) {
      const r = rect(el);
      if ((r.right > vw + 1 || r.left < -1) && !clipped(el) && css(el).position !== 'fixed') off.push({ el, over: Math.max(r.right - vw, -r.left) });
    }
    off.sort((a, b) => b.over - a.over);
    const pick = [];
    for (const x of off) { if (!pick.some((p) => p.el.contains(x.el) || x.el.contains(p.el))) pick.push(x); if (pick.length >= 5) break; }
    if (sw > vw + 1 || pick.length) add('L7', 'fix', `content wider than the screen (page ${sw}px, screen ${vw}px)`, pick.map((x) => `${sel(x.el)}  ${Math.round(x.over)}px past the edge`));
    const words = [];
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let n;
    while ((n = walker.nextNode()) && words.length < 10) {
      const el = n.parentElement;
      if (!el || /^(SCRIPT|STYLE|NOSCRIPT|TEXTAREA)$/.test(el.tagName) || !visible(el) || css(el).hyphens === 'auto') continue;
      const text = n.textContent || '';
      const re = /[^\s\u200b\-\/\u2013\u2014,.;:()]+/g;
      let m;
      while ((m = re.exec(text)) && words.length < 10) {
        if ([...m[0]].length < 3) continue;
        const r = document.createRange();
        r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length);
        const rs = [...r.getClientRects()].filter((x) => x.width > 0.5 && x.height > 0.5).sort((a, b) => a.top - b.top);
        if (rs.length < 2) continue;
        if (rs.some((x, i) => i > 0 && x.top >= rs[i - 1].bottom - 2)) words.push(`"${m[0]}" in ${sel(el)}`);
      }
    }
    if (words.length) add('L7', 'fix', `words broken across lines (${words.length}${words.length >= 10 ? "+" : ""})`, words);
  }

  // Y6: heading order
  {
    const hs = vis.filter((e) => /^H[1-6]$/.test(e.tagName) || (e.getAttribute('role') === 'heading' && e.getAttribute('aria-level')));
    const lv = (e) => (/^H[1-6]$/.test(e.tagName) ? +e.tagName[1] : +e.getAttribute('aria-level'));
    const d = [];
    const h1 = hs.filter((e) => lv(e) === 1).length;
    if (h1 !== 1) d.push(`${h1} h1 elements (need 1)`);
    let prev = 0;
    for (const h of hs) { const l = lv(h); if (prev && l > prev + 1) d.push(`h${prev} then h${l}: "${(h.textContent || '').trim().slice(0, 30)}"`); prev = l; }
    if (d.length) add('Y6', 'fix', 'heading levels', d);
  }

  // Y8: line length of body text
  {
    let chars = 0, lines = 0, worst = null;
    for (const p of vis.filter((e) => /^(P|LI|BLOCKQUOTE|DD)$/.test(e.tagName))) {
      const t = (p.textContent || '').replace(/\s+/g, ' ').trim();
      if (t.length < 60) continue;
      const r = document.createRange(); r.selectNodeContents(p);
      const tops = [];
      for (const q of r.getClientRects()) { if (q.width < 1) continue; if (!tops.some((x) => Math.abs(x - q.top) < 4)) tops.push(q.top); }
      const l = Math.max(1, tops.length);
      chars += t.length; lines += l;
      const cpl = t.length / l;
      if (!worst || cpl > worst.cpl) worst = { cpl, el: p };
    }
    if (lines && chars / lines > 80) add('Y8', 'check', `body text lines average ${Math.round(chars / lines)} characters (aim for 45-75)`, [`longest: ${sel(worst.el)} at about ${Math.round(worst.cpl)}`]);
  }

  // K8 and K9: contrast
  {
    const id = o.dark ? 'K9' : 'K8';
    const bad = new Map();
    let unknown = 0;
    for (const el of vis) {
      if (![...el.childNodes].some((c) => c.nodeType === 3 && c.textContent.trim())) continue;
      if (/^(OPTION|TEXTAREA)$/.test(el.tagName) || el.closest(':disabled, [aria-disabled="true"]')) continue;
      const r = rect(el);
      if (r.width <= 1 || r.height <= 1) continue;
      const c = css(el);
      if (/transparent|rgba\(0, 0, 0, 0\)/.test(c.webkitTextFillColor)) continue;
      const fg = parse(c.color);
      let op = 1;
      for (let n = el; n; n = n.parentElement) op *= parseFloat(css(n).opacity);
      const bg = bgOf(el);
      if (!bg) { unknown++; continue; }
      const eff = over(fg, bg, fg.a * op);
      const rt = ratio(eff, bg);
      const size = parseFloat(c.fontSize), bold = parseInt(c.fontWeight) >= 700;
      const large = size >= 24 || (size >= 18.66 && bold);
      const need = large ? 3 : 4.5;
      if (rt < need - 0.005) {
        const key = hex(eff) + hex(bg) + large;
        if (!bad.has(key)) bad.set(key, { rt, need, fg: hex(eff), bg: hex(bg), el, n: 0, text: (el.textContent || '').trim().slice(0, 24) });
        bad.get(key).n++;
      }
    }
    if (bad.size) {
      const arr = [...bad.values()].sort((a, b) => a.rt - b.rt);
      const total = arr.reduce((s, x) => s + x.n, 0);
      add(id, 'fix', `${total} text elements below contrast ${o.dark ? '(dark) ' : ''}(4.5:1, large text 3:1)`, arr.slice(0, 6).map((x) => `${sel(x.el)}  ${x.rt.toFixed(2)}:1 needs ${x.need}  ${x.fg} on ${x.bg}  "${x.text}" (${x.n})`));
    }
    if (unknown) add(id, 'info', `contrast unknown for ${unknown} text elements (background image in the way)`);
  }

  // K5: cards inside cards
  {
    const isCard = (el) => {
      const r = rect(el);
      if (r.width < 120 || r.height < 60) return false;
      if (radius(el) < 6 && !/%/.test(css(el).borderTopLeftRadius)) return false;
      const c = css(el);
      const shadow = c.boxShadow !== 'none';
      const border = ['Top', 'Right', 'Bottom', 'Left'].every((s) => parseFloat(c['border' + s + 'Width']) > 0 && c['border' + s + 'Style'] !== 'none');
      return shadow || border || ownBg(el);
    };
    const cards = new Set(vis.filter(isCard));
    const nested = [];
    for (const el of cards) {
      let p = el.parentElement;
      while (p && !cards.has(p)) p = p.parentElement;
      if (p) nested.push(`${sel(el)} inside ${sel(p)}`);
    }
    if (nested.length) add('K5', 'check', `${nested.length} cards inside cards`, nested.slice(0, 5));
  }

  // L1: row of 3 or 4 icon cards
  {
    const hit = [];
    for (const el of vis.filter((e) => /^(DIV|UL|OL|SECTION|ARTICLE|NAV)$/.test(e.tagName))) {
      const kids = [...el.children].filter(visible);
      if (kids.length < 3 || kids.length > 4) continue;
      const rs = kids.map(rect);
      const sameRow = rs.every((r) => Math.abs(r.top - rs[0].top) <= 8);
      const ws = rs.map((r) => r.width);
      if (!sameRow || Math.max(...ws) / Math.min(...ws) > 1.15) continue;
      if (kids.every((k) => k.querySelector('svg, img, i') && k.querySelector('h1, h2, h3, h4, h5, h6'))) hit.push(`${sel(el)} (${kids.length} cards)`);
    }
    if (hit.length) add('L1', 'check', 'feature grid: icon cards in a row', hit.slice(0, 5));
  }

  // L2: icon tile above a heading
  {
    const hit = [];
    for (const el of vis) {
      const r = rect(el);
      if (r.width < 32 || r.width > 72 || Math.abs(r.width - r.height) > 2) continue;
      if (radius(el) <= 0 || !ownBg(el) || !el.querySelector('svg, img, i')) continue;
      const nx = el.nextElementSibling;
      const h = nx && (/^H[1-6]$/.test(nx.tagName) ? nx : nx.querySelector('h1, h2, h3, h4, h5, h6'));
      if (h && rect(h).top >= r.bottom - 2) hit.push(`${sel(el)} before ${sel(h)}`);
    }
    if (hit.length) add('L2', 'check', 'icon in a rounded tile above a heading', hit.slice(0, 5));
  }

  // L4: pill above the h1
  {
    const h1 = vis.find((e) => e.tagName === 'H1');
    if (h1) {
      const hr = rect(h1);
      for (const el of vis) {
        if (el === h1 || el.contains(h1) || h1.contains(el) || el.closest('header, nav, [role="navigation"]') || el.children.length > 1) continue;
        const t = (el.textContent || '').trim();
        if (t.length < 1 || t.length > 25 || !/[A-Za-z]/.test(t)) continue;
        const r = rect(el), c = css(el);
        if (r.height > 44 || r.width < r.height || radius(el) < r.height / 2 - 1) continue;
        const hasLook = ownBg(el) || parseFloat(c.borderTopWidth) > 0;
        if (!hasLook) continue;
        if (r.bottom <= hr.top + 4 && hr.top - r.bottom <= 80 && r.left < hr.right && r.right > hr.left) { add('L4', 'check', 'pill above the headline', [`${sel(el)} "${t}"`]); break; }
      }
    }
  }

  // S4: small tap targets
  {
    const small = [];
    const q = 'a[href], button, input:not([type="hidden"]), select, textarea, summary, [role="button"], [role="link"], [role="tab"], [role="menuitem"]';
    for (const el of vis.filter((e) => e.matches(q))) {
      const r = rect(el);
      if (r.width <= 1 || r.height <= 1) continue;
      if (r.width >= 44 && r.height >= 44) continue;
      if (el.tagName === 'A' && css(el).display === 'inline') {
        const par = el.parentElement;
        if ([...par.childNodes].some((c) => c.nodeType === 3 && c.textContent.trim().length > 1)) continue;
      }
      if (/^(checkbox|radio)$/.test(el.type || '') && el.labels && el.labels.length) { const lr = rect(el.labels[0]); if (lr.width >= 44 && lr.height >= 44) continue; }
      small.push(`${sel(el)}  ${Math.round(r.width)}x${Math.round(r.height)}`);
    }
    if (small.length) add('S4', 'check', `${small.length} tap targets under 44x44 px`, small.slice(0, 6));
  }

  // S5: fields without a label
  {
    const bad = [];
    for (const el of vis.filter((e) => /^(INPUT|SELECT|TEXTAREA)$/.test(e.tagName))) {
      if (/^(hidden|submit|button|image|reset)$/.test(el.type)) continue;
      if (el.getAttribute('aria-label') || el.getAttribute('aria-labelledby') || el.getAttribute('title') || (el.labels && el.labels.length)) continue;
      bad.push(`${sel(el)}${el.placeholder ? ` placeholder "${el.placeholder}"` : ''}`);
    }
    if (bad.length) add('S5', 'fix', `${bad.length} fields without a label`, bad.slice(0, 6));
  }

  // accent colours (K11, L8): saturated, not too dark or light
  const hsl = (c) => {
    const r = c.r / 255, g = c.g / 255, b = c.b / 255;
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn, l = (mx + mn) / 2;
    let h = 0, s = 0;
    if (d) {
      s = d / (1 - Math.abs(2 * l - 1));
      if (mx === r) h = 60 * (((g - b) / d) % 6); else if (mx === g) h = 60 * ((b - r) / d + 2); else h = 60 * ((r - g) / d + 4);
      if (h < 0) h += 360;
    }
    return { h, s, l };
  };
  const accentHue = (str) => {
    const c = parse(str);
    if (c.a < 0.1) return null;
    const x = hsl(c);
    return x.s > 0.35 && x.l > 0.2 && x.l < 0.85 ? x.h : null;
  };
  const hasText = (el) => [...el.childNodes].some((c) => c.nodeType === 3 && c.textContent.trim());

  // K11: more than one accent hue
  {
    const buckets = new Map();
    const note = (el, h) => {
      const b = Math.floor(h / 30) % 12;
      if (!buckets.has(b)) buckets.set(b, new Set());
      buckets.get(b).add(el);
    };
    for (const el of vis) {
      if (/^(IMG|VIDEO|CANVAS|PICTURE|SVG|IFRAME)$/i.test(el.tagName)) continue;
      const c = css(el);
      const hs = new Set();
      const bg = accentHue(c.backgroundColor); if (bg != null) hs.add(Math.floor(bg / 30) % 12);
      if (hasText(el)) { const fg = accentHue(c.color); if (fg != null) hs.add(Math.floor(fg / 30) % 12); }
      for (const s of ['Top', 'Right', 'Bottom', 'Left']) {
        if (parseFloat(c['border' + s + 'Width']) > 0 && c['border' + s + 'Style'] !== 'none') { const bc = accentHue(c['border' + s + 'Color']); if (bc != null) hs.add(Math.floor(bc / 30) % 12); }
      }
      for (const b of hs) note(el, b * 30);
    }
    const used = [...buckets.entries()].filter(([, set]) => set.size >= 2).sort((a, b) => b[1].size - a[1].size);
    if (used.length > 2) add('K11', 'check', `${used.length} accent hues on one page (one accent with one job, plus status colours)`, used.map(([b, set]) => `hue ${b * 30}-${b * 30 + 29}: ${set.size} elements, e.g. ${sel([...set][0])}`));
  }

  // L8: more than two primary buttons in the first viewport
  {
    const vh = window.innerHeight;
    const hit = [];
    for (const el of vis.filter((e) => e.matches('button, [role="button"], input[type="submit"], a[href]'))) {
      const r = rect(el);
      if (r.top >= vh || r.bottom <= 0) continue;
      const c = css(el);
      if (el.tagName === 'A' && !(parse(c.backgroundColor).a > 0.5 && ['Top', 'Right', 'Bottom', 'Left'].some((s) => parseFloat(c['padding' + s]) > 0))) continue;
      if (accentHue(c.backgroundColor) != null && parse(c.backgroundColor).a > 0.5) hit.push(sel(el));
    }
    if (hit.length > 2) add('L8', 'check', `${hit.length} primary buttons in the first screen (one prominent action)`, hit.slice(0, 6));
  }

  // Y12: tiny or thin text
  {
    const bad = new Map();
    for (const el of vis) {
      if (!hasText(el) || /^(OPTION|SCRIPT|STYLE)$/.test(el.tagName)) continue;
      const r = rect(el);
      if (r.width <= 1 || r.height <= 1) continue;
      const c = css(el);
      const size = parseFloat(c.fontSize), weight = parseInt(c.fontWeight);
      if (size < 12 || (weight < 400 && size < 16)) {
        const key = `${sel(el)} ${size}px weight ${weight}`;
        bad.set(key, (bad.get(key) || 0) + 1);
      }
    }
    if (bad.size) add('Y12', 'check', `${bad.size} kinds of text under 12 px, or thin below 16 px`, [...bad.entries()].slice(0, 6).map(([k, n]) => `${k} (${n})`));
  }

  // S10: links in running text that look like body text
  {
    const hit = [];
    for (const a of vis.filter((e) => e.tagName === 'A' && e.hasAttribute('href'))) {
      const par = a.closest('p, li, td, dd, blockquote');
      if (!par || !a.parentElement) continue;
      const c = css(a);
      if (c.color === css(a.parentElement).color && c.textDecorationLine === 'none') hit.push(`${sel(a)} in ${sel(par)}  "${(a.textContent || '').trim().slice(0, 24)}"`);
    }
    if (hit.length) add('S10', 'check', `${hit.length} links in running text look like body text`, hit.slice(0, 6));
  }

  // A1, A2, A5, A6: accessibility
  {
    const noAlt = vis.filter((e) => e.tagName === 'IMG' && !e.hasAttribute('alt'));
    if (noAlt.length) add('A1', 'fix', `${noAlt.length} images with no alt attribute`, noAlt.slice(0, 6).map((e) => `${sel(e)}  ${(e.getAttribute('src') || '').slice(0, 40)}`));
    if (!(document.documentElement.lang || '').trim()) add('A2', 'fix', 'html element has no lang attribute');
    const vague = /^(?:click here|here|read more|learn more|more|link|this|details)$/;
    const bad = [];
    for (const a of vis.filter((e) => e.tagName === 'A' && e.hasAttribute('href'))) {
      const t = (a.textContent || '').toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, ' ').replace(/\s+/g, ' ').trim();
      if (vague.test(t) && !(a.getAttribute('aria-label') || '').trim()) bad.push(`${sel(a)}  "${t}"`);
    }
    if (bad.length) add('A5', 'check', `${bad.length} links with vague text`, bad.slice(0, 6));
    const noName = [];
    for (const el of vis.filter((e) => e.matches('button, a[href], [role="button"]'))) {
      if ((el.textContent || '').trim() || ['aria-label', 'aria-labelledby', 'title'].some((n) => (el.getAttribute(n) || '').trim())) continue;
      if ([...el.querySelectorAll('img[alt]')].some((i) => i.getAttribute('alt').trim())) continue;
      if ([...el.querySelectorAll('svg title')].some((t) => (t.textContent || '').trim())) continue;
      noName.push(sel(el));
    }
    if (noName.length) add('A6', 'fix', `${noName.length} buttons or links with no accessible name`, noName.slice(0, 6));
  }
  return out;
}

// ---- text spacing check (A11), runs in the page after the spacing style is injected
function spacingChecks() {
  const css = (el) => getComputedStyle(el);
  const sel = (el) => {
    let s = el.tagName.toLowerCase();
    if (el.id) return s + '#' + el.id;
    const c = [...el.classList].slice(0, 2);
    return c.length ? s + '.' + c.join('.') : s;
  };
  const clips = (v) => v === 'hidden' || v === 'clip';
  const hit = [];
  for (const el of document.body.querySelectorAll('*')) {
    if (/^(SCRIPT|STYLE|NOSCRIPT|LINK|META|TEMPLATE|BR|INPUT|SELECT|TEXTAREA)$/i.test(el.tagName) || el instanceof SVGElement) continue;
    if (!(el.textContent || '').trim()) continue;
    const r = el.getBoundingClientRect();
    const c = css(el);
    if (r.width <= 0 || r.height <= 0 || c.visibility === 'hidden' || c.display === 'none' || parseFloat(c.opacity) <= 0) continue;
    const y = clips(c.overflowY) && el.scrollHeight > el.clientHeight + 2;
    const x = clips(c.overflowX) && el.scrollWidth > el.clientWidth + 2;
    if (y || x) hit.push(`${sel(el)}  content ${el.scrollWidth}x${el.scrollHeight} in a box of ${el.clientWidth}x${el.clientHeight}`);
  }
  return hit.length ? [{ id: 'A11', severity: 'check', title: `${hit.length} element${hit.length === 1 ? '' : 's'} clip${hit.length === 1 ? 's' : ''} ${hit.length === 1 ? 'its' : 'their'} text when text spacing is raised (WCAG 1.4.12)`, details: hit.slice(0, 6) }] : [];
}

// ---- run
const routeUrl = (base, r) => new URL(r, base).href;
const slug = (r) => (r.replace(/^https?:\/\/[^/]+/, '').replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'index');
const base = opt.serve ? await startServer(opt.serve) : opt.base;
const outDir = path.resolve(opt.out || path.join(os.tmpdir(), 'loupe-check-pages'));
fs.mkdirSync(outDir, { recursive: true });

const results = [];
let browser;
try {
  browser = await pw.chromium.launch({ env: process.env, args: ['--no-sandbox'] });
} catch (e) {
  console.error(`pages: cannot start Chromium: ${String(e.message).split('\n')[0]}\nLoupe installs nothing. Check the screens from screenshots, or use a Playwright whose browser already works.`);
  if (server) server.close();
  process.exit(2);
}
for (const route of opt.routes) {
  for (const width of opt.widths) {
    const height = width <= 480 ? 844 : 800;
    const ctx = await browser.newContext({ viewport: { width, height }, colorScheme: opt.dark ? 'dark' : 'light', reducedMotion: opt.reduced ? 'reduce' : 'no-preference' });
    const page = await ctx.newPage();
    const res = { route, width, findings: [], shot: null, lenses: null };
    const errs = [], net = [];
    page.on('console', (m) => { if (m.type() === 'error' && !/^Failed to load resource/.test(m.text())) errs.push(`console: ${m.text().slice(0, 160)}`); });
    page.on('pageerror', (e) => errs.push(`page error: ${String(e.message).slice(0, 160)}`));
    page.on('response', (r) => { if (r.status() >= 400) net.push(`${r.status()} ${r.url().replace(base, '')}`); });
    page.on('requestfailed', (r) => net.push(`failed ${r.url().replace(base, '')} ${r.failure()?.errorText || ''}`));
    try {
      await page.goto(routeUrl(base, route), { waitUntil: 'load', timeout: 30000 });
      await page.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {});
      if (opt.zoom) await page.evaluate((z) => { document.documentElement.style.fontSize = z * 100 + '%'; }, opt.zoom);
      await page.waitForTimeout(150);
      res.findings.push(...(await page.evaluate(pageChecks, { dark: opt.dark })));
      res.shot = path.join(outDir, `${slug(route)}@${width}${opt.dark ? '-dark' : ''}.png`);
      await page.screenshot({ path: res.shot, fullPage: true });
      if (opt.lenses) {
        // lens shots: greyscale for K12 (does the order hold without colour?), blur for L10 (does the main action stand out?)
        res.lenses = {};
        for (const [name, filter] of [['grey', 'grayscale(1)'], ['blur', 'blur(6px)']]) {
          const tag = await page.addStyleTag({ content: `html{filter:${filter}}` });
          res.lenses[name] = res.shot.replace(/\.png$/, `-${name}.png`);
          await page.screenshot({ path: res.lenses[name], fullPage: true });
          await tag.evaluate((e) => e.remove());
        }
      }
      // A11: raise the text spacing (WCAG 1.4.12) after the screenshots, so they stay as they were
      {
        const sp = await page.addStyleTag({ content: '* { line-height: 1.5 !important; letter-spacing: 0.12em !important; word-spacing: 0.16em !important; } p { margin-bottom: 2em !important; }' });
        await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
        res.findings.push(...(await page.evaluate(spacingChecks)));
        await sp.evaluate((e) => e.remove());
      }
    } catch (e) {
      res.findings.push({ id: 'ERR', severity: 'fix', title: `page did not load: ${String(e.message).split('\n')[0]}`, details: [] });
    }
    if (errs.length) res.findings.push({ id: 'ERR', severity: 'fix', title: `${errs.length} console or page errors`, details: errs.slice(0, 5) });
    if (net.length) res.findings.push({ id: 'NET', severity: 'check', title: `${net.length} failed requests (status 400+)`, details: net.slice(0, 5) });
    results.push(res);
    await ctx.close();
  }
}
await browser.close();
if (server) server.close();

const count = (r, s) => r.findings.filter((f) => f.severity === s).length;
const nFix = results.reduce((s, r) => s + count(r, 'fix'), 0);
const nCheck = results.reduce((s, r) => s + count(r, 'check'), 0);
if (opt.json) {
  console.log(JSON.stringify({ fix: nFix, check: nCheck, out: outDir, pages: results }, null, 2));
} else {
  for (const r of results) {
    console.log(`${r.route} @${r.width}${opt.dark ? ' dark' : ''}: ${count(r, 'fix')} fix, ${count(r, 'check')} check`);
    for (const f of r.findings) {
      console.log(`  [${f.severity}] ${f.id} ${f.title}`);
      for (const d of f.details) console.log(`    ${d}`);
    }
    if (r.lenses) { console.log(`  lens grey (K12): ${r.lenses.grey}`); console.log(`  lens blur (L10): ${r.lenses.blur}`); }
  }
  console.log(`pages: ${nFix} fix, ${nCheck} check on ${results.length} page views (screenshots in ${outDir})`);
}
process.exit(nFix ? 1 : 0);
