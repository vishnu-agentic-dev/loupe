# Lucy Suchman and Terry Winograd
Who: Lucy Suchman (born 1951), anthropologist of technology, and Terry Winograd (born 1946), computer scientist. Winograd's book with the Chilean minister and philosopher Fernando Flores is the other half of this pair. Where: Xerox PARC and Lancaster University (Suchman); MIT and Stanford (Winograd).
Why they matter for screen UI: both started inside the plan-and-model view of mind, and both left it. They show that people do not follow plans on screens: they act in the moment, and a system must support that. They also show that a tool shapes how its users work, so design is a moral act.

Contents: Life and influences, What they believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.

## Life and influences
- Suchman: born in Ithaca NY in 1951. BA 1972, MA 1977, PhD 1984 in social and cultural anthropology at Berkeley. She joined Xerox PARC in 1979, co-founded its Work Practice and Technology group in 1989 and became Principal Scientist. Now professor emerita at Lancaster. Awards include the Franklin Medal (2002) and the SIGCHI Lifetime Research Award (2010) [1][2].
- Her roots: ethnomethodology (how people make ordinary action meaningful together), and the study of work in place. She applied that to AI and to machines [1][2][3].
- Winograd: born 24 February 1946. Colorado College (1966), then a PhD at MIT, where he worked with Marvin Minsky and Seymour Papert (a Fulbright year in London is unverified). His thesis program SHRDLU talked about a blocks world in English. He moved to Stanford in 1973 [4][5].
- At PARC he worked on a knowledge language, KRL, and in 1976 met Fernando Flores. Flores had been a minister under Allende, spent three years in prison, and then turned to phenomenology and to the biologist Humberto Maturana [4][6][7].
- Berkeley lunches with Hubert Dreyfus and John Searle moved Winograd to question AI. *Understanding Computers and Cognition* (1986, Ablex) came out of those talks (the "ten years to write" detail is unverified). It stands on Heidegger, on Maturana and Varela, and on speech act theory (Austin, Searle) [4][8][9].
- Winograd later founded the Stanford HCI program (1991), co-founded the d.school, wrote *Bringing Design to Software* (1996) and advised Larry Page, Reid Hoffman and Mike Krieger. He took a sabbatical to join Google's design team, which worked on what became Gmail (the year 2002 is unverified; PageRank as a joint paper is also unverified) [4][10].

## What they believed
1. Plans are resources, not programs. People use a plan to orient, then act on what the situation shows. Suchman called this situated action (*Plans and Situated Actions*, 1987) [1][3].
2. Order in action arises on the spot, from the setting and from interaction with others. It is not the carrying out of a prior inner plan [1][3].
3. A user and a machine cannot share context the way two people do. The machine has few ways to sense what the user is doing, so the user must guess what the machine is doing. That is the root of many errors (my reading of her 1987 argument; unverified, I did not read the book) [1][3].
4. A user's failure is evidence of how hard the design problem is, not of the user's fault. Suchman told Xerox engineers this directly after the copier film [3].
5. Winograd and Flores: one cannot build machines that exhibit or successfully model intelligent behaviour, if intelligence is understood as the rationalist tradition does (explicit rules and representations) [4][8].
6. Understanding rests on a background that cannot be made fully explicit. The "Is there water in the refrigerator?" example: the speaker may mean water in the tray or water in a bottle, and a listener finds the meaning from the shared setting [4].
7. A listener is not a passive receiver. Winograd: success of communication "depends on the real intelligence on the part of the listener" [10].
8. Language is action. People make requests, offers, promises and assessments, and these create commitments. Tools for work should support those acts (speech act theory) [8][9].
9. Breakdown is normal. When a tool in use fails, it stops being invisible (Heidegger's "readiness-to-hand" becomes "present-at-hand"), and people notice it. Good design makes ready-to-hand tools and handles breakdown well [8][4].
10. "In designing tools we are designing ways of being" [4]. Design shapes work, relations and power.

## How they worked
- Suchman used video. About 1980 to 1982 she and Austin Henderson recorded people learning to use a Xerox 8200 copier. The film "The Machine Interface from the User's Point of View" showed two PARC scientists, the computational linguist Ron Kaplan and AI founder Allen Newell, failing at the copier. A manager had scoffed that the subjects must be "off the loading dock" until he learned who they were [3].
- The friendlier interface that followed cut the average time to clear a paper jam from 28 minutes to under a minute [3].
- Suchman studied accounting clerks and found that the work was parallel and improvised, not a clean procedure [3].
- She ran case-based prototyping with a law firm (862 documents scanned) in place of a general model up front [3].
- Winograd built first (SHRDLU), then reflected. His work moved from AI programs to philosophy to teaching design, with courses that mix computer science with studio practice [4][10].
- Both hold that you learn what a design needs by watching it used, not only from its specification [3][10].

## What they refused
- The plan-as-program model of action, and the "cognitive model" of the user that lies under GOMS and symbolic AI [1][3].
- The idea that a machine understands. SHRDLU worked in a tiny world and gave "an illusion of broader capabilities" (Shneiderman's phrase), so Winograd stopped claiming it did [4][11].
- Reducing talk to a fixed list of acts. This is a risk in the Coordinator design, where every email carried a label such as request or offer [4]. (Whether Winograd said this himself is unverified.)
- Autonomous systems that take decisions away from people. Suchman has since campaigned against autonomous weapons and military AI [1].
- Blaming the user. Suchman put the lesson with the difficulty of the design problem [3].

## Decisions to study
1. **The copier film (shown to Xerox managers in 1982).** Two expert scientists fail a copier that Xerox billed as self-evident. Study what the machine could not see of their actions [3].
2. **SHRDLU (1968 to 1970).** A strong demo in a closed world. It misleads by suggesting general ability [4][11].
3. **The Coordinator (1986, Action Technologies).** Every message was labelled request, offer, promise or similar, to track commitments. It attracted a loyal following and influenced later groupware such as Lotus Notes (Mitch Kapor credited it). Forced labels were its central design choice, and a risk for free talk [4].
4. **Google's early design team (early 2000s).** Winograd worked with the people who built what became Gmail. This is a case of the theory used in a mass product [10].
5. **Vera and Simon vs Suchman (1993).** A debate in *Cognitive Science*. Vera and Simon said situated action can be explained inside symbol-system theory. Suchman said it cannot. Read both abstracts and decide which design stance each produces [12].
6. **Winograd and Flores's "fluency" idea.** He calls the goal "fluency", like speaking your own language, and likens it to Heidegger's readiness-to-hand. Siri's creator Adam Cheyer credits Winograd's move from AI to IA (intelligence augmentation) [4].

## Techniques and numbers
- Video analysis of people using a real machine [3]. Two people at the machine, so that their talk shows what they think is happening, is my reading of the film (unverified).
- Jam clearing on the later copier: 28 minutes to under 1 minute [3].
- Breakdown analysis: find where users stop and look at the tool. Design those points, not only the smooth path [8].
- Commitment tracking: treat requests, offers, promises and completions as the objects of a communication tool [8][9].
- Case-based prototyping: build a small working version with real documents (862 in the law firm case) before you generalise [3].
- Winograd's three "old myths" of AI: robots take our jobs (dismissed as Luddism), robots replace human intimacy, and AI takes over. His real worry is that people choose to give control to systems without human judgment, such as loan algorithms [4].

## Rules for screen UI (Loupe's reading)
1. Treat any in-app flow as a resource, not as a script. Check: a user can leave the flow, go back, skip a step or start in the middle, and the app stays consistent.
2. Show the machine's state in the setting where the user acts. Check: after any action, the screen shows what the system did and what it will do next, at the point of attention.
3. Show faults where they happen. Check: an error is drawn on the faulty object (a picture or marker on the part), not only named in a dialog.
4. Assume the machine cannot see what the user is doing. Check: for each decision the system makes for the user, list the cues it has; if there are few, ask the user or show a preview.
5. Make tools fade in use and surface on breakdown. Check: in normal use there is no interface chatter; on failure, the tool names what broke and what the user can do next.
6. Blame the design first. Check: if three of ten test users fail at one step, change the step; do not add help text.
7. Do not simulate understanding. Check: the interface states the limits of what it handles; a demo that works only on staged input is marked as such.
8. Test in the real setting with real objects. Check: observe at least five users doing their own task on the target device, on video, before the design is final.
9. Support commitments, not only messages. Check: a request in the app has an owner, a state (open, accepted, done) and a date, visible to both parties.
10. Do not force a rigid label on free talk. Check: structured fields are optional or inferred; a free-text path always exists.
11. Keep humans in control of consequential decisions. Check: any action with serious effect needs a person's approval and shows its basis.
12. Ask "what way of working does this tool create?" Check: for each feature, write one line on who gains power or loses it; review that line in design critique.

## Tensions
- Situated action vs GOMS and the keystroke-level model. A model predicts time for a known plan. Suchman says real tasks do not start from a plan. Card and Newell would reply that KLM is for routine skill (expert, error-free) and is not meant for open work. Both can be used, for different tasks [3].
- Vera and Simon's symbolic view vs Suchman's situated view (debate of 1993) [12].
- Winograd and Shneiderman agree on SHRDLU's limits, but differ on the remedy. Shneiderman wants visible, controllable objects. Winograd wants tools that become ready-to-hand [10][11].
- Weiser cites Suchman (1985) and Lave (1991) in his 1993 paper on ubiquitous computing [13]. Calm technology depends on the tool vanishing. Suchman's work, in my reading, warns that machines cannot read context well enough to act alone.
- Winograd and Flores's stance on AI: strict in 1986. In 2017 he talked of support for human abilities (IA) rather than a ban on AI. Later work in machine learning has tested the 1986 claims, and this file does not settle them [10].

## Go deeper
- Suchman, *Plans and Situated Actions* (Cambridge, 1987; the 2007 sequel *Human-Machine Reconfigurations*). I did not read either text.
- Winograd and Flores, *Understanding Computers and Cognition* (Ablex, 1986). Not read.
- Winograd, *Bringing Design to Software* (Addison-Wesley, 1996). Not read.
- Suchman's Lancaster profile: https://www.lancaster.ac.uk/humanities-arts-and-social-sciences/people/lucy-suchman
- strategy+business, "Siri, Who Is Terry Winograd?" (2017): https://www.strategy-business.com/article/Siri-Who-Is-Terry-Winograd
- MIT Technology Review, "Field Work in the Tribal Office" (1998), on Suchman's PARC work: https://www.technologyreview.com/1998/05/01/41585/field-work-in-the-tribal-office/

## Sources
1. Lucy Suchman, profile, Lancaster University. https://www.lancaster.ac.uk/humanities-arts-and-social-sciences/people/lucy-suchman (primary).
2. Wikipedia, Lucy Suchman. https://en.wikipedia.org/wiki/Lucy_Suchman (secondary).
3. MIT Technology Review, "Field Work in the Tribal Office" (1998). https://www.technologyreview.com/1998/05/01/41585/field-work-in-the-tribal-office/ (secondary).
4. strategy+business, "Siri, Who Is Terry Winograd?" (2017). https://www.strategy-business.com/article/Siri-Who-Is-Terry-Winograd (secondary, long profile with interviews).
5. Wikipedia, Terry Winograd. https://en.wikipedia.org/wiki/Terry_Winograd (secondary).
6. Wikipedia, Fernando Flores. https://en.wikipedia.org/wiki/Fernando_Flores (secondary).
7. Wikipedia, Humberto Maturana. https://en.wikipedia.org/wiki/Humberto_Maturana (secondary).
8. Wikipedia, Terry Winograd and Wikipedia, Hubert Dreyfus (on the critique and Heidegger). https://en.wikipedia.org/wiki/Hubert_Dreyfus (secondary).
9. Wikipedia, Speech act, and Wikipedia, Ethnomethodology. https://en.wikipedia.org/wiki/Speech_act (secondary).
10. Wikiquote, Terry Winograd (quotes with sources, including the Moggridge interview). https://en.wikiquote.org/wiki/Terry_Winograd (secondary).
11. Wikipedia, SHRDLU. https://en.wikipedia.org/wiki/SHRDLU (secondary).
12. Vera and Simon, "Situated Action: A Symbolic Interpretation," Cognitive Science 1993, abstract via Crossref. https://api.crossref.org/works/10.1207/s15516709cog1701_2 (primary, abstract only). The Suchman reply was not readable.
13. Weiser, "Some Computer Science Issues in Ubiquitous Computing," CACM 1993 (blog copy of the text). https://www.karlstechnology.com/blog/some-computer-science-issues-in-ubiquitous-computing/ (primary).
