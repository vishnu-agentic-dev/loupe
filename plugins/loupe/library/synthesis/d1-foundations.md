# D1 Foundations: pioneers, HCI science, interaction design, psychology, taste and ethics
Contents: Scope, 1 Principles, 2 Patterns, 3 Numbers, 4 Lenses, 5 Tensions, 6 Gaps.

## Scope

Six fields: 01-pioneers, 02-hci-science, 03-ixd-founders, 17-psychology, 27-taste-essays, 23-humane-ethics (46 subject files). This file adds what the canon (`plugins/loupe/skills/review/`) and loupe:principles do not already say. Where a canon rule is only confirmed, it is not repeated.

What these fields add, in one line each:
- The canon says what good looks like. This layer says why it works, what it costs in seconds, and where the rule stops.
- It adds the time axis: episodes, interruptions, return, endings.
- It adds attention as a budget, and the periphery as a design space.
- It adds the moral test: a clean screen can still be a trap.
- It adds the warning label: several popular "laws" are misquoted or weak.

## 1. Principles

Each principle holds across at least two people. "Files" names the subject files (folder/file.md). "On screen" says what it changes.

**P1. Extend the person; the user stays the author.** Licklider's symbiosis, Engelbart's augmentation, Shneiderman's human-centred AI (high automation and high control at once), Winograd's worry about handing judgment to systems, Saffer's four AI verbs. Files: 01-pioneers/jcr-licklider.md, 01-pioneers/douglas-engelbart.md, 02-hci-science/ben-shneiderman.md, 02-hci-science/suchman-winograd.md, 03-ixd-founders/dan-saffer.md. On screen: every automatic or AI action can be directed, watched, changed and approved, and has a "not this" control.

**P2. Attention is the budget; spend the least that does the job.** Simon (information eats attention), Weiser (centre and periphery), Case (least attention, intrusion ladder), Harris (time well spent), Csikszentmihalyi (a fixed channel), Nass (multitaskers filter worse). Files: 02-hci-science/herbert-simon.md, 02-hci-science/mark-weiser.md, 23-humane-ethics/amber-case.md, 23-humane-ethics/humane-tech.md, 17-psychology/csikszentmihalyi-flow.md, 17-psychology/media-equation.md. On screen: tag every element "now" or "good to know"; the second kind is quiet; notifications are off unless critical or chosen.

**P3. Price the path in seconds before you build.** Card, Moran and Newell's operator times, Fitts and Hick, Tesler's complexity ledger. Files: 02-hci-science/card-moran-newell.md, 02-hci-science/fitts-and-hick.md, 01-pioneers/larry-tesler.md. On screen: the top three tasks have a written operator count, and the design with the lower total wins unless a reason is written.

**P4. Remove thinking steps before clicks.** A mental step (M, 1.2 s) costs six clicks (BB, 0.2 s). Novices verify every step, so they pay twice (11.9 s against 5.9 s for one drag). Files: 02-hci-science/card-moran-newell.md, 17-psychology/daniel-kahneman.md. On screen: no step asks the user to decide, find, recall or check something the system knows; the next action is visible where the eye already is.

**P5. Working memory is about four items and fades in about 20 seconds.** Miller doubted "seven" himself; Cowan and Johnson say four plus or minus one; Nielsen calls the seven-item menu rule a misconception. Files: 17-psychology/working-memory.md, 17-psychology/johnson-weinschenk.md, 02-hci-science/card-moran-newell.md. On screen: no value is carried from one screen to the next; a step needs four or fewer held items; long lists stay long but scannable (the limit is on memory, not on menus).

**P6. Space groups, at a ratio.** Wertheimer's strongest demo used 3 mm inside and 12 mm between groups. Fewer elements do not by themselves make a surer structure. Files: 17-psychology/gestalt-psychology.md. On screen: the gap between groups is at least twice the gap inside a group, and four times for a strong split. Lines and boxes come after space (this adds the number to the canon's proximity rule).

**P7. The one signal gets one unique feature.** A single feature (hue, size, motion) pops in under about 250 ms. A combination of two features does not pop; it needs a serial search. Files: 17-psychology/colin-ware.md, 17-psychology/gestalt-psychology.md. On screen: the key state differs from its neighbours in at least one channel by itself (for example only it is filled), with a second cue for colour-blind users; never "red and round" among "red squares and blue circles".

**P8. Ease is felt, and it sells belief, so keep it honest.** Fluent things feel true, liked and safe (Reber, Alter and Oppenheimer, Kahneman). Beauty raises perceived ease more than real ease (26 ATMs, 252 people) and can hide faults in a test. Low fluency makes people think harder. Files: 17-psychology/daniel-kahneman.md, 17-psychology/emotional-design.md. On screen: make the main path fluent; put deliberate friction (a plain sentence of consequence) only before pay, send and delete; judge beauty by task success, not by ratings.

**P9. Design the episode: the middle, the worst moment, the end, and the return.** Peak-end (Kahneman), the whole action and the interrupted user (Laurel), time as a dimension (Moggridge), Hora and Tempus (Simon), 23 minutes to return after an interruption (Gloria Mark via Harris). Files: 17-psychology/daniel-kahneman.md, 03-ixd-founders/brenda-laurel.md, 03-ixd-founders/bill-moggridge.md, 02-hci-science/herbert-simon.md, 23-humane-ethics/humane-tech.md. On screen: fix the middle first (peak-end must not hide a bad middle); work saves at each whole step; on return the screen shows where the user was and the next step with no tap.

**P10. Select, then act; and count the strokes a rule costs.** Bush calls selection the prime act; Sutherland points then presses; Tesler made editing noun-first and modeless. Tesler also shows the cost: fewer strokes can bring a mode back (Gypsy 4 strokes, BravoX 2, Star 3 but modal). Files: 01-pioneers/vannevar-bush.md, 01-pioneers/ivan-sutherland.md, 01-pioneers/larry-tesler.md. On screen: the user picks the object first and sees only the actions that fit it; any shortcut that saves strokes by adding a mode gets a visible sign and a one-step exit.

**P11. Show the result every frame while the user acts.** Sutherland's light-pen loop, Atkinson's flicker-free offscreen drawing and FatBits, Shneiderman's dynamic queries (under 100 ms as a slider moves) and lift-off touch. Files: 01-pioneers/ivan-sutherland.md, 01-pioneers/bill-atkinson.md, 02-hci-science/ben-shneiderman.md. On screen: drag, resize, filter and draw show the final result during the gesture, never only after release; touch commits on lift, so the user can slide to correct.

**P12. Content keeps its structure, its names and its origin.** Engelbart's outlines and statement links, Nelson's links that do not break and visible versions, Bush's trails. Files: 01-pioneers/douglas-engelbart.md, 01-pioneers/ted-nelson.md, 01-pioneers/vannevar-bush.md. On screen: rename or move an item and links still work; a quote, import, paste or AI answer shows its source; one long document offers an outline view and a filter.

**P13. Goals last; tasks change; write the goal for a named person.** Cooper's goals over tasks and one primary persona, Kolko's insight statement and value proposition, Zhuo's unambiguous outcome. Files: 03-ixd-founders/alan-cooper.md, 03-ixd-founders/jon-kolko.md, 27-taste-essays/zhuo-rubin.md. On screen: each flow starts from one goal sentence for one person; steps that serve only the tool ("excise") are cut; success is a testable sentence ("8 of 10 testers finish without help"), not "a clearer model".

**P14. Behaviour is the material: do, feel, know.** Verplank's three questions and button or handle; Saffer's trigger, rules, feedback, loops. Files: 03-ixd-founders/bill-verplank.md, 03-ixd-founders/dan-saffer.md. On screen: each control has a written do/feel/know line; continuous values get a handle (slider, dial, drag) plus a typed or stepped path for precision; feedback appears where the trigger was.

**P15. A product with words, voice or motion is a social actor; choose its manners.** Reeves and Nass (people apply social rules to computers), Mailchimp (one voice, many tones), Walter and Norman (personality exists whether designed or not), Clippy as the wrong lesson. Files: 17-psychology/media-equation.md, 17-psychology/emotional-design.md. On screen: the product is polite before it is charming; no face or mascot stands in for manners; tone falls to plain at failure; no ratings are collected inside the thing being rated.

**P16. "No" costs what "yes" costs.** Brignull's 18 deceptive types, Mathur's five traits (asymmetric, covert, deceptive, information hiding, restrictive), Sunstein's persuasion test, GDPR's "freely given". Files: 23-humane-ethics/deceptive-patterns.md, 23-humane-ethics/bowles-monteiro.md. On screen: accept and decline share size, weight and position; consent boxes start unticked; cancel takes no more steps than sign-up; the full price shows before payment details.

**P17. Success is the user's outcome, and every session can end.** Harris (positive hours minus hours spent), Sierra (better users, not more use), Case (calm), Weiser ("being human"). Files: 23-humane-ethics/humane-tech.md, 23-humane-ethics/kathy-sierra.md, 23-humane-ethics/amber-case.md. On screen: finishing an item offers "done", not the next item; no autoplay, endless feed or streak by default; the main metric in a spec is a task done or an outcome the user rates.

**P18. Look past the user: bystanders, misusers and the next owner.** Friedman's direct and indirect stakeholders, Costanza-Chock's affected people, Bowles' sunlight and future owners tests. Files: 23-humane-ethics/friedman-costanza-chock.md, 23-humane-ethics/bowles-monteiro.md. On screen: a brief lists who could be hurt and one design change for each; each data store would be safe in hostile hands; each growth tactic survives being read aloud as a headline.

**P19. Taste is trained by volume and judged against a reference.** Glass's gap and weekly cadence, Graham's "exacting taste plus the ability to gratify it", Zhuo's Eye and Hand, Rubin's felt signals. Files: 27-taste-essays/ira-glass.md, 27-taste-essays/paul-graham.md, 27-taste-essays/zhuo-rubin.md. On screen (for the builder): each design pass writes at least three concrete defects and three differences from the best reference; if you cannot name them, you cannot judge the screen.

**P20. Every "law" has conditions; quote the condition with the law.** Hick is logarithmic and needs ordered choices; seven is four; grouping factors are graded; priming did not replicate (about 25 percent replication in social psychology). Files: 02-hci-science/fitts-and-hick.md, 17-psychology/working-memory.md, 17-psychology/daniel-kahneman.md, 17-psychology/_cluster.md. On screen: no design decision rests only on one famous small study; when a rule is cited in a spec, its limit is cited too.

## 2. Patterns

| Pattern | When | How, with numbers | Source |
|---|---|---|---|
| Operator count (KLM) | Comparing two flows, before code | List K, P, B, H, M per task; insert M at task start, strategy choice, recall, search, parameter, check; add times (section 3). Run for novice and expert. Compare totals, not absolute values | card-moran-newell.md |
| Complexity ledger | A task feels hard; deciding where to put a feature | For each hard task write who pays: user, app or platform. Move cost to the system (defaults, formatting, checks) | larry-tesler.md |
| Centre or periphery tag | Any dashboard, status bar, glanceable or ambient screen | Tag every element "now" or "good to know". "Good to know" is small, low contrast, still; it moves to the centre only on a real change, and the user can pin or demote it | mark-weiser.md, amber-case.md |
| Intrusion ladder | Every alert, notification, sound or haptic | Rungs: quiet light or count, then tone or haptic, then banner, then alarm. Map each alert to one rung. Only danger uses the top rung. All but critical alerts off on first run | amber-case.md |
| Ambient ramp | A status that changes (arrival, battery, distance) | Change gradually: grow as the event nears, hold while it lasts, fade after. No sudden jump unless the change is urgent | amber-case.md |
| Delay on state loss | A connection, device or sensor drops | Pause the dependent action (music stops when headphones unplug); show the state; resume on return | amber-case.md |
| Checkpoint and resume | Any flow over one screen, any form, any editor | Save at each whole step (Simon's ten-part modules). On return, open at the last whole step with partial input kept and the next step shown | herbert-simon.md, brenda-laurel.md |
| Dynamic query | Filters and sliders over a list, map or chart | Results update during the drag, under 100 ms; counts update with them; no "Apply" button for cheap filters | ben-shneiderman.md |
| Lift-off commit | Small or dense touch targets, keyboards, maps | Highlight on touch-down, follow the finger, commit on lift; slide off to cancel | ben-shneiderman.md |
| Gist, navigate, filter, details | Voice and audio output, long spoken answers | The audio form of overview first: say the gist in one sentence, then offer next, skip, filter and "more" | ben-shneiderman.md |
| Payoff preview (scent) | Links, menu labels, search results, cards that lead somewhere | Label in the user's goal words; show count, status or preview before the click. Label test: 4 of 5 people name the right content from the label alone | information-foraging.md, 02-hci-science/_cluster.md |
| Microinteraction card | The five main moments of a screen | Write trigger, rules, feedback, loops and modes for each. Feedback sits at the trigger. Undo where it changes data | dan-saffer.md |
| Do/feel/know card | Every new control | Three lines: what the user does, what they feel back, what they must know. "Know" never says "they will figure it out" | bill-verplank.md |
| AI control quartet | Any AI feature | Direct (say what to do), monitor (see what it is doing), iterate (change part of the result), approve (nothing ships without a yes). Plus "not this" on each automatic choice | dan-saffer.md, ben-shneiderman.md |
| Provenance tag | Quotes, imports, pastes, AI answers, merged data | A visible link to the source item and its date; the source lists inbound links | ted-nelson.md, vannevar-bush.md |
| Symmetric choice | Consent, cookies, upsell, cancel, permission prompts | Same size, weight and place for yes and no; neutral words for no; unticked boxes; cancel path no longer than sign-up | deceptive-patterns.md |
| Natural end | Feeds, media, lessons, any repeatable content | After the item: a "done" state and a calm summary. No autoplay, no endless scroll, no streak that punishes absence, unless the user turns it on | humane-tech.md |
| Voice and tone map | All UI copy, voice prompts, agent replies | One voice described in three words; a table of user states (success, waiting, error, loss) with the tone for each; error text is the plainest | emotional-design.md |
| Harm list and hazard map | New product, new data store, new growth feature | List direct users, indirect people, likely misusers; one harm and one design change each. Overlay hazards on the flow map. Run the sunlight and future owners tests | friedman-costanza-chock.md, bowles-monteiro.md |
| Novice watch | Each build of the main flow | Watch one first-time person do the main task without help. Note where they stop and look at the tool (a breakdown). Design those points | larry-tesler.md, suchman-winograd.md |
| Dated screenshot log | Any design that changes over many passes | Keep a dated screenshot of each state (Atkinson's Polaroids for the Lisa). Compare before and after each pass | bill-atkinson.md |
| Reference diff | Judging a generated or new screen | Put the screen next to the best reference for its job. Write three specific differences and which one is better and why | zhuo-rubin.md |

## 3. Numbers

Sureness: strong (primary source read, or widely replicated), medium (secondary source or old data), weak (one study, anecdote, or marked unverified in the file). Values already in the canon (100 ms, 1 s, 10 s, 44 pt, 4.5:1) are not repeated.

**Time: operators and perception**

| Value | What | Source | Sureness |
|---|---|---|---|
| K 0.12 / 0.20 / 0.28 / 1.2 s | Keystroke: expert, skilled, average (design point), worst | card-moran-newell.md (Kieras) | medium |
| P 1.1 s (0.8 to 1.5) | Point with a mouse | card-moran-newell.md | medium |
| B 0.1 s, BB 0.2 s | Button press or release; one click | card-moran-newell.md | medium |
| H 0.4 s | Move hand between keyboard and mouse | card-moran-newell.md | medium |
| M 1.2 s (book 1.35; 0.6 to 1.35) | One mental act: decide, recall, find, check | card-moran-newell.md | medium |
| 11.9 s against 5.9 s | Same drag-to-trash, novice against expert | card-moran-newell.md | medium |
| 100 ms (50 to 200) | Perceptual cycle; cognitive and motor cycles about 70 ms | card-moran-newell.md (MHP) | medium |
| 230 ms (70 to 700) | One eye movement | card-moran-newell.md | medium |
| 200 ms / 1,500 ms | Half-life of a visual image / an auditory image | card-moran-newell.md | medium |
| under 200 to 250 ms | Preattentive pop-out on a full display | colin-ware.md, gestalt-psychology.md | strong |
| 0.08 s / 0.7 s | Startle reflex / conscious click on a seen button | johnson-weinschenk.md | medium |
| 3 or more per second | Eye jumps | johnson-weinschenk.md | strong |
| about 20 s | Information in short-term memory fades | working-memory.md (Nielsen) | medium |
| 7 s (5 to 226) | Working-memory half-life in the MHP | card-moran-newell.md | medium |
| about 3 s | The psychological present | daniel-kahneman.md | medium |
| about 95 ms per bit | Fitts slope (stylus, mouse); doubling distance adds about 0.1 s | fitts-and-hick.md | medium |
| 4 to 5 bits/s; touch about 7 | Pointing throughput, mouse and touch | fitts-and-hick.md | medium |
| T = b log2(n + 1) | Hick: choice time grows with the log of options, and only for ordered, known options; a random list is a linear scan | fitts-and-hick.md | strong |
| under 100 ms | Dynamic query update while a slider moves | ben-shneiderman.md | strong |
| yellow 3 to 5 s, decide in about 1 s | Saffer's zone of decision (traffic light) | dan-saffer.md | weak |
| about 23 min; every 3.5 min | Return to a task after interruption; self-interruption rate (Gloria Mark) | humane-tech.md | medium |
| 110 bits/s; 60 for speech | Whole attention channel; one voice uses about half | csikszentmihalyi-flow.md | weak |

**Size and space**

| Value | What | Source | Sureness |
|---|---|---|---|
| 1 cm by 1 cm, gaps 2 mm | Touch target floor in physical size; size first, gap second | fitts-and-hick.md (NN/g) | medium |
| 1.6 to 2 cm; 2.5 cm | Adult fingertip width; thumb contact | fitts-and-hick.md | medium |
| about 7 mm and about 64 pt | 44 pt on an iPhone (163 pt per inch) is about 7 mm; 1 cm is about 64 pt (my arithmetic) | fitts-and-hick.md, gruber-vinh.md | strong (arithmetic) |
| smaller side | Fitts width of a rectangle is its smaller side | fitts-and-hick.md | medium |
| 4 px (1.7 by 2.2 mm) | Touch matched the mouse with lift-off and stabilisation | ben-shneiderman.md | weak (scan unread) |
| 1 to 4 (3 mm, 12 mm) | Gap inside to gap between, Wertheimer's strongest grouping | gestalt-psychology.md | strong |
| at least 1 to 2 | Working default for UI grouping | 17-psychology/_cluster.md | weak (stated default) |
| about 1 percent / 50 percent | Fovea share of retina / of visual cortex; a thumbnail at arm's length is the sharp area | johnson-weinschenk.md | strong |
| 8 times | FatBits magnifier for pixel work | bill-atkinson.md | medium |

**Limits and counts**

| Value | What | Source | Sureness |
|---|---|---|---|
| 4 plus or minus 1 | Chunks held when chunking is blocked; design with four | working-memory.md (Cowan, Johnson) | strong |
| 7 effective, 3 pure | MHP working memory | card-moran-newell.md | medium |
| 6 to 7 categories, 2.5 bits | Absolute judgment on one coded dimension | working-memory.md (Miller) | strong |
| 5 safe, 7 max | Coded colours or lines without a legend | colin-ware.md (Few) | medium |
| about 6 | Objects counted at a glance | working-memory.md (Miller) | strong |
| 2.4 times | Top quarter of users against bottom quarter on complex tasks | working-memory.md (Nielsen) | medium |
| 1, 10, 100 | Paging speeds per lever step (Bush's memex) | vannevar-bush.md | strong |
| 5 keys, 31 chords; 10 characters | Engelbart's keyset; above about 10 characters people went back to the keyboard | douglas-engelbart.md | strong |
| 18.7 percent faster, 6.3 percent errors | Voice against mouse commands (16 users), with more memory errors | ben-shneiderman.md | medium (old) |
| 5 min | Give a video digest (chapters, summaries) above this length | johnson-weinschenk.md | weak |
| 3 to 7 items | Mod's subcompact issue size | craig-mod.md | weak (taste) |
| 1,818 patterns on 1,254 of about 11,000 sites (11 percent) | Mathur et al. 2019 shopping crawl; more popular sites used more | deceptive-patterns.md | strong |
| 18 types; 5 traits; 31 banned | Brignull's types; Mathur's traits; EU UCPD always-banned practices | deceptive-patterns.md | strong |
| 26 ATMs, 252 people | Aesthetic-usability study: beauty tracked perceived, not real, ease | emotional-design.md | medium |
| about 25 percent | Replication rate reported for social psychology (OSC 2015) | daniel-kahneman.md | medium |
| 28 min to under 1 min | Copier jam clearing after Suchman's video study | suchman-winograd.md | medium |
| 81 points in 6 categories | Calm Tech certification (spec not public) | amber-case.md | weak |

**Process**

| Value | What | Source | Sureness |
|---|---|---|---|
| 2 of 3 of the time | Rewriting share of a short essay (44 of 67 min) | paul-graham.md | weak (anecdote) |
| one piece a week or month | Glass's finishing cadence; make a fourth more than you ship | ira-glass.md | medium |
| 3 sessions of 45 to 90 min | Size of one learnable sub-skill | kathy-sierra.md | weak |
| about 85 percent | Share of thinking work spent on preparation (Licklider's self-study) | jcr-licklider.md | weak (one person) |
| 6 devices | Engelbart and English mouse trials, speed and errors | douglas-engelbart.md | strong |

## 4. Lenses

New lenses in the style of `skills/review/references/lenses.md`. Each question has a check on the screen, the code or a screenshot.

**Which lens when (additions)**

| Work | Lenses |
|---|---|
| Comparing two flows, forms, editors | Cost of the path |
| Notifications, status, dashboards, glanceable and ambient screens | Attention and periphery |
| Dense screens, charts, multi-step flows | Perceptual load |
| Onboarding, checkout, any flow with an ending | The episode |
| Editors, canvases, documents, AI output | Structure and modes |
| New controls, gestures, AI features | Behaviour |
| Copy, voice apps, chat, agents | The social actor |
| Consent, pricing, growth features, data | The honest exit |
| Any app before release | Fundamentals and speed |
| The builder's own process, AI-made screens | Taste practice |

**Cost of the path (Card, Moran and Newell; Fitts; Hick; Tesler)**
- **Seconds, not opinions.** Check: the top three tasks have an operator list and a total for each design.
- **Thinking steps.** Check: count the M steps; each one names what the system could know instead.
- **Hand moves.** Check: the main task does not switch between keyboard and pointer more than once.
- **Far, small targets.** Check: the most used target is the largest and nearest; edge targets used on desktop only.
- **Ordered choices.** Check: long option lists are sorted by a rule the user knows (alphabet, time, frequency).
- **Who pays.** Check: the ledger names user, app or platform for each hard step, and the user pays least.

**Attention and periphery (Weiser, Case, Simon, Harris)**
- **Centre or periphery.** Check: every element carries a "now" or "good to know" tag in the spec, and the screenshot matches it.
- **The ladder.** Check: each alert maps to one rung; only danger uses sound plus banner.
- **Silent by default.** Check: on first run, only critical alerts are on.
- **Ramp, not jump.** Check: slow-changing values change gradually; nothing flashes for a non-urgent change.
- **Fails calm.** Check: cut the network or sensor; the screen shows a usable state and says what is missing.
- **More input, more filtering.** Check: when data grows, the screen gains a summary or filter, not more output.

**Perceptual load (Miller, Cowan, Wertheimer, Treisman via Ware, Johnson)**
- **Four held items.** Check: list what the user must remember at each step; four or fewer, nothing carried across screens.
- **Gap ratio.** Check: measure gaps; between groups at least twice the inside gap; blur at 4 to 8 px and the groups still count.
- **One pop-out.** Check: squint; exactly one thing stands out, by one feature on its own.
- **Coded values.** Check: five or fewer colours or line styles carry meaning, or there is a direct label.
- **Fovea.** Check: fine detail sits where the gaze rests; the edges carry only coarse change.
- **Change blindness.** Check: a changed value on a dense screen is marked (a brief highlight, a delta), not only swapped.

**The episode (Kahneman, Laurel, Moggridge, Simon)**
- **The middle first.** Check: the longest or worst step is named and shortened before the ending is polished.
- **The end.** Check: the last screen of each flow is calm, true and says what happens next.
- **Friction in the right place.** Check: the main path has no friction; pay, send and delete each state the consequence in plain words.
- **Return.** Check: leave mid-task for 30 s and for a reload; the screen resumes at the last whole step with input kept.
- **Defaults.** Check: each default is the choice a careful friend would make, and none decides something the user must choose.

**Structure and modes (Tesler, Engelbart, Nelson, Bush, Sutherland, Atkinson)**
- **Noun, then verb.** Check: select an object; only the actions that fit it are offered.
- **Plain input.** Check: typing, tapping and clicking mean one thing in each context; list any hidden state that changes them.
- **Live result.** Check: during drag, resize and filter, the final result shows every frame.
- **Several views.** Check: a long list or document has an outline or collapsed view and a filter.
- **Links survive.** Check: rename and move an item; every link still works.
- **Origin shows.** Check: every quote, paste, import and AI answer has a visible source.

**Behaviour (Verplank, Saffer, Cooper)**
- **Do, feel, know.** Check: three lines per new control; "know" is concrete.
- **Button or handle.** Check: continuous values use a handle, with a typed or stepped path for precision.
- **Microinteraction.** Check: the five main moments each have trigger, rules, feedback and loops written; feedback is at the trigger.
- **Goal, not feature.** Check: each flow opens with a goal sentence for one named person; steps that serve the tool are cut.
- **AI verbs.** Check: each AI feature lets the user direct, monitor, iterate and approve, and says "not this" in one tap.

**The social actor (Reeves and Nass, Mailchimp, Walter, Norman)**
- **Manners first.** Check: read each dialog aloud as a person; nothing is rude, pushy or flattering.
- **One voice.** Check: three strings from three screens read as one speaker.
- **Tone follows state.** Check: error and loss strings are the plainest; no jokes at failure.
- **No face for manners.** Check: no mascot or avatar does work that a clear sentence could do.
- **Honest ratings.** Check: satisfaction is not asked inside the thing rated, or it is checked against an outside survey.
- **Emotion with information.** Check: every emotional cue in an agent (tone, animation) matches what it is doing.

**The honest exit (Brignull, Mathur, Bowles, Friedman, Harris)**
- **Symmetry.** Check: decline is one tap, same size and place as accept, with neutral words.
- **Full price.** Check: the first price view shows total, fees, tax and renewal date.
- **Out as easy as in.** Check: count the steps to cancel and to sign up; cancel is not longer.
- **Five traits.** Check: no choice is asymmetric, covert, deceptive, information-hiding or restrictive.
- **Sunlight and future owners.** Check: each growth tactic survives a headline; each data store survives a hostile owner.
- **Natural end.** Check: finishing an item offers "done"; nothing autoplays by default.

**Fundamentals and speed (Gruber, Mod, Atkinson)**
- **Controls look like controls.** Check: in a greyscale shot, each control has one of Gruber's forms (raised, recessed, faint shape, playful object, or at least an underline).
- **States close.** Check: n clicks of a multi-state control return it to its first look, or every state is labelled.
- **Platform keys.** Check: Page Up, Page Down, Home, End, select all, copy, paste, undo and focus order work as in system apps.
- **Speed measured.** Check: input to response and open to ready are measured on the slowest target device and logged per release.
- **Big input.** Check: the editor or list stays smooth with a realistic large document (for example 5,000 words).

**Taste practice (Glass, Graham, Zhuo, Rubin, Pirsig)**
- **Defect list.** Check: each pass writes at least three specific defects, each fixed or accepted with a reason.
- **Reference diff.** Check: three named differences from the best reference for this job.
- **Rough before polish.** Check: one person who is not the builder used a working build before pixel work.
- **Unseen states.** Check: five rare states (empty, error, offline, loading, long text) have designed content.
- **Participation.** Check: a screen used during another activity (riding, cooking, walking) does not pull the person out of it; nothing animates only for attention.

## 5. Tensions

New disagreements, not in `skills/review/references/tensions.md`.

| # | One side | Other side | Default | Take the other side when |
|---|---|---|---|---|
| 1 | Learn in minutes (Tesler, Atkinson, Apple's shop test) | A high ceiling for trained skill (Engelbart's bicycle, Sierra) | Learn the main task in minutes; an expert path (shortcuts, layers, batch actions) appears after the first success | A daily professional tool where users invest hours; still no expert path is the only path |
| 2 | Show the objects and keep the user in charge (Shneiderman) | Let technology vanish into the periphery (Weiser, Case) | Objects in view in the centre; status and secondary data in a quiet periphery | Ambient, glanceable and wearable devices, where the screen is not the task |
| 3 | Finish and beauty draw the eye (Ive, Rams' aesthetic) | "Attractiveness is the opposite of invisible" (Weiser) | Beauty lives in the centre state; the periphery stays plain and still | A brand or consumer moment where being noticed is the job |
| 4 | Products have a character whether designed or not (Nass, Walter, Norman) | The tool steps back (Rams, calm tech) | One plain, polite voice; personality only in words at entry and finish; never a face | Voice apps and agents: a voice always has a personality, so choose it on purpose and write it down |
| 5 | Deep absorption (Csikszentmihalyi) | The answer in one look (glance utilities) | Write "craft" or "utility" in the spec. Craft screens protect focus; utility screens show the answer in under 1 s | Games and creative tools are craft; nav, status and settings are utility |
| 6 | Predictive models (Card, Moran and Newell; Simon) | Situated action (Suchman, Winograd) | Models for routine, skilled, short tasks; watching real people for new, open or in-the-world use | Never model alone for a product used outdoors or in motion |
| 7 | Remove friction everywhere (Fogg's ability, fluency) | Friction makes people think (Kahneman: low fluency triggers System 2) | Fluent main path; one sentence of friction before irreversible acts | Safety, money and sending: friction is the feature |
| 8 | One hierarchy (Engelbart's outline) | A web of links (Nelson, Bush) | One hierarchy for navigation; links and backlinks inside content | Notes and research tools, where the web is the content |
| 9 | Ship the simplest thing and evolve (Graham) | Slowness in v1 already signals rot (Mod) | Ship small, but the main path meets its time budget from the first build | A throwaway prototype for one test |
| 10 | Overuse is a personal habit (Eyal) | Overuse is caused by design (Harris, Brignull, Bowles) | Design fixes first (natural end, quiet defaults); user controls are extra, never the only fix | None |
| 11 | Data and tests decide (A/B, Nielsen) | Data informs, a person decides (Vinh, Graham, Zhuo); A/B tests also find manipulation that "works" (Brignull) | Tests inform; the honest-exit lens gates; the user decides taste | A pure speed or error-rate question with a clear metric |
| 12 | Touch size in points (44 pt, the canon) | Touch size in millimetres (1 cm, NN/g and Fitts) | 44 pt (about 7 mm) as the floor; 1 cm (about 64 pt) for primary targets used in motion, with gloves, or at a glance | Dense desktop tools with a mouse, where 44 pt is already generous |
| 13 | The designer as expert gatekeeper (Monteiro) | Affected people lead (Costanza-Chock); the team finds stakeholders (Friedman) | Solo builds: write the stakeholder and harm list yourself | Public services and products for a group the builder is not part of: involve them |
| 14 | Taste has named qualities (Graham, Zhuo) | Quality is felt, not defined (Rubin, Pirsig) | Checks and reference diffs first; the user's felt reaction is the final call | The user gives a gut verdict: follow it and state any cost |

## 6. Gaps

- **Thin files:** information-foraging.md (no Pirolli or Card paper read, no numbers), dan-saffer.md (book not read), bill-moggridge.md (interviews offline), bill-atkinson.md (no primary text), colin-ware.md (no Ware text), kathy-sierra.md (none of her writing), media-equation.md (book and papers paywalled), Vinh, Pirsig, Costanza-Chock and Eyal parts.
- **Primary texts not read:** Fitts 1954 and Hick 1952; Card, Moran and Newell 1983; Simon's "Architecture of Complexity" (Hora and Tempus factor unverified); Suchman 1987; Winograd and Flores 1986; the Sketchpad thesis; Gloria Mark's interruption papers (only via Harris).
- **Unsourced laws:** Doherty 400 ms, Zeigarnik, goal-gradient and endowed progress appear in `skills/principles/references/ux-laws.md`, but no file in the library supports them. That file marks them so.
- **Weak evidence:** choice overload is not settled; the media-equation effects are 1990s student labs; aesthetic-usability rests on one study plus NN/g; flow's 110 bits per second is a talk figure.
- **Missing numbers:** glance time for in-vehicle and handlebar displays is not in these fields (see 26-spatial-auto); voice turn-taking timings (see 22-sound-haptics-voice); AI trust calibration (see 24-ai-interfaces).
- **Missing topics:** cognitive accessibility (memory, attention and reading differences, older users) beyond working memory; cultural differences in perception and reading (Indic scripts, right-to-left); children; measured outcomes for "time well spent" metrics (the formula exists, a method does not).
- **No modern replication** of grouping ratios on screens; the 2 to 1 default is a stated working value, not a measured one.
- **Ethics to practice:** the sources give few ways to link society-level harms (Harris) to screen-level checks; the 81-point Calm Tech list is not public.
