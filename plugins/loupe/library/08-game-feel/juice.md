# Juice
What it is: The craft of adding feedback (shake, particles, sound, easing, freeze frames) so that actions feel strong and pleasant. Where: indie game design, mostly 2009 to now. Why it matters for screen UI: it is the toolbox for feedback on every tap, and it is also a warning about how much is too much.
Contents: History; What they believed; How they worked; What they refused; Decisions to study; Techniques and numbers; Rules for screen UI; Tensions; Go deeper; Sources.

## History
- The word "juice" comes from the talk "How to Prototype a Game in Under 7 Days", per Doucet. [2]
- Robin Hunicke spoke on "juicy feedback" at dConstruct 2009. She drew on Swink and on her MDA work. [1]
- Martin Jonasson and Petri Purho gave "Juice It or Lose It" at GDC Europe 2012. The session page says they add effects "live on stage". That they started from a plain block-breaker is unverified here. [7]
- Jan Willem Nijman (Vlambeer) gave "The Art of Screenshake" in 2013. Vlambeer was founded in 2010 by Nijman and Rami Ismail. It made Super Crate Box, Ridiculous Fishing, Luftrausers and Nuclear Throne. It closed in 2020. [6][8]
- I could not read the two talks. YouTube blocked the fetch. Talk details below come from the survey or are marked unverified.
- Adam Saltsman wrote "Tuning Canabalt" in 2010. It shows the number-tuning side of feel. [3]
- Doucet answered with "Oil it or Spoil it" (juice adds pleasure, oil removes pain). [2]
- Pichlmair and Johansen put these ideas into a survey of over 200 sources. [8]

## What they believed
- A game with feedback is a better game. Purho: juice makes a game better "100% of the time" (quoted by Doucet). [2]
- Juice is like bubble wrap: instant, tactile, and rewarding in itself. [1]
- The player must be receptive. Juice is not worth much if the player is stressed or not listening. [1]
- Juicy feedback "lets you love your player": it shows you listen. [1]
- Juice must be fresh. The same effect repeated loses force. [1]
- Juice should echo the core mechanic. Horror and story games need quiet juice. [4]
- Oil is different. Oil removes pain (extra clicks, unclear actions). Juice adds pleasure. Both matter. [2]
- Medium and high juice beat none and extreme in a controlled study. [8]
- Not every thing is a game, and not every thing needs juice. [1]

## How they worked
- Start with a bare game. Add one effect at a time, and watch the change. [7] (unverified detail beyond the GDC summary)
- Tune by number until it "feels right". Saltsman kept trying values. [3]
- Compare screenshake by type and tune the curve. [5]
- Use easing and the 12 principles of animation for UI motion. [4]
- Tune the numbers by feel. Saltsman says Canabalt was not built by a fixed formula (see [3]).

## What they refused
- Features that pile up without fit. Hunicke says avoid feature-driven design and clutter. [1]
- Effects that hide a weak mechanic. [1][8]
- Friction that is not worth its cost. Doucet's oil targets it. [2]
- Extreme effects. A too-strong effect is worse than a medium one. [8]

## Decisions to study
- **Canabalt.** 480x160 px view. Runner 24x24 sprite, hitbox 12x14. Top speed 800 px/s. An obstacle slows the runner 30%. Rest about every 10 s. [3]
- **Screenshake types.** Random xy, diminishing, directional, zoom, square wave, Perlin noise. Each says something different. [5]
- **Hit stop.** Freeze for a few frames on contact. It sells weight. [8]
- **Oil.** In Final Fantasy, buying 99 potions costs about 1.5 s each, so about 2.5 minutes. A fast multi-buy is oil. [2]
- **Mint.com.** Hunicke names it as a juicy web app. [1]
- **Moon robot emoticon.** A small, kind reaction to the user. [1]

## Techniques and numbers
- Canabalt: start speed 100 px/s, top 800. Steps: +50 up to 100, +30 up to 250, +20 up to 400, +10 up to 800. Building edges forgive 8 px. Specials every 3 to 8 buildings. 38 animation frames. Parallax factors 0.15/0.1 and 0.4/0.2. [3]
- Coyote time: Disc Room hitboxes turn on after up to 50 ms. [8]
- Jump buffering: Mario holds the press 1 to 2 frames. Braid holds it 0.23 s. [8]
- Screenshake: diminishing magnitude gives a strong start and a long tail that does not tire. Directional shake pushes toward or away from the hit. Horizontal-only reads as "no". A 3 px square wave is an option. Perlin noise gives organic bumps. A slow zoom-in feels oppressive. [5]
- Easing: ease-out for UI that appears. [4]
- Audio: bass and mids, compressed, loud enough to "pop". [4]
- Trails and smears slow the felt speed. Dust and sparkles mark landings. [4]
- Hit stop and freeze frames are listed as feedback tools in [8]. See Sakurai on hitstop (masahiro-sakurai.md).

## Rules for screen UI (Loupe's reading)
1. Give every tap a visible and audible answer. Check: tap each control with the sound on; each reacts within 100 ms.
2. Ease motion; never move at constant speed. Check: no linear tween in the animation code.
3. Make juice small and short at first; raise it until it helps, then stop. Check: show three levels to five users; most prefer the middle.
4. Remove pain before adding pleasure. Check: count taps and waits for the top task; cut any that is not needed before adding effects.
5. Let effect strength follow importance. Check: a delete or purchase has more feedback than a toggle.
6. Match effects to the product's mood. Check: a calm app has no shake and no confetti.
7. Vary and rest effects. Check: the same effect does not fire more than once per second.
8. Use diminishing curves for any shake or bounce. Check: the last 30% of the duration has under 10% of the amplitude.
9. Forgive hit areas by a few pixels or milliseconds. Check: a touch 8 px off a target still works.
10. Keep numbers in one file and tune them live. Check: one change of a value takes under a minute to see.
11. Respect the receptive state. Check: no effect plays while the user is in a task that needs focus, such as typing.
12. Provide a reduced-motion setting. Check: a switch turns off shake and large motion.

## Tensions
- Purho says juice is always good. Doucet, Hunicke and Kao say it can be wrong, too much, or empty. [1][2][8]
- Juice and calm design pull apart. Calm UI uses few, soft cues. Juice uses many, strong cues.
- Feel tuning is by taste, but reaction-time science sets limits (about 100 ms).
- Juice can drive engagement and also manipulation, as with slot machine feedback (see celia-hodent.md).

## Go deeper
- Hunicke, "Loving Your Player With Juicy Feedback" (dConstruct 2009). Why: the clearest case for juice as care. http://2009.dconstruct.org/podcast/juicyfeedback
- Doucet, "Oil it or Spoil it". Why: the counterpoint with exact examples. https://www.fortressofdoors.com/oil-it-or-spoil-it/
- Saltsman, "Tuning Canabalt". Why: real numbers. https://www.gamedeveloper.com/design/tuning-canabalt
- Pichlmair and Johansen survey. Why: a map of the whole field. https://arxiv.org/abs/2011.09201
- GDC Vault, "Juice It or Lose It" (2012). Why: the talk itself (session page read; the video may need a GDC Vault account). https://www.gdcvault.com/play/1016487/Juice-It-or-Lose
- Nijman, "The Art of Screenshake" (2013) on YouTube. Why: the live, step-by-step demo. I did not read it.

## Sources
1. Robin Hunicke, "Loving Your Player With Juicy Feedback", dConstruct 2009 transcript. http://2009.dconstruct.org/podcast/juicyfeedback (primary)
2. Lars Doucet, "Oil it or Spoil it!". https://www.fortressofdoors.com/oil-it-or-spoil-it/ (primary; quotes Purho)
3. Adam Saltsman, "Tuning Canabalt", Gamasutra, 29 Sep 2010. https://www.gamedeveloper.com/design/tuning-canabalt (primary)
4. Nathan Lovato, "Squeezing more juice out of your game design!", GameAnalytics on Gamasutra, 2015. https://www.gamedeveloper.com/design/squeezing-more-juice-out-of-your-game-design- (secondary)
5. "Analysis of Screenshake Types", Stuff Made By Dave. https://www.davetech.co.uk/gamedevscreenshake (secondary)
6. Wikipedia, "Vlambeer". https://en.wikipedia.org/wiki/Vlambeer (secondary)
7. GDC Vault, "Juice It or Lose It" session page (overview only). https://www.gdcvault.com/play/1016487/Juice-It-or-Lose (secondary)
8. Pichlmair and Johansen, "Designing Game Feel. A Survey". https://arxiv.org/html/2011.09201 (secondary, academic)
