# Stephen Few (dashboards) and Cole Nussbaumer Knaflic (Storytelling with Data)
Who: Few is an American data visualisation consultant and author of Information Dashboard Design (2006). Knaflic is an American trainer, formerly in banking and at Google, and author of Storytelling with Data (2015). Where: United States, 2003 to now. Why they matter for screen UI: Few gives hard rules for screens that people monitor (dashboards, glanceable displays). Knaflic gives a plain method for screens that must persuade (reports, slides, explainers).

Contents: Life and influences, What they believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.

## Life and influences
- Few ran Perceptual Edge. His site is now an archive of his work from 2003 to 2017 [7]. His writing grew from Tufte and from vision research. He cites Tufte "more often than any other" [6].
- Few's books: Show Me the Numbers, Information Dashboard Design, Now You See It. (Titles: general knowledge, unverified; the dashboard book is named in [1][2].)
- He drew on situation-awareness research (Mica Endsley) for real-time displays [1].
- Knaflic worked in banking and discovered how the way data is shown changes the talk around it. At Google she built a data visualisation course used across the company. She started her blog in 2010 and left Google to teach. Her first book came in 2015, and her team now teaches in many firms [8].
- Her stated aim: "ridding the world of ineffective graphs" [8].
- She reads design theory beyond charts (affordances, accessibility, aesthetics) and applies it [10].

## What they believed
- A dashboard is a single-screen display for monitoring. The key word is "monitor" [1].
- Dashboards fail because of poor design, not poor technology. The root cause is "poor data presentation" [1][2].
- Vision is the fastest channel. Working memory holds about four chunks. A line of 12 values can be held as one chunk, so a good graph extends what the mind can hold [1].
- A good dashboard works like an external memory. Put everything to monitor within one eye span [1].
- Everything that does not express data or support it is a distraction. "Dashboards are not an appropriate venue for artistic expression" [1].
- Elegance comes from simplicity. The process is: understand the data and message, choose the medium (sentence, table, graph), then design each component clearly [6].
- Knaflic: understand the context first. Then choose an effective visual, remove clutter, focus attention, think like a designer and tell a story [unverified; the six lessons are the book's chapter plan, from general knowledge; her pages support the parts below].
- Not every graph needs a story. Use story when you need an action, an understanding, a discussion or a decision. Otherwise make the data available and well designed [11].
- Words do jobs: a takeaway title says what matters, a descriptive title says what it is, direct labels replace legends, annotations explain. Fewer words is not automatically better [12].
- Pick colour on purpose. She works in grey with one bright blue to guide the eye [9][10].

## How they worked
- Few: rank the measures by importance and give the top few space and weight. For a call centre he names three. Everything else is quieter [1].
- Few starts with context: target, past values, and range, so each number can be judged [1].
- Few revises specs in public. The bullet graph spec was revised until 2013 [3].
- Knaflic runs makeovers: take a bad Excel chart, then show the small steps that fix it (sort, label directly, remove colour that means nothing, highlight one thing) [9].
- She keeps presenting and sending separate. A live slide can be sparse because the speaker adds context. A leave-behind page must stand alone [13].
- If one deck must do both: takeaway titles, annotations, grey out the rest, build animation so the last frame still works, and use white boxes to hide parts live [13].

## What they refused
- Gauges, dials and traffic-light scoring. "Everything and therefore nothing" is salient on such a board [1][2].
- Gradients, glare, 3D and "dressed up" looks. Few shows an ad for a dashboard tool with shiny gauges [1].
- Pie charts. Slices are easy to judge only near 0, 25, 50, 75 and 100 percent [5]. Knaflic says the same and offers sorted horizontal bars [9].
- Meaningless colour. Colour should be an explicit choice, since darker slices look larger [9].
- Too many alerts. "Crying wolf" teaches people to ignore them [1].
- Giving the whole job to the machine. Over-automation disengages people [1].
- Letting Excel choose the design. "graphing your data with a tool like Excel should be the first step in your design process, not your last" [9].

## Decisions to study
- The bullet graph (Few, spec dated 2006 to 2013): one featured bar, one comparison tick, and grey ranges for poor, fair, good. It replaces a gauge in a small space [1][3].
- Sparklines on a dashboard: Tufte's invention, used by Few as small history lines next to each measure [1].
- Direct measure: show "percent over or under plan" instead of two bars to subtract [1].
- Red used for one thing only, as a small dot, and the rest in neutral tones [1].
- The pie makeover (Knaflic 2011): replace by sorted horizontal bar, label, grey [9].
- Takeaway titles and call-outs in slides [12][13].

## Techniques and numbers
- Working memory: about 4 chunks [1].
- Colour blindness: about 10 percent of men and 1 percent of women cannot tell red from green [1].
- Use no more than two types of alert on a real-time dashboard. Vary the intensity of one hue, so it still reads for colour-blind users [1].
- Bars must start at zero. A bar scale that starts at 40,000 made 90 percent of plan look like 50 percent [1].
- Bullet graph: featured bar about one third of the thickness of its container. Comparative mark is a short line across the bar. Second comparative at 75 percent black. Scale starts at zero [3].
- Colour rules: keep the background consistent; keep enough contrast with the background [4].
- Flicker and sound only for the truly urgent, and give users a way to turn them off [1].
- Visual monitoring in steps: overview, find what needs attention, look closer, then details [2].

## Rules for screen UI (Loupe's reading)
1. Give the most important measures a prominent place. Check: the few measures a user checks most are the biggest items and visible without scrolling.
2. Every number has context: a target, a past value or a range. Check: no bare number appears without a comparator.
3. Use colour for exceptions only. Check: with the screen in grey, only the items that need action stand out in colour. At most two alert types.
4. Never rely on red and green alone. Check: the same status also differs in shape, text or intensity.
5. Bars start at zero. Lines do not need to. Check: every bar chart axis shows zero at the base.
6. Show the measure the user needs, not the raw inputs. Check: if the user must subtract or divide to see the status, show the difference.
7. No gauges or 3D. Check: use bullet graphs, bars or lines. No dials, shadows or gradients in data.
8. Replace pies with sorted bars. Check: each chart has direct labels and no legend lookups.
9. Put words where they help: takeaway title, direct labels, one or two annotations. Check: the title states the conclusion, and nothing else repeats it.
10. Make "monitor" and "persuade" separate screens. Check: the dashboard has no story panel; the story page has no filters unless needed.
11. Flicker and sound are rare. Check: only one event type can blink or beep, and a mute switch exists.
12. Do not do for the user what they must understand. Check: the display supports the decision and shows the reason for any alert.

## Tensions
- Few says dashboards should be dense but quiet. Knaflic says focus the eye and tell one story. They agree on grey plus one accent. They differ on story: Few says monitor, Knaflic says "you don't always need to tell a story" for dashboards [1][11].
- Few's work is for experts in fast jobs. He says real-time dashboards must be "somewhat simpler" than ones read once a day [1]. A display read in motion, such as a vehicle screen, is a harder case still (my inference).
- Few is strict (no gauges, ever). Cairo says there are no universal rules, only reasoning (see cairo-lupi). Lupi would add decoration and human context where Few forbids it.
- The "four chunks" figure is a rule of thumb. Memory research has revised the number across time (unverified).
- Knaflic's work is consulting for business. The advice fits slides and reports more than interactive screens.

## Go deeper
- Few, "Dashboard Design for Real-Time Situation Awareness": a short paper that fits glanceable screens well. https://www.perceptualedge.com/articles/Whitepapers/Dashboard_Design.pdf
- Few, "Why Most Dashboards Fail": the one-page argument. https://www.perceptualedge.com/articles/misc/WhyMostDashboardsFail.pdf
- Few, "Bullet Graph Design Specification". https://www.perceptualedge.com/articles/misc/Bullet_Graph_Design_Spec.pdf
- Few, "Practical Rules for Using Color in Charts". https://www.perceptualedge.com/articles/visual_business_intelligence/rules_for_using_color.pdf
- Knaflic, "death to pie charts" and "the right words make the slide" on storytellingwithdata.com.
- Knaflic, Storytelling with Data (2015) and before and after (later): the method in full. Not read.

## Sources
1. https://www.perceptualedge.com/articles/Whitepapers/Dashboard_Design.pdf (Few, primary).
2. https://www.perceptualedge.com/articles/misc/WhyMostDashboardsFail.pdf (Few 2007, primary).
3. https://www.perceptualedge.com/articles/misc/Bullet_Graph_Design_Spec.pdf (Few, revised 2013, primary).
4. https://www.perceptualedge.com/articles/visual_business_intelligence/rules_for_using_color.pdf (Few 2008, primary).
5. https://www.perceptualedge.com/articles/visual_business_intelligence/save_the_pies_for_dessert.pdf (Few 2007, primary).
6. https://www.perceptualedge.com/articles/ie/elegance.pdf (Few 2004, primary).
7. https://www.perceptualedge.com/ (home page of the archive).
8. https://www.storytellingwithdata.com/about (Knaflic, primary).
9. https://www.storytellingwithdata.com/blog/2011/07/death-to-pie-charts (Knaflic, primary).
10. https://www.storytellingwithdata.com/blog/2011/07/what-makes-good-data-visualization (Knaflic, primary).
11. https://www.storytellingwithdata.com/blog/you-dont-always-need-to-tell-a-story-with-data (Knaflic, primary, undated post).
12. https://www.storytellingwithdata.com/blog/the-right-words-make-the-slide (Knaflic, primary, undated post).
13. https://www.storytellingwithdata.com/blog/when-one-deck-has-to-do-double-duty (Amy Esselman, SWD team, primary).

Limits: medium. I read Few's papers well. I did not read Information Dashboard Design or Storytelling with Data. Knaflic's six lessons come from my memory of the book. Few's "Common Pitfalls" paper did not extract.
