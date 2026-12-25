# Harry Beck and the London Tube diagram
Who: Harry Beck (1902 to 1974), an engineering draughtsman at the London Underground. Where: London, 1931 to 1960. Why he matters for screen UI: he showed that a good navigation map drops geography and keeps only what the traveller needs: order, connections and changes. That is the model for every transit app, flow diagram and route display.

Contents: Life and influences, What he believed, How he worked, What he refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.

## Life and influences
- Henry Charles Beck was born on 4 June 1902 in Leyton, and grew up in Highgate. He started as an engineering draughtsman in the Underground's signals office in the 1920s (BBC says 1925), drawing electrical schematics [1][3].
- In 1931 he was out of work (laid off from the signals office). In spare time he drew a new map of the Underground [1][2].
- He sent it to Frank Pick, the Underground's publicity chief. It was rejected as too radical, because it did not show distances. He resubmitted a revised version [1][5].
- A trial of 500 copies went out at a few stations in 1932. The pocket map came out in January 1933. About 700,000 copies were printed (the Design Museum says 750,000), and a reprint was needed within a month [1][3][4].
- He was paid ten guineas for the card artwork and five for the poster [2].
- From 1947 he taught typography and colour design at the London School of Printing. He drew the map until 1960 (one 1939 edition by Hans Schleger was the exception, and it was unpopular) [1][2].
- In 1960 the publicity officer Harold Hutchison took over. Beck fought for control, gave up in 1965, and worked on the map in private until he died in 1974 [2][3].
- Before Beck: the Evening News map (1907) was the first to use one colour per line. MacDonald Gill dropped the geographic background in 1920. F. H. Stingemore enlarged the centre in 1932. George Dow drew straight-line diagrams for inside the train cars from about 1909 [1][2].

## What he believed
- The traveller on an underground train does not need to know where the train is on the surface. They need the order of stations and where to change [2][6].
- A public transport system is "of little benefit to its customers" if they cannot find their way around it. This text is on an information board at Finchley Central [5].
- Geographic truth is a cost. A true-scale map of the whole network was too big for a station wall. Earlier maps kept the centre and let outer lines "drop off the edge of the city" [3].
- Regular geometry helps the eye: straight lines at 0, 90 or 45 degrees [2][4].
- Show interchange clearly. Station ticks and interchange marks differ in shape [2][4].

## How he worked
- He worked alone, on his own time, and changed the map for 30 years. He kept refining: the interchange mark from diamond to circle, the Central line from orange to red, the Bakerloo from red to brown, smoother corners [2].
- He started from a grid. Degani calls it a "relaxed grid" with a rhythm like Mondrian [1].
- He enlarged the dense centre and shrank the suburbs [2][3].
- Each new line or extension forced new compromises, which he solved one by one. The west of the District line and the Metropolitan line beyond Rickmansworth were not on the first map; they came in 1938 and later [2][3].
- Test by use: 500 copies in 1932 before 700,000 in 1933 [3].

## What he refused
- Scale. No distances, no real angles [3].
- Street background and clutter [2].
- Curves where a straight line and one 45 degree bend would do [2].
- Being sidelined. After 1960 he fought the new version in court threats until 1965. Wikipedia says Hutchison's map cramped the centre and removed the smooth corners [2][3].

## Decisions to study
- Topology over geography. It cut the problem from "draw the city" to "draw the graph" [2][6].
- Colour per line plus a different mark for interchanges. Two cues for two ideas [2][4].
- Enlarging the centre. Space is given to where the decisions are [2][3].
- The limit: the map hides real distance. Walking from one station to another that looks close can be long (my reading; unverified from these pages). The 2009 removal of the Thames caused a public outcry. It was back within months [3].
- Later growth: by 2015 about 22 routes, six of them in one orange, plus zone shading. CityMetric says the principles are fine, but the network has outgrown the colours and space [6].

## Techniques and numbers
- Three angles only: horizontal, vertical, 45 degrees [2][4].
- Stations: short ticks. Interchanges: a diamond in the first version, later a circle [2][4].
- One colour per line. In 1908, eight lines had eight colours (brown, indigo, yellow, green, blue, black, orange, red) [2].
- The pocket map folds to a coat pocket. Size and fold were design inputs [3].
- Johnston typeface is part of the map's identity [3].
- Release in steps: 500 copies, then 700,000 [3].
- Since 1997, each map carries the text "This diagram is an evolution of the original design conceived in 1931 by Harry Beck" [2].

## Rules for screen UI (Loupe's reading)
1. Show what the user needs for the decision, not the world. Check: write the user's question (for example "which line, where to change") and list what the screen shows. Remove anything that does not answer it.
2. Use few angles. Check: all route lines in a diagram use 0, 90 or 45 degree segments, with the same corner radius.
3. Space follows decisions, not distance. Check: dense decision areas get more room, and long calm stretches get less.
4. One colour per line, and a different shape for a change point. Check: with colour removed, the interchange marks still stand out by shape.
5. Keep colours distinct for people with colour weakness, and for the number of lines. Check: at most about 8 to 10 colours on one diagram (my guideline, not from the sources). After that, use labels or patterns.
6. Be honest about what is lost. Check: a schematic map that hides distance says so, or links to a true map.
7. Label inside the diagram. Check: station names sit next to the mark, horizontal where possible, and do not cross lines.
8. Give credit and keep a version history. The map has a living owner. Check: there is a written rule for how new lines get added, and who decides.
9. Ship small first. Check: a trial group sees it before all users do.
10. Redesign when the network doubles. Check: if the count of routes passes the colour budget, change the scheme instead of adding a ninth shade of orange.

## Tensions
- Beck's map is the classic case for "omit the geography". Wurman insists maps at the same scale are the best way to compare cities (see richard-saul-wurman). Both are right in different tasks: route choice versus place understanding.
- Tufte-style purists like the removal of data-less ink. But Beck also removed true data (distance). The cost is real.
- Ownership. A design icon was changed by the organisation against its maker. The same happens with design systems.
- The "sources" here are weak: all secondary. I found no text by Beck himself.

## Go deeper
- Ken Garland, Mr Beck's Underground Map (1994): the standard book. Not free. Known from Wikipedia only; I did not read it.
- BBC Culture, "How six colours update the iconic London Tube map" (2024): a short, clear history. https://www.bbc.com/culture/story/20150720-the-london-underground-map-the-design-that-shaped-a-city (the URL has a 2015 date, but the page shows the 2024 text).
- Design Museum page on London Transport: dates and the original description. http://www.designmuseum.org/design/london-transport
- Wikipedia, "Tube map": a full history with sources. https://en.wikipedia.org/wiki/Tube_map
- Transport for London map downloads: see how the real thing has grown. https://tfl.gov.uk/maps/track/tube

## Sources
1. https://en.wikipedia.org/wiki/Harry_Beck (secondary).
2. https://en.wikipedia.org/wiki/Tube_map (secondary, long, with many references).
3. https://www.bbc.com/culture/story/20150720-the-london-underground-map-the-design-that-shaped-a-city (BBC Culture, Jonathan Glancey, 2024 text; secondary).
4. http://www.designmuseum.org/design/london-transport (museum page; secondary).
5. https://stmaryatfinchley.org.uk/finchleys-blue-plaque-man-who-mapped-london/ (church newsletter, 2024; secondary and light).
6. http://www.citymetric.com/transport/london-s-iconic-tube-map-84-years-old-it-s-time-scrap-it-1085 (CityMetric, 2015; opinion).
7. https://www.londonremembers.com/subjects/harry-beck (memorial site; only checked for trivia).

Limits: thin. No primary text by Beck and no access to the London Transport Museum pages (blocked) or Garland's book. The design-principle claims are the writers' summaries. The circuit-diagram story is told two ways: Wikipedia's Beck page says he drew on circuit diagrams, the Tube map page says it was not the inspiration but colleagues pointed out the likeness.
