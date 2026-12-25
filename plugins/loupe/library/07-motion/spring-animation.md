# Springs and physics-based animation
Contents: What it is, History, What they believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.

What it is: animating a value as if a weight on a spring, with parameters for stiffness, damping and mass (or the friendlier duration and bounce). The state is position plus velocity, so a spring can start from any speed and be redirected at any time. Where: Apple (iOS 7 era to SwiftUI 2023), Google (Android Dynamic Animation, M3), and open source libraries (React Spring, Motion), 2013 to now. Why it matters for screen UI: it is the one animation model that stays smooth when the user interrupts, throws or drags, which is the case that fixed curves cannot handle.

## History
- Scrolling on the first iPhone already used a physical model: friction for coasting, elasticity for rubber banding at the edge. Apple's 2018 talk names this as the start of the idea [1].
- By 2018 Apple's human interface team described motion as "behaviour, not animation": a spring is always running and the finger is part of it [1].
- Apple uses a spring as the default in SwiftUI from iOS 17 (2023). It replaced mass, stiffness and damping with duration and bounce for all its frameworks [2][3].
- React Spring ships defaults (mass 1, tension 170, friction 26) and quotes Andy Matuschak: animation APIs built on "duration and curve" are "fundamentally opposed to continuous, fluid interactivity" [4]. That is a quote relayed by the library docs, not checked at the source.
- Android has `SpringAnimation` in the AndroidX Dynamic Animation library. Material 3 added six themed springs [5][6].
- Motion (formerly Framer Motion) offers both a physics form and a `bounce` and `visualDuration` form that can also generate CSS `linear()` easings [7].
- CSS has no native spring. Safari shipped a `spring()` timing function in 2017 and nobody followed. `linear()` (all major browsers since December 2023) can replay a recorded spring [8].

## What they believed
1. A good animation has continuous position and continuous velocity. A jump in either feels wrong. Ease in and out and springs pass the test from rest; linear fails it [2].
2. Only a spring keeps continuity when an animation starts mid-motion. A curve is a fixed shape and cannot take an initial velocity. When a gesture ends the curve "jerks to a halt" [2].
3. Retargeting: if the target changes mid-flight, the spring keeps its current velocity and heads to the new target, so interruptions look natural [2].
4. A spring does not have to bounce. Most of Apple's springs have none. The gain is a long, soft arrival with "no single point when the object is abruptly done" [2].
5. Different properties may finish at different times, as objects in the world do. App launch on iOS uses several springs with different start and end times [2].
6. Design motion as behaviour in a conversation with the hand, not a prescribed curve. Apple avoids the word "duration" for elastic behaviour because the thing is always ready to move again [1].
7. Start at 100 percent damping (no overshoot). Add bounce only when the gesture driving it has momentum. "A spring doesn't need to overshoot. You don't need to use springy springs" [1].
8. Bounce can carry information. A flashlight button on the iPhone X lock screen bounces to say "I felt that, press harder to turn on" [1].
9. Consistency: treat springs as a family so the whole app has one character [1].
10. Heavy bounce is a fault for tools. Apple warns against bounce above about 0.4 for UI [2]. Pasquale D'Silva calls long oscillation "mushy" [9].

## How they worked
- Apple model: a ball on a spring. Mass sets inertia, stiffness sets pull, damping sets friction. Designers get two knobs instead: damping (response to overshoot) and response (speed), or duration and bounce [1][2].
- Pick duration first for pacing. Then adjust bounce for character [2].
- Combine with gestures. Track velocity during the drag and hand it to the spring at release. SwiftUI now does this for gesture changes by itself [2].
- Project momentum. Find where a thrown object would stop under normal scroll deceleration, and snap to the endpoint nearest that projected point. Do not use position alone. Apple's PIP window example: a light flick sends it to the intended corner [1].
- Hysteresis: a touch must move about 10 points before a swipe starts. Highlight a button on touch down, confirm on touch up, allow cancel by dragging off [1].
- Match senses. Add sound and haptics driven by the same behaviour so a scroll feels tactile [1].
- Apple's iOS 18 zoom transition is interactive from the first frame: the user can grab and drag it during the move [10].

## What they refused
- Timers to detect a pause. Apple detects the pause gesture by finger acceleration, since a timer is too slow [1].
- Hitting a wall at the edge. Rubber banding tells the user the edge is there and the device is not frozen [1].
- Asymmetric paths. If a view enters from the right it leaves to the right. A different exit path "feels disconnected and confusing" [1].
- Delays hidden in code. "Look for delays everywhere": taps, presses, swipes [1].
- Chart-style tweaking of physics numbers by designers. "Mass stiffness and damping... a bit overwhelming or unwieldy" [1][2].
- Waiting for the settling duration. A spring never exactly ends. Use the perceptual duration for completion callbacks [2].
- Springs inside CSS transitions as if they were curves. A shortened, reversed `linear()` spring looks wrong (Comeau) [8].

## Decisions to study
1. SwiftUI makes a smooth spring the default `withAnimation` in iOS 17. A platform chose "continuity by default" [3].
2. Music app mini player. Tap to open: 100 percent damping (no momentum in a tap). Swipe to dismiss: 80 percent damping, a little squish [1].
3. iPhone X home gesture: one redirectable gesture. You can start going home, peek at the app switcher and change your mind. Thought and gesture run in parallel [1].
4. Elasticity in the iPhone X app open: the app is pulled toward you and placed back in its slot by an elastic behaviour [1].
5. Material M3 splits springs into spatial (may overshoot) and effects (never overshoot) [5].
6. React Spring clamp option. Set `clamp: true` to stop at the target when a sharp spring would bounce [4].
7. Comeau's interrupt test: React Spring keeps inertia on reverse, a `linear()` spring turns at once [8].

## Techniques and numbers
Apple (WWDC 2018 and 2023):
- Parameters: `response` (stiffness as an approximate duration in seconds; zero means an infinitely stiff spring for interactive drags) and `dampingFraction` (drag as a fraction of critical damping) [11]. Newer API: `duration` and `bounce` from -1.0 to 1.0 [2].
- Bounce 0 smooth. Around 0.15 small, brisk. Around 0.3 noticeably bouncy. Above about 0.4 "too exaggerated for a UI element" [2].
- Presets: smooth (no bounce), snappy (small bounce), bouncy (larger). Each takes a custom duration or extra bounce, for example `.snappy(duration: 0.4)` or `.spring(duration: 0.6, bounce: 0.2)` [2][3].
- Conversion: mass = 1, stiffness = (2π ÷ duration)². Damping at bounce 0 is the critical value 4π ÷ duration. The transcript prints the bounce case as "1 − 4π × bounce ÷ duration", which looks like a lost bracket. The form that gives the critical value at zero bounce is 4π × (1 − bounce) ÷ duration (my derivation, unverified). For bounce below 0: 4π ÷ (duration + 4π × bounce) [2].
- Bounce 1.0 is a pure cosine that never stops. Bounce below 0 is "flattened" (overdamped), a long tail, good for modelling decaying velocity like a scroll view [2].
- Damping 100 percent: no overshoot. 0 percent: oscillates forever. Use 80 percent for a small bounce after a momentum gesture [1].
- Settling duration is not the same as perceptual duration. Do not wait for settling to change UI [2].
- Projection: end position = position plus velocity run through the deceleration rate. The usual form is position + velocity × rate ÷ (1 − rate), with rate 0.998 for normal scroll deceleration (unverified, from memory) [1].
- A motion stretch (elastic stretch along velocity) helps when moving too fast at 30 or 60 fps. Frame rate alone is not enough: change between frames must stay small [1].
- HIG: avoid motion on frequent interactions; let people cancel motion; keep feedback motion brief and tied to the gesture [12].

Other platforms:
- Android constants: stiffness high 10000, medium 1500, low 200, very low 50. Damping ratio high bouncy 0.2, medium 0.5, low 0.75, no bounce 1. View-based default: medium bounce and medium stiffness. Compose default: no bounce, medium stiffness [5][13]. Compose constants value is unverified.
- Material M3: fast spatial 0.9 and 1400; default spatial 0.9 and 700; slow spatial 0.9 and 300; effects springs use damping 1 with stiffness 3800, 1600 and 800 [6].
- React Spring: default mass 1, tension 170, friction 26. Presets: gentle (120, 14), wobbly (180, 12), stiff (210, 20), slow (280, 60), molasses (280, 120) [4]. Precision default 0.01. Set 0.0001 if an animation seems to skip its last frames [4].
- Motion: `bounce` default 0.25, `duration` default 800 ms, `visualDuration` in seconds, damping default 10, mass 1. `restSpeed` 0.1, `restDelta` 0.01. Zero damping runs forever [7].
- Physics for a hand-rolled spring: force = −k × displacement; damping force = −d × velocity; acceleration = (spring + damping force) ÷ mass; step velocity then position by the frame time (1/60 s) [14].
- A damped spring is underdamped (damping ratio below 1, oscillates), critically damped (equal to 1, fastest without oscillation) or overdamped (above 1) [15].
- CSS: `linear()` with 25 to 75 points; three 75-point springs added about 1.3 kB gzipped to a CSS bundle [8].

## Rules for screen UI (Loupe's reading)
1. Use springs for anything the user can drag, throw or interrupt. Check: for every gesture-driven element, the release animation starts at the finger's velocity.
2. Start with bounce 0. Check: the default spring in the code has zero overshoot; each bounce above 0 has a comment saying why.
3. Add bounce only after a momentum gesture. Check: tap responses have no overshoot; flick releases may have damping about 0.8 or bounce about 0.15.
4. Cap bounce at about 0.3, and never use over 0.4 in a tool. Check: grep spring configs for bounce above 0.3.
5. Let the target change mid-flight and keep velocity. Check: tap a toggle five times quickly; the motion never snaps, restarts or jumps.
6. Do not spring colour or opacity. Check: those use a curve or a damping-1 spring with no overshoot (opacity above 1 is meaningless).
7. Set duration for pace, then bounce for character. Check: the motion guide lists duration and bounce per spring role, not raw mass and stiffness.
8. Keep a small set of named springs. Check: 3 to 6 tokens (for example fast, default, slow, spatial and effects). Springs in code are all from the list.
9. Give a hint of the edge. Check: scrolling or dragging past a limit stretches with resistance and returns; it never stops dead.
10. Make hit targets respond on touch down within one frame, confirm on touch up, allow cancel. Check: highlight appears at the first frame in a slow-motion recording.
11. Never block input during a spring. Check: tapping a control during the move works and redirects.
12. On the web without a spring engine, use a recorded `linear()` spring with a fallback. Check: an `@supports` fallback exists, and the interrupt case is tested, since reversal is not physical.
13. Respect reduced motion. Check: with the OS setting on, springs with bounce are replaced by a no-bounce or fade variant.

## Tensions
- Calm default against delight. Apple's own advice and D'Silva both say start without bounce [1][9]. Material Expressive pushes "springy" motion for emotion [16]. The practical gap: Apple limits bounce to momentum; Material uses it as a style.
- Springs versus tokens. A spring has no true duration, so duration scales (Material's 16 tokens) do not describe it. Apple's `duration` is a perceptual duration for pacing, not the end time [2].
- Springs versus accessibility. A long tail is hard to cut for reduced motion. Replace with a fade or an instant state, not just a shorter spring.
- Springs versus the web. CSS `linear()` only replays a spring. On reversal the browser speeds up the playback by a "reversing shortening factor", which breaks the physics [8].
- Over-physical models. Apple says "believable" is more important than accurate. Chang and Ungar showed that unphysical cues (anticipation) can help [17].
- Android docs give names for stiffness and damping but not numbers. The numbers come from source code, not guidance [13].
- Most claims on "natural feel" come from design talks, not user studies. Treat them as strong craft opinion.

## Go deeper
- WWDC23, "Animate with springs" (Jacob). The clearest explanation of continuity, bounce and the math. https://developer.apple.com/videos/play/wwdc2023/10158/
- WWDC18, "Designing Fluid Interfaces" (Chan Karunamuni, Nathan de Vries, Marcos Alonso). Behaviour, momentum projection, rubber banding. https://developer.apple.com/videos/play/wwdc2018/803/
- WWDC23, "Explore SwiftUI animation". https://developer.apple.com/videos/play/wwdc2023/10156/
- Josh Comeau, "A Friendly Introduction to Spring Physics" (see transitional-interfaces.md).
- Maxime Heckel, "The physics behind spring animations". https://blog.maximeheckel.com/posts/the-physics-behind-spring-animations/
- Motion docs for `spring`. https://motion.dev/docs/spring

## Sources
1. https://developer.apple.com/videos/play/wwdc2018/803/ (primary, transcript)
2. https://developer.apple.com/videos/play/wwdc2023/10158/ (primary, transcript)
3. https://developer.apple.com/videos/play/wwdc2023/10156/ (primary, transcript)
4. https://www.react-spring.dev/docs/advanced/config (primary, docs)
5. https://developer.android.com/develop/ui/views/animations/spring-animation (primary, docs)
6. https://raw.githubusercontent.com/material-components/material-components-android/master/docs/theming/Motion.md (primary)
7. https://motion.dev/docs/spring (primary, docs)
8. https://www.joshwcomeau.com/animation/linear-timing-function/ (primary, Comeau)
9. https://medium.com/feed/@pasql, "Sculpting Software Animation" (primary)
10. https://developer.apple.com/videos/play/wwdc2024/10145/ (primary, transcript)
11. https://developer.apple.com/tutorials/data/documentation/swiftui/animation/spring(response:dampingfraction:blendduration:).json (primary, API docs)
12. https://developer.apple.com/tutorials/data/design/human-interface-guidelines/motion.json (primary, Apple HIG)
13. https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/dynamicanimation/dynamicanimation/src/main/java/androidx/dynamicanimation/animation/SpringForce.java (primary, source) and https://developer.android.com/develop/ui/compose/animation/customize (docs)
14. https://blog.maximeheckel.com/posts/the-physics-behind-spring-animations/ (secondary, a developer's explainer)
15. https://en.wikipedia.org/wiki/Harmonic_oscillator (secondary, definitions of damping ratio)
16. https://blog.google/products/android/material-3-expressive-android-wearos-launch/ (primary)
17. http://bibliography.selflanguage.org/_static/animation.pdf (primary, Chang and Ungar 1993)
Not read: the SwiftUI Spring struct docs in full; Apple's Core Animation docs; WWDC 2017 "Advanced animations with UIKit" (no transcript text); Matuschak's original source for the quote; any user study comparing springs and curves.
