# Accessibility and inclusive design
Contents: Covers, Ideas the field shares, Main disagreements, The 10 strongest rules, Techniques and numbers, What is new compared with the canon, Best sources.

## Covers
- wcag-and-wai.md: strong. WCAG 2.2 spec, the Understanding pages, WAI explainers, the WCAG 3 draft and the 2026 WebAIM Million were read. Gives exact values and the reasoning behind them.
- kat-holmes.md: medium. The Microsoft Inclusive Design manual (Holmes is a named author), the activity cards and the AI primer were read; on re-check only the web pages could be re-read, so the PDF-only figures are marked unverified. Holmes's own talks and the book *Mismatch* were not reachable (publisher and TED pages blocked), so her personal voice is thin.
- heydon-pickering.md: strong. Twelve Inclusive Components articles, the Inclusive Design Principles, the book page and the publisher pages were read. The 24 Ways essay and the book text were not.
- screen-reader-reality.md: strong. WebAIM survey 10 (2024) and survey 1, WebAIM's screen reader guide, and 12 posts by Léonie Watson. No full video talks (not downloaded by rule); the 2026 Watson essay is recent and primary.
- universal-design.md: medium. The 1997 principles, the NC State archive note, the IHCD history, the Blackwell curb-cut essay and Wikipedia pages were read. Mace's own writing and talks were not found online; Mace's quotes are missing.
- hendren-girma.md: medium. Girma is strong (WWDC 2016 transcript, TEDx transcript, essays, guide). Hendren is thin: one primary essay (Wired, 2014); her book, talks and site were not reachable.
- cognitive-accessibility.md: strong. The full COGA "usable" Note and the WCAG 2.2 Understanding pages for 3.3.7, 3.3.8 and 3.2.6 were read; the gap analysis only in part.

## Ideas the field shares
1. Disability is a mismatch between a person and a design, not a defect in the person (Holmes and the Microsoft toolkit, the WHO shift it cites; Girma: "The biggest barrier I face is ableism"; Hendren: the "normal" body is a recent invention).
2. Anyone can be in the mismatch: permanent, temporary or situational (Persona Spectrum, Holmes; "consider situation", Inclusive Design Principles; IHCD on disability as a predictable human experience).
3. Solve for the edge and the middle benefits: curb cuts, captions, email, typewriters (Mace and Blackwell; Holmes "solve for one, extend to many"; Girma "disability drives innovation").
4. Structure is the interface for non-visual users: headings, landmarks, names, order, native elements (WebAIM survey; Watson; Pickering).
5. Use native HTML or platform controls first; a role is a promise (Pickering; the ARIA Authoring Practices; Watson on mismatch between look and behaviour).
6. Offer more than one way to do the task, and let people set the pace and the presentation (Universal design principle 2; Inclusive Design Principles "offer choice" and "give control"; COGA objective 8; WCAG 1.4.4 and 1.4.12).
7. Never one channel (Universal design principle 4; WCAG 1.4.1; Girma on haptics and sonification; Holmes's situational cases).
8. Reduce load and surprise: few choices, plain words, no unannounced change, easy undo (COGA; UD principles 3 and 5; Watson on unexpected screen changes; Pickering on carousels).
9. Plan access from the start; retrofitting costs more (Girma's skyscraper without an elevator; Mace's code work; WAI "born accessible").
10. Include disabled people in the work, not only as test subjects (COGA section 5; Holmes "learn from diversity"; Girma; WAI on usable accessibility).
11. A checklist is a floor. Standards pass and people still fail (WAI on accessibility versus usability; WebAIM Million; Holmes: accessibility is an attribute, inclusive design a method).
12. Do not detect, label or segregate disabled users (Watson on screen reader detection; UD guideline 1b; Hendren on "assistive" as a class; Girma on language).

## Main disagreements
- Universal versus inclusive. Mace: one design for all, usable without adaptation. Holmes, Treviranus and IHCD: design several ways in, and treat the work as never finished. In practice, offer choice (UD principle 2 allows it).
- Standard versus method. WCAG gives testable rules; Holmes and COGA give process and patterns. WAI says accessibility should stay focused on disability; inclusive design widens the circle [wcag-and-wai.md, kat-holmes.md].
- Benefit-for-all arguments. Girma and Blackwell use them; Hendren and Girma also warn against pity and "inspiration" and insist on rights as the first reason.
- Visible versus discreet. Hendren says invisibility is overrated; some users want discreet tools. Offer both.
- How much ARIA. Pickering and the APG: less is better; the WebAIM Million shows ARIA-heavy pages have more errors. Watson adds that screen readers differ, so test.
- Voice speed and tone. Heavy screen reader users want fast, flat, reliable speech (about 520 wpm); voice assistants aim for warm and slow. Decide with the user.
- Target size. WCAG 2.2 AA sets 24 CSS px; Apple and the canon use 44 pt. Use 44 for primary controls.
- AI. Watson sees AI description as augmentation and a sign of failure when it patches missing access; Nielsen's claim that accessibility failed and AI UI will fix it is rejected by her.

## The 10 strongest rules for screen UI
1. Text contrast 4.5:1 (3:1 for large text), and 3:1 for control boundaries, icons and focus. Check: measure rendered pixels, including placeholder, hover and disabled-looking help text; greyscale view still reads.
2. Primary targets 44 by 44 CSS px or more; nothing under 24 by 24 unless spaced so 24 px circles do not overlap. Check: inspect boxes; tap with a thumb in a glove or on a moving seat.
3. A visible focus indicator on every keyboard stop (2 px solid, 3:1 contrast, not hidden under a sticky bar). Check: tab through every screen.
4. Never one channel: state and alerts use text plus icon or sound or haptic. Check: turn off colour, sound and display in turn; each alert still gets through.
5. Native element first; ARIA only with full keyboard behaviour. Check: for each custom control, a note on the native alternative and a pass of Tab, arrows, Enter, Space, Escape.
6. Build the structure a screen reader needs: one heading outline, real landmarks, unique link and button names, labelled form fields, table headers. Check: read the page as headings only and as a link list; it still makes sense.
7. Text and layout survive the user: 200 percent size, 320 px width, user text-spacing overrides, no orientation lock, no blocked zoom or paste. Check: zoom to 400 percent at 1280 px; rotate; paste into a password field.
8. No surprise: nothing moves, reroutes, submits or pops up without a request, and anything that moves can be paused. Check: let the screen sit for a minute; nothing changes unrequested.
9. Few choices, plain words, one idea per sentence: at most five main choices per screen; common words; paragraphs under about 50 words. Check: count actions per screen; run labels against a common-word list.
10. Let users go back and recover: undo, back that keeps data, no timeout that wipes work, a human way out in the same place every time. Check: abandon each flow half way and return; entries are still there; help sits in the same position on five screens.

## Techniques and numbers worth adopting
- WCAG 2.2 AA numbers: text 4.5:1 and 3:1 large (18 pt or 14 pt bold); non-text 3:1; reflow at 320 CSS px; resize to 200 percent; text spacing 1.5 line, 2 paragraph, 0.12 letter, 0.16 word; target 24 by 24 px; focus not obscured; no flash over three per second; pause for motion over five seconds [wcag-and-wai.md].
- Focus ring: 2 CSS px solid outline, 3:1 against the unfocused state (2.4.13 AAA, easy to meet) [wcag-and-wai.md].
- Persona Spectrum: 4 senses (touch, see, hear, speak) by 3 durations (permanent, temporary, situational) = 12 cells for each feature [kat-holmes.md].
- Seven principles of universal design as a review form: equitable use, flexibility, simple and intuitive, perceptible information, tolerance for error, low physical effort, size and space [universal-design.md].
- Seven Inclusive Design Principles: provide comparable experience, consider situation, be consistent, give control, offer choice, prioritise content, add value [heydon-pickering.md].
- Screen reader survey 2024: 71.6 percent look at headings first on a long page; 88.8 percent find heading levels useful; 91.3 percent use a screen reader on a phone; 58 percent prefer the app to the website for common tasks [screen-reader-reality.md].
- Screen reader speech: normal talk about 150 wpm; heavy users 300 to 520 wpm. Voice output needs speed control and interruption [screen-reader-reality.md].
- WebAIM Million 2026: six failures make 96 percent of errors (low contrast 83.9 percent of pages, missing alt 53.1, missing labels 51, empty links 46.3, empty buttons 30.6, no language 13.5). Fix these first [wcag-and-wai.md].
- COGA: common 1,500 words; paragraph over 50 words splits; five or fewer main choices; a simple mode has 3 to 6 functions; ask for sensitive data last; "help" or "0" reaches a human [cognitive-accessibility.md].
- Card click pattern: link on the heading, stretched pseudo-element, 200 ms click guard [heydon-pickering.md].
- Toggletip: button plus empty `role="status"` region filled on click [heydon-pickering.md].
- Hendren's six dispositions as a design review: invisibility is overrated; rethink the default body experience; fine gradations; uncouple medical tech from diagnosis; design for one; let tools ask questions [hendren-girma.md].
- Girma's content checklist: captions, audio description, transcripts with key visuals, image descriptions of 1 to 3 sentences, plain words about disability [hendren-girma.md].

## What is new compared with the canon
- The canon already has 44 pt targets, 4.5:1 contrast and 200 percent text (interaction and product groups). This field adds the full set of tested limits (focus, reflow, spacing, motion, target spacing exception, authentication), and the data on which failures actually occur.
- It adds a second reading of the user: not an average person with a screen, but a person with a changing body, in changing conditions, using audio, touch or braille. Norman's "perceived affordance" appears here as Watson's functionality mismatch. Rams's "as little design as possible" meets Pickering's "the best inclusive solution is often what you leave out".
- It adds structure as part of the interface: headings, names and order are what a screen reader user, a voice user and a search engine all depend on. The canon's visual hierarchy rules need the same hierarchy in the markup.
- It adds cognitive load as a first-class concern (COGA), with numbers (five choices, 1,500 words) that sit close to Krug and Nielsen but are tuned for people with memory and language limits.
- It adds a method: mismatch, Persona Spectrum, and including disabled people in the team, which user-centred design in the canon did not provide.
- Where it disagrees with the canon: minimal, calm and thin-type styling often fails contrast and focus rules; icon-only controls, hidden gestures and auto-hiding chrome fail COGA and WCAG; a single signature interaction can fail the "be consistent" principle. The remedy is to keep restraint but spend it on decoration, not on contrast, labels, focus or targets.
- For glanceable and voice products: situational disability is the normal case (sun, gloves, vibration, noise). The Persona Spectrum and COGA's "no unrequested reroute" rule apply directly to vehicle and outdoor displays. Watson's voice notes (fast, interruptible, front-loaded) apply to voice apps.

## Best sources to go deeper
- WCAG 2.2: https://www.w3.org/TR/WCAG22/ and What's New: https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/.
- WebAIM Screen Reader User Survey 10: https://webaim.org/projects/screenreadersurvey10/ and The WebAIM Million: https://webaim.org/projects/million/.
- Microsoft Inclusive 101 guidebook: https://inclusive.microsoft.design/tools-and-activities/Inclusive101Guidebook.pdf.
- Inclusive Components (free): https://inclusive-components.design/.
- Haben Girma at WWDC 2016 (transcript): https://habengirma.com/2016/06/28/disability-innovation-the-universal-benefits-of-accessible-design-by-haben-girma-apple-wwdc-2016/.
- Sara Hendren, All Technology Is Assistive: https://www.wired.com/2014/10/all-technology-is-assistive/.
- Léonie Watson's blog: https://tink.uk/ (start with the screen reader interaction modes, synthetic speech and "accessibility is resistance" posts).
- W3C COGA: https://www.w3.org/TR/coga-usable/.
- Principles of Universal Design: https://design.ncsu.edu/research/center-for-universal-design/.
- The Curb-Cut Effect (Blackwell): https://ssir.org/articles/entry/the_curb_cut_effect.
- Books not read for this field (copyrighted): Kat Holmes, *Mismatch*; Sara Hendren, *What Can a Body Do?*; Graham Pullin, *Design Meets Disability*; Haben Girma, *Haben*; Heydon Pickering, *Inclusive Components* (book edition). Notes or highlights from any of these would raise coverage.
