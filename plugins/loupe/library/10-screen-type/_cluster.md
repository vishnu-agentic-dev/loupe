# Typography for screens
Covers:
- matthew-butterick.md: strong. Many primary pages read in full (rules, numbers, essays on the web and on "invisible" type). Weak spot: little on dark mode, UI micro-text or other scripts.
- oliver-reichenstein.md: strong. Ten primary iA essays (2006 to 2018) read in full, with tested numbers from real apps. Weak spot: no personal biography page; some early essays are 10 to 20 years old.
- web-typography-practice.md: medium. Rutter's site and posts, Brown's article and tool, and Santa Maria's blog and book excerpt are read. The books themselves, Brown's talk and the bios are not.
- variable-and-optical-type.md: strong on Apple (two WWDC transcripts and the HIG), medium on the web side. Google Fonts Knowledge and Utopia could not be read.
- non-latin-type.md: medium. Apple's Arabic talk, Khatt's project pages and four W3C layout requirement documents give solid Arabic, Chinese and Japanese material. Indic coverage is thin: only the foundries' own About pages and the W3C Indic draft.
- choosing-typefaces.md: medium to strong. Inter is covered from primary interviews and release notes. The "why AI picks Inter" part rests on one primary source (Anthropic) plus reasoning.

## Ideas the field shares
1. Body text decides everything. Set it first, then build headings, grid and chrome around it. (Butterick, Reichenstein, Brown, Rutter)
2. Text is the interface. On most screens, type does the work that boxes and lines would otherwise do. (Reichenstein, after Cameron Moll; Butterick on the web as a "primarily typographic medium")
3. Size follows reading distance and pixel density, not taste. (Reichenstein, Butterick, Apple's per-platform sizes)
4. Measure and leading are first-class. Keep lines near 45 to 75 characters (up to 90 for Butterick) and line height near 1.4. (Butterick, Rutter via Bringhurst, Reichenstein)
5. Small and large text are different shapes. Spacing, apertures and stroke contrast change with size. (Apple type team, Ahrens and Mugikura via Santa Maria, Inter 4.0)
6. Restraint in styles: few sizes, few weights, at most two families, small steps. (Butterick, Apple HIG, Bringhurst's scale via Rutter)
7. Use scales, but check by eye. A scale gives consistency; the eye gives the final answer. (Brown, Rutter; Butterick and Santa Maria warn against trusting numbers alone)
8. Design for the reader's control. Users resize, zoom and set text size, and the type must survive that. (Rutter, Apple Dynamic Type, Roselli, WCAG)
9. A constraint is not a compromise. Good type is made for the medium, then outlives it (unverified as a Carter idea; the TED page could not be read). (Reichenstein's "best compromise" engineering)
10. Each script has its own rhythm. Copying Latin shapes or spacing into another script fails. (AbiFarès, Bilak and Atrissi, W3C layout requirements, Apple Arabic)
11. A default is not a choice. Pick a face for the job and write the reason. (Santa Maria, Butterick, Anthropic's design guidance, Andersson's own "workhorse" aim)
12. Native readers find what rules miss. (Khatt project, Andersson's Cyrillic story)

## Main disagreements
- Invisible type or type with a voice. Warde and the Swiss line (and the "calm" taste) want it quiet. Butterick says type always speaks, so give it the right words. Reichenstein sits between: type is an interface, so it should work, and it need not hide.
- Modular scales. Brown builds compositions on ratios. Butterick refuses them. Rutter uses Bringhurst's traditional scale and reminds us to start from a limited set.
- Baseline grid. Rutter keeps vertical rhythm in multiples of the line height. Santa Maria thinks a baseline grid is too fragile on the web. Müller-Brockmann (canon) would favour the grid.
- Choosing a face. Reichenstein: choosing is not typography. Butterick and Santa Maria: choose with care, and buy or select a professional face. Anthropic's 2025 prompt: avoid the common UI faces. Andersson: build a workhorse and give it away.
- Screen special rules. Butterick says screens now need none. Reichenstein and Apple tune size, weight and tracking per screen.
- Settings. iA Writer says size is not taste and gave no size setting for years. Apple and WCAG say let people scale text.
- Light and extreme weights. Anthropic's 2025 prompt wants 100 or 200 against 800 or 900. Apple says avoid Ultralight, Thin and Light. Butterick wants small steps.
- ch or rem for measure. Butterick says skip ch. Rutter says use rem. Many sites use ch.
- System fonts. Butterick says avoid. Apple and the "calm" approach often say use them for speed and platform feel.

## The 10 strongest rules for screen UI
1. Set body text first, at 16 px or more on the web, with line height 1.3 to 1.5 and 45 to 75 characters per line. Check: computed body size at least 16 px, line-height between 1.3 and 1.5, three sampled lines per width hold 45 to 75 characters from 320 to 1920 px.
2. Use one scale of at most 5 or 6 sizes, with a stated base and ratio, in rem. Check: list all computed font sizes; each is a scale step; at 200 percent text no box overflows.
3. Never use vw alone for text size. Use clamp() with rem plus vw. Check: set the browser default size to 200 percent; text grows; WCAG 1.4.4 passes.
4. Use at most two families and 3 or 4 weights, each with one job, and no weight under 400 on small text. Check: count font-family and font-weight values; each has a role; no thin text under 20 px.
5. Use an optical-size-aware font, or switch from a text cut to a display cut at large sizes. Check: titles over about 32 px use the display design or tighter tracking; labels use the text design.
6. Mark hierarchy with space and weight first, size second, with small steps. Check: squint at a screenshot (or view it blurred); the order of importance still shows; no heading is above about 1.5 times body without reason.
7. All caps only for short labels, with 5 to 12 percent letterspacing, and never letterspacing on lowercase body text. Check: every uppercase style has letter-spacing of 0.05em or more; body has 0.
8. Choose the face for the job and write the reason. Prove 1 I l and 0 O are distinct, and tabular numerals work. Check: a one-line reason sits next to each font token; a test line renders clearly at the smallest size.
9. Treat every target script as its own design problem: set lang, a font per script, no letter-spacing on Arabic, Indic or CJK, more leading for tall scripts, and native review. Check: screenshots in each target script show no tofu, no clipped marks, and a named native reader approved them.
10. Make type survive the reader's changes: support text scaling, WCAG text-spacing overrides, dark mode and unknown screens. Check: apply line height 1.5, paragraph spacing 2x, letter spacing 0.12x and word spacing 0.16x; nothing clips or overlaps.

## Techniques and numbers worth adopting
- Web body text: 15 to 25 px (Butterick); Georgia 16 px as the 2006 benchmark (Reichenstein); Apple defaults 17 pt iOS, 13 pt macOS, minimums 11 and 10 pt.
- Line height: 1.2 to 1.45 (Butterick), about 1.4 on screen (Reichenstein), 1.5 minimum under WCAG text-spacing override. Chinese: line gap 50 to 100 percent of size, so 1.5 to 2.0. Japanese: half an em to one em of gap.
- Line length: 45 to 90 characters, or 2 to 3 alphabets (Butterick); 66 ideal (Bringhurst via Rutter); set in rem, not ch (Rutter).
- Letterspacing for caps: 5 to 12 percent (Butterick), 5 to 10 percent (Rutter). Tracking by size: apply a table, tighter when large, looser when small (Apple).
- Optical size: Apple Text below 20 pt and Display from 20 pt (2015); in the variable SF Pro the blend runs 17 to 28 pt (2020). Inter 4.0 adds Display on an opsz axis.
- Leading variants: tight is minus 2 pt, loose is plus 2 pt (iOS, macOS); plus or minus 1 pt on watchOS. Body style 17 pt with a 22 pt line height.
- Fluid type: clamp(2rem, 4vw + 1rem, 3rem) holds 2rem to 400 px and reaches 3rem at 800 px.
- Heading steps: small. Butterick suggests half-point steps for print; Chinese typesetting uses 10 to 20 percent over body.
- Arabic next to Latin capitals: raise size by about 10 percent (Apple). Source Han scales Latin to 115 percent.
- Modular ratios (Brown): 1.125 to 1.333 for UI is my pick; the tool lists 15:16 to 1:4.
- WCAG 1.4.12 overrides: line height 1.5x, paragraph spacing 2x, letter spacing 0.12x, word spacing 0.16x.
- Fonts to test: Inter (with Display), IBM Plex Sans, Public Sans, Source Sans or Serif, Charter, Atkinson Hyperlegible, and system-ui. Noto for script coverage.

## What is new compared with the canon
- The canon has Bringhurst, Tschichold, Müller-Brockmann and Vignelli, which are print-first. This field adds screen numbers: pixel density, viewing distance, text size in px and rem, WCAG overrides.
- It adds optical size and variable fonts, which the canon lacks. Apple's SF Pro blend range and tracking tables are concrete.
- It adds non-Latin typography. The canon is Latin and Swiss. Arabic, Indic and CJK need different leading, no letterspacing, regional glyphs and native review.
- It adds fluid type and its accessibility risk (vw can block 200 percent zoom).
- It adds the choice problem: why defaults (Inter, system-ui) repeat, and how to pick on purpose.
- It disagrees with the canon on three points: Butterick against the "invisible" type of Warde's essay, which the calm, Rams-like taste echoes; Butterick and Santa Maria against strict modular scales and baseline grids (Müller-Brockmann, Bringhurst); Reichenstein's one-size-fits-all against HIG-style user control.
- It is silent on glance displays. For a small round display, use my inference: set optical size by the angle the letters subtend, not by CSS px, and test at the real viewing distance.

## Best sources to go deeper
- Apple WWDC20 "The details of UI typography": https://developer.apple.com/videos/play/wwdc2020/10175/
- Apple WWDC22 "Meet the expanded San Francisco font family": https://developer.apple.com/videos/play/wwdc2022/110381/ and "Design for Arabic": https://developer.apple.com/videos/play/wwdc2022/110441/
- Butterick's Practical Typography, key rules and headings: https://practicaltypography.com/summary-of-key-rules.html
- iA's responsive typography and writing font essays: https://ia.net/topics/responsive-typography-the-basics and https://ia.net/topics/in-search-of-the-perfect-writing-font
- Rutter, The Elements of Typographic Style Applied to the Web: https://webtypography.net/
- Brown, More Meaningful Typography: https://alistapart.com/article/more-meaningful-typography/
- Matthew Carter, My life in typefaces (TED): https://www.ted.com/talks/matthew_carter_my_life_in_typefaces (the transcript text could not be read here)
- The birth of Inter: https://www.figma.com/blog/the-birth-of-inter/
- Khatt Foundation, Typographic Matchmaking: https://www.khtt.net/en/page/1452/typographic-matchmaking-pilot-project
- W3C layout requirements: https://www.w3.org/TR/alreq/ , https://www.w3.org/TR/ilreq/ , https://www.w3.org/TR/jlreq/ , https://www.w3.org/TR/clreq/
- Adrian Roselli, Responsive Type and Zoom: https://adrianroselli.com/2019/12/responsive-type-and-zoom.html
