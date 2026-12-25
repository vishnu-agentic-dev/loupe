# Frank Chimero: the web essays
Contents: Who, Life and influences, What they believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.

Who: designer and writer whose talks-as-essays ask what screens and the web are made of, and what a person should build with them. Where: USA (New York), 2011 to 2025. Why they matter for screen UI: they give a material view of the web (it has a grain), a case for plain tools, and a view of AI as an instrument. His book *The Shape of Design* is already in the canon (see philosophy group). This file covers the web and tech essays only.

## Life and influences
- Frank Chimero runs a small design studio, Studio Frank. It began in 2002 as one man with a laptop at a desk in his apartment, and he says it was still that 15 years later [3][6].
- He made his first website in 1997 as a teenager, transcribing Radiohead's *OK Computer* lyrics, and he learned HTML by reading source [3].
- He co-founded Abstract (later acquired by Adobe) and was its head of design (2014 to 2016). He then led brand at Fictive Kin and Modern Treasury, and in 2025 returned to Studio Frank [6].
- Talks that became essays: "What Screens Want" (Build, Belfast, 14 Nov 2013), "The Web's Grain" (Webstock, 2015), "Everything Easy is Hard Again" (Mirror Conf, Oct 2017; Awwwards Berlin, 2018), "Beyond the Machine" (Kinference, Brooklyn, 14 Oct 2025) [1][2][3][4].
- Influences he cites: Eadweard Muybridge, James Burke's *Connections*, David Hockney's photo joiners, a Zen koan on beginner's mind, Brian Eno, Rick Rubin, Miyazaki, Akerlof's market for lemons [1][2][4][5].
- Brad Frost quotes his painter-at-the-easel passage on moving between part and whole (see brad-frost.md).

## What they believed
1. Screens have a grain, like wood. The grain is not a look. Screens are neutral about flat or skeuomorphic. The grain is "flux", the capacity for change [1].
2. Designing for screens is managing change over time. Half your work as a designer is the in-between moments, how elements adapt and morph [1].
3. Metaphors are padding that helps people grasp abstract computing. As people learn, the padding can shed, like training wheels [1].
4. The web is edgeless: no fixed page, a scroll in any direction, a spread of device sizes, and blurred lines between disciplines [2].
5. Responsive design's core pain is that an image keeps its proportion while text reflows, so side by side they never agree. It cannot be solved, only managed [2].
6. Work with the web's natural character. Sites that fight it (his "bicycle bear websites") are fragile and slow [2].
7. Assemble, do not subdivide. Draw the content first, then the box around it, as Hockney's joiners grow their own edges [2].
8. Clarity beats simplicity as a goal. Technology adds ("this and that"), so aim to channel it with clear framing, not reduce it [2].
9. Convenience trades autonomy for ease. Be mindful about what to give up [2].
10. Prefer simple designs over complex toolchains. Manage complexity by changing the design, not by adding tools [3].
11. Legibility of source is a core property of the web. It keeps the door open for the next maker [3].
12. The web needs "pockets of slowness". Be the tortoise: diligent, direct, purposeful [3].
13. AI is an instrument, not a tool or a crutch. "You use a tool, but you play an instrument." Practice and touch matter [4].
14. In a market of lemons, buyers cannot tell good from bad, so quality exits. Everyone can act reasonably and the system still degrades [5].

## How they worked
- He tests by listening to the material first: look at a plain HTML page with default styles, "mountains as mountains", before adding ideas [2].
- He writes down the technical needs of his practice. His list is short: simple responsive layout, web fonts and set text, performant images [3].
- He picks a few true things about a client, says them directly with a great photo, illustration or sentence, and adds a light touch. "No razzle-dazzle" [3].
- For each idea he borrows from other art forms (film, painting, music) and tests the analogy against the work [1][2][4].
- On AI he studies artists who worked with machines, not tech founders. He asks how they placed themselves relative to the machine [4].

## What they refused
- Aesthetic arguments for screen-native design (flat versus skeuomorphic) as a "shallow answer to a deep question" [1].
- Fancy sites that fight the medium, such as Apple's Mac Pro page: a scroll-hijacked, laggy, fragile page [2].
- Using more technology to fix the problems of technology: "like cleaning a grass stain by rubbing grass on it" [2].
- Churn for its own sake: package managers to install package managers, illegible generated markup [3].
- "Move fast and break things" as a personal philosophy, with no "go slow and fix things" [3].
- Treating AI output as a finished work, and the vibe-coder myth of "no skills needed" [4].

## Decisions to study
- The vanilla page test. An HTML page with no CSS is fluid, vertical and legible. Lesson: that is the baseline you must not break [2].
- Pairing image and text in a responsive row, the "source of all your sadness". Lesson: when image height grows with width and text height shrinks, add a breakpoint or stack them [2].
- Four ways to put two things next to each other in 20 years: tables, floats, flexbox, grid. Lesson: each solved the same problem again, so choose the simplest tool for the job [3].
- Hockney's joiners versus the Mona Lisa. Lesson: screens are assemblies of small, variable parts, not one fixed canvas [2].
- Three levels of flux (low, medium, high). Medium flux is assistive, descriptive animation (OS X genie effect, animated scroll to a section, progressive disclosure of a comment field). Lesson: motion explains behavior without heavy metaphor [1].
- The Eno and Miyazaki chapters of "Beyond the Machine". Lesson: put yourself beside or inside the machine as a player, not under it as a rubber stamp [4].

## Techniques and numbers
- Time to learn: five-year cycles. He wonders if he has twenty years of experience or "five years of experience, repeated four times" [3].
- Flux scale: low (table sort), medium (assistive animation and restructuring), high (immersive pieces, rare on the web) [1].
- Medium-flux examples: animated scroll after a nav click (keeps context), stateful toggle (displaces a list to save space), sticky label (keeps metadata visible), comment field with progressive disclosure [1].
- The sketch rule: start drawing the elements, then put the box around them [2].
- Common web designs follow the grain: flat colors and simple gradients (light, scale to unknown areas), big horizontal stripes (vertical bias), text as interface, blurred or tinted photos behind big type, product photos with props, mosaics [2].
- Three AI practice habits: study the instrument, set constraints (Eno's generative systems), keep your own touch on the output [4].
- A check on lemon markets: if a market has opaque quality and ads can buy placement, expect the good makers to leave [5].

## Rules for screen UI (Loupe's reading)
1. Start from semantic HTML that works with no styling, then add layers. Check: unstyled page is readable and usable in order.
2. Design for change, not for one frame. Check: every component lists its states and the transitions between them.
3. Use motion to explain relationships, not to decorate. Check: you can say what each animation teaches, such as where something came from.
4. Draw content first, then the container. Check: sketches or layouts begin with real content blocks, not empty frames.
5. Plan for the image-text conflict. Check: each side-by-side block has a defined stack point.
6. Pick the least heavy tool that meets the need. Check: each dependency is justified by a requirement you can name.
7. Keep source legible. Check: generated class names or markup can be read by a newcomer; no dead abstraction layers.
8. Ask what the user gives up for convenience. Check: any automated decision shows what it did and lets the user steer.
9. Keep what the user can see and what they can change both honest. Check: no screen hides the state it acts on.
10. When you use AI to make UI, stay in the loop as the one who plays. Check: a human sets constraints and edits the output, and you can explain each decision.
11. Do not chase novelty in structure. Check: a layout uses the platform's native behavior first (scroll, links, forms).

## Tensions
- Chimero, Rams and the canon agree on restraint. But he warns that "convergence and simplicity make poor goals". He wants clarity instead. Rams' "less but better" can be read as simplicity-first.
- Marcotte and Simmons (marcotte-simmons.md) add control with media queries and Grid. Chimero argues the web's grain is fluid and vertical and that you should work with it, which fits intrinsic design but not tricky art direction.
- Rauno Freiberg and Emil Kowalski (see their files) polish interaction with custom motion. Chimero would test each effect against flux and purpose.
- His wish in "Beyond the Machine" to rely on skill and discernment "rather than something so amorphous and transient as taste" differs from Saarinen's "taste is judgment under constraint" (linear-method.md). Both want skill, practice and discernment.
- For a fixed round display, such as a watch, the edgeless and fluid claim does not apply. The screen is a known size.

## Go deeper
- "The Web's Grain": https://frankchimero.com/blog/2015/the-webs-grain/ . The core essay.
- "What Screens Want": https://frankchimero.com/blog/2013/what-screens-want/ . Flux, metaphors, the horse.
- "Everything Easy is Hard Again": https://frankchimero.com/blog/2018/everything-easy/ . The case for simple stacks and legible code.
- "Beyond the Machine": https://frankchimero.com/blog/2025/beyond-the-machine/ . AI as instrument, four artists.
- "Selling Lemons": https://frankchimero.com/blog/2025/selling-lemons/ . A short account of why quality leaves bad markets.

## Sources
1. https://frankchimero.com/blog/2013/what-screens-want/ (primary; read about the first 40 percent, to the flux section)
2. https://frankchimero.com/blog/2015/the-webs-grain/ (primary; read in full)
3. https://frankchimero.com/blog/2018/everything-easy/ (primary; read in full)
4. https://frankchimero.com/blog/2025/beyond-the-machine/ (primary; read the opening, the Rubin and Eno sections and the section list)
5. https://frankchimero.com/blog/2025/selling-lemons/ (primary; read the first half)
6. https://frankchimero.com/ (primary; home page and about text)
Not fully read: the later artist sections of source 4 (Fellini, Herndon and Dryhurst, Miyazaki) and the second half of source 5. The "What Screens Want" essay was read to the flux section only.
