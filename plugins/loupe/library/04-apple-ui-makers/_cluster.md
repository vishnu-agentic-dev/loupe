# The people behind Apple's interfaces

Covers:
- `wwdc-design-talks.md`: strong. Twelve WWDC sessions read from official transcripts (2017, 2018, 2023, 2025, 2026). Two older talks (2014, 2016) only half read.
- `liquid-glass.md`: strong on Apple's own rules (three WWDC25 talks), medium on the debate (NN/g, Wired, The Verge and MacRumors pages were read and are listed with URLs). The 2026 revamp is known only from Wikipedia and one 9to5Mac article.
- `skeuomorphism-debate.md`: medium. Apple's iOS 7 guide, Apple's iOS 7 release, NN/g flat-design research and Wikipedia are checked. The NN/g iOS 7 appraisal link is dead and was removed. First-person Forstall and Ive statements are few.
- `susan-kare.md`: medium. Folklore.org stories and museum pages are primary. Priceonomics and Cooper Hewitt were read only as summaries.
- `imran-chaudhri.md`: medium. Input interview, the patent and press reviews. The TED 2023 page text could not be read, so claims that rest only on it are marked unverified. The Humane story is mostly press reports.
- `bas-ording.md`: thin on his own voice. No first-person interview found. Built from a book excerpt, two patents and Apple talks.
- `greg-christie.md`: thin. Mostly one book excerpt and the slide-to-unlock patent. No first-person talk found.

## Ideas the field shares
1. Feel is a design object. Design the response of the screen to a finger, not only the picture (Chan and the WWDC 2018 team; Ording's rubber band).
2. The screen answers at once and keeps tracking the finger. Response, one-to-one tracking and redirection (WWDC 2018 fluid interfaces).
3. Motion carries physics. Momentum, springs, damping and a soft stop at the edge say "this is a real thing" (Ording, patent 7,469,381; WWDC 2023 springs).
4. Make state visible. A gesture shows progress and a way back (Christie, Chaudhri and the unlock patent; "where am I" in WWDC 2017).
5. Constraints are craft. A 32 x 32 grid, two weeks to a demo, one hallway (Kare, Christie).
6. Prototype before slides. Show a path that runs on a device (Christie's demo, WWDC 2014 and 2016 prototyping talks, Ording's demos).
7. Use metaphor with care. Cues that teach are good. Texture for its own sake is risky (Forstall and iOS 7; NN/g; WWDC 2026).
8. Warmth is part of function. Kare's Happy Mac shows that people need to feel at ease. Chaudhri's test with a child is unverified.
9. Simple is not minimal. Apple's 2026 principles and Ive's "order from complexity" agree.
10. Tell a story across screens. A UI is a path, not a set of fragments (Christie; the early demos were "tapas", in Christie's word).
11. A material needs rules. Glass only on the navigation layer, no glass on glass, tint only the main action (WWDC 2025).
12. Accessibility is built in from the first day. Reduce Motion, Reduce Transparency and Increase Contrast shipped with the new designs (WWDC 2025; iOS 7).

## Main disagreements
- Icon only or icon with label. Kare's icons carry meaning in a few pixels. Apple's Liquid Glass guidance asks for a text label when a symbol is ambiguous. NN/g agrees with labels.
- Physical metaphor, flat, or glass. Forstall's iOS 6 used textures. iOS 7 went flat and put realism in motion. Liquid Glass brings material back. Each says "content first" and each fails in a different way.
- Delight or restraint. Springs and bounce delight, but Apple says bounce above about 0.4 may feel too exaggerated. Rams-style calm says do less. Apple's answer: use bounce only when the gesture has momentum.
- Screen or no screen. Humane's AI Pin removed the screen. The reviews show that people then lost feedback. Apple's talks stress feedback before, during and after touch.
- Familiar or new. Apple's 2017 talk warns about changing the mental model of a long-used product. Liquid Glass and iOS 7 changed much at once and users complained.
- Taste or setting. The glass debate ended in a user slider (clear to tinted). That says some taste choices should be left to the user.
- Who owns design. Christie's group had broad authority in 2005. Forstall's exit moved it to Ive. The same pattern (a design owner changes, a look changes) appears again with Dye's exit in 2025.

## The 10 strongest rules for screen UI
1. Respond at once and track the finger. Check: no touch is ignored for a moment, and the thing under the finger moves with it.
2. Let people change their mind mid-gesture. Check: you can reverse a gesture without lifting the finger (redirection).
3. Show progress while a gesture runs and a way back if it fails. Check: at half a drag, half of the result is visible. Release early and it returns.
4. Use a spring with a purpose. Check: bounce is 0 for plain moves, small for lively ones, and never above 0.4. Spring duration is tuned by feel.
5. Keep content first. Glass, colour and tint go to the navigation layer and the main action only. Check: remove all chrome and the content still works.
6. Cues must teach. Check: five people tap every control without help. If not, add a cue or a label.
7. Test the worst background and the weakest user. Check: contrast with Reduce Transparency on, in sunlight, with large type.
8. Design the story, then the screens. Check: the five-step path (open, see, choose, act, done) is one clean run on a real device.
9. Use a grid or a system for small things. Check: icons share one grid, one stroke weight and one corner rule (Kare's grid; concentric corners in glass).
10. Do not change known places without cause. Check: back, search and tabs stay where they were, or you can say what the change fixes.

## Techniques and numbers worth adopting
- Hysteresis threshold of 10 pt before a touch becomes a pan (WWDC 2018).
- Momentum projection: decide where a flick will end and then choose the target (WWDC 2018).
- Rubber banding: the area beyond the edge appears while the finger drags, then the document moves back with damped motion. The patent says the friction term is adjustable and gives no numbers (patent 7,469,381).
- Spring model by duration and bounce. Bounce 0 default, about 0.15 brisk, about 0.3 noticeable, above 0.4 too much. Stiffness = (2 pi / duration)^2 (WWDC 2023).
- Concentric radius = parent radius minus padding. Capsule radius = height / 2 (WWDC 2025).
- Unlock fade timing choices of 0.2, 1 and 2 s, and opacity linked to drag progress (patent 7,657,849).
- 32 x 32 pixel icon grid, black and white, drawn pixel by pixel (Kare, folklore.org).
- Regular glass for legibility, Clear only over bold, bright media (WWDC 2025).
- Scroll edge effect: one per view. Soft or hard (WWDC 2025).
- Wayfinding questions: where am I, what can I do, where can I go (WWDC 2017 and 2018).
- Two-week sprint with a full click-through demo (Christie, 2005).

## What is new compared with the canon
- The canon (Rams, Norman, Tognazzini, Apple HIG) gives principles. This field gives numbers: thresholds, spring values, radii, fade times.
- Feel as a design object, with physics, is almost absent from the canon. Raskin and Victor point at it. Chan and Ording make it exact.
- Kare adds a method for small images: a grid, a test of the symbol against its meaning, and a sense of humour.
- The Humane AI Pin gives a recent failure case for the "no screen" idea. Use it as a warning, not as a rule.
- The glass debate adds a test of a "material" layer. The canon has little about legibility on a moving, translucent background.
- This field disagrees with strict Rams-style restraint on bounce and glass. It also sets the old "visibility of system status" rule (Nielsen) against the new taste for hidden, calm controls.

## Best sources to go deeper
- WWDC 2018, Designing Fluid Interfaces: https://developer.apple.com/videos/play/wwdc2018/803/ .
- WWDC 2023, Animate with springs: https://developer.apple.com/videos/play/wwdc2023/10158/ .
- WWDC 2025, Meet Liquid Glass: https://developer.apple.com/videos/play/wwdc2025/219/ .
- WWDC 2026, Principles of great design: https://developer.apple.com/videos/play/wwdc2026/250/ .
- Folklore.org, Susan Kare stories: https://www.folklore.org/Steve,_Icon.html .
- Patents US 7,469,381 (rubber band) and US 7,657,849 (slide to unlock) on Google Patents.
- Verge excerpt of The One Device: https://www.theverge.com/2017/6/13/15782200/one-device-secret-history-iphone-brian-merchant-book-excerpt .
- NN/g, Flat Design and Liquid Glass reviews: https://www.nngroup.com/articles/flat-design/ and https://www.nngroup.com/articles/liquid-glass/ .
- TED 2023, Imran Chaudhri, "The disappearing computer": watch the talk on ted.com (the transcript page does not load without a browser).
