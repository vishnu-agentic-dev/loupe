# Colin Ware: perception for design and preattentive features
Who: Colin Ware, perception scientist and professor at the University of New Hampshire, author of Information Visualization: Perception for Design (2000, 4th edition 2019) and Visual Thinking for Design (2008). Where: Canada and the USA, 1975 to now. Why he matters for screen UI: he turned vision science into rules for what makes a mark stand out, what the eye can compare, and where a display fails. This is the evidence under every "make the key thing pop" and "do not use red and green" rule.

Contents: Life and influences, What he believed, How he worked, What he refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.

Limit: I could not open Ware's books. This file rests on Ware's preface (quoted by Few), publisher pages, Healey's survey of the research Ware builds on, and Johnson's citations of Ware. Treat claims marked [secondary] with care.

## Life and influences
- Ware studied at the University of Toronto from 1975 to 1980 and took a PhD in the psychology of perception. He did a master's in computer science at Waterloo (1985) [5].
- From 1980 to 1983 he was a research scientist at the National Research Council of Canada. He studied colour vision with William Cowan, on one of the first frame-buffer graphics systems [5].
- He was a professor of computer science at the University of New Brunswick from 1985 to 2000 [5].
- He now works at the University of New Hampshire, with posts in computer science and ocean engineering. He directs the Data Visualization Research Lab in the Center for Coastal and Ocean Mapping [5].
- His main books are Information Visualization: Perception for Design (2000) and Visual Thinking for Design (2008). The publisher says the fourth edition adds a chapter, "Designing for Perception" [3][4][5].
- He was elected to the IEEE VGTC Visualization Academy in 2020 [5].
- His work stands on Anne Treisman's feature integration theory (1980) and Jeremy Wolfe's guided search [1][6]. Treisman was Kahneman's wife from 1978 (see the Kahneman file).

## What he believed
1. Vision is the highest-bandwidth channel into the mind. His preface says it "provides the highest-bandwidth channel into human cognitive centers" and that "understanding" and "seeing" are near synonyms [2].
2. The visual system has its own rules. Some patterns are easy to see and others are invisible. "If we disobey the rules, our data will be incomprehensible or misleading" [2].
3. Design should follow rules drawn from perception, so important patterns stand out [2].
4. Perception is active. The book's contents run from "visual queries" to "nested loops", a view of seeing as repeated questions put to the display. Visual Thinking for Design is built on "active vision": a design is a cognitive tool, an extension of the viewer's brain "in much the same way that a hammer is an extension of the user's hand" [4].
5. What stands out is what the system can be biased toward. His chapter titles pair "What stands out" with "what we can bias for" [4].
6. Some visual channels are good for numbers and some are only good for categories [2].
7. Display design is a branch of applied perception. Ware called this "experimental semiotics": test how well marks carry meaning [5].
8. Research gives rules, not recipes. He ends the 4th edition with a guidelines appendix [3].

## How he worked
- He started with the basic science of colour and the retina, then asked how it should shape a display [5].
- He built real systems and tested them. Fledermaus (3D ocean data software) grew out of his research on navigating 3D spaces. GeoZui4D, a zoomable map in four dimensions, put a node of interest at the centre of the workspace [5].
- He ran perception experiments on the displays he built. His colour scale that spirals up round the luminance axis kept contrast error even along its length, and matched or beat the usual scales in tests [1].
- He applied the same ideas outside graphics. He used 3D tools to study humpback whale feeding, and he developed a measure of how plants and seaweeds offer shelter, which he links to affordances [5].
- He proposed "Fish Tank VR" in 1993: virtual reality that is bounded and kept inside a normal working environment, so real affordances stay in reach [5].

## What he refused
- Rules of thumb with no perceptual basis. His preface says rules must come from how perception works [2].
- Pictures made "pretty" by habit. Few repeats the aim: a graph must be "clear and powerful", not decorated [2].
- Uniform treatment of channels. Some attributes carry quantity and some do not, and mixing them is a fault [2].
- The old idea that vision is a camera. Healey's survey says vision builds short-lived models for the current task, and "there does not appear to be any general purpose vision" [1].

## Decisions to study
1. **Preattentive features.** A target with one unique feature (colour, orientation, size, motion) pops out in under about 200 to 250 ms. A target defined by a mix of features cannot be found fast [1] [secondary].
2. **The spiral colour scale (1988).** It balanced simultaneous contrast along its length, and it matched or beat common scales for judging both metric values and forms [1] [secondary].
3. **Feature hierarchy.** For boundary detection the eye favours colour over shape. A random colour background hides a shape boundary, but random shapes do not hide a colour boundary [1] [secondary].
4. **Postattentive vision.** Wolfe found that a long look at a scene did not help a later search for a conjunction target. It cost about 25 to 40 ms per object, the same as a fresh search [1] [secondary].
5. **Change blindness.** After a blink or a blank, people miss big changes. It is a failure of attention, not of acuity [1][7] [secondary].
6. **Fish Tank VR.** A choice to keep the display inside the real desk, not to replace the desk [5].

## Techniques and numbers
- Preattentive tasks are those done on a big multi-element display in under 200 to 250 ms, shorter than an eye movement can start [1].
- Features known to pop out: line orientation, length, width, closure, size, curvature, density, contrast, number, hue, intensity, intersection, terminators, depth cues, flicker, direction and velocity of motion, lighting direction, 3D orientation [1].
- A conjunction of two features does not pop. Searching for a red circle among red squares and blue circles needs a serial search [1].
- Few's summary of the channels: only 2D position and line length can be read well as quantities. Dark-to-light can be read as order. Area can be told apart but not measured, which is why pies are hard. Hue does categories well, and works better than orientation for grouping two sets [2].
- At most 7 coded values at once, and 5 is safer (Few, on short-term memory) [2].
- The fovea can resolve up to about 625 separate data points in one square inch of a scatter plot (Few) [2].
- Cones: over 140,000 per square millimetre in the fovea, about 10,000 elsewhere. Rods are saturated in bright light, so daytime seeing is from cones (Johnson, from Ware's Visual Thinking) [7].
- The fovea is about 1 percent of the retina but gets about 50 percent of the visual cortex. Fixing your eye on your thumbnail at arm's length gives about 300 pixels per inch in that small patch. At the edge each "pixel" is the size of a grapefruit at arm's length. Eyes move at least 3 times a second [7].
- Good colour sets need three controls: colour distance, linear separation and colour category (Healey and Enns). Use a perceptual space such as CIE LUV for steps [1].
- Change blindness: about half of people giving street directions did not notice a swap of the asker (Simons and Levin, quoted by Johnson) [8].

## Rules for screen UI (Loupe's reading)
1. Give the one thing that matters one unique feature. Make it the only element with that colour, size or motion. Check: squint at the screen. Exactly one element stands out, and it is the right one [1].
2. Do not build the key signal from two features. "Red and bold" among red and bold items will not pop. Check: remove one feature at a time. The target must still stand out on the one that remains [1].
3. Use position and length for numbers. Use hue for categories only. Check: any number encoded only by colour or area must also be written, or moved to position or length [2].
4. Keep colour categories few and well separated. Use 5 or fewer that need to be told apart without a legend. Check: print the screen in greyscale and in a colour-blind simulation. All categories must remain distinct [1][2].
5. Let colour rule over shape for grouping. Random colour hides shape differences. Check: if icons differ by shape, keep their background colour constant [1].
6. Respect the fovea. Fine detail lives in a patch about the size of a thumbnail at arm's length. Check: put the critical value in the place where the eye rests, and keep the periphery for large, coarse things such as one big colour change [7].
7. Plan for change blindness. A change that matters needs an attention cue such as motion, a flash or a sound. Check: if a value changes silently while the user looks elsewhere, they must still learn of it [1][7].
8. Do not rely on a long preview to help later search. A look does not store detail. Check: a user searching a dense page still finds the target by pop-out or by structure, not by memory of a first look [1].
9. Make it a perceptual choice, with a test. Ware's rules are guides. Check: test any non-obvious pop-out claim with 5 people and a 1 second view.
10. Design a display as a tool for thought. Offer the comparison, the filter and the zoom the task needs, in one place. Check: for each key question the user asks, name the one place on screen where the answer is visible.

## Tensions
- Johnson and Few use Ware to say a set of rules exists. Healey's survey stresses that preattentive is a graded matter, "visible" and "not visible" are ends of a spectrum, and goals and expectations change what is seen [1]. Strict rules overstate the evidence.
- Gibson held that perception is direct. Ware's view is that perception is active, task-driven and constructed, in the style of Healey's survey. They share the idea that seeing serves action [1].
- Tufte asks for high data density and small multiples. Ware's findings on attention and change blindness say density needs a strong guide to where to look [1].
- Minimal design removes elements to make the key one pop. Ware's results support that in theory, but a screen with one object can hide the context that people need to judge it.
- Ware's examples are from scientific displays. Their strength on a phone app screen has not been shown (inference).
- Weinschenk and others cite pop-out for "buy" buttons. That use mixes attention with persuasion, and pop-out is about finding a thing fast, not about wanting it.

## Go deeper
- Healey, "Perception in Visualization": https://www.csc2.ncsu.edu/faculty/healey/PP/ . A clear survey of preattentive vision, with live demos.
- Few, "Tapping the Power of Visual Perception": https://www.perceptualedge.com/articles/ie/visual_perception.pdf . A short, practical reading of Ware's rules, with the preface quote.
- Ware, Information Visualization: Perception for Design, 4th ed. (2019). The main source. I did not read it.
- Ware, Visual Thinking for Design (2008). The shorter and more design-focused book. I read only the table of contents.
- Johnson, "Updating Our Understanding of Perception and Cognition, Part I": https://www.uxmatters.com/mt/archives/2010/07/updating-our-understanding-of-perception-and-cognition-part-i.php . Retina facts, with a clear link to UI.

## Sources
1. Healey, C., Perception in Visualization. https://www.csc2.ncsu.edu/faculty/healey/PP/ . Secondary, read in full.
2. Few, S. (2004), Tapping the Power of Visual Perception. https://www.perceptualedge.com/articles/ie/visual_perception.pdf . Primary for Few, secondary for Ware (quotes Ware's preface).
3. Elsevier, Information Visualization, 4th edition (book page). https://shop.elsevier.com/books/information-visualization/ware/978-0-12-812875-6 . Secondary (publisher).
4. Elsevier, Visual Thinking for Design (book page). https://shop.elsevier.com/books/visual-thinking/ware/978-0-12-370896-0 . Secondary (publisher).
5. Wikipedia, Colin Ware. https://en.wikipedia.org/wiki/Colin_Ware . Secondary.
6. Wikipedia, Feature integration theory. https://en.wikipedia.org/wiki/Feature_integration_theory . Secondary.
7. Johnson, J. (2010), Updating Our Understanding of Perception and Cognition, Part I, UXmatters. https://www.uxmatters.com/mt/archives/2010/07/updating-our-understanding-of-perception-and-cognition-part-i.php . Primary for Johnson.
8. Johnson, J. (2010), Part II, UXmatters. https://www.uxmatters.com/mt/archives/2010/08/updating-our-understanding-of-perception-and-cognition-part-ii.php . Primary for Johnson.
