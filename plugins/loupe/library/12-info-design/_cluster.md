# Information design and data visualisation
Covers: eight files.
- otto-neurath-isotype: strong. Rich primary and near-primary texts (Twyman, Marie Neurath's 1955 memorandum and 1946 article). The 1936 book itself was not readable.
- jacques-bertin: thin. Only quoted passages, a cartography guide and Wikipedia. No full text of Sémiologie graphique. Still essential, because the variables are the base of the field.
- harry-beck: thin to medium. All secondary: Wikipedia, BBC, Design Museum, a church newsletter. No words by Beck himself.
- richard-saul-wurman: medium. Three late primary interviews and a talk. His books were not read, and LATCH is only defined in one line.
- hans-rosling: medium to strong. Four TED transcript pages (they gave only landing text on recheck, so claims resting only on them are marked unverified), Gapminder pages and Wikipedia. Factfulness itself was not read.
- few-knaflic: medium to strong. Six of Few's own papers and six Storytelling with Data posts. Neither book was read.
- cairo-lupi: strong. Cairo's own lecture transcripts, Lupi's Print manifesto and TED talk (both unreadable on recheck, so Lupi quotes are marked unverified), the Dear Data site. Cairo's books were not read.
- munzner-nyt-graphics: strong for Munzner and Bostock (own papers and essays), thin for Cox (one talk summary and Wikipedia).

## Ideas the field shares
1. Start from the reader's question or task, not from a chart type. Bertin ("information is the reply to a question"), Munzner (domain problem first), Cairo (intent and audience), Wurman (ask a good question), Knaflic (context first), Neurath (what must the reader see).
2. Match the visual form to the kind of data. Bertin (selective, ordered and quantitative variables), Munzner (expressiveness and effectiveness), Cairo (marks and channels), Few (lines for change, bars from zero).
3. Position on a shared scale beats colour and area for comparison. Bertin, Munzner (after Cleveland and McGill), Few (against pies), Knaflic (sorted bars), Heer and Bostock (tested).
4. Cut what carries no information. Neurath (nothing non-essential), Few (data-ink and "visual nonsense"), Knaflic (declutter), Bertin (colour that hides weak work). Lupi is the exception: she adds context, not decoration.
5. Show context with every number: a target, a past value, a group, a source. Few (context), Cairo (what the data means), Lupi ("sneak context in"), Rosling (split averages), Wurman (same-scale comparison).
6. Use colour with restraint and on purpose. Few (grey plus one alert colour), Knaflic (grey plus blue), Bertin (value over hue), Munzner (channel rank).
7. Words and pictures work together. Neurath ("helping language"), Cairo ("show and tell", annotation layer), Knaflic (takeaway titles), Wurman (explain to a 12-year-old).
8. Make comparison easy. Neurath (series of charts), Rosling (trails, same axes), Wurman (maps at one scale), Few (bullet graphs), Beck (one colour per line).
9. Test with real people from the audience, in small rounds. Marie Neurath (hospital waiting rooms, schools), Cairo (friends and family), Munzner (validate by level), Heer and Bostock (crowd experiments).
10. The designer owns the choices and the ethics. Neurath ("trustee of the public"), Cairo ("great power"), Lupi (data is flawed and human), Rosling (facts against bias).
11. Fit the form to the task: monitor, explain, explore or reflect. Few (monitoring), Knaflic (story only when action is needed), Munzner (tasks), Lupi (slowness for deep reading), Bostock (scroll for narrative).
12. Real structure is a helper for understanding, not decoration. Wurman (LATCH), Beck (topology), Neurath (grammar of icons).

## Main disagreements
- Rules or reasoning. Few, Knaflic and Neurath give firm rules. Cairo says "no universal rules" and Lupi says move beyond standards. Munzner sits between: tested ranking, with a method for when to break it.
- Simplify or embrace complexity. Neurath, Few and Beck cut hard. Wurman keeps density and adds structure. Lupi argues for rich, layered detail and slowness.
- Neutral or human. Neurath wanted a cool, unemotional picture language. Rosling used humour and drama. Lupi wants empathy and imperfection. Cox says design is empathy.
- Geography or topology. Beck drops real distance. Wurman defends same-scale maps for understanding places. Rosling keeps the true axes and splits by place.
- Animation. Rosling and Bostock use motion to teach. Few warns against flicker except for the urgent. Neurath's own view of film: a spur, not the main tool.
- Story or monitor. Knaflic (story for action) and Few (monitor, glance) agree on separate jobs. Rosling and Cox blend story with data. Bertin saw the graphic as a research tool, not a story.
- Templates. Cox refuses them for stories. Neurath and Knaflic build repeatable methods.

## The 10 strongest rules for screen UI
1. Write the user's question or task before drawing. Check: the design note names the task in one sentence and the data types in the view. (Bertin, Munzner, Cairo, Wurman)
2. Put the key comparison on a shared baseline and aligned position. Check: the main quantity is a bar, dot or line on one scale, not an area, angle or colour. (Bertin, Munzner, Few, Knaflic)
3. Match channel to data type. Check: hue only for categories, lightness or position for order, and no shape to make patterns pop. (Bertin, Munzner)
4. Every number has context. Check: no bare number: a target, a past value or a range sits beside it. (Few, Lupi, Cairo, Rosling)
5. Colour is for exceptions and categories, and it never works alone. Check: greyscale view still reads, red and green are never the only cue, at most two alert types. (Few, Knaflic, Bertin)
6. Bars start at zero, and every axis range has a stated reason. Check: bar axes show zero, and a note justifies other ranges. (Few, Cairo)
7. Say the point in words. Check: the title states the conclusion, labels sit on the data, and a stranger can restate the message in a few seconds. (Knaflic, Cairo, Wurman)
8. Cut what carries no data, and keep structure. Check: remove each border, shadow and icon in turn. Keep what someone would miss. Dense screens use alignment and grouping, not cuts of content. (Neurath, Few, Wurman)
9. Use one fixed unit and one consistent icon style. Check: one icon equals one value (stated), the same category has the same colour and shape everywhere. (Neurath, Beck)
10. Test with people from the real audience and fix what they miss. Check: 3 to 5 people state the answer unaided before release. (M. Neurath, Cairo, Munzner)

## Techniques and numbers worth adopting
- Isotype rule: one icon is one fixed value, same size, no perspective. Count icons, never scale them (Neurath).
- Bertin's four levels of a variable: selective, associative, ordered, quantitative. Shape is never selective. Bertin counted only position and size as quantitative, but Axis Maps says this is not a strict rule (Bertin, via Axis Maps).
- Channel rank for magnitude: position on a common scale, position on an unaligned scale, length, angle, area, luminance, saturation, volume (Munzner).
- Four checks for a channel: accuracy, discriminability, separability, popout (Munzner).
- Mark constraints: a point has 0 size constraints, a line has 1, an interlocking area has 2 (Munzner).
- Web chart size: at least about 80 px tall for a 0 to 100 range, gridlines at least 8 px apart (Heer and Bostock).
- Working memory: about 4 chunks. Use a line to store 12 values as one (Few).
- About 10 percent of men and 1 percent of women are red-green colour blind (Few). At most two alert types.
- Bullet graph: featured bar about one third of the container height, comparison tick, grey ranges (Few).
- Pie slices are easy to judge only near 0, 25, 50, 75 and 100 percent (Few). Use sorted bars (Knaflic).
- Five hat racks: Location, Alphabet, Time, Category, Hierarchy (Wurman).
- Rosling's income levels: under $2, $2 to $8, $8 to $32, over $32 per day. Ten instincts as a bias checklist.
- Beck: three angles only (0, 90, 45), ticks for stops, a distinct mark for changes, an enlarged centre.
- Cairo's five factors: content, audience, intent, constraints, outcomes.
- Knaflic: takeaway title, descriptive title, direct labels, annotations (each text has a job).
- Bostock's five scroll rules (prefer scroll to click, rapid and reversible, instant feedback, no surprises, keyboard works).
- Munzner's four levels of validation, with threats named per level.

## What is new compared with the canon
- The canon has Tufte (data-ink, small multiples) and Norman, Nielsen and Apple for interface. This field adds a perceptual ranking of visual channels (Bertin, Munzner, Cleveland and McGill), which turns "show the data well" into checkable choices.
- A process for choosing views. Munzner's nested model and Cairo's five factors fill the gap between "know your user" and "pick a chart".
- Team and role models. Neurath's transformer (a visual editor between data and drawing) is a role an AI can play: decide what must be seen, then draw.
- Monitoring displays. Few adds rules for glanceable, real-time screens: context, bullet graphs, sparklines, one alert colour. This bears directly on glanceable displays, such as watch faces and vehicle screens.
- Information architecture. Wurman's LATCH is a short list for organising any collection, which the canon treats only in general terms (Alexander's patterns, Norman's models).
- Ethics and humanity in data. Cairo and Lupi add a stance the canon lacks: charts are claims, and the designer is responsible for what viewers believe.
- Where it disagrees with the canon. Tufte wants maximum data-ink. Lupi and Wurman argue density and context can justify more marks. Rams' "as little design as possible" fits Few and Neurath, but Lupi shows a case where "less" fails: when context is the point. Norman's "knowledge in the world" supports direct labels and legends removed. Raskin and Apple warn against modes: Rosling's animations add a play mode, so state must be visible (my reading).
- Honest gaps. The strongest data-vis evidence here is perception research (Cleveland and McGill, Heer and Bostock). Much else (LATCH, Isotype rules, data humanism) is craft knowledge and opinion.

## Best sources to go deeper
- Twyman, "The significance of Isotype" (1975). https://isotyperevisited.org/1975/01/the-significance-of-isotype.php
- Marie Neurath, "Memorandum on training for visual education" (1955). https://isotyperevisited.org/1955/03/memorandum-on-training-for-visual-education.php
- Munzner, "A Nested Model for Visualization Design and Validation". https://www.cs.ubc.ca/labs/imager/tr/2009/NestedModel/NestedModel.pdf
- Munzner's book page, with free figures and slides. https://www.cs.ubc.ca/~tmm/vadbook/
- Heer and Bostock, "Crowdsourcing Graphical Perception". https://vis.stanford.edu/files/2010-MTurk-CHI.pdf
- Few, "Dashboard Design for Real-Time Situation Awareness". https://www.perceptualedge.com/articles/Whitepapers/Dashboard_Design.pdf
- Cairo's Open Visualization Academy intro course (transcripts). https://openvisualizationacademy.org/courses/introduction-to-information-design-and-data-visualization/
- Lupi, "Data Humanism", Print. https://www.printmag.com/post/data-humanism-future-of-data-visualization
- Rosling, "The best stats you've ever seen" (TED 2006). https://www.ted.com/talks/hans_rosling_the_best_stats_you_ve_ever_seen/transcript
- Bostock, "How To Scroll" and "Visualizing Algorithms". https://bost.ocks.org/mike/
- Wurman and Anderson, "TED is 40" (2024). https://www.ted.com/talks/chris_anderson_and_richard_saul_wurman_ted_is_40_here_s_how_it_all_started/transcript
- Gaps to fill if books can be bought: Bertin's Semiology of Graphics, Neurath's International Picture Language, Munzner chapter 6, Few's Information Dashboard Design, Knaflic's Storytelling with Data, Cairo's How Charts Lie. Notes or highlights from any of these would add the most.
