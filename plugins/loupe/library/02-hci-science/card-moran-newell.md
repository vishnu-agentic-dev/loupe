# Card, Moran and Newell
Who: Stuart Card, Thomas Moran and Allen Newell, authors of *The Psychology of Human-Computer Interaction* (1983). Where: Xerox PARC (Palo Alto) and Carnegie Mellon (Pittsburgh), USA, from 1974.
Why they matter for screen UI: they made interface speed something you can calculate before you build. Their keystroke-level model (KLM) adds up small actions to predict task time. Their model human processor (MHP) gives cycle times and memory limits for perception, thought and movement.

Contents: Life and influences, What they believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.

## Life and influences
- **Allen Newell** (1927 to 1992). Born in San Francisco, son of a Stanford radiologist. Physics degree at Stanford in 1949. Then RAND, where he studied how air-defence crews used radar screens. In 1954 a talk by Oliver Selfridge on a pattern-learning program changed his plan: he decided to study the mind by simulating it. With Herbert Simon and Cliff Shaw he built the Logic Theorist (1956) and the General Problem Solver (1957). Turing Award 1975 with Simon [5][8].
- **Stuart Card** (born 1943). Physics degree at Oberlin 1966. Psychology PhD at Carnegie Mellon in 1978 under Newell. At PARC from 1974, later head of the user interface research group. CHI Lifetime Achievement Award 2000. Later work: information visualisation and information foraging with Peter Pirolli [6][7].
- **Thomas Moran.** Moran was a PARC colleague of Card (a student link to Newell is unverified). At PARC, then IBM Almaden. Founded the journal *Human-Computer Interaction*. SIGCHI Lifetime Achievement Award 2004 [12].
- When PARC opened in 1970, Newell proposed a project to apply psychological theory to interface design. From 1974 he worked with Card and Moran to gather psychology data, look for regularities (such as Fitts's law and the power law of practice), build an engineering-level model of routine skill (the MHP) and a method (GOMS). The result was the 1983 book [5].
- Newell called this work a "diversion" from his main goal of a unified theory of mind. Simon says it still pushed him toward the Soar architecture [5].

## What they believed
1. A designer should be able to predict how long a task takes before building it. Theory can sit inside a tool, so that "the effect of the theory comes through, whether he or she understands the theory or not" (Newell and Card, 1985) [9].
2. Theories are most useful as "tools for thought". Analysing a problem's key constraints (for example Fitts's index of difficulty) points to the good parts of the design space [9].
3. A skilled user's routine work can be broken into goals, operators, methods and selection rules. This is GOMS [2].
4. Most routine task time is split between three slow things: mental acts, mouse moves and switching hands. Key presses are fast [1].
5. The human is an information processor with parameters: cycle times, memory sizes, decay times. These are ranges, not single numbers [4].
6. Use the best-fit simple number. They replaced a full Fitts's law calculation with one constant (1.1 s per point) because it fit their range of tasks [9].
7. Science of the user must be empirical. Newell and Simon wrote that each new machine or program "is an experiment" [8].

## How they worked
- They took their raw data from lab studies of real devices. Card, English and Burr (1978) compared mouse, joystick, step keys and text keys on a text-selection task. The mouse won. This study fed Xerox's decision to ship a mouse [6][9].
- They fitted regression lines to the data and kept the numbers that generalised.
- They treated an interface as a task script. List the keystroke-level actions, add the operator times, and read the total [1].
- Card moved from models to visual tools (Information Visualizer, Rooms) and then to information foraging [7].
- PARC mixed methods. The anthropologist Lucy Suchman and the computer scientist Austin Henderson filmed Newell and the linguist Ron Kaplan failing to make double-sided copies on a new Xerox copier. The film was shown to Xerox managers in 1982. One manager said the subjects must have come "off the loading dock", and the film answered him [10].

## What they refused
- Interface design by taste or by one-off comparison tests alone. Newell and Card said a theory in a tool beats running experiments on alternatives [9].
- Modelling novices, errors and learning in the first tool. KLM predicts only expert, error-free, routine tasks, and only time [3].
- Treating "think time" as zero. The M operator puts a price on every decision and search [1].
- Over-precision. Kieras says consistent placement of mental operators matters more than exact placement [1].

## Decisions to study
1. **The 1.1 s point.** KLM does not use a Fitts calculation. It uses P = 1.1 s, derived from the 1978 mouse data. Lesson: simple constants win in design meetings [9].
2. **The mouse study (1978).** Mouse: MT = 1030 + 96 ID ms, throughput 10.4 bits/s. Joystick: 990 + 220 ID, 4.5 bits/s. Mean time: mouse 1660 ms, joystick 1830, text keys 2260, step keys 2510. Error rate 5 percent (mouse) to 13 percent (step keys). The mouse had the longest homing time (360 ms) and still won [9]. Lesson: a device is judged by whole-task time.
3. **The delete command example.** Kieras works through adding a Delete command to the Mac Finder. Drag-to-trash costs 3.5 s. A new menu route costs 4.8 s. A keyboard shortcut costs 2.66 s. A hidden trash can changes the answer. Lesson: KLM tells you what to find out, not only the answer [1].
4. **GOMS on a text editor (CMN-GOMS).** Goals like EDIT-MANUSCRIPT break into unit tasks, then methods like MOVE-TEXT. Lesson: the structure of tasks matters as much as the times [2].
5. **The copier film (shown 1982).** Two experts failed with a new copier. The company then replaced error codes on flip cards with a picture of the fault. Average jam-clearing time fell from 28 minutes to under one minute [10]. Lesson: expert failure is design data.

## Techniques and numbers
KLM operators (Kieras's summary of the 1983 book) [1][3]:
- K, keystroke: 0.12 s expert typist, 0.20 s average skilled, 0.28 s average non-secretarial (the design point), 1.2 s worst.
- P, point with mouse: 1.1 s (range 0.8 to 1.5). B, button press or release: 0.1 s. BB, click: 0.2 s.
- H, home hand between keyboard and mouse: 0.4 s.
- M, mental act: 1.2 s in Kieras's guide (the 1983 book says 1.35 s; range 0.6 to 1.35). W (R in the book), wait for the system: only the time the user cannot overlap with thinking.
Method [1]:
1. Pick realistic tasks. 2. Write the best method. 3. List the physical operators. 4. Insert Ms. 5. Add the times. 6. Compare designs.
Where to put an M [1][3]: start of a task, a strategy choice, retrieving a chunk from memory, finding something on screen, thinking of a parameter, checking a result. Delete an M when the next action is fully anticipated, or inside a chunk such as a command name.
Heuristics [1]:
- The number of Ms matters more than where they sit. Be consistent across designs.
- Run it for novices and experts. Novices verify every step. In Kieras's example the same drag-to-trash took 11.9 s for a new user and 5.9 s for an expert.
- Yellow pad rule: if designs need different kinds of thinking, remove the thinking and compare only the actions.
MHP parameters (means, with ranges) [4]: eye movement 230 ms (70 to 700); perceptual cycle 100 ms (50 to 200); cognitive cycle 70 ms (25 to 170); motor cycle 70 ms (30 to 100); visual image half-life 200 ms; auditory image half-life 1,500 ms; working memory 7 effective chunks (5 to 9) or 3 pure chunks (2.5 to 4.2); working-memory half-life 7 s (5 to 226); one chunk 73 s. Recall probability falls as e to the minus K times t [4].
KLM on the web (Sauro's estimates quoted on Wikipedia) [3]: click link or button 3.73 s; pull-down list 3.04 s; date picker 6.81 s; typing in a text field 2.32 s; scrolling 3.96 s. Treat as rough.
Limits [2][3]: skilled users only, no errors, no learning, no fatigue, no account of functionality.

## Rules for screen UI (Loupe's reading)
1. Count the steps before building. Check: write the K, P, H, M list for the top three tasks; compare designs by total time, not by feel.
2. Remove the Ms. Check: each screen answers "what do I do next" without a search or a recall; no step needs a remembered code or name.
3. Remove the H and the P first. Check: the common path needs no hand switch and no long pointer move.
4. Make frequent tasks short enough to chunk. Check: the most frequent task has a fixed sequence of the same steps each time.
5. Offer a fast path for experts that does not hide the slow path. Check: shortcut or direct gesture exists, and menus still show it.
6. Do not make users verify what the screen already shows. Check: each action has visible, unambiguous feedback so that no extra "did it work" step is needed.
7. Test with novices and experts. Check: two timings per task, with the gap reported.
8. Compare designs on equal thinking. Check: if designs need different mental work, compare action counts with the thinking removed, then test the thinking separately.
9. Budget perception in tens to hundreds of ms. Check: no animation or transition hides information the user needs inside about 100 ms of an action.
10. Keep short-term memory out of the loop. Check: values needed in step 3 stay visible in step 3. Do not rely on a user holding more than about three items.

## Tensions
- KLM times come from 1970s keyboards and mice. The pointing constant (1.1 s) is not a touch or glance value. Touch models exist (the Touch Level Model adds tap, swipe, pinch, zoom, distraction) but need fresh calibration [2].
- Expert-only prediction misses first-use and error cost. Shneiderman and Norman care about first use and errors [1][3].
- The MHP treats the mind as a box with fixed cycle times. Suchman and Winograd argue that action depends on the situation, not on plans inside a head. Simon, Newell's partner, answered Suchman directly (see suchman-winograd).
- Weiser's calm computing targets a user who is not looking. KLM assumes a user who is.
- Kieras warns that KLM cannot decide design questions alone. It sorts them [1].

## Go deeper
- Kieras, "Using the Keystroke-Level Model to Estimate Execution Times," a worked guide: https://web.eecs.umich.edu/~kieras/docs/GOMS/KLM.pdf
- Simon, "Allen Newell 1927 to 1992," Biographical Memoir of the National Academy of Sciences: https://www.nasonline.org/wp-content/uploads/2024/06/newell-allen.pdf
- MacKenzie, "Fitts' law as a research and design tool in HCI" (1992), for the mouse study in context: https://www.yorku.ca/mack/hci1992.html
- Card, Moran and Newell, *The Psychology of Human-Computer Interaction* (1983). Not free to read online. I did not read it.
- Stuart Card oral history (Charles Babbage Institute, 2020): listed on his Wikipedia page. The archive blocked me, so I did not read it.

## Sources
1. Kieras, "Using the Keystroke-Level Model to Estimate Execution Times," 2001. https://web.eecs.umich.edu/~kieras/docs/GOMS/KLM.pdf (secondary, written by an expert in the field; it restates the 1983 book).
2. Wikipedia, GOMS. https://en.wikipedia.org/wiki/GOMS (secondary).
3. Wikipedia, Keystroke-level model. https://en.wikipedia.org/wiki/Keystroke-level_model (secondary).
4. Wikipedia, Human processor model. https://en.wikipedia.org/wiki/Human_processor_model (secondary).
5. Simon, "Allen Newell," NAS Biographical Memoir, 1997. https://www.nasonline.org/wp-content/uploads/2024/06/newell-allen.pdf (primary for Simon's words, secondary for Newell).
6. Wikipedia, Stuart Card. https://en.wikipedia.org/wiki/Stuart_Card (secondary).
7. Computer History Museum, Stuart Card biography. http://www.computerhistory.org/events/bio/Stuart,Card (secondary).
8. Wikiquote, Allen Newell (quotes from the 1975 Turing lecture). https://en.wikiquote.org/wiki/Allen_Newell (secondary).
9. MacKenzie, "Fitts' law as a research and design tool in HCI," 1992. https://www.yorku.ca/mack/hci1992.html (secondary; it quotes Card, English and Burr 1978 and Newell and Card 1985).
10. MIT Technology Review, "Field Work in the Tribal Office," 1998. https://www.technologyreview.com/1998/05/01/41585/field-work-in-the-tribal-office/ (secondary).
11. Wikipedia, Allen Newell. https://en.wikipedia.org/wiki/Allen_Newell (secondary; dates).
12. Wikipedia, Thomas P. Moran. https://en.wikipedia.org/wiki/Thomas_P._Moran (secondary).
