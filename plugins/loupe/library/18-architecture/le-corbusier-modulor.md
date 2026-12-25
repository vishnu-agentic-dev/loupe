# Le Corbusier and the Modulor
Contents: Who, Life and influences, What he believed, How he worked, What he refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.

Who: Charles-Edouard Jeanneret, called Le Corbusier (1887 to 1965), Swiss-French architect, painter and writer. Where: La Chaux-de-Fonds, Paris, Marseille, Chandigarh. Why he matters for screen UI: he tried to build a proportion system from the human body (the Modulor), he wrote down the idea of the regulating line (a check on order), and he used colour as a tool of space. Coverage note: the 1927 book was read in full in part (Argument, Engineer's Aesthetic, Three Reminders, Regulating Lines); the Modulor books were not read, so Modulor facts are secondary.

## Life and influences
- Born 6 October 1887 in La Chaux-de-Fonds. His father enamelled watch dials, his mother taught piano. He trained at the local art school under L'Eplattenier. His first house, Villa Fallet, dates from 1905 to 1907 [2].
- He moved to Paris and wrote with the painter Amedee Ozenfant (unverified). The 1920s book "Towards a New Architecture" (English: Etchells, 1927) collected articles from the magazine L'Esprit Nouveau [1].
- The Vichy years (1940 to 1942) are a stain. He sought work from the regime, founded ASCORAL in 1942 and left Vichy in July 1942 [2].
- Marseille's Unite d'habitation started in 1947. Modulor 1 appeared in 1950. He visited Ronchamp in 1950 and was named for Chandigarh in 1950 [2].
- The Foundation counts 79 buildings, of which 65 remain. Seventeen are UNESCO sites since 2016 [2].

## What he believed
- "A house is a machine for living in": a claim about fitness and clear aim, not about coldness [1].
- Construction exists "to make things hold together". Architecture exists "to move us" [1].
- Mass, surface and plan are the three base facts. "The plan is the generator" [1].
- The engineer, who works to law and need, makes beauty by accident. Architects must learn from the engineer's economy [1].
- "Geometry is the language of man" [1]. Humans have learned order from the pace, the foot, the elbow, the finger. Such units are "on the human scale" and "in harmony with him" [1].
- The regulating line is "a guarantee against wilfulness". It is "a means to an end; it is not a recipe". It lets the author check work made "in a fervour" [1].
- Colour is a building tool: "If a wall is blue, it recedes; if it is red, it holds the plane". Polychromy "is as powerful a means of architecture as the plan and the section" [3].
- "Architecture or Revolution": build well, or society breaks [1].

## How he worked
- He painted every morning and drew plans at night (general knowledge, unverified).
- He used the same few measures across a building. The Marseille block uses only 15 different measures [5].
- He tested proportion by drawing a regulating line over the facade, then fixing what did not fit [1].
- He built full-size mock-ups of cells and rooms (general knowledge, unverified; Zumthor says he did too, see zumthor-pallasmaa).
- He named his systems and wrote them down (Five Points, Modulor, colour keyboards).

## What he refused
- Decoration for its own sake, and the "styles" of the 19th century [1].
- The idea that proportion is taste. He wanted a rule that a person could check [1].
- Street and corridor towns. His own cure (towers in a park) drew the main attack from Jacobs (see gehl-jacobs).

## Decisions to study
1. The Modulor (1943 to 1950). The aim was a measure that joins the human body to maths and works in feet and metres [4][5].
2. Unite d'habitation, Marseille (1947 to 1952): ceilings of 2.26 m, apartment width 3.66 m (two times 1.83 m) [4].
3. Salubra colour keyboards. In 1931 the first set had 43 shades and 12 "keyboards" of 31 colours (as the Foundation words it). A second set in 1959 used 20 colours. The idea: a limited set that always goes together [3].
4. Regulating lines in facades (the Garches villa example is from general knowledge, unverified). The facade is checked with diagonals that repeat angles [1].
5. Chandigarh (from 1950) uses the Modulor on a very large site [2][4].

## Techniques and numbers
- Modulor man: first 1.75 m (French height), then 1.83 m (six feet) from 1946. The story is that he saw an English detective novel where policemen were six feet tall [4][5].
- Key heights: raised arm 2.26 m, navel 1.13 m. Red series from 113. 43 + 70 = 113. 113 + 70 = 183. 113 + 70 + 43 = 226. Blue series from 226 (double the red base) [4][5].
- The series follows the golden ratio (1.618) and Fibonacci sums [4][5].
- Einstein is reported to have written that it "makes the bad difficult and the good easy" (French Wikipedia, citing a letter, [5]; not checked against the letter).
- Eye height used in TNA: 5 ft 6 in (1.68 m) from the ground [1].
- Colour: the 1931 Salubra set had 43 shades and 12 keyboards of 31 colours; the 1959 set had 20 colours [3].
- Modulor marks appear on the Swiss 10-franc note [5].
- Honest gap: Robin Evans noted that the female body was considered only late and then dropped [4].

## Rules for screen UI (Loupe's reading)
1. Build a scale from the body, not from the screen. Tap targets and gaps come from finger size and thumb reach. Check: the smallest target is at least about 44 pt (Apple HIG, see canon) and the thumb zone holds the main action.
2. Use a ratio series for type and space. Two or three linked scales beat free numbers. Check: type sizes and spacing steps come from one ratio, for example 1.25 or the golden ratio.
3. Make the system check the designer. A regulating line is a test, not a recipe. Check: draw the alignment lines over the screen; two edges that nearly match (3 px off) get fixed.
4. Keep the measures few. Marseille used 15. Check: count unique spacing values in the CSS; more than about 12 shows drift.
5. The plan generates the surface. Define the information plan (what comes first, what is next) before style. Check: write the screen's order as a list before drawing.
6. Use colour for depth and position, not as paint. Blue recedes, red advances. Check: the main action is the warm or most saturated item; the background colour recedes.
7. Give colour a small set that always works together. Check: any two palette colours in a pair pass contrast and look right together.
8. Separate the fit-to-person rule from the average person. One body height was a bias. Check: test the layout with large text, small hands and left-hand use.
9. Do not call a system complete if the user cannot read it. Hidden grids do nothing. Check: a new designer can state the rule from looking at five screens.

## Tensions
- Order versus life. Jacobs (see gehl-jacobs) judged the towers-in-a-park plan as dead. Alexander (canon) wants order grown, not drawn.
- Body measure versus the average man. The 1.83 m man left out many people [4].
- Machine versus feeling. Zumthor and Pallasmaa answer with atmosphere and touch.
- The great rule-maker was also a poor listener to residents (general knowledge, unverified).

## Go deeper
- Towards a New Architecture, Etchells translation, Wikisource: https://en.wikisource.org/wiki/Towards_a_New_Architecture
- Fondation Le Corbusier, biography and polychromy pages: https://www.fondationlecorbusier.fr
- Modulor, Wikipedia (English and French): https://en.wikipedia.org/wiki/Modulor
- Le Modulor (1950) and Modulor 2 (1955): not read; library copies.

## Sources
1. Le Corbusier, "Towards a New Architecture" (1927, Etchells), Wikisource page scans, https://en.wikisource.org/wiki/Towards_a_New_Architecture (primary, public domain; read Argument, Engineer's Aesthetic, Three Reminders, Regulating Lines).
2. Fondation Le Corbusier biography pages, https://www.fondationlecorbusier.fr/en/le-corbusier/biography/ (institutional, secondary; the dates and counts were not all re-checked).
3. Fondation Le Corbusier, polychromy page, https://www.fondationlecorbusier.fr/en/le-corbusier/works/architecture/polychromie-architecturale/ (institutional).
4. Wikipedia (English), "Modulor", https://en.wikipedia.org/wiki/Modulor (secondary).
5. Wikipedia (French), "Modulor", https://fr.wikipedia.org/wiki/Modulor (secondary; 15 measures, Einstein). The Unite d'habitation page was not re-read.
