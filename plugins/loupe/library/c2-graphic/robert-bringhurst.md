# Robert Bringhurst
Who: Canadian poet, translator and typographer (born 1946). Author of The Elements of Typographic Style (1992; fourth edition 2012). Often called the standard reference on type.
Why they matter for screen UI: his book gives numbers and habits for measure, leading, rhythm and scale. The site webtypography.net translates them to CSS.

Note on sources: I did not read the book. I used the web adaptation by Richard Rutter [1-12], whose text quotes Bringhurst, plus two reference pages [13][14]. Items marked "modern note" are my own translation to current CSS (rem, ch, clamp) and are not from the fetched pages. The adaptation dates from the IE6/IE7 era; its principles hold, its browser advice is old.

## What they believed
1. Give full typographical attention even to incidental details. This is the one principle the adaptation singles out from the book's opening chapter. [2]
2. Typography is rhythm and proportion: horizontal motion (word space, letter space, measure), vertical motion (leading), and then harmony of sizes. [3]
3. Measure: 45 to 75 characters per line is fine for a single column of serif text at text size; 66 is ideal. For multi-column layouts, 40 to 50. [5]
4. Leading must suit the typeface, text and measure. It is a rhythm unit; all vertical space then moves in measured steps. [9][10]
5. After any variation (heading, quote, image) the main text must return "precisely on beat and in phase". [10]
6. Compose with a scale. Use a modest set of distinct, related sizes; do not pick sizes one by one. The old European scale lasted about 400 years. [11]
7. The em is a sliding measure equal to the type size, so spacing set in ems keeps its proportion at every size. [4]
8. Space must be tuned to the face. Loose or bold faces need wider word space. Large, tight display type needs less. [4]
9. Restraint in fine adjustment: kern consistently and modestly or not at all. Too much kerning is worse than none. [8]
10. Ragged setting suits narrow columns and sans-serif faces; justification forces uneven spaces or heavy hyphenation. [6]
11. Details of language matter: one space after a period, letterspaced capitals, text figures in prose. [7][12][13]

## How they worked
- He wrote as a poet and printer: the page serves the reading of the words. (Profile: poet, translator, taught typography history.) [14]
- Rules are given as guidelines with reasons and exceptions ("choose", "if it suits"). The web adaptation keeps that tone. [5][6]
- He set a base unit and built the rest from it: in the adaptation's example, 12px text on 18px lines, with all margins a multiple of 18px. [10]
- Test with the reader's control in mind: print measure is fixed; on screen the reader changes window and text size, so design for that range. This is Rutter's note for the web, not the book's text. [5]

## What they refused
- Typewriter habits: two spaces after a period. [7]
- Letterspacing lowercase without a reason. Distorting letter shapes or widths without cause. [3]
- Fixed line heights in points or pixels that cause overlap when text grows (Rutter's CSS advice, not the book's text). [9]
- Titling (lining) figures inside running text: "illiterate". [12]
- Heavy manual kerning and stretching space until it breaks. [3][8]
- Justified text on the web without hyphenation support (Rutter's rule for the browsers of his time; the book says that narrow measures prevent good justification). [6]

## Decisions to study
1. **The 66-character line.** Choose the measure first, then the column width, not the other way round. Elastic em widths give exact control; percentage widths give the reader control. [5] Teaches: control the reading line, not the box.
2. **12/18 text with whole-line spacing.** Paragraph margins one line; h2 14px with 18px line and one line above and below; or 1.5 lines above and half a line below. Sidenotes 10px on 18px. Images sized as whole lines. [10] Teaches: one rhythm across every element, and asymmetric spacing that still sums to full lines.
3. **A modest size scale.** Example from the adaptation: 36, 24, 18, 14, 12 px, written in em. [11] Teaches: five related sizes cover a page.
4. **Letterspaced small caps for acronyms (5 to 10 percent).** `abbr { letter-spacing: 0.1em }`. [7] Teaches: small details, applied by rule, raise the whole page.
5. **Unitless line height.** `font: 12pt/1.25` scales with the text. [9] Teaches: write proportions, not absolutes.

## Rules for screen UI (Loupe's reading)
1. Set the main reading column to 45-75 characters, aim near 66. Modern note: `max-width: 66ch` or `60ch`. Check: count characters on the widest and narrowest paragraph line; both inside 45-75.
2. For columns side by side (cards, narrow panels), aim at 40-50 characters. Check: count per line in each panel.
3. Use a unitless line height. Body text 1.4 to 1.6 (the adaptation's own page uses 1.5; "1.3 or more" is common on web). Short headings may go lower, down to 1.1-1.2, if ascenders and descenders do not touch. Check: no `line-height` in px; body between 1.4 and 1.6.
4. Choose one base line unit and keep every vertical gap a multiple of it (or a half). Modern note: 16px text on a 24px line gives 24 and 12. Check: measure the gaps between body blocks; all multiples of 12 or 24.
5. Build the type scale from a small set of related sizes (4 to 6 steps), not from one-off values. Modern note: a ratio such as 1.2 to 1.25 is a common way to relate sizes. Check: list sizes; each follows from a step of the scale.
6. Use relative units (rem, em) for type, line height, letter-spacing and word-spacing, so a user's text-size setting scales everything. Check: set browser text to 200 percent; no overlap, no clipped text.
7. Align body text left (ragged right). Use justified text only with hyphenation and a wide enough measure. Check: `text-align: justify` absent, or paired with `hyphens: auto` and a measure over 60 characters.
8. Use one space after a period and one rule for paragraphs: space between them or indent, not both. First paragraph after a heading has no indent. Check: no double spaces; no indent plus margin together.
9. Letterspace capitals and small caps 5 to 10 percent (0.05 to 0.1em); do not letterspace lowercase text. Check: any all-caps label has letter-spacing set; lowercase body has none.
10. Leave kerning to the font. Adjust only large headings, by eye. Check: no per-letter spans in body text.
11. Match numerals to context. Lining figures with capitals and in tables; text figures in prose when the font has them. Modern note: `font-variant-numeric: tabular-nums` for columns of numbers. Check: numbers in tables align by digit.
12. Give incidental details the same care: footers, form hints, error text, legal lines. Check: those elements use the scale and rhythm of the page.

## Tensions
- With Vignelli: he likes tight spacing and narrow margins for tension; Bringhurst gives space for the reading line. Both agree on a small, deliberate scale and flush-left settings for most text. [5]
- With Müller-Brockmann: the grid sets columns; Bringhurst sets the line first and lets the page follow. On screens both apply: grid decides the column, measure decides how many columns a text block spans.
- Print vs screen: his numbers come from print serif text. The adaptation itself notes sans-serif and ragged setting are different cases. Large pixel densities, mobile widths (where 66 characters is often impossible at readable size) and dark mode shift the numbers. Use them as a start, test on devices. [5][6]
- Pixel-perfect rhythm is fragile on the web: user fonts, images in ems and responsive type break exact multiples. The adaptation admits that trade-off. [10]
- Not all of the book was checked here: the "Grand Design" chapter is not in the adaptation.

## Sources
1. https://webtypography.net/ (front page). Secondary adaptation.
2. https://webtypography.net/intro Secondary.
3. https://webtypography.net/toc Secondary.
4. https://webtypography.net/2.1.1 Secondary.
5. https://webtypography.net/2.1.2 Secondary.
6. https://webtypography.net/2.1.3 Secondary.
7. https://webtypography.net/2.1.4 and https://webtypography.net/2.1.6 Secondary.
8. https://webtypography.net/2.1.8 Secondary.
9. https://webtypography.net/2.2.1 Secondary.
10. https://webtypography.net/2.2.2 Secondary.
11. https://webtypography.net/3.1.1 Secondary.
12. https://webtypography.net/2.3.1 and https://webtypography.net/3.2.1 Secondary.
13. https://en.wikipedia.org/wiki/The_Elements_of_Typographic_Style Secondary.
14. https://en.wikipedia.org/wiki/Robert_Bringhurst Secondary.
