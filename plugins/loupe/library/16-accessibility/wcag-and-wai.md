# WCAG 2.2 and the W3C Web Accessibility Initiative (WAI)
Contents: What it is, History, What they believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.

What it is: the international technical standard for accessible web content, written by the W3C Accessibility Guidelines Working Group. Where: international, 1997 to now (WCAG 2.2 is a W3C Recommendation of 5 October 2023). Why it matters for screen UI: it is the only testable, legally referenced rulebook for contrast, target size, focus, text scaling and motion. Every web app, mobile web view and glanceable display that ships to the public is judged against it.

## History
- WAI is the part of W3C that works on access. W3C says its mission is to make the web work for everyone. WAI vision: people with disabilities take part equally in the digital world, and new products are "born accessible" [8].
- WCAG 1.0 became a Recommendation on 5 May 1999. Editors: Wendy Chisholm and Gregg Vanderheiden (Trace R&D Center, University of Wisconsin) and Ian Jacobs (W3C). It used three priority levels for checkpoints [12].
- WCAG 2.0 was published on 11 December 2008. It moved to technology-neutral, testable success criteria and levels A, AA and AAA. WCAG 2.1 followed on 5 June 2018 (17 new criteria and one new guideline; its focus on touch and low vision is general knowledge, unverified). WCAG 2.2 adds 9 criteria and removes 4.1.1 Parsing as obsolete [7][3].
- WCAG 2.2 is also an ISO standard (ISO/IEC 40500:2025). The 2026 version of the European standard EN 301 549, used for the European Accessibility Act, is based on WCAG 2.2 [7].
- Content that meets 2.2 also meets 2.1 and 2.0. New criteria are added at the end of each guideline, so old numbers do not change [2][7].
- WCAG 3 is a Working Draft (10 September 2026). It is a new model: outcomes, requirements and assertions, tested with new scoring. It says it has several years of work left. Level A and AA of 2.2 should cover most of its minimum level. Bronze, Silver and Gold tiers are one option under discussion [9].

## What they believed
- Four principles: content must be Perceivable, Operable, Understandable and Robust. If one fails, some people cannot use the web [1][4].
- Under the principles sit 13 guidelines. Under them sit testable success criteria, each true or false, at three levels: A (basic), AA (the usual legal target), AAA (extra, not required for whole sites) [4][7].
- The standard only includes problems that hit people with disabilities hardest. General usability advice is left out on purpose [4].
- Automatic tests cover only part of it. WCAG itself says professional review and usability tests with disabled people are still needed [4].
- Accessibility, usability and inclusion overlap but differ. Accessibility stays focused on people with disabilities so that research and fixes stay specific to them [10].
- Passing a checklist is not the goal. WAI warns that treating WCAG as a checklist loses "the human interaction aspect", and then access is not achieved [10].
- Many access features help everyone in hard conditions: contrast helps in bright sun, captions help in noise [10].
- Text alternatives, structure in markup, and user control of presentation come first. Then the content can be read aloud, enlarged, restyled or braille-rendered [1].

## How they worked
- Open working group with public GitHub issues, public mailing lists, and an implementation report for each release [2].
- Each criterion has an "Understanding" page: intent, who benefits, examples, sufficient techniques, common failures [4].
- New criteria in 2.2 were set by testing against real sites. For target size the group reviewed research, found it centred on touch and asked for large sizes, then checked the average target size on high-traffic sites. It chose 24 px as the minimum because the rule covers mouse, pen and trackpad too [5].
- Each criterion is tied to a persona story (for example a retiree with hand tremor on a bumpy bus, a reporter who uses speech input) [3].

## What they refused
- Technology-specific rules. Criteria are written to be true for any technology [4].
- Letting authors claim "the user can zoom". Target size and spacing are in CSS pixels and do not count page zoom [5].
- Brand excuses. Text with low contrast "due to corporate identity or brand guidelines" is not exempt. Only logos and brand-name text are exempt [14].
- A separate "accessible version". Equivalents are allowed only when they are real alternatives, not a second-class site [2] (see also Leonie Watson on screen reader detection in screen-reader-reality.md).
- "No ARIA is better than bad ARIA": a role is a promise that the author also wrote the keyboard behaviour [13].

## Decisions to study
- Target Size (Minimum), 2.5.8, AA: 24 by 24 CSS px, or enough spacing. Five exceptions: spacing, equivalent control, inline text, user-agent control, essential. It deliberately sits below the 44 px level of 2.5.5 (AAA) to cover all pointers. Lesson: a legal floor is not a design target [5][3].
- Focus Appearance, 2.4.13, AAA: the indicator must be at least as large as a 2 px perimeter of the control and have 3:1 contrast between focused and unfocused pixels. The simplest pass is a solid 2 px outline [3][6].
- Focus Not Obscured (Minimum), 2.4.11, AA: a sticky banner must not fully hide the focused control. Lesson: fixed bars and cookie banners are an accessibility cost [3].
- Accessible Authentication (Minimum), 3.3.8, AA: no memory test, transcription or puzzle at login unless another way exists. Lesson: password managers, paste and passkeys are access features (see cognitive-accessibility.md) [2][3].
- Dragging Movements, 2.5.7, AA: any drag needs a one-pointer alternative, for example up and down arrow buttons [3].
- Removal of 4.1.1 Parsing: the group dropped a rule when browsers made it obsolete. Lesson: delete rules that no longer protect anyone [7].

## Techniques and numbers
- Text contrast 4.5:1; large text (18 pt, or 14 pt bold) 3:1; enhanced AAA 7:1 and 4.5:1 [2]. Contrast uses luminance; hue is not a factor [14]. Placeholder text, hover text and focus text count [14].
- Non-text contrast 3:1 for UI component boundaries and states, and for parts of graphics needed to understand them (1.4.11) [2].
- Resize text to 200 percent with no loss (1.4.4). Reflow at 320 CSS px wide with no two-way scroll, which equals 1280 px at 400 percent zoom (1.4.10) [2].
- Text spacing must survive user overrides: line height 1.5, paragraph spacing 2, letter spacing 0.12, word spacing 0.16 (all times font size) (1.4.12). The page need not use these values; it must not break when a user sets them [2].
- Do not use colour alone to convey meaning (1.4.1) [2].
- Orientation must not be locked unless essential (1.3.4). Path-based and multipoint gestures need a single-pointer alternative (2.5.1). Motion actuation needs a button and a way to turn it off (2.5.4). Moving content that starts alone, lasts over 5 seconds and sits beside other content needs pause, stop or hide (2.2.2); nothing may flash more than three times in one second (2.3.1) [2].
- Consistent Help (3.2.6): help appears in the same relative order on each page. Redundant Entry (3.3.7): do not ask for the same data twice in one process [3].
- Field data, 2026 WebAIM Million: 95.9 percent of 1,000,000 home pages had detected WCAG failures; average 56.1 errors per page. Six failure types make 96 percent of errors: low contrast text 83.9 percent of pages, missing image alt 53.1, missing form labels 51, empty links 46.3, empty buttons 30.6, missing page language 13.5 [11].
- Pages with ARIA averaged 59.1 errors, against 42 for pages without. 22 percent of ARIA menus introduced barriers [11].

## Rules for screen UI (Loupe's reading)
1. Body text contrast 4.5:1 or more, large text 3:1, against the real background including images and gradients. Check: measure with a contrast tool on the rendered pixels; include placeholder, disabled-looking help text and hover states.
2. Every control boundary, icon and state needed to find a control has 3:1 contrast. Check: a pale grey outline on white fails; measure the outline or fill, not the label.
3. Pointer targets are at least 24 by 24 CSS px, and primary touch targets are 44 by 44 or more. Check: inspect the box; for small targets, draw a 24 px circle on each and see no overlap.
4. Show a focus indicator on every keyboard stop: a solid outline of 2 px or more, 3:1 against its surroundings, not hidden under sticky bars. Check: tab through the page; every stop is visible and not covered.
5. Never use colour alone for state or meaning. Check: view in greyscale; status, error and selected state still read.
6. Text must survive 200 percent size, 320 px width and user text-spacing overrides. Check: zoom to 400 percent at 1280 px; set the four spacing values with a bookmarklet; nothing clips or overlaps.
7. Every drag, swipe, pinch, shake or tilt has a plain tap or button path. Check: do each task with single taps only.
8. Do not lock orientation, block zoom, or block paste and password managers. Check: rotate the device; pinch; paste into the password field.
9. Moving, flashing and auto-updating content can be paused, and nothing flashes more than three times in a second. Check: find every autoplay, carousel and ticker; each has a control.
10. Use native HTML controls first. Add ARIA only to fix a gap and only with full keyboard behaviour. Check: no `div role="button"` without key handling; run the keyboard test.
11. Put help, contact and settings in the same place on every screen. Check: compare five screens; the help control keeps its order.
12. Treat automated scans as a floor. Check: after the scan is clean, a person completes the main task with keyboard only and with a screen reader.

## Tensions
- Calm, light, pale design (Rams, Ive style) pulls against 4.5:1 text and 3:1 component contrast. Resolve it with scale, weight and space for hierarchy, and keep text dark enough. Pale grey at small size is the single most common web failure [11].
- WCAG sets 24 px as the legal floor; Apple HIG and the canon use 44 pt. Use 44 for primary actions and 24 as the hard minimum for dense UI [5].
- WCAG is technology-neutral and written for the web; native apps and voice UI are covered only by mapping (WCAG2ICT, [7]) and by platform guides.
- WCAG 3 may change how contrast and scoring work. Do not wait for it; 2.2 AA is the working target [9].
- Conformance is not usability. WAI says so itself [4][10].

## Go deeper
- WCAG 2.2 itself: https://www.w3.org/TR/WCAG22/. Short criteria, readable in an hour.
- What's New in WCAG 2.2: https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/. Each new rule with a persona.
- Understanding Target Size (Minimum): https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html. A model of how the group reasoned about a number.
- ARIA Authoring Practices, Read Me First: https://www.w3.org/WAI/ARIA/apg/practices/read-me-first/. Why native HTML wins.
- WebAIM Million: https://webaim.org/projects/million/. Yearly proof of which failures matter most.

## Sources
1. https://www.w3.org/WAI/fundamentals/accessibility-principles/ (secondary: W3C WAI explainer)
2. https://www.w3.org/TR/WCAG22/ (primary: the standard; read the criteria, conformance and definitions)
3. https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/ (primary: W3C)
4. https://www.w3.org/WAI/WCAG22/Understanding/intro (primary: W3C)
5. https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html (primary: W3C)
6. https://www.w3.org/WAI/WCAG22/Understanding/focus-appearance.html (primary: W3C)
7. https://www.w3.org/WAI/standards-guidelines/wcag/ (primary: W3C overview)
8. https://www.w3.org/WAI/about/ (primary: W3C)
9. https://www.w3.org/TR/wcag-3.0/ (primary: Working Draft, 10 September 2026)
10. https://www.w3.org/WAI/fundamentals/accessibility-usability-inclusion/ (primary: W3C)
11. https://webaim.org/projects/million/ (primary data: WebAIM, 2026 report)
12. https://www.w3.org/TR/WCAG10/ (primary: WCAG 1.0, 1999)
13. https://www.w3.org/WAI/ARIA/apg/practices/read-me-first/ (primary: W3C APG)
14. https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html (primary: W3C)
