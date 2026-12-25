# Disney's twelve principles of animation, and how they apply to UI
Contents: What it is, History, What they believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.

What it is: twelve craft rules from Disney animators Frank Thomas and Ollie Johnston, in the book *The Illusion of Life: Disney Animation* (1981). Where: USA (Disney studio), rules from the 1930s, book 1981. Why it matters for screen UI: they are the oldest tested language for weight, timing and attention in moving things, and the first UI papers on animation borrowed them directly. They also fail in places on screens, and the best critics say where.

## History
- The principles come from Disney animators from the 1930s, who were trying to make drawn characters obey physics and show feeling [1]. Thomas and Johnston wrote them down in 1981 [1].
- The book is called the "Bible of animation" by some, and an online poll in 1999 voted it the best animation book [1]. (Wikipedia gives these as reported claims.)
- John Lasseter carried them into 3D computer animation in a 1987 SIGGRAPH paper [1]. I could not fetch that paper. Its content here is unverified.
- Bay-Wei Chang and David Ungar (Stanford and Sun) were first to use them on a UI: the Self interface, UIST 1993. They built on Thomas and Johnston and on Lasseter [2].
- Rachel Nabors, Val Head, Josh Comeau and Pasquale D'Silva all refer to the twelve. Each one picks a few and drops the rest [3][4][5][6].
- Issara Willenskomer says they have no relevance to UI. He says they solve character appeal and quality control for a studio, not usability [7].

## What they believed
1. Motion must feel like it obeys weight and inertia. Timing tells the viewer what the object is made of [1].
2. Anticipation: a small move the other way before the main move. It tells the eye what comes next [1][2].
3. Staging: show one idea so that it is "completely and unmistakably clear". Thomas and Johnston's words, quoted in [1].
4. Slow in and slow out: more frames at the start and end of a move, fewer in the middle [1][2].
5. Follow through and overlapping action: parts keep moving after the main body stops, then settle. A "moving hold" keeps a still pose alive [1].
6. Arcs: natural movement follows curves, and mechanical movement follows straight lines [1][2].
7. Secondary action must support the main action. If it pulls attention away, cut it [1].
8. Exaggeration: stay true to reality but push it. Pure imitation looks dull [1][2].
9. Squash and stretch gives weight and flexibility, and volume must stay the same [1].
10. Appeal is the charisma of a character. Solid drawing is volume and weight. Straight ahead versus pose to pose is a choice of method [1].

## How they worked
- Pose to pose: draw key poses first, then fill the in-betweens. Computers now do the filling, so the animator's job is the key poses and the spacing [1].
- Animators drew the arc of a move lightly on the paper and erased it later [1].
- Timing is frames per action. More frames means slower [1]. In UI the same idea is duration plus curve.
- Chang and Ungar built a working test bed (the Self interface) and tuned it. They saw that glitches in an animated object bother users more than glitches in a static one [2].

## What they refused
- Linear, equally spaced motion. It looks "artificial and dead" [2].
- Sudden appearance and disappearance. Cartoon characters do not vanish in one place and appear in another [2].
- Twins: left and right sides that mirror each other look lifeless [1].
- In the UI version: no silliness. Chang and Ungar keep "solidity and physicality" from cartoons and leave out "silliness and manic action". They also refuse surprise gags, because anticipation that points at the wrong action would disturb a user [2].

## Decisions to study
1. Self menus that grow out of the button (Chang and Ungar, 1993). A menu "transforms smoothly" from the button to the open menu and shrinks back. It teaches that an appearing element should start from its source [2].
2. Dissolve through, not jump. In Self an object rises through the pile with a dissolve when it changes layer. The authors note it makes the object feel more solid, even though real things do not do that [2].
3. No cartoon effects while the user holds the object. Slow in, anticipation and follow through are not imposed when the user drags it. The user is the animator then [2].
4. Wiggle at the end of a move (follow through) and arrows that make the target jolt on contact. It teaches that an end state can carry a little energy [2].
5. Pasquale D'Silva's warning on springs (see transitional-interfaces.md): follow through that lasts too long becomes "mushy" and holds the eye [6].
6. Squash and stretch on SVG icons (Comeau, 2026). A small stretch with the arrow tip pulled in. He suggests 25 to 50 percent of a strong demo value for balls, and subtle values for icons [5].

## Techniques and numbers
- Motion blur rule from cartoons: if an object moves more than half its size (or its full size) between two frames, add blur or a smear [2].
- Self ran at 20 to 30 frames per second during drags and kept the loop flicker free [2].
- Anticipation in UI: "small, quick contrary movement" before a move that the system starts [2].
- Ease on everything: boxes, menus, arrows, dissolves and text fades all use slow in and slow out [2].
- Fast as legibility allows. With blur, a cross-screen move can take only two frames [2].
- Staging in UI terms: keep one focal element in a transition and let the rest follow it (see material-motion.md, Continuity).
- Nabors names the same set as effects UI can express: causality, feedback, relationships, progression, physics, transition [3].

## Rules for screen UI (Loupe's reading)
1. Never cut between two states that the user must relate. Move, grow or dissolve one into the other. Check: record the screen at 60 fps; no element appears or vanishes in a single frame, except by design.
2. Use slow in and slow out for every system-driven move. Check: no `linear` easing on position or scale (loaders and progress are the exception).
3. Match the easing to direction: decelerate to enter, accelerate to leave. Check: entering curves start fast and end soft; exit curves are the reverse.
4. Add anticipation only where the system starts a big move on its own. Check: it is under about 100 ms and the same direction logic is used everywhere. Do not add it to a tap response.
5. Give fast, large moves a smear or fade so the eye can track them. Check: no object moves more than half its own size between two frames, or it has blur or a trail.
6. Keep the end state calm. Use at most one overshoot, and only when the move has momentum. Check: count the overshoots; more than one needs a written reason.
7. Secondary motion supports the main move. Check: remove each secondary animation; if the main move still reads, the secondary one was decoration.
8. Do not impose cartoon motion while the user drags. Check: during a drag the element follows the finger 1:1, with no easing on the tracking.
9. Exaggerate only what must be seen: a new item, an error, a completed save. Check: at most one exaggerated element on screen at a time.
10. Keep the character of the product. Do not copy playful squash and stretch into a serious tool. Check: one sentence in the motion guide states the personality, and each effect matches it.

## Tensions
- Issara Willenskomer says the twelve principles are irrelevant to UI and that motion is not the same as animation [7]. Chang and Ungar, Nabors, Comeau and Apple's physics (Ording, Chaudhri) show use for at least a third of them. A fair reading: use the physics group (slow in and out, follow through, arcs, squash) and ignore the character group (appeal, solid drawing, straight ahead).
- Pasquale D'Silva says that knowing "Disney's 12 principles" is not enough: it is "optical toil" if you over-animate [6].
- Rams-style calm says do less. Disney says exaggerate. The UI answer from Chang and Ungar: exaggerate cues, not silliness; Head: keep animation for the key moments [2][4].
- Interruption. Cartoons are passive and play to the end. UI is interactive, so the user may break any move [2]. The twelve principles have no rule for that. Springs do (see spring-animation.md).

## Go deeper
- Chang and Ungar, "Animation: From Cartoons to the User Interface" (UIST 1993). The best bridge from the principles to UI. http://bibliography.selflanguage.org/_static/animation.pdf
- Thomas and Johnston, *The Illusion of Life* (1981). Copyrighted. Buy it or borrow it. I did not read it.
- Lasseter, "Principles of traditional animation applied to 3D computer animation" (SIGGRAPH 1987), doi:10.1145/37402.37407. I could not fetch it.
- Val Head, "Designing Interface Animation" (book, 2016) and her Fast Company piece on Disney's principles for web designers (blocked for me).
- Josh Comeau, "Squash and Stretch". https://www.joshwcomeau.com/animation/squash-and-stretch/

## Sources
1. https://en.wikipedia.org/wiki/Twelve_basic_principles_of_animation (secondary, for dates and basic definitions)
2. http://bibliography.selflanguage.org/_static/animation.pdf (primary, Chang and Ungar 1993, read in full)
3. https://alistapart.com/article/web-animation-at-work/ (primary, Nabors 2014)
4. https://alistapart.com/article/ui-animation-and-ux-a-not-so-secret-friendship/ (primary, Head 2014)
5. https://www.joshwcomeau.com/animation/squash-and-stretch/ (primary, Comeau 2026)
6. https://medium.com/feed/@pasql (primary, D'Silva, "Sculpting Software Animation", 2018, via RSS)
7. https://medium.com/feed/ux-in-motion (primary, Willenskomer, "Motion design in digital products: a white paper", 2018, via RSS)
Not read: *The Illusion of Life* itself; the Lasseter paper; the Frank and Ollie site (down); Head's Fast Company article (403).
