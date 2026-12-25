Contents: What it is, History, What they believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.
# Skeuomorphism and the iOS 7 reversal
What it is: the argument over whether screen objects should copy real objects (leather, paper, wood, felt) or be plain and digital. In Apple's case it is tied to Scott Forstall (iOS head until 2012) and the iOS 7 redesign (2013) under Jony Ive and Craig Federighi. Why it matters for screen UI: the fight is about two separate things that people mix up. One is a cue that teaches use. The other is decoration. A good designer keeps the first and judges the second on its merit.

## History
- Aqua (Mac OS X, 2000) used glossy, lit, "lickable" buttons. Jobs said one wanted to lick them (quote as reported in secondary sources) [9]. Wikipedia names Forstall as a leading designer of Aqua [1].
- Scott Forstall: born 1969, Stanford degrees including human-computer interaction work (he took Terry Winograd's class, per the Computer History Museum), then NeXT and Apple. He led iOS from the first iPhone [2][3][10].
- iOS 1 to 6 used detailed textures in some apps: leather in Calendar, a wooden shelf in iBooks, green felt in Game Center, paper in Notes (these examples are general knowledge, unverified). Wikipedia says his skeuomorphic style was strongly advocated by Jobs and divided the design team (secondary) [1].
- 2011: Microsoft launched Metro, an "authentically digital" style with no fake materials [7].
- 29 October 2012: Apple said Forstall would leave in 2013. Ive would lead Human Interface across hardware and software. Federighi took iOS and OS X engineering. Eddy Cue took Siri and Maps [5]. Wikipedia ties the exit to the Maps failure (Forstall would not sign an apology) [1] (secondary).
- Ive, in an interview quoted on Wikipedia, declined to comment on the iOS interface: "I'm not really connected to that" [1]. Treat this as one report, not a full account.
- 10 June 2013: Apple showed iOS 7. Federighi called it the most significant iOS update since the original iPhone. Ive said true simplicity is "bringing order to complexity" [6].
- iOS 7 kept depth but changed its source. Apple names three themes: Deference, Clarity, Depth [8].
- Reaction: reviewers praised the new look, some disliked thin fonts and low contrast. Parallax motion caused motion sickness for some users, so Apple added Reduce Motion (secondary) [11].
- 2025: Liquid Glass brings back depth and material, but made of light, not leather [see liquid-glass.md].

## What they believed
Forstall side (as reported, not first-person):
- A familiar object makes a new device less scary. A real-looking notebook says "write here" with no learning (inference from [7]'s definition of the term).
- Detail and craft show care. Aqua and early iOS earned praise for finish [9].
Ive and iOS 7 side [6][8]:
- True simplicity is order, not absence of things.
- Content comes first. The UI defers to it (Deference).
- Clarity: text legible at every size, icons precise, adornments subtle.
- Depth: layers and motion tell you where you are.
- "Visual touches of physicality and realism are muted and refined, while realism in motion is enhanced" [8]. This line is the key. iOS 7 did not drop realism. It moved it from texture to motion.
Usability side (NN/g) [7]:
- Skeuomorphism is a feature that copies a real thing to teach its use. Realism is a texture for taste only. They are not the same.
- Flat design hides what can be tapped. The fix is a clear signifier [7].

## How they worked
- iOS 7 was a rebuild from the system level: a new type size system, a new colour system, new icons, new motion. Apple released it to developers first with a Transition Guide that sorts apps into standard, custom and hybrid [8].
- Apple used live blur and translucency for depth. The WWDC 2025 talk says Liquid Glass builds on Aqua and the iOS 7 real-time blur [13].
- The decision came with a leadership change: the same year the HI team moved under Ive, who led industrial design. The change was more organisational than visual at first [5].
- Outside makers fed the trend: Microsoft's Metro (2011) was called "authentically digital" [7]. (An earlier claim about Any.do rested on a source I could not re-check, so I cut it.)

## What they refused
- iOS 7 refused fake leather, felt and paper. It refused heavy shadows and gradients [8].
- It did not refuse physics. Springs, parallax and layers stayed and grew [8].
- Critics refused "flat for its own sake". NN/g said a lack of signifiers on clickable elements is a main flat-design problem [7].
- Forstall's side refused sterile software: the argument was that warmth sells [inference].

## Decisions to study
- The Notes pad, Calendar leather, Game Center felt (iOS 6, unverified examples): which made the task clearer, which only looked nice? Teaching test: delete the texture and see if the user still knows what to do.
- The iOS 7 switch from bordered buttons to text-only buttons. NN/g flat-design research names missing signifiers on clickable elements as the main flat-design problem [7]. (The NN/g iOS 7 appraisal page is gone, so I could not re-check the specific iOS 7 findings.)
- The home screen parallax and motion. They gave depth and nausea for some. Apple added a setting (Reduce Motion) [11].
- The Apple website turning flat from 2013 to 2015 (NN/g, secondary) [7].
- The 2026 talk "Principles of great design": metaphors should not be too literal or too abstract. The Trash can is the example [15]. This is the settled form of the argument.
- The 2017 talk "Essential Design Principles": changing a mental model of a long-used product is risky ("Morty faucet" story) [16].

## Techniques and numbers
- Three themes of iOS 7: Deference, Clarity, Depth [8].
- Three app types in the Transition Guide: standard, custom, hybrid [8].
- iOS 7 reach: Apple says 200 million devices had it within 5 days (Apple claim, via secondary) [11].
- Signifier rule from NN/g: if a person cannot tell what is tappable, add a cue (colour, border, shadow, underline, label) [7]. The time limit in my checks is my own.
- Keep tint colour consistent for the same action across the app (unverified: it came from a page I can no longer read).
- Offer a motion-reduction mode when you add parallax [11].
- Put realism in motion: inertia, spring, layer parallax [8].

## Rules for screen UI (Loupe's reading)
1. Separate signifier from decoration. Check: for each texture, write what it teaches. If nothing, cut it.
2. A flat control still needs a cue. Check: show the screen to five people and ask them to tap all buttons. They find all in under 5 seconds.
3. Move realism into motion, not into pixels. Check: the object responds like a physical thing (spring, weight), even if it looks plain.
4. Keep colour meaning stable. Check: one colour means one kind of action in the whole app.
5. Keep text strong. Check: thin weights pass contrast checks at the smallest size you ship.
6. Pick metaphors that are not too literal and not too abstract. Check: a user can say the metaphor in one phrase and no part of it traps them (a notebook with no page limit is not a notebook).
7. Do not change a mental model without a gain. Check: the new look removes a user error or a step. If it only changes taste, wait.
8. Give a way out for motion. Check: Reduce Motion removes parallax and big zoom.
9. Judge a look by the last screens in the flow, not the first. Check: test a full task with the flat style.
10. Expect the pendulum. Check: your system tokens (type, colour, radius) can swap style without rewriting every screen.

## Tensions
- Warmth versus calm: leather helped many people feel at ease; flat is clean but cold. Neither is right alone. Compare Kare (warm) with Rams (calm) [see susan-kare.md].
- Honest-to-the-screen versus familiar-from-life. Rams-style design says "honest". The NN/g definition says teaching with a metaphor is a feature [7].
- The reversal had a social side. The same press that praised iOS 6 craft praised iOS 7's restraint. The story that skeuomorphism "lost" is partly a story about Forstall's exit, not a test result [1] (inference).
- Apple later added back weight, outlines and contrast in later releases (general knowledge, unverified).
- Sources on Forstall and Ive are secondary and from the press. First-person accounts are few: Wikipedia says Forstall made no public appearances for years after he left, and the CHM conversation was in 2017 [1][10].

## Go deeper
- Apple iOS 7 Transition Guide: https://developer.apple.com/library/archive/documentation/UserExperience/Conceptual/TransitionGuide/ .
- NN/g, Flat Design: Origins, Problems, Flat 2.0: https://www.nngroup.com/articles/flat-design/ .
- (Removed: the NN/g iOS 7 appraisal link returns 404.)
- CHM, Forstall 2017 conversation: http://www.computerhistory.org/atchm/creating-magic-a-conversation-with-original-iphone-engineers-software-team-lead-scott-forstall/ .
- WWDC 2026, Principles of great design (metaphor guidance): https://developer.apple.com/videos/play/wwdc2026/250/ .

## Sources
1. https://en.wikipedia.org/wiki/Scott_Forstall : biography, leadership, quotes on Ive. Secondary. Read.
2. https://www.theverge.com/2017/6/13/15782200/one-device-secret-history-iphone-brian-merchant-book-excerpt : Forstall bio (born 1969, NeXT, rivalry with Fadell). Secondary. Read.
3. https://www.vice.com/en/article/what-is-the-iphone-its-creators-explain/ : context. Secondary. Read in part.
4. (Removed: no URL and not re-checkable. The Maps link rests on [1].)
5. https://www.apple.com/newsroom/2012/10/29Apple-Announces-Changes-to-Increase-Collaboration-Across-Hardware-Software-Services/ : Apple release. Primary. Read.
6. https://www.apple.com/newsroom/2013/06/10Apple-Unveils-iOS-7/ : Apple press release, iOS 7 (10 June 2013), quotes from Federighi and Ive. Primary. Read.
7. https://www.nngroup.com/articles/flat-design/ : definitions of skeuomorphism and realism, Metro, Apple site. Secondary (research firm). Read.
8. https://developer.apple.com/library/archive/documentation/UserExperience/Conceptual/TransitionGuide/ : Apple, iOS 7 Transition Guide: Deference, Clarity, Depth, muted realism, standard/custom/hybrid apps. Primary. Read.
9. https://en.wikipedia.org/wiki/Aqua_(user_interface) : Aqua, "lick" quote, reception. Secondary. Read.
10. http://www.computerhistory.org/atchm/creating-magic-a-conversation-with-original-iphone-engineers-software-team-lead-scott-forstall/ : Computer History Museum, Forstall conversation page (2017). Secondary. Read.
11. https://en.wikipedia.org/wiki/IOS_7 : reception, motion sickness, Reduce Motion, 200 million claim. Secondary. Read.
12. (Removed: https://www.nngroup.com/articles/ios7-experience/ returns 404. No claim now rests on it.)
13. https://developer.apple.com/videos/play/wwdc2025/219/ : Meet Liquid Glass. Primary. Read in full.
14. (Removed: no URL and not re-checkable. No claim now rests on it.)
15. https://developer.apple.com/videos/play/wwdc2026/250/ : Principles of great design. Primary. Read in full.
16. https://developer.apple.com/videos/play/wwdc2017/802/ : Essential Design Principles. Primary. Read in full.
Also read: Wikipedia, Skeuomorph (definition only), Verge iOS 7 announcement piece. Claims marked "unverified" or "inference" come from general knowledge or my own reasoning.
