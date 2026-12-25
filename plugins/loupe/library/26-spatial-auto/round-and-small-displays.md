# Round and small displays: Wear OS, Apple Watch, Pebble Time Round
Contents: What it is, History, What the guides believe, How they work, What they refuse, Decisions to study, Techniques and numbers, A derived spec for a round handlebar display, Rules for screen UI, Tensions, Go deeper, Sources.

What it is: the design guidance for glanceable screens on the wrist, with round shapes: Google's Wear OS guide, Apple's watchOS HIG and WWDC talk, and Pebble's round-screen guide. Where: USA, 2015 to now. Why it matters for screen UI: these are the only mature rulebooks for a small round screen. A round handlebar display has the same geometry: clipped corners, a bezel, a few seconds of attention, and a black background.

## History
- Apple introduced Apple Watch in 2015 with an internal "five seconds or less" interaction metric. Mike Stern, UX evangelist, gave the WWDC15 talk "Designing for Apple Watch" [1].
- Pebble Time Round (Chalk platform) was a round Pebble in 2015. It had a 180 by 180 px colour e-paper display at 182 ppi, about 1 in across [14]. It is the clearest early guide for round layouts.
- Wear OS (Google) had round and square screens from 2014. Today's guide asks developers to design for the smallest round screen, 192 dp, and scale up [6][7]. (The 2014 date is general knowledge, unverified.)
- Apple later dropped Glances and put the same idea into complications and widgets (general knowledge, unverified). The HIG for complications now lists sizes per case size [3].

## What the guides believe
- Interactions are short. Apple: about five seconds or less, and many glances a day of under a minute each. Wear OS: "complete tasks within seconds" to avoid arm fatigue [1][2][6].
- Do one or two things, not the full app [6]. "Focus on the essentials" [1].
- Show the most critical information only [1]. More detail is one tap, or a turn of the crown, away.
- The always-on face must stay legible, dim, and quiet. Keep the layout the same when the screen dims. Update rarely, and with small changes [4].
- Physical controls beat touch for actions done without looking: a single-press button for a binary action, such as start and stop [10].
- Design for the smallest screen first, and let bigger screens add, never remove [7][9].
- A black display that matches the black bezel makes the screen look like part of the object [1]. Wear OS requires a black background [11].

## How they work
- Apple Watch: a black bezel, a Digital Crown to scroll and set values, a Taptic Engine for haptic tones, and a Force Touch menu for secondary actions [1].
- Haptics: nine patterns, including notification, up, down, success, failure, start, stop and click. A "click" tick is used only on major dial marks, and haptics must not overlap [1].
- Wear OS has three layout slots in non-scrolling views: top, middle, bottom. Margins are percentages. Top and bottom get extra inner margin for the curve, and the middle uses the full width [9].
- A progress ring on Wear OS leaves a 51 degree gap so there is room for time or a label [12].
- Pebble: menus centre on the selected row, which is given the most room. Text is paged, not scrolled in pixels, because every text row has a different width on a circle [14][13].
- Apple complications have rings and gauges: closed (a share of a whole), open (an arbitrary range, like speed), segmented (rapid changes) [3].

## What they refuse
- Rows or buttons at the edge where the circle cuts them [8][14].
- Fixed pixel margins. They clip on small screens [8][9].
- Thin rings hugging the rim. Pebble says manufacturing variation makes them look off-centre; use thick rings or inset them [14].
- Light or thin lines for glance data. Apple: use at least 2 pt lines [3].
- Colour as the only carrier of meaning, since tinted mode makes everything one colour [3].
- Saturated colours on black, as they vibrate and fail 4.5:1 contrast [11].
- Scrolling text smoothly on a circle. Page it [14].
- Showing less on a bigger screen than on a smaller one [10].
- More than three glyph buttons or two text buttons in a row [5].

## Decisions to study
- Apple's 5 s rule made the New York Times watch app a curated list of top stories, not full articles. "No one in their right mind wants to read a thousand word article on their wrist" [1]. Lesson: cut content to fit the time.
- Apple Always On: when the wrist drops, an interactive element becomes "unavailable", not gone, so the layout stays stable [4]. Lesson: do not rearrange when the state changes.
- Wear OS tiles: the title slot is hidden on the smallest screens so that two-row layouts keep a 48 dp tap target [10]. Lesson: drop labels before shrinking targets.
- Pebble's 2 px margin: the Time Round bezel hides a 2 px border on each side, so give the background to the edge but keep information out of it [14]. Lesson: test the physical bezel, not only the render.
- Wear OS "ongoing activity": a navigation app shows ETA, destination name or mode of navigation in the launcher, and a tile updates no more than once per minute to save power [12].
- The WWDC15 Fitness app orders its list by how often you use each option, and the row with last-run data is taller, so the likely action is large and easy to tap. The goal screen pre-selects the last choice [1].

## Techniques and numbers
- Smallest Wear OS round screen: 192 dp. Breakpoint between small and large: 225 dp [7][9][10]. Minimum tap target: 48 dp [10].
- Apple circular complication images: 42 by 42 pt (40 mm case) up to 50 by 50 pt (45 and 49 mm). Default text is rounded, medium weight, 12 to 14.5 pt. Extra-large circular images: 120 to 143 pt, text 34.5 to 41 pt [3].
- Curved text on a bezel can fill nearly 180 degrees before truncation [3].
- Interaction target: 5 s or less [1]. A full story takes "way more than two to five seconds" to read, so Apple shows only short synopses [1].
- Press and hold on a Wear OS button: 500 ms [10]. Tile updates: at most once a minute [12].
- Contrast: 4.5:1 for body text on any surface on Wear OS dark themes [11].
- Pebble Time Round: 180 by 180 px, 64 colours, about 182 ppi, 2 px bezel margin [14][13].
- Visual angle for glance text (cars and mixed reality): minimum text 0.27 degrees and best 0.40 degrees; symbols 0.69 degrees minimum, 1.43 degrees best; MR comfortable reading 0.6 to 0.75 degrees [15][16].

## A derived spec for a round handlebar display
Everything in this section is my calculation from the numbers above, at an assumed eye distance of 0.6 m. It is not from a source. Test it on a real motorcycle.
- Character height: minimum 2.8 mm (16 arc min), good 4.2 mm (24 arc min), comfortable 6.8 to 7.9 mm (0.65 to 0.75 degrees).
- Symbol height (turn arrow): minimum 7 mm (41 arc min), best 15 mm (85 arc min).
- At 300 ppi: 4.2 mm is about 50 px of cap height; 7 mm is about 83 px; 15 mm is about 177 px.
- Usable area of a circle: the inscribed square is 0.707 of the diameter. A 53 mm round face gives a 37.7 mm square; a 71 mm face gives 50.3 mm.
- Row width on a circle: at height y from centre, width is 2 x sqrt(R squared minus y squared). On a 53 mm face, a row at half the radius is 46 mm wide, and a row at three quarters of the radius is only 35 mm.
- Text fit: at 4.2 mm cap height (about 5.8 mm type size, about 3.4 mm per character), a 53 mm face fits about 16 characters at the centre and 13 at half radius. Use far fewer: Ito's rider study found five letters [see motorcycle-displays].
- Top, middle, bottom: the arrow and distance go in the middle band, where the row is widest. Small labels (road name, ETA) go in the upper and lower bands, short enough for the narrow chord.
- Rim ring: make it thick. Pebble advises against thin rim rings [14], and Apple wants 2 pt or more [3]. At 300 ppi, 1.5 mm is about 18 px. Keep it 2 to 3 mm wide (my choice).
- Contrast: 7:1 for the arrow, 4.5:1 for all other text (Google [11], FHWA [16]). Direct sun is 32,000 to 100,000 lux [17]. Panel glare cuts contrast, so measure the real contrast in sun, not the spec sheet.
- Polarity: use a black background with white and amber items at night. Lab glance tests found dark-on-light text more legible [see automotive-hmi], while car guides want light-on-dark at night. Watches ship dark faces, but they have bright OLED panels. Build both a day and a night theme and test both in sun.
- Assumptions in the text-fit line: cap height is 72% of the type size and a character is 58% of the type size wide. These are typical values for a sans face (my assumption).

## Rules for screen UI (Loupe's reading)
1. Design for the smallest round size first and let larger sizes add detail. Check: the layout works at the smallest supported diameter; a bigger size never shows less.
2. Define margins as a percentage of the diameter, not in pixels. Check: scale the preview 150% and 70%; nothing clips.
3. Put the main item in the middle band and tuck labels into the narrow top and bottom bands. Check: draw the chord width at each row; text fits inside it with a 5% margin.
4. Give every glance screen one purpose and no more than three items. Check: describe the screen in one sentence.
5. Keep the frame the same in every state: dim, error, rerouting. Check: toggling states changes content, not positions.
6. Use thick rim rings and thick strokes. Check: smallest stroke is at least 2 pt or 1.5 mm at the real size.
7. Never use colour alone. Check: view the screen in greyscale; the status is still clear.
8. Make binary actions physical: one button, one action. Check: the main action works without looking, in gloves.
9. Update the display rarely and slowly when nothing urgent happens. Check: count changes per minute at cruise; aim for few.
10. Page text, never scroll it. Check: any text longer than one screen moves in whole pages.
11. Give every size a minimum 48 dp (about 7.5 mm) target, and for gloves use 15 mm or more (a working figure, not from a source). Check: measure with a ruler on the real bezel.

## Tensions
- Apple's "five seconds" is for reading a watch while standing. Riding needs a rider's glance, 1 to 2 s [see motorcycle-displays]. Take the "cut content" lesson, not the time budget.
- Pebble and Wear OS target e-paper or small OLED faces with low brightness. A handlebar unit sits in direct sun. The guides do not cover sunlight.
- Wear OS wants a black background. Black on a bright LCD in the sun can still reflect. The ambient contrast ratio, not the black level, decides (general knowledge, unverified).
- Edge hugging (progress rings at the rim) looks beautiful and uses space well, but depends on mechanical tolerance [14]. Apple's bezel is black and flush [1]; a CNC unibody bezel is not.
- Apple and Google put time in the top slot. A navigation display may reserve the top for the next turn instead.

## Go deeper
- WWDC15 802, Designing for Apple Watch (Mike Stern): the five-second idea and what to cut. https://developer.apple.com/videos/play/wwdc2015/802/
- Apple HIG, Complications: ring, gauge and size tables. https://developer.apple.com/design/human-interface-guidelines/complications
- Android Developers, Wear OS design principles, screen sizes and non-scrolling layouts. https://developer.android.com/design/ui/wear/guides/foundations/design-principles
- Pebble (Rebble archive), Round App Design: the 2 px margin and the thick ring advice. https://developer.rebble.io/guides/design-and-interaction/in-the-round/
- Apple HIG, Always On. https://developer.apple.com/design/human-interface-guidelines/always-on

## Sources
1. WWDC15 802, Designing for Apple Watch (Mike Stern), full transcript. Primary. https://developer.apple.com/videos/play/wwdc2015/802/
2. Apple HIG, Designing for watchOS. Primary. https://developer.apple.com/design/human-interface-guidelines/designing-for-watchos
3. Apple HIG, Complications (sizes, rings, line width, tinted mode). Primary. https://developer.apple.com/design/human-interface-guidelines/complications
4. Apple HIG, Always On. Primary. https://developer.apple.com/design/human-interface-guidelines/always-on
5. Apple HIG, Layout (watchOS section). Primary. https://developer.apple.com/design/human-interface-guidelines/layout
6. Android Developers, Wear OS design principles. Primary. https://developer.android.com/design/ui/wear/guides/foundations/design-principles
7. Android Developers, Wear OS screen sizes. Primary. https://developer.android.com/design/ui/wear/guides/m2-5/foundations/screen-sizes
8. Android Developers, Wear OS clipping and truncation. Primary. https://developer.android.com/design/ui/wear/guides/m2-5/behaviors-and-patterns/clipping
9. Android Developers, Wear OS non-scrolling app layouts. Primary. https://developer.android.com/design/ui/wear/guides/foundations/common-layouts/apps-non-scrolling
10. Android Developers, Wear OS tiles layout, and physical buttons. Primary. https://developer.android.com/design/ui/wear/guides/foundations/common-layouts/tiles and https://developer.android.com/design/ui/wear/guides/m2-5/behaviors-and-patterns/physical-buttons
11. Android Developers, Wear OS colour (dark theme, 4.5:1). Primary. https://developer.android.com/design/ui/wear/guides/m2-5/styles/color
12. Android Developers, Wear OS ongoing activities, and progress indicator. Primary. https://developer.android.com/design/ui/wear/guides/m2-5/behaviors-and-patterns/ongoing-activities
13. Pebble (Rebble archive), Round App UI (developer guide). Primary. https://developer.rebble.io/guides/user-interfaces/round-app-ui/
14. Pebble (Rebble archive), Round App Design (in the round); Wikipedia, Pebble Time (Time Round specs, secondary). https://developer.rebble.io/guides/design-and-interaction/in-the-round/
15. Microsoft Learn, Typography (mixed reality), visual-angle table. Primary. https://learn.microsoft.com/en-us/windows/mixed-reality/design/typography
16. Campbell et al. (2004), FHWA-RD-03-065, In-vehicle display icons, Volume I (visual angle and contrast). Primary. https://ntlrepository.blob.core.windows.net/lib/66000/66300/66306/FHWA-RD-03-065.pdf
17. Wikipedia, Lux (illuminance table). Secondary. https://en.wikipedia.org/wiki/Lux
