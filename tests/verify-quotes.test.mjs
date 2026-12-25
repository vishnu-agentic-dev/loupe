// Offline tests for tools/verify-quotes.mjs: the matcher, the parser and a full check from a local cache.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { norm, findQuote, findQuoteLoose, parseFile, htmlToText, cacheKey, verifyFile, pdfToText, cleanUrl } from '../tools/verify-quotes.mjs';

const SRC = norm('Some people think design means how it looks. But of course, if you dig deeper, it\u2019s really how it works.');

test('quote checker: the words count, and case, punctuation and curly quotes do not', () => {
  assert.ok(findQuote('some people think design means how it looks', SRC));
  assert.ok(findQuote("But of course, if you dig deeper, it's really how it works", SRC));
  assert.ok(findQuote('BUT OF COURSE IF YOU DIG DEEPER', SRC));
  assert.ok(!findQuote('design means how it feels', SRC), 'a changed word fails');
  assert.ok(!findQuote('people think that design means', SRC), 'an added word fails');
});

test('quote checker: "..." marks a cut and the parts keep their order; [brackets] are skipped', () => {
  assert.ok(findQuote('Some people think ... how it works', SRC));
  assert.ok(findQuote('Some people think\u2026how it works', SRC));
  assert.ok(!findQuote('how it works ... Some people think', SRC), 'parts out of order fail');
  assert.ok(findQuote('if you dig deeper, [design is] really how it works', SRC));
});

test('quote checker: a match must start and end on word edges', () => {
  assert.ok(!findQuote('art', norm('the start of it')));
  assert.ok(findQuote('start', norm('the start of it')));
});

test('quote checker: the loose match ignores spaces, but only for parts of 12 or more letters', () => {
  const pdfLike = norm('Some people thinkdesign means how it lo oks.');
  assert.ok(!findQuote('people think design means how it looks', pdfLike));
  assert.ok(findQuoteLoose('people think design means how it looks', pdfLike));
  assert.ok(!findQuoteLoose('it looks', pdfLike), 'short parts never match loosely');
});

test('quote checker: the parser finds quotes, their markers and the numbered sources', () => {
  const md = [
    '# X',
    '- **Theme:** "First quote here" [1] (a talk, 1990).',
    '- "Two marks" [1][2] and "comma marks" [1, 2].',
    '- "Unmarked words"',
    '- Bold: **"bold quote"** [2]',
    '    "indented code is skipped"',
    '',
    '## Sources',
    '1. https://example.com/a : A page. Primary.',
    '2. https://example.com/b. Secondary.',
    '3. A book with no URL.',
  ].join('\n');
  const { sources, quotes } = parseFile(md);
  assert.deepEqual(quotes.map((q) => [q.text, q.marks]), [
    ['First quote here', [1]], ['Two marks', [1, 2]], ['comma marks', [1, 2]], ['Unmarked words', []], ['bold quote', [2]],
  ]);
  assert.equal(sources.get(1), 'https://example.com/a');
  assert.equal(sources.get(2), 'https://example.com/b');
  assert.equal(sources.get(3), null);
});

test('quote checker: HTML becomes text; script data counts only as a second try', () => {
  const { visible, wide } = htmlToText('<p>It&rsquo;s <b>really</b> how&nbsp;it works</p><script>var t = "hidden \\u0074ext";</script>');
  assert.ok(findQuote("it's really how it works", norm(visible)));
  assert.ok(!norm(visible).includes('hidden'));
  assert.ok(norm(wide).includes('hidden text'));
});

test('quote checker: a full offline check reports found, missing, unmarked and unreadable quotes', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'loupe-vq-'));
  const cache = path.join(dir, 'cache');
  fs.mkdirSync(cache);
  const url = 'https://example.com/interview';
  fs.writeFileSync(path.join(cache, `${cacheKey(url)}.bin`), '<html><body><p>Good design is as little design as possible.</p></body></html>');
  fs.writeFileSync(path.join(cache, `${cacheKey(url)}.json`), JSON.stringify({ url, status: 200, type: 'text/html' }));
  const file = path.join(dir, 'voice.md');
  fs.writeFileSync(file, [
    '# Someone',
    '- "Good design is as little design as possible" [1].',
    '- "Less is more" [1].',
    '- "No marker here".',
    '- "From an uncached page" [2].',
    '',
    '## Sources',
    `1. ${url} : An interview. Primary.`,
    '2. https://example.com/not-cached : Another page. Secondary.',
  ].join('\n'));
  const r = await verifyFile(file, { cache, offline: true });
  assert.deepEqual(r.quotes.map((q) => q.status), ['ok', 'missing', 'unmarked', 'unreadable']);
  fs.rmSync(dir, { recursive: true, force: true });
});

test('quote checker: a source URL keeps a closing parenthesis it opened, and loses trailing punctuation', () => {
  assert.equal(cleanUrl('https://en.wikipedia.org/wiki/Jakob_Nielsen_(usability_consultant)'), 'https://en.wikipedia.org/wiki/Jakob_Nielsen_(usability_consultant)');
  assert.equal(cleanUrl('https://en.wikipedia.org/wiki/Jakob_Nielsen_(usability_consultant).'), 'https://en.wikipedia.org/wiki/Jakob_Nielsen_(usability_consultant)');
  assert.equal(cleanUrl('https://example.com/page).'), 'https://example.com/page');
  assert.equal(cleanUrl('https://example.com/page,'), 'https://example.com/page');
});

test('quote checker: PDF text comes out fast, also from deep dictionaries, nested parentheses and broken arrays', () => {
  const content = [
    'BT /F1 12 Tf [(Hello \\(escaped\\) and (nested) world) -250 (again)] TJ ET',
    'BT (Second line) Tj ET',
    // A broken array: the old pattern tried every way to split these digit runs and never finished.
    '[' + Array(40).fill('1234567890.123').join(' ') + ' x] TJ',
  ].join('\n');
  const pdf = `%PDF-1.4\n1 0 obj\n<< /Length ${content.length} /DecodeParms << /A << /B << /C 1 >> >> >> >>\nstream\n${content}\nendstream\nendobj\n%%EOF\n`;
  const t0 = Date.now();
  const text = norm(pdfToText(Buffer.from(pdf, 'latin1')));
  assert.ok(Date.now() - t0 < 2000, 'no long backtracking');
  assert.ok(findQuote('Hello (escaped) and (nested) world again', text), text);
  assert.ok(findQuote('Second line', text), text);
});
