Contents: What it is, History, What they believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.
# Web typography practice: Richard Rutter, Tim Brown and Jason Santa Maria
What it is: three practitioners who moved print typography onto the web, in code (Rutter), in systems of ratios (Brown) and in judgment about reading and choosing type (Santa Maria). Where: Brighton UK (Rutter), USA (Brown, Santa Maria), 2005 to now. Why they matter for screen UI: they supply the vocabulary and the CSS-level craft that sits between print theory and a product.

## History
- Dec 2005: Rutter launches "The Elements of Typographic Style Applied to the Web". It walks through Bringhurst's working principles and shows how to do each in HTML and CSS [1][8].
- 2010: Tim Brown introduces modularscale.com at Build 2010. In 2015 he relaunches it with Scott Kellum [12].
- 3 May 2011: Brown publishes "More Meaningful Typography" on A List Apart, the standard text on modular scales for the web [11].
- 2012 to 2014: Jason Santa Maria writes on baseline grids, optical sizes and choosing type. On 5 Aug 2014 his book On Web Typography appears, with a foreword by Ellen Lupton [15][19].
- 27 Feb 2014: Rutter open-sources the site. In 2017 he releases the book Web Typography, which he calls the "natural (and hugely extended) result" of the site [1].
- 2018: Brown's Flexible Typesetting (A Book Apart) argues that on the web the typographer "no longer decides" but "suggests" [13]. The year is from my memory of the imprint (unverified).
- 14 Jun 2024: Rutter argues against using the CSS ch unit for line length [9].
- Roles outside these pages (Rutter at Clearleft and Fontdeck, Brown at Typekit and Adobe) are general knowledge, not read here (unverified).

## What they believed
- Give full typographic attention to incidental details. Rutter picks this from Bringhurst's opening chapter as the one principle to keep [1].
- The old excuse (bad browsers, bad rendering) no longer holds. The web has caught up [1].
- The reader controls the page on the web (size, window, zoom). Type must be built to survive that, not to resist it [2][13].
- Don't compose without a scale. Limit yourself to "a modest set of distinct and related intervals" [5].
- A scale can be chosen with meaning: pick the ratio to suit the typeface and the subject [11].
- Start the scale from the body size at which the text face looks crisp. One pixel can change the look of a text [11].
- Type is a system for readers, not a flourish. It is "an art of communication, but one of nuance and craft" [14].
- Reading is a chain reaction of time, place and reader. You do not control all of it, so make type sturdy in all situations [14].
- Readable means "do you want to read it", not "can you read it" (after Stephen Coles) [14].
- Type must be judged by eye first, then by numbers [16].
- A default typeface is a thoughtless choice. A typeface is chosen when the job is known [18].

## How they worked
- Rutter goes principle by principle through Bringhurst. For each he shows CSS, the problems and the fallbacks. He leaves out principles that do not apply to the web [1].
- Brown: sketch the composition, pick faces, find the body size, pick a ratio, add one "important" number (a headline size he likes), then use scale values for sizes, measure, margins and line height [11].
- Brown tests by trial and error between CSS editor and browser, watching "typographic color" (the density of a paragraph) [11].
- Brown leaves the scale recipe in a CSS comment, so others can rebuild it [11].
- Santa Maria writes about how people read before he writes about type: saccades, fixations, word shape and familiarity [14].
- Santa Maria tests with real conditions in mind: a sunny park, a dim room, a TV ten feet away [14].
- All three note that rules need a final optical check: "It's okay to improvise" (Brown) and "judged optically first" (Santa Maria) [11][16].

## What they refused
- Fixed-pixel type that blocks user resizing (Rutter's 2004 em-sizing argument) [10].
- The 1:1 copy of print: no baseline grid on the web without cost (Santa Maria). Images, forms and browser differences throw the phase off [16].
- A modular scale as magic. Brown says the inputs must be meaningful, and too many strands "dilute" a scale [11][12].
- Relying on the ch unit as a proxy for 66 characters (Rutter 2024). It is the width of the zero [9].
- Using Helvetica or any one face as a default. Santa Maria quotes John Boardley: pick by the job [18].
- Treating legibility as enough. Readability includes effort and desire to read [14].
- Titling figures in running text. Bringhurst via Rutter: it "spurns the truth of letters" [6].

## Decisions to study
- Rutter's em-based sizing (2004): body size 62.5 percent so 1em equals 10 px, with a warning that the post is "pretty old" now. It teaches the goal: sizes that follow the reader's setting [10].
- Rutter's vertical rhythm: if lines are 18 px, every block (paragraph gap, heading, note) takes a multiple of 18 px. A 14 px heading gets line height 18 / 14 = 1.286 [4].
- Brown's example page: body 18 px, ratio 1:1.618, a 190 px headline as the second base, a column of 497 px, line height 1.54 [11].
- Rutter 2024: use rem, not ch, for max line length, for example 30rem. Reason: it follows text size but not the font's zero width [9].
- Santa Maria on the Helvetica default: not the face, but how it is used as an unexamined default [18].

## Techniques and numbers
- Measure: 45 to 75 characters for a single column in a serif text face; 66 is ideal; 40 to 50 for multiple columns (Bringhurst, via Rutter) [2].
- In CSS an elastic width of 33em gives about 66 characters, since a character averages about 0.5em [2].
- Use a unitless line-height (1.25, 1.5). A fixed 15 pt line height lets lines overlap when the user enlarges the text [3].
- On the web line-height figures from 1.3 up are common, and the Rutter site uses 1.5 [3].
- Add and remove vertical space in measured intervals so the text returns "on beat" after each heading or quote [4].
- A traditional size scale: 12, 14, 18, 24, 36 pt (as 0.75, 0.875, 1.125, 1.5, 2.25 em from 16 px) [5].
- Letterspace strings of capitals and long strings of digits by 5 to 10 percent (abbr { letter-spacing: 0.1em }) [7].
- Modular ratios in the calculator: 15:16 minor second to 1:4 double octave; 2:3 perfect fifth; 1:1.618 golden section [12].
- A scale base can be body size, an x-height, or a fixed media width such as an ad [12].
- Use two bases with one ratio (or one base with two ratios), not two of each [12].
- text-rendering: optimizeLegibility (2011) turned on kerning in older browsers. Today, check whether it is needed (unverified) [11].
- A reader's own scan: all caps make blocky word shapes; mixed case gives distinct shapes [14].
- The tops of letters carry more identity than the bottoms [14].
- "Readers read best what they read most" (Zuzana Licko, via Santa Maria) [14].
- Small text needs wider letters, lower contrast in strokes and looser spacing (optical sizes) [17].

## Rules for screen UI (Loupe's reading)
1. Define a type scale before you design screens. Check: list the sizes in the CSS or tokens; each is a step in one scale with a stated ratio.
2. Pick the scale base from the body size that looks best in the chosen face. Check: the base is the body size, and the scale is written in a comment or token file.
3. Use a ratio between 1.125 and 1.333 for UI (my range, not theirs). Use 1.5 or more only for editorial pages. Check: adjacent steps differ by that ratio.
4. Use unitless line-height and relative units for type. Check: no px line-height and no fixed-height text boxes.
5. Set max line length in rem or em (about 30 to 36rem, my range), not as a fixed px. Check: change the root text size to 200 percent; lines stay readable and do not break the box.
6. Keep vertical space in multiples of one base unit. Check: heading and paragraph margins divide by the base line height, or you can state why not.
7. Do not copy a strict baseline grid onto a fluid page. Use a spacing scale and a base-4 or base-8 step. Check: spacing values come from one list.
8. Letterspace caps and digit strings by 5 to 10 percent, never lowercase body text. Check: every uppercase style has letter-spacing; body has 0.
9. Use text figures in prose and tabular lining figures in tables. Check: font-variant-numeric is set for tables.
10. Choose faces for the job and write why. Check: a one-line reason is next to each font token.
11. Make type sturdy for unknown screens. Check: view at a phone in sunlight (low contrast), a TV at 3 m, and a laptop; the text still reads.
12. Judge by eye after the numbers. Check: a person has looked at real content at real size on a real device, not only a token table.

## Tensions
- Modular scale: Brown uses it as the base of a whole composition. Butterick says he has never used one and never will, since a ratio can replace judgment [11]. Apple and Material use hand-picked steps. For apps, use a small hand-tuned scale checked against a ratio.
- Baseline grid: Rutter's rhythm advice vs Santa Maria's dislike of baselines on the web [4][16]. Print has paper show-through, which is the main case for a baseline; screens have none.
- ch vs rem for measure: Butterick says skip ch. Rutter says rem. Many modern sites use 60ch to 70ch. Rem is safer when fonts vary.
- 2005 browser workarounds (em hacks, IE notes) are out of date. Use the ideas, not the code [3][5][10].
- Bringhurst's scale is in points for print. Fluid and user-set text on screens breaks fixed steps (see variable-and-optical-type).
- Santa Maria and Brown write for long-form and brand sites. Dense product UI has different needs (labels, tables, data).

## Go deeper
- The Elements of Typographic Style Applied to the Web: https://webtypography.net/ (principles with CSS, free to read).
- More Meaningful Typography: https://alistapart.com/article/more-meaningful-typography/ (modular scales explained step by step).
- Modular Scale calculator and FAQ: https://www.modularscale.com/ (how to pick a base and ratio).
- How We Read, an excerpt from On Web Typography: https://alistapart.com/article/how-we-read/ (reading science for designers).
- Use of ch unit considered inappropriate: https://clagnut.com/blog/2432/ (a current view on measure).
- Jason Santa Maria's archive on typography: https://v5.jasonsantamaria.com/articles/category/typography

## Sources
1. https://webtypography.net/intro (primary, Rutter)
2. https://webtypography.net/2.1.2 (primary, measure)
3. https://webtypography.net/2.2.1 (primary, leading)
4. https://webtypography.net/2.2.2 (primary, vertical space)
5. https://webtypography.net/3.1.1 (primary, scale)
6. https://webtypography.net/3.2.1 (primary, figures)
7. https://webtypography.net/2.1.6 (primary, letterspacing)
8. https://webtypography.net/toc (primary, table of contents)
9. https://clagnut.com/blog/2432/ (primary, Rutter, 14 Jun 2024)
10. https://clagnut.com/blog/348/ (primary, Rutter, 18 May 2004)
11. https://alistapart.com/article/more-meaningful-typography/ (primary, Brown, 3 May 2011)
12. https://www.modularscale.com/ (primary, Brown and Kellum)
13. https://abookapart.com/products/flexible-typesetting (publisher page for Brown's book; secondary)
14. https://alistapart.com/article/how-we-read/ (primary, Santa Maria's book excerpt)
15. https://v5.jasonsantamaria.com/articles/i-wrote-a-book (primary, 5 Aug 2014)
16. https://v5.jasonsantamaria.com/articles/baseline-grids-on-the-web (primary, 19 Oct 2012)
17. https://v5.jasonsantamaria.com/articles/size-specific-adjustments-to-type-designs (primary, 2 Sep 2014; quotes Ahrens and Mugikura)
18. https://v5.jasonsantamaria.com/articles/the-sweatpants-of-typefaces (primary, 22 Dec 2014; quotes John Boardley)
19. https://abookapart.com/products/on-web-typography (publisher page; secondary)
