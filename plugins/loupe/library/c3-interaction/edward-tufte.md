# Edward Tufte
Who: statistician and information designer. Author of The Visual Display of Quantitative Information (1983, 2nd ed. 2001), Envisioning Information (1990) and Beautiful Evidence.
Why they matter for screen UI: he gives a test for every mark on a screen: does it carry information? His rules govern charts, tables, dashboards and any dense data view.

## Limits of this file
No book text was read. Sources are the publisher pages on edwardtufte.com, Tufte's 2004 sparklines notebook post, and Wikipedia. The "smallest effective difference" principle is a known part of Envisioning Information, but none of the fetched pages stated it. It is listed below as unverified. The fetched pages do not give the "five principles of data-ink erasure" either. A second pass added Tufte's own 2003 Wired essay on slideware [9] and the notebook index, whose sparklines history states three principles [8]. The Ask E.T. forum threads I could reach were index pages or images only, so no forum text is used here. Many threads can in fact be read in full: the profile (profiles/edward-tufte.md) quotes dozens of his forum answers. The "smallest effective difference" claim is still unsupported.

## What they believed
1. "Above all else show the data." Graphics exist to reveal data, so a graphic needs graphical integrity [3].
2. Data-ink ratio: the share of ink that shows data. Decoration that tells the viewer nothing new is non-data-ink or redundant ink. Remove it [5][1].
3. Chartjunk is visual material that is not needed to understand the data or that distracts. His examples: heavy grid lines, ornamented axes, frames, pictures, backgrounds, gimmick fonts, 3-D effects [5][6].
4. Do not distort the data to fit a decoration or editorial comment. "It is wrong to distort the data measures" [1][7].
5. Small multiples: show several series as separate, adjacent small charts with the same axes and scale, instead of one crowded chart. They help most when the series differ in scale but share the horizontal range, usually time [1][7].
6. Sparklines: word-sized graphics placed where a word or number would sit (in text, tables, spreadsheets). Motto: "max[data], min[design]". They have a data-ink ratio near 1, with no frame, ticks or background [3]. His history note says three overlapping principles drove them: maximise data density, minimise or zero-out non-data, and the shrink principle (start large, shrink a good graphic and it keeps its use) [8].
7. Prefer "approximately right rather than exactly wrong" [3].
8. Information has micro and macro levels. A good display gives the overview and the detail together. The book also treats layering and separation, colour, and narratives of space and time [4].
9. Resolution matters. Screens are coarse next to print, so small graphics need care. Use few, modest colours [3].
10. Beware pattern-seeking in noise. His "Interocular Trauma Test" compares real data against randomised data [3].
11. Format must not outrank content. Showing little per screen (about 40 words, eight seconds of reading) forces many screens in sequence, and information stacked in time hides context and relations. Show relevant information side by side; more detail often gives more clarity, above all for statistics where the core act is to compare [9].
12. Audience boredom is usually a content failure, not a decoration failure. Making words dance in colour does not make them relevant. A format should at least do no harm, and the rule is to respect the audience [9].

## How they worked
- He studies large collections of good and bad graphics (the first book has about 250 examples) and derives rules from them. He treats Minard's 1869 map of Napoleon's march as a standard: six variables in two dimensions [7][2].
- He edits by erasing. Remove an element and ask if anything is lost [5].
- He prefers dense, high-resolution displays, and sets graphics next to text in the flow of reading [3].
- He tests designs on real data, with real outliers, using log scales or transforms where needed [3].
- He uses Cleveland's 45-degree banking rule to choose the aspect ratio of a line chart so slopes read well [3].
- He publishes his own books, controls printing (126 pages, 400 illustrations, 6 to 12 colours for Envisioning Information) [4].

## What they refused
- Decoration, shading and 3-D that add no data [5][6].
- Heavy grids, boxes and background fills [3][6].
- Distorted scales and out-of-scale pictures [6][7].
- Software templates that split one dense table into several sparse slides. His example: a table of 196 numbers became six slides with 2.9 times the area, with meaningless colour, encoded legends and logo branding [9].
- Charts that take you away from the text (the "Fig. 17-B" on another page) [3].
- Blurry, low-resolution mini-charts that can mislead (he criticised "sparktweets") [3].
- The designer's flourish over the statistician's accuracy. His dispute with Nigel Holmes is the known case [6].

## Decisions to study
- Minard's Napoleon map. Army size, location, direction, temperature, date in one image. Teaches: many variables fit in two dimensions when each mark means something [7].
- Sparkline in a table row. A glucose line with a grey normal band, or a year of daily prices beside a number. Teaches: put the trend where the number is [3].
- Small multiples. Teaches: comparison by repetition. Same frame, same scale, only the data changes. (See Victor: "show comparisons".) [1][7]
- Removing grid lines, frames and fills from a chart. Teaches: the data should be the loudest thing, with a light, quiet reference grid [5][3].
- The 1989 HP "postage stamp graphics" beside spreadsheet rows. Teaches: a graphic can live in the cell [8].

## Rules for screen UI (Loupe's reading)
1. Every mark must carry data or help read it. Check: remove one element at a time (border, gridline, fill, icon). If no one misses it, leave it out.
2. Prefer light gridlines or none. Check: gridlines are lighter than the data line or bar, and axis lines are not heavy. Direct labels replace legends where space permits.
3. No 3-D, no gradient fills, no shadows on data marks. Check: bars and areas are flat and start at zero. Line charts may truncate the axis if they are labelled.
4. Do not distort. Check: marks are proportional to values. The size of an effect in the graphic is about the size of the effect in the data.
5. Use small multiples for comparison across categories or time. Check: panels share axes and scale, are the same size, and are laid out in a grid, not in tabs the user must click through.
6. Put sparklines in tables and lists. Check: a numeric column that has a time series shows a trend beside the figure, with no axes, and with the latest point marked.
7. Label directly. Check: values or names appear on or beside the marks. A user need not look back and forth to a legend.
8. Use colour in few, modest tones. Check: no more than about 3 to 5 hues in a chart. Colour encodes a variable, not decoration. Add a second cue for accessibility (see tognazzini and apple-hig files).
9. Show the data density the task needs. Check: for expert dashboards, compare the number of data values per screen with the previous design. Do not shrink to a big-number-and-a-ring design unless the task is a glance.
10. Match the graphic to the text. Check: a figure sits beside the sentence it supports, and the annotation says what to see.
11. Do not split one comparable table into a slide or screen per row group. Check: a user comparing items sees them on one screen, not across a carousel or wizard.
12. Unverified from fetched pages, but central to the book: make every distinction as subtle as it can be and still be clear. Check: borders, dividers and fills are the lowest contrast that still separates the areas (this fits Rams and Vignelli files in other groups).

## Tensions
- Against designers like Nigel Holmes and some researchers. Bateman et al. (2010) found that some "chartjunk" increased long-term memorability. Wu et al. (2021) found meaningful icons helped some users with intellectual disabilities. Kosara says some chartjunk is harmful, some harmless, some helpful (like annotations). Stephen Few agrees with Tufte's basic assessment, but says the term is perhaps a little too loosely defined, so that it invited the long controversy [10]. (Wikipedia shortens this to "too loose" [6].)
- His rules come from print statistics for expert readers. Many screens serve non-experts who want a headline, not a dense plot. A KPI tile may be right for a glance and wrong for analysis.
- Screens add interaction (hover, filter, drill). Tufte favours showing everything at once. Victor shares his view on comparison and still adds live controls.
- Minimalism is not neutral. Some researchers say it has its own rhetoric [5].
- Sparklines are small. On a phone at low resolution they can be unreadable or misleading, and his own critique of low-resolution versions applies [3].
- For product UI (not data graphics), "data-ink" must be read as "information-ink": text, controls and status. It is a metaphor, so state it as one.

## Sources
1. https://en.wikipedia.org/wiki/Edward_Tufte (secondary)
2. https://www.edwardtufte.com/book/the-visual-display-of-quantitative-information/ (primary, publisher page)
3. https://www.edwardtufte.com/notebook/sparkline-theory-and-practice-edward-tufte/ (primary, Tufte 2004 post)
4. https://www.edwardtufte.com/book/envisioning-information/ (primary, publisher page)
5. https://en.wikipedia.org/wiki/Data-ink_ratio (secondary; redirects to the chartjunk topic)
6. https://en.wikipedia.org/wiki/Chartjunk (secondary, with critiques)
7. https://en.wikipedia.org/wiki/The_Visual_Display_of_Quantitative_Information (secondary)
8. https://www.edwardtufte.com/notebook/ (primary, index of his notebook; sparklines history entry; fetched with a browser User-Agent, since the default curl agent was blocked)
9. https://www.wired.com/2003/09/ppt2/ (primary, Tufte's essay on slideware, Wired 11.09, 2003, under Wired's headline "PowerPoint Is Evil"; the word is not in his text)
10. https://www.perceptualedge.com/articles/visual_business_intelligence/the_chartjunk_debate.pdf (secondary, Stephen Few, "The Chartjunk Debate", 2011)
