# Paul Fitts and the Hick-Hyman law
Who: Paul M. Fitts (1912 to 1965), US Air Force psychologist, with William E. Hick (British, 1952) and Ray Hyman (US, 1953), who gave the two best-known timing laws of HCI. Where: USA and UK, 1947 to 1965.
Why they matter for screen UI: Fitts's law says how long it takes to hit a target by size and distance. The Hick-Hyman law says how choice time grows with the number of options. Both are used in every guideline on target size, menus and layout. Both are often quoted wrongly.

Contents: Life and influences, What they believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.

## Life and influences
- Fitts was born in Martin, Tennessee, in 1912. BS at Tennessee 1934, MS at Brown 1936, PhD at Rochester 1938. He became a lieutenant colonel in the Air Force and worked at Ohio State and Wright-Patterson Air Force Base, which is often called the birthplace of human factors engineering. Later he taught at Michigan. He died in 1965, aged 52 [8].
- In WWII, aviation psychologists showed that much "pilot error" came from bad design. Fitts and Jones (1947) studied the best layout of cockpit knobs. Alphonse Chapanis found that B-17 pilots confused the flap and landing gear levers. A wheel on one and a triangle on the other, readable by touch, ended the cases of gear raised on the ground in that aircraft [9][10].
- Fitts then took up information theory (Shannon, 1949), as George Miller did for memory. Miller found a channel limit in short-term memory. Fitts looked for the channel limit of movement [6].
- Hick (1952, UK) and Hyman (1953, US) did the same for choice reaction time [4][5].
- Card, Moran and Newell put Fitts's law into the model human processor and used a mouse study to justify the pointing constant in KLM [1].

## What they believed
1. Human error is often design error. Fix the control, not the pilot [6].
2. Rapid aimed movement can be measured in bits. Task difficulty ID = log2(2A / W), with distance A and target width W. Doubling the distance or halving the width adds one bit [1].
3. People move at a nearly constant information rate. Fitts called it the index of performance (IP) = ID / MT. In his 1-oz stylus tapping test it averaged 10.1 bits/s [1].
4. A fast, rough first move is followed by a slow, corrective final move. Distance drives the first, target size drives the second. This is Woodworth's 1899 two-component model, which Nielsen Norman Group ties to Fitts's law [6].
5. Choice time grows with the log of the number of equal options: T = b log2(n + 1). The "+1" covers the choice of whether to respond [4].
6. Hick found the rate of gain of information roughly constant, "of the order of five bits per second" in choice reaction [5].
7. Speed and accuracy trade off. Fitts's model only holds if error rate stays near 4 percent. Later work corrects target width by the errors actually made [1][2].

## How they worked
- Fitts's 1954 paper has four experiments: two reciprocal tapping tasks (1-oz and 1-lb stylus), a disc transfer and a pin transfer. Targets 0.25 to 2 inches wide, 2 to 16 inches apart, IDs of 1 to 7 bits, mean times 180 to 731 ms, over 600 observations per mean [1].
- Hick tested people with ten lamps and ten Morse keys, one finger per key, and also asked for deliberate speed at the cost of errors [4][5].
- Hyman named the lights and timed the spoken name. He showed that time follows the information transmitted, not only the count of choices [4].
- Fitts worked inside Air Force labs with real cockpit tasks. The abstract law came after the applied work [8][9].

## What they refused
- Blaming users. See belief 1 [6].
- A model with free parameters that explain nothing. MacKenzie notes that each term of Fitts's law has a physical meaning [1].
- Treating the law as exact. MacKenzie documents that results vary a lot across studies because of task, device, selection method, error handling and range [1].
- Using Hick's law for linear scans. In a randomly ordered list the search is linear and the law does not apply [4].

## Decisions to study
1. **Shape-coded controls (1943 to 1947).** Different shapes on levers that look alike. The wheel and triangle survive in aircraft rules. Lesson: make wrong actions feel wrong [9][10].
2. **The 1954 tapping experiment.** Data table with IDs from 1 to 7 bits. Correlation of MT with ID is 0.98 (MT = 12.8 + 94.7 ID ms). Lesson: a log relation lets you trade size against distance [1].
3. **The 1978 mouse study (Card, English, Burr).** The mouse reached 10.4 bits/s, the joystick 4.5. Lesson: Fitts's law turned a device choice into a number [1].
4. **Shannon formulation (MacKenzie).** ID = log2(A/W + 1) fits better and cannot go negative. It became the basis of the ISO 9241-9 input-device test (2000, updated 2012). Lesson: fix a model's maths when it breaks at the edge [1][2][3].
5. **Mac menu bar and screen edges.** A menu on the screen edge is an "infinite" target for a mouse, since the pointer stops at the edge. Lesson: but not on touch. A 2015 study found edge targets were slower to hit by touch [6].
6. **Steering law (Accot and Zhai, 1997).** Time to pass down a tunnel is T = a + b times the integral of 1/W(s). It models cascading menus. Lesson: narrow corridors cost time [11].

## Techniques and numbers
- Fitts, original: MT = a + b log2(2A / W). Shannon form: MT = a + b log2(A/W + 1). Welford form: MT = a + b1 log2 A + b2 log2 W [1][3].
- Throughput (bits/s) = ID / MT, with effective width We = 4.133 times the standard deviation of hit points. This assumes 4 percent errors, since 96 percent of a normal curve lies within 4.133 sigma [1][2].
- Typical throughput: mouse 4 to 5 bits/s, touch about 7, lip input about 1 [2].
- Slope b: about 95 ms per bit for the 1-oz stylus (Fitts) and for the mouse in 1978. Doubling the distance adds about 0.1 s [1].
- Worked example (arithmetic, mine): a 16 cm move to a 2 cm target has ID = log2(9) = 3.17 bits. Halve the target to 1 cm and ID = log2(17) = 4.09. The cost is 0.92 bits, about 90 ms at 96 ms per bit [1].
- Rectangular targets: use the smaller of width and height (MacKenzie and Buxton 1992) [6].
- Touch target: at least 1 cm by 1 cm (0.4 in). Adult fingertips are 1.6 to 2 cm wide and thumb impact about 2.5 cm. Space between neighbours: about 2 mm at least, but size comes first [7].
- View-tap asymmetry: a target can be big enough to read and too small to hit [7].
- Hick: T = b log2(n + 1). For unequal chances T = b times entropy H = sum of p_i log2(1/p_i + 1) [4].
- Hick for a menu works only if the user can subdivide: an alphabetical list with a known name. A random list is a linear scan [4].
- Stimulus-response compatibility changes choice time. The action should resemble the stimulus, as steering does for a car [4].

## Rules for screen UI (Loupe's reading)
1. Size touch targets in millimetres. Check: primary targets are at least 10 by 10 mm on the real device; measure with a ruler, not with px.
2. Make the whole row or label the target. Check: tapping the label of an icon-plus-label control fires it.
3. Space after size. Check: at least 2 mm between neighbouring targets, and none of them below the size rule.
4. Put the next control near where the finger or pointer already is. Check: the submit button sits next to the last form field, not in a distant header.
5. Size by importance and frequency. Check: the most used action is the biggest and closest to the thumb's rest.
6. Use screen edges only for pointer UIs. Check: edge or corner targets are not relied on in touch layouts; touch layouts keep a margin.
7. Avoid thin corridors. Check: a submenu can be reached without a diagonal path through a narrow strip.
8. Organise choices so the user can halve them. Check: a list over a handful of items is grouped, sorted alphabetically or by frequency, or has search.
9. Do not claim "fewer choices is faster" without a count. Check: reducing 8 equal options to 4 changes log2(9) = 3.2 to log2(5) = 2.3 (my arithmetic), about a quarter less, not half.
10. Cut options on glanceable and in-motion screens. Check: a bike or car display offers few, large, fixed-position choices; no scan of a random list.
11. Use the laws to compare, not to promise. Check: report the ratio between two designs (for example +0.9 bit), then confirm with a timed test on the real device.

## Tensions
- Fitts's law is about aiming at a known target. It says nothing about finding it. That part belongs to information foraging (visual search, scent).
- It was fitted for pointer devices on desks. Touch adds finger blocking the target, offset between where you think you tap and where you tap, and no edge stop. The edge benefit fails on touch [6].
- Applying Fitts's law to eye movement is disputed. During saccades the user is blind, and saccade times can even fall as options grow [3][4].
- Hick's law is popularly cited as "minimise choices". The law is a log curve, not a ban. Rams and Ive argue for fewer features on other grounds. The law only supports them when the user must scan or decide under time pressure [12].
- The IP is not a constant of nature. MacKenzie shows large across-study differences [1].
- Size is not the only lever. Shneiderman's lift-off selection let users hit 1-pixel targets by touch, by changing how aim and commit work (see ben-shneiderman). Fitts-based size limits hold for tap-on-contact designs.

## Go deeper
- MacKenzie, "Fitts' law as a research and design tool in HCI" (1992): https://www.yorku.ca/mack/hci1992.html
- MacKenzie, "Fitts' law" chapter, Handbook of HCI (2018), with ISO throughput method: https://www.yorku.ca/mack/hhci2018.html
- Nielsen Norman Group, "Fitts's Law and Its Applications in UX": https://www.nngroup.com/articles/fitts-law/
- Nielsen Norman Group, "Touch Targets on Touchscreens": https://www.nngroup.com/articles/touch-target-size/
- Hick, "On the rate of gain of information" (1952), abstract: https://doi.org/10.1080/17470215208416600
- Fitts's 1954 paper and Hyman's 1953 paper are paywalled (APA). I could not read them.

## Sources
1. MacKenzie, "Fitts' law as a research and design tool in human-computer interaction," Human-Computer Interaction 7, 1992. https://www.yorku.ca/mack/hci1992.html (secondary; reproduces Fitts's data).
2. MacKenzie, "Fitts' law," in Handbook of Human-Computer Interaction, Wiley 2018. https://www.yorku.ca/mack/hhci2018.html (secondary).
3. Wikipedia, Fitts's law. https://en.wikipedia.org/wiki/Fitts%27s_law (secondary).
4. Wikipedia, Hick's law. https://en.wikipedia.org/wiki/Hick%27s_law (secondary).
5. Hick, "On the rate of gain of information," Quarterly Journal of Experimental Psychology 4, 1952, abstract via Crossref. https://api.crossref.org/works/10.1080/17470215208416600 (primary, abstract only).
6. Budiu, "Fitts's Law and Its Applications in UX," Nielsen Norman Group, 2022. https://www.nngroup.com/articles/fitts-law/ (secondary).
7. Harley, "Touch Targets on Touchscreens," Nielsen Norman Group, 2019. https://www.nngroup.com/articles/touch-target-size/ (secondary).
8. Wikipedia, Paul Fitts. https://en.wikipedia.org/wiki/Paul_Fitts (secondary).
9. Wikipedia, Human factors and ergonomics (history section). https://en.wikipedia.org/wiki/Human_factors_and_ergonomics (secondary).
10. Wikipedia, Alphonse Chapanis. https://en.wikipedia.org/wiki/Alphonse_Chapanis (secondary).
11. Wikipedia, Steering law. https://en.wikipedia.org/wiki/Steering_law (secondary).
12. Laws of UX, Hick's Law. https://lawsofux.com/hicks-law/ (secondary).
