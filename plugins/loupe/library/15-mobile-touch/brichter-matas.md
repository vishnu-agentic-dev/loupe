# Loren Brichter and Mike Matas
Who: two interface makers from the first iPhone years. Brichter made Tweetie, pull to refresh and Letterpress. Matas made much of the early iPhone UI, Push Pop Press and Facebook Paper. Where: USA, 2005 to now. Why they matter for screen UI: they show how direct manipulation, physics and one-thing-per-screen work in real apps, and where the same ideas cost something.

Contents: Life and influences, What they believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.

## Life and influences
- Brichter was born 15 Nov 1984 in Manhattan. A school teacher introduced him to Logo. He taught himself Cocoa in high school after he found the Mac OS X public beta. He studied electrical engineering at Tufts [1][4].
- In 2006 and 2007 he worked at Apple on the embedded graphics and imaging team for the first iPhone. He left when the first iPhone shipped, to move back to the US east coast. He says he did not own an iPhone when he left and still had a Motorola Razr [1][4].
- He founded atebits in 2007. First app: Scribbles for Mac, inspired by MacPaint, with a text-free interface. Then Tweetie for iPhone (19 Nov 2008) and Tweetie for Mac (Apr 2009) [1][3][4].
- Tweetie won an Apple Design Award in 2009. Tweetie 2 (Sept 2009) was sold as a new app, not a free update, and topped the App Store revenue chart. Twitter bought atebits on 9 Apr 2010 [3]. He built Twitter for iPad (2 Sept 2010) and left Twitter on 5 Nov 2011 [3].
- Letterpress (2012) came next. It uses his own UI layer in OpenGL, not UIKit. He sold the game in 2016 [1][4].
- Matas was born 23 Mar 1986 in Seattle. He worked at The Omni Group and co-founded Delicious Monster with Wil Shipley. Apple hired him at 19 (2005) [6][8].
- At Apple he shaped Photo Booth (the first one for OS X) and the camera, photos, maps and settings UIs of the first iPhone. Then he helped design the Nest thermostat UI [6][8].
- He co-founded Push Pop Press (with Kimon Tsinteris) and shipped Al Gore's "Our Choice" in 2011. Facebook bought the firm in Aug 2011. He led design of Paper (2014) and Instant Articles. He founded Lobe (bought by Microsoft in 2018) and joined LoveFrom, the studio of Jony Ive and Marc Newson, in Oct 2021 [6][7][8][12].
- They know each other from Apple. Matas asked Brichter to help with Paper's animation and transitions [9].

## What they believed
1. Do it the platform way, then extend it. Brichter says Tweetie did well because it "embraced the iPhone interface philosophy" and did not "invent its own wheel" [3].
2. A repeated UI chore can become a gesture. His refresh button wasted prime toolbar space, so he turned it into a pull [2].
3. The thing you touch should respond like a physical thing. Matas: pinch, lift and open a photo straight off the page; the video keeps playing while you zoom out [7].
4. Content first. Matas wanted "to put content first". Paper has no navigation bars and no on-screen buttons. It runs on a few simple gestures [8][9].
5. Use print ideas on a small screen. Matas asked how to bring print design into "a screen the size of a credit card" [8].
6. One idea per screen, like a museum. Each post fills the screen, and you flip through them one at a time [8].
7. A better container raises the quality of what goes in it. Matas saw a chicken-and-egg problem with feeds and built a beautiful frame and publishing tools to match [8].
8. Fit the work to what the hardware does well. Brichter likes Windows Phone's style because it asks the graphics hardware for things it does naturally [4].
9. Physics is simple. A simple simulation often gives a natural result [4].
10. Beginner shortcuts help later. Tweetie's swipe on a row reveals quick actions [3].

## How they worked
- Brichter writes his own UI engines. Scribbles used a custom OpenGL UI. TWUI was a UIKit-like framework for the Mac. Letterpress replaced UIKit parts, including the scroll view, to try things Apple's code did not allow [3][4].
- He targets the slowest device. For Letterpress, the iPhone 3GS and first iPad: "if it's fast on those, it's fast on everything" [4].
- His process is messy. He compares it to the "fog of war" in a game: wander, hit a dead end, double back [4].
- He built two versions of pull to refresh in one afternoon, with no user testing. He tuned the pull distance by hand until it "felt right": not so short that it fires by accident, not so long that it is hard to trigger [2].
- Before he left Twitter he kept a backlog of ideas from college. He cleared it in a few months. Letterpress took about two months of focused work [4].
- Matas works with a small team inside a large firm. Paper came from Facebook Creative Labs, a unit set up for separate, fast apps [8][11].
- Matas leads with a demo. In his TED talk he shows the book working on stage before he explains it [7].

## What they refused
- Cramming a refresh button into a toolbar corner [2].
- Plain stretched layouts on the iPad. Brichter's Twitter for iPad used sliding panels, and critics called it divisive [3].
- Dense vertical feeds. Paper has "not a trace" of the News Feed stream [8].
- Back buttons and nav chrome in Paper. It uses a down swipe to close a card and has no refresh button, since new cards fly in as posted [9].
- Giving away a full rewrite as a free update. Tweetie 2 was a new paid app. The iMore author reads this as a sign that he understood sustainable business [3].
- Brichter on Apple's later folders and Newsstand: "those are Band-Aids". They add layers onto a simple base [4].
- Using the same gesture for everything. Paper "all but ignored" pull to refresh, the gesture Brichter made, and found other ones [9].

## Decisions to study
- Pull to refresh (Tweetie 2, Sept 2009). Pull down: arrow and "Pull down to refresh". Past the threshold: arrow flips and the text says "Release to refresh". Release early: it cancels. Lesson: add a visible state at the threshold, since the gesture is new [2].
- Why it worked: it reuses the scroll bounce, which Apple built to be "delightful", and adds an action to it. The gesture is already where the user goes to see new items (the top) [2][3].
- Cell swipe in Tweetie (swipe a row to show reply, favorite, info) and sliding panels in Twitter for iPad. Both later spread to other apps (the iMore piece notes Facebook and Spotify) [1][3].
- Scribbles (2007): a drawing app whose interface is "entirely text-less", with one window that morphs between modes and hides buttons you do not need [3].
- Our Choice (2011): pinch a photo to open it, lift off the page, fold it back, keep video running while you pinch, and start on iPad, then pick up on iPhone. Infographics you explore with a finger [7].
- Facebook Paper (Feb 2014): grid of cards, flip in one direction, tilt the phone to look around a photo, pull down to close a story like an envelope, no back button [8][9][11]. It shut down on 29 Jul 2016 [11]. Lesson: a delightful interface does not guarantee a lasting product. The brand and the content supply also decide.

## Techniques and numbers
- Pull to refresh states: idle, pulling (below threshold), armed (past threshold), refreshing. Give each a visual cue and text [2].
- Threshold: set it by feel. Wide enough to avoid accidents, short enough to reach. (The sources give no number.) [2]
- Release is the trigger, not the pull. Releasing early cancels [2].
- Brichter says the old toolbar refresh button took "the most valuable real estate" for something mundane [2].
- Tweetie 2 earned about $50,000 a day at its peak and topped the paid chart in 2009 (as reported in the iMore article, citing a Wall Street Journal profile) [3].
- Letterpress: the interviewers called it smooth even on old hardware. Brichter said it was not perfect, since a few stutters came from doing too much work on the main thread [4].
- Pop, Paper's animation engine, was open-sourced in Apr 2014. It supports spring and decay animations. You can animate any property of any object, and you can update the target of a running animation to change course smoothly [10][11].
- Paper's grid: it used a grid to hold many content types without overload. It also used tilt as a separate gesture from scroll [11].
- Paper stats: users read 80 stories a day (Facebook figure, 2.5 months after launch) [11].
- Our Choice: over an hour of documentary video and interactive graphics, the same on iPad and iPhone [7].

## Rules for screen UI (Loupe's reading)
1. Turn a recurring button into a gesture only if the gesture reuses motion the user already makes. Check: pull to refresh sits on the scroll-to-top move. Does your gesture ride a move the user already does?
2. Show a state change at the point of no return, with a label for a new gesture. Check: the user can see and read what happens if they release now.
3. Let the user cancel by releasing early or moving back. Check: stop mid-gesture. Nothing happens.
4. Set a gesture threshold by hand on the real device. Check: five people try it. No accidental triggers and no one fails to trigger it.
5. Give direct objects direct responses. Pinch what you can zoom, drag what you can move. Check: every picture or card that looks touchable responds like a thing.
6. Keep media and state alive while the user moves around. Check: a video keeps playing when you zoom out or switch view.
7. Fill the screen with one idea at a time when content is rich. Check: each card or screen holds one item, with one clear way out.
8. Test on your slowest device. Check: frame rate holds on the oldest phone you support. If it drops, cut effects.
9. Use springs and decay, not fixed-time easing, for movement that follows a finger. Check: let go of a drag mid-motion. The object keeps momentum and settles without a jump.
10. Offer a visible fallback for any gesture-only action. Check: someone who cannot swipe can still do the action by tap. (Added from WCAG and Apple guidance; not their rule. See gesture-design.md.)

## Tensions
- Pull to refresh is old: Austin Garr (Co.Design, 2013) argued it should die since phones can refresh themselves. Brichter agreed in part and preferred "pull-to-do-action" [2]. A reply said manual refresh gives users assurance and fits slow networks [2].
- Critics say pull to refresh works like a slot machine lever and feeds endless checking [2]. Brichter has since said in a 2017 press interview that he regrets some of that effect (unverified: I could not open the source).
- Hidden gestures versus discoverability. Paper's down-swipe to close and tilt are invisible. Norman and Nielsen warn about that (see gesture-design.md).
- Custom UI engines give feel but cost accessibility and upkeep. Brichter said "I wouldn't recommend doing it" about replacing UIKit [4]. A custom engine may lack VoiceOver and Dynamic Type (unverified, general knowledge).
- Rams and Ive: Matas now works at LoveFrom with Ive. His "content first, no chrome" and physical response match Ive's calm approach. But Paper dropped visible nav entirely, which Rams's honesty rule would question.
- Facebook Paper's design won reviews but the product died. Matas's premise was that a nicer container raises content quality. The market did not agree [8][11].

## Go deeper
- Debug 1 with Loren Brichter (transcript): https://www.imore.com/loren-brichter-talks-opengl-tweetie-letterpress-and-future-interface . A long first-hand talk on custom UI, process and Tweetie.
- Hall of fame: Loren Brichter and Tweetie: https://www.imore.com/hall-fame-loren-brichter-and-tweetie . A good timeline with his blog quotes.
- Mike Matas, TED2011, "A next-generation digital book": https://www.ted.com/talks/mike_matas_a_next_generation_digital_book . A four-minute demo of touch-first reading.
- Wired, "With Its New App Paper, Can Facebook Overcome the Burden of Being Facebook?" (Feb 2014): https://www.wired.com/2014/02/inside-look-at-the-creation-of-facebook-paper/ . Matas on print, grid and museum pace.
- Pop animation engine README: https://github.com/facebookarchive/pop . How Paper's springs were exposed to developers.
- The Verge review of Paper (Feb 2014): https://www.theverge.com/2014/2/3/5373488/facebook-paper-app-review . The gestures, and Brichter's role.

## Sources
1. https://en.wikipedia.org/wiki/Loren_Brichter . Secondary. Read (used for dates only).
2. https://en.wikipedia.org/wiki/Pull-to-refresh . Secondary; it cites a 2016 email interview with Brichter and a Co.Design piece. Read.
3. https://www.imore.com/hall-fame-loren-brichter-and-tweetie . Rene Ritchie, 2013. Secondary, with quotes from Brichter's blog. Read.
4. https://www.imore.com/loren-brichter-talks-opengl-tweetie-letterpress-and-future-interface . Debug 1 transcript, Nov 2012. Primary. Read in part (about half).
5. https://usesthis.com/interviews/loren.brichter/ . Dec 2009. Primary. Read; low value for UI.
6. https://en.wikipedia.org/wiki/Mike_Matas . Secondary. Read.
7. https://www.ted.com/talks/mike_matas_a_next_generation_digital_book/transcript . TED2011. Primary. Read in full (via the page's embedded transcript).
8. https://www.wired.com/2014/02/inside-look-at-the-creation-of-facebook-paper/ . Kyle Vanhemert, 3 Feb 2014. Secondary with Matas quotes. Read.
9. https://www.theverge.com/2014/2/3/5373488/facebook-paper-app-review . Feb 2014. Secondary. Read.
10. https://raw.githubusercontent.com/facebookarchive/pop/master/README.md . Primary (the engine's README). Read first part.
11. https://en.wikipedia.org/wiki/Facebook_Paper . Secondary. Read.
12. https://www.mikematas.com/ . His portfolio (works and years). Primary. Read the list only.
