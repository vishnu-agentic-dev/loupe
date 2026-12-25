# Ben Shneiderman
Who: computer scientist who named direct manipulation, wrote the Eight Golden Rules and the visual information-seeking mantra. Where: USA (born New York 1947; University of Maryland from 1976; emeritus since 2017).
Why they matter for screen UI: he turned "make it easy to use" into checkable rules and into lab experiments with numbers. He is the main voice for visible objects, user control and reversible actions, and now for human control plus high automation in AI.

Contents: Life and influences, What they believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.

## Life and influences
- Born in 1947 to Samuel and Eileen Shneiderman. Bronx High School of Science 1963. BS in mathematics and physics, City College of New York, 1968. PhD in computer science, Stony Brook, 1973 [3].
- Early work was on programs, not screens. He drew Nassi-Shneiderman diagrams in 1973 (a chart style for structured programs). His 1980 book *Software Psychology* applied psychology research methods to computing [2][3].
- He helped start the 1982 Gaithersburg conference that led to ACM SIGCHI. He founded the Human-Computer Interaction Lab (HCIL) at Maryland in 1983 and led it to 2000. Catherine Plaisant joined in 1987 and co-wrote over 100 papers with him [2].
- *Designing the User Interface* (first edition 1987, sixth in 2016) is the standard HCI textbook. The Eight Golden Rules come from it [1][2].
- Honours include the ACM CHI Lifetime Achievement Award (2001) and the National Academy of Engineering (2010). He retired in 2017 and still writes. His latest book is *Human-Centered AI* (Oxford, 2022) [2][7].
- The sources I read do not say who shaped him as a person. They show an experimenter: most of his claims come with a study of 16 to 18 people.

## What they believed
1. A good interface lets users act on visible objects. The computer becomes transparent and users think about the task. He defined direct manipulation as continuous display of the objects of interest, physical actions (press, drag) instead of complex syntax, and rapid, incremental, reversible actions with immediate visible results [2].
2. Users want to feel in charge. He says they want comprehensible, predictable systems and avoid autonomous, "intelligent" ones. Direct manipulation gives mastery, confidence and less anxiety [5].
3. Reversal matters most for exploration. If errors can be undone, people try unfamiliar options [1].
4. Design for everyone: variety of technology, variety of users, and the gap between what users know and what they need to know. His goal: more than 90 percent of households succeed with a service at least weekly [9].
5. Do not show all features at once. Offer layers: first-time users start at layer 1 and move up when they choose [8].
6. Voice has a cost. Speaking and listening use the same working memory as problem solving. Pointing and typing do not [6].
7. Fun counts, as a design space separate from functionality, usability and reliability. Sound effects can help, but users want control to turn them off [7].
8. For data, start with the whole, then narrow. Human vision is under-used by most displays [4][5].
9. In AI, do not trade control for automation. Aim for high human control and high automation together [10].
10. His own rules are a start. They "require validation and tuning" for each domain and can conflict [1].

## How they worked
- He tests. Typical studies: 16 voice-command users, 18 students on dynamic queries, a kiosk tour logged for thousands of users (exact count unverified) [4][6][11].
- He builds a working prototype and a demonstration video, then measures. A reviewer did not believe 1-pixel touch pointing until he saw the video [2].
- He watches how people fail. At a museum kiosk, some users were briefly confused by lift-off selection, then learned it fast (the 15 percent figure and the Smithsonian detail are unverified: source 11 is a scanned PDF I cannot read) [11].
- He moves ideas into products: Hyperties (hypertext), Spotfire (visual analytics), NodeXL (network charts) [2].
- He writes short principles after long practice. He says the Golden Rules were refined over three decades [1].

## What they refused
- Command-language syntax that forces recall. Visible objects and menus replace it [2][12].
- Interface agents that act on their own and change the interface. He found that system-started changes distract users [8].
- Full autonomy as the goal of AI. He calls the one-dimensional "more automation, less control" scale misleading [10].
- Speech as the default input for thinking work [6].
- Excess in fun features: he calls disruptive sounds and animations annoying [7]. (An earlier line quoted a phrase about "excessively bold colors"; I could not confirm it in the text, so it is cut.)
- Demos that suggest more than the system can do. He called SHRDLU "the illusion of broader capabilities" [13].

## Decisions to study
1. **Direct manipulation (1982, 1983).** One named idea covers drag, point and slide. It explains why the Macintosh and touch screens feel learnable. Lesson: name the principle and give three testable parts [2][12].
2. **Lift-off touch (1988 to 1991).** The finger lands and shows a cursor above it. Selection happens when the finger lifts. This allowed 1-pixel targets and 3-inch keyboards when other touch screens needed inch-wide buttons. Lesson: separate "aim" from "commit" [2][4][11].
3. **Dynamic queries and starfield displays (1991 to 1994).** Sliders change the result set at once, preferably in under 100 ms. Users found trends and outliers faster than with forms or natural language [4][5].
4. **The mantra (1996).** "Overview first, zoom and filter, then details-on-demand". The paper adds 7 data types and 7 tasks. Lesson: one sentence a team can remember [2][4].
5. **Hyperlinks (1983 to 1989).** His team tested embedded links and light blue as the link colour. He says Tim Berners-Lee cited the Hyperties journal and used that blue [2]. This is his own account.
6. **Direct manipulation versus agents (1997 debate with Pattie Maes).** He argues for predictable, user-driven tools. The debate is a useful frame for AI features today [4][5].

## Techniques and numbers
- Eight Golden Rules: consistency, universal usability, informative feedback, closure, error prevention, easy reversal, user in control, low short-term memory load [1].
- Feedback scales with importance: modest for frequent minor actions, substantial for rare major ones [1].
- Error recovery: repair only the faulty field, never retype the whole form [1].
- Mantra data types: 1-D, 2-D, 3-D, temporal, multi-dimensional, tree, network. Tasks: overview, zoom, filter, details-on-demand, relate, history, extract [4].
- Dynamic query response: preferably within 100 ms [4].
- Touch: users pointed at 1-pixel targets with lift-off. For 4-pixel targets (about 1.7 by 2.2 mm) touch matched the mouse, and stabilisation cut errors [4].
- Lift-off keyboards from 24.6 cm to 6.8 cm wide: novices about 10 WPM (smallest) to 20 WPM (largest). Experts 21 to 32 WPM [4].
- Voice commands: 18.7 percent faster than mouse commands for word processing (16 users), with 6.3 percent recognition errors and more memorisation errors [4]. In another test, voice users did worse on a task that needed memorised symbols [6].
- Auditory information-seeking principle for sound: gist, navigate, filter, details on demand [4].
- Universal usability: one survey of 6,000 computer users found an average of 5.1 hours a week wasted trying to use computers [9].
- Multi-layer example: a word processor with 8 layers, a map with 3 layers [4].

## Rules for screen UI (Loupe's reading)
1. Show the object and let users act on it. Check: the main task can be done by tap, drag or slide on the thing itself, with no typed command.
2. Give feedback for every action, sized to its weight. Check: each control shows a visible change within 100 ms; a rare, major action ends with a clear confirmation.
3. Make every action reversible, or say why not. Check: there is undo for each change; the exceptions (delete, password echo) are few and are named.
4. Start with an overview. Check: the first view shows the whole set (or the single key value); detail needs one more action.
5. Separate aim from commit on small touch targets. Check: a wrong touch can slide off the target without firing.
6. Layer features. Check: a new user sees a core set on first run; the rest sit behind a visible "more" step the user chooses.
7. Prevent errors by shape. Check: invalid options are disabled, not allowed and then rejected; an error names the one field to fix.
8. Never rearrange the interface without a user action. Check: no layout, label or menu order changes between visits unless the user asked.
9. Do not make speech carry work that needs thought. Check: a voice flow that needs the user to remember more than a few items also shows them on screen.
10. Group steps into start, middle and end. Check: a multi-step flow has a closing screen that says what is done and what comes next.
11. For AI features, keep human control high while automation rises. Check: every suggestion can be previewed, edited and undone; a log shows what the AI did.
12. Fun comes last and has a switch. Check: sound, motion and decoration are off by setting; the task works without them.

## Tensions
- His eighth Golden Rule (low short-term memory load) uses "seven plus or minus two". The Model Human Processor puts pure working memory near 3 chunks, with about 7 effective chunks [14]. Use fewer than seven for glanceable displays.
- Universal usability asks for features for both novices and experts. That adds surface area. Rams and Ive would cut. Layers are his answer, but each layer is still more UI.
- Weiser wants computing to fade into the periphery. Shneiderman wants objects in view and the user in charge. Both want a tool that "disappears" in use. They differ on how much the system may act alone.
- The mantra comes from large data sets on desktops. A small round display, such as a watch, has no room for zoom and filter. Use the idea (summary first, detail on demand) but not the controls.
- His rules assume a person at a screen. Suchman argues that action depends on the situation. A rule list cannot say which rule wins in a given situation.

## Go deeper
- The Eight Golden Rules, one page: https://www.cs.umd.edu/~ben/goldenrules.html
- "The Limits of Speech Recognition" (CACM 2000), three pages, essential for voice apps: https://www.cs.umd.edu/~ben/papers/Shneiderman2000limits.pdf
- "Direct Manipulation for Comprehensible, Predictable and Controllable User Interfaces" (1997): https://www.cs.umd.edu/~ben/papers/Shneiderman1997Direct2.pdf
- "Human-Centered AI: Reliable, Safe and Trustworthy" (2020): https://arxiv.org/abs/2002.04087
- "Designing for Fun" (Interactions 2004): https://www.cs.umd.edu/~ben/Fun-p48-shneiderman.pdf
- "The Eyes Have It" (1996), the mantra paper, is a scanned PDF: https://www.cs.umd.edu/~ben/papers/Shneiderman1996eyes.pdf

## Sources
1. Shneiderman, The Eight Golden Rules of Interface Design. https://www.cs.umd.edu/~ben/goldenrules.html (primary; text from the 6th edition).
2. Shneiderman, About page. https://www.cs.umd.edu/~ben/about.html (primary).
3. Shneiderman, Timeline of Life and Work. https://www.cs.umd.edu/~ben/timeline.html (primary).
4. Shneiderman, Publications page with abstracts. https://www.cs.umd.edu/~ben/publications.html (primary; abstracts of the 1983, 1991, 1996 and 1997 papers and of studies on touch, speech and dynamic queries). I could not read the full text of "The Eyes Have It" or the 1983 paper: both are scanned images.
5. Shneiderman, "Direct manipulation for comprehensible, predictable and controllable user interfaces" (1997). https://www.cs.umd.edu/~ben/papers/Shneiderman1997Direct2.pdf (primary; text partly garbled in my extraction).
6. Shneiderman, "The limits of speech recognition," CACM 2000. https://www.cs.umd.edu/~ben/papers/Shneiderman2000limits.pdf (primary).
7. Shneiderman, "Designing for fun," Interactions, Sept-Oct 2004. https://www.cs.umd.edu/~ben/Fun-p48-shneiderman.pdf (primary). Home page https://www.cs.umd.edu/users/ben/ for the 2022 book (primary).
8. Shneiderman, "Promoting universal usability with multi-layer interface design," 2003. https://www.cs.umd.edu/~ben/ACM-CUU2003.pdf (primary).
9. Shneiderman, "Universal usability," CACM 2000. https://www.cs.umd.edu/~ben/papers/Shneiderman2000Universal.pdf (primary).
10. Shneiderman, "Human-centered artificial intelligence: reliable, safe and trustworthy," arXiv 2002.04087. https://arxiv.org/pdf/2002.04087 (primary).
11. Shneiderman, "Touch screens now offer compelling uses," IEEE Software 1991. https://www.cs.umd.edu/~ben/papers/Shneiderman1991Touch.pdf (primary; scanned images, text not readable; claims that rest only on it are marked unverified).
12. Nielsen Norman Group, "Direct Manipulation: Definition." https://www.nngroup.com/articles/direct-manipulation/ (secondary).
13. strategy+business, "Siri, Who Is Terry Winograd?" https://www.strategy-business.com/article/Siri-Who-Is-Terry-Winograd (secondary; the SHRDLU quote).
14. Wikipedia, Human processor model. https://en.wikipedia.org/wiki/Human_processor_model (secondary; MHP memory values).
