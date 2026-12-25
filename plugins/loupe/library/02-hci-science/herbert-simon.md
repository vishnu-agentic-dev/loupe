# Herbert Simon
Who: Herbert A. Simon (1916 to 2001), political scientist, economist, psychologist and AI pioneer. Nobel Prize in Economics 1978, Turing Award 1975 (with Allen Newell). Where: USA (Milwaukee, Chicago, then Carnegie Mellon in Pittsburgh from 1949).
Why they matter for screen UI: Simon explains why good design settles for "good enough", why attention is the scarce resource, why complex things must be built in stable modules, and why design is the search for a working fit between a person and a setting.

Contents: Life and influences, What they believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.

## Life and influences
- Born in Milwaukee on 15 June 1916. His father was an electrical engineer and inventor from Germany, his mother a pianist. An uncle, Harold Merkel, had studied economics, and his books led Simon to the social sciences. High-school debate pushed him to study economics [1].
- University of Chicago from 1933. Mentors: the economist Henry Schultz, the logician Rudolf Carnap, Nicholas Rashevsky in mathematical biology, and political scientists Harold Lasswell and Charles Merriam. He also studied physics "to gain an intimate knowledge of what a 'hard' science was like" [1].
- His first jobs were studies of city administration. He took his doctoral exams by mail while running a research group at Berkeley (1939 to 1942) [1].
- In 1949 he moved to Carnegie Tech's new business school. He met Allen Newell at RAND in 1952. About 1954 they decided the right way to study problem solving was to simulate it by computer. In 1956 they ran a "thinking machine" (the Logic Theorist) [1][2][5].
- He kept two lives. One was economics and organisations (*Administrative Behavior*, 1947). The other was cognitive science and AI. Both asked how limited minds make decisions [1][2].
- He shaped Newell (and, through him, Card and Moran). Weiser named Simon's term "compiling" for learned skills that fade from awareness [8]. Winograd and Flores attack Simon's picture of rational choice [6].

## What they believed
1. Real decision makers do not optimise. They search and take the first option that meets an aspiration level. Simon called this satisficing (satisfy plus suffice), formalised in 1956 [2][3].
2. Rationality is bounded by limited knowledge of options, uncertain consequences and limited computing power. A person builds a simplified model of the situation and acts rationally inside it [4].
3. Mind and environment are two blades of a pair of scissors. Behaviour depends on cognitive limits and on the structure of the environment [4].
4. People look complex mainly because their surroundings are. Simon: human beings "viewed as behaving systems, are quite simple" [4].
5. Information is cheap and attention is not: "a wealth of information creates a poverty of attention" (1971) [4].
6. Design is a science of the artificial. Everyone designs who devises "courses of action aimed at changing existing situations into preferred ones" (1969) [4].
7. An artificial thing is an interface between an inner environment (its parts) and an outer one (its setting). It is understood by its function and goals [7].
8. Complex systems that last are built from stable sub-assemblies. Near-decomposable hierarchies evolve faster and survive interruption [9] (unverified: source 9 is a scan).
9. Representation changes search. A diagram indexes information by place in a plane, so related items sit near each other and need no search (Larkin and Simon, 1987) [4].
10. Theory should model how people actually decide, "rules of thumb" and all [4].

## How they worked
- Empirical and computational. He wrote programs that mimic a person's problem solving, then compared them with think-aloud records. With Newell: the Logic Theorist (1956) and the General Problem Solver (1957) [2][5].
- He crossed fields on purpose and sat on policy bodies: the Economic Cooperation Administration (Marshall Plan aid, 1948) and President Johnson's Science Advisory Committee [2].
- He read widely in "hard" science to borrow rigour [1].
- He answered critics in print. Vera and Simon (1993) replied to Suchman's situated-action critique, claiming that symbol systems already handle real-time tasks in complex settings [10].

## What they refused
- "Economic man", an agent who knows all options, outcomes and values and maximises utility. Simon called it a theory of "perfect billiard balls" in place of one of human billiard players [4].
- Arguments from the omniscient point of view. If you want to predict behaviour, you need to know the person's simplified model, not only the real world [4].
- Proverbs of administration. In 1946 he said that for nearly every management principle, "an equally plausible and acceptable contradictory principle" exists [4].
- The split between "hard" and "soft" science. The true line, he wrote, is between exact science of simple lab cases and inexact science of complex real-world problems [4].

## Decisions to study
1. **Satisficing (1956).** Step 1: set an aspiration level. Step 2: take the first option that meets it. Step 3: if none turns up after a set time, lower the level. Study: 97 percent of 628 used-car dealers priced this way. They started mid-range and cut the price by about 3 percent after 24 days [3]. Lesson: build interfaces for "good enough", fast.
2. **Hora and Tempus (1962).** Two watchmakers, 1,000 parts each. Tempus builds in one piece, so every phone call wrecks a partial watch. Hora builds ten-part sub-assemblies. With a 1 percent chance of interruption per part, Tempus takes thousands of times as long (the "about 4,000" figure is unverified: the PDF is a scan I could not read). Lesson: make work resumable at small, stable steps [9].
3. **The 1978 Nobel lecture.** Decision tools must run on the data and computing available. You either simplify the world and optimise, or keep a realistic world and satisfice. Neither dominates [4].
4. **Attention (1971).** The warning that information consumes attention. Lesson: the designer's job is allocation, not display [4].
5. **Larkin and Simon (1987).** A diagram is not only a picture. It changes the cost of search and recognition. Equal information, different effort [4].
6. **The Sciences of the Artificial (1969, 1981, 1996).** Design joins engineering, medicine, business, architecture and painting: not how things are, but how they might be [7].

## Techniques and numbers
- Satisficing process: aspiration level α; accept the first option at or above α; if time β passes with none, change α by γ [3].
- Hora's arithmetic (unverified against the paper, which is a scan; the probabilities are my arithmetic): success per ten-part assembly at p = 0.01 is 0.99^10 (about 0.90). For 1,000 parts in one run it is 0.99^1000 (about 0.00004). Hora must make more assemblies per watch (about 111 by the paper's tree, recalled from memory), but loses far less work per interruption [9].
- Near-decomposability: within-group links are strong, between-group links weak but not zero. In the short run each sub-system acts alone. In the long run only aggregates matter [9] (unverified: source 9 is a scan).
- Attention rule: if input rises, spend effort on filters and summaries, not on more output [4].
- The diagram rule: place items that must be compared next to each other, so the eye does the search [4].

## Rules for screen UI (Loupe's reading)
1. Design for the first acceptable option. Check: a user with a goal reaches a satisfactory result in the first few things they try; do not wait for them to compare all.
2. Cut the search, not the information. Check: the most likely answer sits where the eye lands first; the rest is one step away.
3. Treat attention as the budget. Check: for each element on a screen, name what it costs in attention and what it returns. Remove elements that cost more than they return.
4. Build in modules that survive interruption. Check: close the app mid-task; on return, the work resumes at the last complete step, with partial input kept.
5. Keep each module weakly coupled. Check: a change to one panel or screen does not force changes to others.
6. Put comparable items next to each other. Check: any two things the user must compare are visible in one glance, aligned on the comparison axis.
7. Prefer a diagram when location carries meaning. Check: for maps, status and relations, show the structure itself; do not describe it in prose.
8. Show the simplified model the user needs. Check: the screen names the situation in the user's terms (one model, a few factors), not the system's internal state.
9. Let the user set the aspiration level. Check: filters, thresholds or "good enough" defaults can be set; the first result is not forced to be the best.
10. Design for the real task and setting. Check: test with the person's own goal on the real device in its usual setting, not on a generic task.

## Tensions
- Satisficing says "good enough" and Rams says "less but better". They agree on restraint but differ on cause. Simon's reason is limited minds. Rams's reason is respect and honesty. Rams does not stop at "enough" on quality.
- Simon's symbol-processing view of mind is the target of Suchman, Winograd, Flores and Dreyfus. They say action comes from situation and skill, not from inner plans. Vera and Simon (1993) claim symbol systems can do the same job [6][10].
- Newell and Simon in 1958 said machines "that think, that learn and that create" would match the human mind within a visible future. That is the optimism Winograd later called a mistake [4][6].
- Simon wrote design as problem solving by search. Designers such as Ive and Rams describe design as a creative judgment of what is right, not only a search for any acceptable option.
- Weiser's compiled, invisible tools suit calm design. Simon's attention warning suggests the same, but "fading from awareness" is also a risk when the tool errs silently.

## Go deeper
- Nobel autobiography, short and plain: https://www.nobelprize.org/prizes/economic-sciences/1978/simon/biographical/
- "The Architecture of Complexity" (1962), with the Hora and Tempus story: https://faculty.sites.iastate.edu/tesfatsi/archive/tesfatsi/ArchitectureOfComplexity.HSimon1962.pdf (scanned image)
- Nobel lecture "Rational Decision-Making in Business Organizations" (1978): https://www.nobelprize.org/prizes/economic-sciences/1978/simon/lecture/ (PDF only; I could not read it).
- *The Sciences of the Artificial*, 3rd edition (MIT Press, 1996). Not read: only a pirated PDF was available and I did not use it. Chapter 5 on the science of design is the one to borrow.
- *Models of My Life* (1991) and *Administrative Behavior* (1947): not read; I used quote collections.
- Simon's 1971 attention essay (Greenberger, ed., *Computers, Communication, and the Public Interest*): not read; I used a quote on Wikiquote.

## Sources
1. Simon, Biographical, Nobel Prize. https://www.nobelprize.org/prizes/economic-sciences/1978/simon/biographical/ (primary).
2. Wikipedia, Herbert A. Simon. https://en.wikipedia.org/wiki/Herbert_A._Simon (secondary, for dates and awards).
3. Wikipedia, Satisficing. https://en.wikipedia.org/wiki/Satisficing (secondary).
4. Wikiquote, Herbert A. Simon, with page citations for *Administrative Behavior*, *Models of Man*, *Sciences of the Artificial*, the 1971 chapter, the Nobel lecture, *Models of My Life*, and Larkin and Simon 1987. https://en.wikiquote.org/wiki/Herbert_A._Simon (secondary; quotes with sources).
5. Simon, "Allen Newell," NAS Biographical Memoir. https://www.nasonline.org/wp-content/uploads/2024/06/newell-allen.pdf (primary for Simon's account).
6. Wikipedia, Bounded rationality, and Winograd and Flores as quoted in Wikiquote (Winograd entry). https://en.wikipedia.org/wiki/Bounded_rationality (secondary).
7. Wikipedia, The Sciences of the Artificial. https://en.wikipedia.org/wiki/The_Sciences_of_the_Artificial (secondary).
8. Weiser, "The Computer for the 21st Century" (1991), the draft PDF text: https://www.ics.uci.edu/~corps/phaseii/Weiser-Computer21stCentury-SciAm.pdf (primary for Weiser).
9. Simon, "The Architecture of Complexity," Proceedings of the American Philosophical Society, 1962. https://faculty.sites.iastate.edu/tesfatsi/archive/tesfatsi/ArchitectureOfComplexity.HSimon1962.pdf (primary; the file is a scanned image, so I could not read the text: claims that rest only on it are marked unverified).
10. Vera and Simon, "Situated Action: A Symbolic Interpretation," Cognitive Science 1993, abstract via Crossref. https://api.crossref.org/works/10.1207/s15516709cog1701_2 (primary, abstract only).
