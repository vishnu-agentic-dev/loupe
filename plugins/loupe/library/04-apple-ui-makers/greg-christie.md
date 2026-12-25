Contents: Who, Life and influences, What they believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.
# Greg Christie
Who: head of Apple's Human Interface group during the first iPhone, and a named inventor of slide to unlock. Where: Apple, Cupertino, 1990s to the early 2010s (exit date unverified). Why he matters for screen UI: he led the team that turned scattered touch demos into one story of a phone, and he shows how a design leader protects a small team under hard deadlines.

## Life and influences
- He joined Apple in the 1990s, when the company was in decline, to work on the Newton, then a leading mobile device [1].
- He believed for about a decade that mobile, internet and phone would meet. He says he "proposed it a dozen times", including a Newton phone [1].
- By 2004 he led the Human Interface (HI) group, which Merchant calls his "knobs-and-dials crew" [1]. In his words, "Apple is best when it's fixing the things that people hate" [1].
- Late 2004: Scott Forstall walked into his office and said Jobs wanted a phone. Christie had waited about ten years for that news [1].
- His team on the iPhone: Bas Ording, Imran Chaudhri, Stephen Lemay, Marcel van Os, Freddy Anzures and project manager Patrick Coffman [1].
- Slide to unlock: he is one of seven named inventors on the patent (priority 23 December 2005): Chaudhri, Ording, Anzures, van Os, Lemay, Forstall and Christie [3].
- October 2012: Apple announced that Jony Ive would lead Human Interface across the company, after Scott Forstall's exit [5]. Christie's own exit date is not in my sources (unverified).
- He sits between the Mac and Newton school of human interface (the Apple HIG, which Mike Stern says goes back to 1978 [6]) and the phone era (my framing).

## What they believed
- Apple is at its best when it fixes the things people hate (phones, music players, early computers) [1].
- A UI idea needs a story, not fragments. The early demos were, in Christie's word, "tapas": bits of Address Book and Safari with no narrative. Jobs grew frustrated with them and in January 2005 gave an ultimatum [1].
- Design in one place, with the whole team in one hallway, and let the work stay visible (the sliding whiteboards were never erased) [1].
- The software of the iPhone began as a design project, not an engineering one: "iPhone software started as a design project in my hallway with my team" [1].
- The iPhone is "the first, best example of a truly converged meta-media" [2].
- A device should be locked against pocket mistakes and unlocked with a simple, visible act [3].
- Work that matters is exhausting and also good: "brutal, grueling work", "but exhilarating at the same time" [1].

## How they worked
- He asked his team to sign up with him. He told them the phone was what he always wanted, that the team shared that wish, and that they had two weeks [1].
- Each designer took one fragment (an app) and perfected its feel. Then all fragments were tied into one click-through demo: home screen, incoming call, Address Book, Safari [1].
- The two-week crunch in February 2005 ended with a demo Jobs wanted to see twice [1].
- From February to May 2005 the team filled in "connecting paragraphs": calendar, email, media playback. Every step made the demo "more and more concrete and more real" [1].
- He hacked the newest iPod so the designers could try apps on a real device [1].
- He used a locked second-floor room above the old user-testing lab. It had no windows, a leaky bathroom and a poster of a chicken, and badge readers on the hallway doors after the demo [1].
- He put team members in hotel rooms so they would not drive home tired [1].
- The big demo went to the "Top 100" meeting of Apple's leaders [1].

## What they refused
- Fragments without a story [1].
- A phone that was only a bolt-on to the iPod. Jobs and the team chose a touch screen path [1].
- Slide to unlock refused accidental use: the patent says the lock state exists "to prevent unintentional or unauthorized use" [3].

## Decisions to study
- The February 2005 narrative demo. It gave Jobs one coherent picture. Teaches: show the whole path (home, call, contacts, web), not a feature [1].
- Slide to unlock. From the patent [3]:
  - In the locked state the device ignores most input.
  - A visual cue appears on events (an incoming call) or on a button press. It is a channel, like the groove of a slider switch, with arrows that can pulse.
  - You drag an unlock image along the channel and release at the end.
  - If you lift early, the image returns home and the try fails. The device sleeps again after a set time if you do nothing.
  - In some versions you need only drag along part of the channel, or you may start anywhere on the screen.
  - While you drag, other items fade in (for a call: accept and decline buttons appear with growing opacity), so you see progress. The buttons cannot be used until the unlock completes.
  - Sound or vibration can also mark progress and completion.
- Why this is good: one gesture serves as a lock, a "are you sure" step and a progress bar. Teaches: prevent accidents with a deliberate but easy act.
- Working with Forstall's software group: the HI team designed, engineers built, under Forstall [1] (details unverified beyond the excerpt).

## Techniques and numbers
- Two-week sprint, with a fragment per designer, then one end-to-end demo [1].
- Fade smoothly. The patent suggests a transition time above a threshold such as 0.2 s, 1 s or 2 s, tied to the gesture time [3].
- Link opacity to progress. Linear (10% done gives 10% opacity), ease-in (slow at first, steep later), ease-out (steep first), or a logarithmic scale. The final value may be reached early, for example at 90% [3].
- Define progress as distance left on the path [3].
- An unlock gesture may move you from one app to another, with one UI fading out and the other in [3].
- Add non-visual feedback for progress and completion: sound or vibration [3].
- Keep a physical lab: user-testing lab below the design room [1].
- The same design approach lives on: WWDC 2018 says gestures must give continuous feedback and be cancellable by moving the finger away [see wwdc-design-talks.md].

## Rules for screen UI (Loupe's reading)
1. Design the story first, then the screens. Check: write the path in five steps (open, see, choose, act, done). Every screen fits one step.
2. Show the whole flow in one running prototype early. Check: a person can click from start to the end goal.
3. Prevent accidents with a gesture that has a path. Check: pocket test, or a glove test in motion. No accidental unlock while moving.
4. Show progress while the gesture runs. Check: at 50% of the drag, something is about half visible.
5. Let a failed attempt fall back with motion. Check: release halfway and see the control return, with no error text.
6. Make a cue that teaches the gesture (channel, arrow, pulse). Check: a new user succeeds on the first try with no words.
7. Put the thing you need next behind the gesture. Check: in a call, the accept and decline buttons fade in during the unlock.
8. Keep the team small and the room open. Check: the current best work is on a wall, not in a file.
9. Run on the real device from week one. Check: no review is on a mock-up only.
10. Decide who says "no" before the deadline. Check: the final cut list has an owner.

## Tensions
- Slide to unlock needs a finger moving over a distance. On a vehicle-mounted display used with gloves, that may fail. A press-and-hold with a ring that fills (progress, not distance) keeps the same ideas [inference].
- Slide to unlock is dated (Apple replaced it with Face ID and swipe up; general knowledge, unverified here), so the specific gesture is not a model, but the principles are.
- Prior art. Other makers had swipe-style unlocks before 2005. I did not verify this (Neonode 2002 and a 1992 CHI paper on touchscreen toggles are the usual cases; unverified). Do not rely on the novelty claim.
- A strong hallway culture is also a closed one (lockdown, badge readers). That fit Apple in 2005; most teams need more outside testing [1].
- The HI group's authority ended in 2012 when Ive took over HI [5]. Some of what the group stood for (realism in iOS 6) was reversed [see skeuomorphism-debate.md].
- Christie's own voice is only in short quotes in two news pieces. Treat his "principles" here as read from his work, not from a manifesto.

## Go deeper
- The Verge excerpt of Merchant's book, which has most of what is public about him: https://www.theverge.com/2017/6/13/15782200/one-device-secret-history-iphone-brian-merchant-book-excerpt .
- The slide-to-unlock patent: https://patents.google.com/patent/US7657849B2/en . The best read of what the team thought they were designing.
- Merchant, "What is the iPhone?": https://www.vice.com/en/article/what-is-the-iphone-its-creators-explain/ . Christie's one-line answer.
- Computer History Museum on Forstall and the iPhone software team (2017): http://www.computerhistory.org/atchm/creating-magic-a-conversation-with-original-iphone-engineers-software-team-lead-scott-forstall/ .
- Not found: a long first-person Christie talk. The Apple v. Samsung trial record (2012) and a 2022 Fast Company article on Apple's design team may cover him; I could not read them.

## Sources
1. https://www.theverge.com/2017/6/13/15782200/one-device-secret-history-iphone-brian-merchant-book-excerpt : excerpt of The One Device, many quotes from Christie. Secondary, quotes him. Read in full.
2. https://www.vice.com/en/article/what-is-the-iphone-its-creators-explain/ : Christie's one-line answer. Secondary, quotes him. Read the Christie and Chaudhri lines.
3. https://patents.google.com/patent/US7657849B2/en : US 7,657,849, slide to unlock; inventor list and filing date. Primary document. Read the summary, description and figures text.
4. https://en.wikipedia.org/wiki/Scott_Forstall : context on the 2012 reorganisation. Secondary.
5. https://www.apple.com/newsroom/2012/10/29Apple-Announces-Changes-to-Increase-Collaboration-Across-Hardware-Software-Services/ : Apple press release, 29 October 2012. Primary. Read in full.
6. https://developer.apple.com/videos/play/wwdc2017/802/ : Essential Design Principles (the HIG since 1978). Primary (Apple). Read in full.
Claims marked "unverified" or "inference" come from general knowledge or my own reasoning, not from a fetched page. Coverage of this subject is thin.
