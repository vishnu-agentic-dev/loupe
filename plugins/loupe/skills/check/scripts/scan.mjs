#!/usr/bin/env node
// scan.mjs: static scan for AI tells. Rules: ../references/tells.md
// Usage: node scan.mjs [root=.] [--only C1,M2] [--skip Y4] [--tokens <file>] [--ignore <glob>]... [--max 8] [--json]
import fs from 'node:fs';
import path from 'node:path';

const EM = '\u2014';
const EN = '\u2013';

// ---- args
const argv = process.argv.slice(2);
const opt = { root: '.', only: null, skip: new Set(), tokens: null, ignore: [], max: 8, json: false };
const USAGE = 'usage: node scan.mjs [root=.] [--only C1,M2] [--skip Y4] [--tokens <file>] [--ignore <glob>]... [--max 8] [--json]';
for (let i = 0; i < argv.length; i++) {
  const a = argv[i];
  if (a === '--only') opt.only = new Set((argv[++i] || '').split(',').filter(Boolean));
  else if (a === '--skip') for (const s of (argv[++i] || '').split(',')) opt.skip.add(s);
  else if (a === '--tokens') opt.tokens = path.resolve(argv[++i] || '');
  else if (a === '--ignore') opt.ignore.push(argv[++i] || '');
  else if (a === '--max') opt.max = Number(argv[++i]) || 8;
  else if (a === '--json') opt.json = true;
  else if (a.startsWith('--')) { console.error(USAGE); process.exit(2); }
  else opt.root = a;
}
if (!fs.existsSync(opt.root)) { console.error(`scan: no such path: ${opt.root}\n${USAGE}`); process.exit(2); }
const root = path.resolve(opt.root);
const rootIsFile = fs.statSync(root).isFile();
const base = rootIsFile ? path.dirname(root) : root;

const globRe = (g) => new RegExp('^' + g.replace(/[.+^${}()|\[\]\\]/g, '\\$&').replace(/\*\*\/?/g, '\u0000').replace(/\*/g, '[^/]*').replace(/\?/g, '[^/]').replace(/\u0000/g, '(?:.*/)?') + '$');
const ignoreRes = opt.ignore.map(globRe);
const ignored = (rel) => ignoreRes.some((r) => r.test(rel) || r.test(path.basename(rel)));

// ---- walk
const SKIP_DIRS = new Set(['node_modules', '.git', 'dist', 'build', 'out', 'coverage', '.next', '.nuxt', '.svelte-kit', 'vendor', '__tests__', '__snapshots__']);
const EXTS = new Set(['css', 'scss', 'sass', 'less', 'html', 'htm', 'jsx', 'tsx', 'js', 'ts', 'mjs', 'cjs', 'vue', 'svelte', 'astro', 'md', 'mdx']);
const DOC_NAMES = /^(README|CHANGELOG|CONTRIBUTING|AGENTS|CLAUDE|LICENSE|CONVENTIONS|SKILL|CODE_OF_CONDUCT)/i;
function wanted(name) {
  if (/\.min\./.test(name) || /\.d\.ts$/.test(name) || /\.(test|spec)\.[cm]?[jt]sx?$/.test(name)) return false;
  if (name === 'package.json' || /^tailwind\.config\./.test(name)) return true;
  const ext = path.extname(name).slice(1).toLowerCase();
  if (!EXTS.has(ext)) return false;
  if (ext === 'md' && DOC_NAMES.test(name)) return false;
  return true;
}
function walk(dir, out) {
  let ents;
  try { ents = fs.readdirSync(dir, { withFileTypes: true }); } catch { return; }
  ents.sort((a, b) => (a.name < b.name ? -1 : 1));
  for (const e of ents) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { if (!SKIP_DIRS.has(e.name) && !e.name.startsWith('.')) walk(p, out); }
    else if (e.isFile() && wanted(e.name)) out.push(p);
  }
}
const files = [];
if (rootIsFile) files.push(root); else walk(root, files);

// ---- findings
const findings = [];
const FIX = new Set(['C1', 'C2', 'Y1', 'Y5', 'K2', 'K4', 'K10', 'I1', 'M1', 'M2', 'M5', 'S6', 'A1', 'A2', 'A3', 'A4', 'E1', 'E3', 'Y13', 'A9', 'A10']);
const ruleOn = (id) => (!opt.only || opt.only.has(id)) && !opt.skip.has(id);
let cur = null; // current file context
function add(id, i, title, snippet, sev, proj) {
  if (!ruleOn(id)) return;
  if (cur && i != null && allowed(id, i)) return;
  const f = cur && i != null ? cur.rel : null;
  findings.push({ id, severity: sev || (FIX.has(id) ? 'fix' : 'check'), title, file: f, line: i != null ? i + 1 : null, snippet: clip(snippet ?? (cur && i != null ? cur.lines[i] : '')), proj: !!proj });
}
const clip = (s) => { s = String(s || '').replace(/\s+/g, ' ').trim(); return s.length > 100 ? s.slice(0, 97) + '...' : s; };
function allowed(id, i) {
  for (const l of [cur.lines[i], i > 0 ? cur.lines[i - 1] : '']) {
    const m = l && l.match(/loupe-allow\s+([A-Z]\d+(?:[\s,]+[A-Z]\d+)*)/);
    if (m && m[1].split(/[\s,]+/).includes(id)) return true;
  }
  return false;
}

// ---- colour helpers
const COLOR_RE = /#(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{4}|[0-9a-f]{3})\b|rgba?\(\s*[\d.%\s,\/-]+\)|hsla?\(\s*[\d.%\sa-z,\/-]+\)/gi;
function parseColor(s) {
  let r, g, b;
  s = s.trim().toLowerCase();
  if (s[0] === '#') {
    let h = s.slice(1);
    if (h.length <= 4) h = [...h].map((c) => c + c).join('');
    r = parseInt(h.slice(0, 2), 16); g = parseInt(h.slice(2, 4), 16); b = parseInt(h.slice(4, 6), 16);
  } else {
    const n = s.match(/-?\d*\.?\d+%?/g);
    if (!n || n.length < 3) return null;
    if (s.startsWith('hsl')) {
      const h = parseFloat(n[0]), sa = parseFloat(n[1]), l = parseFloat(n[2]);
      return { h: ((h % 360) + 360) % 360, s: sa, l };
    }
    const v = (x) => (x.endsWith('%') ? parseFloat(x) * 2.55 : parseFloat(x));
    r = v(n[0]); g = v(n[1]); b = v(n[2]);
  }
  if ([r, g, b].some((x) => Number.isNaN(x))) return null;
  r /= 255; g /= 255; b /= 255;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn, l = (mx + mn) / 2;
  let h = 0, sa = 0;
  if (d) {
    sa = d / (1 - Math.abs(2 * l - 1));
    if (mx === r) h = 60 * (((g - b) / d) % 6);
    else if (mx === g) h = 60 * ((b - r) / d + 2);
    else h = 60 * ((r - g) / d + 4);
    if (h < 0) h += 360;
  }
  return { h, s: sa * 100, l: l * 100 };
}
const isCream = (c) => c && c.l >= 88 && c.h >= 30 && c.h <= 60 && c.s >= 20 && c.s <= 70;
const isTerracotta = (c) => c && c.h >= 8 && c.h <= 25 && c.s >= 45 && c.s <= 75 && c.l >= 50 && c.l <= 65;
const NAMED_HUE = { purple: 280, violet: 270, indigo: 260, fuchsia: 300, magenta: 300, pink: 330, blue: 220, cyan: 190 };

// ---- css block parser (rules with declarations and enclosing at-rules)
function parseCss(src) {
  const rules = [];
  const stack = [{ head: '', line: 0, decls: [], at: [] }];
  let pending = '', pline = 0, line = 1, depth = 0, quote = null;
  const top = () => stack[stack.length - 1];
  const flush = () => {
    const p = pending.trim();
    if (p) {
      const m = p.match(/^([\w-]+|\$[\w-]+)\s*:\s*([\s\S]*)$/);
      if (m) top().decls.push({ prop: m[1].toLowerCase(), value: m[2].trim(), line: pline });
    }
    pending = ''; pline = 0;
  };
  const put = (c) => { if (!pending.trim() && /\S/.test(c)) pline = line; pending += c; };
  for (let i = 0; i < src.length; i++) {
    const c = src[i];
    if (c === '\n') line++;
    if (quote) { pending += c; if (c === '\\') pending += src[++i] || ''; else if (c === quote) quote = null; continue; }
    if (c === '"' || c === "'") { quote = c; put(c); continue; }
    if (c === '(') depth++;
    if (c === ')') depth = Math.max(0, depth - 1);
    if (depth === 0 && c === ';') { flush(); continue; }
    if (depth === 0 && c === '{') {
      if (pending.endsWith('#')) { let d = 1; pending += c; while (d && ++i < src.length) { if (src[i] === '{') d++; if (src[i] === '}') d--; pending += src[i]; } continue; }
      const head = pending.trim(), hl = pline || line;
      pending = ''; pline = 0;
      const p = top();
      stack.push({ head, line: hl, decls: [], at: [...p.at, ...(p.head.startsWith('@') ? [p.head] : [])] });
      continue;
    }
    if (depth === 0 && c === '}') {
      flush();
      if (stack.length > 1) rules.push(stack.pop());
      continue;
    }
    put(c);
  }
  return rules;
}

// ---- project state
const P = {
  sizes: new Map(), bigFont: null, shadows: new Map(), twShadow: [], pulses: [], keyframePulses: [],
  arrows: [], animates: null, reduced: false, buttons: null, active: false,
  hoverCss: [], hoverTw: null, focusVisible: false, s6: [], families: [], fontVar: false, offScale: new Map(), offCount: 0,
  tw: { v4: false, hoverOnly: false },
};

// Tailwind facts from package.json or config in the root or its parents
(function detectTailwind() {
  let d = base;
  for (let n = 0; n < 4; n++) {
    const pj = path.join(d, 'package.json');
    if (fs.existsSync(pj)) {
      try {
        const j = JSON.parse(fs.readFileSync(pj, 'utf8'));
        const v = { ...j.dependencies, ...j.devDependencies }.tailwindcss;
        const m = v && String(v).match(/\d+/);
        if (m && Number(m[0]) >= 4) P.tw.v4 = true;
      } catch {}
    }
    try {
      for (const f of fs.readdirSync(d)) {
        if (/^tailwind\.config\./.test(f) && /hoverOnlyWhenSupported/.test(fs.readFileSync(path.join(d, f), 'utf8'))) P.tw.hoverOnly = true;
      }
    } catch {}
    const up = path.dirname(d);
    if (up === d) break;
    d = up;
  }
})();

const SIZE_PX = { xs: 12, sm: 14, base: 16, lg: 18, xl: 20, '2xl': 24, '3xl': 30, '4xl': 36, '5xl': 48, '6xl': 60, '7xl': 72, '8xl': 96, '9xl': 128 };
function toPx(v) {
  v = v.trim().toLowerCase();
  const cl = v.match(/^clamp\((.*)\)$/);
  if (cl) { const parts = splitTop(cl[1]); v = parts[parts.length - 1].trim(); }
  const m = v.match(/^(\d*\.?\d+)(px|rem|em)$/);
  if (!m) return null;
  return m[2] === 'px' ? Number(m[1]) : Number(m[1]) * 16;
}
function splitTop(s) {
  const out = []; let d = 0, cur2 = '';
  for (const c of s) {
    if (c === '(') d++; if (c === ')') d--;
    if (c === ',' && d === 0) { out.push(cur2); cur2 = ''; } else cur2 += c;
  }
  out.push(cur2);
  return out;
}
const GENERIC_FAMILY = /^(serif|sans-serif|monospace|cursive|fantasy|system-ui|math|emoji|fangsong|ui-[\w-]+|inherit|initial|unset|revert|-apple-system|blinkmacsystemfont)$/;
const MONO_FAMILY = /mono|\bcode\b|courier|consolas|menlo|monaco|lucida console|cascadia|jetbrains|inconsolata|dejavu sans mono/;
const cleanFam = (x) => x.trim().replace(/\s*!important$/i, '').replace(/^[\[\s'"`]+|[\s'"`]+$/g, '');
function noteFamily(rel, i, raw, line) {
  const list = raw.map(cleanFam).filter(Boolean);
  const first = list[0];
  if (!first || /^[\d.]|\(|\.\.\./.test(first)) return;
  P.families.push({ rel, i, first: first.toLowerCase(), list: list.map((x) => x.toLowerCase()), line });
}
const SCALE_OK = (n) => n % 4 === 0 || n === 1 || n === 2;
function noteSpacing(rel, i, px, line) {
  const n = Math.abs(px);
  if (SCALE_OK(n)) return;
  if (allowed('L9', i)) return;
  const k = `${n}px`;
  if (!P.offScale.has(k)) P.offScale.set(k, []);
  P.offScale.get(k).push({ rel, i, line });
  P.offCount++;
}
const timeMs = (t) => (t.endsWith('ms') ? parseFloat(t) : parseFloat(t) * 1000);

// ---- per-file scan
const ANIM_IMPORT = /from\s+['"](framer-motion|motion(?:\/react)?|gsap|aos|animejs|lottie[\w-]*|react-spring|@react-spring\/\w+)['"]/;
const REDUCED = /prefers-reduced-motion|matchMedia\([^)]*reduce|motion-reduce:|motion-safe:|useReducedMotion|reducedMotion/;
const LAYOUT_PROPS = /^(top|left|right|bottom|width|height|max-height|min-height|margin(?:-[a-z]+)?|inset)$/;
const TW_TEXT = /(?<![\w:-])(?:[a-z0-9-]+:)*text-(xs|sm|base|lg|xl|[2-9]xl)(?![\w-])/g;

function scanFile(file) {
  const rel = path.relative(base, file) || path.basename(file);
  if (ignored(rel)) return false;
  let text;
  try { text = fs.readFileSync(file, 'utf8'); } catch { return false; }
  if (text.includes('\u0000')) return false;
  const lines = text.split('\n');
  const name = path.basename(file);
  cur = { rel, lines };

  if (name === 'package.json') { scanPackage(text, lines); return true; }

  const ext = path.extname(name).slice(1).toLowerCase();
  const kind = ['css', 'scss', 'sass', 'less'].includes(ext) ? 'css'
    : ['html', 'htm', 'vue', 'svelte', 'astro'].includes(ext) ? 'markup'
    : ['jsx', 'tsx'].includes(ext) ? 'jsx'
    : ['md', 'mdx'].includes(ext) ? 'md' : 'script';
  const isTwConfig = /^tailwind\.config\./.test(name);
  const isTokens = opt.tokens && path.resolve(file) === opt.tokens;

  // blank comments, keep line numbers
  const blank = (s) => s.replace(/[^\n]/g, ' ');
  let t = text;
  if (kind !== 'md') {
    t = t.replace(/\/\*[\s\S]*?\*\//g, blank);
    if (kind === 'markup') t = t.replace(/<!--[\s\S]*?-->/g, blank);
    if (ext !== 'css') t = t.replace(/(^|[\s;{}(),])\/\/(?!\/)[^\n]*/g, (m, p) => p + blank(m.slice(p.length)));
  }
  const code = t.split('\n');

  // regions in markup files, code fences in md
  const region = new Array(code.length).fill('text');
  if (kind === 'markup') {
    let r = 'text';
    for (let i = 0; i < code.length; i++) {
      region[i] = r;
      for (const m of code[i].matchAll(/<(\/?)(style|script)\b[^>]*>/gi)) r = m[1] ? 'text' : m[2].toLowerCase();
    }
  }
  if (kind === 'md') {
    let f = false;
    for (let i = 0; i < code.length; i++) { if (/^\s*```/.test(code[i])) { f = !f; region[i] = 'fence'; } else if (f) region[i] = 'fence'; }
  }

  const segs = (i) => {
    const cl = code[i];
    if (kind === 'md') return region[i] === 'fence' ? [] : [cl];
    if (kind === 'css' || region[i] === 'style') return [];
    const quoted = (s) => [...s.matchAll(/(["'`])((?:\\.|(?!\1).)*?)\1/g)].map((m) => m[2]).filter((x) => /\s/.test(x.trim()) && /[A-Za-z]{2}/.test(x));
    if (kind === 'script' || region[i] === 'script') return quoted(cl);
    if (/^\s*[\w:@.\[\]-]+\s*=/.test(cl) && !/</.test(cl) && !/>/.test(cl)) return [];
    const out = [];
    const stripped = cl.replace(/^\s*[\w:@.-]+=["'{][^<]*?>/, ' ').replace(/<[^>]*>?/g, '\u0001');
    for (const piece of stripped.split('\u0001')) {
      const p = piece.trim();
      if (!p) continue;
      out.push(...quoted(p));
      if (!/[{}();=]/.test(p.replace(/&#?\w+;/g, '')) && /[A-Za-z]{2}/.test(p)) out.push(p.replace(/&nbsp;/g, ' '));
    }
    return out;
  };
  // every UI string on a line: text pieces, string literals (no space needed) and attribute values
  const uiStr = (i) => {
    const cl = code[i];
    if (kind === 'md' || kind === 'css' || region[i] === 'style') return [];
    const out = [...segs(i)];
    if (kind !== 'markup' || region[i] === 'script') out.push(...[...cl.matchAll(/(["'`])((?:\\.|(?!\1).)*?)\1/g)].map((m) => m[2]));
    if (kind === 'markup' || kind === 'jsx') out.push(...[...cl.matchAll(/(?<![\w-])[\w:@-]+\s*=\s*(?:"([^"]*)"|'([^']*)')/g)].map((m) => m[1] ?? m[2]));
    return out.map((x) => x.trim()).filter(Boolean);
  };

  if (isTwConfig) {
    const m = /fontFamily\s*:\s*\{/.exec(t);
    if (m) {
      let d = 1, j = m.index + m[0].length;
      while (d && j < t.length) { if (t[j] === '{') d++; else if (t[j] === '}') d--; j++; }
      const body = t.slice(m.index + m[0].length, j - 1);
      for (const e of body.matchAll(/[\w'"-]+\s*:\s*(\[[^\]]*\]|'[^']*'|"[^"]*"|`[^`]*`)/g)) {
        const li = t.slice(0, m.index + m[0].length + e.index).split('\n').length - 1;
        noteFamily(rel, li, splitTop(e[1].replace(/^\[|\]$/g, '')), lines[li]);
      }
    }
  }

  const emojiRe = /\p{Emoji_Presentation}|\p{Extended_Pictographic}\uFE0F/u;
  let numbered = null, seenNums = new Set(), observer = null, revealAdd = false;

  for (let i = 0; i < code.length; i++) {
    const cl = code[i];
    if (!cl.trim()) continue;
    const S = segs(i);

    // ---- copy
    for (const s of S) {
      if (new RegExp(`[\\p{L}\\d.,!?)]\\s?(?:${EM}|&mdash;|&#8212;|&#x2014;)\\s?[\\p{L}\\d(]|\\s${EN}\\s|\\s&ndash;\\s`, 'u').test(s)) { add('C1', i, 'em dash or spaced en dash in text'); break; }
    }
    if (kind !== 'md') {
      for (const s of S) {
        if (/\S\s·\s\S|&middot;|&#183;|&#xb7;/i.test(s)) { add('C2', i, 'middle dot between items'); break; }
      }
      for (const s of S) {
        const m = s.match(/\b(seamless(?:ly)?|powerful|effortless(?:ly)?|supercharge[sd]?|unlock(?:s|ing)?|elevate[sd]?|revolutioni[sz]e[sd]?|cutting-edge|next-level|game-changer|leverag(?:e|es|ing)|robust|delve[sd]?|empower(?:s|ing)?|streamline[sd]?|magic(?:al)?)\b/i);
        if (m) { add('C3', i, 'buzzword', `[${m[1].toLowerCase()}] ${lines[i]}`); break; }
      }
      for (const s of S) {
        const w = "[A-Z][a-z']+(?: [a-z']+)?";
        if (new RegExp(`(?:^|\\s)${w}\\.\\s+${w}\\.\\s+${w}\\.`).test(s) && s.length < 80) { add('C4', i, 'stack of short sentences'); break; }
      }
      for (const s of S) {
        if (/\b\d+(?:\.\d+)?x\s+(?:faster|better|more|less|cheaper|quicker)\b|trusted by\s+[\d,]+\+?|\b99\.9+%|\b\d{1,3}(?:,\d{3})+\+?\s+(?:teams|users|customers|companies|developers)|\b\d+k\+?\s+(?:teams|users|customers|companies|developers)/i.test(s)) { add('C5', i, 'unsourced big number'); break; }
      }
      for (const s of S) {
        if (/(?:only \d+ (?:left|remaining|spots)|don'?t miss out|limited[- ]time|hurry|offer ends|(?:lose|break|keep)\b.{0,20}\bstreak|countdown)/i.test(s)) { add('C8', i, 'fake urgency'); break; }
      }
      for (const s of S) {
        if (/\w\s*(?:→|&rarr;|&#8594;)\s*$/.test(s.trim())) { P.arrows.push({ rel, i, line: lines[i] }); break; }
      }
      // UI strings: progress text with no noun (C11), bare confidence (C12), gushing copy (C13), generic placeholder (C14), confirmshaming (E2)
      {
        const U = uiStr(i);
        if (U.some((x) => /^(?:thinking|processing|generating|working|analy[sz]ing)\s*(?:\.{2,}|\u2026|&hellip;|&#8230;|&#x2026;)$/i.test(x))) add('C11', i, 'progress text with no noun');
        if (U.some((x) => /\b\d{1,3}(?:\.\d+)?\s?%\s?(?:match|confiden\w*|sure|certain\w*|accura\w*|likely)\b/i.test(x))) add('C12', i, 'bare confidence percentage');
        if (U.some((x) => /\bas an ai\b|\bi['\u2019]?d love to\b|\bi['\u2019]?m (?:so )?(?:happy|excited|thrilled) to\b|\bhappy to help!/i.test(x))) add('C13', i, 'gushing or human-pretending assistant copy');
        if (kind !== 'css' && region[i] !== 'style') {
          for (const m of cl.matchAll(/(?<![\w-])placeholder['"]?\s*[=:]\s*(?:"([^"]*)"|'([^']*)'|\{\s*(?:"([^"]*)"|'([^']*)'|`([^`]*)`)\s*\})/gi)) {
            const v = (m[1] ?? m[2] ?? m[3] ?? m[4] ?? m[5] ?? '').trim();
            if (/^(?:ask (?:me )?anything|type (?:a|your) message|how can i help(?: you)?(?: today)?|what can i (?:help|do)[^]*)\s*[?.\u2026]*$/i.test(v)) { add('C14', i, 'generic prompt placeholder'); break; }
          }
        }
        if (U.some((x) => /\bno,? thanks?,? i\b|\bi don['\u2019]?t want to (?:save|learn|grow|be)\b|\bi (?:prefer|like) (?:to )?pay(?:ing)? (?:full|more)\b|\bi['\u2019]?d rather (?:not|miss|pay)\b/i.test(x))) add('E2', i, 'confirmshaming copy');
      }
    }
    // emoji in headings and buttons
    if (kind === 'md') {
      if (region[i] !== 'fence' && /^#{1,6}\s/.test(cl) && emojiRe.test(cl)) add('C6', i, 'emoji in heading', null, 'fix');
    } else if (kind !== 'css' && region[i] !== 'style') {
      const bare = cl.replace(/<[^>]*>/g, ' ');
      if (/<h[1-6]\b/i.test(cl) && emojiRe.test(bare)) add('C6', i, 'emoji in heading', null, 'fix');
      else if (/<(button|Button|a)\b/.test(cl) && emojiRe.test(bare)) add('C6', i, 'emoji in button or link', null, 'check');
    }
    if (kind === 'md') continue;

    // ---- L3 numbered sections
    if (kind !== 'css' && region[i] !== 'style') {
      const ms = [...cl.matchAll(/>\s*0([1-9])\s*</g)];
      if (kind !== 'markup') ms.push(...cl.matchAll(/\b(?:num|number|step|index|n|id)\s*[:=]\s*['"]0([1-9])['"]/g));
      for (const m of ms) { if (numbered == null) numbered = i; seenNums.add(m[1]); }
    }

    // ---- honest behaviour (E4) and data (D1)
    if (kind !== 'css' && region[i] !== 'style') {
      const ask = /Notification\s*\.\s*requestPermission\s*\(|getCurrentPosition\s*\(|watchPosition\s*\(|getUserMedia\s*\(/.test(cl)
        || (/SpeechRecognition/.test(t) && /\b\w*recogni[sz]\w*(?:\.current)?\??\.start\s*\(/i.test(cl));
      if (ask) {
        const ctx = /useEffect\s*\(|onMounted\s*\(|componentDidMount|addEventListener\(\s*['"](?:load|DOMContentLoaded)['"]|window\.onload|document\.onload/;
        if (code.slice(Math.max(0, i - 8), i + 1).some((l) => ctx.test(l))) add('E4', i, 'permission asked on load');
      }
      if (/type:\s*['"](?:pie|doughnut|polarArea|gauge)['"]|<(?:Pie|Doughnut|Gauge|RadialBar|Funnel)(?:Chart)?\b|d3\.pie\(/.test(cl) || /chart(?:Type)?\s*[:=]\s*['"](?:pie|donut|doughnut|gauge|3d)/i.test(cl)) add('D1', i, 'pie, doughnut, gauge or 3D chart');
    }

    // ---- type
    const ff = cl.match(/(?:font-family|fontFamily|--[\w-]*font[\w-]*)['"]?\s*:\s*([^;}]+)/i);
    if (ff && !(isTwConfig && /fontFamily['"]?\s*:\s*\{/.test(cl))) {
      const first = splitTop(ff[1])[0].trim().replace(/^[\[\s'"`]+|[\s'"`]+$/g, '');
      if (/^var\(/i.test(first)) P.fontVar = true;
      else if (first) noteFamily(rel, i, splitTop(ff[1]), lines[i]);
      if (/^inter(\s+(tight|display|variable))?$/i.test(first)) add('Y1', i, 'Inter as the main typeface');
    } else if (/font|sans|typeface|googleapis|gstatic|fontsource/i.test(cl) && (/(?:^|['"(,:\s\[])Inter(?:\s+(?:Tight|Display|Variable))?(?=['",;)\s\]]|$)|family=Inter\b|fontsource(?:-variable)?\/inter\b|\{\s*Inter\b/.test(cl))) add('Y1', i, 'Inter as the main typeface');
    if (/Instrument[\s+_-]?Serif/i.test(cl)) add('Y2', i, 'Instrument Serif');
    else if (/Space[\s+_-]?Grotesk/i.test(cl)) add('Y2', i, 'Space Grotesk');
    {
      const h = cl.match(/<h[1-3]\b[^>]*>[^<]*<(em|i|mark|span)\b([^>]*)>[^<]+<\/\1>/i);
      if (h && !/sr-only|visually-hidden/.test(h[2])) add('Y2', i, 'one styled word in a headline');
    }
    if (/(?<![\w-])(?:eyebrow|overline|kicker|pre-?title|super-?title|section-label)(?![\w])/i.test(cl) && /class|\.|\bid=/.test(cl)) add('Y3', i, 'eyebrow label class', null, 'fix');
    else if (/(?<![\w-])uppercase\b/.test(cl) && /tracking-(?:wide|wider|widest|\[)/.test(cl) && /text-(?:xs|sm|\[1[0-3]px\])/.test(cl) && !/button|btn/i.test(cl)) add('Y3', i, 'small tracked-out capitals (eyebrow?)');
    if (/background-clip\s*:\s*text|bg-clip-text/i.test(cl) && !/@supports/.test(cl)) add('Y5', i, 'gradient text');
    // font sizes
    {
      const reg = (px, v) => { if (px != null) { const k = Math.round(px * 2) / 2; if (!P.sizes.has(k)) P.sizes.set(k, { rel, i, line: lines[i] }); if (px >= 96 && !P.bigFont) P.bigFont = { rel, i, line: lines[i], v }; } };
      for (const m of cl.matchAll(/font-size\s*:\s*([^;}]+)/gi)) reg(toPx(m[1]), m[1]);
      for (const m of cl.matchAll(/fontSize\s*:\s*(?:(\d+(?:\.\d+)?)\b(?!\s*['"])|['"`]([^'"`]+)['"`])/g)) reg(m[1] ? Number(m[1]) : toPx(m[2]), m[1] || m[2]);
      for (const m of cl.matchAll(TW_TEXT)) reg(SIZE_PX[m[1]], 'text-' + m[1]);
      for (const m of cl.matchAll(/(?<![\w-])text-\[(\d*\.?\d+(?:px|rem|em))\]/g)) reg(toPx(m[1]), m[0]);
    }

    // Y13: font size in vw alone (ignores zoom and the user's font size)
    for (const m of [...cl.matchAll(/font-size\s*:\s*([^;}]+)/gi), ...cl.matchAll(/fontSize['"]?\s*:\s*['"`]([^'"`]+)['"`]/g)]) {
      if (/\d\s*vw\b/i.test(m[1]) && !/clamp\(|\d\s*(?:rem|em)\b/i.test(m[1])) { add('Y13', i, 'font size in vw alone (use clamp() with a rem term)'); break; }
    }

    // justified text, px line height, spacing off the scale
    if (kind !== 'css' && region[i] !== 'style' && (/text-align['"]?\s*:\s*['"`]?justify|textAlign['"]?\s*:\s*['"`]justify/.test(cl) || /(?<![\w:-])(?:[a-z0-9-]+:)*text-justify(?![\w-])(?!\s*:)/.test(cl)) && !/hyphens['"]?\s*:\s*['"`]?auto|(?:^|[\s"'`:])hyphens-auto/.test(cl)) add('Y10', i, 'justified text without hyphens: auto');
    if (/(?<![\w-])line-height['"]?\s*:\s*['"`]?\d*\.?\d+px\b|(?<![\w-])lineHeight['"]?\s*:\s*['"`]\d*\.?\d+px\b|(?<![\w:-])(?:[a-z0-9-]+:)*leading-\[\d*\.?\d+px\]/.test(cl)) add('Y11', i, 'line height in px (use a unitless value)');
    for (const m of cl.matchAll(/(?<![\w-])((?:margin|padding|inset)(?:-[a-z-]+|[A-Z][A-Za-z]*)?|gap|(?:row|column)-?[Gg]ap|top|right|bottom|left)['"]?\s*:\s*(['"`]?)([^;}'"`]*)/g)) {
      const v = m[3].replace(/(?:calc|clamp|min|max|var)\((?:[^()]|\([^()]*\))*\)/g, ' ');
      const pxs = [...v.matchAll(/(?<![\w.#-])(-?\d*\.?\d+)px\b/g)].map((x) => Number(x[1]));
      if (!pxs.length && m[2] === '' && kind !== 'markup') { const b = v.match(/^\s*(-?\d*\.?\d+)\s*(?:,|$)/); if (b) pxs.push(Number(b[1])); }
      for (const n of pxs) noteSpacing(rel, i, n, lines[i]);
    }
    for (const m of cl.matchAll(/(?<![\w:-])(?:[a-z0-9-]+:)*-?(?:[mp][trblxyse]?|gap(?:-[xy])?|space-[xy]|inset(?:-[xy])?|top|right|bottom|left)-\[(-?\d*\.?\d+)px\]/g)) noteSpacing(rel, i, Number(m[1]), lines[i]);

    // ---- colour and surface
    if (!isTwConfig || true) {
      const bgm = cl.match(/(?<![\w-])background(?:-?color)?['"]?\s*:\s*['"`]?([^;}]*)|--(?:bg|background|surface|page|paper)[\w-]*\s*:\s*([^;}]*)|(?<![\w-])(?:bg|surface|paper|page|canvas|cream)['"]?\s*:\s*['"`]([^'"`]*)/i);
      let bgv = bgm && (bgm[1] ?? bgm[2] ?? bgm[3]);
      const tb = cl.match(/(?<![\w-])bg-\[((?:#|rgb|hsl)[^\]]*)\]/i);
      if (tb) bgv = tb[1].replace(/_/g, ' ');
      if (bgv && !/gradient\(/.test(bgv)) {
        const cm = bgv.match(new RegExp(COLOR_RE.source, 'i'));
        if (cm && isCream(parseColor(cm[0]))) add('K1', i, 'cream or beige background');
      }
      for (const m of cl.matchAll(COLOR_RE)) {
        if (isTerracotta(parseColor(m[0]))) { add('K1', i, 'terracotta accent colour'); break; }
      }
    }
    if (opt.tokens && !isTokens && !isTwConfig && kind !== 'script') {
      for (const m of cl.matchAll(COLOR_RE)) {
        const before = cl.slice(Math.max(0, m.index - 8), m.index);
        if (/(?:href|src|to|xlink:href|url\()\s*=?\s*["']?$/i.test(before) || /(?:href|to)=["']$/.test(before)) continue;
        if (m[0][0] === '#' && !/[\s:(,'"`=]$/.test(before || ' ')) continue;
        add('K10', i, 'raw colour value (tokens file exists)', cl);
        break;
      }
    }
    if (/backdrop-filter|backdrop-blur|backdropFilter/i.test(cl)) add('K4', i, 'glass: backdrop blur');
    if (/(?:filter|blur)\s*[:(-]?\s*blur\(\s*(\d+)px/i.test(cl) && Number(cl.match(/blur\(\s*(\d+)px/i)[1]) >= 40) add('K3', i, 'large blur (glow blob?)');
    else if (/(?<![\w-])blur-(?:2xl|3xl)\b|(?<![\w-])blur-\[(?:[4-9]\d|\d{3,})px\]/.test(cl)) add('K3', i, 'large blur (glow blob?)');
    else if (/(?<![\w-])(?:aurora|iridescent|dither(?:ing)?|glow-blob|gradient-blob)(?![\w])|feTurbulence/i.test(cl) && /class|\.|<|url\(/.test(cl)) add('K3', i, 'aurora, grain or glow background');
    else if (/(?:class(?:Name)?=["'`{][^"'`]*|^\s*\.)(?:grain|noise)(?![\w-])/.test(cl)) add('K3', i, 'aurora, grain or glow background');
    {
      const bs = cl.match(/box-?shadow['"]?\s*:\s*['"`]?([^;'"`}]+)/i);
      if (bs) {
        const v = bs[1].trim().toLowerCase().replace(/\s+/g, ' ');
        if (!/^(none|inherit|initial|unset)|var\(|inset/.test(v)) {
          const nums = (v.match(/-?\d*\.?\d+(?=px|\s|$)/g) || []);
          const blur = parseFloat(nums[2] ?? '0');
          if (blur > 0) { if (!P.shadows.has(v)) P.shadows.set(v, []); P.shadows.get(v).push({ rel, i, line: lines[i] }); }
        }
      }
      if (/class|cn\(|clsx|cva|tw`/.test(cl)) for (const m of cl.matchAll(/(?<![\w:-])(?:[a-z0-9-]+:)*shadow(?:-(?:xs|sm|md|lg|xl|2xl))?(?![\w-])/g)) P.twShadow.push({ rel, i, line: lines[i] });
    }
    if (/border-(?:left|inline-start)\s*:\s*(\d+(?:\.\d+)?)px\s+solid\s+(?!transparent|currentcolor|color-mix|[^;]*(?:line|ink|border|muted|neutral|gr[ae]y|divider|rule))/i.test(cl) && Number(cl.match(/border-(?:left|inline-start)\s*:\s*(\d+(?:\.\d+)?)px/i)[1]) >= 2) add('K7', i, 'coloured left border');
    else if (/(?<![\w-])border-l-(?:2|4|8|\[\d+px\])(?![\w-])/.test(cl) && /border-(?:[a-z]+-\d{2,3}|\[#|primary|accent|brand)/.test(cl)) add('K7', i, 'coloured left border');
    if (/(?:linear|radial|conic)-gradient\(/.test(cl) === false && /bg-(?:gradient-to-|linear-)|(?<![\w-])(?:from|via|to)-(?:purple|violet|indigo|fuchsia|blue|sky|cyan|pink|rose)-/.test(cl)) {
      const fam = new Set([...cl.matchAll(/(?<![\w-])(?:from|via|to)-(purple|violet|indigo|fuchsia|blue|sky|cyan|pink|rose)-/g)].map((m) => m[1]));
      const grp = (f) => ({ purple: 'P', violet: 'P', indigo: 'P', fuchsia: 'P', blue: 'B', sky: 'B', cyan: 'B', pink: 'K', rose: 'K' }[f]);
      const g = new Set([...fam].map(grp));
      if (g.has('P') && (g.has('B') || g.has('K') || fam.size > 1)) add('K2', i, 'purple gradient');
    }

    // ---- icons
    if (/\b(?:Sparkles?|SparklesIcon|WandSparkles|Wand2|MagicWand|BsStars|HiSparkles)\b|✨|🪄|(?:^|[\s"'.-])(?:icon|ph|lucide|fa|bi|i)[-_](?:sparkles?|magic-wand|wand-magic)\b/.test(cl)) add('I1', i, 'sparkle or magic-wand icon');
    if (/from\s+['"](?:lucide(?:-[\w]+)*|@lucide\/[\w-]+|react-icons\/lu)['"]|data-lucide|lucide\.createIcons|unpkg\.com\/lucide|require\(['"]lucide/.test(cl)) add('I2', i, 'Lucide icons', null, 'fix');
    else if (/from\s+['"](?:@heroicons\/[\w/-]+|@tabler\/icons[\w-]*|react-icons\/(?:hi|hi2|tb))['"]|tabler-icons/.test(cl)) add('I2', i, 'Heroicons or Tabler icons', null, 'check');
    if (/animation(?:-name)?\s*:[^;]*\b(?:pulse|ping)\b|animate-(?:pulse|ping)\b/i.test(cl)) P.pulses.push({ rel, i, line: lines[i] });
    if (/@keyframes\s+[\w-]*(?:pulse|ping)\b/i.test(cl)) P.keyframePulses.push({ rel, i, line: lines[i] });
    if (/setProperty\(\s*['"`]--(?:mouse|cursor|pointer|spot|mx|my|x\b|y\b)|--(?:mouse|cursor|pointer)-?[xy]\b|(?<![\w-])(?:cursor-glow|cursor-follow\w*|spotlight|custom-cursor)(?![\w])/.test(cl)) add('I4', i, 'light or shape that follows the cursor');

    // ---- motion
    if (/data-aos|AOS\.init|whileInView|scrollreveal|wow\.js|animate-on-scroll|reveal-on-scroll|from\s+['"]aos['"]|ScrollReveal\(|useInView\b/i.test(cl)) add('M1', i, 'fade in on scroll');
    if (/IntersectionObserver/.test(cl)) observer = observer ?? i;
    if (/classList\.(?:add|toggle)\(\s*['"](?:visible|in-view|inview|show|revealed?|is-visible|animate)['"]/.test(cl)) revealAdd = true;
    if (/(?<![\w-])transition(?:-property)?['"]?\s*:\s*['"`]?all\b|(?<![\w:-])(?:[a-z0-9-]+:)*transition-all(?![\w-])/.test(cl)) add('M2', i, 'transition: all');
    for (const m of cl.matchAll(/(?<![\w-])transition(?:-property)?['"]?\s*:\s*['"`]?([^;}'"`]+)/g)) {
      for (const part of splitTop(m[1])) {
        const prop = part.trim().split(/\s+/)[0];
        if (LAYOUT_PROPS.test(prop)) { add('M3', i, 'layout property animated', `[${prop}] ${lines[i]}`); break; }
      }
      for (const part of splitTop(m[1])) {
        const tm = part.match(/(?:^|\s)(\d*\.?\d+m?s)(?=\s|$)/);
        if (tm && timeMs(tm[1]) > 300) { add('M6', i, 'transition longer than 300 ms', `[${tm[1]}] ${lines[i]}`); break; }
      }
    }
    if (/(?<![\w:-])(?:[a-z0-9-]+:)*transition-\[(?:width|height|margin|top|left|right|bottom|inset)/.test(cl)) add('M3', i, 'layout property animated', `[tw] ${lines[i]}`);
    for (const m of cl.matchAll(/(?<![\w-])duration-(?:(\d+)|\[(\d+)ms\])(?![\w-])/g)) { if (Number(m[1] || m[2]) > 300) { add('M6', i, 'transition longer than 300 ms', `[${m[0]}] ${lines[i]}`); break; } }
    if (/@keyframes|(?<![\w-])animation(?:-name)?\s*:\s*(?!none)[\w-]|(?<![\w:-])(?:[a-z0-9-]+:)*animate-(?!none)[a-z]|(?<![\w-])transition[^;]*\b(?:transform|translate|scale)\b/.test(cl) || ANIM_IMPORT.test(cl)) { if (!P.animates) P.animates = { rel, i, line: lines[i] }; }
    if (REDUCED.test(cl)) P.reduced = true;
    if (/<button\b|<Button\b|role=["']button["']/.test(cl) && region[i] !== 'style' && !P.buttons) P.buttons = { rel, i, line: lines[i] };
    if (/:active\b|(?<![\w-])active:[\w\[!-]|whileTap/.test(cl)) P.active = true;
    if (/(?<![\w:-])(?:[a-z0-9-]+:)*hover:[\w\[!-]/.test(cl) && kind !== 'css' && !P.hoverTw) P.hoverTw = { rel, i, line: lines[i] };
    if (/@import\s+['"]tailwindcss/.test(cl)) P.tw.v4 = true;
    if (/(?<![\w:-])(?:[a-z0-9-]+:)*outline-none(?![\w-])|(?<![\w:-])outline-0(?![\w-])/.test(cl) && !/focus(?:-visible|-within)?:(?:ring|border|shadow|outline-(?:[1-9]|offset|\[)|underline|bg-|outline-(?:blue|red|primary|accent|[a-z]+-\d))|(?<![\w:-])ring-/.test(cl)) add('S6', i, 'outline removed, no focus style');
    if (/outline\s*:\s*(?:none|0)\b/.test(cl) && kind !== 'css' && region[i] !== 'style' && /style|css|`/.test(cl) && !/box-?shadow|border/.test(cl)) P.s6.push({ rel, i, line: lines[i], file: cur });
  }

  // ---- accessibility (A): whole-file pass so tags can span lines
  if (kind === 'markup' || kind === 'jsx') {
    const lineAt = (idx) => t.slice(0, idx).split('\n').length - 1;
    const tagRe = (name) => new RegExp(`<${name}(?![\\w-])(?:[^>"'{]|"[^"]*"|'[^']*'|\\{(?:[^{}]|\\{(?:[^{}]|\\{[^{}]*\\})*\\})*\\})*>`, 'gi');
    const spread = (tag) => /\{\s*\.\.\./.test(tag);
    for (const m of t.matchAll(tagRe('img'))) {
      if (!/\salt(?=[\s=\/>])/i.test(m[0]) && !spread(m[0])) add('A1', lineAt(m.index), 'image with no alt attribute');
    }
    if (ext === 'html' || ext === 'htm') {
      for (const m of t.matchAll(tagRe('html'))) {
        if (!/\slang\s*=/i.test(m[0])) add('A2', lineAt(m.index), 'html tag with no lang attribute');
      }
    }
    for (const m of t.matchAll(tagRe('meta'))) {
      if (!/name\s*=\s*["']?viewport/i.test(m[0])) continue;
      const mx = m[0].match(/maximum-scale\s*=\s*([\d.]+)/i);
      if (/user-scalable\s*=\s*(?:no|0)\b/i.test(m[0]) || (mx && parseFloat(mx[1]) < 2)) add('A3', lineAt(m.index), 'viewport meta blocks zoom');
    }
    for (const m of t.matchAll(/(?<![\w-])tabindex\s*=\s*(?:["']\s*|\{\s*["']?)(\d+)/gi)) {
      if (Number(m[1]) >= 1) add('A4', lineAt(m.index), 'positive tabindex (use 0 or -1)');
    }
    for (const m of t.matchAll(/<a(?![\w-])((?:[^>"'{]|"[^"]*"|'[^']*'|\{(?:[^{}]|\{[^{}]*\})*\})*)>([\s\S]*?)<\/a\s*>/gi)) {
      if (/aria-label\s*=/i.test(m[1]) || m[2].includes('{')) continue;
      const txt = m[2].replace(/<[^>]*>/g, ' ').replace(/&#?\w+;/g, ' ').replace(/[^\p{L}\p{N}\s]/gu, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
      if (/^(?:click here|here|read more|learn more|more|link|this|details)$/.test(txt)) add('A5', lineAt(m.index), `vague link text "${txt}"`);
    }
    for (const m of t.matchAll(tagRe('(?:div|span)'))) {
      if (/(?:^|\s)(?:onclick|@click(?:\.[\w-]+)*|on:click(?:\|[\w|]+)?)\s*=/i.test(m[0]) && !/\srole\s*=/i.test(m[0])) add('A7', lineAt(m.index), 'click handler on a div or span (use a button or a link)');
    }
    for (const m of t.matchAll(tagRe('input'))) {
      if (/\sautocomplete\s*(?:=|[\s\/>])/i.test(m[0]) || spread(m[0])) continue;
      const attr = (n) => { const a = m[0].match(new RegExp(`\\s${n}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|\\{\\s*["']([^"']*)["']\\s*\\}|([^\\s>"'{}]+))`, 'i')); return a ? (a[1] ?? a[2] ?? a[3] ?? a[4] ?? '') : ''; };
      const type = attr('type').toLowerCase();
      if (/^(?:hidden|submit|button|reset|image|checkbox|radio|file|range|color)$/.test(type)) continue;
      if (/^(?:email|tel|password)$/.test(type) || /email|phone|tel|name|address|postal|zip|city|country/i.test(attr('name') + ' ' + attr('id'))) add('A8', lineAt(m.index), 'field with no autocomplete attribute');
    }
    // E1 pre-ticked consent box, A9 password field with autocomplete off
    for (const m of t.matchAll(tagRe('input'))) {
      if (/\stype\s*=\s*(?:"checkbox"|'checkbox'|\{\s*["']checkbox["']\s*\}|checkbox(?=[\s\/>]))/i.test(m[0]) && /\s(?:default[Cc]hecked|checked)(?:\s*=\s*(?:\{\s*true\s*\}|"(?:checked|true)?"|'(?:checked|true)?'))?(?=[\s\/>])/i.test(m[0])
        && /newsletter|marketing|offers?\b|promotion|partners?\b|third.part|updates|subscribe|share my|emails? from/i.test(t.slice(m.index, m.index + m[0].length + 200))) add('E1', lineAt(m.index), 'consent box is ticked at the start');
      if (/\stype\s*=\s*(?:"password"|'password'|\{\s*["']password["']\s*\}|password(?=[\s\/>]))/i.test(m[0]) && /\sautocomplete\s*=\s*(?:"off"|'off'|\{\s*["']off["']\s*\}|off(?=[\s\/>]))/i.test(m[0])) add('A9', lineAt(m.index), 'password field with autocomplete off (let password managers fill)');
    }
    // A9 blocked paste: an onpaste handler that calls preventDefault
    for (const m of t.matchAll(/(?<![\w-])onpaste\s*=\s*/gi)) {
      const at = m.index + m[0].length;
      let end = at;
      if (t[at] === '{') { let d = 0; for (end = at; end < t.length; end++) { if (t[end] === '{') d++; else if (t[end] === '}' && --d === 0) { end++; break; } } }
      else if (t[at] === '"' || t[at] === "'") end = t.indexOf(t[at], at + 1) + 1 || t.length;
      const expr = t.slice(at, end);
      const li = lineAt(m.index);
      if (/preventDefault/.test(expr) || /preventDefault/.test(code[li]) || (/^["']/.test(expr) && /return\s+false/.test(expr))) add('A9', li, 'paste is blocked (let people paste)');
    }
    // E3 sound that plays by itself
    for (const m of t.matchAll(tagRe('(?:video|audio)'))) {
      if (/^<[A-Z]/.test(m[0]) && ext !== 'html' && ext !== 'htm') continue;
      if (spread(m[0])) continue;
      if (/\sautoplay(?![\w-])(?!\s*=\s*\{\s*false\s*\})/i.test(m[0]) && !/\smuted(?![\w-])(?!\s*=\s*\{\s*false\s*\})/i.test(m[0])) add('E3', lineAt(m.index), 'media plays sound by itself (autoplay without muted)');
    }
    // A10 aria-hidden on a focusable element
    for (const m of t.matchAll(tagRe('[A-Za-z][\\w.:]*'))) {
      const tag = m[0], nm = tag.match(/^<([A-Za-z][\w.:]*)/)[1].toLowerCase();
      if (!/\saria-hidden\s*=\s*(?:"true"|'true'|\{\s*true\s*\}|\{\s*["']true["']\s*\})/i.test(tag)) continue;
      const ti = tag.match(/\stabindex\s*=\s*(?:["']\s*|\{\s*["']?)(-?\d+)/i);
      if (ti && Number(ti[1]) < 0) continue;
      const off = /\sdisabled(?![\w-])(?!\s*=\s*\{\s*false\s*\})/i.test(tag);
      const focusable = (nm === 'button' && !off)
        || (nm === 'a' && /\shref(?=[\s=\/>])/i.test(tag))
        || (nm === 'input' && !off && !/\stype\s*=\s*(?:"hidden"|'hidden'|hidden(?=[\s\/>]))/i.test(tag))
        || ((nm === 'select' || nm === 'textarea') && !off)
        || (ti && Number(ti[1]) >= 0);
      if (focusable) add('A10', lineAt(m.index), 'aria-hidden on a focusable element');
    }
  }

  // CSS blocks
  let cssSrc = null;
  if (kind === 'css' && ext !== 'sass') cssSrc = code.join('\n');
  else if (kind === 'markup') cssSrc = code.map((l, i) => (region[i] === 'style' ? l : '')).join('\n');
  if (cssSrc) {
    const rules = parseCss(cssSrc);
    const seenKf = new Set();
    for (const r of rules) {
      const li = Math.max(0, r.line - 1);
      if (r.head.startsWith('@keyframes') || r.head.startsWith('@-webkit-keyframes')) continue;
      if (/@(?:-webkit-)?keyframes/.test(r.at.join(' '))) {
        const kf = r.at.find((a) => /keyframes/.test(a));
        const d = r.decls.find((x) => LAYOUT_PROPS.test(x.prop));
        if (d && !seenKf.has(kf)) { seenKf.add(kf); add('M3', d.line - 1, 'layout property animated', `[${d.prop} in ${kf.replace(/\s+/g, ' ')}] ${lines[d.line - 1]}`); }
        continue;
      }
      if (r.head.startsWith('@')) continue;
      if (/(^|[\s,>+~])(?:button|\.btn[\w-]*|\.button[\w-]*|input\[type=["']?(?:submit|button))/.test(r.head) && !P.buttons) P.buttons = { rel, i: li, line: lines[li] };
      if (/:hover/.test(r.head) && !r.at.some((a) => /^@media/.test(a) && /hover\s*:\s*hover/.test(a))) P.hoverCss.push({ rel, i: li, line: lines[li] });
      if (/:focus-visible/.test(r.head) && r.decls.some((d) => /^(outline|outline-color|box-shadow|border(-color)?|background(-color)?)$/.test(d.prop) && !/^(none|0)$/.test(d.value))) P.focusVisible = true;
      const o = r.decls.find((d) => (d.prop === 'outline' && /^(none|0|0px)\b/.test(d.value)) || (d.prop === 'outline-style' && d.value === 'none'));
      if (o && !/:not\(:focus-visible\)/.test(r.head)) {
        const repl = r.decls.some((d) => /^(box-shadow|border(-[a-z]+)*|background(-color)?|text-decoration(-[a-z]+)?)$/.test(d.prop) && !/^(none|0|transparent)\b/.test(d.value));
        if (!repl) P.s6.push({ rel, i: o.line - 1, line: lines[o.line - 1], file: { rel, lines } });
      }
      const dm = Object.fromEntries(r.decls.map((d) => [d.prop, d.value]));
      if (/^justify\b/.test(dm['text-align'] || '') && !/^auto\b/.test(dm.hyphens || '')) add('Y10', r.decls.find((d) => d.prop === 'text-align').line - 1, 'justified text without hyphens: auto');
      {
        const weight = r.decls.find((d) => d.prop === 'font-weight');
        const state = /:hover|:focus|\[aria-(?:selected|current)(?![^\]]*false)|\.(?:active|selected|is-active)(?![\w-])/;
        const sels = splitTop(r.head.replace(/:(?:not|where)\((?:[^()]|\([^()]*\))*\)/g, ' ')).filter((x) => x.trim());
        if (weight && sels.length && sels.every((x) => state.test(x))) add('Y14', weight.line - 1, 'font weight changes in a hover, focus or selected state (layout shifts)');
        const fsz = r.decls.find((d) => d.prop === 'font-size');
        const px = fsz ? toPx(fsz.value) : null;
        if (px != null && px < 16 && splitTop(r.head).some((x) => /(?:^|[\s>+~(])(?:input|select|textarea)(?![\w-])/i.test(x.replace(/\[[^\]]*\]|:[\w-]+(?:\([^)]*\))?/g, ' ').replace(/\.[\w-]+|#[\w-]+/g, ' ')))) add('S11', fsz.line - 1, 'field text under 16px (iOS Safari zooms the page)');
      }
      if (dm['text-transform'] === 'uppercase' && dm['letter-spacing'] && !/button|btn|badge|tab|\bth\b|nav|kbd/i.test(r.head)) {
        const ls = dm['letter-spacing'].match(/^(\d*\.?\d+)(em|px|rem)/);
        const fs2 = dm['font-size'] ? toPx(dm['font-size']) : null;
        if (ls && fs2 && fs2 <= 13.5 && ((ls[2] === 'px' ? Number(ls[1]) >= 1 : Number(ls[1]) >= 0.06))) add('Y3', (r.decls.find((d) => d.prop === 'text-transform') || r.decls[0]).line - 1, 'small tracked-out capitals (eyebrow?)');
      }
      // purple gradients in blocks (multi-line safe)
    }
  }

  // gradients over the whole file text (handles multi-line values)
  if (kind !== 'md') {
    const re = /(?:linear|radial|conic)-gradient\(/g;
    let m;
    while ((m = re.exec(t))) {
      let d = 1, j = re.lastIndex;
      while (d && j < t.length) { if (t[j] === '(') d++; else if (t[j] === ')') d--; j++; }
      const body = t.slice(re.lastIndex, j - 1);
      const hues = [];
      for (const c of body.matchAll(COLOR_RE)) { const pc = parseColor(c[0]); if (pc && pc.s >= 30 && pc.l > 12 && pc.l < 90) hues.push(pc.h); }
      for (const n of body.matchAll(/\b(purple|violet|indigo|fuchsia|magenta|pink|blue|cyan)\b/gi)) hues.push(NAMED_HUE[n[1].toLowerCase()]);
      const purple = hues.some((h) => h >= 255 && h <= 300);
      const other = hues.some((h) => (h >= 195 && h < 255) || (h > 300 && h <= 345));
      if (purple && other) { const li = t.slice(0, m.index).split('\n').length - 1; add('K2', li, 'purple gradient'); }
      else if (purple && hues.filter((h) => h >= 255 && h <= 300).length >= 2 && new Set(hues.map((h) => Math.round(h / 8))).size > 1) { const li = t.slice(0, m.index).split('\n').length - 1; add('K2', li, 'purple gradient'); }
    }
  }

  if (numbered != null && seenNums.size >= 2) add('L3', numbered, 'numbered sections (01, 02, 03)');
  if (observer != null && revealAdd) add('M1', observer, 'fade in on scroll (IntersectionObserver reveal)', null, 'check');
  return true;
}

function scanPackage(text, lines) {
  let j;
  try { j = JSON.parse(text); } catch { return; }
  const deps = { ...j.dependencies, ...j.devDependencies };
  const at = (n) => Math.max(0, lines.findIndex((l) => l.includes(`"${n}"`)));
  for (const n of Object.keys(deps)) {
    if (/^(lucide(-[\w]+)*|@lucide\/.+)$/.test(n)) add('I2', at(n), 'Lucide icons', lines[at(n)], 'fix');
    else if (/heroicons|^@tabler\/icons|tabler-icons/.test(n)) add('I2', at(n), 'Heroicons or Tabler icons', lines[at(n)], 'check');
    if (/^(aos|scrollreveal|wowjs|wow\.js|react-awesome-reveal|react-scroll-reveal)$/.test(n)) add('M1', at(n), 'fade in on scroll', lines[at(n)]);
    if (/^(framer-motion|motion|gsap|animejs|aos|lottie-web|react-spring|@react-spring\/web)$/.test(n) && !P.animates) P.animates = { rel: cur.rel, i: at(n), line: lines[at(n)] };
  }
}

let scanned = 0;
const tokensRel = opt.tokens;
for (const f of files) { if (scanFile(f)) scanned++; }
cur = null;

// ---- project-level findings
const loc = (o) => ({ rel: o.rel, i: o.i, line: o.line });
function addProj(id, title, o, sev) {
  if (!ruleOn(id)) return;
  cur = { rel: o.rel, lines: [o.line] }; // suppression reads the real file lines below
  try { cur.lines = fs.readFileSync(path.join(base, o.rel), 'utf8').split('\n'); } catch {}
  if (allowed(id, o.i)) { cur = null; return; }
  findings.push({ id, severity: sev || (FIX.has(id) ? 'fix' : 'check'), title, file: o.rel, line: o.i + 1, snippet: clip(o.line), proj: true });
  cur = null;
}
{
  const n = P.sizes.size;
  if (n > 8) addProj('Y4', `${n} distinct font sizes (3 or 4 is enough)`, [...P.sizes.values()][0]);
  if (P.bigFont) addProj('Y4', `giant font size (${P.bigFont.v}, 96px or more)`, P.bigFont);
  for (const [v, arr] of P.shadows) if (arr.length >= 4) addProj('K6', `same box-shadow used ${arr.length} times`, arr[0]);
  if (P.twShadow.length >= 6) addProj('K6', `Tailwind shadow classes used ${P.twShadow.length} times`, P.twShadow[0]);
  const pulses = P.pulses.length ? P.pulses : P.keyframePulses;
  if (P.pulses.length > 1 || (!P.pulses.length && P.keyframePulses.length > 1)) addProj('I3', `${pulses.length} pulsing or pinging animations (one at most)`, pulses[0]);
  if (P.arrows.length >= 3) addProj('C7', `text arrows on ${P.arrows.length} buttons or links`, P.arrows[0]);
  if (P.animates && !P.reduced) addProj('M5', 'things animate and no reduced-motion rule exists', P.animates);
  if (P.buttons && !P.active) addProj('M7', 'buttons have no :active or active: press style', P.buttons);
  if (P.hoverCss.length) addProj('M4', `${P.hoverCss.length} :hover rules outside @media (hover: hover)`, P.hoverCss[0]);
  if (P.hoverTw && !P.tw.v4 && !P.tw.hoverOnly) addProj('M4', 'Tailwind hover: classes without hoverOnlyWhenSupported (v3)', P.hoverTw);
  if (!P.fontVar && P.families.length && P.families.every((f) => /^(system-ui|-apple-system|blinkmacsystemfont|segoe ui|ui-sans-serif|sans-serif|arial|helvetica|helvetica neue)$/.test(f.first))) addProj('Y1', 'only the system default typeface (fine for app UI with a designed type system)', P.families[0], 'check');
  {
    const seen = new Map();
    for (const f of P.families) {
      const name = f.list.find((x) => !GENERIC_FAMILY.test(x));
      if (!name || f.list.includes('monospace') || MONO_FAMILY.test(name)) continue;
      if (!seen.has(name)) seen.set(name, f);
    }
    if (seen.size > 2) addProj('Y9', `${seen.size} type families: ${[...seen.keys()].join(', ')} (two at most, each with a role)`, [...seen.values()][0]);
  }
  if (P.offCount) {
    const top = [...P.offScale.entries()].sort((a, b) => b[1].length - a[1].length || (a[0] < b[0] ? -1 : 1)).slice(0, 5);
    addProj('L9', `${P.offCount} spacing values off the 4 px scale; most used: ${top.map(([k, v]) => `${k} x${v.length} (${v[0].rel}:${v[0].i + 1})`).join(', ')}`, top[0][1][0]);
  }
  for (const s of P.s6) {
    if (P.focusVisible) continue;
    cur = s.file;
    add('S6', s.i, 'outline removed, no focus style');
    cur = null;
  }
}

// ---- report
const order = (f) => (f.severity === 'fix' ? 0 : 1);
const cmp = (x, y) => (x < y ? -1 : x > y ? 1 : 0); // code-point order: the same on every machine and locale
findings.sort((a, b) => order(a) - order(b) || cmp(a.id, b.id) || cmp(a.file || '', b.file || '') || (a.line || 0) - (b.line || 0));
const nFix = findings.filter((f) => f.severity === 'fix').length;
const nCheck = findings.length - nFix;
if (opt.json) {
  console.log(JSON.stringify({ files: scanned, fix: nFix, check: nCheck, findings: findings.map(({ proj, ...r }) => r) }, null, 2));
} else {
  const groups = new Map();
  for (const f of findings) {
    const k = `${f.severity}|${f.id}|${f.title}`;
    if (!groups.has(k)) groups.set(k, []);
    groups.get(k).push(f);
  }
  for (const arr of groups.values()) {
    const f0 = arr[0];
    console.log(`[${f0.severity}] ${f0.id} ${f0.title}${f0.proj ? '' : ` (${arr.length})`}`);
    for (const f of arr.slice(0, opt.max)) console.log(`  ${f.file}:${f.line}  ${f.snippet}`);
    if (arr.length > opt.max) console.log(`  (+${arr.length - opt.max} more)`);
  }
  console.log(`scan: ${nFix} fix, ${nCheck} check in ${scanned} files`);
}
process.exit(nFix ? 1 : 0);
