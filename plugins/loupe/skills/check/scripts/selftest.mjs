#!/usr/bin/env node
// selftest.mjs: runs scan.mjs and pages.mjs on the fixtures. Exit 1 on any failure.
// Usage: node selftest.mjs [--playwright <node_modules dir>] [--scan-only]
//   --scan-only: run only the static scan cases and skip the browser cases.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const fx = (n) => path.join(here, 'fixtures', n);
const pwIdx = process.argv.indexOf('--playwright');
const pwArgs = pwIdx > 0 ? ['--playwright', process.argv[pwIdx + 1]] : [];
const scanOnly = process.argv.includes('--scan-only');

const SCAN_IDS = 'C1 C2 C3 C4 C5 C6 C7 C8 Y1 Y2 Y3 Y4 Y5 K1 K2 K3 K4 K6 K7 K10 L3 I1 I2 I3 I4 M1 M2 M3 M4 M5 M6 M7 S6 Y9 Y10 Y11 L9 A1 A2 A3 A4 A5 A7 A8 C11 C12 C13 C14 E1 E2 E3 E4 Y13 Y14 S11 A9 A10 D1'.split(' ');
const PAGE_IDS = 'L7 Y6 Y8 K8 K5 L1 L2 L4 S4 S5 Y12 K11 L8 S10 A1 A2 A5 A6 A11 ERR NET'.split(' ');

const fails = [];
const check = (ok, msg) => { console.log(`${ok ? 'pass' : 'FAIL'}  ${msg}`); if (!ok) fails.push(msg); };
const run = (script, args) => {
  const r = spawnSync(process.execPath, [path.join(here, script), ...args], { encoding: 'utf8', env: process.env, maxBuffer: 1 << 26 });
  return { code: r.status, out: r.stdout, err: r.stderr };
};
const json = (r) => { try { return JSON.parse(r.out); } catch { return null; } };

// scan.mjs
{
  const s = json(run('scan.mjs', [fx('flawed'), '--tokens', path.join(fx('flawed'), 'tokens.css'), '--json', '--max', '100']));
  check(!!s, 'scan flawed: JSON output');
  if (s) {
    const ids = new Set(s.findings.map((f) => f.id));
    const missing = SCAN_IDS.filter((i) => !ids.has(i));
    check(!missing.length, `scan flawed: every scan rule fires${missing.length ? ' (missing ' + missing.join(' ') + ')' : ` (${SCAN_IDS.length} rules)`}`);
    check(s.fix > 0, 'scan flawed: fix findings exist');
  }
  const rs = run('scan.mjs', [fx('flawed'), '--tokens', path.join(fx('flawed'), 'tokens.css')]);
  check(rs.code === 1, 'scan flawed: exit code 1');
  const c = json(run('scan.mjs', [fx('clean'), '--json']));
  check(!!c && c.fix === 0, `scan clean: zero fix${c ? ` (${c.check} check)` : ''}`);
  check(run('scan.mjs', [fx('clean')]).code === 0, 'scan clean: exit code 0');
  const only = json(run('scan.mjs', [fx('flawed'), '--only', 'M2', '--json']));
  check(!!only && only.findings.length > 0 && only.findings.every((f) => f.id === 'M2'), 'scan: --only filters');
}

// pages.mjs
if (scanOnly) {
  console.log('skip  pages: --scan-only (browser cases not run)');
} else {
  const probe = run('pages.mjs', ['--serve', fx('clean'), '--widths', '1280', ...pwArgs, '--json', '--out', path.join(process.env.TMPDIR || '/tmp', 'loupe-check-selftest')]);
  if (probe.code === 2) {
    console.log('skip  pages: Playwright or Chromium not available (pass --playwright <node_modules dir>)');
  } else {
    const out = path.join(process.env.TMPDIR || '/tmp', 'loupe-check-selftest');
    const pages = (dir, extra = []) => json(run('pages.mjs', ['--serve', fx(dir), ...pwArgs, '--json', '--out', out, ...extra]));
    const ids = (j) => new Set(j.pages.flatMap((p) => p.findings.filter((f) => f.severity !== 'info').map((f) => f.id)));
    const s = pages('flawed');
    check(!!s, 'pages flawed: JSON output');
    if (s) {
      const got = ids(s);
      const missing = PAGE_IDS.filter((i) => !got.has(i));
      check(!missing.length, `pages flawed: every page rule fires${missing.length ? ' (missing ' + missing.join(' ') + ')' : ` (${PAGE_IDS.length} rules)`}`);
    }
    if (s) {
      const l = s.pages[0].lenses;
      check(!!l && fs.existsSync(l.grey) && fs.existsSync(l.blur) && /-grey\.png$/.test(l.grey) && /-blur\.png$/.test(l.blur), 'pages flawed: grey and blur lens shots exist');
    }
    {
      const out2 = out + '-nolenses';
      fs.rmSync(out2, { recursive: true, force: true });
      const n = json(run('pages.mjs', ['--serve', fx('clean'), ...pwArgs, '--json', '--widths', '1280', '--no-lenses', '--out', out2]));
      const files = fs.existsSync(out2) ? fs.readdirSync(out2) : [];
      check(!!n && files.some((f) => f.endsWith('.png')) && !files.some((f) => /-(grey|blur)\.png$/.test(f)) && !n.pages[0].lenses, 'pages: --no-lenses skips the lens shots');
    }
    const d = pages('flawed', ['--dark', '--widths', '1280']);
    check(!!d && ids(d).has('K9'), 'pages flawed: K9 fires in dark mode');
    for (const extra of [[], ['--dark'], ['--reduced-motion', '--zoom', '1.2']]) {
      const c = pages('clean', extra);
      check(!!c && c.fix === 0, `pages clean${extra.length ? ' ' + extra.join(' ') : ''}: zero fix${c ? ` (${c.check} check)` : ''}`);
    }
    check(run('pages.mjs', ['--serve', fx('flawed'), ...pwArgs, '--widths', '1280', '--out', out]).code === 1, 'pages flawed: exit code 1');
  }
}

console.log(fails.length ? `selftest: FAIL (${fails.length})` : 'selftest: PASS');
process.exit(fails.length ? 1 : 0);
