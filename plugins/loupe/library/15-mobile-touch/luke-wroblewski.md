# Luke Wroblewski
Who: product designer, author and speaker who made "Mobile First" a working method. Where: USA (Illinois, California), 1990s to now. Why they matter for screen UI: he turns small-screen limits into a way to find what matters, and he has data on what happens when you hide things.

Contents: Life and influences, What they believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.

## Life and influences
- Early work: senior interface designer at NCSA, the home of the first popular graphical browser, Mosaic. Then lead UI designer at eBay, and Chief Design Architect (VP) at Yahoo! [1]
- Co-founder and former board member of the Interaction Design Association (IxDA). He taught graduate interface design at the University of Illinois [1].
- Start-ups: Bagcheck (Chief Product Officer, bought by Twitter in 2011) and Polar (CEO, bought by Google in 2014). Then product director at Google for iOS, Android and other cross-product work. Later head of product at Sutter Hill Ventures [1].
- Books: Web Form Design (Rosenfeld Media, May 2008), Mobile First (A Book Apart, 2011) and Site-Seeing [1][13][14]. Mobile First has a free online version [4].
- He gave the "Mobile First" talk in 2009 and 2010 at An Event Apart and other events, and wrote the blog post of 3 November 2009 [2][12].
- In May 2010 he argued that touch was growing faster than the display industry, with 192,700 touch devices reaching buyers each day, and that this was reason enough to design for touch [15].
- He worked with Dan Willis and Craig Villamor on the Touch Gesture Reference Guide (2010), and with Jason Weaver on bottom navigation demos (2012) [6][10][11].

## What they believed
1. Design for the small screen first, even if no mobile product is planned. It forces a team to agree on what matters most. Then you apply the same list to the large screen [2][3][4].
2. Constraints help design. He repeats the idea that design is a process of applying constraints until an elegant answer is left [4].
3. Losing 80% of the screen space (1024 by 768 down to 320 by 480) means 80% of the content, links and promotions must go. He calls that good [3][4].
4. Do not dumb things down on mobile. People expect to do nearly everything on a phone. Cut clutter, not capability [4].
5. Mobile is "one eyeball and one thumb". Attention is partial and the hand is busy. Design for that case first [4].
6. Mobile use comes in bursts, like snorkelling, not diving. Quick, current and relevant beats deep [4].
7. Bigger touch targets are right, even bigger than feels natural. Fingers are blunt and they slip [6][10].
8. Put important actions where the thumb rests: toward the bottom. Put risky actions where it is a stretch [6][10].
9. Obvious always wins. If a key part of the app is out of sight, it is out of mind. Visible parts get used [9].
10. Content comes before navigation on a phone. Do not start a page with a list of menus [5].

## How they worked
- He looked for real examples and counted. Flickr cut over 60 menu options to six on mobile [4]. Southwest Airlines' app focused on book, check in, flight status and miles, while its site filled every pixel [3][4].
- He audited the touch gestures in the docs of Apple, Google, Microsoft, Palm, GestureWorks and Wacom, then found "more consistency than diversity" and published a reference guide with stencils for wireframes [6][11].
- He tested in the field with real products and reported before and after numbers (Polar, Zeebox, Facebook, Redbooth) [9].
- His advice for a start: test on real devices, not simulators. Prototype early. Start small [8].
- He used the screen constraint as a meeting tool: pull out the stats to get stakeholders to agree to mobile first [3].

## What they refused
- Desktop first, then shrink. Porting the desktop layout to the phone keeps the clutter [2][4].
- Shrinking things so they fit. Small controls fail the finger [6].
- The "clean" look that hides main sections behind a toggle or a drawer. His own team did this at Polar and engagement dropped [9].
- A duplicate Back button in the header of a mobile web page, because phones and browsers already have one [5].
- Hover as a way to show help or actions on touch devices. No pointer exists [6].
- Treating input as something to avoid on mobile. People type, share and buy on phones [7].

## Decisions to study
- Polar: the team moved from a segmented control to a toggle menu to look cleaner. Engagement "plummeted". The cause was that people stopped moving between sections [9]. Lesson: a tidy look can cost use.
- Zeebox moved from a tab row to a navigation drawer. Engagement fell. Facebook moved from a hamburger menu to a bottom tab bar on iOS. Engagement and other metrics went up. Redbooth saw the same [9]. Lesson: show the top 3 to 5 sections.
- Flickr mobile web: more than 60 menu options became six, based on what people do (check activity, see friends' photos, explore) [4]. Lesson: let usage data set the menu.
- Bagcheck mobile web: one link in the header jumps to a menu at the bottom of the page. It needs no script, and it gives a next step at the end of content [5]. Lesson: the simplest build can be the best.
- Split-row bottom navigation for all touch sizes, from phone to touch laptop (2012). It puts the menu in the easy-to-reach zone and splits into two rows on wide screens [10]. Lesson: touch affects every screen size, not only phones.

## Techniques and numbers
- Target size: Apple 44 by 44 points. Microsoft 9 mm target, 7 mm minimum, 2 mm space between. MIT Touch Lab: finger pads 10 to 14 mm, fingertips 8 to 10 mm [6].
- The visible icon may be 50 to 100% of the touch target. Use padding for the rest [6].
- Make targets larger when they are used often, when a mistake costs a lot, when they sit at an edge, or when they are part of a sequence such as a dial pad [6].
- About 70 to 90% of people are right-handed. Put the main action in the middle or lower screen and arrange it left to right. Put cancel and delete where the thumb must stretch [6].
- Labels: top-aligned labels fit narrow screens and stay visible when the keyboard is open [7]. In 2007 he wrote that top labels finish fastest for familiar data because they need one eye stop [13].
- Labels inside fields must never become part of the answer, must not look like an answer, and should stay visible until typing starts [7].
- Smart defaults: one study found people were four times faster with pre-filled values than with empty fields [7].
- A select menu can cost four taps: open, scroll, choose, done. Use a stepper or a custom picker for small ranges [7].
- Use the right input type (email, url, number) so the right keyboard shows. Turn off autocapitalize and autocorrect for email, password and URL fields [7].
- Mobile page habits: people use phones at home (84%), in downtime (80%), in lines (74%), while shopping (69%) [4]. These come from a survey he cites.
- Speed: Google found slow pages cut activity for five weeks even after a fix [4]. Notes on his 2010 talk record that a page's peak value is often in the first 2 to 3 seconds [12].
- Core gestures common across platforms: tap, double tap, drag, flick, pinch, spread, press, press and drag, rotate. On mobile web, rely on tap, drag and swipe [6].
- Layout: set the viewport to device width. Use fluid layouts. Prefer CSS over image files for gradients and corners to cut weight [8]. (This advice is from 2011 and parts are dated.)

## Rules for screen UI (Loupe's reading)
1. Design the smallest screen first, and decide the top 3 to 5 actions before you add anything. Check: list the actions on the phone layout, then confirm the desktop layout shows the same list first.
2. Do not hide a main section behind a menu icon if it fits in a bar. Check: count the sections that need a tap on the menu icon. Move the top 3 to 5 into a visible bar.
3. Make every touch target at least 7 mm, aim for 9 mm, with 2 mm between targets. Check: measure on a real phone, not in the design tool.
4. Put the primary action in the lower half of the screen and keep delete and cancel away from it. Check: mark the thumb zone on a phone-size frame. The primary button sits inside it.
5. Show content first on a phone. Put navigation after, or in a short bar. Check: the first screen shows real content, not a list of links.
6. Put labels above fields and keep them visible while the user types. Check: tap into a field with the keyboard open. The label is still on screen.
7. Pre-fill smart defaults and use the right keyboard. Check: each field has a default or a reason for none. Each field sets its input type.
8. Do not rely on hover. Check: every hover tip or action also works with a tap.
9. If you use a gesture, keep a visible button for the main action. Check: the main action has a button. The gesture is only a shortcut.
10. Test and prototype on real devices before you finish. Check: the design has been held and used on at least one real phone.

## Tensions
- Hidden menu data cuts both ways. His 2015 data says visible beats hidden. NN/g's 2016 study agrees: hidden navigation was used in 57% of mobile cases and a partly visible mix in 86% [16]. But Hoober says the hamburger can work if the menu holds only tertiary items [17].
- Thumb zone: he and Josh Clark say the bottom of the screen is easy. Hoober's later data says people tap and look at the centre most, and that thumb sweep charts are too simple [17]. See steven-hoober.md.
- "Mobile first" can lead to "mobile only". NN/g says a good phone design ported to a desktop can fail [16].
- His advice to drop a header Back button comes from a time when phones had a hardware Back key. Modern iOS and Android gesture navigation changes this [5]. See gesture-design.md.
- Rams and Ive: his "obvious wins" is close to Rams's "unobtrusive", but he accepts visible chrome where Ive would hide it. Where taste and data disagree, his rule is to follow the data on usage.
- Emerging markets: his focus on 320 by 480 and "constraints help" fits low-end phones, but "calm minimal" can look dull in dense markets (see emerging-markets.md).

## Go deeper
- Mobile First, free online: https://mobile-first.abookapart.com/ . The short, whole argument with numbers. Read chapters 2, 5 and 6 first.
- Obvious Always Wins: https://www.lukew.com/ff/entry.asp?1945 . A short case for visible navigation, with metrics.
- Responsive Navigation: Optimizing for Touch Across Devices: https://www.lukew.com/ff/entry.asp?1649 . Why the bottom of the screen suits touch on all sizes.
- Touch Gesture Reference Guide: https://www.lukew.com/ff/1071/touch-gesture-reference-guide . Platform gesture tables and wireframe stencils.
- Top, Right or Left Aligned Form Labels: https://www.lukew.com/ff/entry.asp?504 . A compact view of label layout and speed.
- Web Form Design (2008, Rosenfeld Media, paid book): his full form research. I read only the book page and testimonials, not the book [14].

## Sources
1. https://www.lukew.com/about/ . Primary (his own bio). Read.
2. https://www.lukew.com/ff/entry.asp?933 . "Mobile First", 3 Nov 2009. Primary. Read.
3. https://www.lukew.com/ff/1117/mobile-first-helps-with-big-issues . 4 Jun 2010. Primary. Read.
4. https://mobile-first.abookapart.com/02-introduction and /04-chapter-2 (Constraints), /03-chapter-1 (Growth, only skimmed for stats). Primary. Read.
5. https://mobile-first.abookapart.com/06-chapter-4 (Organization). Primary. Read (first half).
6. https://mobile-first.abookapart.com/07-chapter-5 (Actions). Primary. Read.
7. https://mobile-first.abookapart.com/08-chapter-6 (Inputs). Primary. Read.
8. https://mobile-first.abookapart.com/09-chapter-7 (Layout) and /10-conclusion. Primary. Read.
9. https://www.lukew.com/ff/entry.asp?1945 . "Obvious Always Wins", 27 Apr 2015. Primary. Read.
10. https://www.lukew.com/ff/entry.asp?1649 . "Responsive Navigation: Optimizing for Touch Across Devices", 2 Nov 2012. Primary. Read.
11. https://www.lukew.com/ff/1071/touch-gesture-reference-guide . 20 Apr 2010. Primary. Read (the web page; the PDF was not read).
12. https://www.lukew.com/ff/1132/notes-on-mobile-first . 22 Jun 2010. Secondary (other people's notes on his talk). Read.
13. https://www.lukew.com/ff/entry.asp?504 . "Top, Right or Left Aligned Form Labels", 2 Apr 2007. Primary. Read.
14. https://www.lukew.com/resources/web_form_design.asp . Book page and reviews. Secondary. Read.
15. https://www.lukew.com/ff/1086/why-care-about-touch-interfaces . 5 May 2010. Primary. Read.
16. https://www.nngroup.com/articles/hamburger-menus/ . Pernice and Budiu, 26 Jun 2016. Secondary to this subject, primary research. Read.
17. https://www.uxmatters.com/mt/archives/2017/03/design-for-fingers-touch-and-people-part-1.php . Hoober, 2017. Secondary to this subject. Read.
