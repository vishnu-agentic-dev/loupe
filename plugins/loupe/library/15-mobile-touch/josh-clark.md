# Josh Clark
Who: designer, author and speaker on touch, gestures and (later) intelligent interfaces. Where: USA (Boston, then Asheville, North Carolina), 1990s to now. Why they matter for screen UI: he treats the touchscreen as a physical object, and says content should be the control, not a button on the side.

Contents: Life and influences, What they believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.

## Life and influences
- Before software he produced national PBS programmes at WGBH in Boston and was head writer for a primetime game show [1].
- In 1996 he created the Couch-to-5K running plan. He calls it "an entirely different kind of user interface". His motto: "no pain, no pain" for fitness and for software [1].
- Founder and principal of Big Medium, a design agency for connected devices, mobile and responsive web. He has keynoted events in over 25 countries [1].
- Books: Tapworthy: Designing Great iPhone Apps (O'Reilly, 2010) and Designing for Touch (A Book Apart, Oct 2015, foreword by Brad Frost) [1][12]. Since 2024 he has worked on "Sentient Design" for AI interfaces, with a 2026 book co-written with Veronika Kindred [1]. That later work is outside this file.
- Early readers of Designing for Touch included Don Norman and Bill Buxton, who praised its practical, reasoned approach [12].
- He builds on Hoober's research on grips and credits it [11]. Wroblewski, in turn, cites Tapworthy in his book [W7].
- His themes in 2010 to 2012 came from the first iPhone and iPad years. He gave the talk "Buttons Are a Hack: The New Rules of Designing for Touch" at Webstock in New Zealand in February 2011 [2].

## What they believed
1. Touch changes the question. It is "how does this feel in the hand?", not only how it looks [12].
2. Buttons are a hack. They work at a distance, like a light switch here and a bulb there. They must be learned. Touch lets content act as its own control and gives the "illusion of working directly with content" [2][3].
3. Buttons stay for abstract actions such as "share". He later softened the first claim: keep them where direct action is not possible, but always ask "do I really need another button for this?" [2][3].
4. Design for toddlers. A toddler grasps direct touch quickly and fails at menus. So test with the least trained person you can find [2][3].
5. The thumb does the work. About 75% of phone touches use a thumb. Put frequent controls within thumb reach. "Nobody ever broke a sweat twiddling their thumbs" [11].
6. Always accommodate the most constrained grip. The one-thumb grip sets the rule [11].
7. Gestures are fast but invisible. Do not drop them. Teach them at the right time [5][6].
8. Respect the platform's gesture vocabulary. Do not hijack a standard gesture for a new action [6][7].
9. Device context is not user intent. "This is mobile, so they will never want to do that" is false [14].
10. Touch is only one input. Speech, vision and gesture are coming. Think about how content sounds and how it responds, not only how it fits a small screen [4].

## How they worked
- He picks an app and reads its interaction choices closely. His long notes on Twitter's 2011 redesign list each gesture, what was lost, and a better option [6].
- He looks for old research that new input finally makes useful. Radial menus: faster than lists, since 1988 tests on eight-item menus and Buxton and Kurtenbach's 1994 study [10].
- He cites the research of others (Hoober, Fei at Alibaba, Intel, Whalen) and builds a rule from the common result [11].
- He borrows from games: reward the player with a shortcut after a level, and teach in steps from basic to advanced [6].
- He uses clear short rules, for example a three-line rule for iOS button placement [9].
- He tests ideas in public through short posts and talks, then collects them in a book [2][12].

## What they refused
- Pruning gestures only because they are hard to find. His answer: "Don't prune. Teach." [6]
- Hijacking standard gestures. Twitter's old swipe on a tweet outright replaced swipe-to-delete behaviour. He objected [6].
- Metaphors that look touchable but are not. iPad Calendar looked like a book but would not turn with a swipe. Contacts deleted content when swiped. Rule: if it works in the physical version, it must work in the touch version [8].
- OS gestures inside the app canvas. iOS 5 four- and five-finger swipes took gestures that apps could have used. He wanted edge gestures that start at the bezel [7].
- Tiny targets and cramped buttons. Fingers are not pixel precise [11].
- A tablet design that is just a big phone design. "A tablet is like a phone as a swimming pool is like a bathtub" [13].

## Decisions to study
- Tweetie and Twitter: shortcuts by swipe and tap-and-hold. He praised corner swipes and asked Twitter to keep a swipe-back shortcut and teach it after repeated deep navigation [6]. Lesson: hide shortcuts, but unlock a hint after the user has done the slow way a few times.
- Facebook and Twitter, Dec 2011: both briefly used a swipe along the navigation bar to jump to the top level. He hoped it would become a standard. It faded [6]. Lesson: shared gestures need shared adoption.
- iOS back and done buttons: Back top left, Done or Save top right, Cancel top right unless paired with Done, then top left. The logic follows the animation: slide from the right gets Back, slide up from the bottom gets Done [9]. Lesson: a button's place follows the motion that brought the view.
- iPad OS gestures (2011): Apple's multi-finger swipes in the canvas versus edge gestures on other platforms. His view: the OS is the frame, so OS gestures belong at the edge [7].
- Voice Memo's large microphone: it did nothing but misled users away from the real mic at the bottom. He used it to show that touch makes users believe a picture can be pressed [10].

## Techniques and numbers
- Hold data (via Hoober): 49% one-hand, 36% cradle, 15% two-hand on phones. Thumbs drive about 75% of touches [11].
- Only about one third of a phone screen is effortless thumb range: the bottom, on the side opposite the thumb. A study by Qian Fei at Alibaba found a more accurate fan-shaped zone inside that area. For right-hand users the bottom and top-right corners were least accurate [11].
- Phablets: two hands 70% of the time. One-handed thumb zone is smaller than on a phone, because the pinky moves under the phone. Optimize for single-thumb grip [11].
- Tablets: 88% of tablet use is seated, versus 19% for phones. About 60% portrait. Large tablets are put down in nearly two of three sessions [11].
- Hybrid laptops: in an Intel study, people chose touch 77% of the time. The thumb zone sits at the bottom corners [11]. Also: "New Rule: Every Desktop Design Has To Go Finger-Friendly" (2012) [13].
- Tap target: Apple's 44 pixels (points) is about 7 mm, the spread of a fingertip. Standard iOS controls are built in 44-unit steps [8].
- Radial (pie) menus: all items are the same distance from the pointer. Experts stop looking and use muscle memory. Limits: about eight items, bulky on phones, slow at first use [10].
- iOS corner swipes: you can swipe both ways from the bottom corners, but only sideways from the top corners (Notification Center takes the downward swipe) [6].
- Teach gestures with: user observation, context help, animation, forced pauses, signage [5]. Cue icons: simple forms that show the touch, not the whole hand [5].
- Discoverability tips from Ginsburg, shared by him: use real-world metaphors, spring-like motion that hints at movement, peeks of offscreen tools, and just-in-time controls [3].

## Rules for screen UI (Loupe's reading)
1. Ask "do I need a button for this?" Where the user can act on the thing itself, let them. Check: list each button. For each, write what direct action would replace it, or why none can.
2. Put frequent controls in the thumb zone, and design for the one-thumb grip first. Check: on a phone-size frame, the 3 most used actions lie in the lower, thumb-side area.
3. Do not make a gesture the only way to do something. Add a visible control, and use the gesture as a shortcut. Check: for each gesture, name the visible alternative.
4. Teach gestures at the right time, after the user has done the slow way a few times. Check: the shortcut hint appears after repeated use, not on first launch.
5. Never hijack a standard gesture. Swipe on a list row means delete or reveal actions in iOS. Check: each gesture matches the system meaning, or is new and taught.
6. Start system-level gestures at the edge, and leave the canvas to the app. Check: no app gesture starts within the system edge zone without an exclusion plan.
7. Do not draw something that looks touchable if it is not. If the screen looks like a book, a swipe must turn the page. Check: every skeuomorphic element responds as its real model does.
8. Place Back at top left, Done or Save at top right in iOS, and follow the motion that brought the view in. Check: a view that slides up has Done. A view that slides in from the right has Back.
9. Make targets at least 44 points (about 7 mm) and keep dangerous controls apart. Check: measure on device. Delete is not next to Save.
10. Do not use a phone layout for tablets. Check: the tablet layout has its own grips and zones (side thumb zones, controls in reach of both thumbs).
11. Do not assume device equals intent. Check: no feature is removed from mobile just because it is mobile, unless data shows low use.

## Tensions
- Buttons are a hack versus Hoober, and Norman and Nielsen (see gesture-design.md): "People tap only what they see." Hoober wants boring, visible controls and rejects gesture-only designs [H1]. Clark teaches gestures but keeps a visible path.
- Thumb zone: Clark's chapter says bottom is comfortable and the top needs a stretch. Hoober's later data says people touch and view the centre, and that thumb-sweep maps mislead [11][H1]. Both can hold if a layout keeps main content central and main actions low.
- Gestures versus accessibility: WCAG 2.5.1 says every path-based or multi-point gesture needs a single-pointer option. His "don't prune" fits only if a button exists too (see gesture-design.md).
- Ive and Rams: his "content is the control" is close to Ive's direct manipulation. But Rams would ask for the visible control to be honest, not hidden for show.
- His old iOS rules (Back top left, 44 pt) are tied to iOS 5 to 7. iOS now has an edge-swipe back gesture and Android has its own back gesture (unverified for iOS; see gesture-design.md for Android).

## Go deeper
- How We Hold Our Gadgets (ALA, 2015): https://alistapart.com/article/how-we-hold-our-gadgets/ . The core of the book's ergonomic argument, with numbers.
- Buttons Are a Hack: https://bigmedium.com/ideas/buttons-are-a-hack.html . The thesis in short form, with the talk link.
- Gestures in #NewNewTwitter: https://bigmedium.com/ideas/twitter-iphone-gestures.html . Best single example of reading an app's gestures.
- Apple, Kindly Remove Your OS Gestures from My App Canvas: https://bigmedium.com/ideas/ipad-ios5-gestures.html . Edge gestures and the "OS is the frame" idea.
- Touch Means a New Chance for Radial Menus: https://bigmedium.com/ideas/radial-menus-for-touch-ui.html . Research summary on marking menus.
- Designing for Touch (A Book Apart, Oct 2015): https://abookapart.com/products/designing-for-touch . Only the book page was read here.

## Sources
1. https://bigmedium.com/about/josh-clark.html . Primary (own bio). Read.
2. https://bigmedium.com/ideas/buttons-are-a-hack.html . 7 Apr 2011. Primary. Read.
3. https://bigmedium.com/ideas/evolution-of-touchscreen-discoverability.html . 27 Mar 2011 (Ginsburg's points, his comments). Primary and secondary. Read.
4. https://bigmedium.com/ideas/buttons-inspired-ui-hack.html . 8 Mar 2012, interview excerpt. Primary. Read.
5. https://bigmedium.com/ideas/cue-icons-teaching-touch.html . 24 Oct 2011. Primary. Read.
6. https://bigmedium.com/ideas/twitter-iphone-gestures.html . 17 Dec 2011. Primary. Read in full.
7. https://bigmedium.com/ideas/ipad-ios5-gestures.html . 23 Oct 2011. Primary. Read.
8. https://bigmedium.com/ideas/iphone-tap-target-44.html . 23 Jul 2010 (Tapworthy excerpt) and https://bigmedium.com/ideas/touchscreen-misdirection.html . 27 Jan 2011. Primary. Read.
9. https://bigmedium.com/ideas/ios-button-placement.html . 11 Jul 2012. Primary. Read.
10. https://bigmedium.com/ideas/radial-menus-for-touch-ui.html . 17 Jul 2012. Primary. Read.
11. https://alistapart.com/article/how-we-hold-our-gadgets/ . 3 Nov 2015, book excerpt. Primary. Read in full.
12. https://abookapart.com/products/designing-for-touch and https://bigmedium.com/ideas/designing-for-touch-book.html . Publisher and own page. Primary. Read.
13. https://bigmedium.com/ideas/tablet-not-a-big-phone.html (Mar 2011) and https://bigmedium.com/ideas/desktop-touch-design.html (Nov 2012, first paragraphs only). Primary. Read.
14. https://bigmedium.com/ideas/designing-for-context-mobile-mindsets.html . 8 Mar 2012. Primary (the text is a short intro to a Storify). Read.
W7. https://mobile-first.abookapart.com/04-chapter-2 and /06-chapter-4 (Wroblewski cites Tapworthy's three mobile behaviours: micro-tasking, "I'm local", "I'm bored"). Secondary here. Read.
H1. https://www.uxmatters.com/mt/archives/2017/07/design-for-fingers-touch-and-people-part-3.php . Hoober. Secondary here. Read.
