Contents: Who, Life and influences, What they believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.
# Bas Ording
Who: Dutch interface designer and prototyper at Apple, co-maker of Aqua and of the iPhone's touch behaviour. Where: Netherlands and Cupertino, 1990s to 2020s (dates unverified). Why he matters for screen UI: he is the person who made a screen feel like a physical sheet, with inertia and the rubber-band edge, and he works by building tiny running demos, not by drawing.

## Life and influences
- Little is public about his early life. He is Dutch (unverified) and worked in Apple's Human Interface group for many years. His own words are rare, so most of this comes from colleagues and patents.
- Aqua (shown January 2000, shipped in Mac OS X 2001). Steve Jobs said the aim was an interface you "wanted to lick" [5]. Ording is widely credited with Aqua features such as the Dock and the Genie minimise effect (unverified in my sources; the Aqua page does not name him).
- Before late 2004, Ording and Imran Chaudhri worked in a small touch and tablet research group at 2 Infinite Loop on early multitouch demos and the Q79 tablet project [1].
- Late 2004: Jobs phoned him and said "We're gonna do a phone". Jobs asked for a demo of scrolling a virtual address book with multitouch [1].
- He is a named inventor on Apple's patent for the rubber-band scroll (filed 2007) and, with six colleagues, on the patent for slide to unlock (priority 2005) [3][4].
- He and Chaudhri built the first iPhone UI "in Photoshop and Director" [2]. That was a hack by their own account.
- He shaped later Apple motion. A 2018 WWDC talk on fluid interfaces names rubberbanding and one-to-one tracking as basics [6]. A 2025 talk traces Liquid Glass back to Aqua [9].

## What they believed
- The screen must always show that it hears you. If nothing moves when you scroll, people think the program has crashed [1].
- Show where the end is. A soft stretch at the edge says "there is nothing more here" better than a dead stop [1][6].
- Motion should obey simple physics: momentum, friction, an elastic pull back. People already know how objects move [3][6].
- Make a prototype before you argue. Jobs's reaction to the first scroll demo came from the demo, not a deck [1].
- Details are found by trying. "You have to get to the right combinations, and that's the tricky thing" [1].
- Ideas come from odd places. Gizmodo's summary of Merchant's book has Ording talking about Exposé, which it says was inspired by the computer scene in the film Minority Report [2].
- Try the obvious thing first, even if it later fails. He built predictive typing for the iPod click-wheel phone. Merchant calls the process "too tedious", and Grignon says the click wheel was overloaded [1].
- Beauty can be part of the aim: Aqua was to be lickable, liquid, a visual treat [5].

## How they worked
- He "moused off" a phone-size area on his Mac screen to model the iPhone surface, then built the scroll demo inside it [1].
- He started from a web page picture that could scroll with momentum. That was the first demo [1].
- He tried many combinations of numbers until the motion felt natural. Not all of the maths was hard, but the mix was [1].
- He built full demos for the "Top 100" meeting and the February 2005 two-week sprint, each designer taking a fragment of the phone [1].
- He built an actual predictive-typing engine that learned word pairs, to test the click-wheel phone idea [1].
- He worked next to Chaudhri (look and icons), Christie (leader), Williamson (engineering). Williamson linked his scroll demo to the real iPhone software and "it worked and looked amazingly real" [1].

## What they refused
- A scroll that stops hard at the end. The dead feeling at the edge was the problem he wanted to fix [1].
- Keeping the demo inside a pure static mock-up. Motion needs to run on the machine [1].
- The click-wheel and rotary-dial phone. They came close to shipping it, then, in one unnamed speaker's guess, Jobs decided it was "not as exciting as the touch stuff" [1].
- Hard timers. In later Apple talks, waits are named as the enemy of feel [6].

## Decisions to study
- Rubber-band scroll. The patent text says the area beyond the edge is shown "black, gray, a solid color, or white", and the document then moves back in the other direction until the area is hidden [3]. Teaches: edge feedback with an elastic return.
- Inertial scrolling with friction. The patent describes motion as a "simulation of a physical device having friction, i.e., damped motion", with a mass or inertial term and a dissipative term [3]. Teaches: one friction constant makes scroll predictable.
- Bounce at the boundary. The patent says the bounce may be like "a viscous or elastic ball" hitting a wall, and the friction term is adjustable so the document rests either at the boundary or a little off it [3]. Teaches: tune friction to choose the rest point.
- Slide to unlock. The patent (priority 23 December 2005) uses an unlock image that you drag along a channel, with arrows that can pulse. If you lift early, it returns to the start. Some versions fade other items with progress [4]. Teaches: make an unlock a visible task with a path.
- Springboard grid. Ording says the team tried "a list of icons with the names after them", and the chiclet grid won early [1].
- Aqua (2000). Water-themed, translucent, with reflections [5]. Teaches both the pleasure of material, and the later cost: Apple moved away from it in iOS 7 [see skeuomorphism-debate.md].

## Techniques and numbers
- A document edge is reached while the finger is still down. Then show an area beyond the edge. On release, move back until that area is gone [3].
- Scroll speed follows the finger speed while touching. After release, coast using a friction equation [3].
- Use the same friction in all lists, so users learn it once. (WWDC 2018 makes the same point: "the amount of friction used for scrolling is consistent, which makes it predictable" [6].)
- Rubberbanding means the content keeps tracking the finger past the edge, softly, so you never wonder if the screen is frozen [6]. No ratio is given in my sources.
- Use a spring to pull back. Apple's 2018 talk starts with no overshoot and uses 80% damping (a little bounce) for a swipe with momentum [6]. The 2023 talk says a bounce of about 15% only makes the long tail feel more brisk, 30% gives noticeable bounce, and values above about 0.4 may feel too exaggerated [7]. These come from the Apple talks, not from Ording.
- Hand-off between two tracking things must be smooth, as when a dock swipe turns into an app swipe [6].
- Legal weight: in August 2012 a jury found that Samsung infringed Apple's "bounce-back effect" patent. The USPTO later tentatively invalidated that patent, so the legal result is not settled [8 (secondary)].
- Test prototypes on the device, in the hand. A mouse test lies [1][6].

## Rules for screen UI (Loupe's reading)
1. Every scrollable area needs an edge response. Check: drag past top and bottom. Content stretches and returns, or a clear mark appears.
2. Use one friction and one deceleration for all scrolling in the app. Check: flick two lists with the same speed. They travel the same distance.
3. After a flick, the content keeps the finger's speed. Check: no jump in speed at the moment of release.
4. Edge stretch is soft, not a hard wall. Check: past the edge the content still follows the finger, and it moves less than the finger does (my inference from the patent and [6]).
5. Return motion uses a spring with no ringing unless the gesture had momentum. Check: record at 60 fps and count overshoots.
6. Make a running prototype first. Check: the first review of any new gesture is on a phone or the target display.
7. Test many numbers. Check: keep a record of at least three variants of friction, stretch and return time for each gesture.
8. Make a lock or confirm gesture a visible task with a path and a clear fail state. Check: lift early and the control returns home.
9. Use depth and material sparingly. Check: every shadow, gradient or gloss does a job (separation, state, grab handle).
10. A UI should never look frozen. Check: after any input there is some visible change within 100 ms (a general rule, not Ording's number).

## Tensions
- Rubber-band is a physical metaphor. Minimal or Swiss designers (Rams, Müller-Brockmann) would ask: is the metaphor needed? Ording's answer is that it is a status signal, not decoration [1].
- Aqua gloss versus later flat design. Ording built pleasure and material; Apple later called that too much realism (iOS 7) [see skeuomorphism-debate.md].
- Bounce versus tool-like calm. WWDC 2018 says bounce must be purposeful [6].
- On a small display used with gloves, edge effects at a small size may waste frames and attention. Test before copying.
- The patent is a legal text. It shows the shape of the idea, not the exact numbers that shipped.

## Go deeper
- Merchant, "The secret origin story of the iPhone" (The Verge, 2017): https://www.theverge.com/2017/6/13/15782200/one-device-secret-history-iphone-brian-merchant-book-excerpt . The best account of the scroll demo, with Ording's words.
- US patent 7,469,381 (rubber band): https://patents.google.com/patent/US7469381B2/en . The precise behaviour.
- US patent 7,657,849 (slide to unlock): https://patents.google.com/patent/US7657849B2/en .
- WWDC 2018, Designing Fluid Interfaces: https://developer.apple.com/videos/play/wwdc2018/803/ . The modern description of these ideas.
- Gizmodo, "Five things from The Secret History of the iPhone": https://gizmodo.com/five-things-you-might-not-know-from-the-secret-history-1796296877 . Photoshop and Director, Minority Report.

## Sources
1. https://www.theverge.com/2017/6/13/15782200/one-device-secret-history-iphone-brian-merchant-book-excerpt : Brian Merchant, excerpt of The One Device, with long quotes from Ording. Secondary, but quotes him. Read in full.
2. https://gizmodo.com/five-things-you-might-not-know-from-the-secret-history-1796296877 : a summary of Merchant's book with quotes from Ording and Chaudhri. Secondary. Read in full.
3. https://patents.google.com/patent/US7469381B2/en : US 7,469,381, "List scrolling and document translation, scaling, and rotation on a touch-screen display". Primary document (Ording as inventor). Read the summary and description sections.
4. https://patents.google.com/patent/US7657849B2/en : US 7,657,849, "Unlocking a device by performing gestures on an unlock image". Primary document. Read the summary and description sections.
5. https://en.wikipedia.org/wiki/Aqua_(user_interface) : Aqua, dates and the Jobs quote. Secondary.
6. https://developer.apple.com/videos/play/wwdc2018/803/ : Designing Fluid Interfaces. Primary (Apple). Read in full.
7. https://developer.apple.com/videos/play/wwdc2023/10158/ : Animate with springs. Primary (Apple). Read in full.
8. https://en.wikipedia.org/wiki/Apple_Inc._v._Samsung_Electronics_Co. : the 2012 verdict. Secondary.
9. https://developer.apple.com/videos/play/wwdc2025/219/ : Meet Liquid Glass. Primary (Apple). Read in full.
Claims marked "unverified" in the text come from general knowledge, not from a fetched page. I found no first-person Ording interview that I could read, so this file is thin on his own voice.
