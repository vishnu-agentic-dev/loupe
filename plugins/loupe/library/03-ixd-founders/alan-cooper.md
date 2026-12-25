# Alan Cooper
Contents: Life and influences, What they believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.

Who: Software designer, "father of Visual Basic", founder of Cooper (interaction design firm), author of *About Face* and *The Inmates Are Running the Asylum*. Where: California, US, 1970s to now. Why they matter for screen UI: he turned "who is the user, and what do they want" into a repeatable method (personas, goals, scenarios) and gave sharp rules against metaphors, rude dialogs and feature lists.

## Life and influences
- He dropped out of high school and studied architecture at the College of Marin. He learned COBOL on an IBM 370 and later built on the IMSAI 8080 [6]. At 14 he wanted to be an architect, and as a boy he saw the lights on an IBM System 360 in a Zurich bank [3].
- He founded a software company (SSG, 1975 or 1976: Wikipedia and Dubberly say 1975, CHM says 1976) and wrote early business software, then worked at Digital Research on SuperProject and similar tools [3][6][8].
- In 1985 he saw a Xerox Star demo. He wrote a shell-builder prototype ("Ruby") that Microsoft bought in 1988. It shipped as Visual Basic in 1990 [6]. He kept the "Father of Visual Basic" label [6]. Gates gave him the first Windows Pioneer Award in 1994 [8].
- In 1992 he and his wife Sue started Cooper Software, an interaction design consultancy. By 2001 it had about 70 staff [3]. In 2017 Cooper became part of Designit (Wipro). Its training arm, Cooper Professional Education, closed on 29 May 2020 [8].
- Influences: architecture (design before build), Christopher Alexander (patterns), and his own failure experience with Windows tools. He criticises Norman's activity-centered design as answering "what" but not "why" [4].

## What they believed
1. Design before programming. Software has no outer form that shows its own bulk, and adding a feature costs almost nothing. So nothing in the process pushes back on complexity [3].
2. Designers and programmers must be different people. A programmer who designs has a conflict of interest, like a prosecutor who is also the judge [4].
3. Design for one specific person. "Until the user is precisely defined, the programmer can always imagine that he is the user" [3]. A broad "elastic user" bends to whatever the team wants [5].
4. Goals are not tasks or features. "The goal is a steady thing. The tasks are transient" [3]. Goals last for years, while technology changes the tasks [4].
5. Three interface paradigms exist. Technology (shows how it is built, one button per function), metaphor (works by intuition), and idiom (learn once, easily) [1]. Most of what works, such as scrollbars, checkboxes and close boxes, is idiom.
6. Metaphor gives "a tiny boost in learnability to first time users at tremendous cost" [1]. Metaphors do not scale and tie us to the mechanical age.
7. Software should be polite. Digital products are often rude: they blame the user, ask "Are you sure?", and make people feel stupid [4].
8. A product is a whole experience, not a list of features. A feature list is like flour, sugar, milk and eggs: it is not a cake [5].
9. Success needs three things at once: desirable for people, viable for business, and feasible in technology. The odds multiply [3].

## How they worked
- Research first, by the designers themselves. Do not hand it to a third party. Interview users and stakeholders and watch them [4].
- Model the users as personas. One page each, with name, photo, job, goals and a quote [3]. Print it and bring it to every meeting [3].
- Rank personas. Pick one primary persona that the interface must please completely. The Sony Trans Com P@ssport in-flight case in *Inmates* is built around a persona named Clevis [5] (index only; details unverified).
- Write scenarios in this order. Context scenarios (what the persona does in the new product), then key path scenarios (the steps), then validation scenarios (edge cases) [4].
- Work in pairs. A designer owns the product concept and a "design communicator" (like a writer) owns its description, like an art director and a copywriter [3].
- Frame the work in six phases: Research, Modeling, Requirements, Framework, Refinement, Support [4].
- Design from the outside in. He sets the represented model to match the user's mental model rather than how the code works [4].

## What they refused
- The "feature list" contract and bargaining over what is "in" [5].
- Usability testing as the main quality tool after the build. He accepted a VP who stopped late testing and spent the money on pre-development design and personas instead [5].
- Metaphor as a design foundation. His example: the clipboard holds one item, has no memory and has no thumbnails, because it copies a physical one [1]. General Magic's "street of buildings" screen was another [1].
- Averaging users. "Everyone" is no one [3].
- Blaming dialogs, confirmation boxes and error messages that put the fault on the person [4].
- Design by committee or by developer taste [3][4].

## Decisions to study
- **Visual Basic (prototype sold 1988, released 1990).** A palette of controls dropped on a form gave non-programmers a tool, and an extension format (VBX) let others add controls [6]. Teaches: a small vocabulary plus an extension point.
- **The Myth of Metaphor (1995).** He argues that the Mac won through a small, restricted mouse vocabulary, not through its desktop metaphor [1]. Teaches: idioms beat metaphors.
- **Sony Trans Com "P@ssport" in-flight system.** *Inmates* gives it a full case study (persona, original interface, redesign) [5] (only the index was read, so the details are unverified). Teaches: one named primary persona can drive a whole product.
- **Persona method (from 1983 onward).** Wikipedia says personas started with 7 to 8 informal interviews in 1983 for a project-management product [8]. Teaches: even a few interviews give a usable persona.
- **Separating design from programming at Cooper (1992).** Hard to copy, but a clear test of his belief [3].
- **Cooper joins Designit (2017) and its training arm closes (2020).** One possible sign that agencies faded as design moved into product teams [8] (this reading is mine, not stated in the source).

## Techniques and numbers
- Persona page: name, picture, job, goals, one quote [3]. One primary persona per interface [5].
- Goal types in *About Face* (from the book's structure): life goals, experience goals ("do not feel stupid") and end goals. This is unverified here (the excerpt read covers goals only in general terms) [4].
- Three models [4]: implementation model (how it works inside), mental model (what the user thinks), represented model (what the interface shows). Make the represented model match the mental one.
- Example of a fix [4]: Photoshop Express on iPad shows filter thumbnails instead of numeric fields.
- Six GDD phases and three scenario types [4].
- Persona wording: the *Inmates* index lists personas as "hypothetical archetypes" [5].
- *Inmates* has a chapter on polite software with named qualities (for example interested in me, deferential, forthcoming, common sense) [5]. I read the table of contents, not the chapter.
- Excise (from the *About Face 4* table of contents): work that serves the tool, not the goal. Chapter title only, so the definition is unverified [4].
- Posture (sovereign, transient, daemonic) is from his books but not in the excerpts read, so it is unverified [8].

## Rules for screen UI (Loupe's reading)
1. Write one primary persona with three goals before drawing a screen. Check: a one-page persona is pinned in the repo, and each screen names the goal it serves.
2. Separate goals from tasks. Check: each flow starts with a goal sentence ("know when to turn") and the steps follow from it.
3. Show the model the user already has. Check: labels and layout use the user's words, not database or API terms.
4. Prefer idioms to metaphors. Check: if a control looks like a real object (a notebook, a dial), it still does something that object cannot, or it is a plain standard control instead.
5. Never ask "Are you sure?" if undo can do the job. Check: a destructive action has undo within the screen, and a confirmation dialog appears only for what cannot be undone.
6. Errors take the blame on the product's side and offer the fix. Check: no message says "invalid" or "you must" without a next step.
7. Remove excise. Check: count taps and fields that serve the app, not the goal. Cut each one or default it.
8. Remember the user. Check: a returning user finds their last choices (unit, destination, mode) already set.
9. Define "done" as a short written scene. Check: a one-paragraph scenario per release, and the build is finished when the persona can do it.
10. Give the product one voice that is polite and still. Check: no pop-ups for the app's own convenience, no modal on launch, no nag screens.
11. Keep the feature list short. Check: every feature maps to the primary persona. Features for secondary personas must not add steps for the primary one.
12. For a glanceable display, make the persona the rider, not "the user". Check: the scenario states what the hands, eyes and gloves are doing (my application, unverified in his work).

## Tensions
- Design first (Cooper) versus build, test, repeat (IDEO, Moggridge, Verplank). Cooper says upfront design with personas saves time. Others say quick prototypes find the answer [3][9].
- He downplays usability testing. Nielsen and Krug rate it highly. The Inmates foreword is a story, not a controlled test [5].
- Personas can harden into stereotypes. Kolko prefers rich first-hand empathy and says inference does the work [see jon-kolko.md].
- "Metaphor is a myth" versus Apple's guidelines and Laurel's theatre. Laurel treats metaphors as weak but looks for something richer, not for the absence of one [see brenda-laurel.md].
- His facts are from 1995 to 2014. Touch, voice and AI have moved idioms. Check that old idioms (close box, scrollbar) still apply.
- Dates in the sources disagree (SSG 1975 vs 1976; CHM puts *Inmates* in 1995, Wikipedia says 1998 [6][8]).

## Go deeper
- The Myth of Metaphor (PDF): http://web.cs.wpi.edu/~dcb/courses/CS3041/Myth-of-Metaphor.pdf (his best short essay).
- Dubberly, "Alan Cooper and the Goal Directed Design Process": http://www.dubberly.com/articles/alan-cooper-and-the-goal-directed-design-process.html (the method in five changes).
- *About Face 4* chapter 1 excerpt (Wiley): https://media.wiley.com/product_data/excerpt/71/11187665/1118766571-26.pdf (goals, models, rude software).
- *Inmates* sample pages (InformIT): https://www.informit.com/content/images/9780672326141/samplepages/0672326140.pdf (foreword and "Wasting Money").
- CHM 2017 Fellow profile: http://www.computerhistory.org/atchm/2017-chm-fellow-alan-cooper-father-of-visual-basic/ (career timeline).

## Sources
1. Cooper, "The Myth of Metaphor", Visual Basic Programmer's Journal, June 1995, http://web.cs.wpi.edu/~dcb/courses/CS3041/Myth-of-Metaphor.pdf. Primary. Read in full.
2. Cooper, Reimann, Cronin, Noessel, *About Face 4*, TOC and index excerpts (Wiley), https://media.wiley.com/product_data/excerpt/71/11187665/1118766571-28.pdf. Primary (front matter only).
3. Dubberly, "Alan Cooper and the Goal Directed Design Process", GAIN/AIGA 2001, http://www.dubberly.com/articles/alan-cooper-and-the-goal-directed-design-process.html. Secondary (a long interview with Cooper).
4. *About Face 4*, Chapter 1 excerpt (Wiley), https://media.wiley.com/product_data/excerpt/71/11187665/1118766571-26.pdf. Primary. Read in full.
5. Cooper, *The Inmates Are Running the Asylum*, sample pages (foreword, ch. 3, TOC), InformIT. Primary (partial).
6. Computer History Museum, 2017 Fellow: Alan Cooper, http://www.computerhistory.org/atchm/2017-chm-fellow-alan-cooper-father-of-visual-basic/. Secondary.
7. Kolko, "Craftsmanship", https://www.jonkolko.com/writing/craftsmanship. Secondary (quotes Cooper's 2008 keynote, "to get it right, not to get it fast").
8. Wikipedia, https://en.wikipedia.org/wiki/Alan_Cooper_(software_designer) and https://en.wikipedia.org/wiki/Persona_(user_experience). Secondary.
9. Moggridge and Norman, Core77 pieces on design thinking (2010), used here only for the contrast in Tensions. Primary for their authors.
