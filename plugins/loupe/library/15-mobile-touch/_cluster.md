# Mobile, touch and emerging markets
Covers:
- luke-wroblewski.md: strong. I read most of his free book (intro, chapters 2, 4, 5, 6, 7, conclusion) and six of his articles, with before and after numbers.
- josh-clark.md: medium to strong. I read about a dozen of his posts and the full ALA book excerpt. I did not read the book itself, nor the Webstock talk.
- steven-hoober.md: strong. I read all three 2017 columns, the 2013 study and a 2012 column (first half only). I did not read his book or the type size column.
- brichter-matas.md: medium. Good first-hand sources for Brichter (a long interview) and Matas (TED talk, Wired). The pull to refresh story rests on Wikipedia and on press. No long talk by Matas on his process was found.
- gesture-design.md: strong. Norman and Nielsen, NN/g, Apple HIG, Android, W3C and Clark's case studies, all read.
- emerging-markets.md: medium. Google's field research essays, Chipchase's talk, one shared-phone paper and Android's guide are solid. Voice-first, KaiOS UI and low-literacy design in the global south are thin.

## Ideas the field shares
1. The small screen is a design tool. It forces you to decide what matters most, and the same list should drive the large screen (Wroblewski; echoed by Google's Android docs).
2. Hands are not pixels. Size and place touch targets in millimetres and by screen zone, not in pixels (Wroblewski, Clark, Hoober).
3. People hold phones in several ways and switch often. The one-thumb grip is the most limited, so design for it first (Hoober, Clark).
4. Fingers hide things. Show state changes outside the finger's shadow and give targets room (Hoober).
5. Obvious beats clean. Visible navigation gets used more than hidden navigation, in data from Polar, Facebook and NN/g (Wroblewski, Pernice and Budiu).
6. Content should act as its own control where it can. Buttons are a fallback for abstract actions (Clark, Matas, Brichter).
7. A gesture needs a visible alternative, and a way to be found. Teach it after use. Never make it the only path (Clark, Apple, W3C, Norman and Nielsen, Hoober).
8. Respond like a physical thing. Springs, momentum and continuous objects make touch feel real (Matas, Brichter, Apple).
9. Test on the real device, in the real place, in real conditions. Not on a monitor (Wroblewski, Hoober, Chipchase, Google researchers).
10. Constraints are real, and not the same for everyone. Data cost, shared phones, low-end hardware and language decide whether a design works (Google NBU, Chipchase, Sambasivan).
11. People adapt a tool to their needs in ways designers did not plan. Build on what people already do (Chipchase on airtime as money, M-Pesa).
12. Plan for mistakes. Touch is imprecise, so keep unrecoverable actions apart and give undo (Hoober, Norman and Nielsen).

## Main disagreements
- Thumb zone versus centre. Wroblewski and Clark: bottom is easy, top is a stretch. Hoober (2017): people prefer and hit best at the centre, and thumb-sweep charts mislead. Resolution: put main content at the centre, frequent actions low, and never hide key actions in a far corner.
- Gestures versus visible controls. Clark teaches gestures and says "buttons are a hack". Hoober, Norman and Nielsen want visible controls. Apple and the W3C require a second way. Resolution: gesture as shortcut, control as base.
- Hamburger and drawers. Wroblewski and NN/g say hidden navigation hurts. Hoober defends it for tertiary items.
- Target size. Apple's 44 pt, Microsoft's 9 mm, Google's 48 dp, W3C's 24 CSS px minimum and Hoober's 7 to 12 mm by zone are different numbers with different bases (see Techniques).
- Minimal versus dense. Google's field researcher says minimal Western style can lose to dense local visuals. This runs against Rams and Ive (see below).
- Mobile first versus mobile only. NN/g warns that a phone design ported to desktop can fail.
- Pull to refresh. Brichter's gesture became standard. Brichter himself later said "pull-to-do-action" was better. Critics call it a slot lever (sources: Wikipedia and a Co.Design piece as summarised there).
- Custom UI engines (Brichter) give feel, but cost standard behaviour.

## The 10 strongest rules for screen UI
1. Put the top 3 to 5 actions of the product on the first phone screen, in a visible bar. Check: no main section needs a tap on a menu icon to find.
2. Size touch targets by millimetres and zone: at least 7 mm at the centre, 9 to 10 mm for rows, about 12 mm at corners, with 2 mm or more between. Check: measure on the real phone with a ruler. Add about 20% for bad conditions.
3. Make the whole row, card or button the target. Check: tap the blank part of a row. It responds.
4. Place main content in the centre and frequent actions low. Keep irreversible actions away from common ones. Check: mark the middle 60%. No Delete next to Save without undo.
5. Every gesture has a visible alternative, with no drag-only or multi-finger-only paths. Check: switch gestures off and finish every task with taps.
6. Do not hijack standard gestures or start custom swipes at the system edge. Check: each gesture matches the platform meaning or is taught. Edge starts use exclusion zones.
7. Show state and progress during a gesture, and allow cancel. Check: a pull shows a state at the threshold. Moving back cancels.
8. Make the core task work offline and show data cost. Check: it works in airplane mode, and each download shows its size.
9. Never assume one user, one phone, one language or one card. Check: a shared phone, a second language and cash payment each have a path.
10. Test on a cheap phone, outdoors, in the place. Check: the design works at 480 by 800 and under 4 inches, in sun, with contrast at 4.5:1 or more, with one hand busy.

## Techniques and numbers worth adopting
- Touch target numbers: Apple 44 pt (about 7 mm at 163 ppi, as Clark explains). Microsoft: 9 mm target, 7 mm minimum, 2 mm spacing. Google (global accessibility advice): 48 dp minimum. W3C 2.5.8: 24 by 24 CSS px or spacing. Hoober: 7 mm centre, 12 mm corners, rows 9 to 10 mm, add 20% (sources in each file).
- Visible icon may be 50 to 100% of the touch target (Wroblewski).
- Grip data: 49% one-hand, 36% cradle, 15% two-hand (2013). 75% of touches use one thumb. 41% use both thumbs when typing. 67% right, 33% left thumb in one-hand use (Hoober).
- Thumb reach: about one third of a phone screen is effortless. Phablets shrink the one-hand zone (Clark).
- Accuracy falls to over 30 mm in the far corner with a bag in one hand (Hoober).
- R95: size a target to contain 95% of observed taps (Hoober).
- Labels above fields, kept visible during typing. Smart defaults were four times faster than empty fields in a cited study. A select menu can cost four taps (Wroblewski).
- NN/g hidden navigation: mobile use 57% hidden, 86% mixed. Desktop hidden 27%.
- Pull to refresh states: idle, pulling, armed ("release to refresh"), refreshing. Tune the threshold by feel (Brichter).
- Springs and decay for motion tied to a finger (Pop engine used in Paper).
- Teach a gesture after 3 or more slow-path uses, with text and an animation (Clark).
- Android: Back is an inward edge swipe. Use setSystemGestureExclusionRects. Bottom home gestures cannot be excluded. Predictive back previews the result.
- W3C: 2.5.1 pointer gestures, 2.5.7 dragging alternative, 2.5.8 minimum target.
- Offline UI kit: offline pin plus "offline", "cloud off" plus "no internet", download icon plus size, delete with space saved, progress in seconds, an offline tab (Google).
- Low literacy: 6th grade home page text, one column, linear menu, no moving text (NN/g, US data).
- Cheap-phone budget: 60 fps (16 ms per frame), fewer animations, placeholder UI at launch, WebP, vector icons.
- USSD: 182 characters, live session. KaiOS: 256 MB memory is enough.
- Prototype at real size on paper stencils, then on the phone (Hoober).

## What is new compared with the canon
- The canon (Rams, Ive, Jobs, Apple HIG, Norman, Fitts) gives principles and the 44 pt rule. This field adds measured data on real hands, grips and zones, and says some popular rules (thumb sweep charts, pixel-based sizes) are weak.
- It adds data against hiding: Polar, Zeebox, Facebook and NN/g show that a clean look can cut use. This pushes against Rams's "as little design as possible" and Ive's removal of chrome unless a user can still find the control. It agrees with Rams's "honest" and "understandable" principles.
- It adds the rule that a gesture must have a second path, from Apple, the W3C and Norman and Nielsen. Apple's canon work (Bas Ording, Chaudhri) shows the delight of direct manipulation. This field says where it breaks.
- Brichter and Matas add an engineer's view of feel: custom physics, thresholds by hand, spring engines. They link to the motion field (07-motion) and the Apple makers (04-apple-ui-makers).
- Emerging markets add what the canon barely covers: data cost, shared phones, offline, low literacy, local aesthetic. The strongest clash with the calm canon is Google's "leave minimalism at the door". Reading it fairly: minimal means removing the unneeded, and in a busy market the needed set may look denser. It does not mean copy dense styles.
- For a glanceable round display on a motorbike (the user's project): large targets (gloves, vibration), edge-gesture padding, no hover, high contrast in sun, offline-first, one-hand use, and checking the result on the real device in the real place all come straight from this field. Hoober's data on reduced accuracy when one hand is busy fits a rider.

## Best sources to go deeper
- Wroblewski, Mobile First (free): https://mobile-first.abookapart.com/
- Hoober, Design for Fingers, Touch, and People, Parts 1 to 3: https://www.uxmatters.com/mt/archives/2017/03/design-for-fingers-touch-and-people-part-1.php
- Clark, How We Hold Our Gadgets: https://alistapart.com/article/how-we-hold-our-gadgets/ and "Gestures in #NewNewTwitter": https://bigmedium.com/ideas/twitter-iphone-gestures.html
- Norman and Nielsen, Gestural Interfaces: A Step Backwards In Usability: https://jnd.org/gestural-interfaces-a-step-backwards-in-usability/
- Google Design, Connectivity, Culture, and Credit: https://design.google/library/connectivity-culture-and-credit
- Chipchase, The anthropology of mobile phones (TED): https://www.ted.com/talks/jan_chipchase_the_anthropology_of_mobile_phones/transcript
- Brichter on Debug 1: https://www.imore.com/loren-brichter-talks-opengl-tweetie-letterpress-and-future-interface
- W3C WCAG 2.2 Understanding 2.5.1, 2.5.7 and 2.5.8: https://www.w3.org/WAI/WCAG22/Understanding/pointer-gestures.html
