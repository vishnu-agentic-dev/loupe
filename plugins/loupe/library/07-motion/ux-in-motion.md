# Issara Willenskomer (UX in Motion)
Contents: Who, Life and influences, What they believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.

Who: motion designer and teacher, founder of UX in Motion. Where: USA, working since about 2005 (my estimate from "15 years" in 2020), to now. Why they matter for screen UI: he treats motion as part of usability, not decoration, and gives a vocabulary (twelve "principles") and four tests that a reviewer can apply.

## Life and influences
- He says his parents were hippies and that is how he got his name. He has about 15 years on projects for Microsoft, HBO, T-Mobile, Facebook, Twitter, Xbox, Amazon, IDEO and others (self reported) [1].
- He trained design teams at Dropbox, Airbnb, Slack, Oracle, Salesforce and Kayak, and ran public workshops. He says hundreds of designers and engineers took part [1][2].
- His background is design and UX, not classic animation. He built UX in Motion because he wanted the training he lacked [1].
- His "UX in Motion Manifesto" ("Creating usability with motion", Medium, 2016 or so) passed half a million views by his own count. A second article on the twelve principles is quoted at 225k views [2][3]. I could not fetch the manifesto (Medium blocks it). Details of it come from his later posts. Dates are unverified.
- He draws on Don Norman for mental models, affordances and signifiers [4]. He argues against importing Disney's principles into UI [4].
- He mentions Pasquale D'Silva's word "mushy" with respect [5] (see transitional-interfaces.md).

## What they believed
1. Motion is an explanation. It tells the user how they got to or from a place in the interface. The test is coherence: how well that story fits the UX, the content and the user's mental model [4].
2. The farther apart two states are in the user's head, the stronger the case for motion. A switch (on and off) needs little. The iOS app switcher moves from "the world of one app" to "the world of worlds", so it needs a story [4].
3. Motion is not an add-on done at the end. Some interactions (the app switcher) cannot exist without it. It needs thought for every pair of screens [4].
4. Motion is not the same as animation. The Disney principles solve character appeal and organic bodies, and quality control for a studio. UI motion solves a different problem [4].
5. Four elements of good motion: continuity, narrative, relationship, expectation. If you cannot name one in a transition, treat it as a red flag [6].
6. Motion supports mental models in three ways: skeuomorphic behaviour (use how people move in the physical world), rules (people can learn new rules), and affordances and signifiers (static visuals promise motion, and the motion must keep that promise) [4].
7. Two kinds of motion. "Integrative" motion uses elements already in the design and the UX (transitions, micro-interactions, gesture, dashboards). It is quick to learn and gives the most value. "Additive" motion sits on top, is passive, and looks like cartoon work [2].
8. Because motion has many variables, strong design rules are hard to write. Iterate. Changing only the velocity curve can change the whole feel [6].
9. If motion does not fix a weak design, do not try. "A bad design equals a bad micro-interaction" [7].
10. Sell motion with value to the user, the product and the business. Stakeholders do not care how it is built [8].

## How they worked
- Paper first. In workshops, no software. Teams sketch motion on paper with attention to "ideation granularity", then build in any tool (Figma, After Effects, Framer, Principle, ProtoPie) [2].
- "Fixing Twitter" (2018): list every difference between the two states (he counted 9), then ask about user intent, mental models and "cognitive chunking". Then build the fix in about 20 minutes in After Effects from sliced screenshots [6].
- Slow down recordings of top apps and look for cross fades and where objects persist [6].
- He asks designers to talk to engineers early: platform limits, work needed, hand-off [2].
- Frame motion in problems and constraints: platform, users, context, brand, time, resources, technical limits [9].

## What they refused
- Fat. "Anything that if removed would make a cleaner narrative is almost certainly a good idea" [7].
- Two moves where one will do. Good micro-interactions he saw were one unified movement [7].
- Text reflow animation. Each step of reflow pops, so it grabs the eye to a useless place. If you must, cross dissolve fast [6].
- Clever transitions that break the expected story, for example a text line that hides and then jumps out when tapped [7].
- Detached label and icon: fading the caption of an app icon on its own breaks the story. Fade them together [10].
- Selling motion by mechanics. Sell it by results [8].

## Decisions to study
1. iOS app switcher critique. He scores five principles: dimensionality (objects separate and give a spatial frame), obscuration (receding cards stop competing), parallax (speed of layers shows importance), easing (clean and crisp, neither mushy nor abrupt), parenting (the caption fade was weak). Lesson: review each move against named principles [10].
2. Twitter reply transition. A "dolly and zoom" push-in keeps the hero tweet across screens, with the keyboard and composer treated as one chunk. Lesson: persist the key object [6].
3. Micro-interaction crits: a 3D photo flip (restraint), a bizarre text-field reveal (narrative), two separate icon moves (single movement), a button that morphs over the image (the design was the issue), five missed details in one demo [7].
4. Pinterest list to detail and IGTV cube feed as examples of motion tied to spatial mental models [4].
5. Dropbox Paper example for integrative versus additive motion [2].

## Techniques and numbers
- Micro-interactions should last "at most 300 to 400 ms" with clean eased curves [7].
- The twelve principles, from his course outline and critiques: easing, offset and delay, parenting, transformation, value change, masking, overlay, obscuration, parallax, dimensionality, dolly and zoom, plus timing in the course list [10][11]. The twelfth item of the original manifesto may be "cloning" (unverified, from memory).
- Sixteen metrics for a case for motion: ease of use, task success rate, orientation during context switches, staying in the task domain, flow state, trust rating, less confusion, speed of use, confusion moments, form completion, list to detail transitions, feedback, expectation, recall of key elements, task prioritisation, and combining interaction with perception [4].
- Six obstacles: language, time, complexity, lack of data, tool-first learning, thin resources [4].
- Four myths he disputes: "not core to UX", "just an add-on", "motion is animation", "motion is context specific" [4].
- A motion system offer lists: full audit, custom durations, custom easings, motion pattern library, high fidelity renders, spec [12].
- He points to cubic-bezier.com, easings.net, Apple's predefined timing functions and Material's motion pages as sources for "four important easing standards" [13].

## Rules for screen UI (Loupe's reading)
1. For each transition write one sentence of story: from where, to where, why. Check: the sentence exists and the motion matches it.
2. Name at least one of continuity, narrative, relationship, expectation for each transition. Check: a reviewer can point to it in a slow-motion recording.
3. Use motion when the two states are conceptually far apart. Skip it for a toggle. Check: states that are one bit apart have no travel animation.
4. Keep micro-interactions to one unified movement of 400 ms at most, and aim for 300 ms. Check: the timeline has one start and one end per control, and none runs over 400 ms.
5. Move the whole concept together: icon with caption, hero object across screens. Check: no label fades alone while its icon stays.
6. Persist the shared object across a screen change. Check: the same item is visible in both the first and the last frame.
7. Make the static design promise what the motion delivers. Check: any button that looks like a drawer handle really moves as a drawer.
8. Do not animate text reflow in steps. Check: reflowing text cross dissolves in under about 200 ms or is not animated.
9. Fix the design before the animation. Check: remove the animation; the screen still makes sense.
10. Prefer integrative motion first. Check: of the motion list, most items use existing elements, not new decorative layers.
11. Present motion with a user, product and business case and one metric. Check: each proposal names its metric.

## Tensions
- Disney principles: he says no, Chang and Ungar and Nabors say yes (see disney-twelve-principles.md). He is right on character appeal and wrong on slow in and out, which his own "easing" principle repeats.
- Springs and physics (Apple, see spring-animation.md): he cares about velocity curves but his public posts are keyframe based and do not cover interruptible motion. Unverified for his paid course.
- He teaches After Effects renders. Pasquale and Apple say design behaviour that responds to the hand, not a fixed render. A render cannot show how a move reacts to an interrupt.
- Much of his material is marketing for courses. The ideas are useful, but the sample is small and unpublished: no study data supports the sixteen metrics [4].
- The manifesto text was not available to me. Treat the exact principle definitions as unconfirmed.

## Go deeper
- "Motion design in digital products: a white paper" (2018). https://medium.com/ux-in-motion
- "5 mistakes to avoid when designing micro-interactions" (2017), same feed. Concrete critiques.
- "Fixing Twitter" (2018), same feed. A full worked redesign of one transition.
- "How to sell motion to stakeholders". https://www.uxinmotion.com/blog/how-to-sell-motion-to-stakeholders
- The manifesto itself: https://medium.com/ux-in-motion/creating-usability-with-motion-the-ux-in-motion-manifesto-a87a4584ddc (blocked for me).

## Sources
1. https://www.uxinmotion.com/about (primary)
2. https://medium.com/feed/ux-in-motion, "3 things I learned teaching Motion and Usability workshops" (primary)
3. https://medium.com/feed/ux-in-motion, "Motion and usability crit: iOS App Switcher" (primary, cites the 225k view figure)
4. https://medium.com/feed/ux-in-motion, "Motion design in digital products: a white paper" (primary)
5. https://medium.com/feed/ux-in-motion, "5 Mistakes to Avoid When Designing Micro-interactions" (primary)
6. https://medium.com/feed/ux-in-motion, "Fixing Twitter" (primary)
7. Same as 5 (primary; quotes on restraint, single movement, animation will not save you)
8. https://www.uxinmotion.com/blog/how-to-sell-motion-to-stakeholders (primary)
9. https://www.uxinmotion.com/blog/interview-with-jennifer-darmour-vp-at-oracle (primary, interview with Jennifer Darmour)
10. Same as 3 (primary)
11. https://www.uxinmotion.com/ui-animation-certification (primary, course outline)
12. https://www.uxinmotion.com/ux-motion-systems (primary, marketing)
13. https://www.uxinmotion.com/blog/live-q-a (primary, show notes)
Not read: the manifesto; the "12 principles of UX in Motion" article (Medium, blocked); his YouTube videos.
