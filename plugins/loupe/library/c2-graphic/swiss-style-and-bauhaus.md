# Swiss / International Typographic Style and the Bauhaus
Who: two linked schools. The Bauhaus (Weimar, Dessau, Berlin, 1919-1933; Gropius, Moholy-Nagy, Bayer) and the Swiss or International Typographic Style (1930s-1960s; Keller, Bill, Ruder, Müller-Brockmann, Miedinger). Ulm continued the Bauhaus line after the war.
Why they matter for screen UI: they set the base rules of modern layout: grid, sans-serif, asymmetry, flush-left, photography, reduction. Most UI toolkits are their grandchildren.

Note on sources: mostly encyclopedia pages. A second pass found no full text of the 1919 manifesto or of Moholy-Nagy or Bayer on typography (several host pages were dead, empty or missing the text). The only added source is an interview with the Bauhaus scholar Magdalena Droste, which quotes the manifesto and describes it [9]. Treat details as outline level.

## What they believed
Bauhaus:
1. Unite art, craft and industry. Gropius founded the school in 1919 to create a "new guild of craftsmen" without class barriers between artist and craftsman. [2]
2. The 1919 manifesto opens with the line "The ultimate goal of all art is the building" and says architects, sculptors and painters must all turn to the crafts; the artist is an exalted artisan. Its cover showed Feininger's cathedral with three stars for painting, sculpture and architecture, meant as one joint work. Droste notes that in 1919 only handicraft was possible, because German industry was destroyed. [9]
3. By 1923, make goods for machine production: functional, high quality, geometric, without elaborate decoration. [2]
4. Teach from basics. The Vorkurs covered the elements and principles of design, colour theory and material experiments; Moholy-Nagy rewrote it after 1923. Droste adds that Itten drew basic forms from Kandinsky and Hölzel, and that Albers added an "economy": no waste, and a pragmatic task (for example, make a flat sheet of paper stand) instead of self-discovery. [2][3][9]
5. See anew. Moholy-Nagy's "new vision": the camera, photograms and photomontage as ways to see what the eye misses. He taught through making and cross-discipline work. [3]
6. Reduce the alphabet. Bayer used all-lowercase sans-serif for most Bauhaus print, and proposed a universal geometric typeface that dropped capitals for efficiency. [4]
7. Form follows function: coined by Louis Sullivan (1896), taken up by modernists with Loos's attack on ornament (1910). The Bauhaus pages do not define it; Wright argued that "form and function are one", and critics say pure function can give thin, cold results. [5]

Swiss style:
8. Clarity, readability, objectivity. The designer conveys information; the solution comes from the content. [1]
9. A mathematical grid underlies every design, as the most legible and harmonious frame. Text is flush left, ragged right. [1][6]
10. Asymmetric layouts, sans-serif type (Akzidenz-Grotesk, Univers, Helvetica), photography over illustration. [1]
11. White space and size contrast make hierarchy; the content is the interface. Remove, do not add. [7]

## How they worked
- Teach basic exercises before client work (Vorkurs; Basel, Zurich and Ulm courses). [1][2][8]
- Publish the method: Neue Grafik magazine (1958), grid books, manuals. [1][6]
- Cross disciplines: Bauhaus and Ulm moved between product, print and architecture. [2][8]
- Work with industry: Braun and Ulm; IBM and Müller-Brockmann; Swiss firms and the postwar American corporate market. [1][8]
- Emigrate and spread: Moholy-Nagy's New Bauhaus in Chicago (1937, later the Institute of Design); Bayer in Aspen; Swiss style into US companies and MIT. [1][2][3][4]

## What they refused
- Ornament and historic styles. [2][5]
- Class division between artist and craftsman. [2]
- Illustration, decoration and emotion in information design. [1]
- Centred, symmetric layout as default (Swiss; see the Tschichold file for the dispute). [1]
- Capitals as hierarchy (Bayer). [4]

## Decisions to study
1. **Vorkurs.** A shared basic course of elements and principles. [2] Teaches: learn contrast, proportion and material before style.
2. **Bayer's universal typeface and lowercase print.** Never cast in metal; later released digitally. [4] Teaches: a radical reduction needs a legibility test; capitals carry real reading cues.
3. **Neue Haas Grotesk to Helvetica; Univers.** Univers distilled the style and Helvetica was built to be pure and readable. [1] Teaches: the neutral face is a product, and is a choice.
4. **Grids at Basel and Zurich.** Grid teaching dates from 1908 (Basel); Keller taught at Zurich from 1918. [1] Teaches: a method is a craft handed down.
5. **Ulm.** Method-led teaching, systems thinking, Braun link; closed in 1968 after funding fights. [8] Teaches: even sound methods depend on institutions.
6. **Corporate adoption.** Swiss style spread to American corporations, which suited its neutrality. [1] Teaches: a neutral style scales, and it also becomes bland when everyone uses it.

## Rules for screen UI (Loupe's reading)
1. Reduce first. For each element ask what function it serves; delete those with none. Check: remove each decorative element in a review; keep only those where a task fails without it.
2. Align to a grid, flush left, ragged right. Check: left edges of text and controls share a small set of x positions.
3. Use asymmetry for dense, changing content (dashboards, lists, feeds). Keep symmetry for single-focus pages. Check: page type is stated and its layout follows it.
4. Use a neutral grotesque for interface text and let size, weight and space set rank. Check: one family; hierarchy survives greyscale.
5. Prefer photography or real data over illustration. Check: each image is a real subject or a chart with data; no stock decoration.
6. Make white space do the grouping. Check: group boundaries are visible with no borders.
7. Teach and test the basics: contrast, proportion, alignment, spacing. Check: each new screen passes a basics checklist: alignment, spacing scale, size scale, contrast ratio.
8. Do not drop capitals or punctuation for style in running text. Check: sentences in body copy use normal case. (Bayer's lowercase is a display choice.)
9. Treat "form follows function" as a test of purpose, not a ban on warmth. Check: a feature of the form that has no function must have a stated reason (brand, delight, orientation).
10. Make the system public: a documented grid, type and colour spec, reachable by all makers. Check: a docs page with tokens exists and is current.

## Tensions
- Function vs feeling: Wright said form and function are one, and critics say strict functionalism gives cold work. Loewy's MAYA idea (most advanced yet acceptable) adds social acceptance. [5]
- Neutrality is a style. The Swiss look became the corporate default; a neutral grid can also read as bland or impersonal. [1]
- Bayer is a hard case: his Bauhaus design work was also used for a 1936 Nazi-era exhibition brochure, so "objective design" does not guarantee ethics. [4]
- The Bauhaus and Ulm shared a faith in method but split on how scientific design should be. [3][8]
- Grids and sans-serif rules came from print and metal type. Screens need fluid grids, user text size and many scripts (Latin-only reading of "neutral" type is narrow).
- Dates and boundaries are disputed: sources differ on when Swiss style peaked and on how it relates to the International Style in architecture. [1]

## Sources
1. https://en.wikipedia.org/wiki/International_Typographic_Style Secondary.
2. https://en.wikipedia.org/wiki/Bauhaus (first half of the page read) Secondary.
3. https://en.wikipedia.org/wiki/L%C3%A1szl%C3%B3_Moholy-Nagy Secondary.
4. https://en.wikipedia.org/wiki/Herbert_Bayer Secondary.
5. https://en.wikipedia.org/wiki/Form_follows_function Secondary.
6. https://en.wikipedia.org/wiki/Grid_(graphic_design) Secondary.
7. https://www.smashingmagazine.com/2009/07/lessons-from-swiss-style-graphic-design/ Secondary.
8. https://en.wikipedia.org/wiki/Ulm_School_of_Design Secondary.
9. https://www.bauhaus-imaginista.org/articles/1771/the-bauhaus-manifesto Secondary (interview with Magdalena Droste, 2018; quotes the manifesto in translation).
Not found: full text of the 1919 manifesto; Moholy-Nagy on typography; Bayer on typography.
