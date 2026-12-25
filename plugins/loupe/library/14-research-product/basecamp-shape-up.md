# 37signals: Getting Real and Ryan Singer's Shape Up
Contents: Life and influences, What they believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.

Who: 37signals (the makers of Basecamp: Jason Fried, David Heinemeier Hansson, and designer Ryan Singer) and their two free books. Where: US, remote team, 2003 to now. Why they matter for screen UI: they treat time as the fixed edge of a design. You set how much a thing is worth, then shape the smallest solution that fits. Their interface rules (epicenter first, three states, real words) are short and checkable.

## Life and influences
- Basecamp began in 2003 as an internal tool at a web-design consultancy. Three people built it: Fried led the design, Hansson programmed (and made Ruby on Rails as a by-product), and Singer, then a web designer, carried out the interface [2]. First prototypes were July 2003, launch February 2004 [2].
- Hansson worked only ten hours a week. That limit made them "hammer" the scope to fit a time budget [2].
- Over about 15 years of trial and error they built their own process. Fried's foreword lists what they do not use: waterfall, agile, scrum, daily stand-ups, backlogs, Kanban, velocity tracking [1].
- Singer widened his skills into programming and learned how programmers tame complexity: factoring, levels of abstraction, separation of concerns. He tried to apply them to design and project management [2].
- 2009: the first test of breadboards and scope maps, on the unified sign-in and billing of four products. 2012: Basecamp 2.0 rebuilt from scratch. 2015: they moved to six-week cycles and named "shaping" [2].
- *Getting Real* is the earlier book (2006 by my general knowledge, unverified). It is a web book with guest quotes, including Christopher Alexander, Jef Raskin, Derek Sivers and Dave Thomas [17][23][21].
- *Shape Up* gives the later method. Its authors point to *Competing Against Luck* for the "wrong product" risk [2]. See jobs-to-be-done.

## What they believed
1. Do less than the competition. "One-down" instead of one-up. Fewer features, options, meetings and promises [15].
2. Fix time and budget. Flex scope. Never add time or money, pull back scope. Later is eternal, now is fleeting [16][4].
3. An appetite is not an estimate. An estimate starts with a design and gives a number. An appetite starts with a number and ends with a design [4].
4. "Good" is relative to constraints. With no time limit there is always a better version. When hungry and in a hurry, a hot dog is perfect [4].
5. Shape at the right level of abstraction. Wireframes are too concrete (they box in designers and hide cost). Words are too abstract (no one can trade off) [3].
6. Shaped work is rough, solved and bounded [3].
7. Name the problem as a single story. Ask "when" the thing was wanted, not "what". The calendar request turned out to be "see free spaces", not "do everything a calendar does" [4].
8. Scope grows like grass. Do not fight it. Give teams the tools and authority to cut it, which they call hammering [13].
9. Cutting scope does not lower quality. Picking what matters makes the product better at some things [13].
10. Assign projects, not tasks. Teams find the tasks as they build; imagined tasks are wrong [9].
11. Real running software beats sketches and specs. Real things lead to real reactions [23][34].
12. Say no first. Each yes is a child you adopt. Let repeated requests come back and be your memory [21][22].
13. Take sides. The best software has a vision [20][18].

## How they worked
- Two tracks. Shapers (a small senior group) work in private on what might be built later. Teams build what was shaped earlier [3].
- Shaping has four steps: set boundaries (appetite and problem), rough out the elements, address risks and rabbit holes, write the pitch [3].
- Cycles are six weeks, followed by two weeks of cool-down. Two-week sprints are too short and cost too much planning [8][2].
- A betting table (CEO, CTO, a senior programmer, a product strategist) picks from a few pitches. There is no backlog and no grooming [8].
- The circuit breaker: if the work does not ship in the bet time, it is not extended by default. The team then gets uninterrupted time [8][2].
- Build in vertical slices. Wire one small piece from design to code in the first days, not layers [10].
- Map the project into scopes (named slices of work). Track each on a hill: uphill is figuring it out, downhill is doing it [11][12].
- Start with what is core, small and novel [10].
- Near the end, compare to the baseline (what customers have today), mark nice-to-haves with a tilde, and hammer scope [13].

## What they refused
- Backlogs, estimates, velocity, daily meetings [1][8].
- Functional specs. They are fantasies, they appease, they give an illusion of agreement, they force big decisions when knowledge is least, and they bring feature overload [34].
- Preferences. They avoid decisions and multiply code and bugs [24].
- Lorem ipsum and fake data [36].
- Early perfectionism. Do not fix the headline size in week one [19].
- Formal lab usability tests. They prefer beta features in the real app with real data [25].
- A separate admin interface that gets neglected [33].
- "Redesign" or "2.0" as a project name, which they call a grab-bag [4].
- Giving a team a wireframe and then saying "ignore that" [5].

## Decisions to study
- **The Dot Grid calendar.** A calendar can take six months. With six weeks, the team built about a tenth: a two-month read-only grid, dots for events, and a list below that scrolls to the day. Only about 10 percent of customers had used past calendars [3]. Teaches: the right tenth of a feature.
- **The archive warning.** A customer asked for complex permission rules. The real cause was someone archiving a file without knowing it vanished for everyone. A warning on the archive button replaced a six-week project with a one-day change [4].
- **To-Do Groups patch.** The shapers dictated that completed items stay as they were, with the group name appended. It was messier but removed a deep risk [6]. Teaches: patch a hole in the pitch with a compromise.
- **Autopay breadboard.** In words and arrows, the team found questions the mockup would hide, such as whether turning on Autopay also pays the current invoice [5]. Teaches: debate the connections before the look.
- **A failed bet.** A client-presentation redesign was bet on with no proof a design existed. It was abandoned [6]. Teaches: an unsolved design problem is not a bet.
- **Blank slate (Getting Real).** The first screen has the least data and gets judged hardest. Show what the page will look like, how to start, and what to do now [29].

## Techniques and numbers
- Appetite sizes: small batch (1 or 2 weeks, one designer plus one or two programmers) and big batch (six weeks) [4].
- Cycle: 6 weeks of build, 2 weeks of cool-down [8].
- Pitch has five parts: problem, appetite, solution, rabbit holes, no-gos [7].
- Breadboard notation: places, affordances, connection lines [5].
- Fat marker sketch: strokes so broad you cannot add detail, on paper or an iPad with a big pen [5].
- Rabbit hole check: "is X possible in 6 weeks?" not "is X possible?" [6].
- A well-shaped project has a thin-tailed risk curve. Unknowns make a long right tail [6].
- Scope types: layer cake, iceberg, chowder [11].
- Hill chart: dots for scopes, uphill unknowns, downhill execution. A dot that does not move is a raised hand, so ask what is unknown [12].
- Extend a project only if the rest is true must-haves and all downhill [13].
- If silence runs three days into a project, check in [9].
- QA: one person, at the end, for edge cases [13].
- Getting Real interface rules: epicenter design (design the unit the page cannot live without first, then work outward) [27]; three states (regular, blank, error) [28]; context over consistency [31]; copy is interface design [32]; one interface [33]; interface first [26]; write a one-page story, not a spec [34][35]; real words [36].
- Defaults over preferences: Basecamp shows 25 messages per page and five recent projects, with no options [24].

## Rules for screen UI (Loupe's reading)
1. Set the appetite before you design. Check: the brief says "small (1 to 2 weeks)" or "big (6 weeks)" or an hours budget, before any mockup.
2. Draw the flow in places and affordances first. Check: a words-and-arrows breadboard exists before the first layout.
3. Sketch fat. Check: the first sketches have no type sizes, colours or icons.
4. Write the no-gos. Check: the pitch lists what is left out and why.
5. Name a rabbit hole and patch it. Check: every unsolved design question has a decided answer or a cut.
6. Design the epicenter first. Check: the first thing designed is the one unit the screen exists for. Navigation and footer come last.
7. Design all three states. Check: a screen for regular, blank and error (and offline) exists for each view.
8. Use real words and data. Check: no lorem ipsum and no "test test" in any review build.
9. Decide, do not add a setting. Check: for each preference proposed, a default is chosen and the setting is cut or defended in one line.
10. Compare to baseline when cutting. Check: the scope note says what the user does today without this feature.
11. Build one vertical slice first, with real data, even if ugly. Check: by the first review someone can click through one end-to-end path.
12. Allow context to beat consistency. Check: any deviation from the pattern has a one-line reason tied to the task at that step.

## Tensions
- Shape Up targets the "ship on time" risk and openly leaves the wrong-product risk to other books [2]. Torres and Cagan target that risk [see torres-cagan]. Torres leaves effort out of opportunity ranking, while Shape Up starts from effort (appetite).
- "Test in the wild" refuses lab tests [25]. Spool and Nielsen (in the canon) rely on lab and field tests; Hall says pick the method from the question [see erika-hall].
- Getting Real says consistency is not essential, as long as each page helps with the next step [31]. Apple's HIG, Material and Rams-style rigor in the canon treat consistency as core. For a small custom display, context wins more often.
- No-backlog and "let customers be your memory" [22] suits a product with many users. A solo builder has few users, so a short written list is safer. My view.
- "Avoid preferences" [24] clashes with accessibility needs (text size, motion). Some settings are needs, not tastes. My view; Havoc Pennington (quoted in their chapter) says some have important benefits [24].
- The "you're either on the bus or off" stance [20] assumes users can go elsewhere. Public-service design in the canon (GOV.UK) cannot pick its users.
- Knapp's sprint shares the time-box but starts with a map and ends with a customer test in five days [see jake-knapp-sprint]. Shape Up ends with a shipped feature after six weeks.

## Go deeper
- Shape Up, free online: https://basecamp.com/shapeup. Read chapters 2 to 6 first.
- Getting Real, free online: https://basecamp.com/gettingreal. Read "Build Less", "Epicenter Design", "The Blank Slate", "Avoid Preferences".
- Chapter 4 of Shape Up, "Find the Elements": breadboards and fat marker sketches.
- Chapter 13, "Show Progress": hill charts.
- Chapter 14, "Decide When to Stop": scope hammering.

## Sources
1. Shape Up, Foreword by Jason Fried, https://basecamp.com/shapeup/0.1-foreword (primary)
2. Shape Up, Ch. 1 Introduction, https://basecamp.com/shapeup/0.3-chapter-01 (primary)
3. Shape Up, Ch. 2 Principles of Shaping, https://basecamp.com/shapeup/1.1-chapter-02 (primary)
4. Shape Up, Ch. 3 (appetite, narrow the problem), https://basecamp.com/shapeup/1.2-chapter-03 (primary)
5. Shape Up, Ch. 4 Find the Elements, https://basecamp.com/shapeup/1.3-chapter-04 (primary)
6. Shape Up, Ch. 5 Risks and Rabbit Holes, https://basecamp.com/shapeup/1.4-chapter-05 (primary)
7. Shape Up, Ch. 6 Write the Pitch, https://basecamp.com/shapeup/1.5-chapter-06 (primary)
8. Shape Up, Ch. 8 The Betting Table, https://basecamp.com/shapeup/2.2-chapter-08 (primary)
9. Shape Up, Ch. 10 (assign projects, not tasks), https://basecamp.com/shapeup/3.1-chapter-10 (primary)
10. Shape Up, Ch. 11 (integrate one slice), https://basecamp.com/shapeup/3.2-chapter-11 (primary)
11. Shape Up, Ch. 12 Map the Scopes, https://basecamp.com/shapeup/3.3-chapter-12 (primary)
12. Shape Up, Ch. 13 Show Progress, https://basecamp.com/shapeup/3.4-chapter-13 (primary)
13. Shape Up, Ch. 14 Decide When to Stop, https://basecamp.com/shapeup/3.5-chapter-14 (primary)
14. Shape Up, Conclusion, https://basecamp.com/shapeup/3.7-conclusion (primary)
15. Getting Real, Build Less, https://basecamp.com/gettingreal/02.1-build-less (primary)
16. Getting Real, Fix Time and Budget, Flex Scope, https://basecamp.com/gettingreal/02.4-fix-time-and-budget-flex-scope (primary)
17. Getting Real, Embrace Constraints, https://basecamp.com/gettingreal/03.4-embrace-constraints (primary)
18. Getting Real, What's the Big Idea, https://basecamp.com/gettingreal/04.1-whats-the-big-idea (primary)
19. Getting Real, Ignore Details Early On, https://basecamp.com/gettingreal/04.2-ignore-details-early-on (primary)
20. Getting Real, Make Opinionated Software, https://basecamp.com/gettingreal/04.6-make-opinionated-software (primary)
21. Getting Real, Start with No, https://basecamp.com/gettingreal/05.3-start-with-no (primary)
22. Getting Real, Forget Feature Requests, https://basecamp.com/gettingreal/05.7-forget-feature-requests (primary)
23. Getting Real, Race to Running Software, https://basecamp.com/gettingreal/06.1-race-to-running-software (primary)
24. Getting Real, Avoid Preferences, https://basecamp.com/gettingreal/06.4-avoid-preferences (primary)
25. Getting Real, Test in the Wild, https://basecamp.com/gettingreal/06.6-test-in-the-wild (primary)
26. Getting Real, Interface First, https://basecamp.com/gettingreal/09.1-interface-first (primary)
27. Getting Real, Epicenter Design, https://basecamp.com/gettingreal/09.2-epicenter-design (primary)
28. Getting Real, Three-State Solution, https://basecamp.com/gettingreal/09.3-three-state-solution (primary)
29. Getting Real, The Blank Slate, https://basecamp.com/gettingreal/09.4-the-blank-slate (primary)
30. Getting Real, Get Defensive, https://basecamp.com/gettingreal/09.5-get-defensive (primary)
31. Getting Real, Context Over Consistency, https://basecamp.com/gettingreal/09.6-context-over-consistency (primary)
32. Getting Real, Copywriting is Interface Design, https://basecamp.com/gettingreal/09.7-copywriting-is-interface-design (primary)
33. Getting Real, One Interface, https://basecamp.com/gettingreal/09.8-one-interface (primary)
34. Getting Real, There's Nothing Functional About a Functional Spec, https://basecamp.com/gettingreal/11.1-theres-nothing-functional-about-afunctional-spec (primary)
35. Getting Real, Write Stories, Not Details, https://basecamp.com/gettingreal/11.3-tell-me-a-quick-story (primary)
36. Getting Real, Use Real Words, https://basecamp.com/gettingreal/11.4-use-real-words (primary)
Not read: Shape Up ch. 7 (bets, not backlogs), ch. 9, ch. 15 and the appendices; the other Getting Real chapters. Dates of both books are general knowledge (unverified).
