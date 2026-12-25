# Amber Case
Contents: Life and influences, What they believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.
Who: American designer, researcher and "cyborg anthropologist" who turned Mark Weiser's 1990s calm technology papers into eight design principles, a pattern set and, in 2024, a product certification. Where: Portland, Oregon and the USA, 2007 to now. Why they matter for screen UI: she gives a concrete test for when a screen may ask for attention, and a ladder of quieter ways to say the same thing. This fits a glanceable display more than any other field in the library.

## Life and influences
- Born about 1986 in Portland. BA in sociology at Lewis & Clark College (2008). Her thesis was about the social effects of the new iPhone [14].
- In 2007, while writing that thesis, she found a small set of Xerox PARC papers from the 1990s on ubiquitous computing and calm technology. She asked why so few people knew them [2][11].
- Mark Weiser (PARC chief technologist, died 1999) and John Seely Brown coined "calm technology" in 1995. Case names Weiser, Brown and the artist-researcher Rich Gold as the three she wants to carry forward [2]. See also 02-hci-science/mark-weiser.
- She gave the TED talk "We Are All Cyborgs Now" in 2010 [10], started lecturing on calm technology that year and made the principles. The principles site came later (2014) [11].
- Books: Calm Technology: Principles and Patterns for Non-Intrusive Design (2014 self-published, 2015 O'Reilly), Designing with Sound (2018), A Kids Book About Technology (listed as 2025), An Illustrated Dictionary of Cyborg Anthropology (the date is unclear on the page) [2][11].
- Co-founded Geoloqi (2010, bought by Esri in 2012). National Geographic Emerging Explorer (2012) [14]. Research Director at the Metagovernance Project from 2023 [11].
- In May 2024 she launched the Calm Tech Institute and Calm Tech Certified, a product standard [2][12][13].

## What they believed
1. The scarce thing is attention, not information. The opening question on her site: what is necessary and what is not? [1]
2. A person's main task should be "being human", not computing. Give people what they need to solve the problem "and nothing more" [1].
3. Technology can move between the edge and the centre of attention. The edge (periphery) informs without a load; the centre is for acting. This is Weiser's core idea [1][5].
4. Machines should not act like humans and humans should not act like machines. Use each for what it does best [1].
5. Calm is not silence. A calm product "matches its level of intrusion with the importance of the message" [3]. A smoke alarm may shout. A kettle may sing once.
6. A product must keep working when it fails. It should drop to a usable state, not break [1].
7. Minimum technology wins: slim the feature set to what the product must do and no more [1].
8. Technology needs time to enter society. Respect social norms and add features slowly [1].
9. Her 2010 TED talk frames people as a "screen-staring, button-clicking" new kind of human (TED's summary [10]). The claim that she fears a loss of time for reflection and long-term planning is unverified: the full transcript did not load.
10. Most of the ideas are Weiser's. Her own work is the translation into numbered principles, patterns and a scoring method [2].

## How they worked
- Started from archive research (PARC papers), then added modern cases: Roomba, Sleep Cycle, smart badges, plane lavatory signs [1][2].
- Wrote the book as principles plus "patterns" (the calm communication types below) so teams can pick one in a design review [1].
- Made seven teaching exercises. Each asks a team to redesign a daily object with one constraint, for example an alarm clock that wakes one person in the bed and not the other, or a device with a one-year battery [3].
- Every exercise ends with the same questions on attention, environment and information (what is stored, what happens when data is missing) [3].
- Moved from talks to a standard when companies liked the ideas but did not change products. Her words in IEEE: a standard is a good way to reward the behaviour [13].

## What they refused
- The screen as the default channel. "Technology can communicate, but doesn't need to speak": ask whether voice is needed or another method will do [1].
- Pop-ups as a habit. Use them only for deleting important content, an emergency, or a stream the person chose [1].
- Quiet fixes that raise harm. In her fridge exercise, a louder tone to stop snacking fails: it shames the user, fails in edge cases (a diabetic guest) and may worsen the problem [3].
- Constant charging. Charging "detracts from calmness"; a dead phone when lost causes panic [3].
- Treating wearables as calm just because they are worn. A critic she lists says wearables bring "a flashback to your worst Tamagotchi nightmare" (a press quote on her page, not her own words) [4].

## Decisions to study
- Dangling String (Natalie Jeremijenko, PARC): an 8-foot plastic cord on a small motor wired to the network. Busy network: it whirls and makes noise. Quiet network: a twitch every few seconds. It uses no screen and no software. It shows network state in the periphery [5].
- Inner office windows (Weiser): a glass wall to the hall shows who is busy without an interruption. The person controls what moves to the centre. Contrast with the open office, which pushes too much to the centre [5].
- Roomba: no speech, only tones. Happy chirp when done, low tone when stuck, two status lights as backup. No translation needed [1].
- Sleep Cycle: wakes you in a light-sleep phase with a soft sound or a buzz under the pillow, so a partner stays asleep [1].
- Calm Tech Certified products: reMarkable Paper Pro (no app store, no browser, no widgets, not even a clock), mui Board Gen 2 (wood that lights up when touched), Airthings View Plus, Daylight Computer, Unpluq [13].

## Techniques and numbers
- Eight principles [1][11]: least attention; inform and create calm; use the periphery; amplify the best of tech and of humans; communicate without speaking; work when it fails; minimum tech; respect social norms.
- Eight communication patterns [1]: haptic alert, trend graph, status light, status tone, status shout (loud, rare), pop-up, timed trigger, delay.
- Delay pattern: pause on a change of state. Example: music stops when headphones disconnect [1].
- Status light: a weather light is calmer than a weather alert that calls for attention [1].
- Ambient ramp (exercise 6): a sudden status change is jarring. A bus light grows brighter as the bus comes, holds steady while it stops, then fades as it leaves [3].
- Haptics: touch has high resolution and needs no eyes or ears. But in the one-year battery exercise she calls haptics "too power-hungry" [1][3].
- One-year battery test: pick one phone app, build a device with no colour display that lasts about a year, and design the battery indicator so it does not drain the battery [3].
- Certification: 81 points in six categories (attention, periphery, durability, light, sound, materials). It asks for consistent icons and font typography, all but the most crucial notifications off by default, and a booklet of replacement parts. The full spec was not public in January 2025 [12][13].
- Trend graph: show slow data in a small, elegant view. "Elegance is about information and comprehension, not just visual appearance" [1].

## Rules for screen UI (Loupe's reading)
1. Silent by default. Rule: only safety events, destructive confirmations and streams the user chose may interrupt. Check: list every notification; each is critical or opt-in, and the rest are off on first run.
2. Give the state a glance form. Rule: show the main state as one colour, shape or position, not a sentence. Check: show the screen for one second at arm's length; the viewer names the state.
3. Match intrusion to importance. Rule: use a ladder: quiet light or number, then tone or haptic, then banner, then alarm. Check: map each alert to a rung; no more than one rung is "alarm", and it is used for danger only.
4. No modal pop-up for information. Check: search the flows for modals; each one confirms a destructive act or reports an emergency.
5. Fail to a usable state. Rule: show the last known value with its age, never a blank or a spinner without end. Check: turn off the network; the main screen still shows data plus "updated 4 min ago".
6. Change by easing, not by jump. Rule: move colour, brightness or size gradually when state changes without a user action. Check: record the screen; no abrupt full-screen change except for an alarm.
7. Pick the quietest channel that works. Rule: before text or voice, ask if light, tone, haptic or icon is enough. Check: for each message, write down the non-verbal option and the reason it was rejected.
8. Let the user pull from edge to centre. Rule: every glance item opens to detail in one action and returns to glance. Check: from the glance view, detail is one tap away; one back action returns.
9. Remove until it breaks. Check: remove each feature in a test build; if the main task still works, cut it.
10. Pause before consequence. Rule: pause or ask when a state change could surprise (device disconnects, user leaves). Check: unplug or disconnect during use; the product pauses and says why.
11. Add features slowly. Check: one new interaction per release, and it reuses a familiar gesture.
12. Offer a quiet mode for shared space. Check: a haptic-only or visual-only option exists for bed, meeting and car.

## Tensions
- Weiser (written 1993, printed 1994) argued that interfaces should not be attractive: "Attractiveness is the opposite of invisible" [7]. This clashes with the canon's love of finish (Ive, Rams) and with delight. A beautiful screen draws the eye, which is the thing calm tech tries to spend carefully. Resolve it by letting beauty live in the centre state and stay out of the periphery.
- Weiser also said "not all technology need be calm"; a calm video game would get little use [5]. Calm is a goal per product, not for all.
- Periphery needs learning. A light or tone has to be learned, and Norman's visible-signifier rules (see 02 and canon) ask for labels. Calm tech trades discoverability for low load. Add a first-run legend.
- Colour-only status fails for colour-blind users and in sunlight. Case's pages do not discuss this (my reading, unverified); pair colour with shape or position.
- The certification is a paid, commercial programme run by Case's own institute, and its 81-point spec was not public in 2025 [12][13]. Treat the principles as free, the badge as marketing.
- Her book and site lean on tones and lights. On a screen-only product, the periphery is a layout question (position, size, contrast), which she covers less.

## Go deeper
- calmtech.com/papers/designing-calm-technology.html: Weiser and Brown (1995). Short, and the source of "periphery", "locatedness" and "three signs". https://calmtech.com/papers/designing-calm-technology.html
- calmtech.com/papers/the-world-is-not-a-desktop.html: Weiser (1993). Why intelligent agents, VR and voice all fail the "invisible tool" test. https://calmtech.com/papers/the-world-is-not-a-desktop.html
- calmtech.com/exercises.html: seven design exercises with edge cases. Good as a review checklist. https://calmtech.com/exercises.html
- TED 2010, "We Are All Cyborgs Now": 9 minutes, her starting view. https://www.ted.com/talks/amber_case_we_are_all_cyborgs_now
- Calm Tech Institute principles: the current eight-line version. https://www.calmtech.institute/calm-tech-principles
- Book (O'Reilly, 2015): not read; behind a paywall here. Buy it for the full pattern chapters.

## Sources
1. calmtech.com home, "Principles of Calm Technology" and "Calm Communication" patterns. https://calmtech.com/ (primary)
2. calmtech.com About. https://calmtech.com/about (primary)
3. calmtech.com Exercises in Calm Technology (companion to her book). https://calmtech.com/exercises.html (primary)
4. calmtech.com Papers list and Press page. https://calmtech.com/papers.html, https://calmtech.com/press.html (primary, a list)
5. Weiser and Brown, "Designing Calm Technology", 21 Dec 1995. https://calmtech.com/papers/designing-calm-technology.html (primary, Weiser)
6. Weiser and Brown, "The Coming Age of Calm Technology", 1996. https://calmtech.com/papers/coming-age-calm-technology.html (primary, Weiser)
7. Weiser, "The World Is Not a Desktop", ACM Interactions, written Nov 1993, printed Jan 1994. https://calmtech.com/papers/the-world-is-not-a-desktop.html (primary, Weiser)
8. Weiser, "The Technologist's Responsibilities and Social Change", 1995. https://calmtech.com/papers/technologists-responsibilities-and-social-change.html (primary, Weiser)
9. Weiser, "The Computer for the 21st Century", 1991 (read in part: tabs, pads, boards and "invisible" sections). https://calmtech.com/papers/computer-for-the-21st-century.html (primary, Weiser)
10. Case, TED talk "We Are All Cyborgs Now", TEDWomen, Dec 2010. Only the TED summary page was read; the transcript did not load. https://www.ted.com/talks/amber_case_we_are_all_cyborgs_now/transcript (secondary, summary)
11. Calm Tech Institute, Principles page and history. https://www.calmtech.institute/calm-tech-principles (primary)
12. Calm Tech Institute, certification page and home. https://www.calmtech.institute/calm-tech-certified (primary)
13. Matthew S. Smith, "Calm Tech Certification Rewards Less Distracting Tech", IEEE Spectrum, 21 Jan 2025. https://spectrum.ieee.org/calm-tech (secondary, with Case quotes)
14. Wikipedia, Amber Case, for birth year, thesis and Geoloqi dates only. https://en.wikipedia.org/wiki/Amber_Case (secondary)
