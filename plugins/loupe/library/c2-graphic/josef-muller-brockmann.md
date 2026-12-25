# Josef Müller-Brockmann
Who: Swiss graphic designer and teacher (1914-1996), Zurich. Author of Grid Systems in Graphic Design (1981). Tonhalle concert posters, Swiss railways identity, IBM consultant from 1967.
Why they matter for screen UI: he turned layout into a system. His grid, objectivity and legibility rules sit under every modern responsive layout.

Note on sources: I could not get excerpts of the book itself. This file rests on a long interview with him [1], biographies [2][3], and web summaries [4][5][6]. Items marked "book, to verify" come from general knowledge of the book and were not confirmed in a fetched page.

## What they believed
1. Objectivity. "Subjective interpretation leads to a falsification of the message." The designer presents the content so the reader can form an opinion. [1]
2. Order means knowing the rules that govern legibility: line length, word and letter spacing, proportion, perception. These laws outlast fashion. [1][3]
3. The grid brings order at low cost. It puts text in a logical system that fits the content, and it still allows "endless individual variations". [1]
4. The grid allows endless individual variations, and for a naive designer it is "no more than an aid". [1] (The well-known line *an aid, not a guarantee* comes from the book's introduction and was not confirmed in a fetched page.)
5. Theme first. He started from the subject, the product, the event, and the form followed. [1]
6. Photography over illustration. A sober photograph is a credible, neutral view of reality. [1][3]
7. "Anonymous" means neutral and rational, not dull. Typefaces should be legible across cultures. He preferred Akzidenz-Grotesk to Helvetica and Univers, because its terminals are less "subjective" and more universal. [1]
8. Design has a social and political side. He worked "for the good of the general public". From the 1950s he refused alcohol, tobacco, war and military clients, and politicians. [1][3]
9. Learn the craft. "You can't learn to become an artist, but you can learn to become a useful graphic artist." [1]
10. Music can be given a visual structure: rhythm, repetition and scale in geometric form (Tonhalle posters). [1][3]

## How they worked
- Define the grid first, then place type and image on it. In finished posters the grid is nearly invisible; in sketches it is clear. [1]
- Check every job leaving the studio in the early years. Later he let partners finish. [1]
- Teach by exercise. Students had to show a dam burst typographically, to feel the gap between expressive and informative design. [1]
- Iterate his own series. The Tonhalle posters moved from pictorial geometry to pure type "free creations" inside the grid, lighter and more poetic. He later said "I am amazed how many are bad". [1]
- Build and publish the method: co-founded the magazine Neue Grafik (1958), then wrote the grid book so others could reuse the method. [3]
- Book, to verify: the text line height sets the vertical module; picture fields are whole multiples of text lines plus gutters; the number of fields (for example 8 or 20) is chosen from content.

## What they refused
- Decoration and personal style in information design. [1]
- Illegible experimental type. He called Neville Brody's Fuse alphabets "confused, aesthetically lacking and bad". [1][3]
- Centred symmetric type as a default. He linked the central axis to fascist architecture and questioned Tschichold's return to it. [1]
- Work for harmful products. [3]
- Illustrated cleverness over clarity. He judged his own illustrative period as entertaining but weak. [1]

## Decisions to study
1. **Tonhalle Zurich "Musica Viva" posters (from 1950).** A fixed grid, a few type sizes, bold geometry, colour pairs. They express rhythm through scale and repetition. [1][2][3] Teaches: a system can carry feeling; the variation comes from placement and scale, not from new elements.
2. **"Less noise" (1960) and road safety posters.** One image or one idea, large type, little text. [1][3] Teaches: one message per surface.
3. **Swiss Federal Railways design manual (1980).** The logic of his 1980 design for the railway, now reprinted with an English translation. [7] Teaches: identity as a system for a public service. (One web summary credits him with the railway's logo [3]; German Wikipedia credits the 1972 logo to Hans Hartmann [8].)
4. **Neue Grafik magazine (1958).** Trilingual, grid based, a showcase of method. [3] Teaches: document the system in the product itself.
5. **IBM European consultant (1967).** A standard system across many countries. [2][3] Teaches: grids scale across teams and languages.
6. **The white reverse side of his posters.** Asked for his best work, he named it, as a dry joke against himself; he also found many of his Tonhalle posters bad. [1] Teaches: judge your own work hard; restraint and blank space are design decisions.

## Rules for screen UI (Loupe's reading)
1. Build every page from a column grid with a stated column count per breakpoint (for example 4, 8, 12). Check: inspect with a grid overlay at 360, 768 and 1280 px; every edge aligns.
2. Set gutters and margins once as tokens. Same gutter between columns and between rows. Check: no per-component margin that is not a token.
3. Derive vertical rhythm from the text line height. Block heights and gaps are whole multiples of the body line. Check: the row spacing on a card list equals n times the line height.
4. Size images to grid fields, not to their native size. Crop to the field. Check: all images in one row share the same height and align to columns.
5. Keep line length for legibility inside the grid: a text column spans a width that gives a readable measure (see Bringhurst, 45 to 75 characters). Check: count characters per line of the main paragraph.
6. Use one neutral sans-serif for interface text, flush left, ragged right. Check: one family, no justified text.
7. Build hierarchy from size contrast and a few weights, not from colour or boxes. Check: grayscale screenshot keeps the same reading order.
8. One idea per view. Large type states it; small type supports it. Check: a new user can state the point of the screen in one sentence after 5 seconds.
9. Prefer real photographs and plain data over illustration or stock decoration. Check: each image carries information; delete one, the meaning changes.
10. Let the grid be invisible. If the user notices the structure, it is too heavy. Check: no visible borders on every cell; space does the grouping.
11. Break the grid on purpose and only once per page, for emphasis. Check: at most one element per screen crosses columns off-pattern. (Judgement call; he used full-bleed scale breaks inside a strict system.)

## Tensions
- With Tschichold (late) and the classical tradition: he rejects symmetric, centred setting. Many reading products (books, articles) still use a centred single column well. [1]
- With Rand and Vignelli on typeface: he prefers Akzidenz over Helvetica; Vignelli lists Helvetica as a basic. [1]
- Objectivity is itself a position. "Neutral" grids and Swiss type carry a taste. Interviewer and critics hint at this; he admits order was "wishful thinking" for him. [1]
- On screens the grid is fluid, content is user supplied, and sizes change. Print grids assume a fixed page. Use proportional columns, a base line unit, and rules for how modules collapse.
- Rigid grids can make dull pages. He admits he made many boring posters. [1]

## Sources
1. http://www.eyemagazine.com/feature/article/reputations-josef-muller-brockmann (Eye, "Reputations", 1995; interview and profile). Primary and secondary mix: his statements, framed by the author.
2. https://en.wikipedia.org/wiki/Josef_M%C3%BCller-Brockmann Secondary.
3. https://www.grapheine.com/en/history-of-graphic-design/graphic-designer-muller-brockmann-swiss-style Secondary.
4. https://en.wikipedia.org/wiki/Grid_(graphic_design) Secondary.
5. https://www.smashingmagazine.com/2009/07/lessons-from-swiss-style-graphic-design/ Secondary.
6. https://en.wikipedia.org/wiki/International_Typographic_Style Secondary.
7. https://www.eyemagazine.com/blog/post/books-received-41 (Eye blog, 2020, on the reprint of his 1980 railway design manual). Secondary.
8. https://de.wikipedia.org/wiki/Hans_Hartmann_(Grafiker) (Hans Hartmann, German Wikipedia; credits him with the 1972 railway logo). Secondary.
