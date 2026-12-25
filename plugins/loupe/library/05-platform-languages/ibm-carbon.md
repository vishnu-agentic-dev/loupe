# IBM Design Language and Carbon
What it is: IBM's brand-wide design philosophy and principles (the IBM Design Language) and Carbon, its open-source design system for software. Where: USA (IBM, Armonk), design programme from 1956, Carbon from about 2015. Why it matters for screen UI: it joins a clear modernist philosophy to a very exact system (a grid built on halving, a formula type scale, two kinds of motion) that an AI can follow.

Contents: What it is, History, What they believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.

## What it is
- IBM Design Language (IBM DL): a point of view, four principles, a typeface (IBM Plex), a colour palette led by blue, a 2x grid, icons, illustration, layout and animation guidance [1][2][3][5][6].
- Carbon: "IBM's open-source design system for products and digital experiences", built on the IBM DL. It has code, design kits and guidelines [9].
- Carbon is one core that other libraries extend: Carbon for Products, for AI, for Charts and community packages [9].
- Carbon's values: open, inclusive, modular and flexible, puts the user first, builds consistency [9].
- Enterprise Design Thinking is IBM's team method: a Loop (observe, reflect, make) and Hills, Playbacks and Sponsor Users [15].

## History
- 1956: Thomas J. Watson Jr. asked Eliot Noyes to build IBM's first company-wide design programme. Noyes worked with Paul Rand and Charles and Ray Eames. It is called the first comprehensive design programme in American business [16].
- The IBM DL says IBM borrows "modernist attitudes and approach", not a mid-century look. Noyes taught that brand is character built through curation. Rand taught endless experimentation. The Eameses added play [1].
- Later, IBM rebuilt design inside the company at scale (in the 2010s, with IBM Design Thinking). Details of that story: unverified here.
- IBM Plex was designed by Mike Abbink with Bold Monday. It is open source [12][17].
- Carbon is run by a team inside IBM. It is open and takes outside contributions [9].

## What they believed
1. "Design is how we build bonds." Given IBM's scale, good design is a responsibility, not an option [1].
2. Aesthetic is part of function. The IBM DL quotes Paul Rand: without aesthetic design is "humdrum repetition" or "a wild scramble for novelty" [1].
3. Everything communicates, including what you do not do [1][2].
4. Four principles. Carefully Considered, Uniquely Unified, Expertly Executed, Positively Progressive [2].
5. Time is a by-product. IBM says: "A by-product of every experience with IBM should be time" (saved or well spent) [1].
6. Layout has three qualities: essential, dynamic, engineered. Essential means form follows function and "nothing is gratuitous". Engineered means "nothing is arbitrary" [3].
7. Motion must serve a purpose. It is effective, concise, simple and engineered [6].
8. Users come before features. Teams are measured by how well they meet user needs, not by the features they ship [15].
9. Everything is a prototype. Commit to an idea, then keep improving it [15].

## How they worked
- The Loop: observe real users in their world, reflect as a team, make something concrete. Do all three in any order. Observe plus reflect without making is "analysis paralysis". Make plus reflect without observing is "blind faith" [15].
- Hills: state success as one user outcome, not a feature list. Playbacks: tell the user's story back to stakeholders. Sponsor Users: real users join from the start [15].
- Teams are diverse and empowered. They have all the skills to ship their outcome and own daily decisions [15].
- A test for any piece of work: "If you covered up our logo or name, would you identify an execution as being designed by IBM?" [2]
- Write the system down as code, tokens and numbers. Carbon shows a formula for type and a table for spacing [11][12].

## What they refused
- Anything gratuitous. "Have we removed everything gratuitous?" [2]
- Cartoon motion: no squash and stretch, no bounce, no long exponential settle [7].
- Centred, ornamental typography. Flush left is the standard "because it is functional, modern, timeless" [5].
- Crowded layouts. Using all the space does more harm than good [4].
- Stacked emphasis styles ("belt and suspenders": several styles doing one job, such as bold plus italic) [5].
- Decoration as exaggeration. IBM says exaggeration is not decoration for visual interest. It must show function and purpose [7].

## Decisions to study
- The 2x grid. Column counts double at each breakpoint: 4, 8, 16. The mini unit is 8px (the page does not use the words "divide or double"; that summary is ours). Padding is 16px at all standard breakpoints. Type aligns to the padding edge [10]. Lesson: one rule (halve or double) removes most layout debate.
- The type formula. One equation sets all sizes from a 12px start: 12, 14, 16, 18, 20, 24, 28, 32, 36, 42, 48 and up [12]. Lesson: a scale from a formula is easy to extend and check.
- Two motion types. Productive is quick, subtle and efficient. Expressive is vibrant and visible, kept for rare, important moments [13]. Lesson: separate daily work from special moments, and ration the second one.
- Two type sets. Productive (denser, fixed) for product screens, expressive (larger, responsive) for editorial and marketing [12]. Lesson: one brand, two densities.
- Hills instead of feature lists [15]. Lesson: a goal written as a user outcome can be tested.
- Carbon for AI marks AI-made content with a distinct label and "light-inspired" style [9]. Lesson: tell the user where a machine made the answer.

## Techniques and numbers
- Mini unit 8px. Breakpoints: small 320px (4 columns), medium 672 (8), large 1056 (16), xlarge 1312 (16), max 1584 (16). Margins 0px at small, 16px at medium to xlarge, 24px at max [10].
- Gutter: 32px total when present (16px padding on each side of a box). A gutterless grid is fine for closely related content [10].
- Spacing tokens (px): 2, 4, 8, 12, 16, 24, 32, 40, 48, 64, and more. Multiples of 2, 4 and 8 [11].
- Type scale (px): 12, 14, 16, 18, 20, 24, 28, 32, 36, 42, 48, 54, 60, 68, 76, 84, 92. Formula: step n = step n-1 + (INT((n-2)/4) + 1) x 2 [12].
- Easing, productive: standard cubic-bezier(0.2, 0, 0.38, 0.9); entrance (0, 0, 0.38, 0.9); exit (0.2, 0, 1, 0.9) [13].
- Easing, expressive: standard (0.4, 0.14, 0.3, 1); entrance (0, 0, 0.3, 1); exit (0.4, 0.14, 1, 1) [13].
- Duration tokens: fast-01 70ms (button, toggle); fast-02 110ms (fade); moderate-01 150ms; moderate-02 240ms (expansion, toast); slow-01 400ms (large expansion). Bigger distance means longer time, on a non-linear scale [13].
- Exit easing speeds up as the element leaves. A panel that stays near and can return uses standard easing [13].
- Plex has wide tracking and needs space. Flush left, curly quotes, minimal styles [5].
- Accessibility: the IBM Accessibility Checklist (based on WCAG AA, Section 508 and EU rules). About 4% of people have low vision [14].

## Rules for screen UI (Loupe's reading)
1. Remove everything gratuitous. Check: for each element, name the user task it supports; delete the ones with none.
2. Build layout from one halving or doubling rule. Check: all widths and gaps are multiples of 8px, and column counts are 4, 8 or 16.
3. Generate the type scale from a rule. Check: all sizes belong to one list; no stray size.
4. Align type to the padding edge, flush left. Check: text left edges share the same line within a card.
5. Keep productive motion at 70 to 240ms and use expressive motion rarely. Check: a count of expressive animations per screen is at most one.
6. Speed up on exit, slow down on entrance. Check: exits use accelerating curves and are not longer than entrances.
7. State goals as user outcomes. Check: each task or milestone has a sentence "A user can ... in ... " that a test can pass or fail.
8. Use user observation first. Check: before a screen is accepted, someone watched a real user use a version of it.
9. Use few type styles. Check: no two styles in one view do the same job.
10. Mark AI output. Check: any machine-made text or action has a visible, consistent label.
11. Keep brand test: cover the logo. Check: the screen still looks like the same product family.

## Tensions
- Modernist philosophy versus enterprise software. The IBM DL speaks of Rand and Eames; Carbon screens are dense data tables. The philosophy is closer to the user's calm taste than the product is [1][9].
- Rams and Swiss grid: IBM's grid and type formula share the same spirit (Müller-Brockmann, in the canon). IBM adds a formula and tokens, and does not rely on a designer's eye [10][12].
- Material and Fluent use bounce, springs, blur and colour for feeling. IBM refuses bounce and squash [7]. IBM is the strictest of the large systems on motion.
- IBM's dynamic quality asks for asymmetry and surprise [3]. This sits beside "engineered" and "essential". The two sides conflict when a team has no designer to judge the balance.
- Design thinking as a process is often criticised as ritual. IBM's own framework says "everything is a prototype" and "you never feel done" [15]. Evidence of results here is IBM's own (Forrester figures on its page were not verified).

## Go deeper
- IBM Design Language, Philosophy: point of view and principles. https://www.ibm.com/design/language/philosophy/pov/
- IBM Design Language, Animation: overview and classic principles. https://www.ibm.com/design/language/animation/overview/
- Carbon, 2x Grid, Spacing, Motion and Typography pages. https://carbondesignsystem.com/guidelines/2x-grid/overview/
- IBM Enterprise Design Thinking framework. https://www.ibm.com/training/enterprise-design-thinking/framework
- Wikipedia, Eliot Noyes: how IBM's first design programme started. https://en.wikipedia.org/wiki/Eliot_Noyes

## Sources
1. https://www.ibm.com/design/language/philosophy/pov/ (primary)
2. https://www.ibm.com/design/language/philosophy/principles/ (primary)
3. https://www.ibm.com/design/language/layout/overview/ (primary)
4. https://www.ibm.com/design/language/layout/tips-and-techniques/ (primary)
5. https://www.ibm.com/design/language/typography/type-basics/ (primary)
6. https://www.ibm.com/design/language/animation/overview/ (primary)
7. https://www.ibm.com/design/language/animation/classic-principles/ (primary)
8. (removed: page was not cited)
9. https://carbondesignsystem.com/all-about-carbon/what-is-carbon/ (primary)
10. https://carbondesignsystem.com/guidelines/2x-grid/overview/ (primary)
11. https://carbondesignsystem.com/guidelines/spacing/overview/ (primary)
12. https://carbondesignsystem.com/guidelines/typography/overview/ (primary)
13. https://carbondesignsystem.com/elements/motion/overview/ (primary)
14. https://carbondesignsystem.com/guidelines/accessibility/overview/ (primary, first part)
15. https://www.ibm.com/training/enterprise-design-thinking/framework (primary)
16. https://en.wikipedia.org/wiki/Eliot_Noyes (secondary)
17. https://en.wikipedia.org/wiki/IBM_Plex (secondary)

Not read: Phil Gilbert's interviews (Fast Company, Wired and HBR pages were blocked or moved) and the IBM Design Thinking history. The 1950s to 1970s IBM design history comes only from the IBM DL page and Wikipedia.
