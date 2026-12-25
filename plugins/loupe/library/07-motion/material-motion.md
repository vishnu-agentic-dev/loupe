# Material motion: easing, duration, choreography and M3 physics
Contents: What it is, History, What they believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.

What it is: the motion part of Google's Material Design: a set of curves, durations, springs, transition patterns and choreography rules. Where: USA (Google), 2014 to now, in three eras (Material 1, M3, M3 Expressive). Why it matters for screen UI: it is the only large public motion system with every number written down, in a form that can be tokens in code. This file goes deeper on motion than material-design.md in 05-platform-languages, and adds the physics system.

## History
- Material 1 (2014): motion rules sit next to a paper-and-ink model. The archive pages are still online though "no longer maintained" [1][2][3][4].
- M3 (2021): easing and duration become named tokens ("slots"). The Android library adds six spring slots later (version 1.13.0 and up per the repo notes) [5].
- M3 Expressive (2025): Google says the system now has "more natural, springy animations" [6]. Google's research page says it ran 46 studies with more than 18,000 people. Most of its findings are about colour, shape and size, not motion [7].
- Rachel Nabors helped write motion for Salesforce Lightning, and in 2016 called Material's motion page "thematic and educational" against Lightning's "granular and explicit" [8].
- Val Head warns: use Material for ideas, do not copy its motion wholesale. You would not use another brand's colours or type [9].

## What they believed
1. Motion explains how an app is built and what it can do. It guides focus, hints at what a gesture will do, shows hierarchy and space, and hides loading. Character and delight come last in that list [1].
2. Material is "responsive, natural, aware, intentional" [1]. Responsive: reacts at the touch point. Natural: weight and friction mean starts and stops are not instant. Aware: elements push, attract and respond to each other. Intentional: it guides focus to the right spot at the right time.
3. A good transition is quick, clear and cohesive. Staggering many items can lengthen the total time [1].
4. Speed: the user must never wait for an animation. Use dynamic durations that grow with distance and change of area, and make exits shorter than entrances [2].
5. Acceleration and deceleration should be asymmetric, because that feels more natural [2].
6. Keep a focal point. During a transition, share a few important elements and avoid many shared elements or paths that cross [3].
7. Anchor new surfaces to their cause. A menu appears from the touch point, not far away [3].
8. Reserve space for content that loads late so the layout does not jump during or after the move [3].
9. Spatial properties (position, size) may overshoot. Effects (colour, opacity) must not, because an opacity of more than 100 percent has no meaning [5].

## How they worked
- Material's team wrote motion as a spec with each rule as a Do and a Don't pair, plus per-platform code (Android interpolator, iOS control points, CSS cubic-bezier, After Effects velocities) [2].
- In M3 the rules moved into tokens: 7 easing slots, 16 duration slots, 6 spring slots, and transitions as library classes. Apps reuse the slots so all motion shares one feel [5].
- Use the tokens, then theme them. The Android docs say the defaults "feel cohesive" together and may be overridden for a brand [5].
- Expressive work was research led: eye tracking, surveys, usability tests, comparing designs [7].

## What they refused
- Long, slow, staggered motion. "Don't animate slowly as it creates unnecessary lag" [2].
- Many elements moving in different directions or crossing paths [1][3].
- Layout shift as late content arrives [3].
- A new surface that appears far from the touch that caused it [3].
- One duration for everything. Duration must follow distance and size [2].
- Transforming complex shapes by radial expansion, or expanding an oval's width and height at different rates [4].
- In Expressive research, an unlabelled "helter-skelter" album art grid. It looked exciting, but usability fell [7].

## Decisions to study
1. Standard and emphasized curves (M3). Standard `cubic-bezier(0.2, 0, 0, 1)`: strong ease-out, for utility moves. Emphasized (a two-part path: a quick rise over about the first quarter of the time, then a long soft tail) is for expressive moves. It teaches that "emphasis" is a different curve, not a longer time [5].
2. The six spring slots. Fast, default and slow, each in a spatial and an effects type. Teaches: pick speed by size of the thing moving, pick type by property [5].
3. Four transition patterns: container transform (a surface grows into the next view), shared axis (steps with a spatial or navigation link, on x, y or z), fade through (destinations with no strong link, such as bottom navigation), fade (items that enter in place, such as a dialog, menu, snackbar or FAB) [5]. Teaches a short menu of motions tied to relationships, not to taste.
4. Asymmetric surface growth. To expand, begin width slightly before height. To collapse, begin height first. Content keeps aspect ratio while its container resizes [4].
5. Radial reaction. A ripple from the touch point confirms input. Reactions near the touch start sooner than far ones [3].
6. Staggered list entry, with each item starting no more than 20 ms after the last, so the group reads as one path [3].

## Techniques and numbers
- Mobile: about 300 ms typical. Large full-screen: 375 ms. Entering: 225 ms. Leaving: 195 ms. Over 400 ms feels slow [2].
- Small moves 150 to 200 ms. Large moves 300 to 400 ms [1].
- Tablet about 30 percent longer. Watch about 30 percent shorter (300 ms becomes 210 ms). Desktop 150 to 200 ms [2].
- Material 1 curves: standard `cubic-bezier(0.4, 0, 0.2, 1)`; decelerate `(0, 0, 0.2, 1)` for entering; accelerate `(0.4, 0, 1, 1)` for leaving; sharp `(0.4, 0, 0.6, 1)` for items that may come back [2].
- M3 curves: standard `(0.2, 0, 0, 1)`; standard decelerate `(0, 0, 0, 1)`; standard accelerate `(0.3, 0, 1, 1)`; emphasized decelerate `(0.05, 0.7, 0.1, 1)`; emphasized accelerate `(0.3, 0, 0.8, 0.15)`; linear `(0, 0, 1, 1)` [5].
- M3 duration tokens: short1 to short4 = 50, 100, 150, 200 ms; medium1 to medium4 = 250, 300, 350, 400 ms; long1 to long4 = 450, 500, 550, 600 ms; extra long1 to 4 = 700, 800, 900, 1000 ms. Rule: duration grows with the area or travel [5].
- M3 springs (damping ratio, stiffness): fast spatial 0.9 and 1400; default spatial 0.9 and 700; slow spatial 0.9 and 300; fast effects 1 and 3800; default effects 1 and 1600; slow effects 1 and 800. Use fast for switches and buttons, default for sheets and drawers, slow for full-screen [5].
- Arcs: movement of material follows an arc, not a straight line, for transformations [1].
- Stagger gap no more than 20 ms per item [3].
- Android spring constants for comparison (AOSP source): stiffness 10000, 1500, 200, 50; damping ratios 0.2, 0.5, 0.75, 1 [10].

## Rules for screen UI (Loupe's reading)
1. Choose a duration from a short list of tokens, not by eye each time. Check: durations in code come from a named scale; no stray values like 337 ms.
2. Make duration grow with distance and area. Check: a small switch is 100 ms or less; a full-screen change is 300 ms or more; the ratio is visible in the token list.
3. Exit faster than enter. Check: exit duration is about 15 percent shorter than enter for the same element (Material: 195 ms against 225 ms).
4. Decelerate to enter, accelerate to leave, standard curve between two on-screen places. Check: three named curves only; each animation names one.
5. Spatial properties may overshoot. Colour and opacity never do. Check: opacity and colour use a no-bounce spring or a curve; position and scale may use a spring with damping under 1.
6. Keep one focal element across a screen change. Check: name the shared element for each transition; a transition with none uses fade through.
7. Pick a transition pattern by relationship: parent to child grows (container transform); sibling steps share an axis; unrelated destinations fade through. Check: each navigation event maps to one of the four.
8. Start a new surface at its cause. Check: the first frame of any popup, menu or sheet overlaps the control that opened it.
9. Reserve space for late content. Check: with throttled network, nothing moves after the transition ends.
10. Stagger lists by 20 ms or less, in reading order. Check: total stagger on 10 items is under 200 ms and runs in one direction.
11. Scale time to the screen. Check: on a small round display, durations are about 30 percent below the phone value.
12. Do not use Material numbers as a brand. Check: the product's motion guide states its own personality and uses the numbers as starting points [9].

## Tensions
- Expressive Material uses bold motion, shape and colour. Google's own research notes that a "strong minority" preferred calmer designs, and says to start from user need [7]. Rams-style calm is closer to the 2014 rules than to Expressive.
- Duration tokens versus springs. Tokens suit curves. Springs have no true duration (see spring-animation.md). M3 keeps both, which means two systems to learn.
- Apple's guidance says do not use motion on frequent interactions [11]. Material's guidance gives a number for every case. The Apple view is "less"; the Material view is "make it fast and consistent".
- Pasquale D'Silva distrusts "IBM and Google formulas" and says trust the eye first [12]. Val Head, quoting Sarah Drasner, says custom curves build "motion equity" [9].
- I could not read the live m3.material.io pages (they need JavaScript). M3 numbers come from the Android library docs. Web and Flutter values may differ.

## Go deeper
- Material 1 archive, motion section (duration, choreography, transforming material). https://material.io/archive/guidelines/motion/duration-easing.html
- Android Material Components, Motion.md (all tokens and the four transition patterns). https://raw.githubusercontent.com/material-components/material-components-android/master/docs/theming/Motion.md
- Google research on M3 Expressive. https://design.google/library/expressive-material-design-google-research
- Val Head, "Animation in design systems" (Smashing, 2019): how to adapt a system's motion to a brand. https://www.smashingmagazine.com/2019/02/animation-design-system/
- Rachel Nabors, "Communicating Animation" (A List Apart, 2016). https://alistapart.com/article/communicating-animation/

## Sources
1. https://material.io/archive/guidelines/motion/material-motion.html (primary, page is gzip, decoded)
2. https://material.io/archive/guidelines/motion/duration-easing.html (primary)
3. https://material.io/archive/guidelines/motion/choreography.html (primary)
4. https://material.io/archive/guidelines/motion/transforming-material.html (primary)
5. https://raw.githubusercontent.com/material-components/material-components-android/master/docs/theming/Motion.md (primary)
6. https://blog.google/products/android/material-3-expressive-android-wearos-launch/ (primary)
7. https://design.google/library/expressive-material-design-google-research (primary)
8. https://alistapart.com/article/communicating-animation/ (primary, Nabors 2016)
9. https://www.smashingmagazine.com/2019/02/animation-design-system/ (primary, Head 2019)
10. https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/dynamicanimation/dynamicanimation/src/main/java/androidx/dynamicanimation/animation/SpringForce.java (primary, source code)
11. https://developer.apple.com/tutorials/data/design/human-interface-guidelines/motion.json (primary, Apple HIG Motion)
12. https://medium.com/feed/@pasql (primary, D'Silva 2018)
Not read: m3.material.io motion pages (JavaScript only); Google I/O talks; the Material "Making Motion Meaningful" videos.
