# Kathy Sierra
Who: US programming teacher, game developer, co-creator of the Head First book series, and author of Badass: Making Users Awesome (O'Reilly, 2015). Where: California and the developer-training world, 1990s to now. Why she matters for screen UI: she moves the aim of a product from "the user likes our product" to "the user gets better at what they came to do", and she treats the user's attention and mental effort as scarce.

Coverage note: THIN. I could not open her blog, the O'Reilly pages or the book text (blocked or not found). This file rests on Wikipedia, the publisher's description and chapter list (from a library catalogue), and one secondary summary of her 2015 Fluent keynote. Anything else I know of her ideas is marked unverified.

## Life and influences
- She studied exercise physiology at Cal Poly San Luis Obispo and worked about ten years in the fitness industry. Then she took programming classes at UCLA and taught a UCLA Extension course on "new media interactivity" [1].
- She led the new media team at Mind over Macintosh (a Los Angeles training centre), was lead programmer on children's and film-based games (Terratopia, 1998, among them), and was a master trainer for Sun Microsystems, teaching Java instructors and building certification exams [1].
- In 1998 she founded JavaRanch, an online community for Java programmers [1].
- With her partner Bert Bates she made the Head First series, which began with Head First Java in 2003. It teaches with "an unorthodox, visually intensive approach". Her books in the series got three Jolt Product Excellence nominations, and Head First Design Patterns won in 2005 and made Amazon's yearly top ten computer books for 2003 to 2005 [1].
- In 2005 she coined "The Kool-Aid Point", the point where detractors appear only because a topic has become popular [1].
- Her interest in cognitive science came from epilepsy: she had a first grand mal seizure at age four [1].
- In 2007 she was the target of online threats and doxing. She cancelled her ETech talk and withdrew from public blogging for years. She started the Serious Pony site in July 2013 [1]. I read only Wikipedia's account of this; take care and do not use it as a design example.
- Her book Badass: Making Users Awesome came out in 2015 (286 pages) [1][2].

## What she believed
1. A sustainable success is not an awesome product but an awesome user. Success is in the user's results: repeated, consistent, sustainable ones (publisher blurb, which follows her book's argument) [2].
2. Users should become skilled at what the product helps them do and be, not just at using the product [2].
3. If you cannot improve the product, improve what happens around and after use. Everything the user meets is part of the context, and small improvements can have a large effect [2].
4. Skill and motivation are the aim: help people become more skilful and, above all, stay motivated to move forward [2].
5. Mental effort is a limited pool. Plan for humans with scarce cognitive resources, not for "humanoids" with endless focus and perfect memory. Schools, bosses and tools often treat people as humanoids [3].
6. Cut "cognitive leaks". Her examples: meetings, and small frequent changes to an interface [3].
7. Practise in small pieces. A good sub-skill is one the learner can take from "can't do" to "mastered" in about three sessions of 45 to 90 minutes. If not, split it [3].
8. Do not waste time being mediocre. Cut the time spent at a middling level and move from "can't do" to "mastered" fast [3]. (The slogan "practice makes permanent" is unverified: the notes do not show it.)
9. Experts build skill through many high-quality examples in a short time, which lets the brain find patterns by itself. Her chicken sexer story: masters could not explain their method, but trainees improved by sorting and getting feedback [3].
10. Care about each other's mental resources: colleagues are humans, not humanoids [3].

## How she worked
- She taught first. Her design ideas come from running training for Java instructors and writing books that ask how a reader's brain takes in a new idea [1].
- Her keynote uses three "boards" (a way to sort what you can do): Board A, things you cannot do but need to; Board B, things you can do with effort; Board C, things mastered. Her three problems: too many items stuck in B, plateaus where C holds out-of-date or poor skills, and slowness [3].
- Her fix for a pile-up in B: move items back to A and relearn them in pieces. Her example: after 30 years of programming she started using an IDE two weeks before the talk and regretted not doing it earlier, because the lost mental effort was never recovered [3].
- The book's four parts (publisher's chapter list): The Challenge (Think Badass; The user journey); What Experts Do (Science of Badass; Building Skills; Perceptual Exposure); Help Them Move Forward (Remove Blocks; Progress + Payoffs); Support Cognitive Resources (Design; Reduce Cognitive Leaks; Escape the Brain's Spam Filter) [2].

## What she refused
- A product-first view of success. The product is a means; the user's skill is the end [2].
- Treating learners as humanoids [3].
- Learning by "quick-answer" tips alone (her reference was sites that tell you what to learn, such as Quora) [3].
- In general knowledge (unverified): feature bloat, and marketing aimed at "passionate" users without giving them power. I did not read the posts that make this case.

## Decisions to study
- Head First format (2003): visuals, conversation and puzzles to hold attention. She used the brain-science of memory to break the usual look of a technical book [1] (the reasons are general knowledge, unverified).
- The "badass" reframe: ask how fast a person can learn and build skills, not what a person must know. She opened her keynote with a dinner-party story in which guests could not agree what a developer must know [3].
- The decision to dedicate a whole book part to cognitive resources, including the interface (chapters "Design" and "Reduce Cognitive Leaks") [2].

## Techniques and numbers
- Three boards A, B, C [3].
- Sub-skill size: three sessions of 45 to 90 minutes [3].
- Book: 286 pages, 10 chapters in 4 parts (O'Reilly, 2015) [2].
- Head First Design Patterns: Jolt award 2005. Head First books on Amazon's top ten computer books list 2003 to 2005 [1].
- Many high-quality examples in a short time to build pattern sense [3].
- Unverified, from general knowledge: "minimum badass user" (the smallest set of skills at which users feel they get value), and the idea that adding features beyond a point lowers user happiness. Check them against the book before use.

## Rules for screen UI (Loupe's reading)
1. State the user's skill goal, not only the task. Rule: define what the person can do better after a month of use. Check: the brief has one sentence "after N weeks, the user can ...", and a way to see it.
2. Break the skill into pieces that fit in about three sessions. Check: each learning path or onboarding track has steps a person can finish in 45 to 90 minutes in at most three sittings.
3. Give feedback and progress with payoff. Rule: show real progress that matches the user's goal, not a points game. Check: each progress cue maps to a skill the user cares about.
4. Remove blocks before adding motivation. Rule: find what stops a user from moving on (jargon, missing example, long setup). Check: the top three drop-off causes are listed and fixed before a nudge is added.
5. Treat attention and memory as scarce. Rule: assume a tired user who forgot the last session. Check: each screen can be used with no memory of previous steps, and labels need no decoding.
6. Stop small frequent interface changes. Rule: moving buttons and renaming things costs users mental effort. Check: a changelog policy sets a limit on UI moves per quarter, with release notes for each.
7. Supply many good examples. Rule: show several correct, varied examples in context, not one. Check: each complex feature has at least three real examples at hand (her talk: the brain needs many exposures to good examples to tell signal from noise).
8. Keep the user in charge of their path. Rule: let people skip what they have mastered. Check: an expert can bypass teaching steps in one tap.
9. Count the users' success, not time in app. Rule: success metrics follow user outcomes. Check: the dashboard includes a user-outcome measure next to usage.
10. Keep context after use. Rule: design what happens after the session: summaries, next steps, help. Check: each core flow ends with a clear "what next" and a path to help.

## Tensions
- "Progress and payoffs" and "motivation" sit close to Fogg's and Eyal's tools. Whether it is good or manipulative depends on whose goal the payoff serves. My reading: her frame (user skill as the aim) is the test (see fogg-eyal).
- She asks designers to measure user success, but hard numbers are not in the sources I read.
- Cutting cognitive leaks matches calm technology (Amber Case) and Weiser: low demand on attention (see amber-case). But a skill-building product asks effort of the user on purpose. She separates useful effort (practice) from wasted effort (leaks); where the line sits is not given in my sources.
- I have little primary text. The summary of the keynote is by a note-taker, not Sierra.

## Go deeper
- Kathy Sierra, Badass: Making Users Awesome (O'Reilly, 2015). Not read.
- Her old blog "Creating Passionate Users" (headrush.typepad.com) and the Serious Pony blog (seriouspony.com). Not opened here (blocked).
- Her Fluent 2015 keynote, "Making Badass Developers" (video). Not watched; see the note-taker's summary [3].
- Fast Company, "Kathy Sierra's Guide to Making Breakthroughs Happen" (2009). Blocked here.
- Head First Java (2003), for the teaching method.

## Sources
1. Wikipedia, "Kathy Sierra" (secondary; the page was read in full except its last references)
2. Open Library catalogue entry for Badass: Making Users Awesome (publisher description via the work record, and the edition record with table of contents and 286 pages, O'Reilly 2015). https://openlibrary.org/works/OL17998106W and https://openlibrary.org/works/OL17998106W/editions.json (secondary: publisher text via catalogue; the HTML page is behind a bot check)
3. Deborah Edwards-Oñoro, "Fluent Conference: Kathy Sierra on Developers and Cognitive Resources" (22 April 2015), notes on Sierra's talk. http://www.lireo.com/fluent-conference-kathy-sierra-on-developers-and-cognitive-resources/ (secondary: notes by a listener; fetched through a summarising tool, so wording is not exact; curl is blocked)
