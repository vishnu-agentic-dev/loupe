# Motion and animation
Covers:
- disney-twelve-principles.md: strong on the UI link (Chang and Ungar 1993 read in full) and on the critique; medium on the original, because I could not read *The Illusion of Life* or the Lasseter paper.
- ux-in-motion.md: medium. Five long posts and the course pages by Issara Willenskomer read. The manifesto and the twelve-principle article are blocked, so the definitions are partial.
- material-motion.md: strong. Material 1 archive pages and the Android M3 token file read in full. The live m3.material.io spec needs JavaScript and was not read.
- val-head-rachel-nabors.md: strong. About 14 primary articles and posts. The books were not read, only excerpts and publisher pages.
- transitional-interfaces.md: strong for D'Silva (all three essays) and Comeau (six articles). Thin on biography for both.
- spring-animation.md: strong. Three Apple talks (full transcripts), Apple HIG, Android source, Material, React Spring, Motion, Heckel and Comeau. No user studies exist in the sources.

## Ideas the field shares
1. Never swap states with a hard cut. Move, grow or dissolve one state into the next so the eye can follow. Chang and Ungar (1993), Head, Nabors, D'Silva, Apple.
2. Motion offloads thinking to the perceptual system. The user can stay on the task, not the interface. Chang and Ungar, Hudson and Stasko (via Nabors), Head.
3. Motion implies space. Where things come from and go is information. D'Silva ("spatial interfaces"), Material (continuity), Apple (symmetric paths), Willenskomer (spatial mental models).
4. Every animation needs a purpose that can be named. Nabors (five patterns), Head, Material, Apple HIG, Willenskomer (the story of the move).
5. Be fast. Short, eased moves; exit shorter than entrance; duration grows with distance. Material numbers, NN/g (100 to 500 ms, unverified: no NN/g page was read for this field), Willenskomer (300 to 400 ms for micro-interactions).
6. Easing is not optional. Linear looks dead. Use deceleration to enter and acceleration to leave. Chang and Ungar, Material, Head, Nabors.
7. Motion should be continuous in position and velocity, and should respond to the hand. Apple (continuity, redirection), D'Silva ("behaviour"), springs.
8. Restraint beats spectacle. Do not morph everything, do not bounce everything. D'Silva ("optical toil"), Willenskomer ("restraint", "single movement"), Head ("key moments"), Apple (bounce only with momentum).
9. Motion has a personality that must match the product. Head (brand in motion), Apple (stay in character), Material (cohesive), D'Silva (feeling over formula).
10. Motion can harm. Large moves, parallax and scroll jacking trigger vestibular symptoms. Offer reduced motion and replace travel with fades. Head, Nabors, Apple HIG, Comeau.
11. Write motion down. Tokens for durations, curves and springs; deliverables with numbers; a vocabulary of named effects. Material, Nabors, Head, Willenskomer.
12. Prototype and watch it moving. A static comp cannot judge motion. Head, Willenskomer (iterate; changing a velocity curve changes everything), D'Silva (hand animate a ball).

## Main disagreements
- Are Disney's twelve principles useful for UI? Chang and Ungar, Nabors, Comeau say yes (use the physics group). Willenskomer says no (they solve character appeal). Reading: use slow in and out, follow through, arcs, squash; ignore appeal and solid drawing.
- Springs by default or curves by default. Apple (2023) says spring by default, bounce 0. Material tokens still pair curves with durations for most moves. Head and Nabors wrote mostly in the curve world (CSS). D'Silva warns about heavy springs.
- Formula or feeling. Material and IBM supply numbers. D'Silva says be sceptical and "trust your eyes". Head, quoting Sarah Drasner, says custom curves build "motion equity". Both are right: numbers as a start, eyes as the judge.
- Delight. Material Expressive and Head's "surprise and delight" move toward emotion. Apple HIG says purposeful, brief, restrained. Head herself says delight cannot fix a bad base.
- Exit timing. Material: accelerate away, short. D'Silva: an exit that eases to a stop can show where the thing went. Comeau: for hover, fast enter and slow exit.
- Render or behaviour. Willenskomer's workflow is After Effects renders and specs. Apple and D'Silva say design the behaviour that reacts to the hand, which a render cannot show.
- Frequent interactions. Apple HIG says avoid motion on them. Material says make them fast and consistent. Nabors says add motion where state changes are hard to follow.

## The 10 strongest rules for screen UI
1. Never cut between related states. Check: in a 60 fps recording, nothing appears or vanishes in a single frame unless the change is deliberate and reduced-motion safe.
2. Name the purpose of every animation: transition, supplement, feedback, demonstration, decoration. Check: each entry in the motion spec carries one of those words, and decoration is limited to rare moments.
3. Keep durations on a short scale: 100 ms for small feedback, 200 to 300 ms for most changes, 400 ms as a ceiling for large ones; exit about 15 percent shorter than enter. Check: all durations in code come from tokens in this range; none above 400 ms without a written reason.
4. Use three named curves (decelerate to enter, accelerate to leave, standard between two on-screen places). Never `linear` for movement. Check: no raw `ease` keywords or one-off cubic-bezier values; each animation names its curve.
5. Anything the user can drag, throw or interrupt uses a spring or equivalent that starts from the release velocity and can be redirected mid-flight. Check: tap a toggle five times quickly and fling a card; no snaps, restarts or dead stops.
6. Start with zero bounce. Allow bounce (about 0.15 to 0.3, never above 0.4) only after a gesture with momentum. Check: grep spring configs; each non-zero bounce has a comment naming the gesture.
7. Keep one focal element across a screen change and animate it, not everything. Check: name the shared element in each transition; at most one element crosses the screen; no two paths cross.
8. Respond to touch within one frame and never block input during motion. Check: highlight appears in the first frame of a slow-motion capture; a tap during an animation redirects it.
9. Animate `transform` and `opacity`, and give every large move a reduced-motion version (fade, or none). Check: with `prefers-reduced-motion: reduce`, no travel over about a third of the screen, no parallax, no autoplay loops; no layout property animates.
10. Remove any animation that carries no information, and test by removing it. Check: for each effect, delete it; if the screen still reads and the task still works, it stays deleted (or is classed as a rare brand moment).

## Techniques and numbers worth adopting
- Durations: feedback about 100 ms; modal or sheet 200 to 300 ms; large or long-distance 300 to 400 ms; over 400 ms feels slow (Material). Material mobile: enter 225, exit 195, full screen 375; desktop 150 to 200; tablet +30 percent; watch -30 percent.
- For small round displays, such as a watch or a vehicle display: scale phone durations down by about 30 percent (Material's watch rule), keep one focal move per screen, avoid parallax and large travel (in a vehicle, people glance, and the road already moves).
- Curves: Material 1 standard (0.4, 0, 0.2, 1), decelerate (0, 0, 0.2, 1), accelerate (0.4, 0, 1, 1). M3 standard (0.2, 0, 0, 1), emphasized decelerate (0.05, 0.7, 0.1, 1), emphasized accelerate (0.3, 0, 0.8, 0.15).
- M3 duration tokens: 50, 100, 150, 200 | 250, 300, 350, 400 | 450 to 600 | 700 to 1000 ms.
- Springs: Apple smooth (bounce 0), snappy (small), bouncy; duration about 0.5 s; bounce 0.15 small, 0.3 clear, 0.4 limit. Material spatial springs: damping 0.9 with stiffness 1400, 700 or 300; effects springs damping 1.
- Stagger lists by 20 ms or less per item (Material).
- Hover or press: respond in 125 ms, release in up to 450 ms (Comeau); a press depresses and springs back with high damping (D'Silva).
- Motion blur or smear when an object moves more than half its size per frame (cartoon rule via Chang and Ungar).
- Scale-in from 90 percent, not 0 (D'Silva).
- Momentum projection: pick the snap target from where a flick would stop, not from where the finger lifted (Apple 2018).
- Timing scale: a set of related durations like a type scale; 200 to 300 ms as the workhorse (Nabors and Amy Lee).
- Motion audit: record every animation, group by purpose, check fit with brand (Head).
- Hand-off: motion comp plus durations, properties, curve or spring values, delays (Head, Nabors).
- Reduce motion: keep opacity, colour and small scale; remove large zoom, spin and parallax (Head).
- Web springs: `linear()` generated with 25 to 75 points, tokens as CSS variables, a Bézier fallback, and a reduced-motion guard (Comeau).

## What is new compared with the canon
- The canon already says motion carries physics and should have a user job (Ording, Apple HIG, Kocienda). This field adds the numbers and the vocabulary to check it: durations, curve tokens, spring parameters, and a purpose list.
- It adds a theory of time as a design dimension (D'Silva) that the static print canon (Müller-Brockmann, Vignelli, Tschichold) does not have. Grid and rhythm rules have a motion twin: spacing in time, and a duration scale like a type scale (Nabors).
- It adds a concrete test of continuity: position and velocity must both be continuous (Apple), which explains why springs beat curves at interruptions.
- It disagrees with Rams-style minimalism in one place: Disney and Material Expressive say exaggeration and emotion help understanding. The field's best answer agrees with calm: exaggerate the cue (Chang and Ungar), not silliness; use bounce only with momentum (Apple); delight sits on function (Head).
- It disagrees with the canon's love of physical metaphor in one place: Willenskomer says motion must follow mental models and story, and cartoon physics is not the point. Apple's "behaviour, not animation" sits between.
- It adds accessibility as a design duty for motion with specific triggers (size, direction mismatch, distance), which the canon's single-line "reduce motion" check does not explain.

## Best sources to go deeper
- Chang and Ungar, "Animation: From Cartoons to the User Interface" (UIST 1993). http://bibliography.selflanguage.org/_static/animation.pdf
- Apple WWDC18 803, "Designing Fluid Interfaces". https://developer.apple.com/videos/play/wwdc2018/803/
- Apple WWDC23 10158, "Animate with springs". https://developer.apple.com/videos/play/wwdc2023/10158/
- Pasquale D'Silva, "Transitional Interfaces", "Spatial Interfaces" and "Sculpting Software Animation" (Medium).
- Rachel Nabors, "Communicating Animation" and "Patterns and Purpose" (A List Apart).
- Val Head, "Designing Interface Animation" excerpt and "Designing Safer Web Animation" (A List Apart).
- Material 1 archive motion pages and the Android Motion.md token file.
- Josh Comeau, "A Friendly Introduction to Spring Physics" and "Springs and Bounces in Native CSS".
- Books to read (not fetched, copyrighted): *The Illusion of Life* (Thomas and Johnston), *Designing Interface Animation* (Head), *Animation at Work* (Nabors), *The Animator's Survival Kit* (Williams; D'Silva calls it "the Bible for animators").
