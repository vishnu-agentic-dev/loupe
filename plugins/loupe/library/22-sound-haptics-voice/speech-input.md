# Speech input and dictation UX
What it is: the design of turning speech into text or commands: live transcripts, correction, confidence, push to talk versus always listening, latency, and cues about the microphone and privacy. Sources are Apple's speech sessions and HIG, Android docs, a Stanford and UW study, NN/g, and one dictation app's docs. Where: United States, 2016 to 2025. Why it matters for screen UI: speech input is faster than typing on a phone, but only if the screen shows what was heard, lets you fix it cheaply, and shows when the mic is open.

Contents: History, What they believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.

## History
- 2016: Apple's Speech Recognition framework (SFSpeechRecognizer) gave developers the Siri speech engine. Results carried alternatives, confidence and timing from iOS 10 [3][4].
- 2017: Ruan, Wobbrock, Liou, Ng and Landay (Stanford, UW) tested speech against the iPhone keyboard in English and Mandarin [6].
- 2018: NN/g tested Alexa, Google Assistant and Siri. Dictation was one use users valued, with complaints about punctuation and rare words [8].
- 2019: Apple added on-device recognition and speaking-rate and pause data to results [4].
- 2020: iOS 14 added a status-bar indicator whenever an app uses the mic or camera. Android 12 added a similar icon [5][9].
- 2025: Apple's SpeechAnalyzer (iOS 26) added volatile and finalized results and a new on-device model. It powers Notes, Voice Memos and Journal [3].
- Today dictation apps such as Superwhisper show a recording window with a waveform, a cancel key and push-to-talk [10].

## What they believed
- Speech is much faster than typing for short messages, with fewer errors made during entry [6].
- The slowest part is often the user, not the engine. In the study, the delay after finishing speech but before tapping "done" took 31.5 percent of task time, more than the 22.6 percent spent on recognition [6].
- Users want to know the mic is working. Apps show a waveform for this [10].
- Show a fast rough guess, then replace it with a better one. Apple calls these volatile and finalized results [3].
- Make the recognition source and privacy limits plain. On-device keeps data off servers and works offline, but may be less accurate and has fewer languages. Server mode has limits on requests and audio length [4].
- People must always be able to see when an app is recording. The system gives the indicator, and apps should add UI cues for when and why [5].
- Do not start recording at launch or "pre-warm" the mic in a way that surprises people [5].
- Conversational timing matters. People expect a reply in about 200 ms, and assistants that cut in on a pause feel "rude" [7][8].

## How they worked
- Apple's Notes team built live transcription on the speech API. Their sample app shows volatile text in lighter opacity and swaps in finalized text, and it highlights each segment during playback using audio time ranges [3].
- The Ruan team ran a lab test with Baidu's Deep Speech 2 on an iPhone 6 Plus against the built-in iOS keyboards. Participants dictated short phrases and fixed errors afterwards [6].
- NN/g ran lab sessions with 17 frequent assistant users and gave tasks such as weather, store hours, and a movie date [8].
- Superwhisper keeps a record of each dictation and lets you reprocess it. If something looks wrong, you compare the raw transcript with the AI-cleaned version to see which step failed [10].
- Apple's privacy team gives developers a short list: ask only when needed, explain why, and use on-device processing where possible [5][11].

## What they refused
- Recording without a visible sign. Apple adds the indicator at system level so an app cannot hide it [5].
- Asking for mic access at launch without a clear reason [11].
- A custom pre-permission screen with a button that looks like "Allow" but is not the system alert. Apple calls this manipulation [11].
- Making users repeat a whole phrase for one wrong word. Ruan et al. suggest an n-best list for a selected word, but their study had no such feature [6].
- Cutting off a user who pauses to find a word [8].
- Answering by voice alone with dense data. Assistants must stand alone in speech, and still show a visual where a screen exists [8][12].
- Hallucinated text during silence. Dictation tools remove silence before transcribing [10].

## Decisions to study
- Volatile versus finalized text (Apple, 2025). Fast, lighter, replaceable text first. Final text later [3]. Lesson: show speed and certainty in different visual weights.
- Waveform as proof (Superwhisper). A moving waveform means the mic works. A flat line means check the device or permission [10]. Lesson: the cheapest trust cue is live feedback.
- Hold or tap (Superwhisper). One key: hold to talk, release to stop, and a quick tap acts as a toggle. A separate cancel key drops a recording at once if it is under 30 seconds and asks first if it is longer [10]. Lesson: let people choose the mode with the same gesture, and make cancel cheap.
- Status dot colours: red for recording, blue for processing, green when done, then back to normal [10]. Lesson: the menu bar is a safe place for a small state cue.
- System mic indicator (Apple 2020, Android 12). Not controlled by the app [5][9]. Lesson: a platform cue beats an app cue for trust.
- The Ruan result. Speech left slightly more uncorrected errors (1.30 percent) than the keyboard (0.79 percent), probably because correction was only possible after the whole phrase [6]. Lesson: make correction as easy as entry.

## Techniques and numbers
- Speed: 153 words per minute by speech against 52 by keyboard in English (2.93 times). In Mandarin, 123 against 43 (2.87 times) [6].
- Errors: corrected error rate 5.30 percent for speech against 11.22 percent for keyboard. Uncorrected 1.30 against 0.79 percent. The engine alone had 4.37 percent uncorrected errors in English and 9.94 percent in Mandarin [6]. Conditions were ideal (quiet room, fast network).
- Keyboards used auto-correction in about half of trials (25.0 times in 50). Speech had it 0.6 times [6].
- Time split: user delay after speaking was 31.5 percent of the experiment. Recognition was 22.6 percent [6]. The authors suggest end-of-speech detection to cut the delay.
- Practice: users needed only about 10 practice phrases [6].
- Response limits: 0.1 s feels instant, 1 s keeps the flow of thought, 10 s keeps attention. Show a progress sign beyond about a second and a percent-done display beyond 10 s [13].
- Turn-taking gap about 200 ms across languages, within about 250 ms of a mean [7][14].
- Apple results data: text, alternative interpretations, confidence levels, timing, speaking rate in words per minute, average pause length [4].
- On-device versus server (2019): on-device has no request or length limit and no data use, but fewer languages and often a bit less accuracy. The server mode can fall back to on-device [4].
- Model download: if a language is missing, ask the system to fetch it and show a progress bar [3].
- Superwhisper silence removal is on by default since macOS 2.18.3. A short, focused vocabulary list works better than a long one [10].
- Android 12 and later show a mic or camera icon in the status bar, top-right in immersive mode [9].

## Rules for screen UI (Loupe's reading)
1. Show a live signal that the mic is open and hearing. Check: speak, and within 100 ms a waveform or level moves. Stay silent for a while and it stays flat.
2. Show an unmistakable "recording" state. Check: a person who glances for one second can tell if the mic is on, in any lighting. The cue disappears the moment recording stops.
3. Show rough text fast, then settle it. Check: volatile text appears while the person speaks, in a lighter weight. Final text replaces it without a jump in layout.
4. Make the first correction a tap, not a retype. Check: tapping a word shows alternates or lets you re-speak that word. Fixing one wrong word takes under 3 seconds.
5. Never auto-send. Check: dictated text lands in an editable field and waits for a clear send action, unless the user chose hands-free.
6. Mark low confidence. Check: words under a confidence threshold (for example under 0.5, my example) get a faint underline in the review state, and numbers and names are always reviewable.
7. Support both hold-to-talk and tap-to-toggle. Check: hold starts and release stops. A quick tap toggles. Both work from the same control.
8. Make cancel cheap and distinct from stop. Check: a short recording cancels in one action with no prompt. Only long recordings confirm.
9. Detect the end of speech, but never on the first pause. Check: pause for about 1 second mid-sentence and it keeps listening. A short, visible "still listening" state shows while it waits.
10. Ask for the mic only when the person uses a voice feature. Check: no permission prompt at launch. The custom pre-prompt has one button that opens the system alert.
11. Keep always-listening opt-in, local and visible. Check: a setting says where audio goes. On-device is the default if it can be, and a persistent indicator shows when the mic is open.
12. Stay under 1 second to first feedback. Check: tap to "listening" takes under 0.1 s. Release to first text takes under 1 s, or a "working" state shows.
13. Give silence a rule. Check: a recording with no speech yields "nothing heard", not invented words.
14. Let people see the raw text beside any AI clean-up. Check: a toggle shows what was said against what was made of it.

## Tensions
- Push to talk gives control and privacy. Always listening gives hands-free use, for cooking or driving, which is why NN/g users liked assistants [8]. Pick by context. For a bike with gloves, a physical button may beat a wake word. This is my inference.
- Apple's guidance says make the mic obvious. Dictation tools hide the window ("None" is an option in Superwhisper) when the user knows [10]. Hiding is fine only if a system-level cue stays.
- Speed against accuracy: volatile text shows fast but can change under the reader's eye. Apple handles it with weight, and a calm UI needs to avoid flicker [3].
- On-device versus server: privacy versus accuracy and language range [4].
- Ruan et al. used a quiet lab and a fast network. Their speed and error numbers are an upper bound [6]. NN/g's 2018 users found noise and accents hard [8]. Wind, helmet and engine noise are worse (my inference).
- NN/g's 2018 data (Alexa, Siri) predates newer models. Treat the findings on pauses and punctuation as design risks, not current error rates.
- Google notes that human conversation needs no wake word, but says to rely on user research for this (voice-ui source 1). Real products use a wake word or a button.

## Go deeper
- WWDC25 277, "Bring advanced speech-to-text to your app with SpeechAnalyzer": volatile and finalized text, and a build-along. https://developer.apple.com/videos/play/wwdc2025/277/
- WWDC19 256, "Advances in Speech Recognition": on-device, confidence and voice analytics. https://developer.apple.com/videos/play/wwdc2019/256/
- WWDC20 10676, "Build trust through better privacy": the mic indicator and when to start recording. https://developer.apple.com/videos/play/wwdc2020/10676/
- Ruan et al., "Comparing Speech and Keyboard Text Entry for Short Messages in Two Languages on Touchscreen Phones" (2017). https://arxiv.org/abs/1608.07323
- NN/g, "Intelligent Assistants Have Poor Usability". https://www.nngroup.com/articles/intelligent-assistant-usability/
- Superwhisper docs: recording window and settings. https://superwhisper.com/docs/get-started/interface-rec-window
- Gap: I could not read the classic dictation-correction papers (Karat et al. CHI 1999, Suhm et al. 2001). They are the best next read.

## Sources
1. NN/g, "Intelligent Assistants Have Poor Usability" and "Voice First: The Future of Interaction?". https://www.nngroup.com/articles/intelligent-assistant-usability/ and https://www.nngroup.com/articles/voice-first/. Secondary research reports.
2. Google Conversation design: Learn about conversation. https://developers.google.com/assistant/conversation-design/learn-about-conversation. Official.
3. WWDC25 277, SpeechAnalyzer. https://developer.apple.com/videos/play/wwdc2025/277/. Primary transcript.
4. WWDC19 256, Advances in Speech Recognition. https://developer.apple.com/videos/play/wwdc2019/256/. Primary transcript.
5. WWDC20 10676, Build trust through better privacy. https://developer.apple.com/videos/play/wwdc2020/10676/. Primary transcript.
6. Ruan, Wobbrock, Liou, Ng, Landay, PACM IMWUT 1(4), 2017. https://arxiv.org/abs/1608.07323 (abstract and full text read). Primary paper.
7. Stivers et al., PNAS 2009 (abstract and intro). https://www.ncbi.nlm.nih.gov/pmc/articles/PMC2705608/. Primary paper.
8. NN/g, Intelligent Assistants study (same as 1, sections on dictation, pauses and accents). Secondary.
9. Android Developers, Explain access to sensitive information (indicators). https://developer.android.com/training/permissions/explaining-access. Official.
10. Superwhisper docs: Recording window, Essential settings, Menu bar icon, Gibberish and made-up text. https://superwhisper.com/docs/get-started/interface-rec-window (and sibling .md pages). Vendor documentation.
11. Apple HIG, Privacy. https://developer.apple.com/design/human-interface-guidelines/privacy. Official.
12. Apple HIG, Siri. https://developer.apple.com/design/human-interface-guidelines/siri. Official.
13. NN/g, "Response Times: The 3 Important Limits" (Nielsen, from Usability Engineering 1993). https://www.nngroup.com/articles/response-times-3-important-limits/. Primary.
14. Google conversation design page quoting The Atlantic and The Economist on the 200 ms gap, in source 2. Secondary.
Unverified from general knowledge: the confidence threshold of 0.5 and the 100 ms waveform delay in the rules are my examples, not from a source. Wispr Flow's help centre was fetched but its articles were not read.
