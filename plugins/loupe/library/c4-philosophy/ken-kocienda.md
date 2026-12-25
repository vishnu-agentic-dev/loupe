# Ken Kocienda
Who: Software engineer at Apple for about 15 years (from 2001). Worked on Safari, the iPhone keyboard and autocorrect, the iPad keyboard and Apple Watch. Wrote Creative Selection (2018). Before Apple he repaired motorcycles, worked in a newspaper library and taught English in Japan.
Why they matter for screen UI: He gives the best inside account of how a small team at Apple judged interface work: build a demo, show it, choose, repeat. Taste there was a working skill, not a slogan.

## What they believed
1. Great software comes from "creative selection": make many small variants as working demos, show them to a person with strong judgment, keep the best, and repeat. The name echoes natural selection. [1][2]
2. Seven elements matter in the work: inspiration, collaboration, craft, diligence, decisiveness, taste and empathy. [2]
3. Demos beat talk. An idea is real when someone can use it. Decisions were made on what people saw and touched, not on slides. [2][3]
4. Taste is a skill built by experience and by looking at many examples. It is a way of choosing, and it can be trained. This is Kocienda's argument in the book, and I know it from the book. [2]
5. Empathy for the user is part of engineering: he thought about what a person feels when a key press fails. [3]
6. One person owns each problem. Apple used the "Directly Responsible Individual". [4]
7. Craft and tools matter. He called Objective-C "one of the best languages ever for creating apps and frameworks", and he values a simple surface with depth under it. [7]
8. The early iPhone team had no product managers: in his words, it had either one, Jobs, or everyone was one [13]. In a 2023 post he named agile, design research and product management among the things the team did not do [8]. Judgment came from the team and from Jobs. [8][13]
9. Founders he watched up close (Jobs and Brian Chesky) were decisive but open to changing their minds, edited other people's work with clear feedback, demanded tangible work on tight iteration cycles, and kept their attention on meaning and value for customers. [10]
10. Choose with a clear head: he describes shipping the first iPhone OS without copy and paste, a hard cut to protect the core. [4]

## How they worked
- **Safari.** He joined with Don Melton. The team built on the Konqueror engine, and the focus was speed. A "trading" scheme found speedups elsewhere to pay for the cost of new features such as the back button. [2]
- **The keyboard problem.** Keys on a phone screen were too small for fingers. The head of the iPhone software team, Scott Forstall, kept typing his own name into test keyboards and got nonsense. The management pulled the whole Purple team off other work, and Kocienda says they were all keyboard engineers now. [3]
- **Five failed attempts.** Kocienda built five keyboard solutions over several weeks. Each failed for a different reason. [3]
- **Autocorrect inputs.** He wrote the iPhone autocorrect from the frequency of common words and the errors people most often make on a touchscreen. He joined the team in 2005 (late 2005 in this op-ed; July 2005 in a later post [14]), when the keyboard was still called a "science project". Jobs's aim was a screen with as few fixed buttons as possible, so the keyboard had to get out of the way when not needed. [9]
- **The turn.** On a walk around campus he decided the software needed a dictionary and an agent to check input against it. He modelled each word as an "ideal constellation", the shape made by joining the centres of its keys. The software compared the touched points with the shapes of dictionary words. [3]
- **The keyboard derby.** The team demoed rival keyboards to Forstall. The raw touch data of Kocienda's version looked like nonsense, and the software turned it into "Scott is my name". His version won. [3]
- **Earlier ideas.** The book traces the keyboard from large multi-letter keys backed by a dictionary to a return to single-letter keys with prediction and autocorrect. [2]
- **Demos to Steve Jobs.** Regular demo sessions put working software in front of Jobs and his lieutenants, and decisions came in the room. In an iPad keyboard demo, Jobs chose the layout with larger keys over a Mac-style layout with smaller keys. [2][4]
- **Prototype phase.** For more than a year the software team used tethered "Wallaby" prototypes. He first held a real iPhone in late 2006, shortly before the launch. [2]
- Secrecy was strict. He has been asked whether it helped or hurt. [4]
- Now (2025) he writes software with AI help and keeps review for himself: the AI writes the lines, he reads all of it and takes the same responsibility for what he merges. He works in phases and checklists, and stops the AI between phases to review. [11]

## What they refused
- Slides and long argument instead of a working demo. [2][4]
- Design research and product management on the first iPhone: by his own post, the team did not do them. [8]
- Shipping the full feature list on day one (no copy and paste at launch). [4]
- Hero worship of any one person. The a16z interview raised this question, and his stress on "virtuous collaboration" is his answer. [3][4]
- Keeping an idea because it was clever. Five keyboards were dropped before one worked. [3]

## Decisions to study
- **Constellation autocorrect.** Treat the touch as noisy input and match it to a likely intent. Lesson: the interface can forgive the finger. The best fix was in software, not in bigger keys. [3]
- **The keyboard derby.** Lesson: a public, comparative demo is a fair way to choose between ideas. [3]
- **iPad large-key choice by Jobs.** Lesson: when two layouts both work, choose the one that suits the hand. Comfort won over resemblance to the Mac. [2]
- **No copy and paste at launch.** Lesson: ship a smaller, coherent product and add later. [4]
- **Safari's speed trading.** Lesson: set a budget (speed) and make every feature pay for itself. [2]
- **Bas Ording's early scrolling demo** (inertia and rubber band) showed Kocienda that "computers are going to work like this". Lesson: a small demo can carry a whole direction. [3]

## Rules for screen UI (Loupe's reading)
1. Build a working demo before you debate. An AI should produce a runnable screen or prototype, not only a description. Check: each design decision links to something clickable.
2. Make several variants and choose. Check: for each key screen or control, at least three variants were built, and the note says why one was kept.
3. Compare in the same conditions and by the same judge. Check: variants run side by side on the same device with the same data.
4. Name one owner for each decision. Check: every open question has a name beside it.
5. Test on the real input, not the ideal one. Type with real thumbs, scroll with real fingers, use bad data. Check: the main control works with small targets, mistakes and slow networks.
6. Forgive the user. Match imprecise input to likely intent and offer a clear way to undo. Check: a wrong tap or typo costs one step to fix.
7. Choose the layout that suits the hand and eye, not the one that resembles another platform. Check: touch targets are comfortably large (at least 44 by 44 points on touch screens) and placed in thumb reach for primary actions.
8. Set a budget and make each feature pay. Check: a stated limit (load time, taps, screen count) exists, and added features say how they meet it.
9. Ship a smaller whole. Cut features that dilute the core, and list what is deferred. Check: a "not now" list exists and the core flow is complete without it.
10. Craft the details that no one asked for: spacing, alignment, motion timing, easing. Check: review at 200 percent zoom and in slow motion. Nothing is off by a pixel or jumps.
11. Judge by feeling as well as metrics. After checking function, ask "does this feel right?" and write the reason in words. Check: the review has one sentence on feel, not only a pass or fail.

## Tensions
- Kocienda's method relies on a rare judge (Jobs) with decades of taste. Teams without such a person get no benefit from "demo and choose". The AI case is stranger: who is the judge? A written taste standard, with human review, must stand in.
- Work without design research or product managers [8][13] suited one team at one moment. Research-led practice (for example Nielsen Norman Group work) would call this risky, and it works best for a team with a trusted judge.
- Creative selection makes many variants and throws most away. This costs time and money, and it fits only well-funded teams.
- Taste can hide bias. What the judge likes may not suit users unlike him or her.
- The account is Kocienda's view, limited to his own projects. It is a memoir, with the usual gaps. [2]

## Sources
Still unverified: the seven elements as a list (item 2 rests on the review [2]), the definition of taste, and iPhone details beyond the pages below. They come from my prior knowledge of the book. The book text was not fetched, and Wired's excerpt could not be found (every guessed wired.com URL returned 404). The author page lists Wired only for his autocorrect op-ed [9]. Belief 8 and the refusal on design research rest on his own post [8] and the full a16z transcript [13]. An earlier list of Hacker News headlines is no longer a source: headlines of posts that were not read are not evidence. Statements marked with source numbers come from the pages listed.
1. https://creativeselection.io (publisher/author site for the book; secondary)
2. https://www.macrumors.com/2018/09/04/creative-selection-kocienda-book/ (review; secondary)
3. https://hiddenheroes.netguru.com/hurst-han-kocienda (interview and article; secondary, with his words)
4. https://a16z.com/2019/02/24/apple-steve-jobs-software-product-design-process-ken-kocienda-creative-selection/ (summary page of an a16z interview; only the topic list was readable; secondary)
5. https://www.kocienda.com/ (author site; primary)
6. https://www.kocienda.com/tug (his later project page; primary)
7. https://kocienda.micro.blog/2021/05/09/stopping-time-an.html (his essay on Objective-C; primary)
8. https://bsky.app/profile/kocienda.bsky.social/post/3jv5iyzq55p26 (Kocienda, Bluesky reply, 7 May 2023, on critics of his account of the iPhone project; he names agile, design research and product management as things the team did not do; primary)
9. https://www.wired.com/story/opinion-i-invented-autocorrect/ (Kocienda, Wired op-ed on writing iPhone autocorrect; primary)
10. https://kocienda.micro.blog/2024/09/01/comments-on-founder.html (Kocienda, "Comments on Founder Mode", ten observations of Jobs and Chesky; primary)
11. https://kocienda.micro.blog/ (Kocienda, "Coding With AI All The Time", 2025; primary)
12. https://creativeselection.io (already item 1; its publisher blurb says the book covers demos to Jobs and an "evolutionary design model"; the seven elements are not listed there)
13. https://a16z.com/podcast/inside-apple-software-design/ (a16z Podcast: Inside Apple Software Design, Frank Chen and Ken Kocienda, 2019, full transcript; primary)
14. https://bsky.app/profile/kocienda.bsky.social/post/3juykxrepdt2z (Kocienda, Bluesky, 5 May 2023: he started on the iPhone project in July 2005; primary)
