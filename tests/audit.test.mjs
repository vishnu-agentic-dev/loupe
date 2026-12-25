// Properties of the check scripts (plugins/loupe/skills/check/scripts) and of the Grep route (references/grep.md).
// The scanner runs as a child process.
// Set LOUPE_PLAYWRIGHT=<node_modules folder with playwright> to run the browser cases of the self-test too.
import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { forAll, pick, array, int } from './pbt.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const DIR = path.resolve(here, '../plugins/loupe/skills/check/scripts');
const FLAWED = path.join(DIR, 'fixtures/flawed');
const CLEAN = path.join(DIR, 'fixtures/clean');
const scan = (root, args = [], env = {}) => {
  const r = spawnSync(process.execPath, [path.join(DIR, 'scan.mjs'), root, '--tokens', path.join(root, 'tokens.css'), ...args, '--json'], { encoding: 'utf8', env: { ...process.env, ...env } });
  return JSON.parse(r.stdout);
};
const base = scan(FLAWED);
const IDS = [...new Set(base.findings.map((f) => f.id))].sort();
const noSnippet = ({ snippet, ...f }) => f;
const copyFlawed = () => { const t = fs.mkdtempSync(path.join(os.tmpdir(), 'loupe-scan-')); fs.cpSync(FLAWED, t, { recursive: true }); return t; };

test('self-test: every rule fires on the flawed fixture and no fix finding on the clean one', () => {
  const args = process.env.LOUPE_PLAYWRIGHT ? ['--playwright', process.env.LOUPE_PLAYWRIGHT] : ['--scan-only'];
  const r = spawnSync(process.execPath, [path.join(DIR, 'selftest.mjs'), ...args], { encoding: 'utf8', timeout: 600000 });
  assert.equal(r.status, 0, (r.stdout || '').split('\n').filter((l) => l.startsWith('FAIL')).join('\n') || r.stderr);
});

test('scan output is the same on every run and in every locale. Bug: file order followed the locale', () => {
  const t = fs.mkdtempSync(path.join(os.tmpdir(), 'loupe-locale-'));
  try {
    for (const n of ['zeta.css', '\u00e4rm.css', 'Index.css', 'index.scss']) fs.writeFileSync(path.join(t, n), '.a { transition: all 0.3s; }\n');
    fs.writeFileSync(path.join(t, 'tokens.css'), '');
    const order = (env) => scan(t, [], env).findings.map((f) => `${f.id} ${f.file}`);
    const c = order({ LC_ALL: 'C', LANG: 'C' });
    assert.ok(c.length >= 4);
    for (const l of ['en_US.UTF-8', 'sv_SE.UTF-8', 'tr_TR.UTF-8']) assert.deepEqual(order({ LC_ALL: l, LANG: l }), c, l);
    assert.deepEqual(scan(FLAWED), base);
  } finally { fs.rmSync(t, { recursive: true, force: true }); }
});

test('--only S keeps exactly the findings of the rules in S; --skip S drops exactly those', () => {
  forAll(array(pick(IDS), 1, 4), (S) => {
    assert.deepEqual(scan(FLAWED, ['--only', S.join(',')]).findings, base.findings.filter((f) => S.includes(f.id)));
    assert.deepEqual(scan(FLAWED, ['--skip', S.join(',')]).findings, base.findings.filter((f) => !S.includes(f.id)));
  }, { runs: 10 });
});

test('a loupe-allow comment hides its rule on its own line and the next, and changes nothing else', () => {
  const atLine = base.findings.filter((f) => f.file && f.line);
  forAll(int(0, atLine.length - 1), (i) => {
    const f = atLine[i];
    const t = copyFlawed();
    try {
      const file = path.join(t, f.file);
      const L = fs.readFileSync(file, 'utf8').split('\n');
      L[f.line - 1] += /\.(html|md)$/.test(f.file) ? ` <!-- loupe-allow ${f.id} -->` : ` /* loupe-allow ${f.id} */`;
      fs.writeFileSync(file, L.join('\n'));
      const hidden = (g) => g.id === f.id && g.file === f.file && (g.line === f.line || g.line === f.line + 1);
      assert.deepEqual(scan(t).findings.map(noSnippet), base.findings.filter((g) => !hidden(g)).map(noSnippet), `${f.id} at ${f.file}:${f.line}`);
    } finally { fs.rmSync(t, { recursive: true, force: true }); }
  }, { runs: 12 });
});

test('check grep route: each pattern in grep.md compiles, uses only syntax that ripgrep and JS read the same way, finds its rule in fixtures/flawed and stays silent on fixtures/clean', () => {
  const REF = path.resolve(DIR, '../references');
  const tells = fs.readFileSync(path.join(REF, 'tells.md'), 'utf8');
  const SCAN_IDS = /const SCAN_IDS = '([^']+)'/.exec(fs.readFileSync(path.join(DIR, 'selftest.mjs'), 'utf8'))[1].split(' ');
  // Table rows: | ID | `pattern` | `glob` | judge |. In a cell, \| is a | of the pattern.
  const rows = fs.readFileSync(path.join(REF, 'grep.md'), 'utf8').split('\n')
    .filter((l) => /^\| [A-Z]\d+ \|/.test(l))
    .map((l) => l.trim().replace(/^\||\|$/g, '').split(/(?<!\\)\|/).map((c) => c.trim().replace(/\\\|/g, '|')));
  // A minimal Grep glob on the file name: *, *.ext and *.{a,b}.
  const inGlob = (g) => {
    if (g === '*') return () => true;
    const m = /^\*\.(?:\{([\w,]+)\}|(\w+))$/.exec(g);
    assert.ok(m, `unsupported glob ${g}`);
    const exts = (m[1] ?? m[2]).split(',');
    return (name) => exts.includes(path.extname(name).slice(1));
  };
  const files = (dir) => fs.readdirSync(dir, { withFileTypes: true }).filter((e) => e.isFile()).map((e) => [e.name, fs.readFileSync(path.join(dir, e.name), 'utf8').split(/\r?\n/)]);
  const flawed = files(FLAWED), clean = files(CLEAN);
  const hits = (fx, re, want) => fx.filter(([n]) => want(n)).flatMap(([n, lines]) => lines.flatMap((l, i) => (re.test(l) ? [`${n}:${i + 1}`] : [])));
  assert.ok(rows.length, 'grep.md has no table rows');
  for (const [id, cell, glob, judge, ...extra] of rows) {
    assert.equal(extra.length, 0, `${id}: more than 4 cells (write | as \\| in a cell)`);
    const p = (/^`(.+)`$/.exec(cell) || [])[1];
    assert.ok(p, `${id}: put the pattern in backticks`);
    assert.doesNotMatch(p, /\(\?(?:=|!|<=|<!|i)|\\p\{|\\[1-9]/, `${id}: lookaround, inline flag, \\p{} or backreference (one of ripgrep and JS cannot run it)`);
    // Rust regex rejects a bare { that starts no {n}, {n,} or {n,m}, reads \< \> as word edges, and -- && ~~ in a class as set operations.
    const bare = p.replace(/\\./g, ''), classes = bare.match(/\[[^\]]*\]/g) || [];
    assert.ok(!/\{(?!\d+(?:,\d*)?\})/.test(bare.replace(/\[[^\]]*\]/g, '')) && !/\\[<>]/.test(p) && !classes.some((c) => /--|&&|~~/.test(c)), `${id}: ripgrep reads this pattern in another way`);
    let re;
    assert.doesNotThrow(() => { re = new RegExp(p, 'i'); }, `${id}: does not compile`);
    assert.ok(SCAN_IDS.includes(id), `${id}: not a scan rule`);
    assert.match(tells, new RegExp(`\\| ${id} \\|`), `${id}: no row in tells.md`);
    assert.ok(judge, `${id}: no Judge text`);
    const want = inGlob(glob.replace(/^`|`$/g, ''));
    assert.ok(hits(flawed, re, want).length, `${id}: finds nothing in fixtures/flawed`);
    assert.deepEqual(hits(clean, re, want), [], `${id}: fires on fixtures/clean`);
  }
  const ids = rows.map((r) => r[0]);
  assert.equal(new Set(ids).size, ids.length, 'one row per rule');
  assert.ok(ids.length >= 45, `the rows cover ${ids.length} of the ${SCAN_IDS.length} scan rules (45 at least)`);
});
