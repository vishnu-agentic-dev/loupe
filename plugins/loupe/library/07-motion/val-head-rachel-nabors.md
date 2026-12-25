# Val Head and Rachel Nabors: the purpose of web animation
Contents: Who, Life and influences, What they believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.

Who: two web animation authors who made the case that animation is a communication tool, not a flourish. Val Head wrote *Designing Interface Animation* (Rosenfeld Media, 2016). Rachel Nabors wrote *Animation at Work* (A Book Apart, 2017). Where: USA, 2013 to now. Why they matter for screen UI: they give the cleanest answer to "why animate at all", a list of purposes you can audit against, and a working method for specs, timing scales and safe motion.

## Life and influences
- Val Head: web animation expert and author. Design evangelist at Adobe when she wrote the 24 ways piece. She taught CSS animation on lynda.com and ran the UI Animation Newsletter [1][2]. Her site lists her writing, the book and a design systems ebook [3].
- Rachel Nabors: came to web animation from an award-winning career in web comics. She worked with Mozilla, the W3C and Microsoft on web animation APIs and tools. She helped put motion into design systems at Booking and Salesforce, and later joined React Core at Facebook [4].
- Both started writing in the same week in February 2014 (A List Apart). Head: "UI Animation and UX: A Not-So-Secret Friendship". Nabors: "Web Animation at Work" [5][6].
- Both lean on the cartoon canon (Disney, "illusion of life") but make it serve UX [6][7]. Nabors cites Hudson and Stasko (1993): animation offloads the reading of change to the perceptual system, so the user can keep thinking about the task [6]. Chang and Ungar (1993) make the same argument (see disney-twelve-principles.md).
- Both pushed browsers and designers toward user control after iOS 7 (2013) made some people sick [9][10].

## What they believed
1. Animation belongs at moments of change. Hard cuts between states are hard to follow. Animation softens them and shows where things came from and went [5].
2. Animation "shouldn't be a nice-to-have" and is "critical to communication" (Nabors). It guides people through interactions as hierarchy guides them through content [6].
3. Animation can show causality, feedback, relationships, progression, physics and transition [6].
4. Five purposes, as patterns: transitions (move to a new place or task), supplements (bring ancillary information in and out), feedback (link action to reaction), demonstrations (show how something works), decorations (new information: none) [11].
5. Decoration is "the fats and sugars of the animation food pyramid". It is allowed, but in moderation. The test: "What can a user learn from this animation?" [11]
6. Use motion for the key moments, not all moments. Animating everything gives "an intolerable mess" [5].
7. Never let animation block the task. Square's modal menu that you must wait for is her example of getting it wrong [5].
8. How your brand moves tells its story. Each animation is a "micro story" and together they show the product's personality. Design that on purpose [12].
9. Delight rests on a base of function and trust. "Surprise and delight can't fix bad UX". Delight is also opinionated: it wins some people and loses others. The audience decides if it worked [13][14][15].
10. Accessibility is a design duty. Large moves, parallax, scroll jacking and fast zooms can trigger people with vestibular disorders. Opacity, colour and blur are unlikely to [9][10].
11. Consistency needs documentation, deliverables and champions. "Animation as a team sport" is a section heading in Nabors [8].

## How they worked
- Head: find the moments of change in a flow, then decide which few deserve motion. Prototype early because a motion cannot be judged on paper. Ask three questions of each: does it give useful information, does it respond to the user, what emotion does it trigger? [5]
- Head: run a motion audit. Record every animation in the product, crop the clips, group them by content type, and review with the team. Check fit to brand and purpose of each [12].
- Head: for a new product, work top down. Take the adjectives in the brand voice (energetic, calm, stable, playful) and translate them into easing, distance and property choices [12].
- Head: hand off with a motion comp plus the specs (duration, properties, easing or spring values, delays, repeat counts). Use prototypes for interaction timing [16].
- Nabors: define deliverables from what the developer needs: easing, timing, properties. Then name the combinations ("pop", "fade", "slide") as an animation vocabulary [8].
- Nabors: use storyboards (words and pictures), animatics (video of the boards) and prototypes. "Pick two" so each covers the other's gap. Do not throw a video "over the fence" without values [8].
- Nabors: team tweening exercise. Give everyone index cards, a "before" and an "after" wireframe, and ask for every way to get from A to B [8].

## What they refused
- "Skip intro" animation of the Flash era [5].
- Ease-in on button-like elements: it feels slow and hides whether the click worked [5].
- Springy, bouncy menus on a brand that is calm and refined (her example: apple.com versus Dots) [5].
- Hand-off by static comps only. Seven things change in her sample open and close panel and the developer would have to decide all of them [16].
- Copying another brand's motion guide whole, even Material's [17].
- Defaulting to CSS keywords. "When everyone uses the same defaults, everyone's designs start to look and feel the same" (Nabors) [8].
- Treating "no preference" in `prefers-reduced-motion` as consent to all motion [10].

## Decisions to study
1. Show and hide menus that slide away to reveal a sub menu. The movement says "the main menu has not gone, there is more below". It works without the animation, and adds to it [5].
2. A document icon that flies into the modal and back. It shows that the modal is the same item, in more detail [5].
3. Added list items. Neighbours move aside, the item slides in, a background tint fades. This shows success and position, and the fade shows that it is no longer new [5].
4. Fitbit uses animation only for data updates and achievements. Her point: put motion where it matters most to that user [5].
5. IBM's "Machines in Motion". Four traits (agility, efficiency, precision, order) and one-to-one mappings from old IBM hardware: a drawer opens like a typewriter carriage return; a spinner accelerates like a mainframe tape reel [12].
6. Nabors' Glossier cart. A sidebar slides in so the shopper stays in browsing mode, and a progress meter shows how close they are to free shipping [11].
7. Nabors on Lightning. Amy Lee, a musician, proposed "timing scales": time values related like a modular type scale [8].

## Techniques and numbers
- The eye can see an image in as little as 13 ms. It takes 70 to 700 ms to move the eyes (Human Processor Model). 200 to 300 ms is the working range for button presses and secondary moves (Nabors) [8].
- Research suggests people experience the world in about 400 ms "chunks" (as she cites it) [8].
- Shorter durations for colour and fades. Longer for large changes and long distances. Define durations in milliseconds [8].
- Make a few custom curves, not the CSS defaults. Minimum three: ease-out, ease-in, a fade curve [8]. Head also says three: ease-out for entering, ease-in for leaving, ease-in-out between two points [17].
- Human-started actions feel faster with a decelerating curve (ease-out). System reactions are less alarming with an accelerating curve (ease-in) [8].
- Animate `opacity` and `transform` where you can. They are the most performant [8].
- Design system motion has two parts: principles (why) and implementation (durations, easing, named effects). Keep named effects as few as possible [17].
- Reduced motion: check `prefers-reduced-motion: reduce`. Replace large moves with opacity or a cross fade, or pause or remove the effect [10].
- Triggering factors: size of the move relative to the screen, mismatched direction or speed (parallax, scroll jacking), and perceived distance covered [9].
- Small movement reads as calm. A modal that starts 50 percent of the way down feels calmer than one from off-screen. Opacity and blur read as stable and soft [12].
- Overshoot and follow through read as energetic. Bouncy easing reads as playful or friendly. Ease-in-out reads as decisive and stable [12].
- Reference points she names: Penner easings at easings.net, and Sarah Drasner's "motion equity" [17].

## Rules for screen UI (Loupe's reading)
1. Give every animation a stated purpose: transition, supplement, feedback, demonstration or decoration. Check: each animation in the spec has one of those words next to it.
2. For decoration, answer "what can a user learn from this?" Check: if the answer is "nothing", it is allowed only as a rare brand moment, and never on a frequent path.
3. Put motion where state changes are hard to follow, and leave the rest still. Check: list all state changes; the animated ones are fewer than half.
4. Never make the user wait for decoration. Check: tap targets stay live during any animation; navigation is usable before the open animation ends.
5. Avoid ease-in on controls that respond to a tap. Check: tap feedback starts moving in the first frame.
6. Choose motion character from the brand adjectives. Check: the motion guide lists three adjectives and the matching curve and distance choices.
7. Define three custom curves and one duration scale, as tokens. Check: no raw `ease` keywords or one-off durations in code.
8. Hand off values, not just video. Check: every motion comp carries duration, properties, curve or spring values and delay.
9. Make a reduced-motion version of every large move. Check: with `prefers-reduced-motion: reduce`, no travel larger than about a third of the screen (my threshold, not hers), no parallax, no auto-playing loops.
10. Treat "no preference" as no information. Check: the default (no query) experience is also safe: no triggering effects with no way to stop them.
11. Run a motion audit each release. Check: a single doc with a clip of each animation, grouped by purpose, reviewed by design and engineering.

## Tensions
- Head and Nabors accept fun and delight as goals. Rams-style design and the calm default say delight is earned by function (Head agrees: "can't fix bad UX") [13].
- Nabors says animation should "invoke the illusion of life" with physics and squash [6]. Willenskomer says Disney is irrelevant (see ux-in-motion.md). D'Silva says over-animation is the common error (see transitional-interfaces.md).
- Head's advice is to avoid ease-in on buttons. Material uses standard curves with a soft start on utility moves. For taps, the Apple fluid-interface view (respond at once) agrees with Head.
- Their work is about the web and CSS curves from 2014 to 2020. They say little about interruptible springs (see spring-animation.md).
- The "400 ms chunks" claim is cited secondhand. I did not check the research [8].

## Go deeper
- Val Head, "Designing Interface Animation" excerpt on brand in motion. https://alistapart.com/article/designing-interface-animation/
- Val Head, "UI Animation and UX: A Not-So-Secret Friendship". https://alistapart.com/article/ui-animation-and-ux-a-not-so-secret-friendship/
- Val Head, "Designing Safer Web Animation For Motion Sensitivity". https://alistapart.com/article/designing-safer-web-animation-for-motion-sensitivity/
- Rachel Nabors, "Communicating Animation". https://alistapart.com/article/communicating-animation/
- Rachel Nabors, "Patterns and Purpose" (excerpt of *Animation at Work*). https://alistapart.com/article/patterns-and-purpose/
- Val Head, "Stop Leaving Animation to the Last Minute". https://24ways.org/2017/stop-leaving-animation-to-the-last-minute/

## Sources
1. https://24ways.org/2017/stop-leaving-animation-to-the-last-minute/ (primary, author note)
2. https://valhead.com/blog/ (primary, list of writing)
3. https://valhead.com/ (primary)
4. https://abookapart.com/products/animation-at-work (primary, publisher page with author bio)
5. https://alistapart.com/article/ui-animation-and-ux-a-not-so-secret-friendship/ (primary, Head 2014)
6. https://alistapart.com/article/web-animation-at-work/ (primary, Nabors 2014)
7. https://alistapart.com/article/web-animation-past-present-and-future/ (primary, Nabors 2016)
8. https://alistapart.com/article/communicating-animation/ (primary, Nabors 2016)
9. https://alistapart.com/article/designing-safer-web-animation-for-motion-sensitivity/ (primary, Head)
10. https://www.smashingmagazine.com/2020/09/design-reduced-motion-sensitivities/ (primary, Head 2020)
11. https://alistapart.com/article/patterns-and-purpose/ (primary, Nabors 2017)
12. https://alistapart.com/article/designing-interface-animation/ (primary, Head 2016)
13. https://valhead.com/2021/11/15/surprise-and-delight-cant-fix-bad-ux/ (primary)
14. https://valhead.com/2021/11/11/two-paths-to-surprise-and-delight/ (primary)
15. https://valhead.com/2021/11/20/delight-is-opinionated-design/ (primary)
16. https://24ways.org/2017/stop-leaving-animation-to-the-last-minute/ (primary, motion comps and prototypes)
17. https://www.smashingmagazine.com/2019/02/animation-design-system/ (primary, Head 2019)
Not read: the books themselves; Head's Fast Company piece (403); Nabors' talks and her own site (the host did not answer); Head's WCAG article on CSS-Tricks (only her short note read).
