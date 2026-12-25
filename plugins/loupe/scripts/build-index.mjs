#!/usr/bin/env node
// build-index.mjs: builds INDEX.md for the design library.
// Usage: node build-index.mjs [library root] [--out <file>] [--check]
// The root holds one folder per field; each field folder has _cluster.md and one .md file per subject.
// It also writes NUMBERS.md beside INDEX.md, from the Numbers section of each synthesis in synthesis/,
// and TOPICS.md: one line per word with the best sections for it, so Grep and Read can search without Node.
// --check: exit 1 if INDEX.md, NUMBERS.md or TOPICS.md is out of date (for a pre-commit check).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadIndex, search } from './search-core.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const argv = process.argv.slice(2);
let root = path.resolve(here, '../library');
let out = null;
let check = false;
for (let i = 0; i < argv.length; i++) {
  if (argv[i] === '--out') out = path.resolve(argv[++i] || '');
  else if (argv[i] === '--check') check = true;
  else if (argv[i].startsWith('--')) { console.error('usage: node build-index.mjs [library root] [--out <file>] [--check]'); process.exit(2); }
  else root = path.resolve(argv[i]);
}
if (!fs.existsSync(root)) { console.error(`build-index: no such folder: ${root}`); process.exit(2); }
out = out || path.join(root, 'INDEX.md');

// Tags: a tag applies when its words appear often in the body, or at all in the title or header lines.
const TAGS = {
  typography: /\btype ?(face|setting|scale)s?\b|typograph|\bfonts?\b|letter-?spacing|\btracking\b|\bleading\b|line height|\bmeasure\b/gi,
  'layout-grid': /\bgrids?\b|\blayouts?\b|\balignment\b|white ?space|\bspacing\b|\bmargins?\b|proportion/gi,
  colour: /\bcolou?rs?\b|\bcontrast\b|\bpalettes?\b|\bhues?\b/gi,
  motion: /animat|\bmotion\b|\beasing\b|\bsprings?\b|\btransitions?\b|\bdurations?\b/gi,
  'touch-mobile': /\btouch\b|\bthumbs?\b|\bmobile\b|\bphones?\b|tap targets?|touch targets?/gi,
  gesture: /\bgestures?\b|\bswipes?\b|\bpinch\b|\bdrag\b/gi,
  navigation: /navigat|wayfind|\bmenus?\b|tab bar|breadcrumb/gi,
  forms: /\bforms?\b|input fields?|\bvalidation\b|\bkeyboards?\b/gi,
  'feedback-states': /\bfeedback\b|\bloading\b|empty states?|error states?|\bprogress\b|\bskeleton\b|\bspinners?\b/gi,
  'errors-undo': /\bundo\b|\berrors?\b|\bmistakes?\b|forgiv|\bslips?\b/gi,
  accessibility: /accessib|screen readers?|\bwcag\b|disabilit|\binclusive\b|\ba11y\b/gi,
  cognition: /cogniti|working memory|\battention\b|mental models?|\bperception\b|gestalt|preattentive/gi,
  'data-viz': /\bcharts?\b|visuali[sz]|\bdashboards?\b|\bgraphs?\b|data-ink|\bdiagrams?\b/gi,
  'information-architecture': /information architecture|taxonom|findab|\blabell?ing\b|sitemap|\bcategor/gi,
  'content-writing': /microcopy|ux writing|plain language|voice and tone|content design|\bcopy\b|\bwording\b|style guide/gi,
  research: /user research|\binterview(?:s|ed|ing)?\b|usability (?:test|stud)|field (?:stud|work)|ethnograph|\bpersonas?\b|contextual inquiry|diary stud/gi,
  'product-process': /prototyp|\bsprints?\b|\biterat|shape up|\bdiscovery\b|jobs to be done|\bappetite\b/gi,
  'design-systems': /design systems?|\bcomponents?\b|\btokens?\b|pattern librar|\batomic\b/gi,
  identity: /\blogos?\b|\bidentity\b|\bbrand/gi,
  icons: /\bicons?\b|pictogram|\bglyphs?\b|isotype/gi,
  sound: /\bsounds?\b|\baudio\b|earcons?|\bchimes?\b|\bmusic\b/gi,
  haptics: /haptic|vibrat|taptic/gi,
  'voice-speech': /voice (?:interface|assistant|user interface|UI|control|command|input)s?|\bspeech\b|dictation|conversational|\bspoken\b|\bSiri\b|\bAlexa\b/gi,
  ai: /\bAI\b|artificial intelligence|machine learning|\bLLMs?\b|generative|language models?/g,
  glanceable: /glanc|\bdrivers?\b|\bwatch faces?\b|\bwearables?\b|round (screen|display)|heads-up|\bHUD\b|motorcycl|\bin-car\b|automotive/gi,
  'spatial-xr': /\bspatial\b|visionOS|mixed reality|\bVR\b|\bAR\b|\bheadsets?\b|immersive/g,
  games: /\bgames?\b|\bgameplay\b|\bjuice\b|game feel|\bplayers?\b/gi,
  'ethics-calm': /\bethic|dark patterns?|deceptive|manipulat|calm technology|\bprivacy\b|\btrust\b/gi,
  simplicity: /simplic|simplif|\bminimal|less is more|subtract|\breduction\b|\bessentials?\b|\bclutter/gi,
  craft: /\bcraft(?:s|ed|sman|smanship)?\b|\bpolish(?:ed)?\b|attention to detail|the details\b|\bfit and finish\b/gi,
  'materials-depth': /\bmaterials?\b|\bdepth\b|\bshadows?\b|\bglass\b|skeuomorph|\btextures?\b/gi,
  emotion: /\bemotion|\bdelight|\bjoy\b|\bplayful\b|\bfun\b/gi,
  'architecture-space': /(?<!information |software |computer |system |systems |interaction )architect|\bbuildings\b|\b(?:a|the) building\b|\bcity\b|\bcities\b|\burban\b/gi,
};
const MAX_TAGS = 6;
const BODY_HITS = 4;

const count = (re, s) => (s.match(re) || []).length;
const clip = (s, n) => { s = (s || '').replace(/\s+/g, ' ').trim(); return s.length > n ? s.slice(0, n - 1).replace(/[\s,;:]+\S*$/, '') + '...' : s; };
const cell = (s) => (s || '').replace(/\|/g, '/');

function parse(file) {
  const text = fs.readFileSync(file, 'utf8');
  const lines = text.split('\n');
  const title = (lines.find((l) => l.startsWith('# ')) || '').slice(2).trim();
  const head = lines.slice(0, 16).join(' ');
  const firstPara = (() => {
    const i = lines.findIndex((l) => /^## What it is/.test(l));
    return i >= 0 ? lines.slice(i + 1, i + 4).join(' ') : '';
  })();
  const pick = (re) => { const m = head.match(re) || firstPara.match(re); return m ? m[1].trim() : ''; };
  const stop = '(?=\\s(?:Where|Why (?:they|it|he|she|this) matters?(?: for screen UI)?|Why for screen UI|Who|What it is|Contents):|\\s#\\s|$)';
  const who = pick(new RegExp(`(?:Who|What it is):\\s*(.*?)${stop}`));
  const where = pick(new RegExp(`Where:\\s*(.*?)${stop}`));
  const why = pick(new RegExp(`Why (?:they|it|he|she|this) matters?(?: for screen UI)?:\\s*(.*?)${stop}`)) || pick(new RegExp(`Why for screen UI:\\s*(.*?)${stop}`));
  const si = lines.findIndex((l) => /^## Sources/.test(l));
  const srcLines = si >= 0 ? lines.slice(si + 1).filter((l) => /^\s*\d+\.\s/.test(l) && /https?:\/\//.test(l)) : [];
  const primary = srcLines.filter((l) => /primary/i.test(l)).length;
  const unverified = count(/\bunverified\b|to verify|from memory/gi, text);
  const headerText = `${title} ${who} ${why}`;
  const tags = Object.entries(TAGS)
    .map(([tag, re]) => ({ tag, inHead: count(new RegExp(re.source, re.flags), headerText), hits: count(new RegExp(re.source, re.flags), text) }))
    .filter((t) => t.hits >= BODY_HITS || (t.inHead > 0 && t.hits >= 2))
    .sort((a, b) => (b.hits + 3 * b.inHead) - (a.hits + 3 * a.inHead))
    .slice(0, MAX_TAGS)
    .map((t) => t.tag);
  return { title, who, where, why, sources: srcLines.length, primary, unverified, lines: lines.length, tags };
}

const fields = fs.readdirSync(root, { withFileTypes: true })
  .filter((d) => d.isDirectory() && fs.existsSync(path.join(root, d.name, '_cluster.md')))
  .map((d) => d.name)
  .sort();

const rows = [];
const fieldInfo = [];
for (const f of fields) {
  const dir = path.join(root, f);
  const clusterTitle = ((fs.readFileSync(path.join(dir, '_cluster.md'), 'utf8').split('\n').find((l) => l.startsWith('# ')) || '').slice(2) || f).replace(/^Field \d+:\s*/i, '').trim();
  const files = fs.readdirSync(dir).filter((n) => n.endsWith('.md') && !n.startsWith('_')).sort();
  fieldInfo.push({ f, clusterTitle, n: files.length });
  for (const n of files) rows.push({ field: f, rel: `${f}/${n}`, ...parse(path.join(dir, n)) });
}

const byTag = {};
for (const r of rows) for (const t of r.tags) (byTag[t] ||= []).push(r.rel);

// Syntheses, and the numbers sheet built from their Numbers sections (the syntheses own the values).
const synDir = path.join(root, 'synthesis');
const syn = fs.existsSync(synDir) ? fs.readdirSync(synDir).filter((n) => n.endsWith('.md')).sort().map((n) => {
  const lines = fs.readFileSync(path.join(synDir, n), 'utf8').split('\n');
  const title = ((lines.find((l) => l.startsWith('# ')) || '').slice(2) || n).replace(/^(?:Synthesis\s+)?D\d+[.:]?\s*/i, '').trim();
  const i = lines.findIndex((l) => /^##\s+(?:\d+\.\s*)?Numbers\b/i.test(l));
  let nums = null;
  if (i >= 0) { let j = lines.findIndex((l, k) => k > i && /^##\s/.test(l)); if (j < 0) j = lines.length; nums = lines.slice(i + 1, j).join('\n').trim(); }
  return { rel: `synthesis/${n}`, title, lines: lines.length, nums };
}) : [];

const md = [];
md.push('# Design library index', '');
md.push(`Generated by \`scripts/build-index.mjs\`. Do not edit by hand: run the script after you add or change a file.`, '');
md.push(`${rows.length} files in ${fields.length} fields${syn.length ? `, plus ${syn.length} syntheses and \`NUMBERS.md\` (measured values with sources)` : ''}. Paths are relative to this folder.`, '');
md.push('To find a subject: Grep `TOPICS.md` for the key words (its header says how), then read only the sections it names. Or search this file (for example `grep -i "glance" INDEX.md`) or a tag from the list at the end, then open the file, or the field summary (`_cluster.md`) for the overview. With Node, `node scripts/search.mjs "<question>"` from the plugin root gives the same ranking in full.', '');
md.push('## Fields', '', '| Field | Files | Summary |', '|---|---|---|');
for (const x of fieldInfo) md.push(`| ${cell(x.clusterTitle)} | ${x.n} | \`${x.f}/_cluster.md\` |`);
md.push('');
if (syn.length) {
  md.push('## Syntheses', '', 'Cross-field principles, patterns, numbers, lenses, tensions and proposals. Read these first for a broad question.', '', '| File | Title | Lines |', '|---|---|---|');
  for (const x of syn) md.push(`| \`${x.rel}\` | ${cell(x.title)} | ${x.lines} |`);
  md.push('');
}
md.push('## Files', '');
for (const x of fieldInfo) {
  md.push(`### ${cell(x.clusterTitle)}`, '', '| File | Who or what | Why it matters for screens | Tags | Sources (primary) |', '|---|---|---|---|---|');
  for (const r of rows.filter((r) => r.field === x.f)) {
    const who = clip([r.title, r.where].filter(Boolean).join(': '), 90);
    md.push(`| \`${r.rel}\` | ${cell(who)} | ${cell(clip(r.why || r.who, 140))} | ${r.tags.join(', ')} | ${r.sources} (${r.primary})${r.unverified ? `, ${r.unverified} marked unverified` : ''} |`);
  }
  md.push('');
}
md.push('## Tags', '', 'Each row lists its tags. To list every file on a subject, search for the tag (for example `grep "glanceable" INDEX.md`). Tags are set by keyword counts, so they are a guide, not a rule.', '');
md.push(Object.keys(byTag).sort().map((t) => `${t} (${byTag[t].length})`).join(', '), '');
const result = md.join('\n');

const outputs = [[out, result]];
if (syn.length) {
  const nm = ['# Design numbers', '', 'Generated by `scripts/build-index.mjs` from the Numbers section of each synthesis. Do not edit by hand: change the synthesis, then run the script.', '', 'Each value keeps its source and how sure it is. Search with grep, for example `grep -i "target" NUMBERS.md`. Paths are relative to the library folder.', ''];
  for (const x of syn) nm.push(`## ${x.title} (\`${x.rel}\`)`, '', x.nums || '_This synthesis has no Numbers section._', '');
  outputs.push([path.join(path.dirname(out), 'NUMBERS.md'), nm.join('\n')]);
}
outputs.push([path.join(path.dirname(out), 'TOPICS.md'), topicMap(root)]);

// The topic map: the search's own ranking, written out per word, for hosts with no Node.
// A word is kept when it is in at least TOPIC_MIN_DF sections and in at most TOPIC_MAX_SHARE of them.
// Each line: the word stem, then the best TOPIC_TOP sections as path:first-last line.
function topicMap(libRoot) {
  const TOPIC_TOP = 5, TOPIC_MIN_DF = 5, TOPIC_MAX_SHARE = 0.25;
  const SKIP_HEAD = /^(?:Sources|Go deeper)\b/; // lists of links: no guidance to read
  const idx = loadIndex(libRoot);
  // Section ranges from the files themselves: a section ends before the next ## heading.
  const ends = new Map();
  for (const rel of new Set(idx.docs.map((d) => d.rel))) {
    const lines = fs.readFileSync(path.join(libRoot, rel), 'utf8').split('\n');
    const heads = [];
    lines.forEach((l, i) => { if (/^##\s/.test(l)) heads.push(i + 1); });
    while (lines.length > 1 && !lines[lines.length - 1].trim()) lines.pop();
    ends.set(rel, (start) => { const next = heads.find((h) => h > start); return next ? next - 1 : lines.length; });
  }
  const ref = (h) => `${h.path}:${h.line}-${ends.get(h.path)(h.line)}`;
  const best = (q) => search(idx, [q], { top: TOPIC_TOP * 3 }).hits.filter((h) => !SKIP_HEAD.test(h.heading)).slice(0, TOPIC_TOP).map(ref);
  const keys = [...idx.post.keys()].filter((t) => {
    const df = idx.post.get(t).length / 2; // postings hold doc, tf pairs
    return df >= TOPIC_MIN_DF && df <= TOPIC_MAX_SHARE * idx.N && !/^\d/.test(t);
  });
  // Words with a synonym (font, color, chart ...) get their own line, searched with the synonym.
  for (const w of ['font', 'fonts', 'color', 'colors', 'chart', 'charts', 'onboarding', 'notification', 'notifications', 'animation', 'llm', 'chatbot', 'microcopy', 'a11y', 'rtl', 'dataviz', 'visualization']) if (!keys.includes(w)) keys.push(w);
  const rows = [];
  for (const k of keys.sort()) { const r = best(k); if (r.length) rows.push(`${k}: ${r.join(' ')}`); }
  return [
    '# Topic map of the design library. Generated by scripts/build-index.mjs: do not edit by hand.',
    '# Use: Grep this file for the start of each key word, for example ^(glanc|motorcycl|night), case-insensitive.',
    '# Drop word endings (-s, -es, -ing, -ed, -ion, -ity) so one pattern finds all forms.',
    '# Each line: a word stem, then the best sections for it, best first, as path:first-last (paths are relative to this folder).',
    '# Read the sections that show up on more than one line first, then the first section of each line.',
    '# Read only those lines: Read the file with offset = first and limit = last - first + 1.',
    ...rows,
    '',
  ].join('\n');
}
if (check) {
  const stale = outputs.filter(([f, txt]) => (fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : '') !== txt).map(([f]) => path.relative(process.cwd(), f));
  if (stale.length) { console.error(`index: out of date: ${stale.join(', ')}. Run: node ${path.relative(process.cwd(), fileURLToPath(import.meta.url))} ${path.relative(process.cwd(), root)}`); process.exit(1); }
  console.log('index: up to date'); process.exit(0);
}
for (const [f, txt] of outputs) fs.writeFileSync(f, txt);
const noWhy = rows.filter((r) => !r.why).map((r) => r.rel);
console.log(`index: ${rows.length} files, ${fields.length} fields, ${syn.length} syntheses, ${Object.keys(byTag).length} tags -> ${outputs.map(([f]) => path.relative(process.cwd(), f)).join(', ')}`);
if (noWhy.length) console.log(`index: ${noWhy.length} files have no "Why ... for screen UI" line: ${noWhy.slice(0, 8).join(', ')}${noWhy.length > 8 ? ' ...' : ''}`);
