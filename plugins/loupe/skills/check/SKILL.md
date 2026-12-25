---
name: check
description: Checks UI work for AI tells, accessibility gaps and dishonest patterns, and fixes them. A static scan finds the patterns in the code (Inter, Lucide, gradient text, glass, cream backgrounds, eyebrow labels, middle dots, em dashes, transition all, fade-in on scroll, no reduced motion, blocked zoom, click handlers on divs, dark patterns, AI copy, pie and gauge charts, and more). A browser pass checks the real pages (overflow, broken words, contrast, heading order, tap targets, labels, cards in cards, icon-card grids, missing alt text and page language, unnamed buttons) and takes screenshots. Then Claude looks at each screen, fixes what it finds and checks again. Use it before you call any UI work done, after a redesign, before a demo or a release, or when the user says "audit", "does this look AI", "check the UI", "AI slop", "polish pass" or "review the design".
argument-hint: [source folder] [app URL or static folder] [routes]
---

# Check

Three layers, cheapest first:

1. **Scan** the code for tells (`scripts/scan.mjs`).
2. **Check the pages** in a real browser and take screenshots (`scripts/pages.mjs`).
3. **Look** at every screenshot yourself. Scripts cannot judge hierarchy, clutter or taste.

The full list of tells, with fixes, is in `references/tells.md`. Each finding names its ID there (C1, Y3, K5 ...).

The scripts need Node 18 or later. Without Node, do the scan with the Grep tool and `references/grep.md`. In place of the page check, use screenshots that the user gives, or read the markup yourself.

## Steps

### 1. Scan the code

```
node "${CLAUDE_SKILL_DIR}/scripts/scan.mjs" <source folder> [--tokens <tokens file>]
```

- `fix` is a clear tell. `check` needs your judgement.
- Add `--tokens <file>` when the project keeps its colours in one tokens file. Then raw colours elsewhere are reported (K10).
- Other options: `--only C1,M2`, `--skip Y4`, `--ignore <glob>`, `--max 8`, `--json`.
- Without Node, run each pattern in `references/grep.md` with the Grep tool. A hit is a candidate: judge it before you report it.

### 2. Check the pages

Start the app the way the project does, then:

```
node "${CLAUDE_SKILL_DIR}/scripts/pages.mjs" --base http://127.0.0.1:<port> --routes / /settings --out <screenshot folder>
```

- For a static folder, use `--serve <folder>` instead of `--base`.
- Besides the normal screenshot, each page view gets a grey shot (`-grey.png`) and a blur shot (`-blur.png`). Add `--no-lenses` to skip them.
- Widths default to 390 and 1280. Add `--dark` if the product has a dark mode, `--zoom 1.2` for large text, and `--reduced-motion`.
- List every route of the main journey, plus the screens you changed. Use `--routes-file` for long lists.
- Besides the tells, it reports console and page errors (ERR, fix) and failed requests (NET, check).
- If Playwright is missing, see "Playwright" below.

### 3. Look at every screen

Open each screenshot (it is an image, so read the PNG). For each screen, ask:

- Is there one clear main action? Does the eye land on the right thing first?
- Look at the grey shot (K12): does the reading order still hold without colour?
- Look at the blur shot (L10): does the main action still stand out?
- Is there clutter: boxes, labels, icons or text that do not help?
- Do the surfaces, corners and spacing follow one system? Does anything look slapped on top?
- Are the type sizes few, and does each text fit and wrap well, in every language?
- Do the "look" rows of `references/tells.md` hold: honest states, clear disabled buttons, empty states that teach?
- Does it match DESIGN.md, if the project has one?

### 4. Fix

- Fix the cause in the code. Do not weaken a check to make a finding go away.
- If the brief asks for a tell on purpose, keep it and mark it: a comment with `loupe-allow <ID> <reason>` on the same line or the line above.
- Follow loupe:principles for each fix.

### 5. Check again

Run the scan and the page check again. Look at the changed screens again. Repeat until there is no `fix` finding and each `check` finding is fixed or explained.

### 6. Report

Use this form, with no intro and no recap:

```
**Verdict:** clean, fixed, or needs your call. One line.
| Found | Fixed | Kept on purpose, and why |
**See it:** <the click path or the screenshot folder>
```

## Playwright

The page check needs Playwright and Chromium. The plugin installs nothing. The script uses a Playwright that is already there: it looks in the project, its parent folders, `$LOUPE_PLAYWRIGHT` and the global npm folder. To use a folder that the user names, add `--playwright <node_modules folder>`.

If the script finds no Playwright, or Chromium does not start, it exits with code 2. Do not install anything. Scan the code, ask the user for screenshots of the main screens, and look at them as in step 3.

## Scope and routing

- In a big app, check the main journey and the changed screens first. Then the rest.
- The scripts are cheap: run them yourself.
- Keep the looking and the fixing in the main session: they need design judgement.

## Limits

The scan reads code line by line, so it misses a tell split across lines, and it reads literal colours only (no Tailwind colour names or `var()`). The layout checks (L1, L2, K5) are heuristics. Treat a clean report as a floor, not as proof of good design.

## Test the scripts

After a change to a script: `node "${CLAUDE_SKILL_DIR}/scripts/selftest.mjs" [--playwright <node_modules folder>]`. It runs both scripts on `fixtures/flawed` (every rule must fire) and `fixtures/clean` (nothing may fire). Add `--scan-only` to skip the browser cases.
