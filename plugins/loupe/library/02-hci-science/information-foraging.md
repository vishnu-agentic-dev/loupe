# Pirolli and Card: information foraging
Who: Peter Pirolli and Stuart Card, researchers at Xerox PARC who proposed information foraging theory in the 1990s. Where: Palo Alto, USA, early 1990s to now (Pirolli is now at IHMC).
Why they matter for screen UI: the theory explains how people choose where to click, tap or ask next. Its key idea, information scent, gives a testable meaning to "clear labels" and to "the user can see where this leads".

Contents: Limits of this file, Life and influences, What they believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.

## Limits of this file
- I could not open the primary papers. Pirolli and Card (1995, CHI; 1999, *Psychological Review*), Chi et al. (2001) and Pirolli's 2007 book are behind paywalls or blocked here. Crossref confirmed only their titles and dates [9].
- The content below comes from the Nielsen Norman Group (NN/g) explainers, Wikipedia and the ecology pages Pirolli and Card borrowed from. Treat details of the theory as second-hand. Items from my general knowledge are marked "unverified".

## Life and influences
- Card is the PARC human factors researcher behind KLM and the Fitts's law study of the mouse (see card-moran-newell). Pirolli holds a PhD in cognitive psychology from Carnegie Mellon (1985) and a BSc in psychology and anthropology from Trent University. He worked at PARC, then was a professor of education at UC Berkeley, and is now a senior research scientist at the Institute for Human and Machine Cognition [4][5][8].
- In the early 1990s they noticed that how people hunt for information on screens looks like how animals hunt for food. They worked with psychologists to analyse user actions and the "information landscape" of links and descriptions, and found the same strategies [3].
- The source idea is optimal foraging theory from ecology in the 1970s. Animals are assumed to maximise energy gained per unit time. Eric Charnov's marginal value theorem (1976) says a forager should leave a patch when the rate of gain there falls to the average rate for the habitat [6][7].
- Ed Chi worked with Pirolli and Card in the late 1990s to turn scent into algorithms for models of web browsing and for reading interfaces [3].
- Pirolli later worked on sensemaking by analysts (with Card), human-AI interaction, and digital health [4][5].

## What they believed
1. People are "informavores". They constantly decide what to look for, whether to stay or move on, which link to follow, and when to stop [3].
2. A website is a patch and information is prey. A user keeps foraging while the rate of gain stays high enough [3].
3. Information scent is the user's imperfect estimate of the value a source will deliver, drawn from its representation (a link, a snippet, a picture) [1].
4. Scent is relative to a need. A link titled "Food" has high scent for someone looking for cheese and low scent for someone looking for face wash [1].
5. When scent stops getting stronger, users leave for another source [3].
6. People choose on two estimates: how likely the page is to hold the answer, and how long it will take to get it [1].
7. Scent comes from what the user sees and what the user already knows (brand, domain, others' reviews) [1].
8. People leave traces that raise or lower the scent for others: reviews, recommendations, tags. This is social foraging [1].
9. Evolved habits (answer fast from partial cues, save effort) drive web behaviour more than design rules do [3].

## How they worked
- They treated a user task as an economic problem: cost in time and effort, value in progress toward a goal. This is the "rational analysis" approach (unverified, from general knowledge).
- They built computational models that use text similarity between a goal and a link as a stand-in for scent. One example is SNIF-ACT (Fu and Pirolli, 2007) [3].
- They analysed web logs to infer what users wanted (Chi et al.) [3].
- Nielsen and NN/g turned the theory into usability checks: first-click tests, label tests, cross-references [1][2].

## What they refused
- A pure "usability rules" view. They wanted a mechanism that predicts which link a person will choose [3].
- Counting clicks as success. Clickbait gets the click and spends the trust, so the next visit loses scent [1].
- Relying on context alone. NN/g says designers often rely too much on the context around a link, especially on small screens where little context shows [1].

## Decisions to study
1. **"Food & Fitness" decoy (Nielsen 2004).** On a teen health site, a strongly labelled article ("What's the Right Weight for My Height?") did not hold the answer. Users decided the site did not have it. Lesson: strong scent to the wrong place hides the right one [2].
2. **Baby seats in "Automotive".** Users looked in the car section, found no baby seats and left. The product was elsewhere, with no cross-reference. Lesson: add "see also" links with their own strong scent [2].
3. **Cisco headline.** A headline full of brand names (NGFW, AnyConnect, Duo) gave no scent to outsiders. Lesson: jargon and brand terms are noise [1].
4. **Williams-Sonoma versus Harry and David.** The word "Christmas" has different scent on each site because the context differs. On mobile, Harry and David changed the label to "Christmas gifts". Lesson: be specific when context shrinks [1].
5. **Landing pages with a big image and little text.** Users cannot tell if they are on the right path, so they do not scroll or click. Lesson: put orienting words in the first screen [1].

## Techniques and numbers
- The marginal value theorem: leave a patch when the marginal capture rate falls to the average rate for the habitat. Stay longer if patches are far apart or the current one is poor [6].
- Four terms for a scent analysis: the real source, its remote representation, its true value (unknown until used), and its estimated value (what drives the choice) [1].
- Scent inputs the designer controls: link label, text and image next to it, page context, position (right-rail items are read as ads) [1].
- Scent inputs the designer controls less: brand trust, domain knowledge, social recommendations [1].
- Categorisation point: pictures should be typical of a category (robin for bird). A chicken takes longer to read as a bird [1].
- No numeric constants are given in the NN/g sources. The theory's numbers come from model fits I could not read.

## Rules for screen UI (Loupe's reading)
1. Label by the user's goal words. Check: show 5 people the label alone and ask what is behind it; at least 4 give the right answer.
2. Ban "More", "Learn more" and "Click here" as the only label. Check: every link makes sense out of context, as in a screen reader's link list.
3. Replace brand and jargon words with plain ones in navigation. Check: a new user reads each nav label without help.
4. Add a summary under a link that adds to the label. Check: the snippet holds a fact the label lacks.
5. Choose images that typify the category. Check: ask "what is this a picture of?"; the answer matches the label.
6. Orient on the first screen. Check: at first load the user can say what the page is, who it is for and what to do, without scrolling.
7. Be more specific on small screens. Check: each label on a phone is understandable if the surrounding context is hidden.
8. Do not let one strong label capture all searches. Check: for each item that lives in an unlikely place, a clearly labelled cross-reference exists in the likely place.
9. Show the payoff before the click. Check: lists show counts, previews or status, so the user can judge the value before the cost.
10. Make leaving and returning cheap. Check: one action returns to the previous patch with scroll and state kept.
11. Do not bait. Check: every headline or button delivers what its words promise.
12. Glanceable and voice: lead with the topic word. Check: the first word or glyph on a small display or in a spoken menu names the item (my inference from the theory).

## Tensions
- The theory assumes people maximise a rate of gain. Simon, in the same lab tradition, would say people satisfice. I could not check how Pirolli and Card handle this.
- Scent explains where people go but not why they stop reading. A calm design (Weiser) tries to cut foraging by pushing data to the periphery.
- Strong scent can hurt, as NN/g's own decoy cases show [2].
- Fitts and Hick describe the cost of aiming and choosing once a target is known. Foraging describes how a target is found. A full model needs both.
- Rams-style cutting of words can remove scent. A label needs enough words to carry the goal.

## Go deeper
- NN/g, "Information Scent: How Users Decide Where to Go Next": https://www.nngroup.com/articles/information-scent/
- Nielsen, "Deceivingly Strong Information Scent Costs Sales": https://www.nngroup.com/articles/wrong-information-scent-costs-sales/
- Wikipedia, Information foraging, for the model names and references: https://en.wikipedia.org/wiki/Information_foraging
- Pirolli and Card, "Information Foraging," Psychological Review 106 (1999): paywalled. Citation: https://doi.org/10.1037/0033-295X.106.4.643
- Pirolli, *Information Foraging Theory: Adaptive Interaction with Information* (Oxford). Not read.

## Sources
1. Budiu, "Information Scent: How Users Decide Where to Go Next," NN/g, 2020. https://www.nngroup.com/articles/information-scent/ (secondary).
2. Nielsen, "Deceivingly Strong Information Scent Costs Sales," NN/g, 2004. https://www.nngroup.com/articles/wrong-information-scent-costs-sales/ (secondary).
3. Wikipedia, Information foraging. https://en.wikipedia.org/wiki/Information_foraging (secondary).
4. Wikipedia, Peter Pirolli. https://en.wikipedia.org/wiki/Peter_Pirolli (secondary).
5. Peter Pirolli, home page. http://www.peterpirolli.com/index.html (primary, short).
6. Wikipedia, Marginal value theorem. https://en.wikipedia.org/wiki/Marginal_value_theorem (secondary).
7. Wikipedia, Optimal foraging theory. https://en.wikipedia.org/wiki/Optimal_foraging_theory (secondary).
8. Computer History Museum, Stuart Card biography. http://www.computerhistory.org/events/bio/Stuart,Card (secondary).
9. Crossref records for 10.1037/0033-295X.106.4.643 and 10.1145/365024.365325 (titles and dates only). https://api.crossref.org/works/10.1037/0033-295X.106.4.643 (metadata).
