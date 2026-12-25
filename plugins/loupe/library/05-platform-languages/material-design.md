# Material Design
What it is: Google's design language and system, announced 25 June 2014. Where: USA (Google, Mountain View), 2013 to now. Why it matters for screen UI: it is the best public example of a physics model for software (surface, elevation, motion) with numbers an AI can reuse.

Contents: What it is, History, What they believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.

## What it is
- A visual language built on one metaphor: the UI is made of a "material", a kind of magic paper. It has surfaces, edges, a light source and shadows [1][2][12].
- A system of motion rules, a type scale, a grid, colour roles and components that works on phone, web, TV and watch [1][6][11].
- Three eras. Material 1 (2014). Material You, or M3 (2021): colour taken from the wallpaper, rounder shapes [21]. M3 Expressive (2025): more colour, shape, size and spring motion, backed by Google research [17][18].

## History
- Matias Duarte led it. Born 1973 in Talca, Chile. His family moved often, then settled near Washington DC. He studied computer science and art at the University of Maryland and kept both [13][22].
- Career: Danger (the Sidekick, from 2000), Palm (webOS; Helio is unverified here), then Android in 2010 [13][22]. Honeycomb (Android 3.0) was the first release with his strong influence [13][22]. See palm-webos.md.
- At Google he arrived when Android and Google apps looked like "an incoherent mess" [13]. He lined up Android, Chrome and Search around 2013 to build one language [13].
- The spark was a question: "what is software made of?" Jon Wiley and Nicholas Jitkoff asked what lay under a Google Now card when you swiped it away [12]. Google had a unifying effort before it, called Project Kennedy (2012 to 2013) [12].
- 25 June 2014: Material Design was shown at Google I/O with Android L [15][16]. Duarte has been a Google VP of design since 2015 [13]. ("First VP of design" is unverified.)
- 2021: Material You in Android 12, "the biggest design change in Android's history" [21]. May 2025: M3 Expressive [18]. Its origin was a 2022 research intern's question: why do all our apps look so similar and so boring? [17]

## What they believed
1. "Material is the metaphor". The metaphor is a theory of space and of motion, grounded in paper and ink but open to magic [1].
2. Constraints make design easier. Duarte: "Design is all about finding solutions within constraints" [12]. A card cannot flip over, because a phone has no room inside for it [12].
3. Software should follow rules the brain already knows. He did not want to hurtle users through space or push impossible surfaces into the hand [12].
4. Print design is the base: type, grid, space, scale, colour and imagery make hierarchy and focus. They are more than decoration [1].
5. Motion has meaning. The user is the "prime mover"; touch starts the motion; everything happens in one continuous scene [1][12].
6. Start with the simplest thing for the user, then prove that you need more complexity [12].
7. Stories frame the role of a product. Do not make the product the hero. Remove the villains: the dead end, the ambiguous dialog [14].
8. Later view (M3 Expressive): emotion helps use. Colour, size, shape and containment draw the eye to the key action [17].

## How they worked
- Start from a question, not a palette. "What is software made of?" came before colour or guidelines [12].
- Treat design as a design problem. Duarte wanted a transparent process "backed by science", with less of the lone genius [13].
- Ship a toolkit and a community, not a pulpit: "a tool kit and best practices", then help each team with its own problem [13].
- M3 Expressive: 46 studies, more than 18,000 participants over three years. Methods: eye tracking, surveys, experiments, usability tests [17].

## What they refused
- Flipping cards, passing through layers, and solid layers that overlap without shadows. Material cannot pass through material [2][12].
- Faking depth by colouring a surface. Shadows come from elevation only [2].
- Long, staggered, slow motion. "Animate quickly so that the user doesn't have to wait for the animation to finish" [5].
- Too many screen regions. Use whitespace before dividers [8].
- Expressive design that breaks known patterns. Google's test failed when a playlist became scattered album art, and when text labels were removed [17].

## Decisions to study
- The paper metaphor with honest limits. It is "magical": it grows and shrinks, but never bends or folds, and is always 1dp thick [2][12]. Lesson: a metaphor works when its limits are written down.
- Elevation as the only depth cue. A shadow gets softer and larger as elevation rises [3]. Lesson: one cue for one meaning.
- The single floating action button. One per screen, for the most common action [9]. Lesson: name the one thing.
- Dynamic colour (2021). The system takes colours from the wallpaper and applies them across the OS [21]. Lesson: personal colour without losing roles and contrast. Later, tonal surface roles replaced elevation overlays [20].
- The Send button test (2025). A larger, secondary-colour button above the keyboard was seen up to four times faster than a small icon in the top bar. Older users matched younger ones [17]. Lesson: size and place are hierarchy.
- Wear OS in M3 Expressive. Buttons stretch to hug the round display and lists follow its curve [18]. Lesson for any round display: fit the shape, do not put a rectangle inside a circle.

## Techniques and numbers
- Grid: 8dp for components, 4dp for icons and type baseline. Screen margin 16dp. Toolbar 56dp. List item 72dp. Content left keyline 72dp [6].
- Touch target: at least 48 x 48dp (about 9mm). Space between targets 8dp or more. A 24dp icon sits in a 48dp target [7].
- Type: base scale 12, 14, 16, 20, 34. Body 14sp. Contrast 4.5:1 minimum, 7:1 preferred [11]. Large text 3:1 [7].
- Elevation (dp): switch 1, card 2, app bar 4, FAB 6 (pressed 12), snackbar 6, menu 8, nav drawer 16, dialog 24 [3].
- FAB 56dp; mini 40dp when screen width is 460dp or less [9].
- Duration: small 150 to 200ms; large 300 to 400ms; mobile default 300ms; enter 225ms; exit 195ms; full screen 375ms; above 400ms feels slow. Tablet +30%. Watch -30%. Desktop 150 to 200ms [4][5].
- Easing (M1): standard cubic-bezier(0.4, 0, 0.2, 1); decelerate (0, 0, 0.2, 1) to enter; accelerate (0.4, 0, 1, 1) to leave [5].
- Easing (M3): standard (0.2, 0, 0, 1); emphasized decelerate (0.05, 0.7, 0.1, 1); emphasized accelerate (0.3, 0, 0.8, 0.15) [19].
- M3 duration tokens run from 50ms (short1) in steps up to 600ms and beyond [19].
- Springs (M3): fast spatial damping 0.9 stiffness 1400; default spatial 0.9 and 700; slow spatial 0.9 and 300. Effects springs use damping 1 [19].
- Writing: short, second person, no "we", present tense, "Save changes?" not "Would you like to save your changes?" [10].

## Rules for screen UI (Loupe's reading)
1. One primary action per screen, and make it the biggest target. Check: count filled or promoted buttons on each view; the answer is 1 and it has the largest hit area.
2. Keep motion fast and scaled to distance. Check: no common transition above 400ms; small ones 150 to 200ms; exits shorter than entrances.
3. Use asymmetric easing. Decelerate on entry, accelerate on exit, no linear easing except for spinners. Check: list the curves in CSS; each one has a reason.
4. Give depth one meaning. Higher surface means softer, larger shadow, and a layer never passes through another. Check: for every overlay, name its elevation and confirm the shadow differs from its parent.
5. Use a 4 or 8 unit grid. Check: all spacing and sizes are multiples of 4; 8 for components.
6. Keep touch targets at 48dp (about 9mm) with 8dp gaps. Check: measure hit areas, not icon sizes.
7. Limit type to a short scale. Check: no more than six sizes on any screen; body text contrast is 4.5:1 or better.
8. Never show state by colour alone. Check: grey-scale screenshot still shows every error and selected state.
9. Use whitespace before lines and boxes. Check: count dividers; remove each one and see if grouping survives.
10. Keep known patterns when you add feeling. Check: every icon-only action is a standard glyph or has a label.
11. Shorten motion for small screens. Check: on a watch or another small display, durations are about 30% below the phone value (for example 210ms for 300ms).
12. Write in plain second person, short. Check: no "we", no future tense for fixed behaviour.

## Tensions
- Honest materials. Rams and Ive say show the real material. Material's material is fictional. Duarte accepts this and says it is magic, not skeuomorphism [12]. The model works because rules are fixed, not because it is real.
- Calm. M3 Expressive says "move beyond clean and boring" [17]. That works against a calm, minimal taste. Google's own text admits a strong minority prefer calmer versions [17]. The study is Google's own marketing and the preference was strongest at ages 18 to 24 [17]. Treat it with care.
- Shadows and flat. Material needs shadows to show depth [3]. Metro and flat styles show depth with position and type (see metro-fluent.md).
- Wide tap targets can be too large for a very small display. Check the physical size, not the dp.

## Go deeper
- Verge, "Material world" (2014): Duarte and Wiley explain the paper metaphor and constraint. https://www.theverge.com/2014/6/27/5849272/material-world-how-google-discovered-what-software-is-made-of
- Material 1 archive spec: still the clearest text on elevation and motion. https://material.io/archive/guidelines/material-design/introduction.html
- Google Design, M3 Expressive research (2025): the data behind the claims. https://design.google/library/expressive-material-design-google-research
- Duarte, "Mama, tell me a story!" (2008): his view of design as making heroes. http://www.matiasduarte.com/2008/08/23/mama-tell-me-a-story/
- Surface profile of Duarte (2017): background and process. https://www.surfacemag.com/articles/matias-duarte-google-is-designing-our-lives/
- Material Components Android docs: motion and colour tokens in numbers. https://github.com/material-components/material-components-android/tree/master/docs/theming

## Sources
1. https://material.io/archive/guidelines/material-design/introduction.html (primary)
2. https://material.io/archive/guidelines/material-design/material-properties.html (primary)
3. https://material.io/archive/guidelines/material-design/elevation-shadows.html (primary)
4. https://material.io/archive/guidelines/motion/material-motion.html (primary)
5. https://material.io/archive/guidelines/motion/duration-easing.html (primary)
6. https://material.io/archive/guidelines/layout/metrics-keylines.html (primary)
7. https://material.io/archive/guidelines/usability/accessibility.html (primary)
8. https://material.io/archive/guidelines/layout/structure.html (primary)
9. https://material.io/archive/guidelines/components/buttons-floating-action-button.html (primary)
10. https://material.io/archive/guidelines/style/writing.html (primary)
11. https://material.io/archive/guidelines/style/typography.html (primary)
12. https://www.theverge.com/2014/6/27/5849272/material-world-how-google-discovered-what-software-is-made-of (secondary, with Duarte quotes)
13. https://www.surfacemag.com/articles/matias-duarte-google-is-designing-our-lives/ (secondary)
14. http://www.matiasduarte.com/2008/08/23/mama-tell-me-a-story/ (primary)
15. https://www.engadget.com/2014/06/25/googles-new-design-language-is-called-material-design/ (secondary)
16. https://www.theverge.com/2014/6/25/5841302/google-announces-the-next-android (secondary)
17. https://design.google/library/expressive-material-design-google-research (primary)
18. https://blog.google/products/android/material-3-expressive-android-wearos-launch/ (primary)
19. https://raw.githubusercontent.com/material-components/material-components-android/master/docs/theming/Motion.md (primary)
20. https://raw.githubusercontent.com/material-components/material-components-android/master/docs/theming/Color.md (primary)
21. https://blog.google/products/android/android-12-beta/ (primary)
22. https://en.wikipedia.org/wiki/Mat%C3%ADas_Duarte (secondary, dates only)

Not read: the m3.material.io pages (they need JavaScript) and the Google I/O 2014 video. Claims about M3 Expressive components come from the Google blog and research page, not the spec.
