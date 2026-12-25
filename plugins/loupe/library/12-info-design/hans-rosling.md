# Hans Rosling and Gapminder
Who: a Swedish physician and statistician (1948 to 2017), professor of international health at the Karolinska Institute, co-founder of the Gapminder Foundation. Where: Sweden, Mozambique and the world stage, 2005 to 2017. Why he matters for screen UI: he is the model for showing change over time to a general audience. He made a chart into a live performance with one clear question, a correction of a wrong belief, and a data design that every viewer could drive.

Contents: Life and influences, What he believed, How he worked, What he refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.

## Life and influences
- Born in Uppsala in 1948. He studied statistics and medicine at Uppsala (1967 to 1974) and public health in Bangalore in 1972. He was district medical officer in Nacala, Mozambique (1979 to 1981) [7].
- He spent about 20 years on konzo, a paralytic disease caused by badly processed cassava in famine. He has said he worked with African institutions on hunger for two decades [1][7].
- At Karolinska he taught global health to top students. A pre-test shocked him (see below). That led to Gapminder [1][5].
- Gapminder: a non-profit he started with his son Ola and daughter-in-law Anna Rosling Rönnlund. The name comes from the London Underground warning "Mind the gap" (unverified: not found in the pages read on recheck).
- Gapminder developed the Trendalyzer software. Google bought it in March 2007 [7]. (Unverified: that Ola built it, and the name Motion Chart.)
- TED talks from 2006. Last book: Factfulness (2018, with Ola and Anna), published after he died of cancer in February 2017 [7][8].
- Also known as a sword swallower. He ended his second TED talk by swallowing a sword [7].

## What he believed
- The problem is not ignorance, it is preconceived ideas. Top students did worse than chimpanzees picking at random [1][5].
- Most people hold a picture of the world that was true when their teachers were born. "We" and "them" (rich West, poor developing world) is out of date [3][4].
- Data is often better than you think. The gaps between countries are larger than the errors in the data [1].
- Data is locked in databases and hard to find. It should be free, searchable and shown with good design [1].
- Averages hide too much. Split by region, country, then income group within the country [1].
- Facts must be shown with feeling and humour. The audience should be pulled in, not lectured [1][3].
- Time matters. Slow and steady change gets no news coverage, so people do not see it [5].
- The world is not a story of only good news: he lists five global risks (pandemic, financial collapse, world war, climate change, extreme poverty). He rejected the "optimist" label [7].
- Factfulness is "the stress-reducing habit of only carrying opinions for which you have strong supporting facts" [6].

## How he worked
- Test first. Before teaching he asked a pre-test (child mortality in five pairs of countries, one country in each pair at twice the rate of the other) [1].
- Ask the audience for their own definition. His students said: the West is "long life and small family", the Third World is "short life, large family". He turned that into the two axes of the chart. Then he showed that the data no longer fit their picture [1][3].
- Show a clear question and a reveal. "Are the students right? Let's see." Then run the animation [1].
- Narrate the chart like a sports commentator, and point at the movement [1].
- Use physical props when the screen is not enough: the 2010 box of "one billion people" (from IKEA) to show population growth [4].
- Gapminder surveys the public to find the biggest gaps in knowledge, and then builds teaching tools. The slow part is writing questions "precise and clear and yet not complicated" [5].

## What he refused
- Dividing the world into "developed" and "developing". He suggested four income levels (under $2, $2 to $8, $8 to $32, over $32 per day) [8].
- Regional averages for policy. "It's not relevant to have it on a regional level." [1]
- Boring statistics behind "stupid passwords" and price walls [1].
- Treating the cause of a problem as one thing. HIV in Africa: "Don't make it Africa. Don't make it a race issue. Make it a local issue." [3] (unverified: transcript not readable on recheck)
- Stories that blame a villain or use fear (two of the ten instincts in his last book) [8].

## Decisions to study
- The bubble chart in motion: x is children per woman, y is life expectancy, bubble area is population, colour is region, and the clock is the year. One screen shows four things and time [1][3].
- Trails. Switch on a path behind two chosen bubbles, to compare speeds (South Korea and Brazil) [1].
- Zoom into the group. Split sub-Saharan Africa into its countries, then into income fifths within a country [1].
- Log scale for income, justified by "our concept of economy is growth with percent" [1].
- The box of one billion people: an analogue, tangible unit for scale [4].
- Free tools. In 2009 he taught the audience how to use "Gapminder World" while correcting an axis live [3].

## Techniques and numbers
- Test result to remember: Swedish students scored 1.8 right out of 5 in the pair test (unverified: the number is not on the Gapminder page). A chimp would score 2.5 [5].
- Four income levels: under $2, $2 to $8, $8 to $32, over $32 per day [8].
- The ten instincts and their rule of thumb: gap (find the majority), negativity (expect bad news), straight line (imagine curves bend), fear (calculate risk), size (compare), generalisation (check categories), destiny (notice slow change), single perspective (use several tools), blame (look for the system), urgency (take small steps) [8].
- Bubble encoding: position x, position y, area, hue, time as animation, trail as history [1][3].
- Ask the question first, then let the data answer it [1].

## Rules for screen UI (Loupe's reading)
1. Start with a question the viewer can answer, then show the result. Check: the first view states the question, and the viewer can make a guess before they see the data.
2. Map the user's own words to the axes. Check: axis labels use terms from user research, not database column names.
3. Use animation only when time is the story, and give the viewer control. Check: there is a play and pause, a scrubber, and the end state is readable as a still.
4. Provide a history trail for chosen items. Check: a user can pin two items and see their paths.
5. Always allow splitting an average. Check: any aggregate has a one-click breakdown by group.
6. Label directly, and highlight the item you speak about. Check: the focus item is named on the chart; others are faint.
7. Use a log scale only when ratios matter, and say so. Check: the axis note says "log" and ticks double or ten-fold.
8. Make tangible units for large numbers. Check: big counts come with a comparison the viewer can picture (a box, a stadium, a city).
9. Give the data away. Check: each chart links to its source and offers download.
10. Test what people believe before and after. Check: for any educational screen, a one-question pre-check exists in the study plan.

## Tensions
- Animation is a performance device. As a still screen it hides numbers: viewers cannot compare two time points at once. Small multiples or a slope chart (Tufte, Few) can be better for analysis.
- Four to five encodings on a bubble chart is a lot. It works with a narrator and might fail for a lone reader (my view; unverified).
- Critics say Factfulness is too rosy. Christian Berggren calls the worldview one-sided, and Paul and Anne Ehrlich criticise its population claims [7][8].
- The "chimp test" is a clever dramatic frame, but it counts only questions chosen to surprise [5][8] (my reading).
- Rosling vs Lupi: both humanise data. Rosling uses humour and a clear message. Lupi uses slow, personal, hand-drawn context (see cairo-lupi).

## Go deeper
- "The best stats you've ever seen" (TED 2006): the one to watch first. https://www.ted.com/talks/hans_rosling_the_best_stats_you_ve_ever_seen/transcript
- "Let my dataset change your mindset" (TED 2009): the "we and them" talk, and how to use the tool. https://www.ted.com/talks/hans_rosling_let_my_dataset_change_your_mindset/transcript
- "Global population growth, box by box" (TED 2010): the analogue demo. https://www.ted.com/talks/hans_rosling_global_population_growth_box_by_box/transcript
- Gapminder Ignorance project: how the questions are written. https://www.gapminder.org/ignorance/
- Factfulness (2018), and Gapminder's notes at https://www.gapminder.org/factfulness-book/

## Sources
1. https://www.ted.com/talks/hans_rosling_the_best_stats_you_ve_ever_seen/transcript (primary, 2006).
2. https://www.ted.com/talks/hans_rosling_new_insights_on_poverty/transcript (primary, 2007; read in part).
3. https://www.ted.com/talks/hans_rosling_let_my_dataset_change_your_mindset/transcript (primary, 2009).
4. https://www.ted.com/talks/hans_rosling_global_population_growth_box_by_box/transcript (primary, 2010).
5. https://www.gapminder.org/ignorance/ (primary, institution page).
6. https://www.gapminder.org/factfulness-book/ (primary, book page, with a Rosling quote).
7. https://en.wikipedia.org/wiki/Hans_Rosling (secondary).
8. https://en.wikipedia.org/wiki/Factfulness (secondary, ten instincts table and critics).

Limits: medium. On recheck, the TED transcript pages [1][3][4] gave only the landing text, so claims that rest only on them (the 1.8 score, quotes, the log-scale reason, the box demo) are not re-confirmed. Gapminder pages [5][6] and Wikipedia [7][8] were re-read. I did not read Factfulness or the Gapminder Dollar Street pages. The ten instincts come from Wikipedia's table. The detailed claims about the design of the Trendalyzer come from his talks, not from the code or the design notes.
