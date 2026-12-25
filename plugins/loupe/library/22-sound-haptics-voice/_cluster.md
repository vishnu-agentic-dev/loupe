# Sound, haptics and voice

Covers:
- brian-eno.md: medium. Liner notes (1975, 1978), two long interviews (1995, 2017) and his "gardener" talk give his ideas in his own words. The Windows 95 story rests on one secondary article (GQ, quoting a 1996 interview that I could not open).
- ui-sound-design.md: medium. Strong on Material 2 and Apple guidance, the Brewster earcon paper (its PDF was unreadable in the re-check, so some numbers are marked unverified), and a survey of Gaver and Blattner. Reekes is known only through press interviews (CNBC, MacRumors). Gaver's and Blattner's own papers were not readable.
- haptics.md: strong. Three Apple WWDC transcripts (2019, 2019, 2021), the Apple HIG, three Android official pages and one tactile research paper. This is the best-supported file in the field.
- voice-ui.md: medium. Strong on Google's guide, the Alexa guide, Giangola's essay and NN/g. Cathy Pearl is covered by one book excerpt and her bio, not the whole book (the O'Reilly pages were blocked).
- speech-input.md: medium. Good numbers from Ruan et al., good Apple transcripts (2019, 2020, 2025) and NN/g. Missing: the classic dictation-correction papers and the vendors' own design essays.

## Ideas the field shares
1. Sound, touch and picture must tell one story, in sync. This is "harmony" in Apple's talk and "co-design" in Android's guide (Moussette and Verweij; Android haptics team).
2. Every cue needs a clear cause. "Causality" in Apple's talks. Gaver's auditory icons make the same point with everyday sounds.
3. Add feedback only where it earns its place. Utility (Apple), "less is more" (Android), "silence is design" (Material), "it is often a good idea not to add sound" (Apple).
4. Quiet by default, and optional. Eno wants sound that sits below attention. Apple and Material want mute and off switches, and respect for silent mode.
5. Frequent events get weaker, rarer cues. Android's rule for haptics, Material's rule for UX sounds, and Eno's "ignorable" rule.
6. Do not rely on one channel. Apple's feedback rule, Alexa's "voice-first, not voice-only", and NN/g's case for voice plus screen.
7. Learned cues are a cost. Google: "if you have to teach an earcon, don't use one". Pearl and Giangola: do not teach voice commands. Brewster: use big differences or people will not tell sounds apart.
8. Brevity is respect. Speech and sound are linear in time, so each extra second costs the listener (Giangola, Alexa, Brewster, Material).
9. Constraint gives quality. Eno limits options. Android limits actuator effects to a clear set. Alexa limits options per turn. Apple's Watch crown has one haptic and one quiet sound.
10. Prototype with cheap versions first. Sample dialogs and Wizard of Oz (Google), HapticRicochet on a real phone (Apple), 84 candidate sounds (Eno), two taps instead of a copied waveform (Apple Pay).
11. Trust comes from visible state: mic indicators, confirmation by risk, a clear recording cue (Apple privacy talk, Alexa, Superwhisper).
12. Personality exists whether you plan it or not. Giangola for voice, Material for sound ("honest", "reassuring"), Reekes for the chime.

## Main disagreements
- Presence versus ignorability. Reekes and Material's "hero sounds" want a noticed moment. Eno wants sound that fades. Resolution: one noticed moment, then ignorable.
- Real-world versus abstract sound. Gaver prefers everyday sounds. Brewster and Blattner use abstract tones for things with no real-world sound. Material allows both.
- Haptic frequency. Apple warns of fatigue even for pleasant haptics. Android has "delight" as a use case and accepts rich haptics with good actuators.
- Personality. Giangola says give a voice a persona. Apple's Siri guide says drop humour and keep it short. Material's sound is "honest".
- Voice-first versus screen-first. Alexa is voice-first. Apple's Siri is a layer over a GUI. NN/g argues for both designed together.
- Confirmation. Google says confirm implicitly and rarely. Alexa asks for explicit confirmation for high-risk actions. NN/g saw long read-backs overload memory.
- Generative randomness (Eno) against consistency (Apple's "same haptic, same meaning").
- Push to talk (control, privacy) against always listening (hands-free). Context decides.

## The 10 strongest rules for screen UI
1. Give every sound or haptic one clear cause and one meaning. Check: a table lists each cue, its trigger and its meaning. No two meanings share a cue, and no cue lacks a trigger.
2. Never use sound or touch as the only channel for important news. Check: mute the device and turn haptics off. Every flow still works and every alert has a visual.
3. Use feedback sparingly and rank it. Check: at most one cue per user action, no cue on very frequent actions, and a priority table from 1 (brand, hero) to 5 (secondary UX).
4. Sync sound, haptic and animation. Check: capture screen, audio and touch. All three land on the same frame (about 16 ms at 60 Hz). Lag breaks the illusion.
5. Make every cue optional and respect system settings. Check: silent mode, volume, and "reduce haptics" settings are honoured. Your own volume control never overrides the system volume.
6. Keep spoken output brief and one question per turn. Check: a response fits one or two breaths (about 6 seconds), ends in one question, and has no more than three options. The rest goes to the screen.
7. Do not teach commands or cues. Check: no prompt says "say X to Y" and no onboarding step explains a sound. Fix the design if you need it.
8. Show live proof that the mic is open, and let one tap fix one wrong word. Check: a waveform moves within 100 ms of speech. Tapping a word offers alternates. Fixing one word takes under 3 seconds.
9. Confirm by risk. Check: low-risk actions confirm in the response. Delete, pay and send show the exact content and need an explicit yes. A short "undo" exists wherever the action allows it.
10. Disambiguate instead of guessing, and escalate errors in small steps. Check: ambiguous input yields a short question. Reprompt 1 is short, reprompt 2 has an example, reprompt 3 hands off or ends.

## Techniques and numbers worth adopting
- Haptic building blocks: transient (tap) and continuous events, each with intensity and sharpness. Sharp chime with sharp transient, smooth sound with ramped continuous haptic (Apple).
- Android: a key click lasts 10 to 20 ms but the actuator rings 20 to 50 ms more. Gaps between primitives of 50 ms or more. Start and end waveforms at zero amplitude.
- The "ghost tap": four fast taps feel like three. The first can prime the skin for an alert (Apple Watch).
- Earcon rules (Brewster 1993 and his chapter): musical timbres with harmonics, rhythms with different note counts, notes no shorter than 0.125 s, 125 Hz to 5 kHz, two or three octaves apart if only register differs (checked in the Brewster chapter). Unverified here, because the 1993 paper PDF was unreadable: 0.1 s gap between earcons, levels 10 to 20 dB above threshold and close together, and a recognition rise from 49.1 to 86.6 percent with new rhythms.
- Material sound priorities (brand, hero, alerts, primary UX, secondary UX), motifs (up means open or positive, down means closed, repeat means waiting), and timbre rules (bright for important notices, muted for low priority).
- Vary frequent sounds slightly by randomising pitch and volume of one file (Apple HIG).
- Turn-taking gap about 200 ms across languages (Stivers 2009). Response limits 0.1 s, 1 s and 10 s (Nielsen).
- Speech is about 2.9 times faster than touch typing for short messages in a lab (153 against 52 words per minute). The user's own delay after speaking took more time than recognition (31.5 against 22.6 percent of task time) (Ruan et al.).
- Show rough speech text in a lighter weight and replace it with the final text (Apple SpeechAnalyzer, 2025).
- Write dialogs first, read them aloud in text-to-speech, and test with a Wizard of Oz before code (Google).
- Eno's tests: play the work at half speed, listen outside the studio, and draw an Oblique Strategies card when stuck.
- Hold to talk, tap to toggle, instant cancel under 30 seconds (Superwhisper).

## What is new compared with the canon
- The canon is almost all visual. This field adds two more channels with rules of their own: time-based sound and touch. It gives numbers (ms, Hz, dB) the canon rarely has.
- It deepens Norman's feedback and Tognazzini's response-time ideas with concrete rules: sync within a frame, one cause per cue, and weaker feedback for frequent events.
- It agrees with Rams ("as little design as possible") and Maeda ("reduce"). Apple's "it is often a good idea not to add sound" is Rams for the ear. Eno adds a stronger idea, ignorability, that suits glanceable displays.
- It disagrees with the canon on one point: the canon treats consistency as good, but Eno and Material both want small, planned variation in repeated cues.
- Voice adds a rule the canon lacks: the interface is linear in time, so you cannot skim. This puts brevity above completeness.
- Skeuomorphic sound (camera click, crown) shows that realism in sound still works where the skeuomorphism debate (see 04-apple-ui-makers) rejected it in visuals. The reason is that sound has no layout cost.
- It adds the privacy cue as a design element (mic indicator, recording state), which the canon has no entry for.

## Best sources to go deeper
- WWDC19 810, Designing Audio-Haptic Experiences. https://developer.apple.com/videos/play/wwdc2019/810/
- WWDC21 10278, Practice audio haptic design. https://developer.apple.com/videos/play/wwdc2021/10278/
- Android, Haptics design principles. https://developer.android.com/develop/ui/views/haptics/haptics-principles
- Material 2 sound pages (read through a browser that runs JavaScript). https://m2.material.io/design/sound/about-sound.html
- Brewster, Non-speech auditory output (chapter). http://www.dcs.gla.ac.uk/~stephen/papers/Brewster_Chapter_12.pdf
- Eno, Music for Airports liner notes. http://music.hyperreal.org/artists/brian_eno/MFA-txt.html
- Google Conversation design guide. https://developers.google.com/assistant/conversation-design/welcome
- Alexa Design Guide, design principles. https://developer.amazon.com/en-US/alexa/alexa-haus/design-principles
- Giangola, Speaking the Same Language. https://design.google/library/conversation-design-speaking-same-language
- Ruan et al., speech against keyboard. https://arxiv.org/abs/1608.07323
- WWDC25 277, SpeechAnalyzer. https://developer.apple.com/videos/play/wwdc2025/277/
- Books to read through a library (not read here): Cathy Pearl, Designing Voice User Interfaces; Cohen, Giangola and Balogh, Voice User Interface Design; Gaver and Blattner's original papers.
