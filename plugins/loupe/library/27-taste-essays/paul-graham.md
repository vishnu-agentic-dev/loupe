# Paul Graham
Who: programmer, essayist, painter-trained, co-founder of Viaweb and (unverified) Y Combinator. Where: USA, essays online from the early 2000s; the pieces read here run from 2002 to 2023. Why they matter for screen UI: he turns "taste" from a mood into a practical skill with a checklist of named qualities, and he explains why a maker must be a user of the thing.

Contents: Life and influences, What they believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.

## Life and influences
- He studied painting at an art school and then worked as a programmer. He says he lived for a few months in Florence and decided that 1450 Florence was "New York" in spirit [6]. The art side shapes his taste essays [1][3].
- He worked at Viaweb. It appears in his stories of design choices: when the team could not choose between two options, they asked what competitors would hate most [3].
- He designed a new dialect of Lisp and treated it as a design job, not research [4]. He used the habit of design thinking on code.
- His first big collection is "Hackers & Painters" (15 essays, noted on the page of [1]). The title essay compares making software to painting [3].
- Sources he leans on for taste: G. H. Hardy, Thomas Kuhn and Ben Rich of Lockheed's Skunk Works (the epigraphs of [1]). "Taste for Makers" (2002) is the core text. "How to Do Great Work" (2023) is the long recipe [2].
- Whom he shaped: start-up and maker culture, through the essays (unverified as to scale).

## What they believed
1. Taste is not only personal preference. If it were, nobody could get better at design, and everybody's taste would already be perfect. But people do get better, and then they see that their old taste was worse [1].
2. The same qualities of beauty show up in maths, painting, writing, architecture and code [1]. His list: simple, timeless, solves the right problem, suggestive, often slightly funny, hard, looks easy, uses symmetry, resembles nature, is redesign, can copy, is often strange, happens in chunks, is often daring [1].
3. Simple means few structural elements, not a pile of ornament. Ornament is not bad in itself. It is bad when it hides weak form. When you cannot add ornament you must deliver substance [1].
4. Aim at timelessness. If you can imagine someone beating you, do it yourself. Making something that would have pleased people in 1500 is a good bet for 2500 [1].
5. Solve the right problem. His example: four stove dials in a row are a simple answer to the wrong question. Put the dials in the same square layout as the burners [1].
6. Ugliness is easier to see than beauty. Great work often starts when an expert sees a hack and thinks "there must be a better way". The recipe is "very exacting taste, plus the ability to gratify it" [1].
7. Design is for people. A good design starts from who uses it and what they need (not what they say they want, as a doctor treats the illness and not the symptom). You get good design most often when the designer is in the user group [4].
8. A great work is better than it has to be. Leonardo painted each leaf of a bush behind a portrait. Unseen details add up and become visible [3].
9. Style is what you cannot help. Trying to have a distinctive style is affectation. Try to do the best job and you will be distinctive anyway [1][2].
10. Make successive versions. Start small, try the simplest thing that could work, put it in front of people, evolve it. An early version that people call a toy is a good sign [2].

## How they worked
- He treats redesign as the normal path. "Experts expect to throw away some early work." Leonardo drew a line five or six times. The Porsche 911 back came from redesign of an awkward prototype [1].
- Oil paint is his model for a medium: you can change your mind, and the prototype can grow into the finished work. He wants software to work the same way. His rule: always have working code [4].
- He cultivates dissatisfaction. If you are not bothered by your draft, you are not looking [1].
- For writing he is explicit: write a bad version fast, rewrite over and over, cut, use a conversational tone, read aloud, print drafts, ask friends which bits drag [5].
- He expects most ideas to appear after you start. "80% of the ideas in an essay happen after you start writing it, and 50% of those you start with are wrong" [5].
- To start work he reads what he has so far, and spots something wrong, and is off [2].

## What they refused
- The view that "taste is subjective" as an end of discussion. He calls it a way to prevent disputes, not a truth [1].
- Ornament as camouflage. "Swooshes and curlicues" and pompous prose are evasion, because underneath there is not much going on [1].
- Designing for "idiots". If you think you design for idiots, the result will not be good even for them [4].
- Design by committee as default. Design usually needs one person in control [4].
- Fashion and prestige. Fashion changes. Prestige is a late sign. Ask how well the work could be done [1][2].
- Chasing an imaginary "more sophisticated" audience instead of making what you want [2].
- Copying features that are flaws. The easiest features to copy are the flaws a great work succeeded despite [2].

## Decisions to study
- The stove dials [1]. Teaches: map controls to the object they control. A row of dials makes the user stop and think each time.
- Times Roman against sans serif in body text [1]. He argues that for legibility letters must be easy to tell apart, and a Times lowercase g differs more from y than a sans g does. Teaches: solve the real problem (legibility), not the fashionable one. (Disputed: see Tensions.)
- Leonardo's juniper bush [3]. Teaches: effort on unseen detail is not waste. It builds the whole feeling.
- Oil paint over tempera [1][4]. Teaches: the medium must allow change. A UI built in a tool that makes change cheap gets better.
- Jane Austen reading aloud to her family [4]. Teaches: calibrate on real users all the time. It keeps work from becoming self-indulgent.
- Improving the problem, not only the solution [1]. Physics advanced faster when the problem became predicting observable behaviour. Teaches: when a design is stuck, restate the problem first.

## Techniques and numbers
- The 14 qualities in [1] work as a review checklist (see Beliefs, point 2).
- "Writing, Briefly" took 67 minutes: 23 to write and 44 to rewrite [5]. About two thirds of the effort was revision.
- Deep work limit: some hard kinds of work can be done only four or five hours a day, ideally in contiguous blocks [2].
- Consistency compounds: a page a day is a book a year [2].
- Faces and eyes: a branch angle moved by five degrees goes unseen, an eye moved by five degrees is noticed. Where users look closely (text, numbers, faces), errors cost more [1].
- Line drawings need near perfection, because there is no room to hide. Sparse screens are like line drawings [1].
- Test of an idea: "novel and obvious at once" is probably good [2].
- Avoid two traps in version two: too much new stuff in the first version, and the "second system" [2].

## Rules for screen UI (Loupe's reading)
1. Remove ornament until the form stands alone. Check: hide each decorative element in turn. If the screen's purpose still reads clearly, leave it hidden.
2. Lay controls out in the same arrangement as the things they control. Check: a first-time user can say which object a control acts on without reading its label.
3. Write the real problem in one sentence before you draw. Check: the sentence is in the design note and the main element of the screen serves it.
4. Offer a few basic elements that combine, not many special cases. Check: list the screen's primitives. Each feature that can be built from existing ones is built from them.
5. Finish what nobody sees. Check: list five rarely seen states (empty, error, offline, loading, long text). Each has designed content and spacing.
6. Plan to throw away the first version. Check: the history shows at least two clearly different attempts, and the shipped one is not the first.
7. Put it in front of one other person early. Check: a person who is not the author has used a working build before the work is called done.
8. Name the user group and do not talk down to it. Check: the persona line contains no condescension, and the designer would use the product.
9. Pick function over fashion. Check: for each visual effect, state the job it does. Remove effects whose only reason is "it is current".
10. Have the confidence to cut. Check: for each element ask "would I miss it if it were gone?" and remove those with a "no".
11. Use a flexible medium for exploration. Check: a design can be changed and re-run in minutes, and the prototype grows into the product (not a throwaway).

## Tensions
- Against Rams and Vignelli on type: his sans against serif remark clashes with the Swiss school. His claim is about long text, and modern screen sans faces with open apertures reduce the problem (my note, not his). Treat it as a rule for legibility, not a ban.
- Against calm and quiet: "slightly funny" and "often strange" are not what a calm minimal display asks for. Use them as permission for small wit, not as a default [1].
- Against Gruber and Mod: he asks for few elements and no ornament. Gruber argues that a clickable thing must look clickable. Simple is not a license to hide the affordance.
- Against Rubin: he treats taste as learnable and open to argument [1]. Rubin trusts a felt signal and warns against the intellectual "this makes sense" [Rubin file].
- Against Glass: Glass says your taste is "killer" from the start. Graham says your old taste was not just different but worse [1]. Both can be true: early taste is good enough to see failure, and it keeps changing.
- His advice is for makers of ambitious work, not for UI. "Symmetry" and "daring" do not give pixel values. An AI must not stretch them (for example, symmetry is a way to reach simplicity, not a layout rule) [1].

## Go deeper
- "Taste for Makers" (2002): https://paulgraham.com/taste.html. The checklist of beauty. Short and dense.
- "How to Do Great Work" (2023): https://paulgraham.com/greatwork.html. The full recipe: interest, frontier, gaps, successive versions, taste, earnest, morale.
- "Hackers and Painters" (2003): https://paulgraham.com/hp.html. Making software as making a painting. The Leonardo juniper passage.
- "Design and Research" (2003): https://paulgraham.com/desres.html. Design as "new vs good", the user as the axiom, the prototype that becomes the product.
- "Writing, Briefly" (2005): https://paulgraham.com/writing44.html. A rewrite loop you can copy for UI copy.

## Sources
1. https://paulgraham.com/taste.html: "Taste for Makers", Feb 2002. Read in full. Primary.
2. https://paulgraham.com/greatwork.html: "How to Do Great Work", Jul 2023. Read most of it (about 80%, including the sections on taste, style, originality, versions, copying, colleagues, morale and the ending). Primary.
3. https://paulgraham.com/hp.html: "Hackers and Painters", May 2003. Read the sections on beauty, relentlessness, working cycles and the footnotes. Primary.
4. https://paulgraham.com/desres.html: "Design and Research", Jan 2003. Read in large part (user focus, "need not want", prototype and morale, single designer). Primary.
5. https://paulgraham.com/writing44.html: "Writing, Briefly", Mar 2005. Read in full. Primary.
6. https://paulgraham.com/gba.html: "The Word Hacker", Apr 2004. Read the first part (Florence passage, unruliness). Primary.

Claims not from these pages and marked unverified in the text: his role at Y Combinator.
