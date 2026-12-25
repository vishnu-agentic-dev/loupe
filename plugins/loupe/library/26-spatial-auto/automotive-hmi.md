# Automotive HMI: glance limits, legibility and physical buttons
Contents: What it is, History, What it believes, How it works, What it refuses, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.

What it is: the rules, studies and ratings that govern screens and controls in cars: NHTSA visual-manual guidelines (USA, 2013), ISO 15008 (legibility), Euro NCAP's 2026 control rules, and the guides from Google and Apple. Where: USA and Europe, 1980s to now. Why it matters for screen UI: this is where the hard numbers on glance time, response time and legibility come from. A handlebar display inherits all of them, and the rider has less margin than a driver.

## History
- Naturalistic driving studies filmed real drivers. The 100-Car study (Klauer, Dingus and others, 2006) tied long glances and visual-manual tasks to crashes and near-crashes [1].
- In April 2013 NHTSA issued voluntary Phase 1 guidelines for in-vehicle devices. They apply to visual-manual tasks only. Phase 3 was to cover voice [1].
- NHTSA chose guidelines, not a binding standard, because research was thin and technology changed fast [1].
- The 2013 text uses ISO 15008:2003 for text legibility and ISO 16673:2007 for the occlusion test [1]. I could not read the ISO standards (paywall).
- Google and Apple later wrote their own driving guides (Android Auto and Automotive OS; CarPlay) that repeat the 2 s and 0.25 s numbers [4][6].
- From 2026 Euro NCAP adds HMI assessment to its "Safe Driving" stage, including buttons for commonly used functions [2].

## What it believes
- The eyes should usually be on the road. At least one hand should stay on the wheel. Any task must be interruptible at once, and the driver, not the device, sets the pace [1].
- Distraction must not exceed that of a baseline task, manual radio tuning [1].
- Displays must be easy to see, with content easy to discern [1].
- Risk follows visual-manual tasks most. Talking to passengers or on hands-free phone showed a protective effect in the 100-Car odds ratios [1].
- One long glance is the key risk. More than 2 s away from the road in a 6 s window raises risk a lot [1][12].
- Touchscreens cost more glances than physical controls for multi-step driving tasks [10][11].
- Type and layout are safety tools, not style. A better typeface can cut glance time [7].

## How it works
- NHTSA test method A: 24 test drivers (6 in each of four age bands, 12 men and 12 women) do the task in a driving simulator. An eye tracker or video measures each glance [1].
- A task passes if, for at least 21 of 24 people: no more than 15% of glances are over 2.0 s; the mean glance is 2.0 s or less; and the sum of glances is 12.0 s or less [1].
- Test method B is occlusion: the screen is visible in 1.5 s windows. The task must finish within a total of 12 s of open time [1].
- The 12 s figure comes from the 85th percentile of radio-tuning data (12.33 s from Dingus and Rockwell data, rounded to the nearest 1.5 s) and matches NHTSA's own radio test [1].
- Tasks that fail must be locked out while driving [1].

## What it refuses
- Manual text entry and reading of long text while driving. NHTSA lists book, web, social and message text as "per se" lock-outs [1].
- Video, and photographic or graphic images, with narrow exceptions (rear camera at low speed, and 2D maps) [1].
- On the map: "informational detail not critical to navigation, such as photorealistic images, satellite images, or three-dimensional images is not recommended" [1].
- Auto-scrolling text, video and animation unrelated to driving [4].
- Dynamic non-safety information that the driver cannot dim or hide [1].
- Drivers who cannot interrupt a task or who lose their input when time runs out (except for low-priority states that need four presses or fewer to return) [1].

## Decisions to study
- The long-glance criterion. The car makers' Alliance guidelines had no limit on long glances. NHTSA added one: on the share of glances over 2.0 s (15%). Expert Richard Young argued that a task could still hide one 3 to 6 s glance. NHTSA agreed that its limit "does not completely resolve this issue" [1]. Lesson: averages hide the worst glance, so test the worst glance too.
- The proposal had a 9 s occlusion total. The final rule uses 12 s, to match the eyes-off-road figure from radio-tuning data [1].
- Map exemption with limits: nav maps are allowed, but decoration is not [1]. Lesson: every extra visual in a nav view must serve the route.
- Display location: downward angle at the centre of the display must stay under 30 degrees from the eye point (for normal eye heights up to 1700 mm). Important displays should sit "as close as practicable to a driver's forward line of sight" [1]. Lesson: placement beats pixels.
- Euro NCAP rewards buttons for common functions [2]. Lesson: some actions belong to the hand, not the eye.
- Typeface test: a humanist face (menu text) cut total glance time by 10.6% among men, and errors by 3.1% for both sexes, compared with a square grotesque [7].
- Layout change test: swapping two touchscreen controls raised long glances to the screen for the next task [10]. Lesson: never move a control that people use without looking.

## Techniques and numbers
- Single glance 2.0 s, total 12.0 s, occlusion window 1.5 s [1].
- Response time: best practice under 0.25 s after the input ends. Show a clear "working" signal if over 2.0 s [1][4].
- Down angle: 30 degrees at the display centre for eye heights up to 1700 mm [1].
- Lateral: place driving-relevant displays "as close as practicable" to the forward line of sight [1].
- Risk odds ratios: from 0.4 (protective) to 23.2 for the worst secondary task in 100-Car data [1].
- Text: a driver needs to read a screen in 2 s [4]. Primary text 32 dp, secondary 24 dp, at most 120 characters (Latin script), contrast at least 4.5:1, touch targets at least 76 by 76 dp, with 23 dp between targets [5]. Night content should use light-on-dark [5].
- Icon and text size by visual angle [8]: symbols 0.69 degrees minimum (41 arc min) and 1.43 degrees best (85 arc min). Text labels 0.27 degrees minimum (16 arc min) and 0.40 degrees best (24 arc min). Symbol contrast 3:1 minimum and 7:1 preferred. Avoid highly saturated blue near 450 nm. Labels of two or three words.
- Typeface: humanist letterforms gave faster glance reading. In a glance test, dark-on-light text beat light-on-dark under the lab lights used [7][9].
- Phone systems: touch use of Android Auto and Apple CarPlay failed NHTSA criteria in most tasks in a TRL simulator study (20 users per system); voice use passed [11].
- Young drivers: a single glance over 2 s gave an odds ratio of 3.8 for crash or near crash [12].
- Apple CarPlay: put the most important content in the upper half of the screen, test colour in a real car at several times of day, and never require the phone [6].

## Rules for screen UI (Loupe's reading)
1. Design every driving screen to be read in under 2 s. Check: show it to 10 people for 2 s; at least 9 can say the main thing (my test, unverified).
2. Cap each glance at 2 s and the sum at 12 s for any complete task. Check: record the task with an eye tracker or an occlusion rig (1.5 s windows).
3. Respond within 0.25 s, and show progress if it takes more than 2 s. Check: measure from finger lift to visible change on the real device.
4. Keep primary text at least 0.4 degrees and never under 0.27 degrees of visual angle. Check: convert mm to degrees at the mount distance.
5. Keep contrast at 4.5:1 or higher, and symbols at 3:1 or higher (7:1 for important ones). Check: measure with a contrast tool in daylight photos as well as in the design file.
6. Allow no more than three words in a label and 120 characters in any text item. Check: count them.
7. Do not scroll, animate or autoplay anything that is not the route. Check: search the build for timers and loops on non-nav screens.
8. Keep one-press physical controls for time-critical actions (turn, hazard, wake, mute, back). Check: each of those works with one press, with gloves, without looking.
9. Never move a control after an update. Check: the layout diff between versions shows no position change for frequently used controls.
10. Dim or hide non-driving information in motion. Check: a settings or menu screen shows a locked state above a set speed.
11. Choose a humanist sans for glance text, and test it. Check: A/B glance legibility on the real display (method in [9]).

## Tensions
- Dark-on-light text is more legible in a lab glance test [7], but Google requires light-on-dark at night to avoid dazzle [5]. Use an automatic day and night mode and test both.
- The 2 s and 12 s numbers are a convention built on radio-tuning data, not a physical law. Critics wanted a worst-glance limit [1].
- NHTSA allows 2D nav maps, but its limits were set for cars. A rider has more risk per glance than a driver, so use stricter numbers (see motorcycle-displays).
- Euro NCAP says "commonly used functions" without a list in the press text I read [2]. A summary on Wikipedia says "time-critical tasks" and keeps touch for non-critical tasks [3]. I could not confirm the exact list. Treat that as unverified.
- Physical buttons are not always better. Buttons add cost, wear and sealing risk. The evidence supports them for tasks that need more than one press [10].
- The ISO 15008 text is paywalled, so the legibility numbers here come from an FHWA report [8] and from NHTSA's reference to the standard [1].

## Go deeper
- NHTSA, Visual-Manual Driver Distraction Guidelines, Federal Register 78 FR 24818: the full reasoning and test text. https://www.govinfo.gov/content/pkg/FR-2013-04-26/html/2013-09883.htm
- Google, Design for Driving, interaction principles and visual principles: short, numeric, free. https://developers.google.com/cars/design/design-foundations/interaction-principles
- Campbell, Richman, Carney (FHWA, 2004), In-Vehicle Display Icons and Other Information Elements: Volume I guidelines. http://ntlsearch.bts.gov/ntl/md.do?id=66306
- Reimer et al., typeface and glance time (Ergonomics, 2014). https://doi.org/10.1080/00140139.2014.940000
- DeGuzman et al., touchscreen vs physical controls (Transportation Research Part F, 2026). https://doi.org/10.1016/j.trf.2026.103775

## Sources
1. NHTSA, Visual-Manual NHTSA Driver Distraction Guidelines for In-Vehicle Electronic Devices, Federal Register 26 Apr 2013, full text (read the summary, the principles, the device recommendations V.A to V.N, the acceptance criteria and key parts of the rationale). Primary. https://www.govinfo.gov/content/pkg/FR-2013-04-26/html/2013-09883.htm
2. Euro NCAP, "Euro NCAP announces 2026 protocol changes to tackle modern driving risks", 26 Nov 2025. Primary. https://www.euroncap.com/press-media/euro-ncap-announces-2026-protocol-changes-to-tackle-modern-driving-risks/
3. Wikipedia, Euro NCAP (used only for the "time-critical tasks" summary and its references). Secondary. https://en.wikipedia.org/wiki/Euro_NCAP
4. Google, Design for Driving: Interaction principles. Primary. https://developers.google.com/cars/design/design-foundations/interaction-principles
5. Google, Design for Driving: Visual principles. Primary. https://developers.google.com/cars/design/design-foundations/visual-principles
6. Apple HIG, CarPlay. Primary. https://developer.apple.com/design/human-interface-guidelines/carplay
7. Reimer et al. (2014), Assessing the impact of typeface design in a text-rich automotive user interface; Dobres et al. (2016), glance legibility by age, typeface, size and polarity. Abstracts only, via Europe PMC (PMID 25075429, 26727912). Primary (research abstracts). https://europepmc.org/article/MED/25075429 and https://europepmc.org/article/MED/26727912
8. Campbell, Richman, Carney (2004), FHWA-RD-03-065, Volume I Guidelines. Read the icon-size and contrast guidelines (PDF text). Primary. https://ntlrepository.blob.core.windows.net/lib/66000/66300/66306/FHWA-RD-03-065.pdf
9. Sawyer, Dobres, Chahine, Reimer (2020), The great typography bake-off. Abstract only (Europe PMC, PMID 32089101). Primary (abstract). https://europepmc.org/article/MED/32089101
10. DeGuzman, Ayas, Harbluk (2026), A safety comparison of touchscreen and physical controls for driving-related tasks. Abstract only (OpenAlex). Primary (abstract). https://doi.org/10.1016/j.trf.2026.103775
11. Ramnath, Kinnear, Chowdhury (2020), Interacting with Android Auto and Apple CarPlay when driving (TRL). Abstract only. Primary (abstract). https://doi.org/10.58446/sjxj5756
12. Simons-Morton et al. (2014), Keep your eyes on the road (young drivers, 2 s odds ratio 3.8); Seppelt et al. (2017), on-road versus off-road glance metrics in 100-Car; Bargman et al. (2015), glance behaviour and crash risk in SHRP2. Abstracts only. Primary (abstracts). https://doi.org/10.1016/j.jadohealth.2013.11.021
