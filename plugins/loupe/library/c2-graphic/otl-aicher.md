# Otl Aicher
Who: German graphic designer (1922-1991). Co-founder of the Ulm School of Design (HfG Ulm, 1953). Visual identity of the Munich 1972 Olympics, including the pictograms. Identities for Lufthansa, Braun and others. Rotis typeface (1988).
Why they matter for screen UI: he built a whole visual language (colour, type, icons, uniforms) as one system. Icon sets, colour coding and identity systems are his direct line to UI.

Note on sources: still thin. A second pass again found none of his own texts (Wikiquote has one uncited line; Eye, Design Museum and Linotype pages failed). Added the Aicher pictogram licensing site, which describes the system and its history [9][10], and a 2008 exhibition page [11]. All are secondary. Before the second pass: I did not find his own texts (for example his 1991 book Die Welt als Entwurf, "the world as design"). This file rests on encyclopedia pages, the Ulm archive, a museum page and a design journal page. The "world as design" idea below is inferred from his scope of work, not from his words. Details marked "to verify" come from general knowledge and were not found in a fetched page. Later, for the profile, excerpts of his own books were read on an exhibition site, among them die welt als entwurf [13], and the IDZ article on Lufthansa [12] corrected the crane story.

## What they believed
1. Design is a rational, scientific, humanist activity, developed by reasoning, not by intuition alone. (Described in a profile of his approach.) [4]
2. Design should balance art and science, including semiotics. At Ulm he resisted a purely analytical turn. [3]
3. An identity covers everything the public meets: signs, print, uniforms, vehicles. In 1972 the programme included staff uniforms and signage. [2][4][5]
4. Pictograms must show the activity clearly and be understood universally. [2]
5. Use colour as a function code: each functional area of the Games had its own colour, also on uniforms. Palette from Alpine tones: blue and white, with green, orange, silver. [2]
6. One typeface family can run the whole system: Univers was used for Munich. [2]
7. Take out what is not needed. For Lufthansa he first proposed reducing the crane to an arrow; in the end he kept Otto Firle's crane of 1918, redrew it and set it in a circle, and replaced the old serif lettering with Helvetica. [12] (A design-journal page says he removed the crane [4]; the IDZ article, based on the archive, says it stayed.)
8. Capitals signal hierarchy, so he named Rotis in lowercase. [6]
9. Pictograms are a language: clarity and recognisability come from form and structure pared down to essentials, on a fixed grid, with consistent rules. [9]
10. The 1972 look was meant to differ from the 1936 Games. The base was few universal parts: colour, pictograms, typeface, format and design grid. [10]
11. He was an anti-fascist who linked design and democratic responsibility. [7]

## How they worked
- Team and years: the Munich system took about five years (from 1966), with the Ulm school's help. [2][4]
- System first, items second: a palette, a type, a pictogram grid, then 21 sports posters and a mascot (Waldi, a striped dachshund) all follow it. [2]
- Pictograms were built on a grid with a restricted set of angles. [2] The licensing site confirms a defined design grid and reduction to salient details, and says the pictograms follow uniform rules like the grammar of a language ("syntactical pictograms"), 750+ in all. [9] The exact angles (45 and 90 degrees) and body proportions are still unverified.
- Rational justification for each element. [4]
- The 1972 system rested on five shared parts (colour, pictograms, type, format, grid), and was built to be flexible and also complete. A 2008 exhibition page says the work was based on a strict grid, yet still playful. In parallel he worked on signs for Frankfurt Airport. [10][11]
- Exhibition and trade-fair design in the 1950s taught him modular display systems. [7]
- Worked with Braun and Gugelot at Ulm on coherent product-line identity. [3]

## What they refused
- A random mix of elements when one clean system does the work: for Lufthansa his team dropped the old serif lettering and the mix of graphic, photographic and illustrative styles; the crane stayed, redrawn in a circle. [12]
- Intuition-only, style-led design; for him design was reasoned. [4]
- Hierarchy by capitals, in his type naming. [6]
- A purely analytical design science. At Ulm he, with Gugelot and others, resisted that turn and kept art and semiotics in the mix. [3]

## Decisions to study
1. **Munich 1972 pictograms.** A figure set on one grid in bright, coded colours; they directly influenced the US DOT pictograms (1974) and spread worldwide. [1][2] Teaches: an icon set needs construction rules, not 30 separate drawings.
2. **Munich colour system.** One colour per functional area, also in uniforms. [2] Teaches: colour carries a map, not decoration.
3. **Univers across the whole system.** [2] Teaches: one family, many weights, no extra faces.
4. **Lufthansa and Braun identities.** [4] Teaches: simple marks plus a strict system outlast trends.
5. **HfG Ulm curriculum.** Basic course, then product design, visual communication, information; a school built on method. [3] Teaches: learn the method, not a style.
6. **Rotis (1988).** One family from serif to sans through semi-serif and semi-sans, meant for maximum legibility. Critics (Spiekermann) say its letters do not combine into natural words and it suits gravestones and large signs, not text. [6] Teaches: a clever system idea can fail the reader in running text.

## Rules for screen UI (Loupe's reading)
1. Build an icon set from a construction grid: same canvas (for example 24 x 24), same stroke weight, same corner radius, same set of angles. Check: overlay all icons on one grid; stroke and angles match.
2. Test icons for recognition at small size and without labels. Check: 5 users name each primary icon within 3 seconds, or the icon gets a label.
3. Use colour as a code per function area (for example one colour per section, one per status). Check: a table lists each colour and its function; no colour has two jobs.
4. Run one type family through the whole product, with weights for roles. Check: one family in the CSS, plus mono if needed for code.
5. Treat every touchpoint as part of the system: emails, error pages, PDFs, app icons, push messages. Check: sample five off-app artefacts; all use the same tokens.
6. Delete marks that do not carry meaning: crests, taglines in logos, decorative badges. Check: remove each; if no task loses information, keep it removed.
7. Do not invent a typeface for text. Test it in running paragraphs, not on single words. Check: set 3 paragraphs at body size and read; no letter shape distracts.
8. Prefer sentence case or lowercase for UI labels over all-caps hierarchy, and mark rank with size and weight. This is a soft rule from his naming of Rotis, not a firm one. Check: caps are used only for short labels with letterspacing.

## Tensions
- With Vignelli and Müller-Brockmann: they share system thinking and Univers/Akzidenz sans. Aicher's Rotis shows the limit of system-first type; Müller-Brockmann also disliked experiments that harm legibility. [6]
- With Rand: Aicher justifies by reason; Rand also allows wit and play. Aicher's pictograms have little humour, though the mascot Waldi has some. [2]
- Pictograms are only "universal" within a culture of use; on screens, icons often need labels. Platform conventions (a share icon) are learned.
- Identity at Olympic scale is a temporary, large-budget system; products ship in parts and change. Use the logic, not the full scope.
- Source gap: this summary did not use his own writing on "the world as design"; excerpts were later read for the profile [13]. Quote him on that idea only from there.

## Sources
1. https://en.wikipedia.org/wiki/Otl_Aicher Secondary.
2. https://en.wikipedia.org/wiki/Otl_Aicher and https://en.wikipedia.org/wiki/1972_Summer_Olympics (Munich details; logo, pictograms, colours) Secondary.
3. https://en.wikipedia.org/wiki/Ulm_School_of_Design Secondary.
4. https://legramme.com/en-sa/blogs/journal/otl-aicher Secondary (design journal).
5. https://museumulm.de/en/exhibition/otl-aicher-100/ Secondary (museum).
6. https://en.wikipedia.org/wiki/Rotis Secondary.
7. https://hfgulmarchiv.de/personen/otl-aicher/ Secondary (HfG archive profile).
8. https://en.wikipedia.org/wiki/Pictogram Secondary (Munich 1972 pictogram influence only).
9. https://www.piktogramm.de/en/system and https://www.piktogramm.de/en/ Secondary (rights holder's site; commercial).
10. https://www.piktogramm.de/en/history Secondary (same site).
11. https://www.joemillersco.com/spiele.html Secondary (exhibition page, SJSU 2008).
12. https://www.otlaicher.de/en/articles/design-befluegelt/ Secondary (Dagmar Rinker on Lufthansa and Ulm, IDZ otl aicher 100, in German).
13. https://www.analogunddigital.org/index.php/mn-books/mn-books-welt-entwurf Primary (excerpts of die welt als entwurf with page numbers, on an exhibition site, in German).
Not found in the first passes: any text by Aicher (excerpts of Die Welt als Entwurf were read later [13]; Typographie was not found); an Olympic report on the Munich grid.
