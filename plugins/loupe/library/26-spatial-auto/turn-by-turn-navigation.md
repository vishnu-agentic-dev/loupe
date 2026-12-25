# Turn-by-turn navigation
Contents: What it is, History, What the field believes, How the data is built, What to refuse, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.

What it is: the design of the guidance layer in a navigation system: the next maneuver, its distance, lane advice, spoken prompts, and rerouting. Who: map vendors (Google, Mapbox, Valhalla, Ferrostar) and human-factors researchers (UMTRI, Burnett, Jensen, Giannopoulos). Why it matters for screen UI: on a small handlebar display this layer is the whole product. The rider may see only one arrow and one number, so the timing and wording must be right.

## History
- Early research asked what a driver needs from a moving map. Dingus (1987) studied moving-map displays in cars. Burnett (1998) listed what a driver needs by purpose: preview, identify, confirm, confidence, orientation (abstract only, [10]).
- UMTRI (1996) measured how far ahead drivers want the voice prompt. The average was about 450 ft (137 m) at 40 mph, with large spread by age, sex, turn direction and speed [6].
- Jensen (2010) compared visual and audio route guidance. Visual output caused many glances and worse driving. Audio caused fewer glances [8].
- Today the vendors split guidance into a data feed (maneuver, distance, lanes, voice text) and a UI. Google now offers a feed with no map for small screens, and names two-wheeled vehicles [3].
- Open projects now let a maker build the whole stack: Valhalla for routes, Ferrostar for the guidance logic, MapLibre for the map [4][5].

## What the field believes
- A driver wants three things in order: what to do, where, and when. The prompt must answer all three [10][6].
- The maneuver icon and the distance carry most of the value. Road names and landmarks help confirm, but they cost reading time [10][3].
- Prompts come in stages: an early warning, a main prompt, and a short final cue. Valhalla names these `verbal_pre_transition`, `verbal_transition_alert` and `verbal_post_transition` [2].
- Timing should follow time, not only distance. A fixed distance is too late at high speed and too early at low speed [6][7].
- Voice plus a simple visual works better than a rich visual alone [8][9].
- When the system is lost, it must say so. Google's feed has explicit states: Enroute, Rerouting, Stopped. A stopped trip clears the display [3].

## How the data is built
- Mapbox: each step has `bannerInstructions` (you ask for them with the request flag `banner_instructions`). A banner has a `distanceAlongGeometry` (when to show it), a `primary` text with a maneuver type and modifier, optional `secondary` text, and an optional `sub` component. The `sub` shows lane guidance first. If the step is short, it shows the next maneuver instead [1].
- Mapbox voice: `voiceInstructions` (request flag `voice_instructions`) carry a `distanceAlongGeometry` and an `announcement`. In the doc example, one prompt fires at 375.7 m with the text "In a quarter mile..." [1].
- Mapbox lanes: each lane has `valid`, `active` and `indications`. The `active` flag marks the lane to use. `valid_indication` marks which arrow of a multi-arrow lane is right [1].
- Valhalla: each maneuver can carry an alert (a long warning), a pre-transition (the main prompt), a post-transition (a confirmation) and a multi-cue (two near maneuvers joined). It has costing models `motorcycle` (marked beta) and `motor_scooter` [2].
- Google tbt feed: icons, roundabout exit numbers, road names, distance and time, and lane guidance with `isRecommended`. It updates about once per second [3].
- Ferrostar: a Rust core with no telemetry and a pluggable route provider. Spoken prompts fire from the route data. To change timing, edit the Route response before it reaches the core [4].
- Ferrostar step advance: it offers conditions such as DistanceEntryAndExit. The user must enter a range of the end of the step and then move away [4]. That this stops a red light from advancing the arrow too early is my inference, unverified.
- Ferrostar deviation: `RouteDeviationTracking.StaticThreshold(15, 50.0)` is the book's example: 15 is the minimum horizontal accuracy, and 50 is the largest acceptable deviation from the route (parameter names from the React Native example; I assume metres, unverified) [4]. By default it fetches a new route when the user goes off course [4].

## What to refuse
- Showing the full map as the main guide at speed. NHTSA allows 2D nav maps, and does not recommend photoreal, satellite or 3D views [7].
- Text that needs more than 2 s to read. Google's driving rule is "read in 2 s" [3][7].
- Prompts that fire at one fixed distance for all speeds [6].
- A frozen display after the GPS signal is lost. Show a clear state [3].
- Auto-advancing the step from distance alone at a stop line [4].

## Decisions to study
- Mapbox puts lanes in the `sub` slot and gives them priority over the next maneuver. Lane advice is more urgent than a second turn [1].
- Valhalla separates alert, pre and post prompts. Three stages cost more audio, but give a rider time to move to the right lane [2].
- Google's feed carries an explicit Stopped state that clears the display. A blank screen is better than a wrong arrow [3].
- Ferrostar treats timing as editable data, not as fixed code. A maker can tune prompts for a bike without a fork [4].
- UMTRI found a very wide spread in preferred distance. One setting cannot suit all, so offer a setting or scale by speed [6].
- Giannopoulos found people wanted instructions at about 45% of the segment length, and later when the decision point was visible. Context moves the ideal time [9].

## Techniques and numbers
- Preferred voice-prompt distance: about 450 ft (137 m) at 40 mph (64 km/h). That is 7.7 s of travel (my calculation from [6]).
- Helmet HUD study (Japan): prompt 55 m before the intersection at 30 km/h. That is 6.6 s (my calculation from [11]).
- AR-HUD study (Zhu 2025): of 500, 1000 and 2000 m, a prompt at 1000 m scored best. Audio and visual were best given together [12].
- Mapbox example distances: 98.1, 83.1, 78.6, 27.7 and 15 m for banner or voice triggers in one route. The smallest ones are 27.7 and 15 m [1].
- Blind distance in one 2 s glance (my calculation): 17 m at 30 km/h, 28 m at 50, 44 m at 80, 56 m at 100.
- Time to travel a fixed distance (my calculation): 100 m takes 12 s at 30 km/h, 7.2 s at 50, 4.5 s at 80.
- A suggested time-based scheme for a bike (my inference, not from one source): far prompt at about 15 s, main prompt at 6 to 8 s, final cue at 2 to 3 s before the maneuver. Clamp the distances so that a slow city turn is not announced 400 m early, and a fast road turn is not announced 40 m before.
- Ferrostar waypoint advance in the docs example: within 100 m of the waypoint [4].
- Google tbt feed: about 1 update per second. A display that updates more often wastes power; less often feels stale [3].

## Rules for screen UI (Loupe's reading)
1. One maneuver on screen at a time. Show the arrow large, the distance larger than the road name. Check: the arrow and distance read in one glance of under 1 s; the road name is optional.
2. Show distance as a number with a unit, and round it. Use steps such as 500 m, 200 m, 100 m, 50 m, then a bar. Check: no digits flicker faster than twice a second.
3. Put lane guidance in the same view as the arrow, and make the active lane obvious by shape, not only by colour. Check: print the screen in grey; the lane still reads.
4. Fire prompts by time ahead, with a distance floor and ceiling. Check: log the prompt distance at 30, 60 and 100 km/h; the lead time stays between about 6 and 10 s.
5. Use three stages: far, main, final. Check: each stage has a visual change, and the final cue never overlaps the main one.
6. Make audio and visual match the same event. Check: the spoken text and the screen show the same maneuver at the same moment.
7. Advance the step only after the rider has passed the point, not when near it. Check: test a red light before the turn; the arrow must not skip ahead.
8. Show rerouting as a clear state, then a new arrow. Check: during a forced reroute the screen shows a "Rerouting" state and never an old arrow.
9. Clear the screen when guidance is not valid. Check: cut the GPS; the display shows a stopped state within a few seconds.
10. Handle roundabouts with an exit number and a drawing. In India, traffic keeps left and goes clockwise, so exit counts differ from the right-hand drive. Check: test one roundabout with a left-hand rule and confirm the exit number and the drawing agree.
11. Prefer a map only when the rider asks. Check: the default view has no map tiles at speed; a button shows the map.
12. Keep distance units to one system per setting (metric in India). Check: switch the setting; voice and screen change together.

## Tensions
- Voice versus visual. Voice lowers glances [8], but a rider in a helmet with wind noise may not hear it [2].
- Arrow versus map. Most riders use the arrow [5][10], but a map gives orientation and confidence when lost [10].
- Early versus late. Early prompts give time to change lane. They also make the rider forget the turn [9][6].
- Simple versus complete. Roundabouts and short chained turns need more than one arrow, but extra information breaks the 2 s limit [1][7].
- Data fixed by the vendor versus timing set by the maker. Most APIs fix the timing [4].

## Go deeper
- Mapbox Directions API docs, banner and voice instructions [1].
- Valhalla route API reference, maneuver and verbal fields [2].
- Google Navigation SDK turn-by-turn feed guide [3].
- Ferrostar book (guides for core, customization, deviation) [4].
- UMTRI-95-6 report on voice prompt timing [6].
- Burnett 1998 thesis on route guidance information [10].

## Sources
1. Mapbox Directions API reference and guides (banner_instructions, voice_instructions, lanes). Primary, read in full for these parts. https://docs.mapbox.com/api/navigation/directions/
2. Valhalla route API reference (verbal alerts, costing models). Primary. https://raw.githubusercontent.com/valhalla/valhalla-docs/master/turn-by-turn/api-reference.md
3. Google Navigation SDK turn-by-turn feed documentation. Primary. https://developers.google.com/maps/documentation/navigation/android-sdk/tbt-feed
4. Ferrostar documentation book (print version, about 139 KB). Primary, read in full. https://stadiamaps.github.io/ferrostar/print.html
5. Ferrostar project page and README (architecture, no telemetry). Primary. https://stadiamaps.github.io/ferrostar/
6. George, Green and Fleming, UMTRI-95-6 (1996), voice prompt timing. Primary, read with noisy OCR; the regression formula could not be read. No URL is recorded, and the host (deepblue.lib.umich.edu) blocked a re-fetch during the check, so the 450 ft at 40 mph figure is not re-confirmed.
7. NHTSA Visual-Manual Driver Distraction Guidelines (2013), Federal Register full text. Primary.
8. Jensen et al., CHI 2010, visual and audio route guidance. Abstract only.
9. Giannopoulos et al. (2017), pedestrian navigation instruction timing. Abstract and summary.
10. Burnett (1998) thesis and Dingus (1987) moving map. Abstract only. May and Ross (landmarks) read as abstract.
11. Ito et al. (2016), Keio, motorcycle HUD navigation. Abstract; the 55 m figure is from the abstract.
12. Zhu et al. (2025), AR-HUD prompt distance study. Abstract.
Claims marked "my calculation" or "my inference" are mine, not from a source. India left-hand roundabout rule is general knowledge, unverified.
