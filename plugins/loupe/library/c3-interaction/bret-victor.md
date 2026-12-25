# Bret Victor
Who: interface researcher (ex-Apple, now Dynamicland) who writes essays and talks on tools for thinking and on what an interface should show.
Why they matter for screen UI: he asks the hardest question about a screen: what does it let a person see and understand, and how soon? His answers favour showing data, tight feedback loops and less navigation.

## What they believed
1. Most software is for learning, not for making. Victor calls it information software. Its job is to help a person build a mental model. So it should be designed as graphic design (a picture that answers questions), not as a machine with buttons [3].
2. Interaction is a cost, not a feature. In information software every interaction is navigation through a data space. It makes the user know what to ask, learn how to ask, and track state. Use it "sparingly", as a last resort [3].
3. Screens are "magic ink". Print must show the same data to everyone. A screen can read the context (place, time, history, other open software) and show only what fits. Ask the user last [3].
4. People understand what they can see. A system that hides what it does cannot be understood. This holds for beginners and for experts [2].
5. Show the data and show comparisons (his reading of Tufte). Hidden state is a defect. Either remove the state or display it [2].
6. Feedback loops should be tight. A change in input must change the picture at once, so the person knows if they are on track. Long loops (submit, wait, read) break thought [3][2].
7. Create by reacting. A painter reacts to the canvas. Give people something on screen first, then let them shape it. Do not make them plan it all in their head [2].
8. Move between levels of abstraction. Work with one concrete case, then step up to all cases (show a whole trajectory instead of a snapshot), then step down again to explain a pattern. Insight lives in the move [5].
9. Text and pictures should be an environment to think in. Readers should be able to change an author's assumptions and see the result. Show several views of the same thing [6][7].
10. Creators need an immediate connection to what they make: no delay and nothing hidden between a change and its effect. This is the principle of his 2012 talk. He calls a violation a wrong, not only a poor guideline, because ideas start small and fragile and need a place to grow [9].
11. Hands matter. Touch screens are "Pictures Under Glass": they remove tactile richness and use one finger. Tools should use the body's real capabilities [4].
12. Predict from history. Software that forgets the user at each launch makes people repeat their context by hand. A last-value prediction (show what the user last looked at) is the cheapest start. Then the user only corrects it ("relative navigation": drag, zoom, confirm) [3].
13. A prediction needs a confidence level. Show likely items with more emphasis and unlikely items with less. Take feedback, explicit or implicit (a result the user ignores loses weight over time) [3].

## How they worked
- He builds working demos to make an argument. The essays are built around redesigns: Amazon search, Yahoo! Movies, a BART train widget, a Southwest flight search [3].
- He starts from a hard concrete case, then asks what a good picture of it would be. The train timetable turned from a table into a time-distance graph with no new data [3].
- He starts simple, changes one thing at a time, and gives himself direct control over time and parameters so he can skim, pause, compare [5].
- He builds his own visualisation tools when the standard ones cannot show behaviour [5].
- He treats critique as constructive: Learnable Programming is a point-by-point response to Khan Academy's live-coding editor, with a checklist [2].
- In "Inventing on Principle" he shows his own tools built from one principle. Code and picture stay in sync with no compile step. A number can be dialled with the mouse, and the picture changes as it moves. Autocomplete previews each choice as the cursor moves over it. Hovering a line of code highlights what it draws, and the reverse. A paused game can be rewound with a slider, and an edit re-runs the recorded input. He found a shimmer effect by dialling a loop count, and says such finds are impossible with compile and run [9].
- He asks a designer to pick one principle and follow it. He did not set out to find opportunities. He saw violations of the principle and fixed them [9].

## What they refused
- Interaction as the default answer to every need [3].
- Menus, drop-downs and alphabetical lists as the way to present choice. Point at a map or a calendar instead [3].
- Hidden state, and unlabelled numbers that the learner must tweak at random. His image: a microwave with unlabelled buttons [2].
- "Become the machine" as the way to understand a program. He calls it a mistake [2].
- Touch-screen futures that are "timid" extensions of today's glass slabs [4].
- The double standard where firms make beautiful brochures and ugly software [3].
- Single-purpose "systems" that lock data behind one screen. He wants small views on shared data, and a Swiss Army knife is his image for the weak integrated app [3].
- Live coding as the whole answer. He says immediate update is only a prerequisite. The learner still must know what to type. Get something on screen at once (default values, a selected completion), then let the person react [2].
- Static diagrams for dynamic things ("dead fish" is the title of one talk) [1].

## Decisions to study
- Time-distance train chart (Magic Ink). Same data as the timetable. A change of form shows speed, crossings and gaps at once. Teaches: choose the representation before the widgets [3].
- Yahoo! Movies redesign. Shows are plotted on a time axis with the current time shaded. The user scans one way instead of merging lists by theater. Teaches: arrange data to match the question [3].
- BART widget. A timeline for "when", a map for "where", a sentence for settings. Controls stay hidden until hover. Used mostly with no interaction. Teaches: show the answer, not a form [3].
- Amazon search redesign. One page: synopsis, contents, ratings with spread, reviews, related. Teaches: enough information to decide without clicking in and out [3].
- Learnable Programming's "follow the flow, see the state". Timeline of execution, scrubbing, values shown beside code. Teaches: show behaviour over time, not only the final result [2].
- Ladder of abstraction: the car-on-road overlay of paths across many turning rates, then a colour grid of all outcomes. Teaches: a comparison view beats one-at-a-time inspection [5].

- Learnable Programming's "make meaning transparent": label on hover instead of "help", and annotate the data, not only the code. Teaches: explain in context, in the place where the question arises [2].
- Learnable Programming's "start constant, then vary": the learner turns one number into a variable, then an argument, then a loop, and at each level can still adjust the result. Teaches: let people start with one concrete case and generalise step by step [2].
- Magic Ink's confidence idea: every guess carries a number from 0 to 1, and the view uses it for emphasis (size, contrast, colour, grouping) and drops items below a threshold. Teaches: show a guess as a guess [3].
- Google Maps critique: it opened on a whole continent, so the user had to type a place. A better start is the last place viewed, with a short list from history and calendar [3].

## Rules for screen UI (Loupe's reading)
1. Lead with the answer. The default view must show the most likely needed information with no input. Check: open the screen cold. Can a first-time user get the main fact (next train, balance, status) without a tap or a form?
2. Use context before questions. Prefer location, time and history to input fields. Check: for each form field, ask what the product already knows. Pre-fill it, or drop it.
3. Show state wherever it affects an action. Check: no control whose effect depends on a setting that is not visible near it. Applied filters, sort order, selected scope are on screen.
4. Show comparisons side by side. Check: when users must choose between options, the options share one view with the same attributes aligned. They do not need a click per item.
5. Choose the representation that matches the question. Time questions get a time axis. Place questions get a map. Settings get a sentence or a direct control. Check: write the user's question in one line. The chosen form must answer it at a glance.
6. Tight feedback. A drag, scrub or edit updates the result continuously. Check: the delay from input to visible change is under 100 ms for direct controls (see Nielsen's limits in nielsen-krug.md).
7. Cut navigation. Count taps to the main task. Check: if the user pages through screens only to reach data, merge them or use an overlay or a selector on the same page.
8. Label every number and control in place. Check: no unlabelled value that a user must change to learn what it does. Unit and meaning are visible.
9. Keep interaction for manipulation tasks (drawing, editing, composing). Check: classify the screen as read or make. Read screens must have few controls. Make screens need direct manipulation and fast feedback.
10. Start from the last state or a prediction, never from empty. Check: reopen the product after a day. It shows the last view or a likely view. If it opens at a default (a continent, an empty search, a blank form), justify it.
11. Preview before commit. When a user moves over or through choices, show the result of each one live. Check: hover or arrow through a menu of styles, filters or options. The preview changes with it, with no extra click.
12. Keep controls out of sight only when the default view is complete. Check: hover or reveal controls hold only secondary settings. Primary content never needs a reveal.

## Tensions
- Against Norman and Nielsen on visibility: Victor hides controls until hover in the BART widget. Norman and Tog say hidden features do not exist for users. Touch screens have no hover, so this trick fails on phones [3].
- Against Raskin on interaction cost: they agree interaction costs time, but Raskin fixes it with fast, habitual, modeless input (keyboard), while Victor removes it by showing predicted context.
- Context prediction can be wrong or creepy. A screen that guesses and is wrong, with no cheap way to correct it, does more harm than a plain form. Victor allows this by saying: start with a good prediction and let the user correct it [3].
- Mining email, calendar and open pages for context (his "information ecosystem") is a privacy cost that Magic Ink (2006) does not weigh. His later writing does: in 2015 he called personal data that lasts longer than anyone intended "an enormous and terrifying problem of its own" [10], and Dynamicland's 2024 FAQ says "A Realtalk system 'knows' as little as possible." [11]. Today it needs consent and a visible way to see why something was shown. His own limit is that a wrong guess must be cheap to fix [3].
- Magic Ink (begun in 2005, draft released on 15 March 2006) was written around desktop widgets. Most of its examples are read-heavy. It says little on apps that mostly create (editors, tools). There he is closer to Kay and Raskin.
- His "Pictures Under Glass" rant is a critique, not a UI rule. For shipping screens we cannot add haptics. The honest translation is: use big, direct, physical-feeling gestures and avoid tiny precise taps.

## Sources
1. https://worrydream.com/ (primary, index of works)
2. https://worrydream.com/LearnableProgramming/ (primary, 2012)
3. https://worrydream.com/MagicInk/ (primary, draft of 15 March 2006, begun in 2005; read in full: case studies, thesis, critique of interaction, prediction from history and environment, the design tool, the information ecosystem and the summary)
4. http://worrydream.com/ABriefRantOnTheFutureOfInteractionDesign/ (primary, 2011)
5. https://worrydream.com/LadderOfAbstraction/ (primary, 2011)
6. https://worrydream.com/ExplorableExplanations/ (primary, 2011 with 2024 note)
7. https://worrydream.com/MediaForThinkingTheUnthinkable/ (primary, talk page)
8. https://en.wikipedia.org/wiki/Bret_Victor (secondary)
9. https://jamesclear.com/great-speeches/inventing-on-principle-by-bret-victor (secondary; an unofficial third-party transcript of the CUSEC 2012 talk, not Victor's own text; the talk is video only, no official transcript was found, and profiles/bret-victor.md does not use this transcript)
10. https://worrydream.com/TheWebOfAlexandria/2.html (primary, "The Web of Alexandria (follow-up)", 26 May 2015)
11. https://dynamicland.org/2024/FAQ/ (primary, Dynamicland FAQ, Dynamicland Foundation, 2024)
Learnable Programming (2) was read to the end of the "Create by abstracting" section and the start of "Language"; the later language principles (decomposition, recomposition, readability) were not read.
"The Future of Programming" (2013) is video only, so this file did not use it; its page of references (https://worrydream.com/dbx/) was read for profiles/bret-victor.md.
