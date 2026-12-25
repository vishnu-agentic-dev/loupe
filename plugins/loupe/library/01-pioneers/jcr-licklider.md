# J. C. R. Licklider
Who: American psychologist and computer scientist, author of "Man-Computer Symbiosis" (1960), and the ARPA office head who funded interactive computing. Where: United States, 1915 to 1990. Why they matter for screen UI: he set the split of work between person and machine (people set goals and judge, machines do the clerical work) and asked for tools that work at the speed of thought.

Contents: Life and influences, What they believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.

## Life and influences
- Born 11 March 1915 in St. Louis, son of a Baptist minister. He took a triple major in physics, mathematics and psychology at Washington University, then a doctorate in psychoacoustics at Rochester (1942) [3].
- He worked at Harvard's Psycho-Acoustic Laboratory (1943 to 1950), then at MIT from 1950. At MIT he was the human-factors lead on SAGE, the air-defence system where an operator watched a screen and chose a response. This showed him a computer that worked in real time [3][4].
- In 1957 he left MIT for Bolt, Beranek and Newman (BBN). He got a PDP-1 there, an interactive machine with a display, and BBN built a time-sharing system [3][5]. He learned of time-sharing from Christopher Strachey in 1959 [3].
- He was the first head of the ARPA Information Processing Techniques Office (IPTO), from October 1962 to July 1964. He funded Project MAC at MIT, time-sharing work elsewhere, and Engelbart's lab [3][6]. Engelbart says Licklider steered money to him despite doubts in ARPA about talent in Palo Alto [6].
- Ivan Sutherland replaced him at IPTO in 1964 [3]. Sutherland says Licklider taught him to handle an unfamiliar topic by making lists of things to say [7].
- He was known as "Lick", and as modest, often letting others take the credit [4]. He died in 1990 [3].

## What they believed
1. The right model is symbiosis, two unlike partners living together. He used the fig tree and the fig wasp as the image [1].
2. It is not "mechanically extended man", where the human supplies everything and the machine is a longer arm. It is also not full automation, which leaves humans only the parts nobody could automate [1].
3. For a long interim, the best results come from people and computers working in close partnership. He guessed 15 years to use it, and added that the 15 "may be 10 or 500" [1].
4. Computers must enter the formulative stage of thinking, not only run problems that are already stated. Poincare's line fits: the hard part is "what is the question" [1].
5. They must also work in real time. A battle plan that takes a day to program and a week to run is useless [1].
6. Most "thinking" time is clerical. He logged his own work and found about 85 percent went on getting into a position to think. His choices of what to try were set by clerical ease, not by thought [1].
7. People set goals, make hypotheses, choose criteria and judge results. Machines do routine work, build models from hypotheses, test them, plot and transform data. Machine diagnosis and pattern matching should take "a clearly secondary status" [1].
8. People think in goals; machines are told courses. He wanted interfaces where you state the goal and the machine finds the steps [1].
9. Machines must share time among many users, so a network of "thinking centers" would serve libraries, memory and symbiotic tools [1].
10. Standards help only where they make learning transfer between systems. Do not force rigid rules on everything [2].

## How they worked
- He measured himself. In 1957 he tracked one working period as his own subject, and the result drove the 1960 paper [1][5].
- He wrote from the user's seat. In the 1963 memo he describes sitting at a console with a display, light pen and typewriter, and asks what he would want to do, then works back to the system [2].
- He admitted when he lacked a plan. The memo says its purpose is felt "intuitively" and not seen in clear structure [2].
- He acted as a funder and connector, not as a builder. He wrote the vision, then paid labs that shared it [3][6].
- He listed prerequisites honestly: time-sharing, memory, memory organisation, languages, input and output [1].

## What they refused
- Argument with AI enthusiasts. He conceded that machines alone may dominate thinking in the distant future, and aimed at the interim [1].
- Batch processing as the only way to use computers [1].
- A typewriter as the only interface. He said available input and output offered nothing better than an electric typewriter, and nothing near pencil and doodle pad or chalk and blackboard [1].
- Storing all papers in machine memory. He wanted books kept; they are "among the most beautifully engineered" things there are [1].
- One central rigid standard for all languages across the network [2].

## Decisions to study
- The self-study of 1957. A small log of where time goes gave a strong design brief. Lesson: measure the person's day before designing the tool [1].
- The division of labour in section 4 of the 1960 paper. It reads as a spec: what the human does, what the machine does [1].
- The "desk-surface display": human and computer draw graphs and write equations on the same surface. The machine reads hand-drawn symbols and posts the clean character at the same spot [1].
- The shared wall display plus personal control units, because teams working from one common situation display did better than teams at separate consoles [1].
- The 1963 "Intergalactic Computer Network" memo. It treats the network as the user's resource and asks who depends on whom [2].
- Funding Engelbart and Project MAC on the strength of the framework, not a finished product [3][6].

## Techniques and numbers
- Time-and-motion study of your own thinking work. Result: about 85 percent preparation, a few seconds of decision [1].
- Human versus machine channels. Humans are slow and noisy but parallel and flexible, using 20 to 60 elementary symbols in redundant language. Machines are fast and exact, doing one or a few operations at a time, using two symbols [1].
- Speech vocabulary: about 2,000 words (about 1,000 basic English and 1,000 technical) for real-time symbiosis. Digits alone were already recognised about 98 percent of the time in the late 1950s [1].
- Retrieval by name and by pattern, much faster than serial search; he described trie memory as an example [1].
- Instruction style: goals for people, courses for machines. Wiener's image: a traveller bound for Los Angeles keeps reducing the distance, and does not plan every turn [1].
- Scenario method: write a first-person day at the console, then list what the system needs [2].

## Rules for screen UI (Loupe's reading)
1. Ask for goals, not steps. Check: for each main task, the user can state the outcome in one input (words, a sketch, a target) and the steps appear as editable defaults.
2. Split work on purpose. Check: list the steps in a task. Mark each as judgment (goal, criterion, final choice) or clerical (search, calculate, format). No clerical step stays manual without a reason.
3. Keep the thinking loop live. Check: the user sees a first useful result before they finish the next thought, and no step in the loop is a batch job.
4. Take rough input, return clean output in the same place. Check: a quick sketch, spoken phrase or typed fragment produces a tidy version at the spot where the user put it, with the original kept for undo.
5. Mark machine guesses as guesses. Check: every automated suggestion is labelled, can be accepted or rejected in one action, and changes nothing until accepted.
6. Turn a static rule into a live model. Check: change any parameter and see the result update at once, not on a separate "run" step.
7. Give teams one shared view for shared facts and personal controls for the rest. Check: a shared state screen exists, and each person's changes to their own view do not move the shared one.
8. Use voice only where hands or eyes are busy, and keep the vocabulary small. Check: voice commands are a short fixed list (tens, not thousands) with spoken or visual confirmation; anything open-ended uses another channel.
9. Observe your own use first. Check: before the design, someone logs a real working hour and the design brief names the largest clerical cost.

## Tensions
- Symbiosis versus augmentation. Engelbart extends a person with tools and a trained method [see engelbart file]. Licklider describes a partner with different strengths. Both want the person in charge of goals.
- His list of machine strengths aged. He gave machines a "clearly secondary" role in pattern matching. Current machine learning is strong there. The design stance (human sets goals and judges) still holds, but the safe line has moved.
- Goal-based control fails when the goal is vague. Without a view of the machine's plan, a person cannot tell if the guess matches the goal. Show the plan, as Norman asks for visible state.
- Voice: he is careful. Engineers who use computers doubt it is wanted, and speech people doubt it is possible [1]. A moving-vehicle display is the strong case he names, short decisions under time pressure, but only with a small vocabulary.

## Go deeper
- "Man-Computer Symbiosis" (1960), 8 pages and plain to read: https://groups.csail.mit.edu/medg/people/psz/Licklider.html
- "Memorandum for Members and Affiliates of the Intergalactic Computer Network" (1963): https://www.kurzweilai.net/memorandum-for-members-and-affiliates-of-the-intergalactic-computer-network
- Licklider and Taylor, "The Computer as a Communication Device" (1968). Not opened here: the copy at memex.org was an image-only PDF.
- Engelbart Institute, "A Lifetime Pursuit", for how Licklider's funding reached Engelbart: https://www.dougengelbart.org/content/view/183/
- Waldrop, "The Dream Machine", a biography. Not read here; cited by the sources below [4].

## Sources
1. J. C. R. Licklider, "Man-Computer Symbiosis", IRE Transactions on Human Factors in Electronics, March 1960 (MIT copy). Primary. Read about 85 percent; the closing section on speech was read only in part. https://groups.csail.mit.edu/medg/people/psz/Licklider.html
2. J. C. R. Licklider, memorandum to the Intergalactic Computer Network, 23 April 1963 (KurzweilAI copy). Primary. Read the first half. https://www.kurzweilai.net/memorandum-for-members-and-affiliates-of-the-intergalactic-computer-network
3. Wikipedia, "J. C. R. Licklider". Secondary. https://en.wikipedia.org/wiki/J._C._R._Licklider
4. Internet Pioneers, "J.C.R. Licklider" (ibiblio). Secondary. http://www.ibiblio.org/pioneers/licklider.html
5. Living Internet, "J.C.R. Licklider". Secondary. http://www.livinginternet.com/i/ii_licklider.htm
6. Doug Engelbart Institute, "A Lifetime Pursuit" by Christina Engelbart. Secondary. https://www.dougengelbart.org/content/view/183/
7. Ivan Sutherland, "Technology and Courage" (Sun Labs, 1996). Primary. http://cseweb.ucsd.edu/~wgg/smli_ps-1.pdf
