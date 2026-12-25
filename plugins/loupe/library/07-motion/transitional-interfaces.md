# Pasquale D'Silva ("Transitional Interfaces") and Josh Comeau
Contents: Who, Life and influences, What they believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.

Who: Pasquale D'Silva, an animator who moved into interface design and wrote the essays "Transitional Interfaces" (about 2014), "Spatial Interfaces" and "Sculpting Software Animation" (2018). Josh Comeau, a front-end developer and teacher who wrote the clearest guides on CSS transitions, spring physics and `linear()` springs for the web. Where: both write for the web and mobile, 2014 to 2026. Why they matter for screen UI: one gives the design argument (time is a design dimension, and restraint beats bounce), the other gives the build recipes with numbers and trade-offs.

## Life and influences
- D'Silva calls himself "an Animator after all". He wrote "Transitional Interfaces" as an internal document at Elepath, then published it on Medium and expanded it into a 50 minute talk [1]. Elepath made Thinglist with Kyle Bragger, and Keezy Drummer used his "contextual zoom" idea [1][2].
- His later firm Thinko built an in-house tool, MotionScope, which shows an animation as graphs per property, "like a console for an engineer, or a histogram for a photographer" [3]. A note from about 2024 says he is working on Apple Vision Pro [2]. Biography beyond these lines is unverified.
- He learned from classic animators and cites Richard Williams (*The Animator's Survival Kit*), Keith Lango on "moving holds", John Kricfalusi on smear frames, and Marcus Eckert's talk on interpolation [3].
- Josh Comeau writes at joshwcomeau.com and sells courses. He says he has been fascinated by web animation since he started building sites, and that his favourite spring library is React Spring [4][11]. His bio is thin in what I fetched.
- Comeau builds on Disney's principles (squash and stretch is his favourite), Apple's springs, and browser work by Jake Archibald and Adam Argyle on `linear()` [6][7].

## What they believed
D'Silva:
1. Static comps hide the most important design question: how do the states connect? "Nearly nothing in the real world does anything as jarringly as just swapping states." It "would feel like a glitch" [1].
2. Time is "an invisible fabric which stitches space together". Animation is functional, not only delight [1].
3. Motion implies space. Moving things along clear axes gives the user a model of where things are and where they went. A list item that leaves by easing to a stop suggests a holding area. One that keeps accelerating suggests a void [2].
4. Inline drill down can replace sliding to a new view. If the user saw how they got in, you can drop the breadcrumbs [1].
5. Eyes follow motion. Every animation leads the eye and costs "optical toil". Keep an economy of motion [3].
6. "The best animation feels invisible" [3].
7. Heavy springs are the typical sin: the object oscillates, holds the eye, and "takes too long to peter out" [3]. Use fewer overshoots. One purposeful overshoot is enough.
8. Do not morph every icon into every other icon. "You don't have to morph everything into everything." The state change that matters is the larger one [3].
9. Formula versus feeling. Be sceptical of "IBM and Google formulas". Trust your eyes. Motion is an illusion and the maker is the magician [3].
10. Do not over-describe space. Time spent conveying space can block interaction and make software feel unresponsive. "Literal isn't as important as feeling" [2].

Comeau:
11. Springs make animation feel more real. Most springs he uses do not bounce. The main gain is how they come to rest [4].
12. Use CSS transitions for most things. Use springs for motion, not for colour and opacity. Respect `prefers-reduced-motion` [4][8].
13. Give each action its own transition settings: a hover's enter fast, its exit slower. Think in events, not states [9].

## How they worked
- D'Silva sketched maps of the whole interface as a physical space, with arrows for time, "think with pictures" before pixels [2].
- He looked at motion as a graph of one value over time. Debug one layer at a time: stepped, ease in, ease in and out, spring, sine and cosine, custom Bézier, layered dimensions [3].
- He practised by animating a ball across the screen frame by frame, by hand, to feel timing and spacing [3].
- Comeau builds interactive demos: a draggable spring, a slider for mass, tension and friction, and side by side comparisons. He records spring settings in a comment next to the generated `linear()` value so it can be rebuilt [4][7].
- Comeau tests claims: he measured file size for three 75-point `linear()` springs (+1.3 kB gzipped on a 10.2 kB base) and checked frame rate on low-end hardware [7].

## What they refused
- Morphing hamburger icons, "overzealous" and loud [3].
- Starting a pop-in at 0 percent scale. It is "too literal" [3].
- Linear tweens that are "cold" and "robotic" [3].
- Sliding to a new view for every drill down when it does not match space [1].
- Material's "only accelerate when leaving" rule as a law. D'Silva: "I beg to differ" (an exiting item should be able to ease to a stop) [2].
- Bundles of JS animation code for basic transitions. Comeau says the second tier of JS libraries is "not worth using" for what CSS already does well [10].
- Animating layout properties such as `margin`. Use `transform`, `opacity` and `filter` [10].

## Decisions to study
1. Inserting an item into a list: the list makes room, then the item fills the gap. It uses the "contextual hook of space" as in a stack of things [1].
2. Keezy Drummer's contextual zoom. A map of contexts with arrows for time; each transition is a zoom, not a slide [2].
3. Tinder's card stack, Tumblr's compose layer and Spotify's nested carousels as three spatial models: a clear one, a clear layer, and a rat's nest [2].
4. The calmer hamburger. Do not morph. Use "a depression, and snappy spring back, with a heavily dampened ease". The state change is in the panel [3].
5. A scale-in that starts at 90 percent, not 0, and reaches 100 quickly. "We feel the scale, without having to sit through every value" [3].
6. Comeau's two-speed button: 125 ms on hover in, 450 ms on hover out [9].
7. Comeau's interrupt demo: React Spring turns around with inertia; CSS `linear()` reverses at once because of the "reversing shortening factor". Lesson: a `linear()` spring is a recording, not a simulation [7].

## Techniques and numbers
- Easing, in D'Silva's words, is "cushioning": the breakdown pose that decides spacing. The computer's default fills the gaps linearly [1].
- Seven curve types to compare: stepped, ease in, ease in and out, spring, sine and cosine, custom Bézier, layered [3].
- Smear or elongated frame to lead the eye through fast action. A little overshoot to sand the curve [3].
- For a button press: small depression, fast spring back, high damping [3].
- Comeau, CSS: ease-out for entering, ease-in for leaving the screen. Ease-in is poor for anything that stays on screen. Use a quick enter (125 ms) and a longer exit (450 ms) for hover. Use `will-change: transform` only where motion occurs [9].
- Comeau, springs: three levers. Mass (heft, more inertia), tension or stiffness (energy, snappier), friction or damping (less bounce) [5]. His example spring: mass 1.75, tension 200, friction 12. His React Spring "boop" settings: tension 300, friction 10 [5][11].
- `linear()`: browser support was about 88 percent in October 2025 and in all major browsers since December 2023. Use tools to generate points (Linear() Easing Generator by Jake Archibald and Adam Argyle, and Easing Wizard). Keep a handful of springs as CSS variables, with a Bézier fallback inside `@supports`, and wrap use in `prefers-reduced-motion: no-preference` [7].
- Hand-drawn 11-point `linear()` springs look robotic. Generated springs need 25 to 75 points. Safari shipped a native `spring()` timing function in 2017 and no other browser followed [7].
- Main thread: CSS transitions run off the main thread. A JS animation can stutter if the main thread is busy. Compositor-friendly properties are `transform`, `opacity`, `filter` [10].
- Squash and stretch on icons: pull the tip in as it stretches. Choose subtle values [6].
- Reduced motion: on a request to reduce, disable transitions in CSS (`transition: none`) or in a React hook [8].

## Rules for screen UI (Loupe's reading)
1. Design the transition between every pair of states, not only the states. Check: each flow diagram has an arrow with a motion note, not only boxes.
2. Make motion imply space. Items leave toward where they will be found. Check: a deleted item moves toward its holding place, and an undo returns it from there.
3. Prefer inline expansion to a full slide when the user just needs detail. Check: a drill into a short item stays in place and needs no breadcrumb.
4. Use at most one purposeful overshoot. Check: count oscillations in the graph; more than one needs a reason.
5. Do not morph icons for show. Check: an icon that changes meaning is swapped (or cross dissolved) in under about 150 ms and does not attract the eye away from the panel it controls.
6. Start scale-ins near full size. Check: popups start at 90 to 95 percent scale with fade, not 0 percent.
7. Treat motion that the eye must follow as a cost. Check: count the places the eye must jump to read one transition; keep it to two.
8. Use a quick response and a slower release for hover and press. Check: press response is 125 ms or less; release is up to about 450 ms; both asymmetric by design.
9. Animate `transform` and `opacity`. Check: no `width`, `height`, `top`, `left` or `margin` transitions in the animation CSS.
10. If you use `linear()` springs, record the physics and give a fallback. Check: a comment holds stiffness and damping; `@supports` falls back to a Bézier; a `prefers-reduced-motion` guard exists.
11. Do not use springs for colour or opacity. Check: those properties use a curve.
12. Judge by feel in motion, not only by numbers. Check: a person watches the real motion on the real device before sign-off.

## Tensions
- D'Silva against springs as a default, Apple for them (Apple: start with no bounce; see spring-animation.md). They agree that heavy bounce is a fault. Apple says springs are good mainly for continuity, which D'Silva does not discuss.
- D'Silva versus Material: he says "be sceptical" of formulas and allows an exit that eases to a stop. Material says exits should accelerate and be short (see material-motion.md). His view fits an item you may bring back, which Material also allows with its "sharp" curve.
- Comeau's hover timing (fast in, slow out) is the reverse of Material's "exit shorter than enter". The two cover different cases: hover effects against surfaces that enter and leave the screen.
- D'Silva's "economy of motion" is close to Rams's "as little design as possible", but it is stated for the eye, not for the object count.
- Comeau's `linear()` is time based. Springs are not. His own demo shows the break on interrupt [7].
- D'Silva's essays are opinion with GIFs, not research. The claims about eye fatigue are not tested in the text.

## Go deeper
- "Transitional Interfaces" and "Spatial Interfaces" (Medium, Elepath Exports). The 50 minute talk is linked from the first.
- "Sculpting Software Animation" (Medium, 2018). The best short argument for timing and restraint.
- Josh Comeau, "A Friendly Introduction to Spring Physics". https://www.joshwcomeau.com/animation/a-friendly-introduction-to-spring-physics/
- Josh Comeau, "Springs and Bounces in Native CSS". https://www.joshwcomeau.com/animation/linear-timing-function/
- Josh Comeau, "An Interactive Guide to CSS Transitions". https://www.joshwcomeau.com/animation/css-transitions/
- Josh Comeau, "CSS vs. JavaScript". https://www.joshwcomeau.com/animation/css-vs-javascript/

## Sources
1. https://medium.com/feed/@pasql, "Transitional Interfaces" (primary)
2. https://medium.com/feed/@pasql, "Spatial Interfaces" (primary)
3. https://medium.com/feed/@pasql, "Sculpting Software Animation" (primary)
4. https://www.joshwcomeau.com/animation/a-friendly-introduction-to-spring-physics/ (primary)
5. Same as 4, the mass, tension and friction sections (primary)
6. https://www.joshwcomeau.com/animation/squash-and-stretch/ (primary)
7. https://www.joshwcomeau.com/animation/linear-timing-function/ (primary)
8. https://www.joshwcomeau.com/react/prefers-reduced-motion/ (primary)
9. https://www.joshwcomeau.com/animation/css-transitions/ (primary)
10. https://www.joshwcomeau.com/animation/css-vs-javascript/ (primary)
11. https://www.joshwcomeau.com/react/boop/ (primary)
Not read: D'Silva's 50 minute talk (video, not downloaded); Comeau's paid courses; any independent biography of either person.
