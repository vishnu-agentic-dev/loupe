# Gestalt psychology (Wertheimer, Koffka, Köhler)
Who: three German-trained psychologists, Max Wertheimer, Kurt Koffka and Wolfgang Köhler, who founded the Gestalt school. Where: Germany, then the USA, 1910 to 1940s. Why they matter for screen UI: they made the first experimental study of how the eye groups parts into wholes. Every "Gestalt law" in a UI slide deck comes from this work, and most decks get it wrong.

Contents: Life and influences, What they believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.

## Life and influences
- Gestalt psychology began as a protest against the structuralism of Wundt and Titchener. They said the mind builds experience from atoms of sensation. The Gestaltists said the whole comes first and defines its parts [2].
- Wertheimer studied under Christian von Ehrenfels, who had named the "Gestalt quality" in 1890 (a melody keeps its identity in a new key) [2].
- In 1912 Wertheimer published his study of the phi phenomenon: two light bars flashed in turn look like one moving bar. His two subjects were Köhler and Koffka. Most histories date the school from this paper [2].
- Köhler published four years of work on chimpanzees in 1917. The animals solved problems by sudden insight into the structure of the problem, not by slow trial and error [2].
- Koffka moved to the USA in 1924 and settled at Smith College in 1927. His Principles of Gestalt Psychology came out in 1935 [2]. J. J. Gibson was his colleague at Smith and took from him a sense for higher-order structure in what we see [8].
- Wertheimer's main grouping paper is "Untersuchungen zur Lehre von der Gestalt II" (1923). W. Ellis translated it in 1938 [1]. Wertheimer later left Germany for the USA and wrote Productive Thinking (unverified: dates not in the pages I read).

## What they believed
1. The whole is seen first. Wertheimer: at a window you see house, trees and sky, not "327 brightnesses". You cannot even reach the 327 [1].
2. Parts are parts of wholes. Perception works "from above downward", not by adding pieces. Pieces are not even experienced as pieces [1].
3. Grouping follows factors that can be tested. He found proximity, similarity, common fate ("uniform destiny"), direction (good continuation), closure, the "good curve", objective set and habit [1].
4. The factors have graded strength. They can work together or against each other, and one can be weakened until another wins [1].
5. Some forms are stable and others are not. Intermediate forms are seen "in the sense of" a nearby stable one. A 93 degree angle is seen as a poor right angle. He called the stable forms Prägnanzstufen [1].
6. Simplicity belongs to wholes, not to parts. A complicated addition can still make a unit. A simple part does not make a simple whole [1].
7. Past experience cannot explain all grouping. Right angles seldom reach the retina as right angles, yet we see them [1].
8. Prägnanz, the tendency to see the most regular, orderly and simple form, became the master principle for the school [2].
9. Thinking has wholes too. Wertheimer split productive thinking (insight) from reproductive thinking (steps from memory). Duncker named functional fixedness [2].

## How they worked
- They used simple stimuli that anyone can check: rows of dots, lines, tones, taps. Wertheimer tells the reader to look and see. The method is demonstration first, numbers second [1].
- They varied one factor at a time, then set two against each other (proximity against similarity) to rank their strength [1].
- They showed the effect in sound as well as sight (tap-tap, pause, tap-tap). This pointed to a general rule of organisation, not an eye trick [1].
- Wertheimer asked: what must we add to a figure so it can no longer be seen as it was? Adding "contra-structural" parts hides a figure even from a person who knows it well [1].

## What they refused
- The atomistic view that perception is a sum of sensations [2].
- "Past experience" as a cheap answer. He asked that anyone using it prove the dominant view was learned, that the others were never learned, and that only chance factors were involved. He said that programme could not succeed [1].
- The belief that fewer elements always give a simpler, surer result. In his dot rows, fewer dots made the natural grouping easier to reverse, not more certain [1].
- Treating the purely subjective, arbitrary case as the basic one. The strong cases are those where the display itself forces one grouping [1].

## Decisions to study
1. **The dot row, 3 mm and 12 mm gaps (1923).** Alternate gaps of 3 and 12 mm are seen as pairs, and the other grouping is "extremely difficult to achieve". Lesson: a gap ratio of 1 to 4 makes grouping near compulsory [1].
2. **The seven-row test, A to G.** The two gaps always sum to 22 mm (2 and 20, 5 and 17, up to 11 and 11). Rows with a clear difference group by the smaller gap. The middle row looks uniform. Lesson: grouping has regions, and the middle is a zone of no structure [1].
3. **Proximity against similarity.** With equal spacing, colour grouped. When similarity beat proximity, spacing could be widened until proximity won again. Lesson: rank the cues, do not just name them [1].
4. **Pro-structural against contra-structural shifts.** Moving dots d, e, f (a whole group) looks smooth. Moving c, d, e (parts of two groups) looks confusing and "discomforting" [1]. Lesson: animate a group as a group.
5. **W and M one above the other.** The combined shape is seen as curved uprights with a wave between them, not as the two familiar letters. Lesson: familiarity does not beat structure [1].
6. **"314 cm".** The footnote says it is seen as 314 cm, not 31/4 cm and not 314c/m. Lesson: grouping decides where a number or unit begins [1].

## Techniques and numbers
- Gap ratio in the strongest demo: 3 mm inside the group, 12 mm between groups, so 1 to 4 [1].
- Wertheimer's "constant direction" test: for a row to keep a steady direction in a property (colour, loudness) each next pair must step on in the same way [1].
- Preattentive tasks are those done in under about 200 to 250 ms on a big display. Colour boundaries are found faster than shape boundaries. Random colour changes in the background hide a shape boundary, but random shape changes do not hide a colour boundary [4].
- Figure-ground contrast raises liking. In Reber's experiment 2, stimuli with higher figure-ground contrast were judged prettier and less ugly [5].
- Symmetry, figural goodness and figure-ground contrast all raise processing fluency, and fluency raises aesthetic pleasure [6].
- Johnson's chapter on structure lists these principles: proximity, similarity, continuity, closure, symmetry, figure/ground, common fate [7].
- Rock and Palmer added further principles to Wertheimer's list [3]. Common region and element connectedness are the ones UI people use most (unverified in the pages I read, from general knowledge).

## Rules for screen UI (Loupe's reading)
1. Set group membership with space first. The gap inside a group must be clearly smaller than the gap between groups. Check: blur the screenshot until the text is unreadable. Can you still count the groups and name each one? Use at least a 2 to 1 ratio. Wertheimer's strongest demo was 4 to 1 (the 2 to 1 floor is this library's working default, unverified).
2. Never let proximity and similarity point to different groupings. Check: list each pair of items that share a colour or weight but sit far apart. Each such pair must be meant as a pair.
3. Make one thing the figure. Check: name the one figure in the view in 2 seconds, and confirm it has clear contrast with its ground (Reber found that contrast alone changed liking) [5].
4. Align edges and keep a line of travel. Direction and good continuation group items into a reading path. Check: draw a line along the left edge of each column. If items jump off it, the path breaks [1].
5. Let a group move as one. When a list reorders or a card slides, all members move with the same easing and time. Check: record the transition and confirm no member of a group moves alone [1].
6. Group numbers and codes on purpose. Use thin spaces or hyphens so the eye splits "12 345 678", not at random. Check: read the number aloud from the screen and compare the pauses with the intended chunks [1].
7. Use a box or rule only when spacing cannot do the job. A boundary adds weight. Check: remove each box in a mock-up. If the grouping still reads, leave it out [3].
8. Use closure for economy. A broken ring or dashed arc is read as a full circle, which is useful on small round displays. Check: show the partial shape for 1 second and ask what it is [2].
9. Test with a squint, not with a list of laws. The laws describe tendencies, and they compete. Check: ask three people to draw lines round "things that go together" on a printout. Compare with your intent.
10. Do not treat a pretty layout as proof. A grid that looks neat may group the wrong items. Check: the squint groups match the data groups.

## Tensions
- UI slide decks present the laws as seven fixed rules. Wertheimer gave factors with graded strength that can be pitted against each other [1].
- Gestalt psychology was later called descriptive. It was weak on precise terms such as Prägnanz and on testable brain models [2]. The laws are good for checking a design, but poor for predicting a new one.
- Gibson shared the whole-first view but, as a behaviourist by training, disagreed with Koffka on theory. He looked for structure in the light and in the moving observer, not in a field of forces in the brain [8].
- Minimal design says "remove elements". Wertheimer showed that fewer elements do not give a surer structure [1]. A sparse screen with weak grouping is not calm.
- Kahneman notes that ambiguity is suppressed in perception: the same mark is read as a letter among letters and as a number among numbers [9]. Context decides grouping and meaning together.

## Go deeper
- Wertheimer 1923, full text: https://psychclassics.yorku.ca/Wertheimer/Forms/forms.htm . Short, concrete, and still the best source on grouping.
- Wagemans and others, "A century of Gestalt psychology in visual perception I" (Psychological Bulletin, 2012, doi 10.1037/a0029333). The modern review of grouping and figure-ground. I could not open the full text, so I did not use it.
- Koffka, Principles of Gestalt Psychology (1935). The school's full theory. Not read.
- Healey, "Perception in Visualization": https://www.csc2.ncsu.edu/faculty/healey/PP/ . Ties grouping and pop-out to display design.

## Sources
1. Wertheimer, M. (1923/1938), Laws of Organization in Perceptual Forms. https://psychclassics.yorku.ca/Wertheimer/Forms/forms.htm . Primary, read in full.
2. Wikipedia, Gestalt psychology. https://en.wikipedia.org/wiki/Gestalt_psychology . Secondary, used for dates and history.
3. Wikipedia, Principles of grouping. https://en.wikipedia.org/wiki/Principles_of_grouping . Secondary.
4. Healey, C., Perception in Visualization. https://www.csc2.ncsu.edu/faculty/healey/PP/ . Secondary.
5. Reber, Winkielman and Schwarz (1998), Effects of Perceptual Fluency on Affective Judgments, abstract via Crossref. https://api.crossref.org/works/10.1111/1467-9280.00008 . Primary (abstract only).
6. Reber, Schwarz and Winkielman (2004), Processing Fluency and Aesthetic Pleasure, abstract via Crossref. https://api.crossref.org/works/10.1207/s15327957pspr0804_3 . Primary (abstract only).
7. Elsevier shop page, Designing with the Mind in Mind, 2nd ed. (table of contents). https://shop.elsevier.com/books/designing-with-the-mind-in-mind/johnson/978-0-12-411556-9 . Secondary.
8. Heft, H., James Jerome Gibson, in New Dictionary of Scientific Biography. https://www.encyclopedia.com/people/medicine/psychology-and-psychiatry-biographies/james-jerome-gibson . Secondary.
9. Kahneman, D. (2003), Maps of Bounded Rationality, Nobel lecture. https://www.nobelprize.org/uploads/2018/06/kahnemann-lecture.pdf . Primary.
