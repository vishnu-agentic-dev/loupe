# Palm webOS (2009)
What it is: the phone OS Palm announced at CES in January 2009 for the Pre, with a UI designed by Matias Duarte's team. Where: USA (Palm, Sunnyvale), 2008 to 2011, then HP, later LG. Why it matters for screen UI: it made cards, gesture navigation and quiet notifications, and it shows how a small team can design a whole system around a few strong ideas.

Contents: What it is, History, What they believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.

## What it is
- A touch OS where each running app is a "card". You flick a card up to close it. You swipe sideways to switch [4][7][9].
- A gesture area under the screen. A half swipe goes back, a full swipe switches apps, a swipe up opens the launcher or card view [4][7].
- Notifications that arrive at the bottom of the screen and go away with a swipe [7].
- "Universal Search": type on the home screen and the phone searches and launches. Later called "Just Type" [4][7].
- "Synergy": it merges contacts and calendars from Google, Facebook and Exchange, and joins SMS and chat in one thread [6].
- It ran on web technology. The UI was HTML and JavaScript on WebKit [2].

## History
- Palm OS had grown old by 2007. The iPhone had shipped, and Palm's UI looked like its devices from ten years before [2].
- Jon Rubinstein, who had worked on the iPod at Apple, joined Palm in 2007. Elevation Partners funded the turn-around [2][10].
- Duarte came from Danger (Sidekick) and Helio. He was hired to lead Palm's UI after he turned down a Google job with his old boss Andy Rubin [2]. The Verge timeline puts his joining in September 2007 [2].
- The first plan, "Prima", was a custom light OS. Duarte prototyped cards and pop-up notifications in it, but it ran slowly and could not draw alpha shapes. "Matias couldn't get exactly what he wanted" [2].
- April and May 2008: two engineers proved a WebKit UI in a weekend. A small team built "Luna" in a month. Prima was dropped [2].
- January 2009: Duarte demoed the Pre at CES. He practised "like it was an Apple event" [2]. Reviewers were very positive; the Pre shipped on Sprint in June 2009 [2][9].
- Sales stayed low. HP bought Palm in 2010. Duarte left for Android in May 2010 [2][11]. HP stopped webOS hardware in 2011 [3]. LG now uses webOS on TVs [9].
- Late work: "Eel" (2011) mixed cards and panels. A new look called "Mochi" had soft white backgrounds, bold colour and big type. It was never shipped [3].

## What they believed
1. A product should help the user, as a hero's tool. Duarte wrote that design "makes heroes". The product is not the hero, and the villain is the interface that blocks the user's intent [8].
2. A phone UI can be spatial. Apps are objects you can see, move and throw away [4]. Duarte later praised Xerox PARC for "object relationships", not for copying a desk [13].
3. Leave the home screen quiet. Palm's idea was to keep it free so you can swipe cards, type to search and open the phone [7].
4. Do not interrupt. Notifications appear small at the bottom and leave on a swipe [7].
5. The web is a fine UI platform. Designers could change screens without engineers if the UI was HTML and JavaScript [2].
6. Gestures need a place. A touch strip below the screen kept thumbs off the content [4][7].

## How they worked
- Prototype early. Duarte and Daniel Shiplacoff prototyped the card interface, and Rich Dellinger the notifications, before the platform could run them [2].
- Run bake-offs. Palm made the two software teams build the same features in a fixed time. Luna won on speed and quality [2].
- Protect a small team. The ten-person Luna team took over a conference room, covered the windows and acted as a start-up inside the company [2].
- Rehearse the launch. The CES demo was practised all day with notes [2].
- Duarte read widely and learned from contractors who had worked with Apple, Frog and IDEO [1].

## What they refused
- A grid of small icons for multitasking. Palm showed live thumbnails of full screens [4].
- Modal pop-ups for events. Palm used quiet bars [7].
- Tabs in the browser. A new web page became a new card [6].
- Delete confirmations on swipe. A swipe removed a list item with no extra dialog [7].
- Settling for what the engine could do. Duarte pushed the platform choice because Prima limited the design [2].

## Decisions to study
- Cards as real running apps, in space. Bohn notes that iOS and Android later used a "most recently used" list. webOS cards were arranged spatially, could be moved, and later grouped in stacks [4]. Lesson: a list is fast to build; a spatial model is easier to understand but costs memory and effort.
- The gesture area. It gave one place for back, switch and launch [4][7]. Lesson: a fixed gesture zone frees the screen. It also hid features: Bohn calls much of it "fairly unintuitive" [4].
- Notifications that do not block. Gizmodo praised them as "informative without being intrusive" [7]. Lesson: tell, then get out of the way.
- Synergy. The idea was good. Engadget found it indiscriminate: every Facebook friend became a contact, with no gate [6]. Lesson: merging data needs control over what is let in.
- The web stack bet. It gave speed of design and some hard limits. Many apps open at once slowed the phone [7][2]. Lesson: the platform sets the ceiling for motion and memory.
- Mochi and Eel (never shipped). Panels that "breathe" like paper and a curved tab at the bottom to show a panel can be grabbed [3]. Lesson: show a handle where the gesture lives.

## Techniques and numbers
- Close an app by flicking its card up and off the screen [4][9].
- Gesture area: half swipe back, full swipe switch, swipe up for launcher [4][7].
- Quick launch bar with five apps; launcher of three pages [7].
- The Pre screen was 320 x 480 with a ripple effect at the touch point as feedback [7].
- Card stacks arrived in webOS 2.0 [9][12]. Responsive panels showed a list and a detail side by side on a tablet [3].
- Eel idea: link opens a new card to the left; you can shear a card to another stack [3].

## Rules for screen UI (Loupe's reading)
1. Show running things as objects the user can move and remove. Check: every active task or session has a visible card, tile or chip that can be dismissed with one gesture.
2. Notify at the edge, small, and let one gesture clear it. Check: no notification needs a tap on "OK" to disappear.
3. Keep a quiet home. Check: the home or idle screen has one main thing and fewer than seven items.
4. Give gestures a visible home. Check: every hidden gesture has a handle, strip or hint on screen at least the first time.
5. Do not add a confirm to cheap, reversible actions. Check: a swipe delete has an undo, not a dialog.
6. Gate merged data. Check: any import that adds items asks which ones, or shows a clear way to remove them.
7. Label quick-launch icons. Check: every icon in a launch bar has text or a first-run label (Gizmodo's complaint) [7].
8. Match the model to the memory budget. Check: the number of live cards or views is capped, and the cap is shown when reached.
9. Let search be the front door. Check: typing on the home view reaches any app or contact in two key presses.

## Tensions
- Cards as space versus a plain recent list. The simple list won in later phones [4].
- Duarte took the "real object" idea into Material, but dropped the gesture strip (see material-design.md). On a phone with no bezel it has no place.
- Metro (see metro-fluent.md) went the other way: content first, no cards. Duarte's card idea came back in iOS 7 and Android; critics argued about who copied whom [1][5].
- A quiet home screen can waste space. Gizmodo called it "so much wasted space" [7]. Calm and wasted are different; the test is whether the space is used by gestures.
- Hardware, carriers, speed and price decided the market. A strong UI did not save it [3][4]. Do not assume design quality sells alone.

## Go deeper
- Verge, "The inside story of Palm and webOS" (2012): how the web-based UI won over Prima. https://www.theverge.com/2012/6/5/3062611/palm-webos-hp-inside-story-pre-postmortem
- Verge, "The lost secrets of webOS" (2014): Eel and Mochi. https://www.theverge.com/2014/1/2/5264580/the-lost-secrets-of-webos
- Verge, "What the iPhone X borrowed from the Palm Pre" (2017): cards and gestures compared. https://www.theverge.com/2017/9/15/16300402/iphone-x-webos-palm-pre-cards-gestures-nostalgia
- Duarte, "Mama, tell me a story!" (2008): his reasoning on design and story. http://www.matiasduarte.com/2008/08/23/mama-tell-me-a-story/
- Engadget Pre review, part 2 (2009): honest reviewer view of Synergy and apps. https://www.engadget.com/2009/06/03/palm-pre-review-part-2-synergy-phone-media-applications/

## Sources
1. https://www.surfacemag.com/articles/matias-duarte-google-is-designing-our-lives/ (secondary)
2. https://www.theverge.com/2012/6/5/3062611/palm-webos-hp-inside-story-pre-postmortem (secondary)
3. https://www.theverge.com/2014/1/2/5264580/the-lost-secrets-of-webos (secondary)
4. https://www.theverge.com/2017/9/15/16300402/iphone-x-webos-palm-pre-cards-gestures-nostalgia (secondary)
5. https://www.engadget.com/2013/06/12/jon-rubinstein-os-x-and-ios-7-borrow-features-from-webos/ (secondary, Rubinstein quote)
6. https://www.engadget.com/2009/06/03/palm-pre-review-part-2-synergy-phone-media-applications/ (secondary)
7. https://gizmodo.com/5277499/palm-pre-review (secondary)
8. http://www.matiasduarte.com/2008/08/23/mama-tell-me-a-story/ (primary)
9. https://en.wikipedia.org/wiki/WebOS (secondary, dates)
10. https://www.businessinsider.com/history-of-the-palm-pre-2011-8 (secondary, part behind a paywall; only the visible text was read)
11. https://en.wikipedia.org/wiki/Mat%C3%ADas_Duarte (secondary)
12. https://www.theregister.com/2011/01/06/review_smartphone_palm_pre_2/ (secondary, webOS 2.0)
13. https://www.theverge.com/2014/6/27/5849272/material-world-how-google-discovered-what-software-is-made-of (secondary, Duarte on object relationships)

Not found: Palm's own webOS UI guidelines and the CES 2009 keynote transcript. Nearly everything here is journalism, not Duarte's own words, except source 8. His hire date comes from the Verge timeline (source 2) only.
