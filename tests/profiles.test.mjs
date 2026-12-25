// Profiles (library/profiles/): their shape, their source markers, honest depth labels, and the roster in Perspectives.
// The word-for-word quote check needs the network, so it runs apart: npm run quotes.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseFile } from '../tools/verify-quotes.mjs';

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const LIB = path.join(REPO, 'plugins/loupe/library');
const DIR = path.join(LIB, 'profiles');
const FILES = fs.existsSync(DIR) ? fs.readdirSync(DIR).filter((f) => f.endsWith('.md')).sort() : [];
const read = (f) => fs.readFileSync(f, 'utf8');
const HEADS = ['Life and influences', 'In a talk', 'How they reason', 'How they speak', 'Quote bank', 'Critiques they gave', 'Views that changed', 'Failures and blind spots', 'On screens and new technology', 'Where they clash', 'Their work', 'Limits', 'Sources'];
const LINE2 = /^Profile for Perspectives\. Depth: (deep|standard|thin)\. Canon summary: `([^`]+)`\.$/;

function section(lines, name) {
  const i = lines.findIndex((l) => l === `## ${name}`);
  if (i < 0) return [];
  let j = lines.findIndex((l, k) => k > i && /^## /.test(l));
  if (j < 0) j = lines.length;
  return lines.slice(i + 1, j);
}

function measure(text) {
  const lines = text.split('\n');
  const src = section(lines, 'Sources').filter((l) => /^\d+\.\s+https?:\/\//.test(l));
  const bank = parseFile(section(lines, 'Quote bank').join('\n')).quotes.length;
  const critiques = section(lines, 'Critiques they gave').filter((l) => /^(- )?\*\*(?:[^*]|\*[^*]+\*)+\*\*/.test(l)).length;
  // Primary means the person's own words. Another person's words are Secondary; a test below checks the labels.
  return { sources: src.length, primary: src.filter((l) => /\bPrimary\b/.test(l) && !/\bPrimary\s*\(?for\b/i.test(l)).length, bank, critiques };
}

test('profiles: there is a profile for each person in the roster, and nothing else in the folder', () => {
  assert.ok(FILES.length >= 2, 'at least the two default profiles');
  assert.ok(FILES.includes('steve-jobs.md') && FILES.includes('dieter-rams.md'), 'the default profiles exist');
  for (const f of fs.readdirSync(DIR)) assert.ok(/^[a-z]+(?:-[a-z]+)*\.md$/.test(f), `profiles/${f}: file names are lower-case slugs`);
});

test('profiles: each file has the shape in library/BRIEF.md, and its canon summary exists', () => {
  for (const f of FILES) {
    const lines = read(path.join(DIR, f)).split('\n');
    assert.match(lines[0], /^# \S/, `${f}: title`);
    const m = LINE2.exec(lines[1] || '');
    assert.ok(m, `${f}: line 2 must be "Profile for Perspectives. Depth: <deep|standard|thin>. Canon summary: \`<file>\`."`);
    assert.ok(fs.existsSync(path.join(LIB, m[2])), `${f}: canon summary ${m[2]} does not exist`);
    assert.deepEqual(lines.filter((l) => /^## /.test(l)).map((l) => l.slice(3).trim()), HEADS, `${f}: sections`);
  }
});

test('profiles: each quote has a source marker, each marker points to a numbered source with a URL, and each source says Primary or Secondary', () => {
  for (const f of FILES) {
    const text = read(path.join(DIR, f));
    const { sources, quotes } = parseFile(text);
    for (const q of quotes) {
      assert.ok(q.marks.length, `${f}:${q.line}: "${q.text.slice(0, 40)}" has no source marker`);
      for (const n of q.marks) assert.ok(sources.get(n), `${f}:${q.line}: [${n}] is not a numbered source with a URL`);
    }
    for (const l of section(text.split('\n'), 'Sources').filter((x) => /^\d+\.\s/.test(x))) {
      assert.ok(/\b(Primary|Secondary)\b/.test(l), `${f}: source without Primary or Secondary: ${l.slice(0, 60)}`);
    }
  }
});

test('profiles: the depth label is honest (the thresholds in library/BRIEF.md)', () => {
  const need = { deep: { sources: 15, primary: 8, bank: 25, critiques: 8 }, standard: { sources: 8, primary: 4, bank: 12, critiques: 5 } };
  for (const f of FILES) {
    const text = read(path.join(DIR, f));
    const depth = LINE2.exec(text.split('\n')[1])[1];
    if (!need[depth]) continue;
    const got = measure(text);
    for (const k of Object.keys(need[depth])) assert.ok(got[k] >= need[depth][k], `${f}: "${depth}" needs ${need[depth][k]} ${k}, has ${got[k]}`);
  }
});

test('profiles: a source labelled Primary holds this person\'s own words, never another person\'s', () => {
  const fold = (x) => x.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const titles = new Map(FILES.map((f) => [f, read(path.join(DIR, f)).split('\n')[0].replace(/^#\s*/, '').trim()]));
  const has = (label, w) => new RegExp(`(^|[^a-z])${w}([^a-z]|$)`).test(label);
  for (const [f, title] of titles) {
    const own = fold(title).split(/\s+/).filter((w) => w !== 'and');
    const others = [...titles].filter(([g]) => g !== f).map(([, t]) => fold(t.split(/\s+/).pop()));
    for (const l of section(read(path.join(DIR, f)).split('\n'), 'Sources').filter((x) => /^\d+\.\s/.test(x))) {
      for (const m of l.matchAll(/\bPrimary\b(?:\s*\(([^)]*)\)|\s+for\s+([^.;,]*))?/g)) {
        const label = fold(m[1] || m[2] || '');
        const named = others.filter((w) => has(label, w));
        assert.ok(!named.length || own.some((w) => has(label, w)), `${f}: "${m[0]}" is another person's words (${named.join(', ')}). Label it "Secondary (Name's own words)".`);
      }
    }
  }
});

test('profiles: the Perspectives roster lists exactly the profiles, and the README gives their number', () => {
  const skill = read(path.join(REPO, 'plugins/loupe/skills/perspectives/SKILL.md'));
  const listed = [...skill.matchAll(/`profiles\/([a-z-]+\.md)`/g)].map((m) => m[1]);
  assert.deepEqual([...new Set(listed)].sort(), FILES, 'roster in skills/perspectives/SKILL.md');
  assert.ok(read(path.join(REPO, 'README.md')).includes(`${FILES.length} profiles`), 'README profile count');
});
