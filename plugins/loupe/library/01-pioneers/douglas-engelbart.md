# Douglas Engelbart
Who: American engineer who set out in 1951 to "augment human intellect", led the Augmentation Research Center at SRI, and gave the 1968 demo. Where: United States, 1925 to 2013. Why they matter for screen UI: he treated the screen, pointer, command language, training and working method as one system, and he is the strongest voice for tools that reward long learning, against "easy first".

Contents: Life and influences, What they believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.

## Life and influences
- Born 1925 on a small farm near Portland, Oregon, in the Depression. He studied electrical engineering at Oregon State, served as a Navy radar technician in the Philippines (1944 to 1946, dates unverified), and finished his degree in 1948 [3].
- In the Philippines he read Bush's "As We May Think" in a Red Cross library hut. He re-read it around 1960 and quotes it at length in his 1962 report [10][1].
- Radar gave him the picture of information on a screen. In 1951, newly engaged, he thought about his life goals and saw people at displays "flying around" in an information space [3].
- PhD at Berkeley (1955), then SRI from 1957. By 1959 he had approval for his own research. The 1962 report "Augmenting Human Intellect" came from two years of framing [3].
- J. C. R. Licklider at ARPA steered money to him. A first grant arrived in 1963. A NASA grant of Bob Taylor paid for the pointing-device tests of 1964 to 1965 [3][4].
- The lab peaked at 47 people. NLS was sold to Tymshare in 1977 and the lab's human-method work ended [3]. Many of his staff went to Xerox PARC [3][8].
- He founded the Bootstrap Institute in 1989 with his daughter Christina. He died on 2 July 2013 [3].

## What they believed
1. The goal is a more capable person, not a replaced one. "Augmenting human intellect" means faster and better comprehension and solutions to problems that seemed too complex before [1].
2. He did not mean "isolated clever tricks". He meant a way of working where hunches, trial and error and "feel for a situation" sit next to strong concepts, notation, methods and electronic aids [1].
3. The unit to improve is the whole system: human plus Artifacts, Language, Methodology and Training, which he called H-LAM/T [1].
4. Change in one part spreads. A better writing tool changes how drafts are made, which changes how you plan, which changes what you attempt [1].
5. People learn by small steps that are organised in hierarchies. Tools should help break a big problem into steps the person can walk through [1].
6. Working information should be explicitly structured, with names and links, because ideas form a network and print is linear [2].
7. Bootstrapping: the people who build the tools are the first users, and they improve the tools to improve their own work. Gains compound [1][3].
8. Speed matters most for people who use a tool every day. A skilled user will change views several times in seconds [2].
9. Software for experts should not be limited to the first hour. Christina Engelbart reports his bicycle versus tricycle image: anyone can ride a tricycle, but a bicycle takes you up hills [8].
10. He wanted collective capability to grow. Late in life he spoke of "collective IQ" and of improving the improvement process [3].

## How they worked
- He wrote a conceptual framework first, then a research plan, then built a lab. The 1962 report was a framework, with a fiction-style scenario of an architect and a "clerk" computer, written to give "a feeling for the richness" of the idea [1].
- He picked one first user group, programmers, because their results can be tested ("does it actually work?") and they already work with computers [1].
- He turned the team into the subject group. They moved all their own work online: specifications, memos, plans and code [2].
- He favoured rough scaffolding over careful engineering at first, with only enough measurement to know when something is better [1].
- He tested devices by experiment. In 1964 to 1965 the team compared six pointing devices on a display workstation running their text editor [4].
- Others did much of the building. Bill English built the mouse and produced the demo. Jeff Rulifson designed the NLS command language, as a temporary tool for software testing [9].

## What they refused
- Software as a set of clever tricks, cut off from method and training [1].
- General-purpose time-sharing for the public. His lab system "is not intended to serve a general community" and was shaped to the experiment [2].
- Simple first use as the whole goal. He expected people to invest time, as in learning a piano or a bike [8].
- Automating the old way of working. His daughter's line: why automate how you do things now, when a computer allows a new way? [8]
- Waiting for perfect science before building. He moved from controlled experiments to "turning loose" four to six people to improve their own work [1].

## Decisions to study
- The mouse (prototype fall 1964). Two wheels at right angles in a wooden shell, one button. The team tested it with a light pen, joystick, trackball-like devices and a knee device. The mouse won on speed and error, "even though it had never been used before". Three buttons was the compromise: they tried up to five, and three was all that fit [4].
- The five-key chord handset ("keyset"). 31 chords in cases. One-handed typing was slower than two-handed typing, but with the keyset on one hand and the mouse on the other, the combined speed and smoothness were better. About 5 hours of practice made it worth using [2][4].
- View control. Three independent settings: level (show only statements down to depth L), truncation (first T lines of each), and content filter. A user could change them several times in seconds. Frozen statements stayed fixed at the top while the rest scrolled [2].
- Verb-noun commands with feedback. Type "D" "W" for Delete Word, then point. A command line showed the state, and the pointer showed an up arrow when a select action was valid and a plus sign when it was not [2].
- The 1968 demo (9 December, Fall Joint Computer Conference, San Francisco). About 90 minutes on a 20-foot screen. Engelbart sat at a Herman Miller console, ran NLS on a machine 30 miles away, and brought colleagues in by live video. It showed the mouse, outline editing, hypertext links, multiple windows and shared-screen work [5][6][3].
- Names that survive edits. Statements carry a number (which changes with structure) and a name (which stays). Links by name keep working [2].

## Techniques and numbers
- Four augmentation means: artifacts, language, methodology, training [1].
- Process hierarchy and "executive capability": the habit and strategy that chooses which sub-process to call [1].
- Mouse test: 6 devices, 1964 to 1965. US patent filed 1967 ("X-Y position indicator for a display system"), granted 1970 as 3,541,541 [4].
- Early mouse cord ran from the front and tangled, so the cord was moved to the top end [4].
- Keyset: 5 keys, 31 chords, 5 hours to useful skill. For text over about 10 characters, people returned to the keyboard [2].
- Shared screens: a conference room with six displays for 20 people. One person controlled; others had mice that moved a large arrow with no control function [2].
- Design description for a control language: concise, unambiguous, canonical, natural, easy to compose and change [2].
- Console set-up: 12 CRT stations on one time-shared computer [2].
- Demo outline slogans: empirical, evolutionary, whole-system, bootstrapping [6].

## Rules for screen UI (Loupe's reading)
1. Design the tool, the vocabulary, the working method and the way people learn it as one thing. Check: for each feature, write its name, the habit it supports and where a user learns it; any blank is a gap.
2. Give every frequent action a faster form that can be learned in use. Check: a daily user does a repeated task measurably faster in week four than in week one.
3. Offer several views of the same content. Check: any long document or list has an outline or collapsed view and a filter, and the user can switch in one action.
4. Give content stable names, and link by name or ID. Check: reorder or move items; every link and reference still resolves.
5. Say what the next input will do. Check: while a command is half-entered, the screen shows the command so far and the pointer or highlight shows whether the target is valid.
6. Reduce hand movement. Check: count hand moves between pointer and keys for the five most common tasks; look for a way to cut each count.
7. Choose input devices by timed tests, not by taste. Check: five people, same task, each input method; compare time and errors.
8. Use your own product for your own work. Check: the team does its planning, notes and bug tracking in it.
9. Show a second person's pointer without giving it control. Check: in any shared view, a viewer can point (visible arrow) and cannot edit.
10. Pick one measurable aim at the start, build rough, then compare. Check: the aim is written as a number or time (for example "make the weekly report in 5 minutes") and measured on the first prototype.

## Tensions
- Against Jobs and Apple: one button, no keyset, learn in minutes. Tesler says Apple wanted people to figure it out in the first few minutes in a shop. Christina Engelbart replies that this caps what people reach [8]. Tesler agreed this criticism is "fair", and still defends simple first use [8].
- Against Tesler on modes. NLS used a prefix grammar (verb first) with many modes. Tesler says the design was meant as a temporary tool for software testing, and that outside text entry nearly every key and click changed the mode [9]. See tesler file.
- Against Nelson on hierarchy. NLS stored everything as numbered outlines. Nelson calls hierarchy a trap [see nelson file].
- Against Licklider on framing. Licklider describes a partnership of unlike partners. Engelbart extends a human with trained skill.
- On screens that people glance at or touch: chorded two-handed input and long training do not suit a phone, a vehicle display or a quick demo. Keep the principle (an expert path and live views), not the keyset.

## Go deeper
- "Augmenting Human Intellect: A Conceptual Framework" (1962). Start with section I, then the architect scenario, then section IV on bootstrapping: https://www.dougengelbart.org/content/view/138/
- Engelbart and English, "A Research Center for Augmenting Human Intellect" (1968), the paper that goes with the demo: https://www.dougengelbart.org/content/view/140/000/
- The demo, with an outline of what Engelbart said, made by Christina Engelbart and Bret Victor: https://www.dougengelbart.org/content/view/374/
- "A Lifetime Pursuit" (short biography) and "Firsts: The Mouse": https://www.dougengelbart.org/content/view/183/ and https://www.dougengelbart.org/content/view/162/000/
- 99% Invisible, episode 149 "Of Mice and Men", for the Engelbart versus Jobs argument in plain talk: https://99percentinvisible.org/episode/of-mice-and-men/
- Tesler, "A Personal History of Modeless Text Editing and Cut/Copy-Paste" (2012), for the best critique of NLS from inside: http://worrydream.com/refs/Tesler%20-%20A%20Personal%20History%20of%20Modeless%20Text%20Editing%20and%20Cut-Copy-Paste.pdf

## Sources
1. Douglas Engelbart, "Augmenting Human Intellect: A Conceptual Framework", SRI, October 1962. Primary. Read sections I, II-A to II-C (part), III-A (Bush), IV, and the start of III-B. https://www.dougengelbart.org/content/view/138/
2. Douglas Engelbart and William English, "A Research Center for Augmenting Human Intellect", AFIPS FJCC, 1968. Primary. Read about 60 percent: user system, file structure, view control, control language. https://www.dougengelbart.org/content/view/140/000/
3. Doug Engelbart Institute, "A Lifetime Pursuit" by Christina Engelbart. Secondary. https://www.dougengelbart.org/content/view/183/
4. Doug Engelbart Institute, "Firsts: The Mouse" (includes Engelbart's own words from Wired 2004). Secondary with primary quotes. https://www.dougengelbart.org/content/view/162/000/
5. Doug Engelbart Institute, "Firsts: The Demo". Secondary. https://www.dougengelbart.org/content/view/209/448/
6. Doug Engelbart Institute, "1968 Demo Interactive" (outline of the on-screen presentation). Secondary. https://www.dougengelbart.org/content/view/374/
7. SRI International, "The computer mouse and interactive computing". Secondary. https://www.sri.com/hoi/computer-mouse-and-interactive-computing/
8. 99% Invisible, "Of Mice and Men", episode 149, January 2015 (transcript; Larry Tesler and Christina Engelbart interviewed). Secondary with primary voices. https://99percentinvisible.org/episode/of-mice-and-men/transcript/
9. Larry Tesler, "A Personal History of Modeless Text Editing and Cut/Copy-Paste", interactions, July+August 2012. Primary for Tesler, secondary on NLS. http://worrydream.com/refs/Tesler%20-%20A%20Personal%20History%20of%20Modeless%20Text%20Editing%20and%20Cut-Copy-Paste.pdf
10. Doug Engelbart Institute, "Vannevar Bush Symposium" page (Engelbart's first reading of Bush). Secondary. http://www.dougengelbart.org/events/vannevar-bush-symposium.html
