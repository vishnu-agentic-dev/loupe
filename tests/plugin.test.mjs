// Structure, docs and process checks of the Loupe plugin. "Bug:" names the fixed bug a test keeps fixed.
import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(here, '..');
const PR = path.join(REPO, 'plugins/loupe');
const LIB = path.join(PR, 'library');
const read = (p) => fs.readFileSync(p, 'utf8');
const rel = (p) => path.relative(PR, p).split(path.sep).join('/');
const ls = (d, dirs) => fs.readdirSync(d, { withFileTypes: true }).filter((e) => e.isDirectory() === dirs).map((e) => e.name).sort();
const SKILLS = ls(path.join(PR, 'skills'), true);
function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (['node_modules', '.git', '__pycache__', 'results'].includes(e.name)) continue;
    if (e.isDirectory()) walk(p, out); else out.push(p);
  }
  return out;
}
const FILES = walk(PR);
// Root docs and GitHub templates, checked with the shipped files.
const ROOT_DOCS = ['README.md', 'CONTRIBUTING.md', 'CHANGELOG.md', 'SECURITY.md', 'CODE_OF_CONDUCT.md', 'docs/architecture.md', 'docs/invariants.md']
  .concat(fs.existsSync(path.join(REPO, '.github')) ? walk(path.join(REPO, '.github')).map((p) => path.relative(REPO, p)) : [])
  .filter((n) => fs.existsSync(path.join(REPO, n)));

// Top-level "key: value" lines of YAML frontmatter, with folded or indented continuation lines.
function frontmatter(text) {
  const m = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/.exec(text);
  if (!m) return null;
  const data = {};
  let key = null;
  for (const line of m[1].split(/\r?\n/)) {
    const kv = /^([A-Za-z_][\w-]*):\s*(.*)$/.exec(line);
    if (kv && !/^\s/.test(line)) { key = kv[1]; data[key] = kv[2]; } else if (key && /^\s+\S/.test(line)) data[key] += ` ${line.trim()}`;
  }
  for (const k of Object.keys(data)) data[k] = data[k].trim().replace(/^[>|][+-]?\s*/, '').replace(/^(["'])(.*)\1$/, '$2');
  return { data, body: text.slice(m[0].length) };
}

test('manifests: plugin.json is complete and the marketplace entry points at it', () => {
  const plugin = JSON.parse(read(path.join(PR, '.claude-plugin/plugin.json')));
  for (const k of ['name', 'version', 'description', 'license', 'repository']) assert.equal(typeof plugin[k], 'string', k);
  assert.ok(plugin.author && plugin.author.name);
  assert.match(plugin.version, /^\d+\.\d+\.\d+$/);
  const entry = JSON.parse(read(path.join(REPO, '.claude-plugin/marketplace.json'))).plugins.find((p) => p.name === plugin.name);
  assert.ok(entry && fs.existsSync(path.resolve(REPO, entry.source)), 'marketplace source');
  if (entry.version) assert.equal(entry.version, plugin.version);
});

test('skills: valid frontmatter, at most 300 lines, and every file they name exists', () => {
  assert.ok(SKILLS.length);
  for (const d of SKILLS) {
    const text = read(path.join(PR, 'skills', d, 'SKILL.md'));
    const fm = frontmatter(text);
    assert.ok(fm, `${d}: frontmatter`);
    assert.equal(fm.data.name, d);
    assert.ok(fm.data.description && fm.data.description.length <= 1024, `${d}: description`);
    for (const k of ['model', 'effort', 'paths']) assert.ok(!(k in fm.data), `${d}: key ${k} is not allowed`);
    assert.ok(text.replace(/\n$/, '').split('\n').length <= 300, `${d}: over 300 lines`);
    for (const m of fm.body.matchAll(/`((?:references|scripts|templates)\/[^`]*)`/g)) {
      const p = m[1].trim().split(/\s+/)[0].replace(/[.,;:)]+$/, '');
      if (!/[<*{]/.test(p)) assert.ok(fs.existsSync(path.join(PR, 'skills', d, p)), `${d}: ${p} does not exist`);
    }
  }
});

test('every ${CLAUDE_PLUGIN_ROOT} and ${CLAUDE_SKILL_DIR} path exists. Bug: stale paths after renames', () => {
  for (const f of FILES.filter((p) => /\.(md|json)$/.test(p) && !rel(p).startsWith('library/'))) {
    const skill = /^skills\/([^/]+)\//.exec(rel(f));
    for (const m of read(f).matchAll(/\$\{(CLAUDE_PLUGIN_ROOT|CLAUDE_SKILL_DIR)\}\/([^\s`'")\]>\\]+)/g)) {
      const p = m[2].replace(/[.,;:]+$/, '');
      if (/[<*{]/.test(p)) continue;
      assert.ok(m[1] === 'CLAUDE_PLUGIN_ROOT' || skill, `${rel(f)}: \${CLAUDE_SKILL_DIR} outside a skill`);
      const base = m[1] === 'CLAUDE_PLUGIN_ROOT' ? PR : path.join(PR, 'skills', skill[1]);
      assert.ok(fs.existsSync(path.join(base, p)), `${rel(f)}: \${${m[1]}}/${p} does not exist`);
    }
  }
});

test('agents: frontmatter name equals the file name, with a description and a model', () => {
  for (const f of fs.readdirSync(path.join(PR, 'agents')).filter((n) => n.endsWith('.md'))) {
    const fm = frontmatter(read(path.join(PR, 'agents', f)));
    assert.ok(fm && fm.data.name === f.slice(0, -3) && fm.data.description && fm.data.model, f);
  }
});

test('the session hook exits 0 and adds saved rules only when there are some. Bug: it failed when rules.md was missing', () => {
  const hooks = JSON.parse(read(path.join(PR, 'hooks/hooks.json')));
  const cmd = hooks.hooks.SessionStart[0].hooks[0].command;
  assert.ok(read(path.join(PR, 'hooks/session.md')).length < 2500, 'session.md under 2,500 characters');
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'loupe-hook-'));
  try {
    const run = (data, rules) => {
      if (rules !== undefined) { fs.mkdirSync(data, { recursive: true }); fs.writeFileSync(path.join(data, 'rules.md'), rules); }
      return spawnSync('sh', ['-c', cmd], { encoding: 'utf8', env: { ...process.env, CLAUDE_PLUGIN_ROOT: PR, CLAUDE_PLUGIN_DATA: data } });
    };
    for (const [name, rules, header] of [['none', undefined, false], ['empty', '', false], ['some', '- Never put an arrow on every button.\n', true]]) {
      const r = run(path.join(tmp, name), rules);
      assert.equal(r.status, 0, `${name}: ${r.stderr}`);
      assert.ok(r.stdout.startsWith(read(path.join(PR, 'hooks/session.md'))), `${name}: creed first`);
      assert.equal(r.stdout.includes('## Your design rules (loupe:remember)'), header, `${name}: rules header`);
      if (header) assert.ok(r.stdout.includes('Never put an arrow'));
      assert.ok(r.stdout.includes(`Plugin root: ${PR}`));
    }
  } finally { fs.rmSync(tmp, { recursive: true, force: true }); }
});

test('style: no em dashes and no machine paths in shipped files and root docs', () => {
  const EM = '\u2014', HOME = ['/ho' + 'me/', '/work' + 'spaces/', '/Us' + 'ers/'];
  const texts = FILES.filter((p) => !rel(p).startsWith('skills/check/scripts/fixtures') && /\.(md|mjs|js|json|py|sh|txt|ya?ml|html|css)$/.test(p));
  for (const n of ROOT_DOCS) texts.push(path.join(REPO, n));
  const bad = [];
  for (const f of texts) read(f).split('\n').forEach((l, i) => {
    if (l.includes(EM)) bad.push(`${f}:${i + 1}: em dash`);
    const noUrl = l.replace(/https?:\/\/\S+/g, '');
    if (HOME.some((h) => noUrl.includes(h))) bad.push(`${f}:${i + 1}: machine path`);
  });
  assert.deepEqual(bad.slice(0, 12), []);
});

test('privacy: no email addresses except example and noreply ones', () => {
  const texts = FILES.filter((p) => /\.(md|mjs|js|json|css|html|tsx?|ya?ml)$/.test(p)).concat(ROOT_DOCS.map((n) => path.join(REPO, n)));
  for (const f of texts) for (const m of read(f).matchAll(/[\w.%+-]+@[\w-]+(?:\.[\w-]+)+/g)) {
    assert.match(m[0], /@(?:example\.(?:com|org)|users\.noreply\.github\.com|anthropic\.com)$/, `${rel(f)}: ${m[0]}`);
  }
});

test('library index: INDEX.md and NUMBERS.md are up to date, their paths exist, at most 6 known tags a file. Bug: tag noise, stale header', () => {
  const r = spawnSync(process.execPath, [path.join(PR, 'scripts/build-index.mjs'), '--check'], { encoding: 'utf8' });
  assert.equal(r.status, 0, r.stderr || r.stdout);
  const index = read(path.join(LIB, 'INDEX.md'));
  for (const f of ['INDEX.md', 'NUMBERS.md']) {
    const head = read(path.join(LIB, f)).split(/\n## /)[0];
    for (const m of head.matchAll(/`(?:node )?([\w./-]+\.mjs)/g)) assert.ok(fs.existsSync(path.join(PR, m[1])), `${f} header: ${m[1]}`);
  }
  const known = new Set(index.split('\n## Tags')[1].match(/[a-z-]+(?= \(\d+\))/g));
  const rows = index.split('\n## Files')[1].split('\n## Tags')[0].split('\n').filter((l) => l.startsWith('| `'));
  assert.ok(rows.length > 200);
  for (const row of rows) {
    const tags = row.split('|')[4].trim().split(', ').filter(Boolean);
    assert.ok(tags.length <= 6, row.slice(0, 60));
    for (const t of tags) assert.ok(known.has(t), `${t} is not a known tag`);
  }
});

test('docs: the numbers in README and architecture.md match the code and the library. Bug: "222 files" was ambiguous', () => {
  const fields = ls(LIB, true).filter((d) => /^\d+-/.test(d) && fs.existsSync(path.join(LIB, d, '_cluster.md')));
  const canon = ls(LIB, true).filter((d) => /^c\d+-/.test(d));
  const count = (ds) => ds.reduce((n, d) => n + fs.readdirSync(path.join(LIB, d)).filter((f) => f.endsWith('.md') && !f.startsWith('_')).length, 0);
  const fieldFiles = count(fields), canonFiles = count(canon);
  const clusters = [...fields, ...canon].filter((d) => fs.existsSync(path.join(LIB, d, '_cluster.md'))).length;
  const syn = fs.readdirSync(path.join(LIB, 'synthesis')).filter((f) => f.endsWith('.md')).length;
  const selftest = read(path.join(PR, 'skills/check/scripts/selftest.mjs'));
  const scanIds = /const SCAN_IDS = '([^']+)'/.exec(selftest)[1].split(' '), pageIds = /const PAGE_IDS = '([^']+)'/.exec(selftest)[1].split(' ');
  const readme = read(path.join(REPO, 'README.md')), arch = read(path.join(REPO, 'docs/architecture.md'));
  assert.ok(readme.includes(`${fieldFiles + canonFiles} research files (${fieldFiles} in ${fields.length} fields, ${canonFiles} on the canon's designers), ${clusters} field summaries, ${syn} cross-field syntheses`), 'README library numbers');
  assert.ok(readme.includes(`(${scanIds.length} rules)`), 'README scan rule count');
  assert.ok(arch.includes(`| Library | ${fieldFiles + canonFiles} research files, ${clusters} field summaries, ${syn} syntheses`), 'architecture library numbers');
  assert.ok(arch.includes(`| Check | ${scanIds.length} scan rules, ${pageIds.length} page rules |`), 'architecture check numbers');
});

test('check rules: the self-test checks every rule id the scripts can report, and tells.md documents each', () => {
  const dir = path.join(PR, 'skills/check');
  const selftest = read(path.join(dir, 'scripts/selftest.mjs'));
  const scanIds = new Set(/const SCAN_IDS = '([^']+)'/.exec(selftest)[1].split(' '));
  const pageIds = new Set(/const PAGE_IDS = '([^']+)'/.exec(selftest)[1].split(' '));
  const emitted = new Set([...read(path.join(dir, 'scripts/scan.mjs')).matchAll(/\badd(?:Proj)?\(\s*'([A-Z]+\d*)'/g)].map((m) => m[1]));
  assert.deepEqual([...emitted].sort(), [...scanIds].sort(), 'scan.mjs ids and SCAN_IDS');
  const pages = read(path.join(dir, 'scripts/pages.mjs'));
  for (const id of pageIds) assert.ok(pages.includes(`'${id}'`), `pages.mjs has no ${id}`);
  assert.match(selftest, /K9 fires in dark mode/, 'K9 (K8 in dark mode) has its own case');
  const tells = read(path.join(dir, 'references/tells.md'));
  for (const id of [...scanIds, ...pageIds, 'K9'].filter((i) => /^[A-Z]\d+$/.test(i))) assert.match(tells, new RegExp(`\\| ${id} \\|`), `tells.md has no row for ${id}`);
});

test('evals: graders name real skills; no case allows Bash; tool graders other than Skill score the plugin arm only. Bugs: renamed skills, refused Bash, scored baselines', () => {
  const dir = path.join(PR, 'evals');
  for (const c of ls(dir, true).filter((d) => d !== 'results')) {
    const fm = frontmatter(read(path.join(dir, c, 'prompt.md')));
    assert.ok(fm && fm.data.description, `${c}: prompt frontmatter`);
    assert.ok(!/\bBash\b/.test(fm.data.allowed_tools || ''), `${c}: allows Bash (there is no sandbox for it)`);
    for (const g of fs.readdirSync(path.join(dir, c, 'graders'))) {
      const gd = frontmatter(read(path.join(dir, c, 'graders', g)));
      assert.ok(gd && /^(tool_used|llm|regex)$/.test(gd.data.type), `${c}/${g}: type`);
      if (gd.data.type === 'regex') assert.doesNotThrow(() => new RegExp(gd.data.pattern), `${c}/${g}: pattern`);
      if (gd.data.type !== 'tool_used') continue;
      if (gd.data.tool !== 'Skill') { assert.equal(gd.data.arm, 'with-only', `${c}/${g}: needs arm: with-only`); continue; }
      const re = new RegExp(gd.data.input_match);
      // The names come after the optional plugin prefix: (?:[\w-]+:)? then a, (a|b) or (?:a|b)
      const tail = /\(\?:\[\\w-\]\+:\)\?(?:\(\?:|\()?([a-z|-]+)\)?"/.exec(gd.data.input_match);
      const names = tail ? tail[1].split('|') : [];
      assert.ok(names.length, `${c}/${g}: no skill names in ${gd.data.input_match}`);
      for (const n of names) {
        assert.ok(SKILLS.includes(n), `${c}/${g}: no skill named ${n}`);
        assert.match(`{"skill": "loupe:${n}"}`, re, `${c}/${g}: does not match a call of loupe:${n}`);
      }
    }
  }
});

test('just a plugin: no MCP server, no install step, and every file that runs a Node script says what to do without Node. Bug: no node, no search', () => {
  assert.ok(!fs.existsSync(path.join(PR, '.mcp.json')), 'no .mcp.json: the plugin runs no server');
  for (const f of FILES.filter((p) => /^(skills|agents|hooks)\/.*\.md$/.test(rel(p)))) {
    const text = read(f);
    if (/\bnode "\$\{CLAUDE_/.test(text)) assert.match(text, /without node|node or playwright is missing|if either is missing/i, `${rel(f)} runs a Node script but gives no route without Node`);
    assert.doesNotMatch(text, /npm i(nstall)?\b|npx [\w@-]+ install|install-deps|pip install|brew install/, `${rel(f)} tells Claude to install something`);
  }
});
