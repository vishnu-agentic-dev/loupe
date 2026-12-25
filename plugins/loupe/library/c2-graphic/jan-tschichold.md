# Jan Tschichold
Who: German-born typographer and book designer (1902-1974). Wrote Die neue Typographie (1928), then turned back to classical book typography. Redesigned about 500 Penguin paperbacks (1947-49).
Why they matter for screen UI: he lived both sides of the argument, system and tradition. He shows how a good rule set can become dogma, and how to write rules for a team.

Note on sources: still thin. A second pass looked for the Penguin Composition Rules text, "Clay in a Potter's Hand", The Form of the Book excerpts and his reply to Max Bill. None was found as free text (Wikisource has no page; Eye, Typotheque, Design Observer, MoMA and Design Museum links failed or were blocked). Added: one blog essay on his Penguin covers [6] and a type note on Sabon [7]. The texts of the Bill dispute were not read; Robin Kinross's account of the dispute [10] was read later, for the profile. Details about his later books (The Form of the Book, page proportions) are not covered by a fetched page and are left out.

## What they believed
Early (1928):
1. Modern printed matter should be clear, functional and made for its own time. [1][2]
2. Sans-serif ("Grotesk") is the right type for the period; he rejected nearly all other faces. [1][2]
3. Asymmetric layouts, not centred ones, for example on title pages. [2]
4. Contrast of size and weight carries information quickly. [2]
5. Standardised paper sizes for all printed matter. [1][2]
6. "The works of 'abstract' art are subtle creations of order out of simple contrasting elements" (Asymmetric Typography, 1935). [4]

Later (from about 1932 on):
7. In the 1960s he developed Sabon for the Stempel foundry, a text face close to Garamond that looks the same in hand setting, Linotype and Monotype. [8] It came on the market in 1967. [1][9] A type note gives 1964 as the design year and calls the face quiet and well proportioned. [7]
8. He moved toward classical Roman type and tradition for body text. His Saskia typeface (1932) and his later work show the turn. [2]
9. He judged Die neue Typographie too extreme, and criticised modernist design as authoritarian and "inherently fascistic". [1][2]
10. At Penguin he used stable rules for each type of book, so that the content shaped each title page, inside one family look. [1][3]

Why it changed (as far as the sources show): the 1933 arrest by the Nazis and his flight to Switzerland; a view that the strict programme did not fit all content; and, after the war, a belief that tradition in book typography is a form of respect for the reader. The sources state the facts and his verdict; the full reasons are in his own essays, which I did not read. [1][2]

## How they worked
- At Penguin (1947-49) he wrote the Penguin Composition Rules: four pages of instruction for editors and compositors covering text setting, paragraph indents, punctuation, capitals and italics, notes, folios, plays, poetry and page make-up. [3]
- He kept the existing look and refined it: cover grid and proportions (110 x 180 mm), Gill Sans for covers, Bembo, Centaur and Perpetua for text, evenly balanced letterspacing, a warmer orange. [3]
- On the covers he kept the known design and added care: only Gill Sans, more generous letterspacing on the heavy capitals of the titles, a thin horizontal rule to separate title, author and blurb, and small changes that gave a large effect. For the Shakespeare series he cut the wood frame himself. [6]
- He tried to enforce visual (not mechanical) letterspacing. He had a rubber stamp made: "Equalize letter-spaces according to their visual value". Hand compositors mostly ignored it. [3]
- He moved from manifestos to standards: from "do this" for the new age to "this is correct for this book". [1][2][3]

## What they refused
- Early: ornament, centred symmetry, old-style faces for modern work. [2]
- Late: the rigid exclusion of every non-sans face; the idea that one style fits all content; ideology in typography. [1][2][5]
- At Penguin: inconsistent spacing and ad hoc choices by printers. [3]
- Realist and neo-grotesque revival faces, which he dismissed; this kept him away from the postwar Swiss style. [2]

## Decisions to study
1. **Die neue Typographie (1928).** A manifesto and manual in one. It explained hierarchy by size and weight. [2] Teaches: write the method so others can reuse it; but also that a manifesto ages fast.
2. **Asymmetry as a rule for new media.** [2][4] Teaches: left-aligned, off-axis layouts suit changing content and many items.
3. **Penguin Composition Rules.** Short, practical, enforced rules. [3] Teaches: a style guide of four pages can change 500 books.
4. **The rubber stamp.** [3] Teaches: a rule that depends on human care without a tool is not a rule; build checks into the process (linters, tokens).
5. **The turn to classical type.** [1][2] Teaches: re-test your first principles against real reading; be ready to revise them in public.
6. **Standard formats.** Paper sizes then, breakpoints and component sizes now. [2] Teaches: a few fixed formats make a system.

## Rules for screen UI (Loupe's reading)
1. Write the house rules in a short document and keep it short (about four pages). Name the rule, the reason, the exception. Check: the doc exists, each rule has a reason, and a reviewer can test it.
2. Enforce by tool, not by memory. Use tokens, lint rules and component libraries so the rules apply without human care. Check: a hard-coded colour or size fails CI.
3. Space optically, not only mechanically. Check large headings, logos and icon-text pairs by eye; adjust where equal numeric gaps look uneven. Check: a reviewer looks at heading kerning at 2x zoom and finds no holes.
4. Set the rule by content type. UI chrome: asymmetric, left-aligned, sans-serif. Long reading: a comfortable measure, and a serif is an option. Short ceremonial content (welcome, empty state): centred is fine. Check: the long-form template and the dashboard template do not share one layout by default.
5. Use contrast of size and weight to rank information. Check: remove colour; the order of importance still reads.
6. Limit formats. A fixed set of breakpoints, card sizes and icon sizes. Check: count distinct widths and sizes; each is on the list.
7. Do not turn a rule into dogma. Each quarter, test the rules on real users and content; keep what helps reading. Check: a log of at least one rule changed or confirmed with evidence.
8. Let the content shape the page inside the family look. Same grid and type, different layout per content type. Check: two page types use the same tokens and differ only in arrangement.

## Tensions
- With Müller-Brockmann: Tschichold returned to centred, symmetric type for books; Müller-Brockmann questioned that and linked the central axis to fascist architecture. [5] On screens both exist: centred hero text is common; reading columns are left aligned.
- His label of modernism as "authoritarian" is a strong claim from his time and life. Treat it as history, not as evidence about modern grids.
- With Vignelli: Vignelli picks a few type faces by rule and calls type "objective"; Tschichold's own path shows the choices were also taste and context.
- On screens: sans-serif-only rules fit UI well (small sizes, low resolution) but fail when you write long essays; a serif body can help there.
- Penguin showed that rules need buy-in from the people who produce. In software the producers are developers; give them tools. [3]

## Sources
1. https://en.wikipedia.org/wiki/Jan_Tschichold Secondary.
2. https://en.wikipedia.org/wiki/Die_neue_Typographie Secondary.
3. https://en.wikipedia.org/wiki/Penguin_Composition_Rules Secondary.
4. https://en.wikiquote.org/wiki/Jan_Tschichold (one quote from Asymmetric Typography, 1935). Secondary page quoting a primary.
5. http://www.eyemagazine.com/feature/article/reputations-josef-muller-brockmann (Müller-Brockmann on Tschichold). Primary for Müller-Brockmann, secondary for Tschichold.
6. http://retinart.net/graphic-design/jan-tschicholds-inspiring-penguins/ Secondary (design blog, 2010).
7. http://www.textism.com/textfaces/index.html?id=19 Secondary (type note on Sabon).
8. https://www.deutsche-biographie.de/gnd118624350.html Secondary (Neue Deutsche Biographie, 2016, in German).
9. https://ausstellungen.deutsche-digitale-bibliothek.de/tschichold/ Secondary (virtual exhibition of the Deutsches Buch- und Schriftmuseum, in German).
10. https://hyphenpress.co.uk/bill_5_tschichold_6/ Secondary (Robin Kinross on the 1946 dispute).
Not found: Penguin Composition Rules full text; his essays; the texts of the Max Bill exchange (only Kinross's account [10] was read).
