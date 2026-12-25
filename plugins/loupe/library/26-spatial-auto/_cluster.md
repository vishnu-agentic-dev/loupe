# Spatial, automotive, wearables and glanceable UI
Covers:
- visionos-spatial.md: Apple visionOS (WWDC23 10072, 10073, 10076, 10078 and the HIG). Strong: four full transcripts and three HIG pages.
- xr-design.md: Microsoft mixed reality and Meta Horizon OS comfort rules. Medium: two full Meta pages and full Microsoft comfort and typography pages, but two Microsoft pages read in part.
- automotive-hmi.md: NHTSA 2013 guidelines, Google and Apple driving guides, FHWA icon report, Euro NCAP. Strong on NHTSA and Google. ISO 15008 is paywalled and the Euro NCAP button list is not confirmed.
- motorcycle-displays.md: rider glance research and product practice. Medium to thin. One full paper (Grahn and Kujala 2018) and many abstracts. No vendor spec pages for Garmin zumo, TomTom Rider or Beeline.
- round-and-small-displays.md: Wear OS, Apple Watch (WWDC15 802, HIG), Pebble Time Round. Strong, and it holds a derived spec for a round handlebar display.
- turn-by-turn-navigation.md: Mapbox, Valhalla, Google tbt feed, Ferrostar, UMTRI timing study. Medium to strong on data models, thin on Apple Maps UI and on lane-guidance visuals.

## Ideas the field shares
- The eyes belong on the task. Every screen is a cost taken from the road or the room. (NHTSA, Apple vision team, Meta, Microsoft.)
- Limit by time: a glance is 2 s at most, a whole task 12 s at most. (NHTSA 2013; Google Design for Driving.)
- Test the worst glance, not only the mean. (NHTSA, with Richard Young's critique; Kujala's green and red glance method.)
- Define size as visual angle, then convert to mm or pt at the real distance. (Microsoft Typography, FHWA 2004, Meta angular scaling, Apple dynamic scale.)
- A target is size plus space. (Apple: 60 pt; Google: 76 dp with 23 dp gaps; Wear OS: 48 dp.)
- Put the key item in the centre, slightly below the line of sight. (Apple, Microsoft, Meta, NHTSA 30 degree down limit.)
- Never lock a moving UI rigidly to the eye. Lock it to the world or the machine, or follow slowly. (Microsoft, Meta, Apple.)
- Cut content to fit the time. A short list beats a full article on a wrist. (Apple Watch, Wear OS, Google tbt feed.)
- Keep the frame stable in every state: dim, error, rerouting. (Apple Always On, Wear OS layout slots, Google Stopped state.)
- Controls you use without looking should be physical. (Euro NCAP 2026, DeGuzman 2026, Apple Watch button, Grahn and Kujala handlebar controller.)
- Use a second channel for the same cue: voice, tone or vibration. (Jensen 2010, Boldt 2017, Zhu 2025.)
- Design for the smallest size first and let larger sizes add. (Wear OS, Pebble.)

## Main disagreements
- Dark text on light or light on dark. A lab glance study found dark-on-light more legible. Google and Apple want light-on-dark at night. A sunlit bike needs both modes and a test.
- Map or arrow. NHTSA allows 2D maps. Beeline and Google's map-free feed point to arrow only. Map helps riders with strong spatial skills; most others do better with the arrow.
- Early or late prompts. Early gives time to change lane, but riders forget. UMTRI shows wide spread; no single setting fits all.
- Glance budget by context. Apple Watch allows about 5 s. Cars allow 2 s. Riders, by my reasoning, should use about 1 s.
- Flat screen or optics. Mixed reality distance rules (1.25 m and more) come from vergence-accommodation conflict. A flat handlebar display has none. Only the angle rules carry over.
- Glass and blur (Apple) against flat and plain (Rams, canon). In sun on a bike, plain probably wins (inference).
- Short, frequent glances or long, rare ones. A helmet HUD gave more but shorter glances, with the same total time.

## The 10 strongest rules for screen UI
1. One glance, one idea: an arrow, a distance, at most one short word. Check: five people name the next turn after a 1 s view.
2. Single glance 2 s or less; mean 1 s or less for a rider; whole task 12 s or less. Check: record with an eye tracker or an occlusion rig with 1.5 s windows, and report the mean and the 85th percentile.
3. Specify size as visual angle. Text: 0.27 degrees minimum, 0.40 best. Symbols: 0.69 degrees minimum, 1.43 best. Check: at 0.6 m, text is 2.8 mm minimum and 4.2 mm best; the arrow is 7 mm minimum and 15 mm best.
4. Time prompts by lead time with a distance floor and ceiling. Check: log the prompt distance at 30, 60 and 100 km/h; lead time stays at about 6 to 10 s.
5. Never require touch while riding. Check: each ride action works with one button press, with gloves, without looking.
6. Contrast 4.5:1 for text, 7:1 for the arrow, measured in sun. Check: photograph the real unit in daylight and measure.
7. Make a target of size plus space and round its shape. Check: write "visible size + margin = total" for each control.
8. Design margins as a share of the diameter, and put the main item in the middle band of the circle. Check: scale the preview to 70% and 150%; nothing clips, and the chord width fits each row.
9. Keep the layout the same in every state. Check: toggle dim, rerouting and GPS lost; content changes and positions do not.
10. Clear a wrong display. Check: cut the GPS; a stopped state shows in a few seconds and no old arrow stays.

## Techniques and numbers worth adopting
- NHTSA pass test: 24 people, at least 21 pass; no more than 15% of glances over 2 s; mean 2 s or less; sum 12 s or less. 
- Kujala glance test: green glance at or under the median occlusion distance, red over the 85th percentile; pass is 68% green or more and 6% red or less.
- Response under 0.25 s; show progress if the wait is over 2 s.
- Display down-angle 30 degrees at most at the centre; as near the forward line of sight as possible.
- Blind distance per second: 8 m at 30 km/h, 14 m at 50, 22 m at 80, 28 m at 100 (my calculation).
- Prompt lead time: 137 m at 64 km/h is 7.7 s (UMTRI); 55 m at 30 km/h is 6.6 s (Keio rider study). Suggested bike scheme: far about 15 s, main 6 to 8 s, final 2 to 3 s (my inference).
- Wear OS: design for the 192 dp round screen first; margins in percent; 48 dp targets; black background; 4.5:1 contrast.
- Apple Watch: about 5 s interactions; lines of 2 pt or more; do not use colour alone.
- Pebble Time Round: 2 px bezel loss; thick rings or inset ones; page text, never scroll.
- Round geometry (my calculation, not from a source): the inscribed square is 0.707 of the diameter; row width is 2 x sqrt(R squared minus y squared).
- Apple 60 pt target; 4 pt hover gap; weight before size on varied backgrounds.
- Microsoft gaze zones: rest 10 to 20 degrees below the horizon; avoid more than 10 degrees above and 60 below.
- Nine haptic patterns on Apple Watch, with no overlap; one tick on major marks only.

## What is new compared with the canon
- Hard numbers. The canon gives principles (Rams, Tufte, Norman). This field gives limits that a test can pass or fail: 2 s, 12 s, 0.25 s, degrees, dp.
- The user is busy and the body is part of the interface: neck angle, hands, gloves, vibration, a helmet. The canon mostly assumes a seated reader.
- Safety as a design constraint. "Less but better" becomes a pass or fail, not a taste. This supports Rams strongly for a rider screen.
- Measurement by glance, not by opinion. Occlusion and green and red glance tests are a method the canon lacks.
- Disagrees with the canon on: decoration for legibility (Apple's glass and vibrancy), and on text: a rider display may need heavier weight and bigger type than a calm minimal look would choose first.
- Physical controls: Euro NCAP's return of buttons backs Raskin and Norman on knowing the hand and mode, and counters the all-touch move in modern UI.
- Timing as data. Prompt time, rerouting state and step advance are design objects, not engineering details.

## Best sources to go deeper
- NHTSA, Visual-Manual Driver Distraction Guidelines (78 FR 24818): the full reasoning. https://www.govinfo.gov/content/pkg/FR-2013-04-26/html/2013-09883.htm
- Grahn and Kujala (2018), helmet HUD against phone: the only full rider-style glance study I read. https://doi.org/10.1145/3275116.3275134
- WWDC15 802, Designing for Apple Watch. https://developer.apple.com/videos/play/wwdc2015/802/
- WWDC23 10073 and 10078: target and comfort rules. https://developer.apple.com/videos/play/wwdc2023/10073/
- Google, Design for Driving. https://developers.google.com/cars/design/design-foundations/interaction-principles
- Pebble (Rebble archive), Round App Design. https://developer.rebble.io/guides/design-and-interaction/in-the-round/
- Google Navigation SDK turn-by-turn feed, and Ferrostar docs, for prompt timing as data.
- Microsoft Learn, Comfort and Typography (mixed reality).
