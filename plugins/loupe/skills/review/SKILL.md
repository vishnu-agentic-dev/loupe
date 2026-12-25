---
name: review
description: Reviews a UI and ranks what to fix, with evidence, the principle behind each fix and its source. Works from a URL, screenshots or the code. It frames who the screen is for and its one job, takes a five-second first read, applies lenses from the design canon (Rams, Norman, Nielsen, the Apple HIG, Tufte and more), runs loupe:check when it has code or a URL, and cites the design library. Then it can apply the fixes and check again. Use it when the user asks "is this good?", "critique this", "review the design" or "the UX", "what is wrong with this screen", "how do I make it better", "make it feel like Apple" or "what would Rams do here", or shares a screenshot for feedback. To build UI, use loupe:principles. For the checks and fixes alone, use loupe:check.
argument-hint: "[url, screenshot or folder] [who it is for and its one job]"
---

# Review

Judge the screen the way a first-time user meets it and the way the best designers would. Rank the fixes by harm to the user, not by taste.

## 1. Frame

- Read the project's design file first, if it has one (`DESIGN.md`, `docs/design.md` or a tokens file), and the user's design rules from the Loupe session note. They are the brief. Judge against them, not against a house style.
- Write one line: who uses it, where (device, distance, light, motion, language, network), and the one job of this screen. Infer it from the product, the code or the copy. Ask only when you cannot infer it and the answer changes the verdict.

## 2. Get evidence

- **A URL or a running app:** take screenshots with the page script of loupe:check. It saves 390 px and 1280 px shots, plus a grey shot and a blur shot of each view. Keep the shots out of the project:

  ```
  node "${CLAUDE_PLUGIN_ROOT}/skills/check/scripts/pages.mjs" --base <url> --routes / <more routes> --out <temp folder>
  ```

  The script needs Node and Playwright. If either is missing, install nothing: ask the user for screenshots, or review from the code.
- **Screenshots from the user:** use them as they are. Ask for the missing widths or states only if a finding depends on them.
- **Code only:** run `node "${CLAUDE_PLUGIN_ROOT}/skills/check/scripts/scan.mjs" <folder>` (without Node, Grep with the patterns in `${CLAUDE_PLUGIN_ROOT}/skills/check/references/grep.md`) and read the main screen's markup and styles. Say that the review comes from the code, not from the rendered screen.
- **A new main screen, a redesign or a release:** also ask loupe:reviewer for an independent read. Give it the screenshots or the URL, the audience and the one job. Do not give it your reasoning. Merge its findings with yours, and say where you agree.

## 3. First read

Look at each screen for five seconds before you analyse it. Write down what it seems to be for, where the eye lands first, second and third, and what a first-time user would do next. If that does not match the one job, it is the first finding.

## 4. Lenses

Choose two or three lenses from `references/lenses.md` (its first section says which lens fits which work). With no better reason, use Rams's ten principles, then Norman's two gulfs. Whatever the lenses, always check:

- **Hierarchy:** one main action, clear scale contrast, few alignment edges, one spacing rhythm.
- **Clarity:** words in the user's terms, controls that look like what they do, visible state.
- **Honesty:** the real state shows; no pressure, guilt or tricks; "no" costs what "yes" costs.
- **Attention:** what interrupts the user, and whether they chose it.
- **Access:** text contrast at least 4.5:1, targets at least 44 px (about 1 cm on screens used in motion or at a glance), visible focus, works by keyboard and at 200% text.
- **Every state:** empty, loading, error, long text, small width.
- **AI features:** the user directs, sees, corrects and approves. Output is a draft with its fix beside it. Nothing is sent, paid or deleted on its own.

## 5. Ground each finding

- Name the principle behind each finding and where it comes from. Get numbers and sources from the design library: Grep `${CLAUDE_PLUGIN_ROOT}/library/NUMBERS.md` for values and `${CLAUDE_PLUGIN_ROOT}/library/TOPICS.md` for sections (its header says how). Cite as `library/<path>`. Never invent a number.
- When two principles pull apart (dense or sparse, familiar or new, a tool or a loved object), read `references/tensions.md`. Say which side you took and why.

## 6. Write the review

```
**Verdict:** ship, fix first, or rethink. One sentence why.
**Frame:** who, where, the one job. Evidence: screenshots at 390 and 1280 px, or code only.
**First read:** what it seems to be for, and the eye path.
**Fix, ranked by harm to the user** (at most 7):
1. **<The problem in a few words>**
   - Evidence: <screenshot and area, or file:line>
   - Why: <lens or principle> (<source>)
   - Fix: <the smallest concrete change>
   - Check: <how to see that it is fixed>
**Keep:** what works and must survive the fixes. One line.
**Remove:** one thing to take away. One line.
**Lenses used:** <names>.
```

- Each label holds a few words or one short sentence. No paragraphs, no intro and no recap.

- Every finding has evidence. Never "feels off", "make it pop" or "more modern".
- Prefer a fix that removes something to one that adds something.
- Mark preferences as "could". Keep "must" for harm to the user.
- Do not soften a finding because the work was hard.

## 7. Improve

When the user asks for it, or approves the review:

1. Apply the fixes in rank order. Follow loupe:principles and the project's design file.
2. Run loupe:check on the changed code and screens.
3. Take new screenshots and compare them with the first ones.
4. Report what changed and what is left, with the screenshot paths.

## Check

- Each finding has evidence, a principle with its source, a fix and a check.
- The numbers come from the library or the project, never from memory.
- The verdict follows from the findings.
