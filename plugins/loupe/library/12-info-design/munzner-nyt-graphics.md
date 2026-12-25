# Tamara Munzner (marks, channels and the nested model) and the NYT graphics desk (Amanda Cox, Mike Bostock)
Who: Munzner is a computer scientist at the University of British Columbia and author of Visualization Analysis and Design (2014). Cox (statistician, New York Times graphics editor 2005 to 2022, later Bloomberg) and Bostock (D3 author, Times graphics editor, then Observable) shaped news graphics on the web. Where: Vancouver and New York, 2009 to now. Why they matter for screen UI: Munzner gives a testable design method and a ranking of visual channels. Cox and Bostock show the same ideas under news deadlines, with craft, code and user care.

Contents: Life and influences, What they believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.

## Life and influences
- Munzner published "A Nested Model for Visualization Design and Validation" in 2009 (IEEE). Her book came in 2014 with 15 chapters: why, what (data), why (tasks), validation, marks and channels, rules of thumb, tables, space, networks, colour, interaction, multiple views, reducing, focus and context, case studies [1][3].
- Her work cites Cleveland and McGill (accuracy of judgement), Mackinlay and Card [1][2]. The slides list "visual variables" as another name for channels, which points to Bertin (my link, see jacques-bertin) [2].
- Bostock studied at Stanford under Jeffrey Heer. Protovis (2009) came first. D3 (2011, with Vadim Ogievetsky and Heer) followed. He was a Times graphics editor, shared three Loeb awards (2013 to 2015), left in 2015, and co-founded Observable [5][9].
- Heer and Bostock tested chart perception on Mechanical Turk (CHI 2010) and matched older lab results [4].
- Cox was born in 1980, earned a statistics master's at the University of Washington (2005) and joined the Times that year. She helped launch The Upshot in 2014, edited it from 2016, left in January 2022 for USAFacts, and joined Bloomberg in 2023 [12].
- Cox filled her college newspaper's back page with charts [12]. Source describes her as a non-designer who came to see design as empathy [11].

## What they believed
Munzner
- Visualisation is for tasks that need a human in the loop. If a trusted automatic solution exists, you do not need a chart [2].
- Design has four nested levels: the domain problem and data; the abstract operations and data types; the visual encoding and interaction; the algorithm. An error upstream spoils everything below [1].
- The abstraction step is often the hardest. Many designers skip to encoding because it feels like the real design problem [1].
- Each level has its own threats and its own way to validate. You cannot test a late stage and conclude about an early stage [1].
- Visual encoding is marks (points, lines, areas) plus channels (position, size, colour, shape, and so on). Pick channels that match the data type (expressiveness) and that people judge well (effectiveness) [2].
Bostock
- Use vision to think. Visualisation can explain abstract processes, not just data [6].
- Examples are a lightweight, powerful way to share ideas. Know your audience and explain step by step [7].
- Tools should be open and debuggable. D3 binds data to the page's own elements so developers can inspect them [5].
Cox
- Do not template good journalism. "The best journalism isn't a mad lib." [11]
- Design is not only type and whitespace. It is empathy: a reader must understand and also feel [11][12].
- Importance must be signalled by something scarce. In print it is a good page. On the web it is development time [11].
- Ask what you are missing because your tools make some things free and others hard [11].

## How they worked
- Munzner: describe the problem in the users' words, then abstract. Use paper prototypes and Wizard-of-Oz tests as stand-ins to check early levels cheaply [1].
- Munzner: validate by level. Observe target users for the domain level. Have target users use the tool on their own work for the abstraction level. Use perceptual rules and then lab studies for the encoding. Measure time and memory for the algorithm. Informal tests with any user are useful but are not validation [1].
- Cox: sketch in R first, then hand to developers. When Bostock and Carter built the state-shift map, the final differed from her R sketch, which led her to ask what the first tool hid [11].
- The desk posts versions to GitHub, so teammates see the idea evolve [11].
- Cox measured her desk. She coded 400 top graphics with 17 tags (surprise, comprehensive, goofy comparison, useful, hard development, mostly a bar chart, takeaway, and so on) and compared them with social mentions [11].
- Bostock publishes tools, tutorials and Times pieces side by side. His list of past work shows dozens of small, clear pieces (["Let's Make a Bar Chart", "How To Scroll", Times stories] among them) [10].

## What they refused
- Munzner: starting with the chart type. Starting with "what can I draw" instead of "what must the user do" [1].
- Munzner: assuming the first abstraction is right [1].
- Munzner: 3D for 2D data without good reason (rule of thumb from the book; unverified here).
- Bostock: scroll-jacking and hijacked scrolling. He sets five rules: prefer scrolling to clicking, keep scrolling rapid, incremental and reversible, give instant and consistent feedback, avoid unwanted disruptions, and support standard keyboard keys [8].
- Bostock: black-box calculators. The rent-or-buy tool charts every input so the reader sees how sensitive the answer is [6].
- Cox: reusable templates for every story [11].

## Decisions to study
- The nested model as a review checklist. For any screen, ask which level a complaint belongs to [1].
- The channel ranking chart. Position on a common scale ranks first for magnitude. Then position on unaligned scale, length, angle, area, depth, luminance, saturation, curvature, volume. For identity: spatial region, hue, motion, shape [2].
- Redundant encoding: two channels for one attribute (length plus luminance) send a stronger message but use up channels [2].
- Heer and Bostock on web charts: more error at 40 px tall; little gain beyond 80 px for a 0 to 100 scale; gridlines help; keep gridlines at least 8 px apart [4].
- Rent versus buy calculator (Bostock, Carter, Tse): about 20 inputs, one chart per variable, slope shows importance [6].
- Counties blue and red wind map (2012): sample counties so large counties count for more. "Show it all at the same time" instead of "show it all" [11].
- Cox's study of "winning the internet": surprise, apparent comprehensiveness, goofy comparisons and a clear takeaway were her guesses. Hard development, breaking news, usefulness, emotion and surprise did best; plain takeaway pieces did poorly [11].

## Techniques and numbers
- Four validation levels and their threats: wrong problem; wrong abstraction; ineffective encoding; slow algorithm [1].
- Effectiveness tests for a channel: accuracy, discriminability (how many usable steps), separability (does it interfere with another channel), popout [2].
- Separable pairs: position with hue. Integral pairs: width with height, red with green [2].
- Marks as constraints: a point has 0 size constraints, a line has 1 (length), an interlocking area has 2 (so you cannot also size or shape code it). Quick check: can you size-code another attribute? [2]
- Perception works on relative judgement. Aligned and framed layouts are more accurate (Weber's law) [2].
- Chart size: 40 px or less is bad, 80 px or more is fine for a 0 to 100 range. 12 values, gridlines at 10, 20, 50 or 100 units [4].
- Rules of thumb in the book (unverified here; from memory of the book's chapter 6): no unjustified 3D, no unjustified 2D, eyes beat memory, resolution over immersion, overview first then zoom and filter then details on demand, function first and form next.

## Rules for screen UI (Loupe's reading)
1. Write the user problem in the user's words, then the data types, before choosing a chart. Check: the brief lists the task, the data fields and their types (category, ordered, quantity).
2. State the operation each view supports: compare, find the biggest, find the odd one, see a trend. Check: each view has one named operation.
3. Put the key comparison on position along a common baseline. Check: the main quantity is a bar, dot or line on a shared scale, not an area or colour.
4. Match channel to data type. Check: hue only for categories, lightness or position for order and quantity.
5. Do not size-code area marks. Check: in a map or treemap, area is already used. Colour carries the extra attribute.
6. Count the steps in a channel and test that neighbours are different. Check: a viewer can tell step 3 from step 4 at the smallest size the chart will show.
7. Use direct, aligned layouts. Check: items that must be compared are aligned and share one frame.
8. On the web, give a 0 to 100 value chart at least about 80 px height, and put gridlines at least 8 px apart. Check: measure at the smallest breakpoint.
9. Show how a number was reached. Check: calculators show each input's effect, for example with a small chart and a slider.
10. If you change scrolling, keep feedback instant and keys working. Check: arrow keys, space, page keys and browser back all work, and some content scrolls normally at all times.
11. Validate at the right level. Check: the test plan names the level (problem, abstraction, encoding, algorithm) of each claim.
12. Share small live examples with one-line explanations. Check: each component in a system has a runnable example and text in plain words.

## Tensions
- Munzner is analytic: help a person explore. Neurath, Knaflic and Cox are about communication to a general public. Her channel ranking is tuned for accuracy, which is not always the aim in news (Cox values surprise and empathy) [2][11].
- Cox says no templates. A design system says reuse. For product UI, use templates for plumbing and craft for the story.
- Munzner's rules assume a visualisation tool. For a one-off graphic on a phone, small text and touch size matter more than channel rank.
- Cleveland and McGill's ranking is tested on simple judgements. Real charts mix tasks. Bertin said only size and position are quantitative [see jacques-bertin]; Munzner puts luminance in the ordered list but lower.
- The Times' popularity study measures sharing, not understanding. Cox says it is like batting average: not holistic, but not uncorrelated [11].
- Bostock's code-first approach assumes developers. Cairo and Lupi stress the reasoning and the human context first.

## Go deeper
- Munzner, "A Nested Model for Visualization Design and Validation" (2009, free PDF). https://www.cs.ubc.ca/labs/imager/tr/2009/NestedModel/NestedModel.pdf
- Munzner, Visualization Analysis and Design: book page, free figures and lecture slides. https://www.cs.ubc.ca/~tmm/vadbook/
- Heer and Bostock, "Crowdsourcing Graphical Perception" (CHI 2010). https://vis.stanford.edu/files/2010-MTurk-CHI.pdf
- Bostock, "Visualizing Algorithms" (2014) and "For Example" (2013), "How To Scroll" (2014). https://bost.ocks.org/mike/
- Bostock, Ogievetsky and Heer, "D3: Data-Driven Documents" (2011). https://vis.stanford.edu/files/2011-D3-InfoVis.pdf
- Kissane, "The NYT's Amanda Cox on Winning the Internet" (Source, 2013): a good summary of her OpenVis keynote. https://source.opennews.org/articles/nyts-amanda-cox-wins-internet/
- Data Stories episode 56 with Amanda Cox (2015). I read only the page notes: http://datastori.es/ds-56-amanda-cox-nyt/

## Sources
1. https://www.cs.ubc.ca/labs/imager/tr/2009/NestedModel/NestedModel.pdf (Munzner 2009, primary).
2. https://www.cs.ubc.ca/~tmm/talks/vad/VAD-2021.pdf (Munzner lecture slides 2021, chapters 1 to 5, primary; chapter 6 was not in the text I could extract).
3. https://www.cs.ubc.ca/~tmm/vadbook/ (book page, primary).
4. https://vis.stanford.edu/files/2010-MTurk-CHI.pdf (Heer and Bostock 2010, primary paper).
5. https://vis.stanford.edu/files/2011-D3-InfoVis.pdf (D3 paper 2011, primary).
6. https://bost.ocks.org/mike/algorithms/ (Bostock 2014, primary).
7. https://bost.ocks.org/mike/example/ (Bostock 2013, primary).
8. https://bost.ocks.org/mike/scroll/ (Bostock 2014, primary).
9. https://en.wikipedia.org/wiki/Mike_Bostock (secondary).
10. https://bost.ocks.org/mike/ (Bostock's list of past work, primary index).
11. https://source.opennews.org/articles/nyts-amanda-cox-wins-internet/ (Kissane 2013, secondary summary of a Cox keynote, with a few quotes).
12. https://en.wikipedia.org/wiki/Amanda_Cox (secondary).
13. http://datastori.es/ds-56-amanda-cox-nyt/ (podcast notes only).

Limits: Munzner and Bostock are strong (own papers and essays). Cox is thin: only a summary of one talk and Wikipedia. Her own words on process are mostly second-hand. The NYT site is blocked here, so I did not read any Times graphics or their open-source posts.
