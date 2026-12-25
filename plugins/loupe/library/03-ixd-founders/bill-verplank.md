# Bill Verplank
Contents: Life and influences, What they believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.

Who: Interaction design pioneer, engineer, teacher, and co-namer of "interaction design". Where: US (Stanford, MIT, Xerox PARC, IDEO, Interval Research), 1960s to now. Why they matter for screen UI: he gave the field its shortest working frame (how do you do, feel, know) and a clear rule for choosing a control (button or handle), both of which fit a glanceable display with a physical dial.

## Life and influences
- He took a mechanical engineering degree at Stanford (1965), then a PhD at MIT (1977) in man-machine systems under Thomas Sheridan. The thesis was on work-load in manual control [2]. So he began as a control engineer, not a graphic designer.
- From 1978 to 1986 he worked at Xerox PARC and the Office Systems Division. He helped refine the Xerox Star interface and the mouse [2].
- From 1986 to 1992 he worked with Bill Moggridge at ID Two and IDEO. They brought graphical interfaces into product design and coined "interaction design" in the mid-1980s [2][7]. For Verplank it was the computer-science term "user interface design", moved over to industrial design [7].
- From 1992 to 2000 he led design and research on collaboration, tangibility and music at Interval Research. From 2000 he worked at Stanford CCRMA with Max Mathews and helped start NIME (New Interfaces for Musical Expression) [2].
- He taught at the Interaction Design Institute Ivrea (2000 to 2005). He still teaches CS147, Interaction Design Studio, at Stanford [2][3].
- His main sources are Robert McKim (visual thinking), Marshall McLuhan (hot and cool media), Kevin Lynch (imageability of cities), Piaget and Bruner (enactive, iconic, symbolic thinking), and Henry Dreyfus (design for human use) [1].

## What they believed
1. Interaction designers answer three questions: How do you do? How do you feel? How do you know? Even a light switch needs all three [1].
2. Computers made products "plastic" in behaviour. Industrial design grew with plastics (any shape). Interaction design grows with computers (any response). The new materials are mappings (what an input does) and modes (how the response changes) [1].
3. The longer the delay and the greater the distance between doing and feeling, the more the user depends on knowledge. A light switch is easy because the lamp answers at once [1].
4. A button is discrete and symbolic. A handle is continuous and analogic. With a handle, a sequence of presses becomes a gesture. His rule: buttons for precision, handles for expression [1].
5. Media are "cool" (vague, invite completion) or "hot" (definite, complete). Designers must choose between suggestion and clarity, metaphor and model, poetry and law. The best web pages use cool attractors for new visitors and hot detail for facts [1].
6. A novice needs a path (one step at a time). A learner needs a map. Experts hold both. Good interactions allow movement between them [1].
7. Computers are not brains, tools, media, life, vehicles or fashion alone. Each paradigm has a goal, a style and a failure. "Beware fanatics." Invent your own and work in multi-discipline teams [1].
8. Sketching is how a professional keeps craft and design together: see, imagine and draw at the same time, then criticise in a separate phase [1].

## How they worked
- He thinks with a pen. His interview in *Designing Interactions* is known for sketching while he talks [2].
- He keeps many alternatives alive. His warning: iterating on a single design means no comparison is made and the criteria are never challenged [1].
- He uses phases, not one blurred mode: Express (many options), Test, then Cycle (choose the next strategy). Brainstorming needs "fluency and flexibility", so criticism waits [1].
- He builds. He made the Plank haptic controller with Gurevich and Mathews [4] (build details unverified: the paper text could not be read). His controller course (Music 250a) asks when to use buttons or handles, what sampling rate and resolution are needed, and how to test a new device [6].
- He checks a design against four columns: motivations, meanings, modes, mappings. Overview at the top, detail at the bottom. These are concerns to check, not stages. A rough order is observation, invention, engineering, appearance [1].

## What they refused
- The single-paradigm view. "Computers are electronic brains" ends in anthropomorphism and a "better mirror". "Computers are tools" ends in no fun, "user friendly". Media ends in a digital divide [1].
- Craft without principles. He says computer work drifts to "hunch, hack, hunch" with no time to step back. He wants anticipation and reflection too [1].
- One-design-at-a-time iteration [1].
- Treating the user as a fixed type. Different situations call for path or map knowledge [1].

## Decisions to study
- **Xerox Star mouse (1978 to 1986).** His line: the mouse is a handle for moving among millions of pixels, with a button to pick one [1]. Teaches: a good device pairs one continuous input with one discrete input.
- **The Plank (2002).** A simple one-axis force-feedback controller for music, listed on his CCRMA page [4][5] (design details unverified: the paper text could not be read). Teaches: "feel" can be designed with very few parts.
- **Scanned synthesis (Interval, with Rob Shaw and Max Mathews).** A person moves a wave shape at hand speed while it is read out at audio speed, so they feel what they hear (unverified: from memory of the Plank paper, not read here). Teaches: a tight two-way loop makes a hard system controllable.
- **Do, feel, know as a teaching frame (CS147).** One question set that works for a lamp or a phone app [1][3].
- **Naming the field with Moggridge (about 1984 to 1986).** A new name gave a new job to designers [2][7].

## Techniques and numbers
- Do/feel/know audit [1]: for each control write what the user does, what they feel back, what they must know.
- Button or handle [1]: discrete choice means button, continuous or expressive means handle.
- Lynch's five elements applied to interfaces [1]: landmark, district, edge, path, node. Paths are command sequences. Districts are modes or choices. Edges between modes should be visible. Put memorable graphic marks at nodes.
- Four-column check [1]: motivation, meaning, mode, mapping.
- Piaget/Bruner ladder [1]: enactive (do), iconic (see), symbolic (read). Teletype was symbolic. GUI was iconic. He expected the next style to be enactive (tangible).
- Plank figures (servo rate, sensing bits, force) were cut: the paper text could not be read, so they could not be checked.
- Phase plan [1]: Express, Test, Cycle.

## Rules for screen UI (Loupe's reading)
1. Write the do/feel/know line for every control. Check: each screen has three short lines per control, and "know" never says "the user will figure it out".
2. Pick button or handle on purpose. Check: continuous quantities (volume, zoom, brightness) use a slider, dial or drag. Exact values also have a typed or stepped path.
3. Keep the gap between doing and feeling small. Check: visible change within 100 ms of input (unverified figure, common HCI guidance) and in the same place as the input. If the effect is far away, add a label or preview.
4. First-timers get a path, returning users get a map. Check: the first run is a short linear sequence. After a week the user can name the main areas without help.
5. Show the edges of modes. Check: a screenshot alone says which mode the user is in.
6. Put a landmark at each hub screen. Check: each hub has one unique, memorable mark (shape, colour block, big number) not shared by other screens.
7. Use cool for invitation and hot for fact. Check: home and empty states suggest; settings, safety and numbers are exact.
8. Sketch three real alternatives before building a key screen. Check: three sketches exist, with one line each on why the chosen one wins.
9. Keep generating and judging in separate passes. Check: the notes show an "options" pass before a "criticism" pass.
10. For a physical dial, design the feel. Check: detent count equals the number of discrete choices, and resistance rises at limits.

## Tensions
- Cooper and Norman want one coherent conceptual model. Verplank wants several scenarios and mixed metaphors in the early search [1].
- Touch screens turn most handles into buttons. Sliders and drags remain, but no force feedback. His handle idea is strongest with hardware knobs.
- His paradigm chart is from about 2001 and says the "computer as person" paradigm fails by promising too much [1]. Voice and AI assistants now revive that paradigm, so treat his verdict as a warning, not a proof.
- The text is a draft course note. It cites few measurements. The numbers above come from the Plank paper, not from user studies.

## Go deeper
- Interaction Design Sketchbook (PDF, CCRMA): https://ccrma.stanford.edu/courses/250a-fall-2004/IDSketchbok.pdf (his own framework, 17 pages).
- The Plank paper (NIME 2002): https://ccrma.stanford.edu/~verplank/ThePlank.pdf (haptics, simple parts).
- Music 250a course pages: https://ccrma.stanford.edu/courses/250a-fall-2004/ (the questions he asks designers of new controls).
- His interview in *Designing Interactions* (Moggridge, MIT Press 2007). The site designinginteractions.com no longer resolves, so I could not read it.
- SpoolCast episode 58, "The History of Interaction with Bill Verplank" (2008), listed on his Wikipedia page. I could not reach it.

## Sources
1. Verplank, Interaction Design Sketchbook (draft, 2001 to 2003), https://ccrma.stanford.edu/courses/250a-fall-2004/IDSketchbok.pdf. Primary (a draft marked "not for distribution beyond CCRMA course", but it is public on the CCRMA site). Read in full.
2. Wikipedia, Bill Verplank, https://en.wikipedia.org/wiki/Bill_Verplank. Secondary, for dates.
3. CCRMA people page, https://ccrma.stanford.edu/people/bill-verplank. Secondary (self-reported, 2009).
4. Verplank, Gurevich, Mathews, The Plank: Designing a simple haptic controller, NIME 2002, https://ccrma.stanford.edu/~verplank/ThePlank.pdf. Primary. Text could not be read on the second check, so Plank claims are marked unverified. Do not rely on it.
5. Verplank's CCRMA home page, https://ccrma.stanford.edu/~verplank/. Primary (a list of his course and workshop pages).
6. Music 250a / CS377C introduction and material pages, https://ccrma.stanford.edu/courses/250a-fall-2004/intro.html. Primary.
7. Wikipedia, Interaction design (history section), https://en.wikipedia.org/wiki/Interaction_design. Secondary. It cites Moggridge's book (p. 14) on "soft-face" and Verplank's help with the name.
