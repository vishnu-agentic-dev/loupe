# Design systems in practice: Nathan Curtis, Jina Anne, Alla Kholmatova
Contents: Who, Life and influences, What they believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.

Who: three voices on how design systems are built and kept alive. Nathan Curtis (EightShapes, USA) wrote the best-known practice essays. Jina Anne (USA) pushed design tokens and open, community-led systems at Salesforce and after. Alla Kholmatova (UK) wrote *Design Systems* (Smashing, 2017). Years: about 2014 to now. Why they matter for screen UI: they cover the layer under the components, which is names, tokens, language and who owns what.

Coverage warning: Medium blocked every fetch, so Nathan Curtis's own essays were not read. This file is thin on him. His section rests on second-hand mentions and is marked unverified. Jina Anne and Kholmatova are covered through their own site, the publisher page and primary tool docs.

## Life and influences
- Jina Anne calls herself a design systems advocate in the Bay Area, a designer who codes. Her projects include Clarity, Design.Systems, Design Tokens, Sass and community Slack and Mastodon groups [3]. She led the Salesforce Lightning Design System and its token set (unverified: role and the claim she named "design tokens" around 2014).
- Salesforce's Lightning Design System (SLDS) publishes its token list as a public page, with categories and a "themeable" flag [4].
- Alla Kholmatova was a senior product designer at FutureLearn. Her book took 18 months of research and interviews with Airbnb, Atlassian, Eurostar, TED and Sipgate. It runs 288 pages, Smashing Press, September 2017 [1][2].
- Nathan Curtis runs EightShapes (unverified). Later writers build on his "doneness matrices" [8] and his dependency essay [9].
- The tokens idea became a standard: the W3C Design Tokens Community Group published a first stable format in 2025.10, with Figma, Adobe, Sketch, Framer and others listed as adopters [5][6].

## What they believed
1. Design systems are for people. Be open, inclusive and community-driven. Share what you learn (Jina Anne) [3].
2. The system is a way of working, not an artifact. "There is no design system" means: do not stop at the style guide site or the UI kit (Jina Anne, paraphrased) [3].
3. Tools and stacks change. Stay agnostic and plan for the future [3].
4. Shared ownership. Anyone should be able to contribute. Close gaps between design and code rather than only bridge them [3].
5. Hybrids are welcome. Do not bucket people as only design or only engineering [3].
6. Show, do not tell. Win adoption with small visible wins [3].
7. A system is a shared language that lets a team render a designer's intent in the same way each time. It is about language and habits more than about tools (Kholmatova's frame, from the publisher page) [1].
8. Patterns come in two kinds. Functional patterns are buttons and fields. Perceptual patterns are style: color, type, icon style, motion, tone. The two together form the product's language [1].
9. Most systems fail. They get stale or lack traction. Effective ones balance reuse, consistency and creative brand expression [1].
10. A token is a named design decision. It replaces a raw hex or pixel value, so one change flows everywhere [4][5].

## How they worked
- Kholmatova's method: define design principles first, then run a purpose-directed interface audit, then split patterns into functional and perceptual, then build a pattern library, then document and evolve [1].
- Her book is in two parts. Part 1 is foundations (system, principles, functional patterns, perceptual patterns, shared language). Part 2 is process (system parameters, planning, systemizing functional and perceptual patterns, pattern libraries) [1].
- Tokens workflow: keep one source of truth as JSON. A build tool transforms it per platform and writes files (the page names no formats; Sass, CSS, Swift and Android are unverified examples). Style Dictionary runs these steps: parse config, find token files, deep merge, preprocess, transform, resolve aliases like `{size.font.base}`, format into files, run actions [7].
- Governance by checklist (a Curtis idea, as described by a later writer): a component matrix with a "definition of ready" and a longer "compliant contribution" list, split into phases such as consolidate design, deliver, reach compliance. One team had 32 steps [8].
- Dependency awareness: map which tokens feed which components before you change a token [9].

## What they refused
- A pretty documentation site with no practice behind it [3].
- Silos between design and engineering [3].
- Gatekeeping contributions. Raise the floor with checklists, not walls [3][8].
- Big-bang rollouts. Prefer incremental wins [3].
- Lock-in to one tool [3][5].

## Decisions to study
- SLDS token categories: colors (background, text, border), font, font size, line height, opacity, spacing, radius, sizing, shadow, time, touch, media query, z-index. Some tokens are themeable (brand). Lesson: a small, named list covers almost all of a UI [4].
- The DTCG format: a token is a name plus a value, with type (color, size, duration) and description. Aliases let one token point to another. Lesson: a shared format lets tools talk to each other [5][6].
- Style Dictionary's pipeline: tokens are data, output is code per platform. Lesson: write once, emit many [7].
- Kholmatova's split of functional and perceptual patterns. Lesson: you can audit "feel" as a set of patterns too, not only components [1].
- A compliance matrix. Lesson: make hidden work visible so stakeholders see what one button costs [8].

## Techniques and numbers
- Token tiers (common practice, unverified here): raw values, then semantic names (text-primary), then component use. Alias semantic to raw so themes swap one layer.
- Spacing and type guidance from a Figma-run guide (written by others, not Curtis): 8pt linear scale with a 4pt half step; line heights divisible by 4; base body line height about 1.5 [10].
- Keep font weights few. Where possible get hierarchy from size instead of another weight [11].
- Linear's theme generator reduced 98 variables per theme to 3 inputs (base, accent, contrast). See linear-method.md.
- Kholmatova's audit asks, for each pattern: what is its purpose, where is it used, how many variants exist [1].
- DTCG types to start with: color, dimension (size), duration, font family, font weight, shadow, cubic bezier (spec lists color, size, duration as examples) [5].

## Rules for screen UI (Loupe's reading)
1. Never hard-code a color, size, radius, shadow or duration in a component. Check: search the code for raw hex values and px literals outside the token file.
2. Name tokens by role, not appearance. Check: "text-secondary" not "gray-600" in component code.
3. Keep one source of truth for tokens and generate platform files from it. Check: only one file is edited by hand.
4. Separate functional patterns (components) from perceptual patterns (type, color, motion, voice) and audit both. Check: the system doc has a motion page and a tone page.
5. Write design principles that can decide a dispute. Check: each principle has a "so we choose X over Y" line.
6. Make a contribution checklist before you accept a new component. Check: new component has docs, states, a11y notes and a usage do and don't.
7. Check what a token touches before you change it. Check: you can list the components that use it.
8. Add a system piece only after the same need appears in a second place. Check: two real uses are cited in the proposal.
9. Support themes from day one with semantic tokens (light, dark, high contrast). Check: swapping the theme file changes the whole UI with no component edit.

## Tensions
- Frost wants an atomic taxonomy. Kholmatova and Anne stress language and people over taxonomy. Saarinen (linear-method.md) prefers whole components over atoms.
- Many tokens help scale but can freeze taste. Rauno's and Emil's work (rauno-freiberg.md, emil-kowalski.md) shows details like easing and press scale that tokens often skip.
- For a solo builder the full machinery (matrix, governance, Style Dictionary) is more than needed. A small token file and a dozen components is enough.
- Rams-style restraint says "less". System culture can add components for completeness. Count components as cost.

## Go deeper
- Jina Anne's site: https://jina.design/ . Her stance and community links.
- Kholmatova's book page (free PDF sample on design principles): https://www.smashingmagazine.com/design-systems-book/ . The structure and what it promises.
- SLDS design tokens: https://www.lightningdesignsystem.com/design-tokens/ . A real token list.
- Design Tokens Community Group: https://www.designtokens.org/ . The format and adopters.
- Style Dictionary architecture: https://styledictionary.com/info/architecture/ . How a token build works.
- Nathan Curtis on Medium (EightShapes): "Team Models for Scaling a Design System", "Space in Design Systems". Not read; fetch by hand.

## Sources
1. https://www.smashingmagazine.com/design-systems-book/ (secondary, publisher page; read in full)
2. https://www.smashingmagazine.com/printed-books/design-systems/ (secondary, publisher page)
3. https://jina.design/ (primary; Jina Anne's approach page)
4. https://www.lightningdesignsystem.com/design-tokens/ (primary, official token page; read the top and category list)
5. https://www.designtokens.org/ (primary, W3C community group home)
6. https://www.designtokens.org/tr/drafts/format/ (primary, draft spec; read the introduction and terms)
7. https://styledictionary.com/info/architecture/ (primary, tool docs)
8. https://www.designsystems.com/keeping-design-system-contributions-in-check/ (secondary; by Wart Burggraaf, cites Nathan Curtis's doneness matrices)
9. https://smart-interface-design-patterns.com/articles/dependencies-design-systems/ (secondary; Vitaly Friedman points to Curtis's "Dealing With Dependencies")
10. https://www.designsystems.com/space-grids-and-layouts/ (secondary; by Elliot Dahl)
11. https://www.designsystems.com/typography-guides/ (secondary)
Not read: any Nathan Curtis essay (Medium blocked), the Kholmatova book itself. Unverified from memory: Curtis's role at EightShapes, Anne's Salesforce role and naming of tokens, the three-tier token scheme.
