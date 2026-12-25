# Haptics
What it is: touch feedback from a phone, watch, crown or controller, as taught by Apple's Core Haptics team and the Android haptics guide. Where: Apple (Cupertino design team, 2019 to 2021 talks) and Google Android (2019 to 2026 docs), plus university tactile research in Glasgow. Why it matters for screen UI: a 10 to 20 ms tap can make a flat screen feel like a switch, but wrong or constant haptics make people turn the feature off.

Contents: History, What they believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.

## History
- The Apple Watch (2015, unverified year) was the first Apple device with a Taptic Engine. It could sync sound and haptics precisely. Before that, phones had "old-school vibes" [1].
- The haptic Home button came with iPhone 7. The Watch Series 4 added a haptic crown [2]. The Watch added haptic and sound to the Digital Crown [1]. UIKit's feedback generator stays in use next to Core Haptics, and Apple says to keep it for UIKit controls [2].
- WWDC 2019: Apple released Core Haptics (iOS 13) and two talks. "Expanding the Sensory Experience with Core Haptics" covers the API. "Designing Audio-Haptic Experiences" covers design [1][2].
- WWDC 2021: "Practice audio haptic design" walks through a sample game, HapticRicochet [3].
- The Apple HIG page "Playing haptics" now covers iOS, macOS, watchOS and Apple Pencil Pro [4].
- Android's haptics guide groups effects as clear, rich and buzzy. Its newer APIs (primitives, composition, envelope effects) need newer Android versions and better actuators [5][6].
- Glasgow research (Brewster, Brown) studies "tactons", structured tactile messages, since the early 2000s [7].

## What they believed
- Feedback is useful only when it is obvious what caused it (causality) [1][3].
- Sight, sound and touch should tell one story and feel like the same object (harmony) [1][3].
- Add haptics only where they give clear value (utility). "Don't add sound and haptics just because you can" [1].
- On phones, "less is more". The device is already in the hand with full attention, so too much vibration is annoying or even numbing [5].
- The best haptic is often one people do not notice but miss when it is off [4].
- A haptic that is out of sync or at odds with the picture and sound is unsettling. People may think the actuator is broken [1][5].
- Buzzy haptics are worse than none for touch feedback [5].
- Haptics must be optional. People must still enjoy the app without them [4].

## How they worked
- Camille Moussette (Apple interaction designer) and Hugo Verweij (Apple sound designer) work on sound and haptics side by side. They advise animators to team with sound and interaction designers [1].
- They treat sound and haptics as a "mini composition" with two instruments. They do not always play the same notes, but they share tempo [1].
- For Apple Pay, they first tried to copy the sound's waveform in haptics. Two simple taps did better [1].
- They test by using the feature on day one and then imagining it 100 times. They remove everything that does not stay useful [1].
- They prototype and keep a spirit of play. "You may just come across something amazing" [1].
- In the 2021 demo, Moussette fixed a mismatch by keeping the continuous haptic he liked and swapping in the audio he liked. They then agreed in feel [3].
- Android's guide advises co-design of visual, audio and haptic effects, and testing on devices with weaker actuators [5].

## What they refused
- Long buzzing vibration for key presses. Android says that given buzzy haptics or none, choose none [5].
- Reusing a system haptic for a different meaning. Apple says to use patterns "according to their documented meanings" [4].
- Long haptics in ordinary apps. They "dilute the meaning" and distract. On Apple Pencil Pro they make holding less pleasant [4].
- Haptics that hurt other features, such as camera, gyroscope or microphone [4].
- Legacy one-shot vibrations on Android, because the actuator keeps ringing after the input ends [5].
- Haptic cues as the only signal. Apple wants feedback delivered by colour, text, sound and haptics together [8].

## Decisions to study
- Apple Pay confirmation. Candidate sounds were judged "too happy and frivolous" or "too harsh". The pick is "not too serious, and clearly a confirmation". The haptic is two plain taps, not a copy of the waveform [1]. Teaches: choose by character, and keep touch simpler than sound.
- Watch crown detents. A sharp haptic scaled down to match the crown, a very quiet mechanical sound, and an animation that snaps to both [1]. Teaches: one illusion from three channels.
- Watch alarm. They flipped the order. A haptic ramps up, then cuts, and the sound answers it. This builds anticipation [1]. Teaches: test the opposite of the obvious pairing.
- The "ghost" tap. In four quick taps many people feel only three. Apple uses the first tap as a primer for a critical third-party alert on watchOS [1]. Teaches: a hardware quirk can be a feature.
- Left and right navigation cues on Watch. The sounds are close, so the haptics differ (a double strike on one side) to give contrast [1]. Teaches: give touch the job that sound does poorly.
- Texture haptic (HapticRicochet). Nearly 100 events in 2 seconds, looped, scaled with ball speed. The visual dots were made denser to match [3]. Teaches: match feel and picture density.

## Techniques and numbers
- Two event types: transient (a tap, a strike) and continuous (a duration you set). Two controls: intensity (strength) and sharpness (soft and round at low values, crisp and mechanical at high) [1][4].
- Pair sharp transients with a chime with a sharp attack. Pair a smooth sound with a continuous, ramped haptic. Not a hard rule, so test [1].
- Match intensity and sharpness to the animation. Scale intensity with impact speed [1][4].
- Ghost effect: four taps in a row can be felt as three [1].
- Core Haptics works on iPhone 8 and later, with the same feel across them. The simulator does not play haptics [2][3].
- Haptic patterns can live in AHAP files (JSON). They hold events, parameters and optional audio [2][3].
- Pattern loop example: 2 s of content, looped with the advanced player. A sample animation was 500 ms [3].
- Android keyclick: 10 to 20 ms input. The actuator may ring 20 to 50 ms more after a 20 ms pulse [5].
- Android primitives: use delays of 50 ms or more to get a gap you can feel. Start and end waveforms at zero amplitude to avoid actuator resonance. Ramp up smoothly, as sudden long vibration can startle in a quiet room [6].
- Android frequency rule: frequent events (scroll, text handle) must be very subtle. Bigger events (refresh, submit) are stronger than a toggle or list scroll. Rise in strength as a drag nears its target [5].
- Android classes: clear (crisp, one event), rich (texture, flutter, wobble, needs wider-band actuators), buzzy (avoid) [5].
- Tacton study: tactile crescendo, decrescendo and level could be identified 92 to 100 percent of the time when the best versions were used (2 s stimuli, 54 trials) [7].
- Apple Watch Series 4 gives linear haptic detents on the Digital Crown by default [4].

## Rules for screen UI (Loupe's reading)
1. Tie every haptic to one cause. Check: for each haptic, name the action that triggers it. If you cannot, delete it.
2. Use system patterns for their documented meaning. Check: no custom pattern replaces a standard one, and no standard pattern is used for a different meaning.
3. Use one pattern per meaning, everywhere. Check: success always feels the same, failure always feels different from it, in every screen.
4. Make haptics short and for discrete events. Check: no haptic in a normal app lasts more than about 100 ms unless it follows a gesture or a game flow. The 100 ms value is my guide, not from a source.
5. Scale strength with importance and inverse with frequency. Check: scrolling ticks are weaker than a toggle, and a toggle is weaker than a submit.
6. Sync with picture and sound. Check: record a video of the screen and audio. Haptic, sound and frame all land within one frame (about 16 ms at 60 Hz). The 16 ms is my target, not from a source. Apple's talk shows that visible lag breaks the effect [1].
7. Match feel to look: a small, light object gets a soft, weak tap, and a large, heavy one a stronger, rounder one. Check: change the object size in the prototype and confirm the haptic changes too.
8. Add a haptic only at the key moment. Check: no more than one haptic per user action, and fewer than five distinct patterns in the app.
9. Offer an off switch and follow the system setting. Check: turning haptics off leaves every flow working with visual and sound feedback.
10. Avoid buzz. Check: on the weakest target device, the haptic ends within 50 ms of the input, or it is removed.
11. Do not pair haptics with camera or microphone use. Check: during recording or capture, taps do not shake the device or leak into the mic.
12. Test on a real device. Check: the prototype runs on hardware, not a simulator, and a person other than the author feels every pattern.

## Tensions
- Apple's "utility" rule (often add nothing) and Android's "delight" use case (scroll, snap, animation) differ in tone. Apple warns of fatigue. Android allows more for rich actuators [4][5].
- Haptics depend on the actuator. A Taptic Engine gives sharp, fine control. Many Android phones give buzz. A web app cannot rely on a haptic at all, and the Vibration API is not a Core Haptics equivalent (unverified).
- Haptics suit hand-held devices. A handlebar mount is a different case. Vibration through a mounted display, glove and engine noise may not be felt. A device on a bike may need a separate cue, such as sound in a helmet or a visual change. This is my inference.
- Brown and Brewster tested a lab transducer on a fingertip, not a phone in a pocket [7].
- Haptics as the sole alert breaks accessibility rules. Always combine channels [8].

## Go deeper
- WWDC19 810, "Designing Audio-Haptic Experiences": the core design talk. https://developer.apple.com/videos/play/wwdc2019/810/
- WWDC21 10278, "Practice audio haptic design": a worked example with fixes. https://developer.apple.com/videos/play/wwdc2021/10278/
- Apple HIG, Playing haptics. https://developer.apple.com/design/human-interface-guidelines/playing-haptics
- Android, Haptics design principles. https://developer.android.com/develop/ui/views/haptics/haptics-principles
- Android, Create custom haptic effects. https://developer.android.com/develop/ui/views/haptics/custom-haptic-effects
- Brown, Brewster, Purchase, "Tactile Crescendos and Sforzandos" (CHI 2006). http://www.dcs.gla.ac.uk/~stephen/papers/CHI2006_brown.pdf

## Sources
1. WWDC19 810, Designing Audio-Haptic Experiences. https://developer.apple.com/videos/play/wwdc2019/810/. Primary transcript.
2. WWDC19 223, Expanding the Sensory Experience with Core Haptics. https://developer.apple.com/videos/play/wwdc2019/223/. Primary transcript (same design section as source 1, plus API).
3. WWDC21 10278, Practice audio haptic design. https://developer.apple.com/videos/play/wwdc2021/10278/. Primary transcript.
4. Apple HIG, Playing haptics. https://developer.apple.com/design/human-interface-guidelines/playing-haptics. Official.
5. Android Developers, Haptics design principles. https://developer.android.com/develop/ui/views/haptics/haptics-principles. Official.
6. Android Developers, Haptics API reference and Custom haptic effects. https://developer.android.com/develop/ui/views/haptics/haptics-apis and https://developer.android.com/develop/ui/views/haptics/custom-haptic-effects. Official.
7. Brown, Brewster, Purchase, "Tactile Crescendos and Sforzandos", CHI 2006 (late-breaking). http://www.dcs.gla.ac.uk/~stephen/papers/CHI2006_brown.pdf. Primary paper.
8. Apple HIG, Feedback. https://developer.apple.com/design/human-interface-guidelines/feedback. Official.
Unverified from general knowledge: the 2015 launch year of the Apple Watch (the talk gives no year), the Vibration API remark in Tensions, and the dates of the first Core Haptics release (iOS 13 is from the talk; the year 2019 is from the WWDC19 page).
