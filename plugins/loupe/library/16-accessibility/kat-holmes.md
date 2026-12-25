# Kat Holmes and Microsoft Inclusive Design
Contents: Life and influences, What they believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.

Who: Kat Holmes, designer and author of *Mismatch: How Inclusion Shapes Design* (MIT Press, 16 October 2018, 176 pages [6]), and one of the named authors of Microsoft's Inclusive design toolkit (2016) [1]. Where: United States, 2010s. Why they matter for screen UI: they turn "disability" from a trait of a person into a mismatch between a person and a design, and give a cheap method (the Persona Spectrum) to design for the edges first.

Coverage note: the toolkit text is read in full. Holmes's own talks and the book text were not reachable (publisher and TED pages blocked). Claims about the book come from the toolkit it grew out of, the publisher record [6], and are marked unverified where they go further.

## Life and influences
- Holmes is credited among the authors of the Microsoft toolkit "Inclusive: A Microsoft Design Toolkit", with Albert Shum, Kris Woolery, Margaret Price, Doug Kim and others. The text is dated 2016 and licensed CC BY-NC-ND [1].
- The toolkit thanks Jutta Treviranus (OCAD University, Inclusive Design Research Centre), Graham Pullin (University of Dundee, author of *Design Meets Disability*) and a Harvard Graduate School of Design faculty member (name lost in text extraction) for their leadership. These are the intellectual roots [1].
- Her role at Microsoft was principal director of inclusive design, and later she worked at Google as a UX director (general knowledge, unverified in the pages read).
- The book *Mismatch* appeared in the MIT Press "Simplicity" series (series editor John Maeda: unverified, general knowledge). Subjects in the library record: design, social marginality, social integration, anthropological aspects [6].
- Microsoft keeps the work alive on inclusive.microsoft.design with a manual (Inclusive 101), activity cards, an AI bias primer, and guidance on mental health and neurodiversity [3][4][7].

## What they believed
- Disability is a mismatch between a person and an interaction, not a health fact about the person. The toolkit's slide: disability is not equal to personal health condition; disability equals mismatched human interactions [1].
- The definition of disability moved. The WHO definition of 1980 put the limit in the person. The WHO view of 2001 and later puts it in the interaction between body and society [1].
- Designers exclude by default because they use their own abilities as the baseline. "There is no such thing as normal" [1].
- Exclusion can be permanent, temporary or situational: one arm, an arm injury, a new parent holding a baby. The same design gap hits all three [1].
- Solve for one, extend to many. A design made for a permanent limit often serves many more people. Captions began for people who are hard of hearing and now serve a noisy airport or a child learning to read [1].
- Human beings are the real experts at adapting to a bad design. The insight is in the adaptation people invent, so watch what people do, not what a persona says [1].
- Empathy through blindfolds and earplugs is misleading. Spend time understanding the person's own view [1].
- Inclusive design is a method; accessibility is an attribute. Inclusive design should raise accessibility but does not replace standards [1].
- Inclusive design does not mean one thing for all. It means a diversity of ways to take part, with a sense of belonging [1].
- More mobile technology means more moments of disability, because people use devices in changing places [1].

## How they worked
- Three principles, used as a checklist inside any existing process: Recognize exclusion, Learn from diversity, Solve for one extend to many [1][3].
- The toolkit adds to a normal design process "like ingredients in a recipe". It does not replace user-centred design; it puts diversity back in [1].
- The activity cards are grouped by stage: Get Oriented, Frame, Ideate, Iterate, Optimize. Each card has a purpose, steps that can be read aloud, materials and tips [2].
- Named activities include Persona Spectrum, Persona Network, Interaction Diary, Mismatch to Solution, Context and Capability Match, Simulations, Learn from the Experts, Human-to-Computer Role-Play, Computer Trust and Evaluate Technology's Role [2].
- People with lived experience are brought in as experts. The Microsoft site shows films with Victor Pineda, Haben Girma, Antoine Hunter and Rosemarie Garland-Thomson [3].

## What they refused
- The "average user". Personas built from one ability baseline hide who is left out [1].
- Disability simulation as the main empathy tool [1].
- Inclusion as a late patch or a compliance pass. The toolkit says its method "is not a process for meeting all accessibility standards" and should work together with them [1].
- Treating a separate product for disabled people as the answer. The target is one design that offers several ways in [1].

## Decisions to study
- Persona Spectrum (touch, see, hear, speak by permanent, temporary, situational). Touch row: one arm, arm injury, new parent. See: blind, cataract, distracted driver. Hear: deaf, ear infection, bartender. Speak: non-verbal, laryngitis, heavy accent. Lesson: a motorcycle rider with gloves and noise is a situational case of several rows at once [1].
- The arm count. In the US about 26,000 people a year lose an upper limb, but with temporary and situational cases the toolkit counts over 20 million (13 million temporary, 8 million situational). (Unverified on re-check: the PDF text could not be re-read, so treat these counts as approximate.) Lesson: size the market by situations, not diagnoses [1].
- Persona Network. A person is never alone; friends, coworkers and strangers share the situation. Lesson: design for the person who helps as well [1].
- Mismatch to Solution cards. Start from a recorded mismatch, then generate ideas from it. Lesson: the mismatch is the brief [2].
- In Pursuit of Inclusive AI (five bias types, starting with dataset bias, each with a childhood metaphor and a stress test). Lesson: the same method applies to model-based features [4].
- Live Captions and Immersive Reader (Microsoft's own listed examples) show the pattern: an access feature becomes a general feature [5].

## Techniques and numbers
- Persona Spectrum grid: 4 senses by 3 durations = 12 cells to fill in for any feature [1].
- Count of people affected: 26K permanent, 13M temporary, 8M situational (US upper-limb example) [1] (unverified on re-check).
- Three benefits of inclusive practice named by the toolkit: increased access, reduced friction, more emotional context [1].
- Activity stages: Get Oriented, Frame, Ideate, Iterate, Optimize [2].
- Computer Trust icebreaker: complete "I'd trust a computer to ___, but I'd only trust a human to ___" [2].
- Context and Capability Match: list the contexts a user moves through, and for each, what they can see, hear, say, touch and remember [2].

## Rules for screen UI (Loupe's reading)
1. Write each feature's mismatch as one line before drawing: "person X cannot do Y in situation Z because the design needs W". Check: the brief has at least one such line from a permanent, a temporary and a situational case.
2. Fill the Persona Spectrum for the main task. Check: a 4 by 3 grid exists and each cell names a changed input or output, not just a label.
3. Offer more than one input and output for the main task (touch, voice, button, visual, audio, haptic). Check: remove each channel in turn; the task still completes.
4. Assume gloves, glare, noise, one hand, a bumpy ride and a distracted mind as normal conditions, not edge cases. Check: run the main flow with one hand, in direct sunlight, with sound off.
5. Do not simulate disability and call it research. Check: at least one real user session or a cited account from a person with the limit.
6. Watch workarounds. Check: the research notes list at least three adaptations people made to current tools.
7. Keep a human in the loop for AI and voice features. Check: every automatic result can be corrected, and the data used for training or testing covers the users listed in the Persona Spectrum.
8. Use inclusive design to find ideas, and WCAG to verify. Check: the design review has both a mismatch list and a WCAG scan result.

## Tensions
- Holmes frames exclusion as mismatch; the WCAG view lists success criteria. WAI argues accessibility should stay focused on disability to keep research specific, while inclusive design widens the circle [wcag-and-wai.md]. Use both: WCAG for the floor, mismatch for the ideas.
- "Solve for one, extend to many" can be abused as a marketing line. Sara Hendren (see hendren-girma.md) warns against treating disabled people as inspiration for able users. Girma too: the design must be right for the disabled user first.
- Universal design (Mace) wants one design for all; Holmes accepts several ways in. See universal-design.md.
- The toolkit is a process aid, not evidence. It has few measured results (none found in the pages read).

## Go deeper
- Microsoft Inclusive Design home: https://inclusive.microsoft.design/. Principles, films and tools in one place.
- Inclusive 101 guidebook (PDF, CC BY-NC-ND): https://inclusive.microsoft.design/tools-and-activities/Inclusive101Guidebook.pdf. The best short read, about 58 pages.
- Inclusive activity cards (PDF): https://inclusive.microsoft.design/tools-and-activities/InclusiveActivityCards.pdf. Ready workshop steps.
- In Pursuit of Inclusive AI: https://inclusive.microsoft.design/articles/in-pursuit-of-inclusive-ai. Bias types for AI features.
- *Mismatch: How Inclusion Shapes Design* (MIT Press, 2018). The book itself; not read for this file.

## Sources
1. https://inclusive.microsoft.design/tools-and-activities/Inclusive101Guidebook.pdf and the same text in the downloaded toolkit manual PDF (primary: Microsoft Design, 2016; text extracted from the PDF, some words lost in extraction)
2. https://inclusive.microsoft.design/tools-and-activities/InclusiveActivityCards.pdf (primary: Microsoft Design)
3. https://inclusive.microsoft.design/ (primary: Microsoft Design home)
4. https://inclusive.microsoft.design/articles/in-pursuit-of-inclusive-ai (primary: Microsoft Design)
5. https://inclusive.microsoft.design/examples (primary: Microsoft Design examples list)
6. https://openlibrary.org/isbn/9780262038881.json and https://openlibrary.org/works/OL20186749W.json (secondary: library record for *Mismatch*)
7. https://inclusive.microsoft.design/tools-and-guidance (primary: tool list, mental health and neurodiversity pointers)
