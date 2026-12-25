# Bill Atkinson
Who: American programmer and photographer, Apple employee number 51, who wrote QuickDraw, much of the Lisa and Mac interface, MacPaint and HyperCard. Where: United States, 1951 to 2025. Why they matter for screen UI: he turned graphics into something fast enough for a user interface, made many small interface choices that stayed in all later systems, and shipped a tool in which ordinary people made software.

Contents: Life and influences, What they believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.

Note on sources. Atkinson wrote little himself. Almost all of his words here come through retellings (Andy Hertzfeld's folklore.org, press profiles). Treat the "what they believed" section as inferred from deeds and from those retellings.

## Life and influences
- Born 17 March 1951 in Ottumwa, Iowa. At UC San Diego Jef Raskin was one of his professors. He then went to graduate studies in neurochemistry at the University of Washington [4].
- Raskin invited him to visit Apple, and Jobs persuaded him to join as employee 51; Hertzfeld says he began writing graphics routines for the Lisa in late 1978 [4][3].
- He worked on the Lisa from its start. He wrote the graphics library (first called LisaGraf, then QuickDraw) and much of the Lisa application interface, and he led work on window and menu behaviour [2][3].
- A visit to Xerox PARC in 1979 is often told in this story. Unverified here: no fetched page covers it, and sources differ on what Apple took.
- He wrote MacPaint (1984) and then HyperCard (work began 1985, release 11 August 1987). HyperCard shipped free with new Macs [5][6].
- He left Apple in 1990 and co-founded General Magic. He later turned to nature photography, published a photography book (Within the Stone, 2004) and made PhotoCard, a phone app for printed postcards [4][3].
- He died on 5 June 2025 [4].

## What they believed
(Inferred from stories and from interviews I read.)
1. The graphics layer should be fast enough that the interface never feels like a picture being drawn. Speed is a design choice [1][2].
2. A tool for drawing should look like the work the user wants. MacPaint offered tools that matched how artists work: paintbrushes and patterns, a paint bucket, a lasso selection [5]. Pencil and spray can are unverified.
3. Keep a record and change quickly. Atkinson took a Polaroid of the Lisa screen at each interface milestone and kept them in a notebook, so the design history survives [3]. That he tested early with real people is not shown by this source.
4. A feature that suggests a wrong picture of the product should go. He removed a working character-recognition feature from MacPaint, because he feared people would use MacPaint as a weak word processor instead of a great drawing program [5].
5. A simpler form can beat a precise form if the user may not understand the precise one. The team dropped the proportional scroll box for a fixed-size one because they feared users would not understand the proportion [3].
6. A good tool lets users create, not only consume. HyperCard let people make small programs ("stacks") with no formal training [6].
7. Software craft: less code can be a better result. The "minus 2000 lines" story. He rewrote the region engine in a simpler way, saved about 2,000 lines, and wrote -2000 on the management form [7].

## How they worked
- The stories describe a daily loop: he built something, and the team and Jobs reacted to it. The night-work detail is my reading and is unverified [3][7].
- He used visible logs. The Polaroid record of the Lisa screen over time is a log of the interface. It gave a memory of why each choice was made [3].
- He used computation tricks to get speed. The oval routine uses sums of odd numbers to move along a curve using only addition and subtraction [1].
- He traded exactness for speed where users would not see it, and for exactness where users would see it (the round rectangles) [1].
- He took suggestions from people not in his team: a screen test by Jobs led to the rounded corners (a walk around the block, as the story goes) [1].

## What they refused
- A drawing system that flickers or leaves half-drawn screens [5].
- A user model that needed typed commands for ordinary tasks. The Lisa moved from soft keys to a mouse [3]. The "Twenty Questions Filer" detail is unverified.
- Features for their own sake. The text-recognition feature was cut [5].
- A menu that moves with its window. The Polaroids show the first pull-down menus with the menu bar at the top of the window, later at the top of the screen [3] (the later move is general knowledge: unverified).
- Long, bloated code (the minus 2000 lines story) [7].

## Decisions to study
- QuickDraw regions. A region is a shape stored as a list of the points where the scan line flips inside to outside. Regions can be added, subtracted and used for clipping, so windows can overlap and be redrawn quickly [1][2].
- Rounded rectangles in the toolbox. Jobs said that round corners are everywhere in the world. Atkinson wrote a fast routine, and the shape became part of the interface [1].
- The Lisa interface on Polaroids. Over many months the screens show the move from soft keys to a mouse, windows, the I-beam text cursor, the single-button mouse, a gray outline when a window is dragged, and the menu bar fixed at the top of the screen [3].
- The scroll box was made a fixed size, and the clipboard got its name after names such as "wastebasket" and "scrap" were tried [3].
- MacPaint's offscreen buffers. The picture is drawn in memory first and then copied to the screen in one step, so there is no flicker and Undo is easy [5].
- Marching ants. The selection edge animates [5]. That this makes it visible on any background is my inference.
- FatBits. A magnifier at 8 times lets you change single pixels with a clear view of the result [5].
- HyperCard. Cards in stacks, shared backgrounds, buttons and fields with scripts in HyperTalk (English-like code), and (unverified) no Save step because changes are written as you go. One tool to browse, to author and to program [6].

## Techniques and numbers
- MacPaint size: about 5,804 lines of Pascal and 2,738 lines of assembly (a count given by Hertzfeld) [5].
- MacPaint canvas: 576 by 720 pixels [5].
- FatBits: 8 times magnification [5].
- Oval algorithm: uses sums of odd numbers (1, 3, 5...) because the squares grow by odd steps, with no multiplication and no square roots [1].
- HyperCard: work began March 1985 under the name WildCard. Release 11 August 1987. Free with new Macs [6].
- Lisa interface: dated Polaroids of each design state [3]. Dates and count: unverified.
- Apple employee number 51 [4].

## Rules for screen UI (Loupe's reading)
1. Make drawing so fast that it is not seen. Check: during drag, scroll and resize, no frame shows a half-drawn state; test on the slowest supported device.
2. Compose off screen and show the finished frame. Check: no flicker when a complex view updates, and Undo can return to the previous frame.
3. Show the selection edge so it reads on any background. Check: select an item on a white, a black and a photo background; the edge is visible on each. (If you use motion, give a still cue for users who reduce motion.)
4. Give a way to look at the smallest unit. Check: for any pixel, cell or character edit, the user can magnify to see and change one unit.
5. Remove a feature that gives a wrong picture of the product. Check: ask a new user what the product is for; any feature that makes them answer wrongly is a candidate for removal.
6. When users may not understand a precise control, use the simpler one. Check: watch five users on the control; if two or more misread it, replace it with a fixed or simpler form.
7. Keep a dated visual log of the interface. Check: every week, save a screenshot with a note of what changed and why.
8. Prototype at night, test the next morning. Check: a change made today has been in front of someone by tomorrow.
9. Put the global menu or command bar in one fixed place. Check: a user can find the command bar without searching on every screen, and it is in the same spot on all of them.
10. Let users build small things in the tool. Check: a user with no training can combine two existing parts (for example a button and an action) in under 10 minutes.
11. Measure progress by what you remove. Check: for the next release, list the code, steps and screens that you deleted next to those you added.
12. Auto-save. Check: no user action is lost when the app closes, and there is no Save prompt for ordinary work.

## Tensions
- Credit and origins. Hertzfeld, Horn and others disagree on how much of the Lisa and Mac interface came from Xerox and how much was new. Horn's view is not covered here (his essay could not be fetched).
- Fast and simple against full. The Mac of 1984 gave up Smalltalk-style depth for speed and low cost, which gave a wide audience and a low ceiling (see Engelbart on ceilings).
- HyperCard's links ran from regions of cards, not from words in text. Nielsen noted that this made it weaker than true hypertext (this is from the canon, not from my sources here). Nelson's view that links must be explicit and two-way is further still [see nelson file].
- Free and open versus a business. HyperCard shipped free with new Macs and was withdrawn from sale in 2004 [6]. That Apple did not fund its growth is unverified.
- Marching ants and other motion cues need an alternative for users who reduce motion. The 1984 designs had no such issue.
- Most "words" here are retold. A story told for charm may be tidier than the facts, so check dates before quoting [1][2].

## Go deeper
- folklore.org (Andy Hertzfeld), the stories "Round Rects Are Everywhere", "Busy Being Born", "MacPaint Evolution", "I Still Remember Regions", "-2000 Lines Of Code" and "Credit Where Due".
- Andy Hertzfeld, "Revolution in The Valley" (book, not read here), for the full set of Mac team stories.
- The Wikipedia page on Atkinson, for links to obituaries (not read here).
- Apple's HyperCard documents and Wikipedia pages on HyperCard, MacPaint and QuickDraw.
- The Lisa interface Polaroid series, shown in the Computer History Museum collection (not read here).
- Atkinson's photography books and talks (not read here). I found no primary writing on interface design by him, so that gap stays open.

## Sources
1. Andy Hertzfeld, "Round Rects Are Everywhere", folklore.org. Secondary (first-hand account by a team member). https://www.folklore.org/Round_Rects_Are_Everywhere.html
2. Andy Hertzfeld, "I Still Remember Regions", folklore.org. Secondary. https://www.folklore.org/I_Still_Remember_Regions.html
3. Andy Hertzfeld, "Busy Being Born" (the Lisa interface evolution on Polaroids), folklore.org. Secondary. https://www.folklore.org/Busy_Being_Born.html
4. Wikipedia, "Bill Atkinson". Secondary. https://en.wikipedia.org/wiki/Bill_Atkinson
5. Andy Hertzfeld, "MacPaint Evolution", folklore.org, and Wikipedia, "MacPaint". Secondary. https://www.folklore.org/MacPaint_Evolution.html https://en.wikipedia.org/wiki/MacPaint
6. Wikipedia, "HyperCard" and "QuickDraw". Secondary. https://en.wikipedia.org/wiki/HyperCard https://en.wikipedia.org/wiki/QuickDraw
7. Andy Hertzfeld, "-2000 Lines Of Code", folklore.org. Secondary. https://www.folklore.org/Negative_2000_Lines_Of_Code.html
