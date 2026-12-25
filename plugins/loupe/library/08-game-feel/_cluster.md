# Game feel and game UX

## Covers
- shigeru-miyamoto.md: strong. Primary Iwata Asks interviews (New Super Mario Bros. Wii Vol 1, Mario 25th) on teaching by level design, the jump and the help block. The Galaxy and 3D Land interviews could not be read, so claims from them were cut.
- celia-hodent.md: strong. Her own site pages (all read) give primary talks and papers with numbers on memory, onboarding, affordances and ethics.
- ueda-chen.md: Chen strong (thesis plus two interviews, all read); Ueda thin (Wikipedia only: the New Yorker piece and the roundtable could not be read). "Design by subtraction" is quoted on Wikipedia as his own phrase.
- steve-swink.md: medium. One long primary article plus Wikipedia and an academic survey. The book and his blog posts were not read.
- juice.md: medium. Hunicke, Doucet and Saltsman are primary. The two named GDC talks could not be read (YouTube blocked), so their detail is thin.
- masahiro-sakurai.md: medium. The full Kid Icarus Iwata Asks (8 pages) is primary. Two Famitsu column translations were checked. The YouTube series was not read.
- jesse-schell.md: thin. Publisher chapter list, Schell Games page, TED summary and Wikipedia only. Lens content is unverified.
- raph-koster.md: thin. Two articles and a bio. His own site was blocked, and "A Theory of Fun" is only general knowledge.

## Ideas the field shares
1. Feel is a design object, built from input, response, context, polish, metaphor and rules. (Swink; echoed by Hunicke, Hodent, Pichlmair)
2. The first minute teaches. The level or screen is the tutorial. (Miyamoto, Hodent)
3. Prototype the control with no goal first. If moving is not pleasant, nothing on top saves it. (Swink, Miyamoto's garden, Chen's prototypes)
4. Tune by hand with numbers, in the real build, until it feels right. (Saltsman, Miyamoto, Sakurai)
5. Feedback must be fast, in the player's receptive moment, and matched to the weight of the action. (Hunicke, Sakurai's hitstop, Hodent on attention)
6. Remove before you add: find the core and cut the rest. (Sakurai's fun core, Ueda, Doucet's oil, Hodent's 3-item limit)
7. The player must blame themselves, not the system, and must know why an outcome happened. (Miyamoto, Koster's notoriety UI)
8. Challenge must fit the person. Give the player choice inside the world. (Chen's flow and active DDA, Miyamoto's Super Guide, Sakurai's Intensity)
9. Watch behaviour, not only words. Tester opinion is biased. (Sakurai, Hodent, Miyamoto's watchers)
10. Start from a target feeling or experience. (Chen, Schell's "experience in the player's mind")
11. Psychology gives limits: working memory, attention, reward schedules, motivation. (Hodent, Chen via Csikszentmihalyi)
12. Engagement tools have an ethical edge. (Hodent on loot boxes and dark patterns, Kao's study on too much juice; Koster lists retention levers without an ethics test)

## Main disagreements
- Miyamoto opposes player-chosen difficulty and key setup. Sakurai added both. Chen wants the choice built into the world, not a menu.
- Purho says juice always helps. Hunicke, Doucet and Kao say it can be empty or too much. Ueda and Chen use almost none.
- Chen warns that frequent choices break flow. His own Traffic Light test showed it. Sakurai's Intensity setting is a single, up-front choice.
- Koster's view of fun as learning (general knowledge, unverified) implies that mastery ends fun, while his retention levers try to extend it. Hodent adds ethics to retention.
- Swink treats polish as part of feel. Others (Pichlmair) split tuning, juicing and streamlining.
- Passive adaptive difficulty: Chen rejects it. Others use analytics to tune quietly.
- Schell's lens lists give breadth. Swink and Saltsman say only a running prototype can show feel.

## The 10 strongest rules for screen UI
1. Teach with the object, not with text, on the first screen. Check: five new users do the right first action in 30 seconds with no help text.
2. Respond to every touch inside 100 ms with a visible and audible change (the 100 ms figure is a rule of thumb, unverified here). Check: at 60 fps, touch to first change is under 6 frames.
3. Prototype one control with no goal and tune it until it is pleasant. Check: five people use a blank screen with one control for a minute and ask to continue.
4. Show at most 3 new things at once to a learner. Check: count new terms or controls per onboarding step; 3 or fewer.
5. Scale feedback with consequence, ease it, and cap it. Check: a delete has more feedback than a toggle, there is no linear tween, and the last 30% of a shake holds under 10% of the amplitude.
6. Remove pain before adding pleasure. Check: count taps and waits on the top task and cut the useless ones before any effect work.
7. Let the user choose challenge or depth inside the product, and never block on one hard step. Check: every blocking step has a way around it or a hint after repeated failure.
8. Make failures the user's own and explain the cause. Check: after any loss or error, a line states what caused it, before the next action.
9. Subtract: delete one element per review and keep the removal if tests do not notice. Check: the review log lists one removal each cycle.
10. Do not use variable-ratio or manipulative rewards for money, and offer reduced motion. Check: random paid rewards show odds or are absent, and a switch turns off shake and big motion.

## Techniques and numbers worth adopting
- Time thresholds: about 100 ms for instant response, about 1 s for continuity. (A common rule of thumb. I did not find it in the Swink or Pichlmair texts: unverified.)
- Coyote time of up to 50 ms (Disc Room) and jump or input buffering of 1 to 2 frames (Mario) to 0.23 s (Braid). Use as forgiveness on touch and tap targets. (Pichlmair survey)
- Hit areas forgive by a few pixels. Canabalt allows 8 px. (Saltsman)
- Tuning in steps: Canabalt's speed tiers (+50, +30, +20, +10) and a 30% slow on a hit. (Saltsman)
- Screenshake kinds: diminishing, directional, zoom, noise. Horizontal-only reads as "no". (Stuff Made By Dave)
- Hitstop scales with damage and has a maximum. (Sakurai)
- Intensity-style dial: a visible 0 to 9 setting with a price. (Sakurai)
- Working memory 5 plus or minus 2; 3 items while learning; Warframe lost about 20% of all players in the first hour. (Hodent)
- Playtest questions: what is this, how do you use it, why does it matter. (Hodent)
- Flow zone with a fuzzy safe band between anxiety and boredom; flOw's 20 levels with a one-level setback on failure. (Chen)
- Hint after 8 lost turns, with a medal for not using it. (Super Guide)

## What is new compared with the canon
- The canon (Rams, Norman, Nielsen) gives principles for static tools. This field adds time: feel is a shape over milliseconds, and it can be tuned by number.
- Norman's mapping and feedback become a craft with a vocabulary (ADSR, hitstop, coyote time). It adds that response must also be pleasant, not only clear.
- Hodent gives game-ready limits from the same psychology: a 3-item learning cap and an onboarding loss figure. It is more strict than Nielsen's heuristics.
- Miyamoto and Chen put teaching and difficulty in the design of the world, which is a stronger form of "no manual".
- Sakurai's disassembly and reassembly is like Rams' "less but better", but it is applied to a running prototype and judged in frames.
- The field disagrees with the calm canon on juice: it values loud feedback. Restraint comes back through Ueda, Chen and Doucet's oil.
- It adds a hard ethics test on reward design, which the older canon does not have.

## Best sources to go deeper
- Swink, "Game Feel: The Secret Ingredient". https://www.gamedeveloper.com/design/game-feel-the-secret-ingredient
- Iwata Asks: New Super Mario Bros. Wii Vol 1 (Miyamoto). https://iwataasks.nintendo.com/interviews/wii/nsmb/0/0/
- Iwata Asks: Kid Icarus Uprising (Sakurai). https://iwataasks.nintendo.com/interviews/3ds/kidicarus/0/0/
- Jenova Chen, "Flow in Games". https://www.jenovachen.com/flowingames/Flow_in_games_final.pdf
- Hodent, "The Gamer's Brain Part 2" (GDC16). https://celiahodent.com/gamers-brain-ux-onboarding/
- Hunicke, "Loving Your Player With Juicy Feedback". http://2009.dconstruct.org/podcast/juicyfeedback
- Doucet, "Oil it or Spoil it". https://www.fortressofdoors.com/oil-it-or-spoil-it/
- Saltsman, "Tuning Canabalt". https://www.gamedeveloper.com/design/tuning-canabalt
- Pichlmair and Johansen, "Designing Game Feel. A Survey". https://arxiv.org/abs/2011.09201
