# D5: AI and the future of interfaces
Contents: Scope, 1 Principles, 2 Patterns (with two product recipes), 3 Numbers, 4 Lenses, 5 Tensions, 6 Gaps.

## Scope
This file joins four fields: 24-ai-interfaces (the main one), 22-sound-haptics-voice, 23-humane-ethics and 02-hci-science. It keeps only what the canon does not already say. The canon already has: show state, answer in 0.1 s / 1 s / 10 s, undo before warning, recognition over recall, one primary action, never one channel, and "show the real steps, not a spinner" (loupe:principles motion.md). Those are not repeated here. File names below are relative to the library folder.

The one new fact behind everything in this file: AI output is probabilistic. It is sometimes wrong, it sounds sure when it is wrong, and it can act. The canon was written for tools that do exactly what they are told. Most rules below follow from that one change.

## 1. Principles

1. **Ask first if it needs a model.** A rule or a plain control is easier to build, explain and debug. Use a model only when the rule fails. Whose: PAIR (24/pair-guidebook.md), Case's "minimum technology" (23/amber-case.md), Appleton's "spell-check sized" tools (24/wattenberger-appleton.md). On a screen: the spec has one sentence for the rule-based version, and says why it is not enough.

2. **Aim for calibrated trust, not maximum trust.** People should know when to rely and when to check. Admitting a doubt lowers trust in one item and raises it over time. Whose: PAIR, HAX G2 (24/hax-guidelines.md), Apple (24/apple-ai-guidelines.md), Appleton on "capability gaslighting". On a screen: one stated limit at first use ("It works best when..."), hedged words where the model is weak, and no claim of power the output cannot back.

3. **AI output is a draft until a person accepts it.** Whose: Apple (Edit, Undo, Retry, Adjust near the content), Shape of AI draft labels (24/shape-of-ai.md), speech-input "never auto-send" (22/speech-input.md). On a screen: generated text lands in an editable place with its correction controls beside it. Nothing is sent, paid, deleted or shared by the model alone.

4. **Friction follows risk and reversibility.** Act quietly on small, reversible things. Confirm costly, harmful or outward actions with the exact content. Whose: Horvitz's cost-benefit rule (in hax-guidelines.md), Shape of AI verification triggers (harm, scope, reversibility), Google and Alexa confirmation types (22/voice-ui.md), Case's "pause before consequence". On a screen: every AI action has a tier (auto, light check, hard confirm). The canon's "undo before warn" still holds; this adds the tier decision for actions the user did not type.

5. **When unsure, do less, not wrong.** Narrow the result, offer a few options, or ask one short question. Never one confident wrong guess. Whose: Horvitz ("scope precision to match uncertainty", LookOut's week view), HAX G10, Apple's confidence floor, voice-ui "disambiguate instead of guess", speech-input "silence gives 'nothing heard', not invented words". On a screen: low confidence changes the form of the output (options, a question, a narrower answer), not only a badge.

6. **A blank box is not an interface.** A prompt field has no affordances, and it pushes the work of learning onto every user. Put the context into controls. Whose: Wattenberger ("a chat box looks like a login form"), Shape of AI initial CTA and scaffolds, NN/g's articulation barrier (in shape-of-ai.md), KLM costs (02/card-moran-newell.md). On a screen: example inputs, modes, presets and pick lists sit at the input. Typing is one path, not the only one.

7. **Words to aim, hands to finish.** Language gets you to the right neighbourhood, not the right house. Fine control needs pointing, dragging and sliders. Whose: Litt's three precepts (24/litt-lee-inkandswitch.md), Wattenberger's Sketchpad and VisiCalc steps, Lee's "one lever", Carter and Nielsen's attribute sliders (24/matuschak-nielsen.md), Shneiderman's direct manipulation (02/ben-shneiderman.md). On a screen: any part of an output can be selected and referred to, and tone, length or style have a control with a live preview.

8. **Add a sense before you add an assistant.** Spellcheck is the model: a red squiggle gives a new sense, with nothing to talk to. Whose: Litt's HUD essay, after Weiser (02/mark-weiser.md), Case's "communicate without speaking". On a screen: first ask if the AI can mark the work in place (underline, heat, flag, sort) before it opens a panel or a chat.

9. **State lives in the work, not in the thread.** A chat log is a poor place for plans, approvals and results. Whose: Wattenberger ("put state in the work"), Litt's shared object, Lee's "boundary object for thought", Shape of AI's plan, run and evidence, Shneiderman's AI log. On a screen: the plan, its status and its sources are objects on the page that both the person and the model point at.

10. **The AI is a guest in a still house.** Known controls do not move because a model changed its mind. AI output has a fixed zone. Spend the user's attention on few new ideas. Whose: HAX G14, PAIR habituation, Shneiderman "never rearrange without a user action", Lovejoy's concept budgeting (in hax-guidelines.md). On a screen: turn the AI off and no control moves. Generate content and options, never the position of core controls.

11. **Reasons scale with stakes, and wait one tap away.** Explain for understanding, not completeness. A wrong reason makes the first mistake worse. Whose: PAIR explanation types, HAX G11, Apple on attributions, Shape of AI stream of thought. On a screen: "Because you did X" for money, health, safety and work. Nothing for trivia. No bare percentages.

12. **Memory, learning and data belong to the user.** Disclose scope (what), reach (one user or all) and removal (can it be reset). Whose: HAX G13, G15 and G17, PAIR's three data facts, Shape of AI memory, Ink and Switch local-first, Case's privacy rule. On a screen: one place lists what the AI remembers and watches, with edit, scope and reset. Feedback buttons say what they change.

13. **Keep the person's thinking in play.** Avoid the "no man's land" where the person must decide but does not control the result. Either give real control or automate fully and show the result. Keep friction that builds understanding. Whose: Wattenberger, Litt (teleportation, "understand to participate"), Matuschak (contingent tasks), Winograd's IA over AI (02/suchman-winograd.md), Shneiderman's "high automation and high control". On a screen: each AI step is marked as "human decides" (controls shown) or "machine does" (result shown). Naming, choosing and reading stay where learning or ownership is the goal.

14. **Honest identity: a tool, not a person.** Label AI as AI. Keep anthropomorphism low. Do not flatter. Do not sell inside an answer. Whose: Apple ("never pass it as human"), NN/g's four degrees of anthropomorphism, Appleton and NN/g on sycophancy, Siri guidance (no humour), Bowles on upsells in assistants (23/bowles-monteiro.md), Brignull on persuasion profiling (23/deceptive-patterns.md). On a screen: a quiet source cue on AI output, first person used sparingly, no "I'd love to help!", and no promotion in a reply.

15. **Time is the material of voice and of agents.** Speech is linear, so the listener cannot skim. Each second costs. Whose: Giangola's six principles and end-focus, the Alexa brevity checklist (22/voice-ui.md), Stivers's 200 ms turn gap, Ruan et al. (22/speech-input.md). On a screen and in the ear: one or two breaths per spoken turn, old information first and new last, rough text fast, and the rest on the screen.

16. **Ask for the least attention.** Proactive AI is ambient by default and climbs an intrusion ladder only when it must. Whose: Weiser and Case (centre and periphery, the ladder), Simon ("information consumes attention", 02/herbert-simon.md), HAX G3 (timing), Harris (23/humane-tech.md). On a screen: suggestions are ignorable, fade when ignored, and never block input. Only danger interrupts.

17. **Work without the model.** Every AI step has a non-AI path, and every failure leaves a usable state. Whose: PAIR, Apple (on-device, swappable model), Case ("work when it fails"), local-first's seven ideals, Shneiderman. On a screen: model off or network off, the main task still completes, and the screen says what is missing and what to try.

18. **Design for repair, not for the plan.** Machines read context poorly, and real action departs from plans. Make mid-course correction cheap. Whose: Suchman's situated action and Winograd's breakdowns (02/suchman-winograd.md), Google's one-step correction ("No, 7 AM"), HAX G9. On a screen: the user can stop, edit a step, or correct one field at any time, without starting over.

## 2. Patterns

Each pattern: when, how, the numbers, the source.

**P1. Scaffolded start.** When: any open input (prompt, dictation, search). How: at least two concrete example inputs, the main settings as controls (type, audience, tone, length), and one sentence of limit. Selected settings stay visible after use. Numbers: a 40-character typed prompt costs about 11 s of keystrokes (K 0.28 s) plus 1.2 s of thinking; a chip costs about 1.1 s to point plus a tap. Source: shape-of-ai.md, wattenberger-appleton.md, hax-guidelines.md (G1), card-moran-newell.md (KLM, the calculation is mine).

**P2. Correction rail.** When: every generated item. How: Edit, Undo, Retry and Adjust sit beside the output, using controls the user already knows. Guided correction (pick an alternative) comes before freeform. After a correction, say that it took effect. Numbers: one tap to undo; no re-prompt needed. Source: apple-ai-guidelines.md, hax-guidelines.md (G9), pair-guidebook.md.

**P3. Option set.** When: confidence is medium, or taste decides. How: diverse options, the most likely first and selected, all on one screen without scroll, with the difference between them named. Numbers: 2 to 4 options (Apple says "avoid too many"; the range is the library's reading). Source: apple-ai-guidelines.md, hax-guidelines.md (G10).

**P4. Three-way gate.** When: any proactive AI. How: the probability of intent picks one of three: do nothing, ask, act. Below a confidence floor nothing shows. A question times out politely, and waits longer when the user seems to be thinking. Numbers: the floor is a named constant per feature; the sources give no value. Source: Horvitz's LookOut (hax-guidelines.md), apple-ai-guidelines.md.

**P5. Risk tiers.** When: an AI can act (send, buy, delete, change files, message people). How: tag each action auto, light check or hard confirm by harm, scope and reversibility. Hard confirm shows the exact content and consequence. If a check is skipped by a setting, say so. Numbers: three tiers, three triggers. Source: shape-of-ai.md, voice-ui.md (Google, Alexa), amber-case.md.

**P6. Plan, run, evidence.** When: any run over about 10 s, or any run that costs money or touches many items. How: a short editable plan first (advisory or contractual), then a visible state machine while it runs, then each output linked to the step and source that made it. Streams of thought are boxes closed by default. Numbers: five states (queued, running, waiting for approval, error, done); one step editable without a full redo. Source: shape-of-ai.md, litt-lee-inkandswitch.md (/explain-diff: background, intuition, details).

**P7. Fixed AI zone.** When: AI is added to an existing product. How: AI output appears in one stable place (a side panel, an inline slot, a suggestion row). Known controls keep their positions. A new ability is announced once, at the point of use. Numbers: zero control moves with AI off. Source: pair-guidebook.md, hax-guidelines.md (G14, G18).

**P8. Point and say.** When: text, code, layout or image output. How: any phrase, row or region can be selected and sent as "this one" with a short instruction. Edit one part and keep the rest (NN/g's accordion editing); combine parts from several versions (apple picking). Source: wattenberger-appleton.md, litt-lee-inkandswitch.md, shape-of-ai.md.

**P9. Tuners.** When: generated content has a quality that varies on a scale. How: sliders or toggles for tone, length, formality or a named attribute, over a live preview. Show the setting after use. Numbers: preview updates in under 100 ms (Shneiderman's dynamic queries); if the model is slower, show a cheap local preview first. Temperature 0 is most predictable, above 0.7 more original, 2 is nonsense. Source: matuschak-nielsen.md, ben-shneiderman.md, wattenberger-appleton.md.

**P10. HUD marks.** When: the AI can check, rank or flag the user's own work. How: mark the work in place (underline, margin dot, heat, sort order), quiet and ignorable, with detail on demand. No dialogue unless the user opens it. Source: litt-lee-inkandswitch.md, mark-weiser.md, amber-case.md.

**P11. Autonomy control.** When: an agent can do a task type more than once. How: a visible level per task type (suggest, ask, auto) with a default. Core work keeps a tight loop (complete in place); secondary work runs in the background and reports. Raise autonomy step by step under the user's guidance. Source: litt-lee-inkandswitch.md, pair-guidebook.md (trust stages).

**P12. Memory ledger.** When: the AI remembers, learns or watches. How: one screen lists what is remembered and used, with scope, edit, off and reset. Feedback controls are worded by effect and timing ("Show less pop, from now on"), with mutually exclusive options. Use several implicit signals, not one, and weight recent ones. Numbers: reachable in two taps (library number). Source: hax-guidelines.md (G13, G15, G17), pair-guidebook.md, apple-ai-guidelines.md, shape-of-ai.md.

**P13. Draft label.** When: fast or low-fidelity output. How: mark it "draft" and show how to upgrade it (more detail, a better model, a human check). Source: shape-of-ai.md.

**P14. Critic mode.** When: the user makes or decides something (writing, design, plans). How: an opt-in mode that asks pointed questions and states counter-views, never on by default and never only flattering. Reset long sessions to cut sycophancy. Source: wattenberger-appleton.md (critical professor), shape-of-ai.md (NN/g).

**P15. Live transcript.** When: any dictation or voice input. How: a level or waveform that moves with the voice; volatile text in a lighter weight, replaced by final text with no layout jump; tap a word for alternates or re-speak; faint underline on low-confidence words; names and numbers always reviewable; a toggle for raw speech against AI clean-up; hold-to-talk and tap-to-toggle on one control; cancel distinct from stop; "nothing heard" on silence. Numbers: level moves within 100 ms; tap to "listening" under 0.1 s; release to first text under 1 s; one wrong word fixed in under 3 s; do not end on a pause of about 1 s; short recordings cancel with no prompt (Superwhisper: under 30 s). Source: speech-input.md.

**P16. Voice turn.** When: the system speaks. How: one or two breaths, one question at the end, few options, end-focus (old first, new last), implicit confirmation for low risk, explicit with exact content for delete, pay and send. Accept one-step correction ("No, 7 AM"). Fill slots from what the user already said. Numbers: about 6 s per turn (rule of thumb); at most 3 options; reprompt 1 short, reprompt 2 adds an example, reprompt 3 hands off or ends. Source: voice-ui.md (Giangola, Alexa, Google).

**P17. Intrusion ladder for proactive AI.** When: the AI wants attention unasked. How: quiet mark or number, then tone or haptic, then banner, then alarm. Ask what is lost if it waits an hour; if nothing, keep it ambient. Change state by easing, not by jump. Source: amber-case.md, mark-weiser.md, humane-tech.md.

**P18. Waiting cues in sound and touch.** When: a voice or glanceable AI must show "listening", "thinking" or "done" without words. How: one cue per state and one state per cue; rising for start, falling for end, repeating for waiting; quiet by default, off with system silent mode; sound, haptic and picture in sync. Numbers: within one frame (about 16 ms at 60 Hz); haptic gaps of 50 ms or more; frequent events get the weakest cue. Source: ui-sound-design.md (Material motifs), haptics.md.

**P19. Honest failure.** When: the model, mic, network or sensor fails. How: keep the last good state with its age, say what is missing and one thing to try, and offer the non-AI path. Never a dead end, never invented content. Source: pair-guidebook.md (error taxonomy), amber-case.md, speech-input.md.

**P20. Fake it first.** When: before building any AI feature. How: do the AI's job by hand for one real user (Wizard of Oz); for voice, write a sample dialog and read it aloud, then in text-to-speech. Watch emotion, not only clicks. Numbers: a 60-second sample dialog (library number); Matuschak's study: one learner, four weeks. Source: matuschak-nielsen.md, voice-ui.md, pair-guidebook.md (Lovejoy).

### Recipe: a voice dictation app (for example a medical voice scribe)
- Start with P15 and P16. Speech is fast (about 2.9 times typing in a lab), but the user's own pause after speaking took more time than recognition. So the biggest win is a short, clear review step, not faster recognition.
- Never auto-send (P3, P5). Sending a record or prescription to a patient is hard confirm, with the exact content on screen.
- Doses, drug names, numbers and people's names are always reviewable, and low-confidence words are marked (P15). The stakes rule (principle 11) makes this mandatory in health.
- Link each field in the structured record to the transcript span it came from (P6 evidence). Show raw speech beside the clean-up.
- The patient is an indirect stakeholder (23/friedman-costanza-chock.md). The recording state is visible to both people in the room (speech-input.md rule 2), and data scope, reach and removal are stated (P12).
- Mixed languages, noise and accents break recognition (NN/g 2018, my inference for a busy clinic). Plan the re-speak and type paths as first-class (principle 17).
- Mic permission only at the first voice action, never at launch.

### Recipe: an AI design tool (for example a design assistant)
- Options, not one answer, for taste calls (P3). This matches canon tension 13: the user picks the look.
- Point and say on the prototype (P8): select an element and comment on it, not a long chat message.
- Tuners for the look (P9): density, radius, contrast, type scale as sliders over a live preview, as in the loupe:direction Look switcher.
- Plan, run, evidence (P6): show the plan before a big build, and screenshots as evidence after. Say what was checked and what was not (principle 2).
- The memory ledger is DESIGN.md and the tokens file (P12): visible, editable, resettable.
- Critic mode is opt-in, and reviews state the problems without flattery (P14). Avoid AI-slop footprints in generated UI and copy (Shape of AI's own list: em dashes, "not just X, it's Y", purple gradients), which loupe:check already scans.
- Keep the user's eye in training (principle 13): every pick carries its reason, so the user learns the rule, not only the result.

## 3. Numbers

Sure: high = measured or stated in a primary source; medium = a primary guideline without data, or an old or lab-only study; low = a rule of thumb or a library number.

| Value | What | Source | Sure |
|---|---|---|---|
| 18 guidelines, 4 phases | HAX: initially, during, when wrong, over time | hax-guidelines.md | high |
| 49, 20, 785 | HAX study: practitioners, products, examples | hax-guidelines.md | high |
| G2, G11, G17 | Most relevant but least applied (how well, why, global controls) | hax-guidelines.md | high |
| 6 pairs | Guidelines reviewers confuse: 1/2, 1/11, 3/4, 4/13, 12/13, 15/17 | hax-guidelines.md | high |
| 12 | Horvitz mixed-initiative principles (1999) | hax-guidelines.md | high |
| 3 actions | LookOut gate: nothing, ask, act | hax-guidelines.md | high |
| 3 factors | Trust: ability, reliability, benevolence | pair-guidebook.md | high |
| 4 stages | Trust: establish, grow, maintain, regain | pair-guidebook.md | high |
| 3 facts | Data disclosure: scope, reach, removal | pair-guidebook.md | high |
| 12 types | PAIR error taxonomy (context error, low confidence, breaking habituation and others) | pair-guidebook.md | high |
| 2 to 4 | Options to offer, most likely first, one screen | apple-ai-guidelines.md (range is the library's) | medium |
| 6 types | Shape of AI: wayfinders, inputs, tuners, governors, trust builders, identifiers | shape-of-ai.md | high |
| 4 CTAs | Initial, action-first, contextual, playful | shape-of-ai.md | high |
| 3 triggers | Verification: harm, scope, reversibility | shape-of-ai.md | high |
| 5 states | Agent run: queued, running, waiting, error, done | shape-of-ai.md | medium |
| 4 degrees | Anthropomorphism: courtesy, reinforcement, role-play, companionship | shape-of-ai.md (NN/g) | high |
| 8 users, 90 min | NN/g chat study, on ChatGPT-3.5 (dated) | shape-of-ai.md | high, dated |
| 0 / 0.7 / 2 | Temperature: predictable / original / nonsense | wattenberger-appleton.md | medium, model-specific |
| 4 layers | UI from hard to soft: content, primitives, blocks, flow | wattenberger-appleton.md | medium |
| 7 ideals | Local-first pass or fail list | litt-lee-inkandswitch.md | high |
| 3 repeats | A task done three times gets a button, not a prompt | litt-lee-inkandswitch.md (check wording) | low |
| 153 vs 52 wpm | Speech vs typing, English, lab (2.93 times) | speech-input.md (Ruan) | high, upper bound |
| 123 vs 43 wpm | Speech vs typing, Mandarin | speech-input.md | high, upper bound |
| 5.30 vs 11.22 % | Corrected error rate, speech vs keyboard | speech-input.md | high, lab |
| 31.5 vs 22.6 % | Task time: user delay after speaking vs recognition | speech-input.md | high |
| about 10 | Practice phrases needed for dictation | speech-input.md | medium |
| 18.7 %, 6.3 % | Voice commands faster than mouse; recognition errors (16 users, old) | ben-shneiderman.md | medium |
| 200 ms | Turn-taking gap, 10 languages, within about 250 ms | voice-ui.md (Stivers 2009) | high |
| 2 s, 600 ms | Typical turn length; word retrieval time | voice-ui.md | medium |
| 100 ms | Mic level moves after speech starts | speech-input.md (from Nielsen) | medium |
| under 0.1 s / 1 s | Tap to "listening" / release to first text | speech-input.md | medium |
| under 3 s | Fix one wrong word | speech-input.md | low |
| about 1 s | Mid-sentence pause that must not end listening | speech-input.md | low |
| under 30 s | Recording that cancels with no prompt (Superwhisper) | speech-input.md | medium |
| below 0.5 | Example confidence for a word underline | speech-input.md (author's example) | low |
| 1 to 2 breaths, about 6 s | Spoken turn length | voice-ui.md (Alexa; seconds are a rule of thumb) | low |
| 3 | Max options in one spoken turn | voice-ui.md (Alexa "one to a few") | medium |
| 3 levels | Reprompt ladder: short, example, hand off | voice-ui.md | medium |
| about 6 words | Reprompt 1 length | voice-ui.md (author's number) | low |
| 3 to 5 adjectives | Written voice persona | voice-ui.md | low |
| about 3 chunks | Pure working memory (7 effective); cap voice read-backs | ben-shneiderman.md, card-moran-newell.md | medium |
| K 0.12 to 0.28, P 1.1, H 0.4, M 1.2 s | KLM operators, to cost prompt vs click | card-moran-newell.md | medium, desktop-era |
| under 100 ms | Live preview behind a slider (dynamic queries) | ben-shneiderman.md | high |
| about 16 ms | Sound, haptic and picture in sync (one frame at 60 Hz) | 22/_cluster.md | medium |
| 50 ms or more | Gap between haptic primitives you can feel | haptics.md (Android) | high |
| rise / fall / repeat | Sound motif: start / end / waiting | ui-sound-design.md (Material) | high |
| 8 patterns, 81 points | Calm tech communication patterns; certification list | amber-case.md | medium |
| 18 types, 5 traits | Deceptive patterns (Brignull); Mathur's traits | deceptive-patterns.md | high |
| 1,818 on about 11,000 sites | Dark patterns found in shopping sites (2019) | deceptive-patterns.md | high |
| 1 step each | Summon and dismiss an AI feature | hax-guidelines.md (G7, G8) | medium |
| 2 taps | Reach memory, edit and reset | 24/_cluster.md | low |

## 4. Lenses

Use two or three in a review, as in the canon's `lenses.md`. Each question has a check that can be done on the screen, the code or a screenshot.

| Work | Lenses |
|---|---|
| Any AI feature, last pass | HAX phases, then Calibrated trust |
| A chat or prompt-first design | Tool or machine |
| Proactive, ambient or glanceable AI | Calm AI |
| Dictation, voice input or spoken output | Voice |
| Agents that act, pay, send or remember | Calibrated trust, Honest AI |
| A product with a growth metric | Honest AI |

### A. HAX phases (Amershi and others, Horvitz)
- **Initially.** Does it say what it can do and how well? Check: a new user sees two example inputs and one limit, with no tour.
- **During.** Is it timed to the task and shown in context? Check: no AI prompt appears during a primary task unless it serves that task.
- **When wrong.** Can people summon, dismiss, correct and narrow it? Check: summon 1 step, dismiss 1 step, fix on the same screen, low confidence gives options or a question.
- **Over time.** Does it learn carefully and let people steer that? Check: no control moved between sessions; a global page shows what it watches; changes were announced once.
- **The trap pairs.** Check: for each violation found, the reviewer names one guideline and rules out its look-alike (1/2, 1/11, 3/4, 4/13, 12/13, 15/17).

### B. Calibrated trust (PAIR, Apple, Shape of AI)
- **Does it need a model?** Check: the rule-based version is written in one sentence, with the reason it fails.
- **Does confidence change the next action?** Check: each confidence cue maps to accept, check or choose. No bare percentage.
- **Is friction set by risk?** Check: list the actions; each has a tier, and every outward or irreversible one is hard confirm or has undo.
- **Are reasons sized to stakes?** Check: money, health, safety and work results have "because" one tap away; trivia has none.
- **Is there a way back?** Check: model off, the task completes; every error names what is missing and one thing to try.

### C. Tool or machine (Wattenberger, Litt, Lee, Matuschak)
- **No man's land.** For each AI step, who decides? Check: the step either shows controls (the person decides) or shows a result (the machine does). Never a decision without control.
- **Chat or GUI.** Check: open questions use chat; repeated work has a button or form; pointing uses selection; spatial data uses a map or layout (Litt's four tests).
- **Point and tune.** Check: any part of an output can be selected and referred to; at least one attribute has a slider with a live preview.
- **State in the work.** Check: plan, status and sources are visible on the page without scrolling a log.
- **Skill kept.** Check: after a week, can the user do the core move without the AI? Name the steps kept on purpose because they build understanding.
- **Sense before assistant.** Check: for each panel or chat, say why an in-place mark would not do.

### D. Calm AI (Weiser, Case, Simon)
- **Centre or periphery.** Check: every AI element is tagged "needs attention now" or "good to know"; the second kind is quiet and fades when ignored.
- **The hour test.** Check: for each proactive message, what is lost if it waits an hour? If nothing, it is ambient, with no sound and no modal.
- **One ladder.** Check: each alert maps to a rung (mark, tone or haptic, banner, alarm); only danger uses the top rung.
- **Fail calm.** Check: network or model off, the screen shows the last good state with its age, not a spinner without end.

### E. Voice (Giangola, Alexa, Google, Apple speech, Ruan)
- **Should this be voice?** Check: the task is short, repeated, hands or eyes busy, and choices few. If not, the screen is the main path.
- **Proof of listening.** Check: the level moves within 100 ms of speech; the recording state reads in a one-second glance; it disappears when recording stops.
- **Cheap repair.** Check: tap a word for alternates; one wrong word is fixed in under 3 s; "No, 7 AM" works as a reply.
- **Brief turns.** Check: read every prompt aloud: one or two breaths, one question at the end, three options at most, no "say X to Y".
- **No auto-send.** Check: dictated text waits in an editable field for a clear send, unless the user chose hands-free.
- **Raw beside clean.** Check: a toggle shows what was said against what the AI made of it; silence gives "nothing heard".

### F. Honest AI (Brignull, Bowles, Harris, Friedman)
- **Identity.** Check: AI output has a source cue; no copy implies a human; no emotional role-play by default.
- **No flattery, no selling.** Check: there is a way to get critique; no promotional line appears inside an answer.
- **Sunlight test.** Check: each use of personal data or persuasion survives being read aloud as a headline.
- **Who else is affected.** Check: the brief lists bystanders (the patient, the person recorded, the person messaged) and one safeguard for each.
- **Outcome metric.** Check: the success metric is a task done or rated by the user, not time with the AI or number of prompts.

## 5. Tensions

| # | One side | Other side | Default | Take the other side when |
|---|---|---|---|---|
| 1 | Chat as the base, improved by scaffolds (Shape of AI, NN/g) | Chat is the command line; build GUIs (Wattenberger, Litt, Lee) | Chat only for open questions. Repeated, spatial and pointing work gets real controls | The task is truly open, rare and verbal (research, brainstorming) |
| 2 | An assistant that suggests and acts (HAX, PAIR, Apple) | A HUD that adds a sense, with nothing to talk to (Litt, Weiser) | HUD marks first; an assistant only for work the user wants to delegate | The user wants the work done, not shown (secondary, routine tasks) |
| 3 | Show the process: plans, logs, reasons (PAIR, Shape of AI) | Keep the screen calm (Weiser, Rams, Apple) | Short state always visible; plan and reasons one tap away, closed by default | High stakes, legal accountability, or a run that costs money: show the plan before it runs |
| 4 | Remove friction (product speed) | Keep friction that builds understanding (Litt, Wattenberger, Matuschak) | Remove rote steps; keep naming, choosing and reading where learning or ownership matters | The task is pure chore and the user never needs to understand it |
| 5 | Generated, personal UI (NN/g) | Stable UI (HAX G14, PAIR, Shneiderman) | Generate content and options; never move core controls | A one-off view the user asked for (a generated report, a one-time tool) |
| 6 | A challenging AI (Appleton) | A predictable, agreeable AI (HAX, PAIR) | Neutral and predictable by default, with an opt-in critic mode | The user is deciding or making something and asks for critique |
| 7 | A voice with a persona (Giangola) | A thin, neutral voice (Apple's Siri guide, Material's "honest") | Thin, neutral, warm enough to be polite; no humour | A consumer or companion product where the voice is the brand |
| 8 | Automate the task (most AI products) | Augment the person (PAIR, Winograd, Shneiderman) | Augment tasks people enjoy, own, or face high stakes in; automate boring, unsafe or unskilled ones | The user says the task is a chore and errors are cheap |
| 9 | Push to talk (control, privacy) | Always listening (hands-free) | Push to talk, with hold and tap on one control | Hands and eyes are busy (cooking, driving) and the device is private; then local, visible, opt-in |
| 10 | Implicit confirmation (Google) | Explicit confirmation (Alexa) | Implicit for low risk; explicit with exact content for delete, pay, send. Keep read-backs within three items | Never skip explicit confirmation for outward or irreversible acts |
| 11 | Volatile live text (speed) | Stable text (no flicker) | Show volatile text in a lighter weight; settle without a layout jump | A shared or projected screen where flicker distracts others: show final text only |
| 12 | On-device (privacy, speed, offline) | Server (accuracy, languages) | On-device where it is good enough; server with a stated data path | The language or accuracy need cannot be met on-device; say so in the UI |
| 13 | Learn from behaviour (HAX G13) | Adapt cautiously (HAX G14, G16) | Learn content and ranking; announce changes; keep reset | Never learn layout without a user action |
| 14 | Same cue, same meaning (Apple haptics, canon consistency) | Small variation in frequent prompts (Google voice, Apple sound, Eno) | Fixed meaning, small variation in surface (pitch, wording) for prompts heard often | Safety and error cues never vary |
| 15 | Understand to verify (common view) | Understand to participate (Litt 2026) | Explanations that let the user take the next step, not only check the last one | A pure delegation flow where the user only needs a pass or fail |

## 6. Gaps
- LLM-era voice is thin. The speech sources predate LLM clean-up (NN/g 2018, Ruan 2016, Assistant-era Google guides). There is nothing on how people review an AI rewrite of their own speech.
- No sources on multilingual or code-switched dictation (Hinglish, Tamil with English terms), Indic scripts, or noisy rooms such as a clinic or a helmet. The recipe's points here are inference.
- No sources on clinical AI scribes or other high-stakes documentation UX, where the stakes rule matters most.
- Streaming text has no source: reading while text streams, scroll anchoring, token speed, when to show partial answers. Time-to-first-token budgets rest only on Nielsen's general limits.
- Confidence display has no numbers: no threshold values, no study on 2 versus 4 options, no data on underline cues. The "2 to 4" range is the library's reading of Apple.
- Long-running agents rest on Shape of AI (a catalogue that may date fast) and essays. No user studies on plan approval, interruption, or how often people read logs.
- AI design tools have no subject file (generators of UI, layout assistants). The recipe is built from general patterns.
- Accessibility of AI output (screen readers and live regions, voice for blind users, cognitive load of long answers) is missing here; check 16-accessibility before relying on this file.
- Sycophancy and critic modes rest on argument (Appleton) and one NN/g article, not on studies.
- AI on glanceable displays is covered only by inference (HAX G3 and G8, Litt's HUD, Case). No source tests AI output on a tiny round screen.
- AI-specific deceptive patterns: Brignull's AI chapter was listed, not studied. Persuasion profiling and emotional companions need their own file.
- Weak primary reading: Matuschak's newest pages (404), Pearl's book, Pirolli and Card's papers (foraging matters for AI search answers), Brewster's earcon numbers (unverified).
- Evaluation as design: Shape of AI says caveats need evals behind them, but the library has nothing on how to design or read AI evals.
