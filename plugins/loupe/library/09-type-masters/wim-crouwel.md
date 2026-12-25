Contents: Who, Life and influences, What they believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.
# Wim Crouwel
Who: Dutch graphic designer, typographer and museum director, 1928 to 2019, co-founder of Total Design. Where: Groningen and Amsterdam, the Netherlands. Why he matters for screen UI: he built a grid system for a whole institution, and in 1967 he drew a typeface from the limits of early screens (the New Alphabet). He later called it "unreadable", which makes it a clear lesson in where a constraint-led idea fails.

## Life and influences
- Born 21 November 1928 in Groningen, son of a lithographer and block-maker. During the war he read 1930s modernist magazines in the town library, including De 8 en Opbouw [1][4].
- He studied painting at the Minerva Academy (1946 to 1949) in one of the first modernist buildings in the Netherlands. A Cassandre poster on the studio wall first made him consider graphic design [1]. (The academy is named in [1][3].)
- Two years of military service. Then Amsterdam, where he worked for the exhibition company Enderberg. He found he "didn't know anything about typography" and took evening classes [1][2].
- He saw Swiss work on trips with Gerard Ifert: Armin Hofmann, Karl Gerstner and Hans Neuburg. The Basel approach, less rigid than Zurich's, suited a painter. Akzidenz-Grotesk impressed him, and for his first posters he cut Swiss magazine type out and glued it [1].
- 1954 on: sole designer for the Van Abbemuseum in Eindhoven under Edy de Wilde, who "never criticised my proposals" before printing, only the finished work [1][3].
- 1963: with Friso Kramer, Benno Wissing and the brothers Dick and Paul Schwarz he founded Total Design. By 1972 only Crouwel and Ben Bos remained as partners and it became a graphic design firm [1][3].
- From 1963 to 1985 he ran the Stedelijk Museum's graphics with one grid system. 1985 to 1993: director of the Boijmans Van Beuningen Museum in Rotterdam [3][4].
- He is called "Mr. Gridnik" in the title of a source cited on [4]. He died 19 September 2019 [4].
- His strongest influence, he says, was architecture, more than any designer [2].

## What they believed
- The message comes first. The designer should be "behind the work" and not show himself too much, though he was "double" on this, as his own work is recognisable [2].
- Order and grids. He introduced himself in the film Helvetica with "I'm a Modernist" [1].
- Limits make work strong. In his day "our possibilities were limited. Within those limitations you could be quite strong". The computer makes it harder to stand out [2].
- Experiment inside the frame. Eye calls his posters "expressive Modernism": pared down, but willing to vary the approach to the page [1].
- Adapt the design to the technology, not the technology to the design. That was the aim of the New Alphabet [5].
- Choose art or design. Mixing the two makes many people unhappy [2].
- The solution to a design problem is "rooted in the concrete", not abstract [1].

## How they worked
- At the Stedelijk he set one grid-based method and used it for 22 years. It gave huge flexibility and a recognisable voice [3].
- For each exhibition he did not repeat the artist's work. He expressed the ideas through type and poster form [2].
- For Van Abbe he drew bespoke, hand-drawn typographic images that evoke the artist's subject [3].
- He learned the Total Design model from the London firm Fletcher, Forbes and Gill. House styles took about a third of Total Design's time. The studio grew from 12 to 30 people fast [1].
- He worked with architects and interior designers early and called that collaboration a key moment [1].
- He took up the computer late, calling it a "wonder machine" [2].

## What they refused
- He opposed the demand of partner Benno Wissing to give all staff shares in the firm, saying it was "the quickest way to finish the company" [1].
- He did not give in to critics. In the 1970s a columnist called modern design "the new ugliness" and named him. He kept his belief [1][2].
- He refused to split his time between fine art and design [2].
- He never meant the New Alphabet for everyday reading: "over-the-top and never meant to be really used. It was unreadable" (2009) [5].
- He did not copy the subject matter of the artists he designed for [2].

## Decisions to study
1. New Alphabet (1967). Letters built only from horizontal and vertical strokes and 45 degree corners on a 5 by 7 grid, to suit cathode-ray tube output. Some glyphs look nothing like their letters (a looks like J, 1 like 7) [5]. Lesson: a constraint can end where reading starts.
2. The Stedelijk Museum system (1963 to 1985). One grid, many posters and catalogues, each different, all recognisable [3]. Lesson: a grid gives variation, not sameness.
3. The PTT telephone directory (1977), with Jolijn van de Wouw. Numbers placed before names. A critic called it the "most awful book" [1]. Lesson: a task-led change needs user testing and explanation.
4. Gridnik (1974). A monoline sans on a square grid with 45 degree corners, drawn for Olivetti typewriters, then reused in number stamps for the Dutch post (1976 to 2002) [6].
5. Total Design (1963). A multi-discipline studio for corporate identity, with house styles for SHV and its shops, Randstad and the PTT [1][3].
6. The 1972 dispute with Jan van Toorn: an objective, systematic approach against a politically engaged and personal one [1].

## Techniques and numbers
- New Alphabet: 5 by 7 unit grid, 45 degree corners; capitals add a line on top of the lowercase form; digitised in 1996 (three weights); originally a parametric system; MoMA acquired it in 2011; a web app by Joshua Koomen (2015) lets users set it from the original instructions [5].
- Gridnik: monoline (all strokes equal) on a square grid, 45 degree corners [6].
- Stedelijk: one grid for 22 years (1963 to 1985) [3].
- Total Design: 5 founders; 12 people at the start, 30 soon after; house styles about one third of the time [1].
- Number stamps: in use for 26 years, 1976 to 2002 [6].

## Rules for screen UI (Loupe's reading)
1. Build identity on one grid with planned flexibility. Check: every screen layout maps to the same column and row grid, and there are 3 to 5 named layout templates.
2. On a very coarse or segmented display, draw glyphs on the display's own grid instead of scaling a font. Check: glyphs align to physical pixels or segments, with no blur.
3. Never ship an experimental alphabet for reading. Check: someone who has not seen the face reads a sample line without help, and every digit and letter is recognised.
4. Put the key identifier first in lookup lists (the telephone-number idea). Check: in tables, the column the user searches by is first, and it has been tested with real users.
5. Keep the designer behind the message. Check: remove brand decoration; the main message and action are still first.
6. Use few options to be strong. Check: at most 3 text styles and one grid per product surface.
7. For number-only displays, a monoline, grid-based numeral set is an option. Check: all digits share stroke weight and corner style, and each pair (3 and 8, 6 and 9, 1 and 7) is still distinct at the smallest size.
8. Specify the house style for every subsidiary and surface. Check: the style manual lists all touchpoints (app, web, email, support pages).
9. Add one warm or human element to a strict system. Check: each screen has an image, colour or phrase that is not purely structural; strict grids were criticised as cold in the 1970s [1].

## Tensions
- New Alphabet shows the danger of letting the technology draw the letters. Carter makes the opposite point: the technology suggested but did not force Charter (see matthew-carter.md). Crouwel's own verdict: "unreadable" [5].
- He wanted to be behind the message and also recognisable. He says he is "double" on this [2].
- Jan van Toorn and critics argued that his neutral, systematic style hides politics and feels cold [1]. Lupton says typography is never neutral (see ellen-lupton.md).
- Gerstner and Ruder stress the programme and legibility (see ruder-gerstner.md). Crouwel kept the programme but pushed it past legibility in his experiments.
- A grid-based house style that serves many subsidiaries (SHV) can flatten them. This is my reading and is not stated in the sources.

## Go deeper
- Eye 79, "Modern method", Kerry William Purcell interviews Crouwel (2011). Life and Total Design. http://www.eyemagazine.com/feature/article/modern-method
- Metropolis, "Total Designer", Stephanie Orma interviews Crouwel (2011). Short and frank on the computer age. https://metropolismag.com/profiles/total-designer/
- Design Museum, profile of Wim Crouwel. https://designmuseum.org/designers/wim-crouwel
- Wim Crouwel: Mode en Module (1997) and "Wim Crouwel in his own words" (lectures 1973 to 2006). Not read. Unverified.
- The New Alphabet web app by Joshua Koomen (witregel.nl). Not read.

## Sources
1. Kerry William Purcell, "Modern method", Eye 79, 2011. Primary interview. http://www.eyemagazine.com/feature/article/modern-method
2. Stephanie Orma, "Total Designer", Metropolis, 1 May 2011. Primary interview. https://metropolismag.com/profiles/total-designer/
3. Design Museum, "Wim Crouwel" profile. Secondary. https://designmuseum.org/designers/wim-crouwel
4. Wikipedia, "Wim Crouwel". Secondary. https://en.wikipedia.org/wiki/Wim_Crouwel
5. Wikipedia, "New Alphabet" (quotes Crouwel's 2009 statement). Secondary. https://en.wikipedia.org/wiki/New_Alphabet
6. Wikipedia, "Gridnik". Secondary. https://en.wikipedia.org/wiki/Gridnik
Note: a Wikipedia page named "Total Design" is about an engineering method by Stuart Pugh, not the Dutch studio, so I did not use it.
