# James J. Gibson
Who: American perception psychologist (1904 to 1979) who built ecological psychology and coined "affordance". Where: USA (Ohio, Princeton, Smith College, Cornell), 1925 to 1979. Why he matters for screen UI: the word "affordance" is in every design brief, and most of those uses are not his meaning. His real idea, that we see what we can do, is still the best test of whether a control looks usable.

Contents: Life and influences, What he believed, How he worked, What he refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.

## Life and influences
- Born 27 January 1904 in McConnelsville, Ohio. He studied philosophy at Princeton (BA 1925), took his first experimental psychology course in his last year, and stayed on for the doctorate under H. S. Langfeld [1].
- The main early influence was E. B. Holt, a philosopher-behaviourist who looked at whole acts that serve a purpose, and for whom the effective stimulus lies in the world, not at the receptor [1].
- He taught at Smith College from 1928. There he met the Gestalt psychologist Kurt Koffka and Fritz Heider. Heider's writing on the "medium" later shaped his ecological optics. His wife, Eleanor J. Gibson, was a fellow psychologist who worked on perceptual learning. They were lifelong partners in ideas [1].
- In World War II he worked for the US Army Air Forces on pilot selection. Static tests of seeing were poor guides to flying, so he used film. Pilots see the ground stream past them, and this changed his whole theory [1].
- His books: The Perception of the Visual World (1950), The Senses Considered as Perceptual Systems (1966), The Ecological Approach to Visual Perception (1979). He died in Ithaca on 11 December 1979 [1][2].
- Wikipedia states that the noun "affordance" first appears in the 1966 book, with its best-known definition in the 1979 book [3].
- Don Norman took the word into design in 1988 [3][4].

## What he believed
1. Perceiving is an active exploration by a moving body. It is not the passive receipt of a retinal image. He called the organs "perceptual systems" [1].
2. The environment must be described first, and then the animal. In the 1979 book the perceiver does not appear until about the middle [1].
3. The light carries structure that specifies the world: texture gradients, optic flow and invariants. A moving observer finds the structure in the change [1].
4. We perceive the world directly. We do not infer it from poor sense data. He called this direct realism and rejected the view that the mind builds the world from sensations [1][2].
5. What we see are affordances: "what it offers the animal, what it provides or furnishes, either for good or ill" [3].
6. An affordance is a relation. A seat at the right height for a person's legs, firm enough to bear the weight, affords sitting for that person. For a toddler the same seat does not [1][3].
7. Affordances exist whether or not anyone notices them. Norman states that, for Gibson, they "did not have to be perceivable or even knowable" [4].
8. Needs steer attention. Gibson: "Needs control the perception of affordances" [3].
9. People change the environment to change its affordances. Stairs are an affordance for walking made from a slope [2][3].

## How he worked
- He moved the experiment out of the lab. He argued that experimenters should manipulate the ecological meaning of a stimulus, not only its physical variables [2].
- He put the observer in motion. He used film in the war because pilots move through scenes [1].
- He worked with dense, real surfaces. He studied texture on the ground, edges, and what happens to texture when one surface covers another [1].
- He and Eleanor Gibson used experiments that tell an animal what the world offers. In the visual cliff, newly crawling infants sense depth at an edge from the shear of texture produced by their own movement [1].
- He kept revising. The step from the 1950 book to 1979 meant he gave up his own early stimulus-response language [1].

## What he refused
- The behaviourist view that learning is a chain of stimulus and response [2].
- The information-processing account of mind, which he attacked as he had attacked behaviourism [2].
- The idea that meaning is a private gloss laid over neutral sensation. Meaning is in the relation between the animal and the world, which makes it shareable [1].
- Controlled, artificial displays as the model of seeing. A flat picture and a solid scene are different problems, and he kept them apart [1].

## Decisions to study
1. **The visual cliff (E. J. Gibson and Walk).** New crawlers were found to be sensitive to depth at an edge. The cue was the shear of texture, made by their own movement, and it was perceived as the chance of falling. Lesson: the edge was seen as "falling", not as a pattern of lines. Meaning is in the percept [1].
2. **Film for pilot testing (1940s).** Moving displays gave results that static tests missed. Lesson: test with motion and task, not with still pictures [1].
3. **The looming study (Schiff, Caviness, Gibson).** An expanding shape is seen as something about to hit. Lesson: motion carries meaning, and growth in size is a danger cue [1].
4. **The occluding edge (Gibson, Kaplan, Reynolds, Wheeler).** When texture is deleted at a moving edge, one surface is seen to slide over another, and the hidden one is still there. Lesson: a sheet that slides over a screen reads as "the screen is still beneath" [1].
5. **Norman's change of the word (1988, 2008, 2013).** Norman put "perceived" in front of affordance, then said to drop the word for screens and use "signifier" [4][5]. Lesson: if a word means three things, name each thing.
6. **Gaver's three kinds.** An affordance can be perceivable, hidden or false. A placebo button is a false one [3]. Lesson: a UI can lie by offering what is not there, or hide what is.

## Techniques and numbers
- Norman's split: affordances say which actions are possible. Signifiers say where the action should take place. "We need both" [3].
- On a screen every pixel "affords" clicking. The only question is whether the user perceives that clicking there is useful [4].
- Norman's four ways to tell a new user what to do on screen: follow convention, use words, use metaphor, keep a coherent conceptual model [4]. He judges metaphor to be more harmful than useful and says unfamiliar conventions fail [4].
- Words are read faster than icons, and words with icons are read faster still. Single-word labels fail for many people, because everyone has a favourite word [4].
- Social signifiers: a scroll bar shows length and position. A bookmark shows pages left. "Edit wear" and "read wear" marks (Hill, Hollan, Wroblewski, McCandless, 1992) show where others have worked [5].
- A scroll bar is a convention. In early systems dragging down moved the text down. The "outside-in" rule won, and reversing it now would confuse [4].

## Rules for screen UI (Loupe's reading)
1. Describe each control as a relation with a person. Name the body and the context: glove, vibration, one thumb, bright sun. Check: test every target in the worst real context, not on a desk.
2. Give every action a perceivable signifier: shape, label, place or motion. Check: show the screen for 5 seconds with no hover and ask people to point at what they can act on [4][5].
3. Do not fake it. No flat text styled as a button and no raised card that does nothing. Check: list items that look pressable. Each one must do something [3].
4. Do not hide it. A swipe, long press or drag needs a visible hint at first use. Check: ask a new user to do the task with no coaching [3].
5. Prefer the convention to the invention. Use the platform scroll, back and close forms. Check: a user who has never seen the app finds navigation in 10 seconds [4].
6. Use words with icons. Check: no icon-only control except those with a universal meaning, and test the rest [4].
7. Show traces of use and state: visited, read, unread, progress, position. Check: a returning user can tell what changed without being told [5].
8. Keep motion truthful. Slide in the direction of travel, and let a covered layer look present below. Check: reverse each transition mentally. It must read as the exact opposite (inference from the occluding-edge studies [1]).
9. Make dangerous actions look different from safe ones. Some affordances are bad for you [4]. Check: delete and confirm differ in position and weight.
10. Let the perceiver explore, but never make a glance depend on it. On a glanceable display show the answer without a search or scroll [1] (this is a translation, not Gibson's claim).

## Tensions
- Norman uses "affordance" for what the user perceives. Gibson used it for what exists, seen or not. Norman admits the confusion is partly his fault [3][4].
- Gibson held that perception is direct. Healey's summary of modern vision science says vision builds short-lived models for the task at hand, and that what we see depends on goals and expectations [6]. The two views agree that perception is for action and not a camera. They disagree on inference.
- Gibson's world has ground, edges, objects and light. A screen has none of these by nature. Every affordance on a flat display is a drawing or a convention [4].
- Skeuomorphic design tried to carry real affordances to pixels. Norman warns that metaphor can be taken too literally [4].
- Kahneman's two systems are inference models of mind. Gibson would call much of that talk unneeded (inference, unverified).

## Go deeper
- Norman, "Affordances and Design": https://jnd.org/affordances-and-design/ . Short and clear on real versus perceived.
- Norman, "Signifiers, not affordances" (Interactions, 2008): https://jnd.org/signifiers-not-affordances/ . Why the word was dropped, and what replaces it.
- Gibson, The Ecological Approach to Visual Perception (1979), chapters on affordances. A copyrighted book. I did not read it.
- Gibson, "The Theory of Affordances" (1977), in Shaw and Bransford. I could not read a legal copy.
- Gaver, "Technology affordances" (CHI 1991). The source of perceivable, hidden and false. I only have the summary on Wikipedia.

## Sources
1. Heft, H., James Jerome Gibson, New Dictionary of Scientific Biography (via Encyclopedia.com). https://www.encyclopedia.com/people/medicine/psychology-and-psychiatry-biographies/james-jerome-gibson . Secondary, read in full.
2. Wikipedia, James J. Gibson. https://en.wikipedia.org/wiki/James_J._Gibson . Secondary.
3. Wikipedia, Affordance. https://en.wikipedia.org/wiki/Affordance . Secondary, used for the quoted definition, Norman's later view and Gaver's three kinds.
4. Norman, D., Affordances and Design. https://jnd.org/affordances-and-design/ . Primary.
5. Norman, D. (2008), Signifiers, not affordances, ACM Interactions 15(6). https://jnd.org/signifiers-not-affordances/ . Primary.
6. Healey, C., Perception in Visualization. https://www.csc2.ncsu.edu/faculty/healey/PP/ . Secondary.
