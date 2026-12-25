# Interaction, motion and feel

Contents: About this file, 1 Principles, 2 Patterns, 3 Numbers, 4 Lenses, 5 Tensions, 6 Gaps, 7 Worked example: a round navigation display on a motorcycle.

## About this file

Fields: 04 Apple UI makers, 05 platform languages, 07 motion, 08 game feel, 15 mobile and touch, 22 sound, haptics and voice, 26 spatial and automotive. A source like `04/wwdc-design-talks` means `library/04-apple-ui-makers/wwdc-design-talks.md`. This file adds what the canon (loupe:review) and loupe:principles do not already say. The canon already has: respond at once (0.1 s, 1 s, 10 s), visible state, undo before warning, never one channel, familiar patterns, 44 pt targets, and the base motion table (120, 150, 200, 300 ms). It is not repeated here.

Sureness marks in section 3: **Sure** (official guide or a primary source that was read), **Likely** (one study, a practitioner's advice, or a source read in part), **Unverified** (the subject file marks it so), **Derived** (a calculation or inference by the researcher, not from a source).

## 1. Principles

1. **Feel is a design object, and it has numbers.** Feel is input, response, context, polish and rules, shaped over milliseconds (`08/steve-swink`, `08/juice`, `04/wwdc-design-talks`). On a screen: every interactive element gets a feel spec (response, tracking, settle, feedback) next to its visual spec, and the numbers live in one tokens file.
2. **Behaviour, not animation.** Motion is a function of the hand, not a clip that plays. Respond, track one to one, allow redirection, hand off momentum (`04/wwdc-design-talks`, `04/bas-ording`, `15/brichter-matas`, `07/transitional-interfaces`). On a screen: during a drag the touch point stays on the same spot of the content, and a change of direction before lift is followed.
3. **Position and velocity stay continuous.** An interruption starts from where the thing is and how fast it moves. This is why springs beat timed curves for anything a hand can touch (`07/spring-animation`, `04/wwdc-design-talks`). On a screen: tap a toggle five times fast or fling a card. Nothing snaps, restarts or stops dead.
4. **Motion is a map.** Where a thing comes from and where it goes tells the user the shape of the space (`07/transitional-interfaces` D'Silva, `07/material-motion`, `07/ux-in-motion`, `07/disney-twelve-principles`). On a screen: a sheet grows from its control, a detail opens out of its row, back reverses forward, and paths do not cross.
5. **Time has a scale, like type.** Duration grows with distance and area, falls on smaller screens, and falls with frequency of use (`07/material-motion`, `05/ibm-carbon`, `05/metro-fluent`, `07/val-head-rachel-nabors`). On a screen: one duration list; a full-screen change is about three times a switch; a watch or small round display runs about 30% shorter than a phone.
6. **Two registers: productive and expressive. Ration the second.** (`05/ibm-carbon`, `05/material-design` M3 Expressive, `07/val-head-rachel-nabors` "key moments"). On a screen: all routine motion uses the productive set; at most one expressive motion per screen, on the peak or end of the main path.
7. **Feedback strength follows consequence, and falls with frequency, in every channel.** (`08/juice`, `08/masahiro-sakurai` hitstop, `22/haptics` Android rule, `22/ui-sound-design` Material priorities). The canon says this for motion only. On a screen: a scroll tick is fainter than a toggle, a toggle is fainter than a submit, a delete or payment gets the most, and each has a cap.
8. **Oil before juice.** Remove pain (extra taps, waits, unclear states) before you add pleasure (`08/juice` Doucet, `08/celia-hodent`). Kao's study found medium juice beats none and extreme. On a screen: count taps and waits on the top task and cut them before any effect work.
9. **One cause, one cue, all channels on the same frame.** Causality and harmony (`22/haptics`, `22/ui-sound-design`, `04/wwdc-design-talks`). On a screen: a cue table lists each sound, haptic and motion with its one trigger and meaning; sound, haptic and the visual snap land together.
10. **A cue that must be taught has failed.** Do not teach earcons, voice commands or gestures up front. Teach with the object itself, and offer help late (`22/ui-sound-design`, `22/voice-ui` Giangola, `08/shigeru-miyamoto`, `15/gesture-design`). On a screen: no onboarding step explains a sound or a gesture; help appears after repeated failure.
11. **A gesture is a shortcut over a visible base.** (`15/gesture-design`, `15/josh-clark`, `15/steven-hoober`, W3C 2.5.1 and 2.5.7). On a screen: switch gestures off and every task still finishes with single taps. Never start a custom swipe at the system edge.
12. **The body is part of the interface. Measure in millimetres, zones and degrees.** (`15/steven-hoober`, `15/josh-clark`, `26/automotive-hmi`, `26/visionos-spatial`, `26/xr-design`). On a screen: targets by zone (centre smaller, corners larger), size for glance screens as visual angle, then converted at the real distance.
13. **Forgive in space and in time.** Hit areas larger than the picture, a movement threshold before a pan, coyote time and input buffering (`08/juice`, `04/wwdc-design-talks`, `15/steven-hoober` R95). On a screen: a touch a few pixels off still works; a tap that lands just after a state change still counts.
14. **Linear media are paid in seconds.** Speech and sound cannot be skimmed, so brevity beats completeness (`22/voice-ui`, `22/speech-input`, `22/ui-sound-design`). On a screen: a spoken reply is one or two breaths with one question; the rest goes to the screen.
15. **Attention is the budget. Design for the glance and for being ignored.** (`22/brian-eno` two levels of attention, `26/automotive-hmi`, `26/round-and-small-displays`, `26/motorcycle-displays`). On a screen: one glance gives the key fact, and not looking costs nothing. Ambient motion that carries no data is removed.
16. **The frame stays still while the content changes.** (`26/round-and-small-displays` Always On, `07/material-motion` reserve space, `26/turn-by-turn-navigation`). On a screen: dim, error, rerouting and loading change words and values, never positions. Late content has reserved space.
17. **A material needs written limits.** Paper never bends; glass only on the navigation layer, never glass on glass (`05/material-design`, `04/liquid-glass`, `04/skeuomorphism-debate`). On a screen: state the depth or material rule in one sentence and list where it may not go.
18. **Tune in the real build, on the real device, in the real place.** A render, a simulator or a mouse lies about feel (`08/juice` Saltsman, `04/bas-ording`, `22/haptics`, `15/luke-wroblewski`, `22/brian-eno` half-speed test). On a screen: a value change shows in under a minute; feel is signed off on hardware by a person who did not build it.

## 2. Patterns

**Fluid press.** When: every button and row on touch. How: highlight on touch down, commit on touch up, drag off to cancel, drag back to re-arm; hit area larger than the picture. Avoid single plus double tap on one target (it delays the single tap by about 0.5 s). Source: `04/wwdc-design-talks`.

**Pan threshold.** When: a view that can be tapped and dragged. How: a touch becomes a pan only after about 10 pt of travel. Detect a catch of a moving view by an acceleration spike, not by a "wait until slow" timer. Source: `04/wwdc-design-talks`.

**Momentum projection.** When: a flick ends on one of several targets (pages, corners, a dismissed sheet). How: project the end point from release velocity and the deceleration rate, then pick the target nearest the projected point, not the lift point. Usual form: position + velocity x rate / (1 - rate), rate 0.998 (unverified). Source: `04/wwdc-design-talks`, `07/spring-animation`.

**Interruptible spring.** When: anything a hand moves or can interrupt. How: spring by duration and bounce; start from the current position and the release velocity. Bounce 0 by default; about 0.15 only after a gesture with momentum; never above 0.4. Opacity and colour never overshoot. Web: generate `linear()` with 25 to 75 points, keep springs as CSS variables, Bezier fallback in `@supports`, reduced-motion guard. Source: `07/spring-animation`, `07/material-motion`, `07/transitional-interfaces`.

**Progress-linked gesture.** When: a commit by drag (slide to confirm, pull to refresh, swipe to dismiss). How: four states (idle, pulling, armed, committing), each with a visual cue; the result shows in proportion to progress (at half the drag, half the effect); release is the trigger; an early release springs back. Add a tick or sound at the armed point. Source: `04/greg-christie` (patent 7,657,849), `15/brichter-matas`.

**Soft edge.** When: a native scroll view or a draggable sheet reaches its limit. How: content keeps tracking the finger with growing resistance, then returns with a damped spring. Use one friction for all lists. On the web, use the platform scroll and do not fake it. Source: `04/bas-ording`, `04/wwdc-design-talks`.

**Transition by relationship.** When: any navigation. How: parent to child grows (container transform); sibling steps slide on a shared axis; unrelated places fade through. Keep one focal element; name it. Stagger list items 20 ms or less, in reading order. Source: `07/material-motion`.

**Start at the cause, reserve the space.** When: popovers, menus, sheets, async content. How: the first frame overlaps the control that opened it; late content has a placeholder of its final size, so nothing moves after the transition ends. Source: `07/material-motion`.

**Productive and expressive token sets.** When: setting up motion tokens. How: two sets of curves with the same duration list; expressive only for the one rationed moment. Carbon durations 70, 110, 150, 240, 400 ms. Source: `05/ibm-carbon`, `05/material-design`.

**Small screen time scale.** When: watch, small round display, car cluster. How: phone durations minus about 30%; tablet plus about 30%. Source: `05/material-design`, `07/material-motion`.

**Reduced-motion swap.** When: always. How: travel becomes a fade; keep opacity, colour and small scale; remove zoom, spin, parallax and loops; a shake becomes words. Triggers to avoid even without the setting: moves over about a third of the screen, motion against the scroll direction, oscillation near 0.2 Hz. Source: `07/val-head-rachel-nabors`, `26/visionos-spatial`.

**Feedback ladder.** When: any product with sound or haptics. How: rank each event and give it a level in every channel.

| Event | Visual | Haptic | Sound |
|---|---|---|---|
| Very frequent (scroll, typing, list ticks) | state only | none or the faintest tick | none |
| Toggle, select | state change | light, sharp transient | none, or a soft click |
| Commit (send, save, arm) | state plus confirm | one firm transient | optional, short |
| Major or destructive (pay, delete, finish) | clear confirm | strongest, still under 100 ms | yes, rising or falling motif |

Source: `22/haptics`, `22/ui-sound-design`, `08/juice`.

**Audio-haptic pair.** When: a moment that has both. How: sharp transient with a sharp-attack sound; continuous ramped haptic with a smooth sound. Start and end waveforms at zero amplitude. Leave 50 ms or more between primitives. Four fast taps feel like three. Source: `22/haptics`.

**Sound motif set.** When: a product uses UI sounds. How: rising for open, start, positive; falling for close, end; repeating for waiting. Rank sounds 1 (brand) to 5 (secondary UX); peers share a timbre family. Keep all UX sounds in a narrow loudness range; urgency comes from rhythm and brightness, not volume. Vary a frequent sound slightly in pitch and level. Silent mode plays only user-started audio. Source: `22/ui-sound-design`.

**Diminishing shake.** When: a wrong code or a failed sign-in, in a product that allows it. How: horizontal only (it reads as "no"), strong start, long weak tail: the last 30% of the time holds under 10% of the amplitude. Always with words; words only under reduced motion. Source: `08/juice`.

**Teach after the slow path.** When: a gesture shortcut exists. How: after the user takes the visible path three or more times, show a short text with an animation; fade the hint as they learn. Never at first launch. Source: `15/josh-clark`, `15/gesture-design`.

**Help after repeated failure.** When: a step can block a person. How: offer a way past it after repeated failures (Super Guide: after 8 lost turns), not up front. Source: `08/shigeru-miyamoto`.

**Live mic and volatile text.** When: dictation or voice input. How: a level meter moves within 100 ms of speech; rough text shows in a lighter weight and settles without a layout jump; tap a word to get alternates; do not end on the first pause (about 1 s); never auto-send; hold-to-talk and tap-to-toggle on one control; show raw text beside any AI clean-up. Source: `22/speech-input`.

**Confirm by risk, reprompt in steps.** When: voice or agent actions. How: confirm low-risk actions inside the reply; for delete, pay and send, show the exact content and need a clear yes. On a miss: reprompt 1 short, reprompt 2 with an example, then hand off or end. Source: `22/voice-ui`.

**Dimmed, not gone.** When: always-on, idle or locked states. How: controls become unavailable in place; the layout does not move; updates are rare and small. Source: `26/round-and-small-displays`.

**Three-stage prompt.** When: turn-by-turn guidance. How: far prompt, main prompt, final cue, fired by time ahead with distance floor and ceiling, on two channels (screen plus tone or vibration). Advance the step only after the point is passed. Source: `26/turn-by-turn-navigation`, `26/motorcycle-displays`.

## 3. Numbers

| Value | Source | Sure |
|---|---|---|
| Pan threshold about 10 pt | 04/wwdc-design-talks | Sure |
| Single plus double tap delays the single tap by about 0.5 s | 04/wwdc-design-talks | Sure |
| First visible response in the next frame or two (16 to 33 ms at 60 fps) | 04/wwdc-design-talks | Sure |
| Sound, haptic and frame within one frame (about 16 ms) | 22/haptics | Derived |
| iOS target 44 pt (about 7 mm); Android 48 dp (about 9 mm) with 8 dp gaps | 15/josh-clark, 05/material-design | Sure |
| Windows target about 7.5 mm (40 px at 135 ppi); 9 mm target, 7 mm minimum, 2 mm spacing | 05/metro-fluent, 15 cluster | Sure |
| WCAG 2.5.8: 24 x 24 CSS px or equal spacing | 15/gesture-design | Sure |
| Touch accuracy 7 mm at centre, 12 mm at corners; rows 9 to 10 mm; add 20% | 15/steven-hoober | Likely |
| Far-corner accuracy over 30 mm with a bag in one hand | 15/steven-hoober | Likely |
| Grip 49% one hand, 36% cradle, 15% two hands; 75% of touches by one thumb; right 67%, left 33% | 15/steven-hoober (2013, n = 1,333) | Likely |
| Effortless thumb area about one third of a phone screen | 15/josh-clark | Likely |
| Visible icon 50% to 100% of its target | 15/luke-wroblewski | Likely |
| Teach a gesture after 3 or more slow-path uses | 15/josh-clark | Likely |
| Forgiveness: 8 px at edges (Canabalt), coyote time up to 50 ms, input buffer 1 to 2 frames (Mario) to 0.23 s (Braid) | 08/juice | Likely |
| Long press 500 ms (Wear OS) | 26/round-and-small-displays | Sure |
| visionOS target 60 pt, 16 pt margin, 4 pt hover gap; car touch 76 dp with 23 dp gaps | 26/visionos-spatial, 26/automotive-hmi | Sure |
| Carbon durations 70, 110, 150, 240, 400 ms | 05/ibm-carbon | Sure |
| Material 1: enter 225, exit 195, full screen 375, small 150 to 200 ms; over 400 ms feels slow; tablet +30%, watch -30% | 05/material-design | Sure |
| M3 duration tokens 50, 100, 150, 200, 250 ... 600, up to 1000 ms | 07/material-motion | Sure |
| Windows 83, 167, 250, 333 ms; Atlassian 50 to 150 interactions, 150 to 400 transitions | 05/metro-fluent, 05 cluster | Sure |
| Micro-interactions at most 300 to 400 ms | 07/ux-in-motion | Likely |
| Eye movement 70 to 700 ms; 200 to 300 ms working range; experience in about 400 ms chunks | 07/val-head-rachel-nabors | Likely |
| Hover: enter 125 ms, exit up to 450 ms | 07/transitional-interfaces (Comeau) | Likely |
| List stagger 20 ms or less per item | 07/material-motion | Sure |
| Scale in from 90%, not 0; a modal from 50% down feels calmer than from off screen | 07/transitional-interfaces, 07/val-head-rachel-nabors | Likely |
| Smear or blur when a thing moves more than half its size per frame | 07/disney-twelve-principles (Chang and Ungar) | Sure |
| Linear timing only for repeating indicators | 04/wwdc-design-talks | Sure |
| Curves M1: standard (0.4, 0, 0.2, 1), decelerate (0, 0, 0.2, 1), accelerate (0.4, 0, 1, 1) | 05/material-design | Sure |
| Curves M3: standard (0.2, 0, 0, 1), emphasized decelerate (0.05, 0.7, 0.1, 1), emphasized accelerate (0.3, 0, 0.8, 0.15) | 07/material-motion | Sure |
| Carbon productive (0.2, 0, 0.38, 0.9), entrance (0, 0, 0.38, 0.9), exit (0.2, 0, 1, 0.9); expressive (0.4, 0.14, 0.3, 1) | 05/ibm-carbon | Sure |
| Windows entrance (0, 0, 0, 1), point to point (0.55, 0.55, 0, 1) | 05/metro-fluent | Sure |
| Apple spring: bounce 0 default, about 0.15 brisk, 0.3 clear, above 0.4 too much; duration about 0.5 s | 07/spring-animation | Sure |
| Stiffness = (2 pi / duration)^2, critical damping 4 pi / duration (mass 1) | 07/spring-animation | Sure; bounce form Derived |
| Damping 80% after a momentum gesture (Apple 2018) | 07/spring-animation | Sure |
| M3 springs: damping 0.9 with stiffness 1400, 700, 300; effects damping 1 with 3800, 1600, 800 | 07/spring-animation | Sure |
| Android stiffness 10000, 1500, 200, 50; damping ratio 0.2, 0.5, 0.75, 1 | 07/spring-animation | Sure |
| Motion (library) default bounce 0.25, duration 800 ms: override it | 07/spring-animation | Sure |
| Scroll deceleration rate 0.998 for projection | 07/spring-animation | Unverified |
| `linear()` springs need 25 to 75 points; three springs cost about 1.3 kB gzipped | 07/transitional-interfaces | Likely |
| Android key click 10 to 20 ms, actuator rings 20 to 50 ms more; gaps of 50 ms or more | 22/haptics | Sure |
| Four fast taps feel like three | 22/haptics | Sure |
| Haptic at most about 100 ms; fewer than 5 patterns per app; ends within 50 ms on the weakest device | 22/haptics | Derived |
| Apple Watch: nine haptic patterns, no overlap | 26 cluster | Sure |
| Earcons 125 Hz to 5 kHz; 2 to 3 octaves apart if register is the only cue; notes 0.125 s or longer | 22/ui-sound-design | Likely |
| Earcon gap 0.1 s; 10 to 20 dB above threshold; recognition 49.1% to 86.6% | 22/ui-sound-design | Unverified |
| UX sounds within about 10 dB; vary frequent sounds within about a semitone | 22/ui-sound-design | Derived |
| Brand sound 4 s or less, from 10 or more candidates (Eno: 84 for one; Windows 95 brief 3.25 s) | 22/brian-eno | Likely |
| Turn gap about 200 ms, within about 250 ms across 10 languages | 22/voice-ui (Stivers 2009) | Sure |
| Spoken reply one or two breaths (about 6 s), at most three options | 22/voice-ui | Likely |
| Speech 153 against 52 wpm (2.9x); corrected errors 5.3% against 11.2%; user delay 31.5% of time, recognition 22.6%; about 10 practice phrases | 22/speech-input (Ruan, one lab study) | Sure |
| Mic meter within 100 ms; first text under 1 s; fix one word under 3 s; do not stop on a 1 s pause | 22/speech-input | Derived |
| Single glance 2 s or less, total 12 s or less, occlusion window 1.5 s; 24 people, 21 must pass; 15% or fewer glances over 2 s | 26/automotive-hmi (NHTSA) | Sure |
| Kujala test: pass at 68% green or more and 6% red or less | 26/motorcycle-displays | Sure |
| Rider: mean glance 1.0 s or less, 85th percentile 1.3 s or less | 26/motorcycle-displays | Derived |
| In-car response under 0.25 s; "working" sign if over 2 s | 26/automotive-hmi | Sure |
| Text 0.27 deg minimum, 0.40 deg best; symbols 0.69 deg minimum, 1.43 deg best | 26/automotive-hmi (FHWA) | Sure |
| At 0.6 m: text 2.8 to 4.2 mm, arrow 7 to 15 mm | 26/round-and-small-displays | Derived |
| Contrast: text 4.5:1; symbols 3:1 minimum, 7:1 preferred | 26/automotive-hmi | Sure |
| Display down-angle 30 deg or less | 26/automotive-hmi (NHTSA) | Sure |
| Car text 32 dp primary, 24 dp secondary, 120 characters or fewer | 26/automotive-hmi (Google) | Sure |
| About five characters per read in a rider HUD | 26/motorcycle-displays | Likely |
| Prompt lead 6.6 s (55 m at 30 km/h) and 7.7 s (137 m at 64 km/h) | 26/turn-by-turn-navigation | Likely |
| Prompt stages: far about 15 s, main 6 to 8 s, final 2 to 3 s | 26/turn-by-turn-navigation | Derived |
| Guidance feed about 1 update per second; digits change at most twice a second | 26/turn-by-turn-navigation | Sure; Derived |
| Apple Watch interaction 5 s or less; strokes 2 pt or more | 26/round-and-small-displays | Sure |
| Wear OS smallest round 192 dp, breakpoint 225 dp, tile update at most once a minute | 26/round-and-small-displays | Sure |
| Inscribed square 0.707 x diameter; row width 2 x sqrt(R^2 - y^2) | 26/round-and-small-displays | Derived |
| Avoid oscillation near 0.2 Hz; 60 fps floor in XR; head-locked HUDs tire people | 26/visionos-spatial, 26/xr-design | Sure |
| At most 3 new items per learning step; working memory 5 plus or minus 2 | 08/celia-hodent | Likely |
| Hint after 8 lost turns | 08/shigeru-miyamoto | Sure |
| Medium and high juice beat none and extreme (Kao) | 08/juice | Likely |
| Shake: last 30% of time under 10% of amplitude | 08/juice | Derived |

## 4. Lenses

New lenses from these fields. Use them like the canon lenses: two or three per review, each question with a check.

| Work | Lenses |
|---|---|
| Gestures, drags, sheets, scroll, toggles | Fluid feel; Hands and thumbs |
| Any animation work, a motion spec | Motion purpose and time |
| Onboarding, a playful product, effects | Oil and juice |
| Sound, haptics, notifications | Ear and skin |
| Voice, dictation, AI chat by voice | The voice turn |
| Watch, car, bike, wall, always-on screens | The glance |

**Fluid feel (Apple UI makers: Chan's 2018 team, Ording, Christie).** Read `04/wwdc-design-talks`, `04/bas-ording`.
- **Response.** Does every touch answer in the first frame? Check: in a 60 fps screen recording, the first change is 1 or 2 frames after the touch.
- **Tracking.** Does the content stay under the finger? Check: mark the touch point at the start of a drag; it is on the same content spot at the end.
- **Redirection.** Can a gesture change its mind? Check: reverse direction before lifting; the UI follows and the result cancels.
- **Momentum.** Does a flick land where it was thrown? Check: fast and slow flicks from the same point pick different targets.
- **Edges.** Does anything stop dead? Check: drag past every limit; there is resistance and a damped return, or the native scroll handles it.
- **No timers.** Check: grep for delays around gestures and double-tap waits; each has a written reason.

**Motion purpose and time (Nabors, Head, Material, Carbon, D'Silva).** Read `07/val-head-rachel-nabors`, `07/material-motion`.
- **Purpose.** Is each animation a transition, supplement, feedback or demonstration? Check: each entry in the motion spec carries one of these words; decoration appears at most once in the product.
- **Scale.** Is time on a scale? Check: all durations and curves come from tokens; a full-screen change is about 3x a switch.
- **Map.** Does motion show where things live? Check: each surface starts at its cause; back reverses forward; no two paths cross.
- **Focus.** Check: each transition names one focal element; nothing else crosses the screen.
- **Settle.** Check: on a throttled network, nothing moves after a transition ends.
- **Body.** Check: under reduced motion, no travel over a third of the screen, no parallax, no loop, no 0.2 Hz sway.

**Oil and juice (Doucet, Hunicke, Swink, Sakurai, Miyamoto, Hodent).** Read `08/juice`, `08/shigeru-miyamoto`.
- **Oil first.** Check: list the taps and waits on the top task; each one that is not needed is gone before any effect is added.
- **Weight.** Check: rank five events by consequence; the feedback order matches the rank.
- **Cap.** Check: every effect has a maximum; no effect fires more than once a second.
- **Teach by doing.** Check: five new people do the first right action in 30 seconds with no help text.
- **Three new things.** Check: count new controls or terms per onboarding step; 3 or fewer.
- **Fair failure.** Check: after an error, a line says what caused it before the next action.

**Hands and thumbs (Hoober, Clark, Wroblewski, W3C).** Read `15/steven-hoober`, `15/gesture-design`.
- **Zone.** Check: main content sits in the middle 60%; frequent actions sit low; Delete is not next to Save.
- **Millimetres.** Check: on the real phone, centre targets 7 mm or more, corner targets about 12 mm, rows 9 to 10 mm.
- **Whole target.** Check: tap the blank part of each row or card; it responds.
- **Second path.** Check: with gestures off, every task finishes with single taps.
- **Edges.** Check: no custom swipe starts in the system back or home zones.

**Ear and skin (Apple audio-haptics team, Android haptics, Material sound, Eno).** Read `22/haptics`, `22/ui-sound-design`.
- **Cause.** Check: a cue table lists every sound and haptic with one trigger and one meaning; none is orphaned or shared.
- **Ladder.** Check: frequent events have the weakest cues or none; the priority table runs 1 to 5.
- **Sync.** Check: in a recording with audio, the sound and the visual snap land on the same frame.
- **Mute.** Check: silent mode and haptics off; every flow still works and every alert has a visual.
- **Ignorable.** Check: a person doing another task is not pulled in by any repeating sound or motion.

**The voice turn (Giangola, Google, Alexa, Apple speech teams).** Read `22/voice-ui`, `22/speech-input`.
- **Breath.** Check: read each reply aloud; it fits two breaths and ends in one question with at most three options.
- **End focus.** Check: the known item comes first and the new fact last.
- **Proof.** Check: the mic state reads in a one-second glance; the meter moves within 100 ms.
- **Repair.** Check: one wrong word is fixed by a tap in under 3 s; a "No, 7 AM" reply works.
- **Risk.** Check: pay, delete and send show the exact content and need an explicit yes; low-risk actions do not.

**The glance (NHTSA, Kujala, Wear OS, Apple Watch, Eno).** Read `26/automotive-hmi`, `26/round-and-small-displays`.
- **One idea.** Check: five people name the key fact after a 1 s view.
- **Angle.** Check: text and symbol heights, converted at the real distance, meet 0.40 deg and 1.43 deg.
- **Still frame.** Check: toggle dim, error and loading; positions do not change.
- **Calm.** Check: count changes per minute in the steady state; at most three elements change at once.
- **Truth.** Check: cut the data source; a stopped or stale state shows within a few seconds and no old value stays.

## 5. Tensions

1. **Spring or curve.** Apple says spring by default; Material and CSS pair curves with durations. Default: springs for anything a hand can move or interrupt; token curves for system-started changes. Other side: a plain CSS page with no gestures can use curves only.
2. **Bounce and soft edges.** loupe:principles bans bounce, overshoot and rubber banding. Apple uses a small bounce after momentum and soft edges on every scroll. Default: no bounce for taps and system motion. Other side: a native app with real flick gestures may use bounce up to 0.15 after a throw, and the platform's soft edge; never fake rubber banding on the web.
3. **Juice or calm.** Purho and M3 Expressive want loud feedback; Rams, IBM, Ueda and Chen want little. Default: calm, oil first, one rationed expressive moment. Other side: a game, a kids' product, or a moment of real achievement may raise juice, still capped and with an off switch.
4. **Thumb zone or centre.** Clark and Wroblewski: bottom is easy. Hoober: people tap best at the centre and sweep charts mislead. Default: content at the centre, frequent actions low, nothing key in a far corner. Other side: on a phablet or one-handed use case, pull more actions down.
5. **Same cue or varied cue.** Apple: same haptic, same meaning. Eno and Material: small planned variation. Default: the same cue for the same meaning; vary only pitch or level slightly for very frequent sounds. Other side: an ambient or generative surface may vary freely, since it carries no meaning.
6. **Exit fast or exit to rest.** Material: accelerate away, shorter. D'Silva: an exit that eases to a stop shows where it went; Comeau: hover exits slow. Default: exits about 15% to 20% shorter, accelerating. Other side: when the place it goes matters (into a folder, a cart, a tab), ease it to rest there.
7. **List stagger.** Material: 20 ms or less per item. loupe:principles: 30 to 60 ms per step from the tap. Default: 20 to 30 ms, total under 200 ms. Other side: a short list of 3 to 5 items that opens from a tap may use up to 60 ms.
8. **Formula or eyes.** Material and Carbon give numbers; D'Silva says trust your eyes; Saltsman tunes live. Default: start from tokens, then tune on the device. Other side: a brand signature move may leave the tokens, with its values written down.
9. **Render or behaviour.** Willenskomer specs motion with renders; Apple and D'Silva build behaviour. Default: prototype behaviour in code for anything touched; renders only for system-started motion and film.
10. **Voice persona or plain voice.** Giangola: give the voice a personality. Apple's Siri guide: no humour, short. Default: plain, brief, consistent wording. Other side: a companion or kids' product with long sessions may carry a light persona.
11. **Explicit or implicit confirmation.** Alexa confirms high risk explicitly; Google confirms implicitly; NN/g saw long read-backs overload memory. Default: implicit; explicit only for pay, delete, send, and actions that cannot be undone.
12. **Push to talk or always listening.** Default: push or tap to talk, on-device where possible, with a visible state. Other side: hands-busy contexts (riding, cooking) may use a wake word, opt-in and visible.
13. **Expressive or productive platform style.** M3 Expressive found users noticed key actions faster with bold shape and motion; a strong minority prefer calm. Default: productive. Other side: one key action per screen may take the expressive set, if a test shows it is found faster.
14. **Material or plain.** Liquid Glass and Fluent bring back blur and light; Rams, Metro and sunlight say plain. Default: plain surfaces, depth for one meaning only. Other side: when building for Apple platforms, use the system glass on the navigation layer only, and test with Reduce Transparency.
15. **Choice of difficulty or adaptive.** Sakurai offers a visible dial; Miyamoto refuses menus; Chen wants choice inside the world and rejects passive adaptation. Default: one visible, up-front choice with a clear price, or help after repeated failure. Avoid silent adaptation that the user cannot see.

## 6. Gaps

- No user studies on spring values. The bounce limits are Apple's judgement, not measured (`07/spring-animation`).
- Apple UI makers are thin on their own voices: Ording and Christie rest on a book excerpt and patents; Chaudhri's TED text was not readable.
- Several primary texts were blocked: m3.material.io, the Willenskomer manifesto, the Windows 95 CHI paper, the Brewster 1993 paper, the Juice GDC talks. Some numbers stay unverified.
- The 100 ms and 1 s feel thresholds were not found in the game-feel sources; they rest on the canon (Nielsen, Tognazzini).
- Web specifics are thin: iOS Safari support for `navigator.vibrate` (believed absent, unverified), Web Audio latency, scroll-driven animations, and View Transitions feel tuning.
- Voice for AI agents is missing: barge-in, streaming speech output, model latency budgets, and how to show an agent that is thinking by voice.
- Rotary input (crowns, knobs, detents) has almost no numbers, though a small vehicle display may use one.
- Motorcycles: no vendor specs (Garmin zumo, TomTom Rider, Beeline); the rider glance budget, glove target size (15 mm) and stroke weight are derived figures; nothing on haptics through a vibrating handlebar or on helmet intercom audio.
- Sunlight readability has no measured contrast data for small panels; only lux figures.
- Game-feel ethics and theory are thin (Schell, Koster); Ueda rests on Wikipedia.
- Low-literacy, voice-first and Indian-language voice design are thin (`15/emerging-markets`).
- Spatial covers visionOS, Microsoft and Meta only; no Android XR.

## 7. Worked example: a round navigation display on a motorcycle

What the fields say about a small round navigation display on a motorcycle handlebar.

- **Attention first.** The road is the task. The display works at two levels: one glance gives the next turn, and not looking costs nothing (`22/brian-eno`, `26/automotive-hmi`). Remove all motion that carries no route data (`26/motorcycle-displays`).
- **Time budget.** Cars allow 2 s per glance and 12 s per task (NHTSA). For a rider, the library suggests a mean of 1.0 s or less, 85th percentile 1.3 s, none over 2 s (Derived). Test with a 1.5 s occlusion rig or the Kujala green and red method (`26/motorcycle-displays`).
- **One glance, one idea.** An arrow, a distance, at most one short word; about five characters per read; at most three items per screen (`26/motorcycle-displays`, `26/round-and-small-displays`).
- **Size as angle.** Text 0.40 deg and symbols 1.43 deg are best. At 0.6 m that is 4.2 mm text and a 15 mm arrow (Derived). Use heavy strokes: 2 pt or 1.5 mm minimum, and a rim ring 2 to 3 mm wide, because vibration blurs thin lines.
- **Geometry.** Design for the smallest diameter first. Margins as a percentage of the diameter. Arrow and distance in the middle band, where the chord is widest; short labels in the top and bottom bands (`26/round-and-small-displays`).
- **Contrast and polarity.** 7:1 for the arrow, 4.5:1 for text, measured in sun on the real unit. Build a day and a night theme; lab tests favour dark-on-light, car guides want light-on-dark at night (`26/automotive-hmi`).
- **Motion.** About 30% shorter than phone durations; one focal move per maneuver change; no parallax, no ambient loops, no large travel. Digits change at most twice a second; distance rounds in steps (500, 200, 100, 50 m, then a bar) (`07/material-motion`, `26/turn-by-turn-navigation`).
- **Prompts.** Fire by time ahead with distance clamps: far about 15 s, main 6 to 8 s, final 2 to 3 s (Derived). Each stage has a visual change and a second channel (tone or vibration). Advance only after the point is passed.
- **Input.** No touch while riding. Physical buttons, one button one action, usable with gloves and without looking (`26/automotive-hmi` Euro NCAP, `26/round-and-small-displays`).
- **States.** The frame stays still in dim, rerouting and GPS lost. "Rerouting" is a clear state; a lost signal shows a stopped state within a few seconds and never an old arrow. Dimmed, not gone. Updates about once a second during guidance, rarely at cruise.
- **Where it differs from the canon.** Safety turns "less but better" into pass or fail. The calm look may need heavier type and bigger symbols than first taste would pick. Glass and blur do not belong here.
- **Test in the place.** At least one ride at 50 km/h and one at 80 km/h on a rough road, with gloves and a visor, in sun and at night (`26/motorcycle-displays`).
