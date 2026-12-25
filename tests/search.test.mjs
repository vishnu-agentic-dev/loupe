// Properties of the library search core (plugins/loupe/scripts/search-core.mjs) and of the topic map (TOPICS.md).
// "Bug:" names the fixed bug that a test keeps fixed. docs/invariants.md lists every invariant.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadIndex, search, stem, terms, queryTerms } from '../plugins/loupe/scripts/search-core.mjs';
import { forAll, int, pick, array, string, tuple, oneOf, map } from './pbt.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(here, '..');
const LIB = path.join(REPO, 'plugins/loupe/library');
const index = loadIndex(LIB);
const docs = index.docs;
const fileLines = new Map();
const linesOf = (rel) => { if (!fileLines.has(rel)) fileLines.set(rel, fs.readFileSync(path.join(LIB, rel), 'utf8').split('\n')); return fileLines.get(rel); };
const VOCAB = [...new Set(docs.flatMap((d) => d.body.toLowerCase().match(/[a-z][a-z0-9-]{1,20}/g) || []))].sort();
const FIELDS = [...new Set(docs.map((d) => d.rel.split('/')[0]).filter((f) => !f.endsWith('.md')))];
const LETTERS = 'abcdefghijklmnopqrstuvwxyz';
const word = oneOf(pick(VOCAB), string(`${LETTERS}0123456789-`, 1, 14));
const query = map(array(pick(VOCAB), 1, 5), (a) => a.join(' '), (q) => q.split(' '));
const key = (h) => `${h.path}#${h.line}`;
const all = { top: 1e6 };

// ---- terms and the stemmer
test('stem is idempotent: stem(stem(w)) === stem(w). Bug: 616 words, settings -> setting -> set', () => {
  for (const w of VOCAB) assert.equal(stem(stem(w)), stem(w), w);
  forAll(word, (w) => stem(stem(w)) === stem(w), { runs: 2000 });
});

// Theorem: for w in [a-z]{3,} that does not end in s, ie, xe, sse, che, she or zze, stem(w + "s") === stem(w).
// The first stemmer step that applies to w + "s" is "drop the final s" (see docs/invariants.md, S2).
const pluralDomain = (w) => /^[a-z]{3,}$/.test(w) && !/(?:s|ie|xe|sse|che|she|zze)$/.test(w);
test('a word and its plural give the same term. Bug: 618 pairs such as type/types, rule/rules', () => {
  for (const w of VOCAB.filter(pluralDomain)) assert.equal(stem(`${w}s`), stem(w), w);
  forAll(string(LETTERS, 3, 12), (w) => !pluralDomain(w) || stem(`${w}s`) === stem(w), { runs: 3000 });
});

test('words with a digit keep their value. Bug: "100" became "10" and "ms" became "m"', () => {
  assert.deepEqual(terms('100 ms, 44px, 11 pt, 1999'), ['100', 'ms', '44px', '11', 'pt', '1999']);
  forAll(map(tuple(string(`${LETTERS}-`, 0, 6), int(0, 9), string(`${LETTERS}0123456789`, 0, 6)), ([a, d, b]) => `${a}${d}${b}`), (w) => stem(w) === w, { runs: 1000 });
});

test('every term has at least 2 characters. Bug: "ing" gave "" and "ring" gave "r"', () => {
  for (const w of VOCAB) for (const t of terms(w)) assert.ok(t.length >= 2, `${w} -> "${t}"`);
  forAll(string(`${LETTERS}0123456789- éü,.`, 0, 40), (s) => terms(s).every((t) => t.length >= 2), { runs: 1000 });
});

// ---- ranking
const SYN_WORDS = ['color', 'colors', 'font', 'fonts', 'tap', 'taps', 'animation', 'animate', 'blind', 'a11y', 'rtl', 'onboarding', 'chart', 'charts', 'visualization', 'dataviz', 'copy', 'microcopy', 'notification', 'notifications', 'llm', 'chatbot'];
const bodyWords = (d) => d.body.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').match(/[a-z0-9]+(?:-[a-z0-9]+)*/g) || [];
test('a search for a word finds every section that has the word. Bug: "font" missed 95 of 108 sections', () => {
  for (const w of SYN_WORDS) {
    assert.ok(queryTerms(w).includes(terms(w)[0]), `${w}: the user's own word is kept`);
    const found = new Set(search(index, [w], all).hits.map(key));
    const missed = docs.filter((d) => bodyWords(d).includes(w) && !found.has(`${d.rel}#${d.line}`));
    assert.equal(missed.length, 0, `${w}: missed ${missed.slice(0, 3).map((d) => `${d.rel} > ${d.head}`).join(' | ')}`);
  }
  forAll(tuple(int(0, docs.length - 1), int(0, 1e6)), ([i, j]) => {
    const ws = bodyWords(docs[i]).filter((w) => terms(w).length);
    if (!ws.length) return true;
    const w = ws[j % ws.length];
    const field = docs[i].rel.split('/')[0]; // the field filter keeps the global ranking (tested below)
    return search(index, [w], { ...all, field }).hits.some((h) => h.path === docs[i].rel && h.line === docs[i].line) || assert.fail(`"${w}" does not find ${docs[i].rel}#${docs[i].line}`);
  }, { runs: 300 });
});

test('hits: positive scores, best first, unique, at most top, real files, inside the field', () => {
  const opts = tuple(array(query, 1, 3), int(1, 30), pick(['sections', 'files']), oneOf(pick([undefined]), pick(FIELDS)));
  forAll(opts, ([qs, top, mode, field]) => {
    const { hits } = search(index, qs, { top, mode, field });
    assert.ok(hits.length <= top);
    const keys = hits.map((h) => (mode === 'files' ? h.path : key(h)));
    assert.equal(new Set(keys).size, keys.length, 'unique');
    hits.forEach((h, i) => {
      assert.ok(h.score > 0, 'positive score');
      if (i) assert.ok(h.score <= hits[i - 1].score, 'best first');
      assert.ok(h.path.endsWith('.md') && fs.existsSync(path.join(LIB, h.path)), h.path);
      if (field) assert.ok(h.path.startsWith(`${field}/`), `${h.path} is outside ${field}`);
    });
  }, { runs: 300 });
  assert.equal(search(index, ['qqqzzzxxj'], {}).hits.length, 0, 'a word that is nowhere finds nothing');
  assert.equal(search(index, ['the and of to'], {}).hits.length, 0, 'stop words only find nothing');
});

test('files mode: one hit per file, scored from its best sections (best <= score <= 1.75 x best)', () => {
  forAll(query, (q) => {
    const best = new Map();
    for (const h of search(index, [q], all).hits) if (!best.has(h.path)) best.set(h.path, h.score);
    for (const h of search(index, [q], { top: 40, mode: 'files' }).hits) {
      const b = best.get(h.path);
      assert.ok(h.score >= b - 0.01 && h.score <= 1.75 * b + 0.02, `${h.path}: ${h.score} vs best section ${b}`);
    }
  }, { runs: 150 });
});

// The hits are the same list; the terms are the same set (they keep the order the words were given in).
test('files mode ranks a file that covers the subject in several sections above one lucky section. Bug: "run user interviews" missed', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'loupe-files-'));
  try {
    fs.mkdirSync(path.join(tmp, 'f'));
    fs.writeFileSync(path.join(tmp, 'f', 'broad.md'), '# Alpha\n## One\ninterview plan notes\n## Two\ninterview guide notes\n## Three\ninterview synthesis notes\n');
    fs.writeFileSync(path.join(tmp, 'f', 'lucky.md'), '# Beta\n## One\ninterview interview notes\n');
    const lib = loadIndex(tmp);
    assert.equal(search(lib, ['interview'], { top: 1 }).hits[0].path, 'f/lucky.md', 'the lucky section is the best single section');
    assert.equal(search(lib, ['interview'], { top: 1, mode: 'files' }).hits[0].path, 'f/broad.md', 'the broad file wins in files mode');
  } finally { fs.rmSync(tmp, { recursive: true, force: true }); }
});

test('the order of several queries does not change the hits. Bug: ties and the shown section depended on it', () => {
  forAll(tuple(array(query, 2, 4), pick(['sections', 'files']), int(1, 25)), ([qs, mode, top]) => {
    const a = search(index, qs, { mode, top });
    for (const p of [[...qs].reverse(), [...qs.slice(1), qs[0]]]) {
      const b = search(index, p, { mode, top });
      assert.deepEqual(b.hits, a.hits);
      assert.deepEqual([...b.terms].sort(), [...a.terms].sort());
    }
  }, { runs: 200 });
});

test('fusion: a repeated query keeps the single-query order; scores are at most n / 61', () => {
  forAll(query, (q) => {
    const one = search(index, [q], { top: 20 }).hits.map(key);
    const two = search(index, [q, q], { top: 20 });
    assert.deepEqual(two.hits.map(key), one);
    for (const h of two.hits) assert.ok(h.score <= 2 / 61 + 1e-4);
  }, { runs: 150 });
});

test('a field filter keeps the global ranking (one query)', () => {
  forAll(tuple(query, pick(FIELDS)), ([q, field]) => {
    const inField = search(index, [q], { ...all, field }).hits;
    assert.deepEqual(inField, search(index, [q], all).hits.filter((h) => h.path.startsWith(`${field}/`)));
  }, { runs: 100 });
});

test('reported lines are the real lines of the file. Bug: line numbers after the section split', () => {
  forAll(tuple(array(query, 1, 2), int(1, 12)), ([qs, top]) => {
    for (const h of search(index, qs, { top }).hits) {
      const L = linesOf(h.path);
      if (h.heading === 'top') assert.equal(h.line, 1);
      else assert.equal(L[h.line - 1].replace(/^#+\s*/, ''), h.heading, `${h.path}:${h.line}`);
      for (const b of h.lines) {
        const real = L[b.line - 1].trim();
        assert.equal(real.length > 220 ? `${real.slice(0, 217)}...` : real, b.text, `${h.path}:${b.line}`);
      }
    }
  }, { runs: 150 });
});

test('search is deterministic, also across two index builds', () => {
  const again = loadIndex(LIB);
  forAll(tuple(array(query, 1, 3), pick(['sections', 'files'])), ([qs, mode]) => {
    assert.deepEqual(search(again, qs, { mode }), search(index, qs, { mode }));
  }, { runs: 50 });
});

// ---- library data
test('library data: headings are unique in each file, and no "###" comes before the first "##"', () => {
  // read(section) returns the first heading with that text, and read(top) stops at the first "##" or "###",
  // so both return what search reported only while these hold.
  for (const rel of new Set(docs.map((d) => d.rel))) {
    const L = linesOf(rel);
    const h2 = L.filter((l) => /^##\s/.test(l)).map((l) => l.replace(/^#+\s*/, '').trim().toLowerCase());
    assert.equal(new Set(h2).size, h2.length, `${rel}: a "##" heading is repeated`);
    const i2 = L.findIndex((l) => /^##\s/.test(l)), i3 = L.findIndex((l) => /^###\s/.test(l));
    assert.ok(i3 < 0 || (i2 >= 0 && i2 < i3), `${rel}: "###" before the first "##"`);
  }
});

// ---- recall on real questions
test('recall: the expected file is in the top 10 for at least 90% of the real questions, as the docs say', (t) => {
  const cases = JSON.parse(fs.readFileSync(path.join(here, 'recall-cases.json'), 'utf8'));
  let at10 = 0, at5 = 0, at3 = 0;
  const misses = [];
  for (const c of cases) {
    const got = search(index, [c.q], { top: 10, mode: 'files' }).hits.map((h) => h.path);
    const r = Math.min(...c.expect.map((e) => got.indexOf(e)).filter((i) => i >= 0));
    if (r < 10) at10++; else misses.push(`${c.q} (top: ${got.slice(0, 3).join(', ')})`);
    if (r < 5) at5++;
    if (r < 3) at3++;
  }
  t.diagnostic(`recall@10 ${at10}/${cases.length}, @5 ${at5}, @3 ${at3}`);
  assert.ok(at10 >= 0.9 * cases.length, `recall@10 ${at10}/${cases.length}. Misses: ${misses.join('; ')}`);
  const arch = fs.readFileSync(path.join(REPO, 'docs/architecture.md'), 'utf8');
  assert.ok(arch.includes(`| Recall at 10 / 5 / 3 | ${at10} / ${at5} / ${at3} of ${cases.length} |`), `docs/architecture.md must state the measured recall: ${at10} / ${at5} / ${at3} of ${cases.length}`);
});

// ---- the topic map (TOPICS.md): the Grep route for hosts with no Node
const topicRows = fs.readFileSync(path.join(LIB, 'TOPICS.md'), 'utf8').split('\n').filter((l) => l && !l.startsWith('#')).map((l) => {
  const i = l.indexOf(': ');
  return { key: l.slice(0, i), refs: l.slice(i + 2).split(' ') };
});

test('topic map: keys are unique and sorted, and every range is a real section: it starts at line 1 or a ## heading and ends before the next', () => {
  const keys = topicRows.map((r) => r.key);
  assert.deepEqual(keys, [...new Set(keys)].sort(), 'keys unique and sorted');
  for (const { key: k, refs } of topicRows) {
    assert.ok(refs.length >= 1 && refs.length <= 5, `${k}: 1 to 5 sections`);
    for (const ref of refs) {
      const m = ref.match(/^([\w./-]+\.md):(\d+)-(\d+)$/);
      assert.ok(m, `${k}: bad reference ${ref}`);
      const L = linesOf(m[1]);
      const a = Number(m[2]), b = Number(m[3]);
      assert.ok(a === 1 || /^##\s/.test(L[a - 1]), `${ref}: starts at line 1 or a ## heading`);
      assert.ok(b >= a && b <= L.length, `${ref}: ends inside the file`);
      assert.ok(!L.slice(a, b).some((l) => /^##\s/.test(l)), `${ref}: holds one section only`);
    }
  }
});

test('topic map route: Grep the stems of a question, fuse the lines, and the expected file is in the top 10 for at least 90% of the real questions', (t) => {
  const byKey = new Map(topicRows.map((r) => [r.key, r.refs]));
  const cases = JSON.parse(fs.readFileSync(path.join(here, 'recall-cases.json'), 'utf8'));
  let at10 = 0, at5 = 0, at3 = 0;
  for (const c of cases) {
    const score = new Map();
    for (const k of queryTerms(c.q)) (byKey.get(k) || []).forEach((ref, i) => { const f = ref.split(':')[0]; score.set(f, (score.get(f) || 0) + 1 / (61 + i)); });
    const got = [...score].sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1)).map(([f]) => f);
    const r = Math.min(...c.expect.map((e) => got.indexOf(e)).filter((i) => i >= 0));
    if (r < 10) at10++;
    if (r < 5) at5++;
    if (r < 3) at3++;
  }
  t.diagnostic(`topic map recall@10 ${at10}/${cases.length}, @5 ${at5}, @3 ${at3}`);
  assert.ok(at10 >= 0.9 * cases.length, `topic map recall@10 ${at10}/${cases.length}`);
  const arch = fs.readFileSync(path.join(REPO, 'docs/architecture.md'), 'utf8');
  assert.ok(arch.includes(`| Recall at 10 / 5 / 3, Grep route (TOPICS.md) | ${at10} / ${at5} / ${at3} of ${cases.length} |`), `docs/architecture.md must state the measured Grep route recall: ${at10} / ${at5} / ${at3} of ${cases.length}`);
});
