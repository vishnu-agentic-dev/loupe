# Jacques Bertin
Who: a French cartographer and theorist of graphics (1918 to 2010). Where: Paris, 1950s to 1990s. Why he matters for screen UI: he gave designers the first full list of "visual variables" (position, size, value, hue, orientation, texture, shape) and rules for which one fits which kind of data. Every modern chart library, and Munzner's "marks and channels", builds on this.

Contents: Life and influences, What he believed, How he worked, What he refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.

## Life and influences
- Born in 1918 at Maisons-Laffitte. He won a primary-school prize for cartography at age 10. He studied geography and cartography at the Sorbonne [1].
- In 1954 he founded the Cartographic Laboratory at the École pratique des hautes études (EPHE) in Paris. He became director of studies in 1957. In 1974 he directed the geographic laboratory at EHESS [1].
- In the lab he made maps and charts for scholars from many fields. He saw the same problems return, and wrote down a system [4].
- Main books: Sémiologie graphique (1967, English 1983, translated by William Berg) and La graphique et le traitement graphique de l'information (1977, English 1981) [1][5].
- Earlier lists of visual variables came from Arthur Robinson (The Look of Maps, 1952). Bertin published an early list around the same time (shape, value, grain; Wikipedia gives no exact year). Wikipedia says he drew on semiotics, vision research and Gestalt ideas but gave few citations [4].
- Later authors (Morrison, MacEachren) added saturation, arrangement, crispness, resolution and transparency [3][4].
- Awards late in life: Mercator Medal 1993 and the Carl Mannerfelt Gold Medal 1999 [1].

## What he believed
- Graphics is a sign system for the eye. Its special trait is that all marks can be seen at once, unlike speech or music, which come in a line [2].
- A graphic has two jobs: to store information and to be a tool for research [2].
- "Information is the reply to a question." There are as many kinds of question as there are components in the data [2].
- A good graphic is one that answers the question in less observation time. Bertin defines efficiency this way [2].
- A graphic is not drawn once. It is "constructed and reconstructed" until it shows all relations in the data. It is a step in a decision, not an end [2].
- The big change he saw coming was movable graphics. Once you can permute rows and columns by machine, the picture moves from a dead illustration to a living research tool [2].
- Colour is not a cure-all. He opposed it when it hides weak work, when too many characteristics are stacked, and when people think it can show order [2].
- Value (light to dark) dominates hue in perception [2].
- Networks are good for finding groups, but they stop working as discovery tools when the elements are many. They become "complex, illegible and untransformable" [2].

## How he worked
- He sorted every question into three levels, from detail to whole: what are the components of the data table, what are the groups, what are the exceptions [2].
- He permuted rows and columns of a table until groups appeared. This is the "Bertin matrix" or "orderable matrix" [1][2]. How he did it by hand: unverified.
- He started with the table, not the chart. "Every graphic corresponds to a table" [2].
- He tested constructions by how fast a reader got the right answer [2].

## What he refused
- Graphics that only decorate. He called a "dead image" the illustration that cannot be changed or queried [2].
- Using colour to show quantity or order [2].
- Letting computers produce many useless pictures without a purpose [2].
- Treating all variables as equal. Each has limits in what it can carry [3].

## Decisions to study
- The levels of organisation. He gave each variable a capacity: selective (can you pick out one group at once), associative (can you see a group across changes), ordered, quantitative [3].
- Shape is never selective (orientation is not either, when used for area symbols). So do not use shape to make a pattern pop [3].
- Size and value are "dissociative": they change visibility, so they break the feeling of "same group" [3].
- Only position and size are quantitative. You can say "twice as big" [3].
- The three-question test of a graphic (components, groups, exceptions) [2].
- Diagram, network, map: three kinds of correspondence on the plane. Diagram: two components. Network: one component against itself. Map: geography [2].

## Techniques and numbers
- Variables: position (x and y), size, shape, value, hue, orientation, texture [3]. Later authors add saturation, arrangement, crispness, resolution and transparency [3][4].
- Selective: hue, value, size, texture, orientation (not shape) [3]. Ordered: size, value, position. Not ordered: hue, shape [3].
- Use an ordered variable for ordered data and a non-ordered variable for categories. Example: do not use light and dark for ancestry groups [3].
- Bertin: "quantitative perception" is "an accurate approximation but not a precise measurement" [3].
- Cleveland and McGill later ranked position above length, angle and area. Munzner reproduces the ranking [6].
- "Orderable matrix": sort rows and columns so that similar items touch [2].

## Rules for screen UI (Loupe's reading)
1. Choose the visual variable by data type: category, order or quantity. Check: list each field and the variable that shows it. No category uses lightness, no number uses hue.
2. Use position first for the key comparison. Check: the most important comparison sits on a shared axis, not in colour or area.
3. Do not use shape to make a pattern pop. Check: if the user must spot a group, the groups differ by hue or value, not by icon shape.
4. Keep size the same inside one group. Check: all icons for the same type have equal size and equal darkness.
5. Do not stack variables for one meaning without a reason. Check: each variable carries one field. If two carry one field, it is deliberate redundancy.
6. Colour for order must be a light-to-dark ramp of one hue, not a rainbow. Check: print the screen in greyscale, and the order still reads.
7. Let people reorder. Check: tables and matrices can be sorted by any column, and the sort state is shown.
8. Start from the question, not the chart type. Check: the design note states "the user asks X; the view answers it in one look".
9. For big networks, give up on drawing every link. Check: above about 50 nodes, the design offers grouping, search or a matrix, not a hairball.
10. Show the exceptions. Check: outliers are visible, not smoothed away.

## Tensions
- Thin evidence. Wikipedia notes his system is a practical summary of patterns, with few citations. Later vision research (Cleveland, McGill, MacEachren) supports some parts and changes others [4][6].
- "Only size and position are quantitative" is too strong. Axis Maps says people use value for quantity all the time, with a legend [3].
- Bertin is wary of colour. Tufte and Few agree on restraint. Modern UI uses colour for state, brand and focus. Keep Bertin's rule for data and relax it for chrome.
- His "level of organisation" is for static maps. Screens add motion, blink and interaction as variables he did not model (Munzner lists motion as an identity channel) [6].

## Go deeper
- Bertin, Semiology of Graphics (Esri Press reissue, 2010). The primary text. Not free; I read only the publisher page and quoted passages.
- Axis Maps, Cartography Guide, "Visual Variables": a clear plain-language summary with the four levels. https://www.axismaps.com/guide/visual-variables
- Wikipedia, "Visual variable": the history from Robinson to MacEachren. Use the references. https://en.wikipedia.org/wiki/Visual_variable
- Munzner, Visualization Analysis and Design, chapter 5: the modern, tested version (see munzner-nyt-graphics).
- Dürsteler's interview with Bertin on infovis.net (2003). I could not load it here; Wikiquote has extracts.

## Sources
1. https://en.wikipedia.org/wiki/Jacques_Bertin (secondary: dates, career).
2. https://en.wikiquote.org/wiki/Jacques_Bertin (secondary collection of primary quotes with page numbers, and an interview extract).
3. https://www.axismaps.com/guide/visual-variables (secondary, quotes Bertin; Creative Commons guide).
4. https://en.wikipedia.org/wiki/Visual_variable (secondary: history and later additions).
5. https://www.esri.com/en-us/esri-press/browse/semiology-of-graphics-diagrams-networks-maps (publisher page).
6. https://www.cs.ubc.ca/~tmm/talks/vad/VAD-2021.pdf (Munzner 2021, chapter 5; secondary on Bertin).
7. https://openvisualizationacademy.org/courses/introduction-to-information-design-and-data-visualization/visualization-as-a-language/visual-channels/ (Cairo, secondary; used for the channel vocabulary).

Limits: thin. I had no full text of Bertin. The quotes come from a Wikiquote collection that cites page numbers. The "levels of organisation" come from a cartography guide. A reader with the book should check the exact lists.
