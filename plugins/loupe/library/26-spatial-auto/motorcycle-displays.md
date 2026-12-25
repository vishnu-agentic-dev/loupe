# Motorcycle and helmet displays
Contents: What it is, History, What the research believes, How riders look, What to refuse, Studies to know, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.

What it is: the small body of research and product practice on screens for riders: handlebar navigators (Garmin, TomTom, Beeline, Royal Enfield Tripper), phone mounts, and helmet head-up displays (Nuviz and others). Where: Finland, Japan, Germany, Italy, USA and the UK for research; global for products. Why it matters for screen UI: a rider cannot spare as many glances as a driver, and almost nothing is written for them. Each real number here is rare.

## History
- Car research set the glance limits first (NHTSA 2013: 2 s per glance, 12 s total) [1]. Riders got no such guideline. Car HMI rules are the only base there is.
- Research on bike and motorcycle navigation is small. I found about ten useful papers. Most are single studies with 9 to 40 people. See "Studies to know".
- Royal Enfield fitted its Tripper turn-by-turn pod to the Himalayan, Meteor and Interceptor 650. It is based on Google Maps [9]. (That it runs through the phone is general knowledge, unverified.) It became optional in May 2022 during the chip shortage [9].
- Google now offers a "turn-by-turn feed" with no map, aimed at small displays. Its own text names "two-wheeled vehicle drivers" and "minimal distractions" [10].
- Beeline sells a small navigator whose public claim is: "We don't compete for your attention, we give it back" [11].
- I could not read vendor spec pages for Garmin zumo, TomTom Rider or Beeline (blocked or rate-limited). Product specs are therefore not in this file.

## What the research believes
- Eyes belong on the road. A glance down is a blind distance. At 50 km/h, 1 s is about 14 m. At 100 km/h, 2 s is about 56 m (my calculation).
- A display that is easy to read with the eyes near the road lowers risk. In a simulator, a helmet HUD cut "inappropriately long" glances by 45% against a phone [2].
- Riders look far ahead and scan the road surface carefully. A display near the speedometer is "notoriously difficult to look" at [3].
- Controls must work without looking. In the HUD study, glances at the HUD controller (mounted on the simulator steering wheel) were "very rare" because its haptic design could be used without vision [2].
- Touch and vibration do not mix well. Vehicle vibration moves the finger and causes wrong inputs [8].
- A turn arrow beats a map for most people. Low-spatial-skill cyclists gain most from turn-by-turn, and all groups use it [5].
- Other channels help. A vibration belt at the waist gave fewer errors and less distraction than a visual display on a real motorcycle [4].

## How riders look
- Experienced riders keep more look-ahead distance than untrained novices. Novices dropped below a safe sight-distance to stopping-distance ratio twice as often [6]. A glance down shortens that margin.
- In a small eye-tracking study, riders concentrated on specific road-design elements and one side of the road, more than drivers did [7].
- Neck flexion rises as the viewing distance falls (r = -0.815) when a person uses a phone holder in a riding posture. Texting caused the most neck flexion and muscle load [12].
- A helmet limits the field of view. Head turns are costly. (General knowledge, unverified.)

## What to refuse
- Touch as the only way to act while riding [8][2].
- Reading text. A navigation view should rely on arrows and numbers.
- Decoration. NHTSA does not recommend photorealistic, satellite or 3D imagery on nav maps [1].
- Animated graphics. In HUD tests, fixed graphics got less glance time than animated ones [13].
- Anything that changes position or timing without the rider asking [1].

## Studies to know
- Grahn and Kujala (2018), 24 people, car simulator with a Nuviz helmet HUD, a thumb controller mounted on the steering wheel, and a phone. Median share of "green" glances over all tasks: 68.6% for the HUD (pass is 68% or more) against 42.3% for the phone. Median red glances 3.4% against 6.2% (pass is 6% or less; the phone value was not significantly different from the threshold). For the navigation task alone, the HUD had 56.6% green and the phone 32.8%, so both were under 68% [2].
- The same study, navigation task: mean glance 0.86 s on the HUD (85th percentile 1.13 s) against 1.13 s on the phone (1.33 s). The HUD needed more glances per task (74.5 against 47.0) but each was shorter, and total glance time was about the same (56 s against 51 s) [2]. Lesson: short and frequent can beat long and rare, but the total does not fall by itself.
- Ito (2016), Keio University, rider simulator in immersive VR. Best HUD position: lower left and lower right of the road's vanishing point. Quantity: five Japanese hiragana letters. Timing: 55 m before the junction at 30 km/h on an urban road [3].
- Boldt (2017), Stuttgart: he measured the vibration of different bikes with different riders and found the waist is the best place for a vibration cue. A kidney-belt prototype beat a visual display [4].
- de Waard et al. (2017), cycling: riders looked at devices for about 25% of the time. A dedicated turn-by-turn device was the most liked [5].
- Smith (2018), Virginia Tech: HUD users made more and longer glances than head-down users, but felt lower workload, and static graphics drew fewer glances than animated ones [13].
- Medenica et al. (2011): an AR overlay on the road had the least negative effect on driving against map and street-view navigators [14].

## Techniques and numbers
- Green and red glance test (Kujala method): measure how far the person would drive blind at that road point (occlusion distance). A glance is green if at or under the median, red if over the 85th percentile. A task passes with 68% or more green and 6% or less red [2].
- Glance budget (my suggestion, from [1][2]): mean 1.0 s or less, 85th percentile 1.3 s or less, none over 2.0 s, a whole turn read in one look.
- Blind distance per glance: 30 km/h, 8 m per second; 50 km/h, 14 m; 80 km/h, 22 m; 100 km/h, 28 m (my calculation).
- Prompt distance: 55 m at 30 km/h, which is 6.6 s [3]. Car research gave 450 ft (137 m) at 40 mph, which is 7.7 s [see turn-by-turn-navigation].
- Text amount: five characters per read in the HUD study [3].
- Placement: low and to the side of the road centre [3]. For cars, NHTSA caps the display down-angle at 30 degrees [1]. A bar-mounted pod may be at about 35 degrees down (my estimate: 0.4 m below the eyes, 0.6 m forward), so keep it as high and close to the line of sight as the bike allows.
- Visual angle for symbols and text: use the car numbers (min 0.69 and best 1.43 degrees for symbols; min 0.27 and best 0.40 degrees for text) [see automotive-hmi]. At 0.6 m: symbol 7 mm to 15 mm, text 2.8 mm to 4.2 mm (my calculation).
- Touch: Google's car target is 76 dp, about 12 mm. Ride with buttons, not touch.

## Rules for screen UI (Loupe's reading)
1. Make the ride screen readable in one glance: one arrow, one distance, at most one short word. Check: a 1 s test; five people name the next turn.
2. Hold the mean glance to 1.0 s or less and block any glance over 2.0 s. Check: record rides or use an occlusion rig and report mean and 85th percentile.
3. Warn early enough by time, not only by distance. Check: the prompt distance scales with speed and gives 6 to 8 s for the main prompt.
4. Never require a touch while moving. Check: every ride action has a button or voice path and works with gloves on.
5. Give the same cue on two channels. Check: a turn prompt has a visual change plus a tone or vibration.
6. Remove movement that carries no route data. Check: no animation on the ride screen except one clear transition to a new turn.
7. Keep the rim and numbers calm. Check: no more than three elements change at the same time.
8. Mount the display near the line of sight and tilt it to the eye. Check: measure the down-angle on the real bike with the rider seated.
9. Use heavy strokes. Check: no stroke thinner than 1.5 mm at the mount distance, because vibration blurs thin lines (inference).
10. Test on a bike, not at a desk. Check: at least one ride at 50 km/h and one at 80 km/h on a bumpy road, with gloves and a visor.

## Tensions
- All the strong glance numbers come from car simulators and car tasks. Grahn and Kujala used a car simulator even though the HUD was for motorcycles [2]. Ito used a rider simulator but only with scooters at 30 km/h [3].
- A helmet HUD is not a handlebar pod. A HUD keeps the eyes near the road. A pod needs a head-down glance. Do not copy HUD placement numbers [3] into a pod.
- Nuviz HUD navigation needed more glances, not fewer [2]. A pod may do the same. Count total time as well as glance length.
- Beeline's simple view and the car guide's "read in 2 s" agree in spirit. Garmin and TomTom full-map screens do not. A map view only helps riders with strong spatial skills [5].
- Vibration belts beat displays [4], but add a second device to wear and charge.
- Rams would remove everything but the arrow. Riders also want speed, time and rerouting status. The research does not rank them.

## Go deeper
- Grahn and Kujala (2018), Visual distraction effects between in-vehicle tasks with a smartphone and a motorcycle helmet-mounted HUD. https://doi.org/10.1145/3275116.3275134
- Ito (2016), Design in immersive VR for information presentation of motorcycle HUD, Keio University. Search "Keio KOARA Ito motorcycle head-up display".
- Boldt (2017), Vibrotactile motorcycle navigation, University of Stuttgart. https://doi.org/10.18419/opus-9393
- de Waard et al. (2017), Visual map and instruction-based bicycle navigation. https://doi.org/10.1080/00140139.2017.1282628
- Google, Turn-by-turn feed for small displays. https://developers.google.com/maps/documentation/navigation/android-sdk/tbt-feed

## Sources
1. NHTSA (2013), Visual-Manual Driver Distraction Guidelines, Federal Register 78 FR 24818. Read in part. Primary. https://www.govinfo.gov/content/pkg/FR-2013-04-26/html/2013-09883.htm
2. Grahn and Kujala (2018), Mindtrek, full accepted text. Primary. https://jyx.jyu.fi/bitstreams/f9fdee36-5197-4be5-a665-be137cb1584f/download
3. Ito (2016), Keio dissertation on motorcycle HUD information design. Abstract only (OpenAlex). Primary (abstract).
4. Boldt (2017), Vibrotactile motorcycle navigation, Stuttgart. Abstract only. Primary (abstract). https://doi.org/10.18419/opus-9393
5. de Waard, Westerhuis, Joling (2017), Ergonomics. Abstract only. Primary (abstract). https://doi.org/10.1080/00140139.2017.1282628
6. Smith, Garets, Cicchino (2013), Sight distance training and visual scanning of motorcycle riders (via ROSA P). Abstract only. Primary (abstract). https://doi.org/10.21949/1525739
7. Tollazzi, Moharic, Gruden (2022), Rider and driver gaze behaviour in Slovenian urban areas, Sustainability. Abstract only. Primary (abstract). https://doi.org/10.3390/su14042056
8. Pool and Vardar (2024), FITS: touchscreens in moving vehicles, IFAC-PapersOnLine. Abstract only. Primary (abstract). https://doi.org/10.1016/j.ifacol.2025.01.189
9. Wikipedia, Tripper navigation system (a stub, used for facts about the product line). Secondary. https://en.wikipedia.org/wiki/Tripper_navigation_system
10. Google, Navigation SDK turn-by-turn feed. Primary. https://developers.google.com/maps/documentation/navigation/android-sdk/tbt-feed
11. Beeline home page via a page summary. Primary (marketing claim only). https://beeline.co/
12. Chen and Hung (2026), Smartphone holder use during a simulated riding posture, Sensors. Abstract only. Primary (abstract). https://doi.org/10.3390/s26113458
13. Smith (2018), Informing design of in-vehicle AR head-up displays, Virginia Tech thesis. Abstract only. Primary (abstract).
14. Medenica, Kun, Paek (2011), AR vs street views, MobileHCI. Abstract only. Primary (abstract). https://doi.org/10.1145/2037373.2037414
