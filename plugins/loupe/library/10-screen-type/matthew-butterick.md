Contents: Life and influences, What they believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.
# Matthew Butterick
Who: writer, typographer, programmer and lawyer, author of the free online book Practical Typography. Where: Los Angeles, USA, 2010s to now. Why they matter for screen UI: he turned the print rules for body text into short, checkable numbers, and he argues them for the web.

## Life and influences
- He says he is a writer, typographer, programmer and lawyer. He has a visual-studies degree from Harvard and a law degree from UCLA [20].
- He wrote Typography for Lawyers and Beautiful Racket. He built Pollen, an open-source publishing system in Racket, to make his books [20].
- He designs fonts. The fonts in the book are his own: Equity, Concourse, Triplicate, Heliotrope, Valkyrie, Century Supra and others [1][20].
- Practical Typography is pay-what-you-like. It has no ads. Readers pay, and he sells his fonts [1].
- He takes the print tradition as the benchmark: "professional typography" means books, newspapers and magazines. He does not claim to speak for non-US traditions [21].
- His rules follow the customs of professional typographers and the majority view of authorities on typography [21]. He points to Beat Stamm's Raster Tragedy for the pixel physics [18].
- Later work as a litigator on AI copyright cases is general knowledge, not read here (unverified).

## What they believed
- Typography conserves reader attention. Attention is finite, and readers look for the exit [7].
- Judgments on typography fill the gap when substance is hard to judge. Under his two laws, a tired reader judges by looks first [7].
- Good typography reinforces the meaning of the text. It is measured by use, not by taste. Ugly and effective beats pretty and weak [8].
- There is no one right answer. Many solutions work, and a good typographer does not use rote recipes [8].
- Body text decides the quality of a document. Start there, then do the rest [2].
- Four choices shape body text: point size, line spacing, line length and font [2][3].
- Typography is not invisible. It adds its own meaning, like seasoning in a casserole. He rejects the "crystal goblet" idea [9].
- Screens no longer need special rules. Pixel density now passes the limit of the eye, so choose what you would choose on paper [18].
- The web has no long typographic tradition, so borrow from books, posters, art and software, not from the last web trend [17].
- Less is more with fonts: one is enough, a second is fine, a third is rare [13].

## How they worked
- He gives rules as ranges, then says to judge by eye. "When your headings look right, they are right" [10].
- He gives a way to test without taste: the alphabet test for line length, the two-second résumé test, the speed-limit sign test [5][7][8].
- He compares fonts by setting the same text in both at the same width, then adjusting the size until the lines break in the same places [6].
- He lets the book itself serve as proof: it uses his fonts, and it serves a slightly heavier body weight to Windows, which rasterises lighter than Mac [19].
- He reviews the state of the web every few years. His 2013 list of five web habits was largely gone by his later update, replaced by a new sameness [17].

## What they refused
- Typewriter habits: two spaces after a period, straight quotes, underlining, double line spacing, 12 pt by default [2][3][6].
- Tiny body text, huge headings, system fonts, edge-to-edge navigation and big colour blocks: the five 1990s web habits [17].
- Times New Roman and Arial as defaults. He calls them favoured by the "apathetic and sloppy" [2].
- Modular scales for headings. He has never used one [10].
- All caps and title case in headings, centred headings, and underlined headings [10].
- Bold and italic together, and bold or italic for whole paragraphs [11].
- Template-driven sameness: "We swapped ugly for boring" [17].
- The idea of "invisible" type [9].
- Most free fonts, though he names a few good ones [15].

## Decisions to study
- The summary of key rules (one page, about 25 lines) shows how to compress a field into checkable numbers [3].
- "Drowning the Crystal Goblet" (8 Feb 2016) reverses a classic teaching. It teaches that style carries meaning, which matters for a product with a voice [9].
- The speed-limit sign test: the number 75 must dominate, and the caption must stay second. It teaches hierarchy by function [8].
- Charter as a recommended free font. Matthew Carter drew it in 1987 for fax machines and 300 dpi printers, so it holds up on screens [16].
- The responsive page: he asks for text size and column width to scale at the same rate, so the line length stays in range [19].

## Techniques and numbers
- Web body size: 15 to 25 px. Print: 10 to 12 pt. Reasons: screens are read from farther, and each extra row of pixels helps [6].
- Line spacing: 120 to 145 percent of the size. In CSS use a unitless line-height such as 1.3 [2][4].
- Line length: 45 to 90 characters including spaces, or 2 to 3 lowercase alphabets [5].
- If the size falls, cut line spacing and line length too. Newspapers use small, snug, short lines [6].
- Emphasis by size: raise it in small steps. For 11 pt body, try 11.5, not 14 [6].
- Headings: at most 3 levels, 2 is better. Use space above and below as the main signal. Use bold, not italic. Bump the size only a little [10].
- All caps and small caps: add 5 to 12 percent letterspacing (0.05em to 0.12em). Do not letterspace lowercase at body size. Small lowercase text under 9 pt may get a little [12].
- Paragraphs: a first-line indent of 1 to 4 times the size, or 4 to 10 pt between paragraphs. Never both [3].
- Fonts: bold or italic as little as possible, and not together [3][11]. In a sans, skip italic; use bold [11].
- Mixing: give each font one role (body, headings, edges). Use one font per paragraph. Pairs from one designer work [13].
- Pixel limit: the eye resolves about 1 to 2 arcminutes. At 24 inches that is about 143 ppi, at 12 inches about 286 ppi [18].
- Media queries: the mobile threshold has crept as high as 1400 px, which shows the mobile layout in a desktop window [19].
- He advises skipping the CSS ch unit: it is the width of the zero, not an average character [19].

## Rules for screen UI (Loupe's reading)
1. Set body text first, and judge the rest against it. Check: the body style is defined before headings, and a screenshot of body text alone reads well.
2. Body text is 16 px or more on web (his range is 15 to 25 px; 17 to 20 px for long reading is my pick inside it). Check: computed body size is at least 16 px for pages that are read.
3. Line height for paragraphs is 1.2 to 1.45. Check: no paragraph style sits below 1.2 or above 1.5 without a reason.
4. Paragraph width is 45 to 90 characters at every viewport. Check: resize from 320 px to 1920 px, and count characters on three lines each time.
5. Use at most 2 heading levels in a short screen, 3 in a long page. Check: count levels visually; each is distinct by space and weight.
6. Mark headings by space and weight, with small size steps. Check: no heading is more than about 1.5 times body unless it is a display line.
7. Emphasis is rare. One weight for emphasis, no bold plus italic, no bold paragraphs. Check: bold covers under 10 percent of any text block.
8. Use all caps only for short labels (under one line), and add 5 to 12 percent letterspacing. Check: every uppercase style has letter-spacing of at least 0.05em.
9. Use two fonts at most, each with one fixed role. Check: count font-family values; each has a stated job.
10. Use real typographic characters: curly quotes, proper dashes, a real ellipsis, one space after a period. Check: search copy for straight quotes and double spaces.
11. Do not use font size alone for hierarchy. Use space and weight too. Check: squint at a screenshot; the order of importance still shows.
12. Judge type by purpose first: the main number or word must dominate. Check: ask a stranger what the screen says in two seconds.

## Tensions
- Invisible type: many design lines (Vignelli, Rams, the calm taste here) say the best type disappears. He says it cannot, and it adds meaning. For a calm product, take the safe half: do not distract, but do give the type a voice.
- Modular scales: Tim Brown and Rutter use scales. He says trust your eye. A fixed small scale (Bringhurst) is still a fair middle path [10].
- System fonts: he avoids them. Apple's HIG tells app makers to use them, for Dynamic Type and speed. For apps, the platform wins. For sites with a brand voice, his advice holds.
- Size: 15 to 25 px is for reading. Dense tools use 11 to 14 px (Apple's minimum is 11 pt on iOS). His numbers do not cover small controls, glance displays or data tables.
- "Screens no longer matter" [18] conflicts with Reichenstein, who sets size by reading distance and screen grade, and with dark mode and glare, which he does not discuss.
- His print authority is US English only [21]. For other scripts, see non-latin-type.

## Go deeper
- Typography in ten minutes: https://practicaltypography.com/typography-in-ten-minutes.html (five rules, five minutes).
- Summary of key rules: https://practicaltypography.com/summary-of-key-rules.html (the full checklist).
- Headings and hierarchical headings: https://practicaltypography.com/headings.html (restraint in hierarchy).
- Responsive web design and Websites: https://practicaltypography.com/responsive-web-design.html and https://practicaltypography.com/websites.html (his view of the web).
- Drowning the Crystal Goblet: https://practicaltypography.com/drowning-the-crystal-goblet.html (the best short essay on why type has a voice).

## Sources
All primary (Butterick's own site) unless noted.
1. https://practicaltypography.com/ (home and table of contents)
2. https://practicaltypography.com/typography-in-ten-minutes.html
3. https://practicaltypography.com/summary-of-key-rules.html
4. https://practicaltypography.com/line-spacing.html
5. https://practicaltypography.com/line-length.html
6. https://practicaltypography.com/point-size.html
7. https://practicaltypography.com/why-does-typography-matter.html
8. https://practicaltypography.com/what-is-good-typography.html
9. https://practicaltypography.com/drowning-the-crystal-goblet.html
10. https://practicaltypography.com/headings.html
11. https://practicaltypography.com/bold-or-italic.html
12. https://practicaltypography.com/letterspacing.html
13. https://practicaltypography.com/mixing-fonts.html
14. https://practicaltypography.com/system-fonts.html
15. https://practicaltypography.com/free-fonts.html
16. https://practicaltypography.com/charter.html
17. https://practicaltypography.com/websites.html
18. https://practicaltypography.com/screen-reading-considerations.html
19. https://practicaltypography.com/responsive-web-design.html
20. https://practicaltypography.com/about-matthew-butterick.html
21. https://practicaltypography.com/where-do-the-rules-come-from.html
