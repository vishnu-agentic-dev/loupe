# UI sound design
What it is: the craft of short sounds that tell people what a device did, from the Mac chime to earcons, auditory icons, and the Apple and Material sound rules. Where: United States, UK and Europe, from the 1980s to now. Why it matters for screen UI: a sound is a second channel with its own rules for meaning, volume, repetition and silence, and most apps get it wrong by adding too much.

Contents: History, What they believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.

## History
- Early Macs used a 600 Hz square-wave beep, coded by Andy Hertzfeld. Later models got chords [4].
- 1985: D. A. Sumikawa coined "earcon", a pun on "icon", in a report on audio cues in interfaces [7].
- By 1989: Bill Gaver had built auditory icons and the SonicFinder for the Mac [6]. Files made wood sounds, applications metal, folders paper. Bigger objects sounded deeper.
- 1989: Blattner, Sumikawa and Greenberg defined earcons as structured abstract tones built from short rhythmic motives [5][6]. Gaver, Smith and O'Shea (1991) built ARKola, a factory simulation, to test sound as a shared ecology [6].
- Late 1980s to 1990s: Jim Reekes, Apple sound designer, wrote the Quadra start-up chord, the camera click and the "Sosumi" alert. He left Apple in the late 1990s [1][3][4].
- 1993: Brewster, Wright and Edwards ran the first formal tests of earcons and wrote design guidelines [5].
- 2016 to 2020: new Macs shipped without a start-up chime. It came back in macOS Big Sur in 2020, one semitone lower [4].
- Today the main rulebooks are Material Design's sound pages (Material 2) and Apple's HIG on audio and feedback [8][9][10].

## What they believed
- Reekes: a boot sound is a human greeting. Without it, the machine is "like sitting down at a restaurant and there's no one there to greet you" [1].
- Reekes: a sound should not carry a bad memory. The old tri-tone start-up chime played mostly after a crash, so he replaced it with a plain C major chord [1].
- Gaver: people hear sources, not pitch and timbre. They hear the fullness of a bottle, not a frequency. So use everyday sounds that map to the event [6].
- Blattner and Brewster: abstract sounds work for things with no everyday sound, but they must be learned and need big differences between them [5][6].
- Brewster: sound grabs attention without a gaze, but it fades and it can annoy. Most annoyance comes from loudness, so do not use loudness as the cue [6].
- Material: sound should be informative, honest and reassuring. It calls for action only when needed [8].
- Material: silence is a design choice, like negative space [8].
- Apple (Verweij, Moussette): add sound and haptics only where they add clear value. "It is often a good idea not to add sound" [11].

## How they worked
- Reekes made sounds at home. He built the start-up chord on a Korg Wavestation and played it with both hands stretched wide. He drew inspiration from the Beatles song "A Day in the Life" [1][4]. He had no permission and asked ROM engineers to slip it in before release [1].
- Reekes made the camera click from his own 1970s Canon AE-1, recorded and slowed [1].
- The Apple sound team looks at real objects first. For the Apple Watch crown they recorded many mechanical watches and bicycle hubs, then wrote their own sound [11].
- For Apple Pay they auditioned several confirmation sounds. One was too happy and frivolous, one too harsh. They picked the one that was "not too serious" and "clearly a confirmation" [11].
- Brewster tested sets of sounds with three groups of 12 people (unverified). Musical timbres beat simple tones, and big differences beat small ones [5][6].
- Material asks designers to rank sounds by importance, then match the key and timbre within a flow [8].

## What they refused
- Reekes refused the lawyers' plain reading of his work. A beep named "Xylophone" had to be renamed, so he made the pun "Sosumi" and told them it was Japanese [1][3].
- Gaver and Material both avoid abstract noise for its own sake. Material says to use sound judiciously and to leave it out for frequent actions, private settings, and people who asked not to be disturbed [8].
- Apple refuses sound as the only carrier of important news. Always give another way [9][10].
- Google refuses to teach earcons. "If you feel like you have to teach users what an earcon means, don't use an earcon" [12].
- Brewster refuses small, subtle differences between sounds. Only skilled musicians notice them [5].

## Decisions to study
- Mac start-up chord (early 1990s, Quadra line). A warm major chord replaced a crash-tied tri-tone. A trademark followed in 2012 [1][4]. It teaches that a sound can reset the mood of a whole product. Its removal in 2016 and return in 2020 shows people miss it [4].
- Camera click. A skeuomorphic sound from a real camera tells you a photo was taken [1]. Material calls this a skeuomorphic earcon [8]. It teaches: use a literal sound when the real-world link is strong.
- Apple Watch crown (Series 4). A scaled-down sharp haptic with a very quiet mechanical sound. The animation then snapped to the click [11]. It teaches: design sound, touch and picture as one event.
- SonicFinder (1989). A folder drag scrapes, the bin clinks, a drop smashes [6]. It teaches: sound can show an object's size, material and state at once. It also shows the limit: copying had no natural sound, so Gaver used a pouring sound.
- ARKola (1991). Up to fourteen machine sounds at once, pulsed once a second so they did not all play together. Pairs with sound collaborated more [6]. It teaches: design a sound ecology, not a set of one-off sounds.

## Techniques and numbers
- Earcon timbre: use musical instrument timbres with harmonics. Choose timbres that are easy to tell apart (brass and organ, not "brass 1" and "brass 2") [5].
- Earcon pitch range: about 125 to 150 Hz at the low end and 5 kHz at the top. Do not use pitch alone unless the differences are very large [6].
- Register: use two or three octaves between sounds if register is the only cue [6].
- Rhythm: make rhythms very different, for example by using different note counts. Avoid notes shorter than an eighth note (0.125 s in the test) [5] (unverified: the paper PDF could not be read here).
- Intensity: keep sounds about 10 to 20 dB above threshold, and close to each other, so a volume change does not lose any [5] (unverified: the paper PDF could not be read here; the chapter [6] only says to keep a narrow intensity range).
- Gap: put 0.1 s between earcons that play in a row [5] (unverified).
- Recognition: new rhythms raised recognition from 49.1 percent to 86.6 percent in the second test [5] (unverified).
- Material priority list: 1 brand sounds, 2 hero sounds, 3 alerts and notifications, 4 primary UX sounds, 5 secondary UX sounds. Same level means same family of timbre, melody and envelope [8].
- Material motif rules: rising means start, open or positive. Falling means end or closed. Repeating means waiting or no progress [8].
- Material timbre: bright sounds are louder-feeling and good for important notices in noise. Muted sounds suit low priority [8].
- Material envelope: soft attack is calm, sharp attack is energetic. Short decay feels small and fast, long decay feels large and slow [8].
- Frequent sounds: add small variations in each play. Apple suggests randomising pitch and volume of one file, not making many files [9].
- Silent mode: when the device is on silent, play only sound the user started, such as media, alarms or messages. Keyboard clicks and effects stay quiet [9].
- Do not change the system volume. Change your own mix and let the system volume decide the final output [9].
- Sound-haptic sync: sound, picture and touch must line up in time. Added latency "breaks" the illusion [11].

## Rules for screen UI (Loupe's reading)
1. Make sound optional and always add a second channel. Check: mute the device and run every flow. Nothing important is lost, and every sound has a visual or haptic twin.
2. Respect the silent switch and the system volume. Check: with the phone on silent, only user-started audio plays. Your app has no volume slider that overrides the system.
3. Add sound only to moments that earn it. Check: list each sound and write one sentence on its value. Delete any sound for an action done many times a minute.
4. Use a short, literal sound when the real-world link is strong, and an abstract tone only when there is none. Check: a new tester names the event in one try, for the three most common sounds.
5. Do not teach sounds. Check: no onboarding text explains a sound. If you need one, drop the sound.
6. Tell sounds apart by big differences. Check: for each pair, change at least two of timbre, rhythm and a three-octave register. Play pairs blind and expect 85 percent or better recognition (my target).
7. Do not use loudness to show urgency. Check: all UX sounds sit in a narrow range (about 10 dB). Urgency comes from rhythm and brightness.
8. Rank sounds. Check: a table lists each sound with a priority level 1 to 5. Peer sounds share key and timbre.
9. Vary frequent sounds a little. Check: the same tap twice differs slightly in pitch or level, within about a semitone.
10. Pair rising and falling to match state. Check: on/off, open/close and success/fail sounds mirror each other in direction.
11. Keep a start-up or hero sound rare and short. Check: it plays once per session or for a big win, never on routine events.
12. Sync sound, motion and touch within one frame of each other. Check: record the screen and audio. The click lands on the frame the animation snaps.

## Tensions
- Eno wants sound that fades to the background. Reekes and the Mac chime want a greeting that people notice (see brian-eno). A good start-up sound does both: it is clear once, then you stop hearing it.
- Gaver says use real-world sounds. Material and Brewster use abstract tones too. Skeuomorphic sound ages with its object (shutter, floppy disk).
- Apple says "prefer playing sound" on visionOS because silence feels broken in an immersive world [9]. For phones the HIG says the opposite for most apps. Choose by context.
- A vehicle display in wind and engine noise cannot rely on quiet sounds. Material's note that bright timbres cut through noise applies, but loud sound there may also be unsafe or illegal in helmets. This is my inference.
- Brewster's data is from 1993 lab tests with 36 people on Mac speakers. Use it for direction, not as hard law.

## Go deeper
- Jim Reekes on CNBC (2018): three famous Apple sounds in his own words. https://www.cnbc.com/2018/03/24/jim-reekes-the-apple-sound-designer-who-created-sosumi.html
- WWDC19 "Designing Audio-Haptic Experiences": the best look at Apple's own sound work. https://developer.apple.com/videos/play/wwdc2019/810/
- Material 2 sound pages: attributes, hierarchy and mixing. https://m2.material.io/design/sound/about-sound.html
- Brewster, "An Evaluation of Earcons" (INTERCHI 1993). http://www.dcs.gla.ac.uk/~stephen/papers/CHI93.PDF
- Brewster, "Non-speech auditory output" (Handbook of HCI chapter), for Gaver, Blattner, annoyance and wearables. http://www.dcs.gla.ac.uk/~stephen/papers/Brewster_Chapter_12.pdf
- Gaver's own SonicFinder paper (Human-Computer Interaction 4, 1989) was not free to read here. Find it through a library.

## Sources
1. CNBC, "Jim Reekes: The Apple sound designer who created Sosumi", 24 Mar 2018. https://www.cnbc.com/2018/03/24/jim-reekes-the-apple-sound-designer-who-created-sosumi.html. Secondary report with direct quotes from Reekes.
2. MacRumors, "Former Apple Sound Designer Discusses History Behind Sosumi...", 24 Mar 2018. https://www.macrumors.com/2018/03/24/former-apple-sound-designer-history/. Secondary.
3. Wikipedia, Sosumi. https://en.wikipedia.org/wiki/Sosumi. Secondary.
4. Wikipedia, Macintosh startup. https://en.wikipedia.org/wiki/Macintosh_startup_chime. Secondary. The Verge (23 Jun 2020) reports the chime's return in Big Sur: https://www.theverge.com/2020/6/23/21300545/apple-mac-macos-big-sur-startup-chime-sound-back-return. Secondary.
5. Brewster, Wright, Edwards, "An Evaluation of Earcons for Use in Auditory Human-Computer Interfaces", INTERCHI 1993. http://www.dcs.gla.ac.uk/~stephen/papers/CHI93.PDF. Primary (paper).
6. Brewster, "Non-Speech Auditory Output", Handbook of HCI chapter, 2002. http://www.dcs.gla.ac.uk/~stephen/papers/Brewster_Chapter_12.pdf. Secondary survey of Gaver, Blattner and others.
7. Wikipedia, Earcon. https://en.wikipedia.org/wiki/Earcon. Secondary.
8. Material Design 2, Sound: About sound, Applying sound to UI, Sound attributes, Sound choreography. https://m2.material.io/design/sound/about-sound.html (and sibling pages). Official guidance, read through a headless browser.
9. Apple HIG, Playing audio. https://developer.apple.com/design/human-interface-guidelines/playing-audio. Official guidance.
10. Apple HIG, Feedback. https://developer.apple.com/design/human-interface-guidelines/feedback. Official guidance.
11. WWDC19 810, Designing Audio-Haptic Experiences (Moussette, Verweij). https://developer.apple.com/videos/play/wwdc2019/810/. Primary transcript.
12. Google, Conversation design: Earcons. https://developers.google.com/assistant/conversation-design/earcons. Official guidance.
Unverified from general knowledge: the Gaver 1986 paper date and the "Auditory Icons" name predate the sources I read; the dates in History for Gaver come from the Brewster chapter (1989 SonicFinder) and my memory of 1986.
The CHI93 PDF (source 5) could not be read in the 2026 re-check, so its numbers are marked unverified. The Material 2 pages (source 8) could not be re-fetched in the re-check.
