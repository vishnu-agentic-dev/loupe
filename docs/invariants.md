# Invariants

What must always be true in Loupe, how each fact is established, and the test that keeps it true. `npm test` runs every test named here.

How each fact is established:

- **Proof**: an argument from the code, written here.
- **Exhaustive**: a test checks every case of a finite domain, for example every word of the library or every small file. For that domain, this is a proof by machine.
- **Property**: a test checks many random cases from a seeded generator, and shrinks a failure to a small case (`tests/pbt.mjs`). In total, 14 properties check 8,422 cases on each run.
- **Data**: a test checks the real library on each run.

"Counterexample" names what was false before the fix. No theorem prover is used: none is installed, and the repository has no dependencies.

## Search terms (`scripts/search-core.mjs`)

**S1. The stemmer is idempotent: stem(stem(w)) = stem(w).**
Proof: `stem` applies `step` until the word stops changing. Each step that changes a word makes it shorter (by 1 to 4 characters), so the loop ends. The result is a fixed point of `step`, so a second `stem` returns it unchanged.
Exhaustive on the 21,707 words of the library, and a property on 2,000 random strings.
Counterexample: 616 words, for example settings, setting, set.

**S2. A word and its plural give the same term.** For every w in [a-z]{3,} that does not end in s, ie, xe, sse, che, she or zze: stem(w + "s") = stem(w).
Proof: w + "s" has at least 4 letters and no digit. The "ies" step needs w to end in "ie", and the "es" step needs w to end in sse, xe, che, she or zze, so neither applies. The next step drops the final s and gives w. From there, stem continues exactly as stem(w) does.
Exhaustive on the library words in the domain, and a property on 3,000 random words. Outside the domain by design: movie, cookie, axe.
Counterexample: 618 pairs such as type and types, rule and rules, menu and menus.

**S3. A word with a digit keeps its value.** Proof: `step` returns such a word unchanged. Property on 1,000 words.
Counterexample: "100" became "10", "11" became "1" and "ms" became "m", so "100 ms" matched "10 mm".

**S4. Every term has at least 2 characters.** Proof: tokens under 2 characters are dropped before stemming. Words under 4 letters are not changed. Every step leaves at least 2 characters (the shortest results come from the "es", "s" and doubled-letter steps, which keep 2).
Exhaustive on the library words, and a property on 1,000 strings.
Counterexample: "ing" gave "", "ring" gave "r", "lies" gave "".

**S5. A search for a word finds every section that contains the word.**
Proof: the query terms contain the terms of the user's own words, because a synonym is added and never replaces a word. A section that contains the word contains its terms. A shared term adds a positive amount (R1 below) and no term subtracts, so the score is positive.
Exhaustive for the 22 words with synonyms over all 2,645 sections, and a property on 300 random section and word pairs.
Counterexample: "font" did not find 95 of the 108 sections that say "font" ("copy" 120 of 145, "chart" 58 of 63).

## Ranking

**R1. A hit has a positive score if and only if it shares a term with the query.**
Proof: idf = ln(1 + (N - n + 0.5) / (n + 0.5)) is positive because 1 <= n <= N. The term-frequency part f(k1 + 1) / (f + k1(1 - b + b len / avg)) is positive for f >= 1, k1 = 2, b = 0.75 and len >= 0. If no section has any term, there are no postings, so there is no division by a zero mean length.
Property: 300 random searches (with R3).

**R2. Rankings are total orders, so search is deterministic.** Proof: every sort orders by score, then by the section's place in the library, which is unique. Property: the same results from two index builds.

**R3. Hits are best first, unique, at most `top`, real `.md` files, and inside the field when a field is given.** Property: 300 searches with 1 to 3 queries, both modes and random fields.

**R4. In files mode, best section <= file score <= 1.75 x best section.**
Proof: the file score is s1 + 0.5 s2 + 0.25 s3 with s1 >= s2 >= s3 > 0.
Property on 150 queries. A test on a small library checks that a file with three matching sections ranks above a file with one stronger section. This is the fix for "run user interviews to decide what to build".

**R5. The order of several queries does not change the hits.**
Proof: each hit keeps the multiset of its ranks, which does not depend on the order. The shown section is the one with the smallest (rank, place in the library). The ranks are added in a fixed order, so the floating-point sum is the same. The final sort is a total order (R2). The list of query terms keeps the order of the words, so it is equal as a set.
Property on 200 sets of 2 to 4 queries.
Counterexample: the order of the queries could change the order of ties and which section of a file was shown. The test fails on the code before the fix.

**R6. Fusion: each score is at most n / 61 for n queries, and a repeated query keeps the order of the single query.** Proof: a rank r adds 1 / (61 + r) <= 1/61. Two equal lists give 2 / (61 + r), which falls as r grows. Property on 150 queries.

**R7. A field filter keeps the global ranking.** Proof: idf and the mean length are computed over the whole library, so a filter only removes hits. Property on 100 queries and fields.

**R8. The reported lines are the real lines of the file.** The heading line holds the heading, and each quoted line is the file's line (cut at 220 characters). Property on 150 searches.

## The topic map (`library/TOPICS.md`)

The ranking ships as a file, so Claude can search the library with Grep and Read alone. Each line holds a word stem and the best sections for it, as `path:first-last`.

**T1. Each range is one real section.** It starts at line 1 or at a `##` heading, ends before the next `##` heading, and stays inside the file. Data: every reference in the file, on each run.

**T2. The map is the ranking.** Each line lists the first five sections, other than Sources and Go deeper, that `search` returns for its key. Proof: `build-index.mjs` writes the file from `search`, and the plugin test runs `build-index.mjs --check`, so a stale map fails.

**T3. The Grep route finds the expected file in the top 10 for at least 90% of the real questions, and docs/architecture.md states the measured value.** Data: 33 of 36 today. The test takes the stems of each question, looks up their lines and fuses them by reciprocal rank, as the skills tell Claude to do.

**T4. Data: every `##` heading is unique in its file, and no `###` comes before the first `##`.** The ranges and the section names in answers rely on it. True for the library today; the test keeps it true.

## Check scripts (`skills/check/scripts/`)

**A1. The scan output is the same on every run and in every locale.**
Proof: findings are sorted by severity, rule, file (by code point) and line, and the sort is stable.
Test: a project with the names zeta.css, ärm.css, Index.css and index.scss gives the same order under C, en_US, sv_SE and tr_TR.
Counterexample: files were compared with `localeCompare`, so Swedish put ärm.css last and Turkish put Index before index.

**A2. `--only S` keeps exactly the findings of the rules in S, and `--skip S` drops exactly those.** Proof: the only places that add a finding check the rule first, and no rule reads the findings of another. Property on 10 random sets.

**A3. A `loupe-allow` comment hides its rule on its own line and the next, and changes nothing else.** Property on 12 random findings.

**A4. The self-test checks every rule id that the scripts can report, and tells.md has a row for each.** Exhaustive over the ids: 58 scan rules, 21 page rules, and K9 (the dark-mode case of K8).

**A5. Each Grep pattern of the check's route without Node finds its rule on the flawed fixture and nothing on the clean one, and reads the same in JavaScript and ripgrep.** Data and syntax checks over the 56 rows of `references/grep.md`: no lookaround, no backreferences, no inline flags, no bare `{`; the rows cover at least 45 scan rules. The table was broken on purpose in 13 ways, and each break failed the test. Every pattern also ran through ripgrep 14.1.1, with the same lines found as in JavaScript.

## Plugin and process

These come from bugs fixed while the plugin was built.

| Invariant | Test in `tests/plugin.test.mjs` |
|---|---|
| Every `${CLAUDE_PLUGIN_ROOT}` and `${CLAUDE_SKILL_DIR}` path exists | stale paths after renames |
| The session hook exits 0, and adds saved rules only when there are some | rules.md missing |
| No em dashes, no machine paths | style |
| No email addresses except example and noreply ones | privacy |
| `INDEX.md`, `NUMBERS.md` and `TOPICS.md` are current, their header paths exist, at most 6 known tags a file | tag noise, stale header |
| The numbers in README and architecture.md match the code and the library, including the measured recall | "222 files" was ambiguous |
| Eval graders name real skills; no case allows Bash; tool graders other than Skill score the plugin arm only | renamed skills, refused Bash, scored baselines |
| Just a plugin: no `.mcp.json`, no install step in any skill, agent or hook, and every file that runs a Node script says what to do without Node | no node, no search |

## Profiles (`library/profiles/`)

A wrong quote in a famous person's mouth does the most harm, so the profiles have their own checks.

| Invariant | Where it is checked |
|---|---|
| Each profile has the sections of the profile shape in `library/BRIEF.md`, in order, and its canon summary exists | `tests/profiles.test.mjs` |
| Each quote has a source marker, each marker points to a numbered source with a URL, and each source says Primary or Secondary | `tests/profiles.test.mjs` |
| A "deep" or "standard" label meets its thresholds (sources, primary sources, checked quotes, critiques) | `tests/profiles.test.mjs` |
| A source labelled Primary holds the person's own words; a page with another person's words says "Secondary (Name's own words)" | `tests/profiles.test.mjs` |
| The Perspectives roster lists exactly the profiles, and the README gives their number | `tests/profiles.test.mjs` |
| The quote matcher: words count; case, punctuation and accents do not; "..." keeps the order of the parts; a match starts and ends on word edges | `tests/verify-quotes.test.mjs` |
| PDF text comes out in linear time (no input makes the patterns backtrack for long), from dictionaries of any depth; a source URL keeps a closing parenthesis it opened | `tests/verify-quotes.test.mjs` |
| Each quote is on the page it cites, word for word | `npm run quotes` (uses the network, so it runs before a release, not in CI) |

## How the tests were checked

- **Against the old code.** The new tests ran on the code before these fixes (with a shim that exports its internals). The 12 tests for the bugs found here fail there.
- **Mutation check.** Each of 15 bugs fixed earlier was put back into a copy of the code, one at a time. Each one made its test fail. At first two did not: the INDEX header test matched too few paths, and one file test missed a case. Both tests were made stronger.

## Limits

- Recall is measured on 36 questions, and k1 = 2.0 was chosen on them (the best of five common settings). On 189 known-item questions (the first sentence of each file), k1 = 2.0 costs 3 places at rank 3 and none at rank 10.
- The browser checks of `pages.mjs` run inside Chromium, where Node's coverage cannot see them. Only the self-test cases check them (`LOUPE_PLAYWRIGHT=<folder> npm test`).
