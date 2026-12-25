# Vitaly Friedman and Adam Argyle: patterns and platform CSS
Contents: Who, Life and influences, What they believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.

Who: Vitaly Friedman, UX and front-end writer and trainer, author of the Smart Interface Design Patterns course and over 600 Smashing Magazine articles. Adam Argyle, CSS teacher and speaker, creator of Open Props, the GUI Challenges show and nerdy.dev. Where: web, 2010s to now (Friedman's Smashing years are not dated on the pages read). Why they matter for screen UI: Friedman states small, testable interface rules. Argyle shows how to build the same parts with plain CSS and HTML that works in many states.

Coverage note: for Argyle I read his own code, sites and web.dev articles, but not his talks. The Chrome view-transition pages I read are by Bramus (Chrome team), not by Argyle, so I use them only as platform facts. No Wikipedia article exists for Friedman.

## Life and influences
- Smashing Magazine's author page says Friedman "loves beautiful content", runs front-end and UX workshops, solves "complex UX, front-end and performance problems", and runs Smart Interface Design Patterns. It counts 613 articles [1].
- His course page: 100 patterns with live examples, 15 hours of video, 40 lessons, plus live UX training [2]. Newer course topics on the page: measuring UX impact and design patterns for AI interfaces [3].
- His articles build on others: NN/g studies (accordion icons), GOV.UK and NHS design systems, Carbon (IBM), UX Myths (Gócza and Kollin), Alan Weibel's agentic experience work [4][5][6][7]. He is a curator and synthesizer, and he says so.
- Argyle's GitHub profile reads "Teacher, Speaker, @csswg, creator of Open Props and VisBug" [14]. His nerdy.dev feed tags older posts "devrel@google", and one post says he was a Googler whose role was eliminated, so he worked at Google on the Chrome team in the past [13].
- Open Props now lists 500+ props [11]. (The 2021 announcement date and the "350 variables" count are unverified: no fetched page shows them.) nerdy.dev has a post marking 28 years of CSS [13].
- GUI Challenges is a YouTube show where Argyle builds a component his own way and then invites you to do it your way. The repo holds the components, "accessible, responsive, adaptive and cross browser" [15].

## What they believed
1. Obvious wins. He says hamburger icons never beat a plain text "Menu" button in his usability sessions (Friedman, his own claim, no data shown) [4].
2. Remove ambiguity: if it is a link, underline it. If it opens an accordion, use a caret. Never split one control into two actions [5][8].
3. Do not trust slogans such as the 3-clicks rule or 7 plus or minus 2. What matters is how many things a person must hold in working memory [6].
4. Complexity is fine if it matches the real task. Expert software must be complex. Avoid confusion, not complexity [6].
5. Reduce cognitive load by three means: fewer and clearer choices, task-ordered structure, and less memory demand [6].
6. Errors are a design task. Show them where the person is looking, and not by color alone [7].
7. Agents are users. Make a product machine-readable, safe to retry and easy to recover from. Aim to calibrate trust, not maximize it [9].
8. CSS should be a platform you configure with variables, math and native features, with little JavaScript (Argyle) [10][11].
9. A component should work without JavaScript where it can, and a user's preferences (motion, scheme, contrast) should be honored by default (Argyle) [11][16].
10. Reserve pure black and white for the strongest highlights and shadows. Tint neutrals with the brand hue so the page feels harmonious (Argyle) [17].

## How they worked
- Friedman reads the research and the design systems of public teams, reduces each topic to a short pattern with examples, and puts it in articles and a video library [2][4].
- He lists states and cases in full (for drag and drop: component, drop zone and cursor states) [18].
- Argyle builds a component in the open, lists the platform features it combines, and gives the code and a demo. His sidenav post combines a `:target`-style hash, CSS Grid, transforms and `prefers-reduced-motion` [16].
- Open Props ships as many small files, so you can load only the easings or animations you need [11].
- Both link to other people's tools and studies instead of keeping a private system. Friedman's article on dependencies lists six Figma helpers by their authors [19].

## What they refused
- Hamburger icons, carousel progress dots with tiny hit areas, auto-advancing carousels (7s delay and a pause if you must), tooltips that cover inputs, toasts for error messages [4][20][7].
- Fixed, uneditable country codes in phone inputs. Input masks that fight pasted numbers [21].
- Split menus where the icon and label do different things [8].
- Links that open in new tabs by default, and link text like "click here" [5].
- Generic AI output in design systems. His 2026 summary of a field study says AI "hallucinates components and tokens that don't exist" without guardrails [22].
- Argyle: pure black text as the default (reserve black and white for the strongest highlights and shadows) [17]. He also shows CSS replacing code that once needed scripts or libraries [13].

## Decisions to study
- Error messages above the input. Below-field errors get hidden by magnifiers, the mobile keyboard and autofill. The cost is layout shift, which he accepts in forms and avoids in tables [7].
- Tooltips on tap, not hover, or replaced by inline details, so the error, hint and input all stay visible [7].
- Phone number input: allow free typing, accept pasted international numbers, never lock the country code. Number lengths differ from 7 to 15 digits [21].
- Time zones: people think in cities, not zones. Offer autocomplete by city. GMT was better understood than UTC in the study he cites. There are 352 zones and 245 abbreviations [23].
- Badges are static. Tags can be static or interactive. Chips and pills are visual styles for interactive tags [24].
- Argyle's sidenav: one `<aside>` that is a fixed column on desktop and a hash-driven overlay below 540px, with two links that set `#sidenav-open` and an empty hash, so the menu works with no JavaScript [16].
- Open Props: sizes as a scale, easing as numbered families, and `linear()` for spring easing [12].

## Techniques and numbers
- Carousels: replace dots with labels or thumbnails, group prev/next buttons (above on desktop, below on mobile), and if auto-advance is unavoidable, wait 7s and allow pause [20].
- Links: use `text-decoration-thickness` to thin underlines, a bright yellow focus background (NHS example), visited state in a different color (GOV.UK) [5].
- Drag and drop states: component resting, lifted, in transit, dropped, error, success. Drop zone empty, hidden, revealed, disabled, ready, contentful. Always add a keyboard way [18].
- Agentic autonomy levels: Suggest, Draft, Confirm, Bounded, Monitor. Set by reversibility and impact. A 7-step agent journey starts with discovery, then identity and permission, then instructions, then safe execution (with retries that do not double-book) [9].
- Open Props: 500+ props, about 4.0kB brotli for the full file. Size scale in rem and in px: 4, 8, 16, 20, 24, 28, 32, 48, 64, 80, 120, 160, 240, 320 and 480px. Fluid sizes use `clamp()`, for example `clamp(1rem, 2vw, 1.5rem)`. Easing: `--ease-1` to `--ease-5` (all `cubic-bezier(.25, 0, ...)`), in and out families, `--ease-spring-*` built with `linear()`. Custom media: `--motionOK`, `--OSdark`, `--highContrast`, `--useDataOK`. Shadows use a shared color and a strength variable [12].
- Color scheme post: one brand base in HSL, then 2 text colors, 4 surfaces and 1 shadow color. Text 1 is 10 percent lightness in a light scheme. CSS `calc()` adjusts lightness while the hue stays in family [17].
- Platform facts (from Chrome's docs by Bramus): same-document view transitions since Chrome 111, cross-document since Chrome 126, opt in with `@view-transition { navigation: auto; }` on both pages. Customize with `pageswap` and `pagereveal` events [25][26].
- Argyle's recent roundup lists newly baseline CSS such as anchor positioning, `@scope`, `shape()` and `view-transition-class` [13].

## Rules for screen UI (Loupe's reading)
1. Label primary navigation with a word. Check: the main menu control says "Menu" and is a large button.
2. Underline links and nothing else. Check: no link relies on color or an arrow alone, and underlined text is always a link.
3. One control, one action. Check: no icon and label that go to different places.
4. Put errors where the person is looking. Check: each error is next to its field, has an icon and text (not color only), and is not covered by a tooltip, autofill or keyboard.
5. Do not use toasts for errors that need correction. Check: errors that need action stay on screen until fixed.
6. Make carousels navigable. Check: labels or thumbnails replace dots, prev/next sit together, and auto-advance is off or at least 7s with pause.
7. Never lock phone or address formats. Check: paste any international number and it works.
8. Count what must be remembered, not clicks. Check: no flow asks a person to recall a value from a hidden panel.
9. Make the interface safe for agents. Check: actions are listed in machine-readable form, retries are idempotent and no step needs drag or CAPTCHA.
10. Honor user preferences by default. Check: motion, color scheme, contrast and data saver are read from media queries.
11. Build with a scale, not magic numbers. Check: spacing, size and easing come from named tokens.
12. Tint neutrals with the brand hue. Check: no pure `#000` text on `#fff`.

## Tensions
- Friedman's "Menu button" rule is based on his own usability sessions, which are not published in the page [4]. Many large apps use icons well. Treat it as a strong default.
- He says count working memory, not clicks, while Saarinen and Rauno design for few steps and speed (see linear-method.md, rauno-freiberg.md). Both agree on removing confusion.
- Open Props gives a shared token set. Saarinen rejects generic primitives (see linear-method.md), and Chimero warns about generic web building blocks (see chimero-web-essays.md). Argyle's reply is that tokens are the base, and the result still needs taste.
- Friedman's list of design system dependency helpers and AI-drift studies [19][22] mostly summarize other people's work. Check the originals before you adopt a claim.
- Argyle's HSL color method is simple but HSL lightness is not perceptually uniform, which Stripe's team calls "flawed" (see stripe-design.md). Use it for small sites and use a perceptual model for a large system.
- His sidenav post is from 2020 and its feature support has changed. Read it for the method.

## Go deeper
- Smart Interface Design Patterns: https://smart-interface-design-patterns.com/
- Error messages UX: https://smart-interface-design-patterns.com/articles/error-messages-ux/
- How to reduce cognitive load in UX: https://smart-interface-design-patterns.com/articles/reduce-cognitive-load-ux/
- Open Props: https://open-props.style/
- Building a sidenav component: https://web.dev/articles/building/a-sidenav-component
- GUI Challenges: https://github.com/argyleink/gui-challenges

## Sources
1. https://www.smashingmagazine.com/author/vitaly-friedman/ (secondary; publisher author page)
2. https://smart-interface-design-patterns.com/ (primary; course page, marketing)
3. https://smart-interface-design-patterns.com/articles/ (primary; article list)
4. https://smart-interface-design-patterns.com/articles/avoid-hamburger-menus/ (primary; Jan 2023)
5. https://smart-interface-design-patterns.com/articles/links-ux/ (primary)
6. https://smart-interface-design-patterns.com/articles/reduce-cognitive-load-ux/ (primary)
7. https://smart-interface-design-patterns.com/articles/error-messages-ux/ (primary)
8. https://smart-interface-design-patterns.com/articles/accordion-icons/ (primary; Oct 2026, cites NN/g research)
9. https://smart-interface-design-patterns.com/articles/agentic-experience-design/ (primary; cites Alan Weibel)
10. https://nerdy.dev/ (primary; Argyle's site, home feed and "28 years of CSS")
11. https://open-props.style/ (primary)
12. https://github.com/argyleink/open-props (primary; raw props files for sizes, easing, shadows, media)
13. https://nerdy.dev/ (primary; "CSS recently in all browsers", Apr 2026, plus the announcement note of Dec 2021)
14. https://github.com/argyleink (primary; profile)
15. https://github.com/argyleink/gui-challenges (primary; README)
16. https://web.dev/articles/building/a-sidenav-component (primary; by Adam Argyle)
17. https://web.dev/articles/building/a-color-scheme (primary; by Adam Argyle)
18. https://smart-interface-design-patterns.com/articles/drag-and-drop-ux/ (primary)
19. https://smart-interface-design-patterns.com/articles/dependencies-design-systems/ (primary; roundup of third-party tools)
20. https://smart-interface-design-patterns.com/articles/better-carousel-ux/ (primary; Nov 2022)
21. https://smart-interface-design-patterns.com/articles/phone-input-ux/ (primary)
22. https://smart-interface-design-patterns.com/articles/ai-design-systems-2026/ (secondary summary of a study by Kaelig Deloumeau-Prigent)
23. https://smart-interface-design-patterns.com/articles/time-zone-selection-ux/ (primary)
24. https://smart-interface-design-patterns.com/articles/badges-chips-tags-pills/ (primary)
25. https://developer.chrome.com/docs/web-platform/view-transitions (secondary for Argyle; written by Chrome team)
26. https://developer.chrome.com/blog/view-transitions-update-io24 (secondary for Argyle; written by Bramus)
Not read: Argyle's conference talks and videos, the GUI Challenges episodes, Friedman's Smashing book and the paid video lessons, the NN/g accordion study itself. Unverified: Friedman co-founding Smashing Magazine, the Open Props 2021 announcement date and its 350 count.
