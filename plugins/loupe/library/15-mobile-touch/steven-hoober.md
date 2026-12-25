# Steven Hoober
Who: mobile UX researcher and designer who measured how people really hold and tap phones. Where: USA (Kansas), mobile work since 2007. Why they matter for screen UI: his field data corrects the popular "thumb zone" and 44-pixel rules, and sets touch targets in millimetres by screen zone.

Contents: Life and influences, What they believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.

## Life and influences
- Author bio on UXmatters: president of 4ourth Mobile (Mission, Kansas). He began full-time mobile design in 2007 at Little Springs Design. The bio says his 15-year design career (at the time of writing) centred on documenting design process [4].
- Books: Designing by Drawing, and the O'Reilly book Designing Mobile Interfaces, with a companion site of mobile design resources [4].
- Eight years at the US mobile carrier Sprint. Clients and partners included AT&T, Qualcomm, Samsung, The Weather Channel, Lowe's and Hallmark [4]. Work covered browsers, e-readers, search, NFC, mobile banking and location services [4].
- Field studies: 1,333 street observations (Nov 2012 to 8 Jan 2013), then 651 more in schools, offices and homes, plus remote tests and a meta-review of ACM papers. He cites one study with over 120 million touch events [1][2].
- He writes the UXmatters column "Mobile Matters" (2012 to 2017 columns read here) [1][2][3][4][5].
- He treats UX as engineering and science, not art. He says it directly: "We're not artists, but UX researchers and designers" [2].
- His work shaped later guides. Josh Clark's 2015 book builds on his grip numbers [6]. Hoober also warned readers in 2017 that his 2013 column was out of date [2].

## What they believed
1. Trust data, not your gut. Designers hold one phone, usually an iPhone, while most of the world uses Android. People cannot predict their own grip [2].
2. People hold phones in many ways and change their grip often, sometimes every few seconds, often when the task changes [1][2].
3. Device diversity is human diversity. Do not call fragmentation a flaw [3].
4. People touch and look at the centre of the screen. Edges are weaker [3][4].
5. Touch is always imprecise. Plan for a tolerance, not for a perfect tap. Make misses cheap [2][4].
6. Fingers hide what they touch. A small target is invisible under the finger, so give room and show state change [3].
7. People tap only what they see. He prefers "boring interfaces", with visible controls that say what they do, to secret gestures [4].
8. Real contexts degrade touch: bags, doors, buses, babies. Test there [4].
9. Standards must carry their basis. A rule from 1990s infrared screens or from pixel units does not fit a modern capacitive phone [2].
10. Work at human scale. Hold your design in your hand before you approve it [4].

## How they worked
- Intercepts: he and a few researchers watched people use phones in streets, airports, bus stops, cafes and trains. He did not record what people did, to avoid intrusion, and did not note demographics [1].
- He was open about limits. His 2013 column says its figures do not say how many people use phones at any moment, and it left out tablets [1].
- He let people place content where they liked on a scrolling list, then recorded where they tapped, to find preferred zones [3].
- He recorded every tap on a target. His target sizes cover 95% of observed taps. He treats misses as a continuum and "just picks a rate" [2].
- He cites a Motorola robot test of touch sensing and a ruler-and-stylus drawing of his own to show that capacitive screens give a calculated centroid, not a true point [2].
- He sketches on paper at actual phone size using stencils, then views designs on the real device, on the street and in sunlight [4].
- He revised his own earlier numbers when new data arrived, and said so in public [2].

## What they refused
- Thumb-sweep charts that say only the lower left of the screen matters. In the field he saw the Back button, often in the top right, as the most used button [2].
- "Put dangerous actions in the hard-to-reach corner." If people switch to cradling to reach the top, that trick fails [1].
- Pixel-based touch standards. Device-independent pixels vary from screen to screen and have no link to the human hand [2].
- Finger-size as the basis for target size. Capacitive touch reports one centroid point, so contact patch size does not matter. Accuracy depends on where on the screen you tap [2].
- Gesture-only or "secret" interactions. He says clients still ask for them [4].
- Page-snap "fit the viewport" swipe pages. People do not enjoy reading that way [3].
- The idea that all phones are small iPhones held in one hand [2].

## Decisions to study
- 2013 column: three holds, one-handed 49%, cradled 36%, two-handed 15%, with reach charts. Lesson: one study became a thousand diagrams; read the limits section [1].
- 2017 update: he dropped the thumb-reach thesis. People prefer the centre; accuracy is best there. Lesson: update public guidance when data changes [2].
- Target sizes by zone: about 7 mm at the centre, up to 12 mm at corners; rows 9 to 10 mm. Lesson: size depends on place, not only on finger [2][4].
- Hamburger menu: he defends it when it holds only tertiary items. In his tests, 100% of participants found an option on the menu within seconds. Lesson: the pattern fails when it hides primary content, not by itself [2].
- Information layout: primary content in the centre, secondary actions on the top and bottom edges, tertiary items behind a corner menu [2][4].

## Techniques and numbers
- 2013 data: 1,333 observed people. 780 were touching. Over 40% were doing something else, such as a voice call (22%) or passive use (18.9%) [1].
- 2013 splits: one-handed right thumb 67%, left thumb 33%. Cradled: thumb 72%, finger 28%. Cradled in the left hand 79%. Two-handed use was 90% portrait [1].
- 2017 summary: 75% of touches use one thumb. Fewer than 50% hold with one hand. 36% cradle. About 10% hold in one hand and tap with a finger of the other. 41% use both hands and both thumbs when typing [2][3].
- Left-hand use is far higher than the left-handed share of the population (about 10%). He sees many causes, such as carrying things in the right hand. He would not ignore a 20 to 30% group [1].
- Touch accuracy by zone: about 7 mm at the screen centre, about 12 mm at the corners. Make list rows at least 9 to 10 mm. Add about 20% more to every size as a safety margin [2][4].
- With a bag in one hand, the far corner accuracy fell to over 30 mm [4].
- Position scrolling: people scroll in blank space at the right side (at the left for Arabic and Hebrew). Leave margins and white space for this [3].
- Bottom padding: add space at the end of long pages and forms so the last item can scroll to the centre [3].
- Type sizes by device class (physical points, from his column "Type Sizes for Every Device", repeated in [3]): small phone body 5.5, H2 10.8, H1 14.4. Large phone body 8.5, H2 16.2, H1 21.6. Phablet body 9.8. Small tablet body 11.2. Large tablet and desktop body 14, H1 36. Minimum sizes: 4, 6, 7, 8, 10. (I did not verify the point definition. Check the column before using.)
- Viewing distance rises with device size. Tablets are on a stand, table or lap about two thirds of the time. About a quarter of large-tablet use is with a physical keyboard [3].
- Interactive item types that cover 95% of cases: a row with an arrow (go to a page), underlined text (more info inline), a button (submit or change state). Make the whole row, box or button the target [4].
- Touch-screen items near edges: leave padding, since cases and curved screens block edge taps [4].
- Rate rules: ignore no platform above about 5% share. Update a website quarterly and an app at least twice a year (2012 advice) [1][5].
- Input modes: in 2012 he noted that about half of Android devices had a hardware keyboard, and that apps often failed to set number keyboards for numeric fields [5].

## Rules for screen UI (Loupe's reading)
1. Make the whole row, card or button the touch target. Check: tap the blank part of a row. It responds.
2. Use at least 7 mm at the centre of the screen, 9 to 10 mm for rows, and about 12 mm at corners. Check: measure on the device with a ruler, since scaling can turn 7 mm into 5 or 9 mm.
3. Put key content and key actions in the middle half to two-thirds of the screen. Check: mark the middle 60% on the frame. The primary action is inside it.
4. Put secondary actions along the top and bottom edges, and tertiary functions behind a corner menu. Check: the screen has three clear layers: content, edge actions, menu.
5. Keep destructive or unrecoverable actions away from common ones. Never put Send beside formatting controls. Check: no one-tap irreversible action sits next to a frequent control, or it has undo.
6. Show state change outside the finger's shadow. Check: a tap result is visible when a thumb covers the target.
7. Leave space and margins so people can scroll without hitting a link. Check: there is blank space beside long text for a scroll swipe.
8. Pad the bottom of long pages so the last item can reach the centre. Check: scroll to the end. The last field can sit at mid-screen.
9. Box or underline what is tappable, and keep it consistent. Check: a first-time user can point to every tappable item without trying it.
10. Add about 20% to sizes for bad light, scaling and poor eyesight. Check: view the design in sunlight and on a cheap phone.
11. Test on a real phone in the real place. Check: the design has been used while walking and with one hand full.
12. Do not rely on edge gestures without padding. Check: the touch works on a phone with a case on.

## Tensions
- Versus Clark and Wroblewski on the thumb zone: they say the bottom is easy and the top is a stretch. He says people choose the centre, and the top-right Back button is heavily used [2][6]. The two views agree that bottom reach is easy, but he says content location matters more than reach [2][3].
- Versus Apple's 44-point rule: he calls it too small and wrongly pixel-based, since it ignores different pixel densities [2][3]. Wroblewski cites the 44-point figure and Clark explains it (see luke-wroblewski.md and josh-clark.md).
- Versus Material Design: he says its move of function buttons away from the edge fits his centre finding [3].
- Versus gesture-only design (Snapchat style): he asks for visible controls [4]. See gesture-design.md.
- Versus calm minimal taste: his "box tappable things" rule adds visible borders and containers. A minimal screen must still show what is tappable. A design that hides all chrome fails this [4].
- Limits: street observation in 2012 and 2013 skews toward moving, public use. Home and desk use may differ. Phone size has grown since. Treat the numbers as a strong base, not a law.

## Go deeper
- Design for Fingers, Touch, and People, Part 1: https://www.uxmatters.com/mt/archives/2017/03/design-for-fingers-touch-and-people-part-1.php . The best summary of his corrected data.
- Part 2: https://www.uxmatters.com/mt/archives/2017/05/design-for-fingers-touch-and-people-part-2.php . Five heuristics, with the type size table.
- Part 3: https://www.uxmatters.com/mt/archives/2017/07/design-for-fingers-touch-and-people-part-3.php . The last five heuristics and the 20% rule.
- How Do Users Really Hold Mobile Devices? (2013): https://www.uxmatters.com/mt/archives/2013/02/how-do-users-really-hold-mobile-devices.php . The first study, with its limits; read it with the 2017 note.
- Mobile Input Methods (2012): https://www.uxmatters.com/mt/archives/2012/11/mobile-input-methods.php . A reminder that not all users have a touchscreen keyboard.

## Sources
1. https://www.uxmatters.com/mt/archives/2013/02/how-do-users-really-hold-mobile-devices.php . Hoober, 18 Feb 2013. Primary. Read in full, with reader comments.
2. https://www.uxmatters.com/mt/archives/2017/03/design-for-fingers-touch-and-people-part-1.php . 6 Mar 2017. Primary. Read in full.
3. https://www.uxmatters.com/mt/archives/2017/05/design-for-fingers-touch-and-people-part-2.php . 8 May 2017. Primary. Read in full.
4. https://www.uxmatters.com/mt/archives/2017/07/design-for-fingers-touch-and-people-part-3.php . 10 Jul 2017. Primary. Read in full (includes the author bio).
5. https://www.uxmatters.com/mt/archives/2012/11/mobile-input-methods.php . Nov 2012. Primary. Read the first half.
6. https://alistapart.com/article/how-we-hold-our-gadgets/ . Clark, 2015. Secondary. Read.
