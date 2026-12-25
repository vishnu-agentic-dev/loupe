# Review lenses

A lens is a set of questions from one designer or one school. Use two or three lenses in a review, not all of them. Each question has a check that you can do on the screen, the code or a screenshot.

Paths that start with `library/` are under the plugin root.

## Contents

1. Which lens when
2. Rams: the ten principles
3. Jobs: focus
4. Ive: care and inevitability
5. Apple HIG: the eight principles
6. Vignelli: meaning, consistency, understanding
7. Grid and type: Müller-Brockmann and Bringhurst
8. Norman: the two gulfs
9. Nielsen, Krug, Raskin and Tognazzini: use
10. Tufte and Victor: information
11. Alexander: the whole
12. Hara, Maeda and Japanese aesthetics: emptiness
13. How to write the review

## 1. Which lens when

| Work | Lenses |
|---|---|
| Any review, last pass before done | Rams, then Norman |
| A new product, or its scope | Jobs, Apple HIG |
| Visual polish, a screen that looks "almost right" | Vignelli, grid and type, Ive |
| Flows, forms, settings, errors | Norman; Nielsen, Krug, Raskin and Tognazzini |
| Dashboards, tables, charts, search results | Tufte and Victor |
| A landing page, or a screen that feels busy or cold | Alexander; Hara, Maeda and Japanese aesthetics |

More lenses, with checks, are in section 4 of each library synthesis. Use them when the work is about:

| Work | Lens set | File |
|---|---|---|
| The cost of a flow in seconds, thinking steps, hand moves | Cost of the path (Card, Moran and Newell; Fitts; Hick; Tesler) | `library/synthesis/d1-foundations.md` |
| Alerts, notifications, status, ambient screens | Attention and periphery (Weiser, Case, Simon) | `library/synthesis/d1-foundations.md` |
| Dense screens, memory load, grouping, pop-out | Perceptual load (Cowan, Gestalt, Ware) | `library/synthesis/d1-foundations.md` |
| Onboarding and long journeys, peaks and ends | The episode (Kahneman, Laurel) | `library/synthesis/d1-foundations.md` |
| Type at small sizes, dark mode, scripts other than Latin, right-to-left | Type at the pixel; scripts and direction | `library/synthesis/d2-visual.md` |
| Charts, dashboards, maps, wayfinding, light and tone | Channel and context; wayfinding; light | `library/synthesis/d2-visual.md` |
| Gestures, motion, game feel, thumbs, sound, haptics, voice, glance | Fluid feel; motion purpose; oil and juice; hands and thumbs | `library/synthesis/d3-interaction.md` |
| Services, forms, refusals, copy and naming, accessibility, automation | Service; words; mismatch; non-visual; automation | `library/synthesis/d4-practice.md` |
| AI and voice features: trust, risk, correction, autonomy | Lenses A to F | `library/synthesis/d5-ai.md` |

## 2. Rams: the ten principles

Source: Rams's own 1993 text. Read `library/c1-product/dieter-rams.md`.

1. **Innovative.** Does it use what the technology allows to make the task better, not only different? Check: name the gain over the usual pattern in one line, or use the usual pattern.
2. **Useful.** Does every element serve the task, including the quiet needs (trust, calm)? Check: remove each element in turn. Keep it only if a task breaks.
3. **Aesthetic.** Is it in proportion, calm and well made, so people can live with it every day? Check: squint at the screenshot. The weight sits where the content is, not in the frame.
4. **Understandable.** Does it explain itself? Check: a new user does the main task with no tour, tooltip or help text.
5. **Unobtrusive.** Does the content lead while the chrome steps back? Check: count the elements that are not content or controls. Each has a job.
6. **Honest.** Does it claim no more than it does? Check: every badge, progress bar and promise is true. No fake urgency or fake scarcity.
7. **Long-lasting.** Will it look right in five years? Check: list the effects that belong to this year (glow, glass on content, gradient text). Remove them.
8. **Thorough to the last detail.** Is anything left to chance? Check: every state (empty, loading, error, long text, small width, focus, disabled) has a designed look.
9. **Kind to the environment.** On a screen: light pages, few bytes, no needless motion, no visual noise. Check: page weight and the number of moving things are known and small.
10. **As little design as possible.** What can still go? Check: name the last three things removed and what each cost. If none cost anything, keep cutting.

## 3. Jobs: focus

Read `library/c1-product/steve-jobs.md`.

- **One sentence.** Say the product and each screen in one sentence. Check: a screen that needs "and" three times is three screens.
- **Say no.** Fewer screens, settings and variants, each one great. Check: five top-level places or fewer, and each setting names a user task.
- **Start from the experience.** Write the ideal path first, then pick the technology. Check: the spec starts with what the user does, not with the API.
- **Peel the onion.** The first idea is complex. Check: three real alternatives were made, and the reason for the pick is written down.
- **Put complexity where it belongs.** The system does the plumbing. Check: the user never sees IDs, raw errors or setup steps they cannot act on.
- **Seconds count.** Multiply a delay by users and days. Check: the main path has a time budget, and it is met.

## 4. Ive: care and inevitability

Read `library/c1-product/jony-ive.md`.

- **Inevitable.** Each choice looks like the only sane one. Check: for three decisions, ask "why not the other way?" Each answer comes from the task, in one line.
- **Real simplicity is order.** Not the look of minimal. Check: one primary action, and a reading order that a stranger can say aloud.
- **Care for the unseen.** The states few people see get the same polish. Check: screenshots of every state of one flow. None looks unfinished.
- **One material idea.** Surfaces, shadows and motion follow one rule (one light direction, one depth model). Check: you can say the rule in one sentence.
- **Decide for the user.** Strong defaults before settings. Check: each setting says why the designer could not decide.
- **Strangely familiar.** Known patterns, with at most one new idea. Check: every control is clear at first sight.

## 5. Apple HIG: the eight principles

Source: the HIG design principles page (reintroduced in 2026). Read `library/c3-interaction/apple-hig.md`.

| Principle | Question | Check |
|---|---|---|
| Purpose | What is it for, and does each part serve that? | The main features are few and great |
| Agency | Can people act freely, see what happens and recover? | No locked flow; undo; a guided flow can be skipped |
| Responsibility | Does it act in their interest? | Permissions say why; only needed data is collected |
| Familiarity | Does it build on what people know? | Platform patterns; one behaviour per element everywhere |
| Flexibility | Does it adapt to people and contexts? | Large text, keyboard, touch, voice, all widths |
| Simplicity | Is it clear and direct? "Simplicity isn't minimalism." | The important things are close; the rest falls away |
| Craft | Is every detail cared for? | Visuals, motion, words and sound are deliberate |
| Delight | Does it feel human without decoration? | A few defining moments; delight never blocks the task |

## 6. Vignelli: meaning, consistency, understanding

Read `library/c2-graphic/massimo-vignelli.md`.

- **Semantics.** Is the meaning right for this subject and these people? Check: one line says what the screen means, in the user's words.
- **Syntactics.** Are the parts consistent with each other? Check: every size, gap and colour comes from the tokens.
- **Pragmatics.** Does the user understand it? Check: a five-second test names the main action.
- **Complexity is fine, complication is not.** Check: a dense screen still has one reading order.
- **If you can see the layout, it is bad.** Check: no visible borders do the work that space and alignment can do.

## 7. Grid and type: Müller-Brockmann and Bringhurst

Read `library/c2-graphic/josef-muller-brockmann.md` and `library/c2-graphic/robert-bringhurst.md`.

- **Grid first.** Margin, columns and gutter per breakpoint, as tokens. Check: a grid overlay at 360, 768 and 1280 px; block edges sit on columns.
- **Rhythm.** Vertical gaps are multiples of the body line (or half a line). Check: measure the gaps.
- **Measure.** Body lines of 45–75 characters, about 66 for long reading. Check: count the characters on the widest line.
- **Scale.** A few related sizes, set by a ratio. Check: every font size on the page is a step of the scale.
- **Flush left.** Ragged right. Centre only short, ceremonial text. Check: no justified text; centred blocks under three lines.
- **Blur test.** Check: blur the screenshot by 4–8 px. The main action and the hierarchy still stand out.

## 8. Norman: the two gulfs

Read `library/c3-interaction/don-norman.md`.

Walk the main task through the seven stages: goal, plan, specify, perform, then perceive, interpret, compare. Name the stage where it breaks before you change anything.

- **Gulf of execution.** Can people see what they can do and how? Check: in a five-second screenshot test with no hover, a person names what is clickable.
- **Gulf of evaluation.** Can people tell what happened? Check: each toggle and status names the state, and no label can be read as the action.
- **Mapping.** A control sits on or next to what it changes, and its direction matches the result.
- **One conceptual model.** Check: write it in two sentences. A screen that needs an exception is suspect.
- **Errors are design faults.** Check: for each field, the likely slip has a constraint, a default or a forgiving format before it has an error message.
- **Disabled says why.** Check: every disabled control shows the reason.

## 9. Nielsen, Krug, Raskin and Tognazzini: use

Read `library/c3-interaction/nielsen-krug.md`, `library/c3-interaction/jef-raskin.md` and `library/c3-interaction/bruce-tognazzini.md`.

- **Status.** A response within 0.1 s for direct actions, a busy sign after 1 s, progress and cancel after 10 s.
- **The user's words.** Check: read every label aloud. No system terms.
- **Scan, do not read.** Check: read only the headings. The page still makes sense.
- **Undo first, warn rarely.** Check: routine actions have undo and no confirm. Only irreversible, unexpected loss gets a warning.
- **No hidden modes.** Check: each state that changes what a tap does is visible, short and one step to leave.
- **Never lose input.** Check: fail a form, go offline mid-edit, reload. The text is still there.
- **Make things that act differently look different.** Check: a link and a button do not share a style; inert text does not look tappable.

## 10. Tufte and Victor: information

Read `library/c3-interaction/edward-tufte.md` and `library/c3-interaction/bret-victor.md`.

- **Lead with the answer.** Most information software is for learning, not doing. Check: the first view shows the most likely needed fact with no input.
- **Every mark carries data.** Check: remove each border, fill and gridline. Keep what someone would miss.
- **Show the comparison.** Check: things that people compare sit in one view, aligned, with the same scale (small multiples).
- **Label directly.** Check: labels sit on the data, not in a legend far away.
- **The smallest effective difference.** Check: separators, grids and secondary marks are as light as they can be and still work.
- **Context in, interaction out.** Use what the product already knows (time, place, history) before it asks. Check: count the questions on the main path. Each one is needed.

## 11. Alexander: the whole

Read `library/c4-philosophy/christopher-alexander.md`.

- **Strong centres.** Each screen and each section has one clear lead. Check: squint test; a new viewer names the main thing in five seconds.
- **Levels of scale.** Sizes and gaps step in clear ratios, not in near-equal steps. Check: list the type sizes and gaps. Neighbours differ clearly.
- **Boundaries and positive space.** Empty space has a shape and a job. Check: describe each empty area as a rest, a separation or an invitation.
- **The whole gets calmer.** After each change, ask whether the screen as a whole is calmer and stronger, not only the changed part.
- **Compare two at a time.** Check: for a hard choice, put two versions side by side and choose the one that feels more whole. Write down why.

## 12. Hara, Maeda and Japanese aesthetics: emptiness

Read `library/c4-philosophy/kenya-hara.md`, `library/c4-philosophy/john-maeda.md` and `library/c4-philosophy/japanese-aesthetics.md`.

- **Emptiness is a container.** It holds the user's own content and intent. Check: the empty state invites one next action.
- **Ma.** Each pause and gap is planned. Check: each major element has clear space at least equal to its own padding.
- **Shibui.** Plain at first look, one detail that rewards a second look. Check: name the detail. The accent covers under about 10% of the screen.
- **Kanso, with a floor.** Take away to the plain, and stop before it feels poor. Check: remove the last decoration. If the screen no longer feels cared for, restore the detail that carried the care.
- **Subtract the obvious, add the meaningful** (Maeda). Check: for each element, one sentence says what obvious thing went and what meaningful thing came.
- **Time is simplicity.** A slow page feels complex. Check: the main path meets its time budget.

## 13. How to write the review

1. Say which lenses you used and why.
2. Start with what works and must stay (one or two lines).
3. List up to five fixes, the biggest effect on the user first. For each: the problem, the lens and person behind it, the fix, and how to check it.
4. If two lenses disagree, say so, and choose with `tensions.md`.
5. After the fixes, run the check again and take new screenshots.

## Sources

The designer files in `library/c1-product/` to `library/c4-philosophy/` list the sources for each lens. The HIG principles come from Apple's design principles page, fetched in 2026.
