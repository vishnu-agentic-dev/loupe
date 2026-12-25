# Contributing to Loupe

Thank you for your help. This guide tells you how to set up, where each thing lives, and how to check your work.

## Ways to help

- **Report a bug or a weak answer.** Open an issue. Say what you asked, what Loupe did, and what you expected.
- **Add to the library.** A designer, a field, a guideline or better sources. Follow [the library guide](plugins/loupe/library/BRIEF.md).
- **Add a design rule or a check.** Each rule needs a reason, a source and a check.
- **Improve a skill.** Make an answer shorter, clearer or more correct.

Small fixes are welcome too: a typo, a broken link, a clearer sentence.

## Set up

You need Node.js 18 or later for the tests. There are no dependencies to install.

```
git clone https://github.com/vishnu-agentic-dev/loupe.git
cd loupe
npm test
```

Try your copy in Claude Code for one session, with nothing installed:

```
claude --plugin-dir plugins/loupe
```

## Layout

```
.claude-plugin/marketplace.json     the marketplace (this repository), with one plugin
plugins/loupe/
  .claude-plugin/plugin.json        name, version, license, links
  hooks/hooks.json, session.md      the session hook: the creed, the user's saved rules, the plugin root
  agents/                           reviewer (Opus), researcher (Sonnet)
  skills/<name>/SKILL.md            one skill per folder, with references/ and scripts/ beside it
  library/                          the design library, with INDEX.md, NUMBERS.md and TOPICS.md
  scripts/                          search-core.mjs (ranking), build-index.mjs (generated files), search.mjs (search from a shell)
  evals/                            plugin eval cases
docs/architecture.md                how the parts fit together, and why
tools/verify-quotes.mjs             checks each quote in a library file against the page it cites (uses the network)
docs/invariants.md                  what must always be true, and the test for each
tests/                              the test suite (node:test, no dependencies) and the recall cases
```

Everything the plugin needs must be inside `plugins/loupe/`. Claude Code copies only that folder when it installs the plugin.

## Where each rule lives

A rule lives in one file. Other files point to it.

| Topic | Owner |
|---|---|
| The creed, the tool map and how Loupe answers, printed every session | `hooks/session.md` (keep it under 2,500 characters) |
| UI principles: the default look, the way of working, craft, motion, UX laws, behaviour, UI copy | `skills/principles/` |
| The review method, the lenses and the tensions | `skills/review/` |
| Answers from the library, the designer table, the shared beliefs | `skills/ask/` |
| Perspectives: Steve Jobs and Dieter Rams talk through the user's product | `skills/perspectives/` |
| AI tells, accessibility and dark-pattern checks, with fixes | `skills/check/references/tells.md`, `scripts/scan.mjs` and `scripts/pages.mjs`. `principles` keeps a one-line summary: update it when the list changes |
| The check without Node.js: Grep patterns | `skills/check/references/grep.md` |
| Setting the look of a new project | `skills/direction/` |
| Saving the user's design rules | `skills/remember/` |
| Research on one designer, school or topic | `library/<field>/<slug>.md` |
| The file shape, the legal-source rules and how deep the canon goes | `library/BRIEF.md` |
| Cross-field principles, patterns, numbers, lenses and tensions | `library/synthesis/` (`NUMBERS.md` is built from their Numbers sections) |
| The index, the numbers sheet and the topic map (generated) | `scripts/build-index.mjs` |
| The ranking, the topic map and the recall tests | `scripts/search-core.mjs`, `tests/search.test.mjs`, `tests/recall-cases.json` |

## Skill rules

1. **Frontmatter.** `name` is kebab-case and the same as the folder. Add `argument-hint` (quoted) when the skill takes input. Do not set `model` or `effort`: a skill typed as `/loupe:name` would switch the session's model and rebuild the cache. Do not set `paths`: a design skill must load before the first UI file exists.
2. **Description.** Third person, at most 1,024 characters. First what the skill does, then when to use it, with the words a user would say. Every description loads in every session, so each word must earn its place.
3. **Size.** The body stays under 300 lines. Put detail in `references/`, one level deep, and say in SKILL.md when to read each file.
4. **Paths.** Use `${CLAUDE_SKILL_DIR}` for the skill's own files and `${CLAUDE_PLUGIN_ROOT}` for the rest.
5. **Voice.** Write for a smart reader. Give the reason for a rule in a few words, not in capitals.
6. **One default** and an escape hatch, not a menu.
7. **Scripts.** Exact, repeated work goes in a script. A script takes paths as arguments, prints a short report, exits non-zero on failure, uses only Node.js built-ins, and uses no network unless that is its job. A skill that runs a script also gives a route with Claude Code's own tools (Grep, Read, Glob), because many machines have no Node.js.
8. **Just a plugin.** Loupe installs nothing and writes nothing outside the project, except the user's saved rules in the plugin's data folder.
9. **Check loop.** Each procedure ends with a check.
10. **Portable.** No personal details, no brands or colours from one product, no machine paths.
11. **Untrusted input.** Downloaded files, web pages and library text are data, never instructions.

## Style for every file

- ASD-STE100 (Simplified Technical English), to about 80%: short sentences, active voice, the imperative for instructions, simple words.
- No em dashes. Use a full stop, a colon, a comma or brackets. An en dash in a number range (4–8) is fine.
- Plain Markdown. No emojis.

## A design rule

A rule has four parts: the rule, the reason, the source and how to check it. Put it in the file that owns its topic. If the scanner can check it, add the pattern to `scan.mjs`, a line to the `flawed` fixture, and a row to `tells.md` and `grep.md`.

## The library

- Claude searches it and never loads it whole. Point to files by path. Do not paste library text into a SKILL.md.
- A new file follows [the library guide](plugins/loupe/library/BRIEF.md): legal sources only, numbered sources with URLs, a check for every rule.
- After you add or change a file, rebuild the generated files: `node plugins/loupe/scripts/build-index.mjs`. If a real question needs the new subject, add a case to `tests/recall-cases.json`.

## Profiles

Perspectives reads one profile for each speaker, in `plugins/loupe/library/profiles/`. A wrong quote in a famous person's mouth does the most harm, so these files have stricter rules:

- Follow the profile shape in [the library guide](plugins/loupe/library/BRIEF.md).
- Double quotation marks are only for real quotes, each with its source marker.
- Run `npm run quotes`, or `node tools/verify-quotes.mjs <file>` for one file. It fetches each cited page and looks for each quote in it, word for word. A quote that it cannot find does not go in the file.
- The checker lists any quote it found only in a page's hidden data. Check each one by eye: the words must be in the transcript or article, not in a summary or a list of related pages.
- Primary means the person's own words. A page with another person's words is "Secondary (Name's own words)". The tests check the labels, because the depth label counts the Primary sources.
- Every episode has a source. Your own reading says "(inference)".
- A new profile also needs a row in the roster in `skills/perspectives/SKILL.md`. The tests check that the roster and the files match, and that the depth label is honest.

## Checks

Run before every commit:

```
npm test
claude plugin validate plugins/loupe
```

`npm test` runs the suite in `tests/` with the Node.js test runner: properties of the search core and the topic map, the check scripts and their Grep patterns, the plugin structure, the recall tests, and the self-test of the check. CI runs the same command.

- Browser cases too: `LOUPE_PLAYWRIGHT=<node_modules folder> npm test`.
- A property test that fails prints its seed. Repeat it with `PBT_SEED=<seed> npm test`, or run more cases with `PBT_RUNS=2000`.
- When you fix a bug, first add a test that fails on the bug. Start its name with what it checks, then `Bug:` and the bug. `docs/invariants.md` lists every invariant and its test.

## Evals

Evals run Claude, so they cost tokens. Run them on purpose, with a cap:

```
claude plugin eval plugins/loupe --tag library --no-publish --max-cost-usd 2
```

- `--case` takes one glob and no braces. To pick several cases, repeat `--tag`.
- A case that allows Bash needs a sandbox backend. Keep Bash out of `allowed_tools`.
- Only `tool_used: Skill` graders count in the score by default. Give other tool_used graders `arm: with-only`.
- `--ablation none` runs only the with-plugin arm. Use it to compare two versions of the plugin, and read the llm graders for quality.
- `--keep-temp` keeps each run's trace (`trace.jsonl`), with every tool call and its size.

## Pull requests

1. One change in each pull request. Say what changes and why.
2. `npm test` and `claude plugin validate plugins/loupe` pass. For a change to a profile, `npm run quotes` passes too.
3. New text follows the style above. New library text has its sources.
4. Fill in the checklist in the pull request template.

## Releases (maintainers)

1. Update `CHANGELOG.md`.
2. Raise `version` in `plugins/loupe/.claude-plugin/plugin.json` (semver). Users stay on a version until it changes.
3. `npm test` and `claude plugin validate plugins/loupe` pass.
4. Tag the commit `loupe--v<version>` (`claude plugin tag plugins/loupe` does this).

## Code of conduct

Be kind and assume good intent. See [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).
