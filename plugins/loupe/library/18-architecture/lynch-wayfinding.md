# Kevin Lynch, wayfinding and the British road signs
Contents: Who, Life and influences, What they believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.

Who: Kevin Lynch (1918 to 1984), US urban planner at MIT. Romedi Passini and Paul Arthur, wayfinding researchers. Jock Kinneir and Margaret Calvert, British graphic designers of the road signs. Where: Boston, London. Why they matter for screen UI: this is the best-tested body of work on how people find their way and read a sign at speed. It maps straight to navigation, maps and glanceable displays. Coverage note: Lynch's book, and the books of Passini and Arthur, were not read (publishers blocked). Their ideas come through Wikipedia. The road-sign material is strong: the Worboys report points via Wikipedia and the GOV.UK sign guide (official) were read.

## Life and influences
- Lynch: born in Chicago. He left Yale, studied under Frank Lloyd Wright at Taliesin, then moved to MIT. He taught there from 1948 to 1978 [1].
- With a Rockefeller grant (and Gyorgy Kepes) he spent five years on how people see Boston, Jersey City and Los Angeles. "The Image of the City" appeared in 1960 [1][2].
- He coined "imageability" and "wayfinding". Later books: "What Time Is This Place?" (1972), "Growing Up in Cities" (1977), "A Theory of Good City Form" (1981) [1].
- Passini's "Wayfinding in Architecture" appeared in 1984. Passini and Arthur wrote "Wayfinding: People, Signs, and Architecture" (1992). Per Mollerup wrote about "wayshowing". Siegel and White (1975) described landmark, route and survey knowledge [3].
- Kinneir and Calvert: the Anderson Committee (1957) wanted motorway signs. Kinneir had just done Gatwick airport signs with the student Calvert [4][5][6].
- The Worboys Committee (1963) set the national rules; the Traffic Signs Regulations took effect on 1 January 1965 [7].

## What they believed
- Lynch: people build a mental image of a city, and a city that is easy to image is "legible" [1][2].
- Lynch's five elements: paths (routes people move along), edges (boundaries), districts (areas with a character), nodes (junctions, meeting points) and landmarks (points to see from afar) [2].
- Lynch on nodes: "the most successful node seemed both to be unique in some way and at the same time to intensify some surrounding characteristic" (p.77, as quoted at [2]).
- Lynch's definition of wayfinding: "a consistent use and organization of definite sensory cues from the external environment" [3].
- Wayfinding has four stages: orientation, route decision, route monitoring, destination recognition [3].
- Passini and Arthur: the plan of the place does most of the work; signs repair what the plan fails to do (this is also the view of the airport designer in [8]) [3][8].
- Kinneir and Calvert: a sign is a tool for a driver at speed. It must be read at a glance, far off [6][7][9].
- Worboys: only essential information, readable at a glance, readable from far away, placed so it is hidden as little as possible, with time to act [7].

## How they worked
- Lynch: interviews and sketch maps by residents, plus walks with a trained observer (method general knowledge; the book was not read, unverified).
- Kinneir and Calvert: they tested layouts and typeface in the real place. The Preston bypass (1958) was an early trial and the M1 (1959) followed [5][6].
- They chose black on yellow for the first airport signs after research (Gatwick) [5].
- Calvert drew pictograms, a cow ("Patience") and schoolchildren modelled on herself [5].
- Legible London (2007 onward): 32 different sign systems found in central London were replaced by one; maps put the user at the centre and turned to face the way they look [10].

## What they refused
- Capital-only lettering. The old Llewellyn-Smith alphabet used capitals. Kinneir and Calvert used sentence case with lower-case, since word shapes are read faster (general knowledge, unverified in text; the Worboys report did prefer sentence case [7]).
- Signs that are too small, too high, badly sited and unfit for night, which were flaws the 1963 report listed [7].
- Signs added to repair bad architecture (airport designer Harding: signage is the least effective wayfinding tool; make the plan clear first) [8].
- Clutter of many different systems [10].

## Decisions to study
1. Transport typeface: a rounded grotesque in the style of Akzidenz Grotesk with tails on a, t and l and bar-less fractions [5]. Medium weight for white on dark, Heavy for black on white [5].
2. Shape and colour code: "circles give orders, triangles warn, rectangles inform" [9]. Blue circle: must do. Red ring: must not. Blue rectangle: information. Green rectangle: primary route. White rectangle: non-primary [9].
3. Exceptions made on purpose: STOP and GIVE WAY break the shape code so that they stand out [9].
4. Direction signs in three types: map type, stack type, flag type. Route width symbols show wide, medium or narrow road [9].
5. Motorway countdown markers: each bar about 100 yards; the first advance sign about half a mile before the junction [9].
6. Gatwick, Heathrow and Rail Alphabet systems, and the modern GDS Transport used on GOV.UK (2012, with Henrik Kubel) [5][6].
7. Atlanta airport: use sight lines, angled counters and floor patterns to steer people [8].

## Techniques and numbers
- Worboys flaws found in old signs: 8. Design principles: 7 [7].
- Letter sizes up to 10 in on high-speed roads; warning signs at least 24 in tall, with larger sizes of 30, 48 and 72 in [7].
- About 136 sign types in the first set [7].
- Legible London: 5-minute map (375 m) for finding the next place; 15-minute map (1.125 km) for planning; walking speed 4.5 km/h [10].
- Wayfinding stage model: four stages [3].
- A calm traveller spends more (airport claim in [8]; the 99% Invisible page says wayfinding is there to give calm, with a hope of more spending).
- Siegel and White: people learn landmarks first, then routes, then a survey map [3].

## Rules for screen UI (Loupe's reading)
1. Make the place legible before you add signs. Layout and hierarchy do the guiding; labels support them. Check: hide all labels; users can still guess where the main areas are.
2. Use the five elements. Give each product paths (flows), edges (clear section limits), districts (zones with own look), nodes (home, hub) and landmarks (fixed anchors). Check: name one anchor per section that is always in the same place.
3. Make nodes both unique and in harmony with their district. Check: the home screen looks like the product but is plainly the hub.
4. Walk the four stages. Orientation (where am I), route decision (where next), monitoring (am I on track), arrival (I am here). Check: each flow shows all four states, with a clear "done" state.
5. Show scale in time. Maps and steps use "5 minutes" not only metres, as Legible London does. Check: a route shows the time, not only the distance.
6. Orient to the user's heading. Turn the map to face their direction, show landmarks. Check: on the glanceable display the next turn is in the direction the rider faces.
7. Use a code of shape and colour, and break it once on purpose. Check: a three-part code (one for orders, one for warnings, one for information) is used in all screens; only danger breaks it.
8. Say only what is needed, and say it first. At speed there is room for a few words. Check: a glance of 1 to 2 seconds gets the next action.
9. Write sign text in sentence case, legible type with open shapes. Check: confusable letters (I, l, 1, 0, O) are distinct in the font.
10. Test in the real place, at speed, at night. Check: test the display outdoors in sun and in darkness at the true speed of use.

## Tensions
- Image in the head versus signs on the wall. Lynch trusts the form of the place; Calvert's work shows that clear signs save poor places. Harding says: fix the place first [8].
- One code for all or local choice. Legible London replaced 32 systems with one; local identity lost something (inference).
- The Transport design was made for cars and drivers at speed, not for pedestrians or screens; GOV.UK uses it at reading distance with changes [5].
- Lynch's own 1984 paper, "Reconsidering the Image of the City", questioned parts of his early claims (title in [1]; content not read).

## Go deeper
- GOV.UK, "Know your traffic signs": https://www.gov.uk/government/publications/know-your-traffic-signs
- Royal College of Art, Margaret Calvert page; Design Museum, "Margaret Calvert: Woman at Work" (2020 to 2021).
- 99% Invisible, "Walk This Way" (Atlanta airport wayfinding).
- Wikipedia, "Worboys Committee", "Transport (typeface)", "Legible London", "Wayfinding".
- Lynch, "The Image of the City" (MIT Press, 1960) and Passini and Arthur (1992): not read.

## Sources
1. Wikipedia, "Kevin A. Lynch", https://en.wikipedia.org/wiki/Kevin_A._Lynch (secondary).
2. Wikipedia, "The Image of the City", https://en.wikipedia.org/wiki/The_Image_of_the_City (secondary; five elements, node quote).
3. Wikipedia, "Wayfinding", https://en.wikipedia.org/wiki/Wayfinding (secondary; Lynch definition, Passini, Arthur, Mollerup, Siegel and White, four stages).
4. Wikipedia, "Jock Kinneir", https://en.wikipedia.org/wiki/Jock_Kinneir (secondary); the Anderson Committee is covered on the Worboys page [7].
5. Wikipedia, "Transport (typeface)", https://en.wikipedia.org/wiki/Transport_%28typeface%29 and "Margaret Calvert", https://en.wikipedia.org/wiki/Margaret_Calvert (secondary).
6. (URL not recorded; the RCA and Design Museum pages were not re-read; claims also rest on [4][5]).
7. Wikipedia, "Worboys Committee", https://en.wikipedia.org/wiki/Worboys_Committee (secondary; quotes the 1963 report).
8. 99% Invisible, "Walk This Way", https://99percentinvisible.org/episode/walk-this-way/ (Jim Harding, Gresham Smith) (secondary, interview).
9. GOV.UK, "Know your traffic signs", https://www.gov.uk/government/publications/know-your-traffic-signs/the-signing-system (official, Crown copyright, OGL).
10. Wikipedia, "Legible London", https://en.wikipedia.org/wiki/Legible_London (secondary).
