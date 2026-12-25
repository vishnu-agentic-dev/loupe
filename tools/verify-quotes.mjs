#!/usr/bin/env node
// Checks that each quote in a library file appears word for word in the source it cites.
//
// Usage: node tools/verify-quotes.mjs [--cache <dir>] [--offline] [--verbose] <file.md>...
//
// A quote is text in double quotation marks, followed by a source marker such as [3] or [3][5].
// The marker points to the numbered list under "## Sources", and each item there starts with a URL.
// The script fetches each cited URL once (or reads it from the cache), turns HTML into text and
// looks for the words of the quote, in order. Case, punctuation, dashes and accents do not count.
// Words do. "..." inside a quote marks a cut: each part must appear, in order. Text in [square
// brackets] inside a quote is an editor's insertion and is skipped.
//
// Exit 0: every quote was found. Exit 1: a quote was not found, has no marker, cites a source that
// is not in the list or has no URL, or its source could not be read (blocked, offline, or a PDF
// whose fonts give no text).
// The script uses only Node.js built-ins. Fetching the cited pages is its job, so it uses the network
// unless you pass --offline.

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import zlib from 'node:zlib';
import { pathToFileURL } from 'node:url';
import net from 'node:net';
import dns from 'node:dns';

// Node tries a host's addresses in turn and gives each try 250 ms by default. Where IPv6 has no route, its try hangs and a slow
// server misses the window, so the check tries IPv4 first and waits longer for each try.
dns.setDefaultResultOrder('ipv4first');
net.setDefaultAutoSelectFamilyAttemptTimeout?.(3000);

// One honest user agent. If a site refuses it, the script does not try to get around the refusal: that source counts as unreadable.
const UA = 'Mozilla/5.0 (compatible; verify-quotes/1.0)';

/** Lower case, no accents, no punctuation: only words and digits, one space apart. */
export function norm(s) {
  return String(s)
    .normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/['\u2018\u2019\u201a\u201b\u2032`\u00b4\u0091\u0092]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

/** The parts of a quote that must appear in order: "..." and [editor's words] split it. */
export function quoteParts(q) {
  return q.split(/\.\.\.|\u2026|\[[^\]]*\]/).map(norm).filter(Boolean);
}

/** True if every part of the quote appears in the normalized text, in order, on word edges. */
export function findQuote(q, normText) {
  const hay = ` ${normText} `;
  let pos = 0;
  const parts = quoteParts(q);
  if (!parts.length) return false;
  for (const p of parts) {
    const at = hay.indexOf(` ${p} `, pos);
    if (at < 0) return false;
    pos = at + p.length + 1;
  }
  return true;
}

/** Like findQuote, but ignores spaces, for text from PDFs and pages with broken spacing. Only parts of 12 or more letters count. */
export function findQuoteLoose(q, normText) {
  const hay = normText.replace(/ /g, '');
  const parts = quoteParts(q).map((p) => p.replace(/ /g, ''));
  if (!parts.length || parts.some((p) => p.length < 12)) return false;
  let pos = 0;
  for (const p of parts) {
    const at = hay.indexOf(p, pos);
    if (at < 0) return false;
    pos = at + p.length;
  }
  return true;
}

function pdfString(v) {
  if (v[0] === '<') {
    const h = v.slice(1, -1).replace(/\s+/g, '');
    let s = '';
    for (let i = 0; i < h.length; i += 2) s += String.fromCharCode(parseInt(h.substr(i, 2).padEnd(2, '0'), 16));
    return s;
  }
  return v.slice(1, -1).replace(/\\([nrtbf()\\]|[0-7]{1,3}|\r?\n)/g, (a, e) => {
    if (/^[0-7]/.test(e)) return String.fromCharCode(parseInt(e, 8));
    if (e[0] === '\r' || e[0] === '\n') return '';
    return { n: '\n', r: '\n', t: ' ', b: '', f: '' }[e] ?? e;
  });
}

/** The dictionary right before the `stream` keyword at k, or null. Scans back from its `>>` to the matching `<<`, so any depth works. */
function streamDict(s, k) {
  let j = k - 1;
  while (j > 0 && ' \t\r\n'.includes(s[j])) j--;
  if (j < 1 || s[j] !== '>' || s[j - 1] !== '>') return null;
  const stop = Math.max(0, k - 65536);
  let depth = 0;
  for (let i = j; i > stop; i--) {
    if (s[i] === '>' && s[i - 1] === '>') { depth++; i--; }
    else if (s[i] === '<' && s[i - 1] === '<') { if (--depth === 0) return s.slice(i + 1, j - 1); i--; }
  }
  return null;
}

/** Text of a simple PDF: inflates its content streams and reads the Tj and TJ strings. Fonts with custom encodings give no text.
 *  Every pattern here matches in one way only (strings, numbers that end where their digits end), so no input makes it backtrack for long. */
export function pdfToText(buf) {
  const s = buf.toString('latin1');
  const STR = String.raw`\((?:\\[\s\S]|[^\\()]|\((?:\\[\s\S]|[^\\()])*\))*\)|<[0-9A-Fa-f\s]*>`;
  const NUM = String.raw`-?[\d.]+(?![\d.])`;
  const OPS = new RegExp(String.raw`\[((?:${STR}|${NUM}|\s)*)\]\s*TJ|(${STR})\s*(?:Tj|'|")|(?<![A-Za-z])(?:T[dDm]|T\*|BT|ET)(?![A-Za-z])`, 'g');
  const PIECE = new RegExp(String.raw`${STR}|${NUM}`, 'g');
  const out = [];
  let k = 0;
  while ((k = s.indexOf('stream', k)) >= 0) {
    const after = k + 6;
    let start = -1;
    if (s[after] === '\n') start = after + 1;
    else if (s[after] === '\r') start = s[after + 1] === '\n' ? after + 2 : after + 1;
    const dict = start < 0 || s.endsWith('end', k) ? null : streamDict(s, k);
    if (dict === null) { k = after; continue; }
    const end = s.indexOf('endstream', start);
    if (end < 0) break;
    k = end + 9;
    if (/\/Subtype\s*\/Image|\/Type\s*\/XRef/.test(dict)) continue;
    let data = buf.subarray(start, end);
    if (/\/FlateDecode/.test(dict)) {
      try { data = zlib.inflateSync(data); } catch { try { data = zlib.inflateSync(data, { finishFlush: zlib.constants.Z_SYNC_FLUSH }); } catch { continue; } }
    } else if (/\/Filter/.test(dict)) continue;
    const t = data.toString('latin1');
    if (!/T[Jj]/.test(t)) continue;
    let res = '';
    for (const o of t.matchAll(OPS)) {
      if (o[1] !== undefined) for (const p of o[1].matchAll(PIECE)) res += /^[(<]/.test(p[0]) ? pdfString(p[0]) : (parseFloat(p[0]) < -180 ? ' ' : '');
      else if (o[2] !== undefined) res += pdfString(o[2]);
      else res += ' ';
    }
    out.push(res);
  }
  return out.join('\n');
}

/** A source URL without the punctuation after it. A closing parenthesis stays when the URL opened one, as in Wikipedia titles. */
export function cleanUrl(u) {
  let url = u.replace(/[.,;:\]]+$/, '');
  const count = (c) => url.split(c).length - 1;
  while (url.endsWith(')') && count(')') > count('(')) url = url.slice(0, -1).replace(/[.,;:\]]+$/, '');
  return url;
}

/** Sources (number to URL) and quotes (with line and markers) of a library file. */
export function parseFile(text) {
  const lines = text.split('\n');
  let si = lines.findIndex((l) => /^##\s+Sources\b/.test(l));
  if (si < 0) si = lines.length;
  const sources = new Map();
  for (const l of lines.slice(si + 1)) {
    const m = /^\s*(\d+)\.\s+(\S+)/.exec(l);
    if (!m) continue;
    const url = /^https?:\/\//.test(m[2]) ? cleanUrl(m[2]) : null;
    sources.set(Number(m[1]), url);
  }
  const quotes = [];
  const re = /"([^"\n]+)"([*_.,;:!?)\s]*)((?:\[\d+(?:\s*,\s*\d+)*\]\s*)+)?/g;
  lines.slice(0, si).forEach((l, i) => {
    if (/^\s*(```|    )/.test(l)) return;
    for (const m of l.matchAll(re)) {
      const marks = m[3] ? [...m[3].matchAll(/\d+/g)].map((x) => Number(x[0])) : [];
      quotes.push({ line: i + 1, text: m[1], marks });
    }
  });
  return { sources, quotes };
}

const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', rsquo: '\u2019', lsquo: '\u2018', rdquo: '\u201d', ldquo: '\u201c', mdash: ' ', ndash: ' ', hellip: '...', shy: '', eacute: '\u00e9', egrave: '\u00e8', uuml: '\u00fc', ouml: '\u00f6', auml: '\u00e4', szlig: 'ss', ccedil: '\u00e7', aacute: '\u00e1', iacute: '\u00ed', oacute: '\u00f3', uacute: '\u00fa', ntilde: '\u00f1', copy: ' ', reg: ' ', trade: ' ', middot: ' ', bull: ' ' };
function decodeEntities(s) {
  return s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (all, e) => {
    if (e[0] === '#') {
      const n = e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
      try { return String.fromCodePoint(n); } catch { return ' '; }
    }
    return Object.prototype.hasOwnProperty.call(ENT, e.toLowerCase()) ? ENT[e.toLowerCase()] : all;
  });
}

/** Visible text of an HTML page, and a wider text that keeps script data (for pages that render text from JSON). */
export function htmlToText(html) {
  const noComments = html.replace(/<!--[\s\S]*?-->/g, ' ');
  const visible = decodeEntities(noComments
    .replace(/<(script|style|noscript|svg|template)\b[\s\S]*?<\/\1\s*>/gi, ' ')
    .replace(/<(br|\/p|\/div|\/li|\/h\d|\/tr|\/blockquote)\b[^>]*>/gi, '\n')
    .replace(/<[^>]+>/g, ' '));
  const wide = decodeEntities(noComments.replace(/<[^>]+>/g, ' '))
    .replace(/\\u([0-9a-fA-F]{4})/g, (a, h) => String.fromCharCode(parseInt(h, 16)))
    .replace(/\\[nrt]/g, ' ').replace(/\\"/g, '"').replace(/\\\//g, '/');
  return { visible, wide };
}

function decode(buf, type) {
  const head = buf.subarray(0, 2048).toString('latin1');
  const cs = (/charset=([\w-]+)/i.exec(type || '') || /<meta[^>]+charset=["']?([\w-]+)/i.exec(head) || [])[1];
  const label = cs && !/utf-?8/i.test(cs) ? cs.toLowerCase() : 'utf-8';
  try { return new TextDecoder(label).decode(buf); } catch { return buf.toString('utf8'); }
}

export function cacheKey(url) { return crypto.createHash('sha1').update(url).digest('hex').slice(0, 24); }

/** Reads one source from the cache, or fetches and caches it. Returns { ok, kind, visible, wide, why }. */
export async function loadSource(url, { cache, offline }) {
  const base = path.join(cache, cacheKey(url));
  let buf, type = '', status = 0;
  if (fs.existsSync(`${base}.bin`)) {
    buf = fs.readFileSync(`${base}.bin`);
    try { ({ type = '', status = 200 } = JSON.parse(fs.readFileSync(`${base}.json`, 'utf8'))); } catch { status = 200; }
  } else if (offline) {
    return { ok: false, kind: 'offline', why: 'not in the cache (offline)' };
  } else {
    try {
      const res = await fetch(url, { headers: { 'user-agent': UA, accept: 'text/html,application/xhtml+xml,text/plain;q=0.9,*/*;q=0.5', 'accept-language': 'en' }, redirect: 'follow', signal: AbortSignal.timeout(30000) });
      status = res.status; type = res.headers.get('content-type') || '';
      buf = Buffer.from(await res.arrayBuffer());
    } catch (e) {
      return { ok: false, kind: 'fetch', why: String(e && e.message || e).slice(0, 120) };
    }
    if (status >= 200 && status < 300) {
      fs.mkdirSync(cache, { recursive: true });
      const tmp = `${base}.${process.pid}.tmp`;
      fs.writeFileSync(tmp, buf); fs.renameSync(tmp, `${base}.bin`);
      fs.writeFileSync(`${base}.json`, JSON.stringify({ url, status, type, fetched: new Date().toISOString() }));
    }
  }
  if (status < 200 || status >= 300) return { ok: false, kind: 'fetch', why: `HTTP ${status}` };
  if (/pdf/i.test(type) || buf.subarray(0, 5).toString('latin1') === '%PDF-') {
    const text = norm(pdfToText(buf));
    if (text.length < 200) return { ok: false, kind: 'pdf', why: 'PDF with no readable text' };
    return { ok: true, kind: 'pdf', visible: text, wide: text };
  }
  const text = decode(buf, type);
  if (/html|xml/i.test(type) || /<html|<body|<p[\s>]/i.test(text.slice(0, 5000))) {
    const { visible, wide } = htmlToText(text);
    return { ok: true, kind: 'html', visible: norm(visible), wide: norm(wide) };
  }
  return { ok: true, kind: 'text', visible: norm(text), wide: norm(text) };
}

/** Checks one file. Returns { file, quotes: [{ line, text, marks, status, why }], sources: Map }. */
export async function verifyFile(file, opts) {
  const { sources, quotes } = parseFile(fs.readFileSync(file, 'utf8'));
  const loaded = new Map();
  const get = async (n) => {
    if (!loaded.has(n)) loaded.set(n, sources.get(n) ? await loadSource(sources.get(n), opts) : null);
    return loaded.get(n);
  };
  const out = [];
  for (const q of quotes) {
    const r = { ...q, status: 'missing', why: '' };
    if (!q.marks.length) { r.status = 'unmarked'; r.why = 'no source marker after the quote'; out.push(r); continue; }
    const whys = [];
    const readable = [];
    for (const n of q.marks) {
      if (!sources.has(n)) { whys.push(`[${n}] is not in Sources`); r.status = r.status === 'missing' ? 'no-source' : r.status; continue; }
      if (!sources.get(n)) { whys.push(`[${n}] has no URL`); r.status = 'no-source'; continue; }
      const s = await get(n);
      if (!s.ok) { whys.push(`[${n}] ${s.why}`); if (r.status === 'missing') r.status = 'unreadable'; continue; }
      readable.push([n, s]);
    }
    // The visible text of every cited page first, then the page data, so a quote counts as visible when any cited page shows it.
    const tries = [
      [(s) => findQuote(q.text, s.visible), () => ''],
      [(s) => findQuoteLoose(q.text, s.visible), (n) => `found in [${n}] with different spacing`],
      [(s) => findQuote(q.text, s.wide), (n) => `found in page data of [${n}]`],
      [(s) => findQuoteLoose(q.text, s.wide), (n) => `found in page data of [${n}] with different spacing`],
    ];
    found: for (const [match, why] of tries) for (const [n, s] of readable) if (match(s)) { r.status = 'ok'; r.why = why(n); break found; }
    if (r.status !== 'ok') {
      for (const [n] of readable) whys.push(`not found in [${n}]`);
      if (readable.length) r.status = 'missing';
      r.why = whys.join('; ');
    }
    out.push(r);
  }
  return { file, quotes: out, sources, loaded };
}

async function main(argv) {
  const args = argv.slice(2);
  const opts = { cache: path.join(os.tmpdir(), 'loupe-quote-cache'), offline: false };
  let verbose = false;
  const files = [];
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--cache') opts.cache = args[++i];
    else if (args[i] === '--offline') opts.offline = true;
    else if (args[i] === '--verbose') verbose = true;
    else if (args[i] === '-h' || args[i] === '--help') { console.log('Usage: node tools/verify-quotes.mjs [--cache <dir>] [--offline] [--verbose] <file.md>...'); return 0; }
    else files.push(args[i]);
  }
  if (!files.length) { console.error('Give one or more library files.'); return 1; }
  let bad = 0, total = 0;
  for (const f of files) {
    const r = await verifyFile(f, opts);
    const ok = r.quotes.filter((q) => q.status === 'ok').length;
    const unread = [...r.loaded.entries()].filter(([, s]) => s && !s.ok).map(([n, s]) => `[${n}] ${s.why}`);
    total += r.quotes.length; bad += r.quotes.length - ok;
    console.log(`${path.basename(f)}: ${ok} of ${r.quotes.length} quotes found; ${r.loaded.size} sources read${unread.length ? `, ${unread.length} unreadable` : ''}`);
    // Page data can hold more than the page shows (summaries, related items), so a person confirms these few by eye.
    const dataOnly = r.quotes.filter((q) => q.status === 'ok' && /page data/.test(q.why || ''));
    if (dataOnly.length && !verbose) console.log(`  ${dataOnly.length} found only in page data, not in the visible text. Check that each is in the transcript or article, not in a summary: line ${dataOnly.map((q) => q.line).join(', ')}`);
    for (const q of r.quotes) if (verbose || q.status !== 'ok') {
      console.log(`  ${q.status.toUpperCase().padEnd(10)} line ${String(q.line).padEnd(4)} "${q.text.length > 70 ? `${q.text.slice(0, 67)}...` : q.text}"${q.why ? `  (${q.why})` : ''}`);
    }
  }
  console.log(`${files.length} files, ${total} quotes, ${total - bad} found, ${bad} with problems.`);
  return bad ? 1 : 0;
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  main(process.argv).then((code) => { process.exitCode = code; }, (e) => { console.error(e); process.exitCode = 1; });
}
