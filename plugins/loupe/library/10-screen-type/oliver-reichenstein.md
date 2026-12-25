Contents: Life and influences, What they believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.
# Oliver Reichenstein and iA
Who: founder of Information Architects (iA), maker of iA Writer (the founder role is general knowledge, unverified; he writes in first person on iA's blog). Where: Zurich and Tokyo. iA Inc. was founded in Tokyo in 2005, per the About page [11]. Why they matter for screen UI: they treat text as the interface, and they tested type size, font grades and writing fonts in real apps.

## Life and influences
- iA stands for Information Architects. It began as a design agency. Clients over 30 years include Wikipedia, The Guardian, Red Bull, Nikkei and NHK [11].
- Product work began in 2010. iA Writer shipped on iOS on 22 Sep 2010, then Mac on 28 May 2011 [11][12].
- Today the product team is in Zurich and the design team is in Tokyo [11].
- His own bio (age, schooling) is not on the pages I read. That he is Swiss and lives in Tokyo is general knowledge (unverified).
- He reads the Swiss masters. He quotes Emil Ruder, and recommends Bringhurst, Ruder, Müller-Brockmann, Elam and Noordzij [1][2].
- He took the phrase "text as user interface" from Cameron Moll [2].
- He credits Khoi Vinh's site as a model of text-led design [1][3].
- Later he wrote about quality as "putting thought into things" and about "learning to see" [8][9].
- His company stance: "Maker's Knowledge", meaning you only understand what you build with your hands. iA makes its own apps, fonts and notebooks [11].

## What they believed
- About 95 percent of web information is written language, so a web designer is a typographer [1].
- Typography is not choosing fonts. Anyone can buy typefaces; few master how to use them [1][2].
- Treat text as a user interface. Text can be navigation, a link or content, and it must show which [1][2].
- Macro typography (format, grid, hierarchy) is the web designer's job. Micro typography is hard to control on the web [1].
- "Make the text easy to read" is itself a design method. Colours, lines and boxes then fall into place [2].
- Do not make a site look the same on all platforms. Make it easy to read on as many devices as possible [2].
- Text size is not a matter of taste. It depends on reading distance [3][7].
- Interaction design is engineering: the aim is the best compromise for most machines, not the perfect design [3].
- Design is how it works. It is product design, not a graphic discipline [10].
- Quality is what holds form and content together. A lack of quality is a lack of thought [8].
- Designers must see like a designer and also feel like a customer ("see with one eye, feel with the other", after Klee) [9].

## How they worked
- Start with the text mass. Find the grid that guarantees readability, then fit navigation and modules into it [2].
- Define body text first. It decides the main column, and the rest follows [3].
- Build the real thing early. "Holding the real thing early saves time". They sketch on paper or in a design app, then build and test [11].
- Test in their own apps. iA Writer fixed one font and one size, then learned from users and found a better way [7].
- Compare against a printed book held at a comfortable distance, as a size check [3].
- Run long experiments on a font. They made their own duospace font, iA 735, in 735 variations, then dropped it for IBM Plex as a base [5].
- Measure, then admit the result. Their own proportional Nitti iA made people "read measurably less text" on their site, so they dropped it there [5].

## What they refused
- The excuse that the web has too few fonts or too low resolution. Renaissance typographers often had one font [1].
- Tiny text, long lines, little white space, tight line spacing and too many sizes (his list of where usability pages fail) [2].
- Decoration instead of structure: fancy navigation, indiscernible links, text as ornament [2].
- A type-size setting in iA Writer, for years. Their reason: fumbling with fonts is a main way to procrastinate [7].
- Hard black on white, grey on grey and pink on yellow [3].
- Forcing a proportional face on a draft. Proportional type says "this is almost done" [5].
- Hiding which text came from AI. iA's own apps show it [11][12].

## Decisions to study
- 2006 "Web Design is 95% Typography": it became a standard idea. Its lesson is "text as UI", not "pick nice fonts" [1].
- iA Writer's single size, chosen for the farthest reading distance. Then in 2012 a three-step responsive size by window width, with no reflow [3][7].
- Graded fonts (2012): a lighter, a regular and a bolder grade so a face looks the same on screens of different density. Lesson: weight is a function of the display [4].
- Duospace (2017): mono type, but m, M, w and W get 150 percent width. It keeps the draft look and cuts the typewriter limits. Matthew Carter nodded at a similar idea [5].
- Quattro (2018): a variable, near-proportional writing font with wide word gaps and monospaced punctuation. It saves space on small screens [6].
- The "Authorship" feature marks AI text in the editor. Lesson: a typographic mark can carry trust [11][12].

## Techniques and numbers
- Body text in 2006: Georgia 16 px as a benchmark; it first drew "anger and laughter" and then became common [3].
- Line height about 140 percent for screens, since reading distance and "pixel smear" add blur [3].
- Serif or sans does not matter above 12 px. Below 12 px serifs do not render sharply [3].
- Georgia works as body text up to 16 px. Above that size it looks odd [4].
- Three grades for 2012 devices: lighter for high-resolution, regular for Retina landscape, bolder for Retina portrait [4].
- iPhone gets a smaller size and tighter line height than iPad, since it is held closer. Gutters and character spacing shrink too, but not to zero [3].
- Use dark grey text or a light grey background, not hard black on white [3].
- Adaptive layouts with few breakpoints beat fully liquid ones, because measure is under control [3].
- Writing fonts: duospace gives 1.5 width to four letters; a single-storey g keeps the text image calmer [5].
- Common sins list for pages: long measure, no active white space, narrow line spacing, unaligned blocks, many sizes, badly placed pictures [2].

## Rules for screen UI (Loupe's reading)
1. Define the body text style first, then build the grid from it. Check: column width is derived from body size and measure, not set by hand.
2. Size body text for the real viewing distance. Check: write down the viewing distance (my guide: phone about 30 cm, laptop about 55 cm, desktop 70 cm or more) and show that the size follows it.
3. Use a line height near 1.4 for body text on screen. Check: computed line-height between 1.3 and 1.5.
4. Avoid pure black on pure white. Check: text colour is not #000 on #fff in body copy; contrast still passes AA.
5. Treat every text block as a control or content, and make that clear. Check: links are discernible and visited state is distinct where it matters.
6. Do not rely on type size settings as an excuse. Offer text scaling, and give a good default. Check: the UI works at 200 percent text.
7. Use few breakpoints and keep measure under control. Check: no line over 75 characters at any width.
8. Limit sizes. Check: the page uses at most 5 or 6 distinct font sizes.
9. Test the font with the real task. Check: read or write 500 words in the real UI before you ship the type.
10. If the text is a draft, a tool or code, consider a duospace or mono face; if it is for reading, use proportional. Check: each text role has a stated reason for its face.
11. When one font needs to look the same on different screens, test grades or optical sizes. Check: render on a low-density and a high-density display.
12. Mark non-human text (AI, auto-filled) in the type itself, not only in a label. Check: you can tell machine text from human text at a glance.

## Tensions
- "Size is not taste" and "no settings" clash with accessibility. He admits iA still needs better integration for people with weak sight [3]. Apple's HIG says support Dynamic Type. Use his default size, and still allow scaling.
- Reichenstein says choosing a face is not typography. Butterick says face choice carries the voice (see matthew-butterick.md), and other authors (not read here, unverified) say the same. Both are true: setting beats picking, but picking still matters.
- His strict "make it easy to read" can ignore feeling and brand. His own later essays add feel ("see with one eye, feel with the other") [9].
- iA's own proportional-font test says form tells the reader what the text is. That agrees with Butterick's "type reinforces meaning" [5].
- His 2012 grades solve a problem that variable fonts and Retina now solve in the font (see variable-and-optical-type).
- iA Writer is a quiet app, with one task. A multi-feature product cannot copy "no settings".

## Go deeper
- Web Design is 95% Typography: https://ia.net/topics/the-web-is-all-about-typography-period (the base essay, 2006).
- The reactions piece: https://ia.net/topics/webdesign-is-95-typography-partii (the best statement of "make it easy to read" as method).
- Responsive Typography: The Basics: https://ia.net/topics/responsive-typography-the-basics (reading distance and size).
- In Search of the Perfect Writing Font: https://ia.net/topics/in-search-of-the-perfect-writing-font (how a font was argued from first principles).
- Putting Thought Into Things: https://ia.net/topics/putting-thought-into-things (quality as structure).

## Sources
1. https://ia.net/topics/the-web-is-all-about-typography-period (primary, 19 Oct 2006)
2. https://ia.net/topics/webdesign-is-95-typography-partii (primary, 4 Nov 2006)
3. https://ia.net/topics/responsive-typography-the-basics (primary, 1 Jun 2012)
4. https://ia.net/topics/responsive-typography (primary, 15 May 2012)
5. https://ia.net/topics/in-search-of-the-perfect-writing-font (primary, 23 Nov 2017)
6. https://ia.net/topics/a-typographic-christmas (primary, 14 Dec 2018)
7. https://ia.net/topics/bringing-responsiveness-the-app-world (primary, 5 Nov 2012)
8. https://ia.net/topics/putting-thought-into-things (primary, 22 Jul 2014)
9. https://ia.net/topics/learning-to-see (primary, 19 Mar 2013)
10. https://ia.net/topics/design-is-how-it-works (primary)
11. https://ia.net/about (primary, company page)
12. https://en.wikipedia.org/wiki/IA_Writer (secondary, dates only)
