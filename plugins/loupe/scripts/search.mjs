#!/usr/bin/env node
// search.mjs: ranked keyword search (BM25) over the design library, by section.
// A thin command line over search-core.mjs, the same ranking that TOPICS.md is built from.
// Usage: node search.mjs "<question or keywords>" [--root <library>] [--top 8] [--files] [--field <folder>] [--json]
//   --files: one line per file (best section), instead of one line per section.
//   --field: only files under this folder, for example 26-spatial-auto or synthesis.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadIndex, search } from './search-core.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const USAGE = 'usage: node search.mjs "<query>" [--root <library>] [--top 8] [--files] [--field <folder>] [--json]';
const argv = process.argv.slice(2);
const opt = { root: path.resolve(here, '../library'), top: 8, files: false, json: false, field: '', q: [] };
for (let i = 0; i < argv.length; i++) {
  const a = argv[i];
  if (a === '--root') opt.root = path.resolve(argv[++i] || '');
  else if (a === '--top') opt.top = Number(argv[++i]) || 8;
  else if (a === '--field') opt.field = argv[++i] || '';
  else if (a === '--files') opt.files = true;
  else if (a === '--json') opt.json = true;
  else if (a.startsWith('--')) { console.error(USAGE); process.exit(2); }
  else opt.q.push(a);
}
const query = opt.q.join(' ').trim();
if (!query) { console.error(USAGE); process.exit(2); }
if (!fs.existsSync(opt.root)) { console.error(`search: no such folder: ${opt.root}`); process.exit(2); }

const { terms, hits } = search(loadIndex(opt.root), [query], { top: opt.top, mode: opt.files ? 'files' : 'sections', field: opt.field || undefined });
if (opt.json) {
  console.log(JSON.stringify({ query, terms, results: hits.map((h) => ({ path: h.path, section: h.heading, line: h.line, score: h.score, lines: h.lines })) }, null, 2));
} else {
  if (!hits.length) { console.log(`search: no match for "${query}" (terms: ${terms.join(', ')}). Try other words, or grep the library.`); process.exit(1); }
  for (const h of hits) {
    console.log(`${h.score.toFixed(1).padStart(5)}  ${h.path}  > ${h.heading} (line ${h.line})`);
    for (const l of h.lines) console.log(`  ${l.line}: ${l.text}`);
  }
}
