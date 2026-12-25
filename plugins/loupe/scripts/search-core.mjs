// search-core.mjs: the search logic of the Loupe design library, shared by the index builder
// (build-index.mjs writes its ranking into TOPICS.md), the command line search (search.mjs) and the tests.
// Ranked keyword search (BM25) by "##" section. Each section is indexed with its file's title
// and "why" line in front, so a section that does not repeat the subject's name is still found.
// No model, no network, no dependencies.
import fs from 'node:fs';
import path from 'node:path';

const STOP = new Set('a an and are as at be by can do does for from how i in into is it its me my of on or our should so that the their them then there these they this to us we what when where which who why will with you your about make design screen ui use using want need good best way'.split(' '));
// A few equivalents so a user's word finds the library's word.
const SYN = { color: 'colour', colors: 'colour', font: 'typeface', fonts: 'typeface', tap: 'touch', taps: 'touch', animation: 'motion', animations: 'motion', animate: 'motion', blind: 'screen reader', a11y: 'accessibility', rtl: 'right-to-left', onboarding: 'first run', chart: 'visualisation', charts: 'visualisation', visualization: 'visualisation', dataviz: 'visualisation', copy: 'writing', microcopy: 'writing', notification: 'interruption', notifications: 'interruption', llm: 'ai', chatbot: 'conversational' };
// A light stemmer for plurals, -ing, -ed and -ly. Words under 4 letters and words with a digit stay as
// they are, so "100 ms" keeps its value. The steps repeat until nothing changes: stem(stem(w)) === stem(w).
const step = (w) => {
  if (w.length < 4 || /[0-9]/.test(w)) return w;
  let m;
  if ((m = /^(.{3,})ies$/.exec(w))) return `${m[1]}y`; // stories -> story
  if ((m = /^(.+(?:ss|x|ch|sh|zz))es$/.exec(w))) return m[1]; // classes -> class, touches -> touch
  if ((m = /^(.+[^s])s$/.exec(w))) return m[1]; // types -> type, menus -> menu
  if ((m = /^(.{3,})(?:ing|ed)$/.exec(w)) && /[aeiouy]/.test(m[1])) return /([^aeiouyls])\1$/.test(m[1]) ? m[1].slice(0, -1) : m[1]; // setting -> set
  if ((m = /^(.{5,})ly$/.exec(w))) return m[1]; // clearly -> clear
  return w;
};
const stem = (w) => { for (let s = step(w); s !== w; s = step(w = s)); return w; };
const words = (s) => (s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').match(/[a-z0-9]+(?:-[a-z0-9]+)*/g) || []);
// Each distinct word is split and stemmed once; the library has about 20,000 of them.
const memo = new Map();
const wordTerms = (w) => {
  let t = memo.get(w);
  if (!t) {
    if (memo.size > 100000) memo.clear(); // a long session cannot grow it without limit
    t = [];
    for (const p of w.split('-').concat(w.includes('-') ? [w.replace(/-/g, '')] : [])) if (p.length > 1 && !STOP.has(p)) t.push(stem(p));
    memo.set(w, t);
  }
  return t;
};
const terms = (s) => { const out = []; for (const w of words(s)) for (const t of wordTerms(w)) out.push(t); return out; };
// A synonym is added to the user's word, never put in its place: a section that has the word is always found.
const queryTerms = (q) => [...new Set(terms(words(q).map((w) => (SYN[w] ? `${w} ${SYN[w]}` : w)).join(' ')))];

const K1 = 2.0, B = 0.75, RRF_K = 60; // k1 2.0: best of 1.2 to 2.0 on the recall cases
const TOP_FILE = /^[A-Z0-9_-]+\.md$/; // INDEX.md, NUMBERS.md, BRIEF.md and other top-level ALL-CAPS files

const slash = (p) => p.split(path.sep).join('/');
const clip = (s, n) => (s.length > n ? s.slice(0, n - 3) + '...' : s);

// "26-spatial-auto" gives "spatial auto"; "c1-product" gives "product".
const folderWords = (rel) => { const f = rel.split('/')[0]; return rel.includes('/') ? f.replace(/^(?:\d+|c\d+)-/, '').replace(/-/g, ' ') : ''; };

function walk(root, dir, out) {
  for (const d of fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => (a.name < b.name ? -1 : 1))) {
    const p = path.join(dir, d.name);
    if (d.isDirectory()) walk(root, p, out);
    else if (d.name.endsWith('.md') && !(dir === root && TOP_FILE.test(d.name))) out.push(p);
  }
}

// ---- index
// Term frequencies of one token list.
const count = (toks) => { const tf = new Map(); for (const t of toks) tf.set(t, (tf.get(t) || 0) + 1); return tf; };

export function loadIndex(libRoot) {
  const root = path.resolve(libRoot);
  if (!fs.existsSync(root) || !fs.statSync(root).isDirectory()) throw new Error(`library folder not found: ${root}`);
  const files = [];
  walk(root, root, files);
  const docs = [], tfs = [];
  for (const p of files) {
    const rel = slash(path.relative(root, p));
    const lines = fs.readFileSync(p, 'utf8').split('\n');
    const title = (lines.find((l) => l.startsWith('# ')) || '').slice(2).trim() || rel;
    const why = (lines.slice(0, 16).join(' ').match(/Why[^:]{0,40}:\s*(.{0,300})/) || [])[1] || '';
    const ctx = terms(`${title} ${title} ${why} ${folderWords(rel)}`); // the title counts twice
    let head = 'top', buf = [], headLine = 1, bodyStart = 1;
    const flush = () => {
      const body = buf.join('\n');
      if (body.trim()) {
        const toks = ctx.concat(terms(head), terms(body));
        docs.push({ n: docs.length, rel, title, head, line: headLine, bodyStart, body, len: toks.length });
        tfs.push(count(toks));
      }
      buf = [];
    };
    lines.forEach((l, i) => {
      if (/^##\s/.test(l)) { flush(); head = l.replace(/^#+\s*/, ''); headLine = i + 1; bodyStart = i + 2; }
      else buf.push(l);
    });
    flush();
  }
  return { root, docs, ...stats(docs, tfs) };
}

// Postings (term -> [doc number, frequency, ...] in doc order), doc count and mean length.
// tfs[i] holds the term frequencies of docs[i]; only the postings are kept.
function stats(docs, tfs) {
  const post = new Map();
  let total = 0;
  docs.forEach((d, i) => {
    total += d.len;
    for (const [t, f] of tfs[i]) { let p = post.get(t); if (!p) post.set(t, (p = [])); p.push(i, f); }
  });
  return { post, N: docs.length, avg: total / Math.max(1, docs.length) };
}

// BM25 scores of every doc for the query terms, added term by term (0 = no match).
function scores(st, qTerms) {
  const acc = new Float64Array(st.docs.length);
  for (const t of qTerms) {
    const p = st.post.get(t); if (!p) continue;
    const n = p.length / 2, idf = Math.log(1 + (st.N - n + 0.5) / (n + 0.5));
    for (let j = 0; j < p.length; j += 2) {
      const f = p[j + 1];
      acc[p[j]] += idf * (f * (K1 + 1)) / (f + K1 * (1 - B + B * st.docs[p[j]].len / st.avg));
    }
  }
  return acc;
}

// Best first; equal scores in library order, so every ranking is a total order.
const byScore = (a, b) => b.score - a.score || a.d.n - b.d.n;

// Ranked list of docs for one query: [{d, score}], best first.
function rankOne(index, qTerms, mode, inField) {
  const acc = scores(index, qTerms);
  let hits = [];
  for (let i = 0; i < acc.length; i++) if (acc[i] > 0 && inField(index.docs[i])) hits.push({ d: index.docs[i], score: acc[i] });
  hits.sort(byScore);
  if (mode === 'files') {
    // A file that is about the subject in several sections beats a file with one lucky section:
    // file score = best section + half the second + a quarter of the third.
    const by = new Map();
    for (const h of hits) { if (!by.has(h.d.rel)) by.set(h.d.rel, []); by.get(h.d.rel).push(h); }
    hits = [...by.values()].map((hs) => ({ d: hs[0].d, score: hs[0].score + 0.5 * (hs[1] ? hs[1].score : 0) + 0.25 * (hs[2] ? hs[2].score : 0) })).sort(byScore);
  }
  return hits;
}

// The two lines of a section that hold the most query terms. Line terms are kept on the doc after first use.
const lineTerms = (d) => (d.lineTerms ||= d.body.split('\n').map((l, i) => ({ l: l.trim(), n: d.bodyStart + i, s: new Set(terms(l)) })).filter((x) => x.l));
const bestLines = (d, qTerms) => lineTerms(d).map((x) => ({ x, k: qTerms.filter((t) => x.s.has(t)).length })).filter((y) => y.k)
  .sort((a, b) => b.k - a.k).slice(0, 2).map(({ x }) => ({ line: x.n, text: clip(x.l, 220) }));

// queries: array of strings. One query: plain BM25 order. Several: reciprocal rank fusion.
export function search(index, queries, { top = 8, mode = 'sections', field } = {}) {
  const qs = (Array.isArray(queries) ? queries : [queries]).map((q) => String(q || '').trim()).filter(Boolean);
  const perQuery = qs.map(queryTerms);
  const allTerms = [...new Set(perQuery.flat())];
  const prefix = field ? String(field).replace(/^\/+|\/+$/g, '') : '';
  const inField = prefix ? (d) => d.rel === prefix || d.rel.startsWith(prefix + '/') : () => true;
  let ranked;
  if (perQuery.length <= 1) {
    ranked = perQuery.length ? rankOne(index, perQuery[0], mode, inField) : [];
  } else {
    // Each hit keeps its ranks. The order of the queries does not change the result: the shown
    // section is the one with the best rank, and the ranks are added in a fixed order.
    const fused = new Map();
    for (const qt of perQuery) {
      rankOne(index, qt, mode, inField).forEach((h, i) => {
        const key = mode === 'files' ? h.d.rel : h.d; // one doc object per section
        const e = fused.get(key);
        if (!e) fused.set(key, { d: h.d, best: i, ranks: [i] });
        else { e.ranks.push(i); if (i < e.best || (i === e.best && h.d.n < e.d.n)) { e.best = i; e.d = h.d; } }
      });
    }
    ranked = [...fused.values()].map((e) => ({ d: e.d, score: e.ranks.sort((a, b) => b - a).reduce((s, r) => s + 1 / (RRF_K + r + 1), 0) })).sort(byScore);
  }
  const hits = ranked.slice(0, top).map(({ d, score }) => ({
    path: d.rel, heading: d.head, line: d.line, score: perQuery.length > 1 ? +score.toFixed(4) : +score.toFixed(2),
    lines: bestLines(d, allTerms),
  }));
  return { terms: allTerms, hits };
}

export { stem, terms, queryTerms };
