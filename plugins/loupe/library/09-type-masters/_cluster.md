# Typography masters
Covers: eight files, written from fetched pages only (about 70 pages and one 127-page book PDF read).
- adrian-frutiger.md: strong on Univers and the numbering system (a long first-hand interview), medium on Roissy and Frutiger the typeface (encyclopedia level on the legibility research).
- matthew-carter.md: strong. His own TED talk, two long interviews, a New Yorker profile and a Bell Centennial study.
- erik-spiekermann.md: strong. I read large parts of the 4th edition of Stop Stealing Sheep (free PDF) and two long interviews.
- beatrice-warde.md: medium. A 1959 interview in her own voice, a scholarly paper on the Monotype years and a critique. I could not reach the full text of "The Crystal Goblet".
- wim-crouwel.md: medium. Two long interviews and a museum profile.
- hoefler-frere-jones.md: medium to strong. A long Eye feature with both, a long magazine history, a Frere-Jones Q&A and notes. Their own sites were not reachable.
- ruder-gerstner.md: thin. No book text, only encyclopedia entries, an obituary and a publisher page.
- ellen-lupton.md: thin. Her book site and the publisher were not reachable. Biography and stance only.

## Ideas the field shares
1. Legibility is the first duty of type; everything else comes after. (Ruder, Warde, Frutiger, Carter, Spiekermann, Frere-Jones.)
2. Design for the real use conditions: a sign seen from a bus, newsprint ink, a 1990s pixel grid, a 5.5 pt stock table. (Frutiger, Carter, H&FJ, Spiekermann.)
3. A constraint is a brief, not a compromise. "Constraints, not compromises." (Carter after Charles Eames; Crouwel on limited tools.)
4. A typeface is a system. Plan the whole family, give it a code, and draw all variants before use. (Frutiger's Univers numbering, Gerstner's programmes, H&FJ's large families, Spiekermann's corporate systems.)
5. Optical truth beats mathematical purity. Round letters overshoot, geometric forms are softened, bitmaps are judged by eye. (Frere-Jones, Frutiger, Carter.)
6. Small size needs its own design: heavier strokes, wider letters, larger x-height, open apertures. (Spiekermann on optical sizes, Carter's Verdana and Yale Street, Retina.)
7. Make confusable shapes distinct (I, l, 1; 0, O; 5, 6; 3, 8). (Frutiger's OCR-B and signage cut, Carter, Spiekermann on DIN 1450, Frere-Jones's Retina.)
8. Test by degrading: blur, back away, print 40 pages, run the worst-case strings. (Carter, H&FJ, Frutiger's distance and angle brief.)
9. We read best what we read most. Familiar forms win in long text, and new faces take years to be accepted. (Spiekermann, Frere-Jones's Poynter, Warde's push for a print-conscious public.)
10. A grid or a baseline unit gives order and still allows variation. (Crouwel at the Stedelijk, Spiekermann's 1.5 mm baseline, Ruder's nine squares, Gerstner.)
11. Build your own tools. (H&FJ's Python proofing scripts, Frutiger's scissors and photocopies, Carter's quadrille paper, Spiekermann's hacked printer.)
12. Typography serves content and the reader, and the designer stays behind the message. (Warde, Crouwel, Ruder, Spiekermann.)

## Main disagreements
- Invisible or not. Warde and Spiekermann (for text faces) want type unnoticed; Butterick says type is never invisible; Lupton is reported to say type is never neutral (not confirmed in her own words here). Best reconciliation: invisible for long reading, visible for controls and brand.
- Does the constraint draw the letter? Crouwel's New Alphabet (1967) let the CRT draw the letters and he later called it "unreadable". Carter says technology suggests but does not force, and the Charter story proves it.
- Humanist versus neutral or geometric. Frutiger, Carter and Spiekermann favour open humanist forms for small sizes. Helvetica-like or geometric faces (and Gotham) are neater but weaker at small sizes, which Carter and Spiekermann say outright.
- Absolute legibility versus "seen, then read". Ruder made legibility absolute. His students Weingart and Lutz said type is seen first.
- Recipe or programme. Ruder says rethink every task and avoid recipes. Gerstner says design programmes that generate solutions.
- Face for one technology or for all time. Carter calls a screen-only face "self-obsoleting". Frutiger's signage face outlived its airport brief. Variable fonts (Spiekermann) try to give one file that adapts.
- Research by data or by eye. H&FJ analysed 129 newspapers and 3,800 examples. Carter judged bitmaps by standing back.
- Brand voice versus workhorse. Spiekermann and H&FJ say brands need a distinct voice, yet most UI text needs a face nobody notices.

## The 10 strongest rules for screen UI
1. Judge type at the real device pixels, at every size on the scale, not only in a zoomed design file. (Carter.) Check: screenshots at 1x and at the device scale for each type size exist in the review.
2. Make confusable characters distinct. (Frutiger, Carter, Spiekermann.) Check: render "Il1 O0 5S 6G 3 8 B" at body size; each pair can be told apart without context.
3. Give small text its own cut or optical size: heavier strokes, wider letters, larger x-height, looser spacing. (Spiekermann, Carter, Retina.) Check: text at 14 px or below uses a text or small optical size setting, and differs from display text.
4. Test under bad conditions: distance, angle, glare, vibration, blur. (Frutiger, Carter's Yale Street, Spiekermann on signs.) Check: a test log shows the smallest passing size at arm's length, at 30 degrees, in dim and in bright light, plus a 1 to 2 px blur pass.
5. Keep widths stable when weight or state changes. (Retina's duplexing.) Check: hover, selected and bold states cause zero layout shift in a label or number.
6. Tune reversed (light on dark) text separately. (Spiekermann on signs, Retina on screen.) Check: dark mode uses a lighter weight or more spacing than light mode, and was tested on the real display.
7. Research the content before the look: collect worst-case real strings. (H&FJ.) Check: a test sheet of 20 or more real edge cases (longest name, units, fractions, currency, empty value) is rendered in every type review.
8. Define the system as a matrix before any screen: parameters, allowed values, named weights, all states. (Frutiger's Univers, Gerstner.) Check: a token table lists every size, weight, colour role and state, and screens use only listed values.
9. Rank in dense lists by weight and width, with at most two sizes. (Carter's Bell Centennial.) Check: a 20-row list uses 2 sizes at most, and the key field differs by weight.
10. Write constraints first and treat them as the brief. (Carter after Eames.) Check: the design note lists size, resolution, glare, distance and speed constraints, and the choice that each one drove.

Also strong but not in the ten: keep text lines near 50 to 60 characters (Spiekermann); avoid pure black on pure white for long reading (Spiekermann); group with space and not boxes (Spiekermann); never ship an experimental alphabet for reading (Crouwel); make the primary action findable in a greyscale blur (Warde, as a counter to invisible type).

## Techniques and numbers worth adopting
- Test strings: "Il1 O0 5S 6G 3 8 B", "rn m", "cl d", "vv w" at the smallest size [Carter, Frutiger].
- Degrade test: put the new face next to the old one, move back or blur until each is unreadable, and compare [Carter].
- Bold at the grid: a bold stem needs at least 2 device pixels at the smallest size and must differ from regular [Carter on Georgia and Verdana].
- Spiekermann's numbers: lines of 50 to 60 characters; print reading text 9 to 14 pt; tiny serifs add noise at about 10 px or less; a 1.5 mm baseline unit inside a 12 by 18 mm cell grid. A variable font can be condensed to about 97 percent unnoticed, to save a line break.
- Retina: 5.5 pt target, best at 7 pt and below, notched ink traps, duplexed widths. It saved a newspaper eight pages per issue [Frere-Jones, Wikipedia on Retina].
- Overshoot: round forms slightly larger than flat ones so they look equal [Frere-Jones].
- Kerning proof: look at pairs by shape closeness, and set each inside a real word [H&FJ].
- Frutiger family code: 55 is the regular text weight; first digit weight, second digit width; Univers had 21 variants in 1957 and 63 in 1999 [Frutiger].
- Bell Centennial: Name and Number heavier and wider, Address narrower; minimum stem 0.008 inch; 6 pt [Carter].
- Eye test for signage: dark on light needs some weight but not too much; light on dark needs a thinner cut; backlit looks bolder [Spiekermann].
- Roll-out order (Warde's LNER): small trials first, then handbills, then all timetables, then menus, then signs. LNER had 90 printers and 40 million items.
- Time budget (Spiekermann): about 120 hours for one weight of a new face; eight weeks per style for H&FJ.
- Crouwel's grid lasted 22 years at the Stedelijk (1963 to 1985), a model for long-lived systems.

## What is new compared with the canon
The canon (Vignelli, Bringhurst, Tschichold, Rand, Muller-Brockmann) gives page-level rules: grid, scale, measure, few families. This field adds:
- Pixel-level and device-level rules. Glyph shape, hinting, stem width at 1 or 2 pixels, open apertures, wider spacing. The canon says little about this.
- Disambiguation of shapes (I, l, 1; 0, O), which comes from signage, OCR and phone-book work.
- Size-specific design and optical size. The canon treats a face as one thing. These masters say one drawing cannot serve all sizes, and that variable fonts now fix this.
- Test methods for hostile conditions: distance, angle, blur, bad ink.
- The idea that a family is a programme with a code (Univers numbers, Gerstner), the ancestor of design tokens.
- Stable-width weights (duplexing), reversed-type tuning and shape optical compensation.
- A serious case against "invisible" type (Butterick; Lupton, unverified), and the defence of it.
Where it disagrees with the canon:
- Neutral sans. The canon likes Helvetica and Univers; Carter and Spiekermann show Helvetica's forms close up at small sizes, and prefer humanist faces.
- Few sizes. The canon says one or two sizes. Carter's phone book uses many cuts and sizes by role; real UIs need states.
- Measure. Bringhurst's 66 characters, against Spiekermann's 50 to 60.
- Objectivity. Lupton is reported to say typography is never neutral (unverified); Crouwel and Ruder treat it as order.

## Best sources to go deeper
- Matthew Carter, TED2014, "My life in typefaces". https://www.ted.com/talks/matthew_carter_my_life_in_typefaces/transcript
- Erik Spiekermann, Stop Stealing Sheep, 4th edition (free PDF, CC). https://storage.googleapis.com/gd-prod/documents/stop_stealing_sheep.pdf
- Eye, "Reputations: Adrian Frutiger" (1999). http://www.eyemagazine.com/feature/article/reputations-adrian-frutiger
- Eye, "Forensic types" (2004), on H&FJ. http://www.eyemagazine.com/feature/article/forensic-types
- Typekit, Retina Q&A with Frere-Jones. https://blog.typekit.com/2016/10/05/retina-from-frere-jones-type-available-to-host-on-typekit/
- Eye, "Beatrice Warde: Manners and type" and Butterick's "Drowning the Crystal Goblet", read together. http://www.eyemagazine.com/feature/article/beatrice-warde-manners-and-type and https://practicaltypography.com/drowning-the-crystal-goblet.html
- Eye, "Modern method" (Crouwel). http://www.eyemagazine.com/feature/article/modern-method
- Not reachable here but worth finding: thinkingwithtype.com (Lupton); Gerstner's Designing Programmes (Lars Mueller); Ruder's Typographie (Niggli); frerejones.com essays.
