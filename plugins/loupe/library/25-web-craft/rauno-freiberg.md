# Rauno Freiberg: interaction details
Contents: Who, Life and influences, What they believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.

Who: Estonian interaction designer and design engineer. Staff design engineer at Vercel, earlier at The Browser Company (Arc). Author of "Invisible Details of Interaction Design" (July 2023), the Web Interface Guidelines, Devouring Details and the cmdk command menu. Where: Estonia and the web, about 2021 to now. Why they matter for screen UI: they show how to explain why an interaction feels right, in a form you can check line by line.

## Life and influences
- He describes himself as an Estonian interaction designer working with Vercel and Devouring Details [1]. His course page lists a role as Staff Design Engineer at Vercel (platform, design system, marketing pages and more) and earlier work at The Browser Company on Arc [4].
- His course page lists cmdk, a command menu component, among the open source software he shipped [4].
- His craft page lists dozens of small prototypes with dates: Vanish Input (2023), Wheel Input, Exclusion Tabs, SwiftUI MercuryOS (a prototype designed by Jason Yuan), X-Ray Interaction, Blur Reveal, Toolbar Morph, and recent essays such as Novelty (2026) [1][2].
- He builds a prototype, finds it wrong in practice, iterates until it feels right, and only then reasons why it was wrong. Devouring Details is his "shortcut to those learning moments" [4].
- Sources he cites: Goodman et al. on interaction design practice (2011), Apple's *Designing Fluid Interfaces* (2018, Karunamuni, Vries and Alonso), Fitts (1954), Kevin Hale on Fitts, Apple HIG (1987), Rasmus Andersson, Brandur on terminals, Metamuse and Jason Yuan, Paul Graham, Brian Lovin's App Dissection [5].
- He thanks Paco, Alasdair, Emil and Thomas for early drafts [5].
- His site's closing line: "Make it fast. Make it beautiful. Make it consistent. Make it carefully. Make it timeless. Make it soulful. Make it." [1]

## What they believed
1. Interaction design is an art that responds fluidly to human intent. It is not like painting: people want to get things done, so form and function must balance [5].
2. Great interactions reuse metaphors. Two gestures (tap and swipe) unlock iOS, and swiping teaches that the interface is stacked layers [5].
3. Model real-world properties such as interruptibility. A page flip you must wait for would feel wrong [5].
4. Actions should trigger when the logical state is reached, not always on release. Light actions fire during the gesture. Destructive ones wait for release [5].
5. Fluid gestures respond immediately. Apply the delta at once, then animate past a threshold [5].
6. Spatial consistency matters: where an element comes from tells users where it lives [5].
7. Frequency and novelty are linked. The more often an action runs, the less a flourish is worth. Use no motion for high-frequency, low-novelty actions [5][6].
8. Novelty is an exclamation mark, a seasoning. Keep about 90 percent familiar and 10 percent novel [6].
9. Implicit input (context) is the best input. No input is "the mother of all inputs" [5].
10. Performance, legible type, honest information, stable layout, visible focus, sound feedback and sensible DOM order are the universal parts of quality. They are less glamorous but more widely felt than a spring curve [7].
11. Understanding why something feels right is the way to build taste. "It feels nice" is not enough [5].

## How they worked
- Recreate great interfaces to learn their rules. He rebuilds iOS, the Dynamic Island, macOS menus, in React and SwiftUI [5].
- Slow-motion screen recordings and replays to find invisible details [5].
- Keep a living guidelines document and invite pull requests [3].
- For a flagship page (Vercel home, Oct 2023) set north stars first: performance, constraint in visual flair, a bridge between pages. If an animation performed poorly, felt pompous or out of rhythm, they did not ship it [7].
- Use layered progressive enhancement for heavy visuals: CSS, SVG, then a GLSL shader that fades in after load, skipped on weak hardware [7].
- Map novelty on the page with colors, so no two high-novelty moments sit back to back [7].

## What they refused
- Animating every interaction. Command menus and right-click menus run hundreds of times a day. He removed motion from core keyboard actions in his own tool because it felt sluggish [5].
- Gimmicks that "nervously exhibit" the maker's skill. The Vercel page avoided them [7].
- Interactions that cannot be interrupted, like the iOS Settings back swipe that must wait for the animation [5].
- Hover states on touch, tooltips on disabled buttons, outline-based focus rings that ignore radius [3].
- Trading performance and accessibility for polish. Slow load with perfect animation is not desirable [7].
- Pure minimalism as a goal: he likes "contrasting aesthetics", with authoring intent, not random excess [8].

## Decisions to study
- Swipe triggers: in his MercuryOS prototype the screen unlocks mid-gesture once the titles snap to their final position, but the iOS App Switcher never dismisses an app before release, because dismissal is destructive and the user may change their mind [5].
- Dynamic Island launch: on tap, an app normally slides out from the Island. If the Island is expanded (the user wants more detail), the app instead launches from its icon if visible, or slides in from the right. The Clock app always jumps from the Island, even when expanded. His theory: the Island timer belongs to one app, so there is no need to show where it comes from [5].
- iOS icon morph: swiping up morphs the full-screen app into its icon, which is stretched from the bottom to fill the frame. Apps with unsafe icon art (the Bluesky case) lose about 10pt at the bottom, which is cropped, duplicated and stretched [5].
- macOS right-click menu: no animation in, a soft fade out, and the chosen item blinks the accent color. The macOS app switcher overlay never animates, and a quick Command+Tab skips the overlay and switches at once [5].
- Vercel's grid: columns of 360px inside a 1080px frame, so each column has a readable 14 to 16px line length, and the same grid position on every page makes route changes feel fast [7].

## Techniques and numbers
- Web Interface Guidelines (all from [3]):
  - Animation duration should not be more than 200ms for interactions.
  - Scale animations in proportion to the trigger: dialogs scale from about 0.8, not from 0; button press scales to about 0.96 or 0.9, not 0.8.
  - Skip extraneous animation for frequent, low-novelty actions: right-click menu, list add and delete, trivial hover.
  - Pause looping animations when off-screen.
  - Do not show hover on touch press. Use `@media (hover: hover)`.
  - Input font size at least 16px to prevent iOS zoom. No autofocus on touch.
  - No font weights below 400. Headings 500 to 600. No weight change on hover (layout shift).
  - Use `clamp()` for fluid type, `tabular-nums` for numbers and timers.
  - Use `box-shadow` for focus rings (so they follow radius). Icon-only controls need `aria-label`.
  - Menus that open on press use `mousedown`. Sub-menus use a prediction cone so the pointer can cross other items.
  - Optimistic updates with rollback and feedback. Show a copy checkmark inline, not a toast.
  - Interactive list items have no dead gaps: grow padding instead.
  - Toggles take effect at once.
  - Theme switches should not animate.
- Three-color rule from film: 60 percent primary, 30 percent secondary, 10 percent accent. Treat the 10 percent as the "novelty color" [6].
- Onboarding is the one place to raise novelty (seen once). Play the animated welcome only after sign-in, by a cookie that turns off after one use [6].
- Fitts's law: screen corners act as very large targets because the pointer stops at the edge; radial menus equalize distance to all options [5].

## Rules for screen UI (Loupe's reading)
1. Explain every motion by its job. Check: for each transition you can write "this shows X" and it is true.
2. Do not animate high-frequency actions. Check: command palette, keyboard nav, context menu and list edits open with no enter motion.
3. Keep interaction animations at or under 200ms. Check: timings in code are 200ms or less for presses, menus, toggles.
4. Never scale from 0. Check: no enter animation starts at scale 0; start at 0.8 or more for dialogs, 0.95 or more for popovers.
5. Make gestures respond at once and be interruptible. Check: dragging moves content with the finger on frame one, and a new input cancels a running animation.
6. Trigger destructive actions on release or confirm, light ones during motion. Check: delete does not fire mid-drag.
7. Origin of motion equals origin of the thing. Check: popovers grow from their trigger, panels slide from the edge they live on.
8. Fingers hide content. Check: on touch, any value under the thumb (slider, caret) is mirrored or magnified.
9. Hold the line on a11y and speed first. Check: focus ring visible, 16px inputs, no layout shift on load, LCP and interaction latency measured before polish.
10. Spend novelty rarely. Check: at most one high-novelty moment per screen and never two in a row; the rest follows platform norms.
11. Keep type steady. Check: tabular numbers where values change, no weight shift on hover, fluid heading with `clamp()`.
12. Put prediction cones in nested menus. Check: moving diagonally to a submenu does not close it.

## Tensions
- Emil Kowalski gives under 300ms as the rule; Rauno's guideline says 200ms. Both ban animation for keyboard-driven, frequent actions (see emil-kowalski.md).
- Rauno likes "contrasting aesthetics" that reject clean minimalism when it makes him feel nothing [8]. Rams and Ive (canon) would say that decoration is not honest. His answer is intent and rhythm, not extra.
- His Fitts and fidgetability points sit near Rams' "less but better" only if every flourish earns its place. Fidgetability is a delight argument that rests on one small study of fidgets and attention (Kriescher, 2020) plus his own reading of products like the AirPods case [5].
- He argues timing by feel plus reasons. Some of his claims (for example, that the Dynamic Island launch rules follow a spatial logic) are inferences about Apple's intent, which he marks as assumptions [5].
- A small round display (a watch, a vehicle screen) has no hover, no pointer and no keyboard. Most of his guidelines (hover, mousedown, tooltip) do not apply. His gesture, haptic and novelty parts do.

## Go deeper
- Invisible Details of Interaction Design: https://rauno.me/craft/interaction-design . The best single read.
- Web Interface Guidelines: https://interfaces.rauno.me/ . A list you can follow.
- Novelty (2026): https://rauno.me/craft/novelty . Frequency, contrast and the 90/10 idea.
- "What will you ship?" (Vercel home): https://rauno.me/craft/vercel . Grid, layers and restraint in detail.
- Devouring Details: https://devouringdetails.com/ . His paid course and platform (preview page only was read).
- Apple, Designing Fluid Interfaces (WWDC 2018): see ../04-apple-ui-makers/wwdc-design-talks.md.

## Sources
1. https://rauno.me/ and https://rauno.me/craft (primary; home and craft list)
2. https://historyofsoftware.org (primary; project page on restoring interfaces)
3. https://interfaces.rauno.me/ (primary; Web Interface Guidelines; also read the GitHub README at github.com/raunofreiberg/interfaces)
4. https://devouringdetails.com/ (primary; course landing page, bio and structure)
5. https://rauno.me/craft/interaction-design (primary; read in full)
6. https://rauno.me/craft/novelty (primary; read in full)
7. https://rauno.me/craft/vercel (primary; read the first half, including the grid and visual rhythm sections)
8. https://rauno.me/craft/contrasting-aesthetics (primary; read the opening only)
Brandur Leach's "Learning From Terminals" (https://brandur.org/interfaces, primary, read the principles section) is cited in [5] and supports the speed-over-whitespace view discussed in stripe-design.md.
Not read: the Devouring Details course content (paid), the Adaptive Precision prototype (only a stub with a pointer-device notice loaded).
