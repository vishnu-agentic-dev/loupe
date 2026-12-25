# Working memory: Miller's seven and Cowan's four
Who: George A. Miller (Harvard, 1956), who wrote "The Magical Number Seven, Plus or Minus Two", and Nelson Cowan (University of Missouri, 2001 and 2010), who argued the true limit is about four. Where: USA, 1955 to 2010. Why they matter for screen UI: every designer quotes "7 plus or minus 2", usually for the wrong thing. The real lesson is about chunks, recognition, and not asking people to carry things between screens.

Contents: Life and influences, What they believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.

## Life and influences
- Miller's paper was first an invited address to the Eastern Psychological Association in Philadelphia on 15 April 1955. It was supported by the Harvard Psycho-Acoustic Laboratory and the US Navy's Office of Naval Research. It appeared in Psychological Review in 1956 [1]. Miller was a Harvard psychologist (later years and career details: unverified).
- The paper took ideas from information theory, which had reached psychology a few years earlier. It reads as a personal tale: "I have been persecuted by an integer" [1].
- The term "short-term store" came later. Atkinson and Shiffrin used "short-term store" in 1968. Baddeley and Hitch showed in 1974 that one module could not explain all short-term memory, and put a central executive over a phonological loop and a visuospatial scratchpad [6].
- Kahneman's Attention and Effort (1973) treated attention as a limited resource. He measured mental effort by pupil size while people held and repeated digits [8].
- Nelson Cowan, at the University of Missouri, published "The magical number 4 in short-term memory" (Behavioral and Brain Sciences, 2001) and "The Magical Mystery Four" (Current Directions in Psychological Science, 2010) [2][3].
- Design writers use the topic widely. Nielsen wrote on it in 2009, and Few and Johnson explain it in their texts [4][5][7].

## What they believed
1. Miller found three different limits that all happen to be near seven. They are the span of absolute judgment (how many categories of one stimulus we can name without error), the span of attention (how many objects we see at a glance) and the span of immediate memory (how many items we recall). He insisted they are different things [1].
2. For one-dimension stimuli, about 2.5 bits is the limit. That is about six equally likely categories. In his tone test, people never confused 2 or 3 tones and made many mistakes with 14 [1].
3. Memory span is set by the number of chunks, not by bits. The span stays nearly the same when items carry more information: about nine binary digits, about seven decimal digits, about five monosyllabic words [1].
4. A chunk is a familiar unit built by learning. We cannot define it exactly. Five random words could "just as appropriately" be called 15 phonemes [1].
5. Recoding raises capacity: group items, give the group a name, and remember the name. Language is "the very lifeblood of the thought processes" [1].
6. Miller ended by withholding judgment on the sevens. He suspected a "pernicious, Pythagorean coincidence" [1].
7. Cowan agrees the number was "a rough estimate and a rhetorical device". When chunking, rehearsal and long-term help are blocked, the limit is a central store of about four chunks, or 3 to 5 for young adults [2][3].
8. Cowan links the limit to the focus of attention [2].
9. Johnson takes the same view for design: short-term memory is whatever is in the spotlights of attention, and there are four spotlights [4].

## How they worked
- Miller combined several old results from different labs and put them on one scale, the bit. He plotted transmitted information against input information and looked for a flat ceiling [1].
- He tested his own idea against data. His first thought, that memory span is a constant number of bits, failed against Hayes's and Pollack's experiments. He said so [1].
- He used a demonstration. Sidney Smith taught people to recode binary digits as octal digits. The recoding raised the span [1].
- Cowan set strict rules for when a capacity estimate is clean: stop chunking, stop rehearsal, stop long-term help and stop sensory memory refills [2].

## What they refused
- The idea that all three "sevens" share one cause [1].
- A false clean law. Miller refused to name the sevens a law of nature [1].
- Counting items when chunks are unknown. Cowan calls those "compound" estimates and does not trust them [2].
- The shortcut of reading the limit as a rule for the size of menus. Nielsen calls it a "common misconception" [5].

## Decisions to study
1. **The tone experiment.** Many tones, a numeral for each. Perfect up to 3 tones, weak at 5 or more. Lesson: absolute labelling of one dimension tops out near 6 categories. This is the real basis for limiting coded colours and levels [1].
2. **The binary-to-octal recoding.** Eighteen binary digits cannot be recalled. Six octal digits can. One trained man held about 40 binary digits. Lesson: a good name or group beats a long raw string [1].
3. **Hayes and Pollack.** The constant-bits theory failed, and the chunk idea won. Lesson: count units, not data size [1].
4. **Cowan's four conditions.** Four set-ups in which chunks can be seen and the limit observed. Lesson: any "seven" claim should say what blocked chunking [2].
5. **Johnson's rewrite.** "The magical number seven, plus or minus two, is really four, plus or minus one." He adds that capacity may be measured in features of an object, so a detailed face uses more than a simple one [4].
6. **Nielsen's examples.** Do not turn short-term memory into a rule for 7-item menus. Use it for response times, visited-link colour, comparison views and coupon codes [5].

## Techniques and numbers
- Span of absolute judgment: about 6 or 7 categories for one dimension, 2.5 bits. Adding dimensions with crude yes-no judgments lifts it to at least 150 [1].
- Span of attention: about 6 objects at a glance (Miller's figure for counting dots) [1].
- Span of immediate memory: about 7 chunks in 1956, 3 to 5 chunks in Cowan's work, "four plus or minus one" in Johnson [1][2][3][4].
- A digit is 3.3 bits and a random word about 10 bits. A "constant bits" model would give only 2 or 3 words. Real memory holds about 5 [1].
- Information held in short-term memory fades in about 20 seconds (Nielsen) [5].
- Individual differences are large. The top 25 percent of users are 2.4 times better than the bottom 25 percent at complex tasks (Nielsen) [5].
- Few says short-term memory holds "three to seven chunks" and limits a graph to 7 coded components, and safer 5. His example of nine coloured lines forces the reader to flip between legend and lines [7].
- Johnson's second figure: recognition needs no search. A seen thing re-triggers the same neural pattern, so showing options beats asking for recall [4].
- Reaction times from Johnson: the startle reflex takes about 0.08 s. A conscious click on a seen button takes about 0.7 s [4].

## Rules for screen UI (Loupe's reading)
1. Do not size menus, tabs or bullet lists by "7 plus or minus 2". A menu is read, not memorised. Check: if a list is long, test whether people find items by scanning. Do not cut it to seven [5].
2. Never make people carry a value from one screen to the next. Check: write each task as steps. At each step list what the user must remember. Aim for at most 3 or 4, and put the rest on the screen [3][4].
3. Keep the thing being decided and the thing needed to decide it in view together. Check: comparison tasks have the options side by side, with the differences highlighted [5].
4. Let the machine hold the code. Use links, autofill and one-tap passes in place of codes to type. Check: no field asks the user to type a value they saw on another screen [5].
5. Code with few categories. Use no more than 4 or 5 colours or levels that need a legend lookup. Check: cover the legend and ask someone to read the meanings. If they cannot, cut categories (Few says 5, Cowan's limit is 4) [3][7].
6. Group long strings. Use blocks of 3 or 4 characters and give each block a meaning where you can. Check: read a code aloud in the chunks that are shown [1].
7. Keep context in view. Show the selected item, the filter in force and the step number. Check: after a 10 second interruption a user can say where they are [5].
8. Protect the spotlight. Do not move focus, open dialogs or play sounds without need. When attention moves, what it lit is lost. Check: a notification during a task never hides the task state, and the state is kept when it closes [4].
9. Prefer recognition to recall. Show the options. Check: no task needs a typed command from memory unless the user is an expert and a menu is also available [4].
10. For a glance display, show one main value and at most 3 other values. This is an inference from the 4 chunk limit and the glance span, not a rule from the papers. Check: a user can say what the display shows after a 1 second look.

## Tensions
- Miller (about 7, in 1956) and Cowan (about 4, in 2001) look opposed. Cowan's claim is narrower: the limit applies when chunking is blocked. Both agree the number of chunks matters more than the bits [1][2].
- Nielsen in 2009 still says "about 7 chunks". Johnson says four [4][5]. Pick the lower number when you design.
- "Chunk" is not defined. A skilled user turns a long string into one chunk. A novice cannot. Expert tools and novice tools have different limits [1].
- Johnson also says short-term and long-term memory are not separate stores, but one memory seen at two time scales [4]. The box model in many slide decks is old [6].
- Hick and Fitts (in the 02-hci-science field) give timing laws for choosing and aiming. Working memory limits how much you can hold while you choose. They cover different ground.
- A minimal screen helps working memory only if the user can see the needed things. Hiding data behind a tap can force recall and raise the load.

## Go deeper
- Miller (1956), full text: https://psychclassics.yorku.ca/Miller/ . Lively, short, and often misread. The sections on chunking and recoding are the useful ones.
- Cowan (2001), abstract and article page: https://www.cambridge.org/core/journals/behavioral-and-brain-sciences/article/magical-number-4-in-shortterm-memory-a-reconsideration-of-mental-storage-capacity/44023F1147D4A1D44BDC0AD226838496 . The full text was not available to me.
- Cowan (2010), "The Magical Mystery Four", doi 10.1177/0963721409359277. A short review. I read the abstract.
- Johnson, "Updating Our Understanding of Perception and Cognition, Part II": https://www.uxmatters.com/mt/archives/2010/08/updating-our-understanding-of-perception-and-cognition-part-ii.php . Plain design advice on the four spotlights.
- Nielsen, "Short-Term Memory and Web Usability": https://www.nngroup.com/articles/short-term-memory-and-web-usability/ . A short list of design consequences.

## Sources
1. Miller, G. A. (1956), The Magical Number Seven, Plus or Minus Two. https://psychclassics.yorku.ca/Miller/ . Primary, read in full.
2. Cowan, N. (2001), The magical number 4 in short-term memory, abstract, Cambridge Core. https://www.cambridge.org/core/journals/behavioral-and-brain-sciences/article/magical-number-4-in-shortterm-memory-a-reconsideration-of-mental-storage-capacity/44023F1147D4A1D44BDC0AD226838496 . Primary (abstract only).
3. Cowan, N. (2010), The Magical Mystery Four, abstract via Crossref. https://api.crossref.org/works/10.1177/0963721409359277 . Primary (abstract only).
4. Johnson, J. (2010), Updating Our Understanding of Perception and Cognition, Part II, UXmatters. https://www.uxmatters.com/mt/archives/2010/08/updating-our-understanding-of-perception-and-cognition-part-ii.php . Primary for Johnson.
5. Nielsen, J. (2009), Short-Term Memory and Web Usability, NN/g. https://www.nngroup.com/articles/short-term-memory-and-web-usability/ . Primary for Nielsen.
6. Wikipedia, Working memory. https://en.wikipedia.org/wiki/Working_memory . Secondary.
7. Few, S. (2004), Tapping the Power of Visual Perception, Perceptual Edge. https://www.perceptualedge.com/articles/ie/visual_perception.pdf . Primary for Few.
8. Kahneman, D., Biographical, Nobel Prize. https://www.nobelprize.org/prizes/economic-sciences/2002/kahneman/biographical/ . Primary.
