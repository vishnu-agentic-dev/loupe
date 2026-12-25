# Jakob Nielsen and Steve Krug
Who: Nielsen co-founded Nielsen Norman Group, published the 10 usability heuristics (1994) and response-time limits. Krug wrote Don't Make Me Think (2000, revised 2005, 2013, and a fourth edition in 2026) and Rocket Surgery Made Easy (2010).
Why they matter for screen UI: they turn usability into short checklists and cheap tests. Nielsen gives the review list. Krug gives the attitude: a page should be self-evident, and people scan.

## Limits of this file
No full book text was read. The Krug half of this file rests on the publisher page, Wikipedia and NN/g's scanning study (Nielsen, not Krug), so it stays short. His own words on record are fuller: the free sample chapter of the 2026 edition and the handouts from Rocket Surgery Made Easy on his site [12][13], a 2020 print interview [14] and a 2021 podcast transcript [15]. The profile `profiles/steve-krug.md` uses them. His "trunk test" and "three laws" were not on any fetched page; "mindless choices" [16] and "first law" [16] appear only in chapter titles of the 2026 table of contents. None of them is claimed here.

## What they believed
1. The ten heuristics (unchanged since 1994) [1]:
   1. Visibility of system status: timely feedback on what is happening.
   2. Match between system and real world: user language and concepts, natural order.
   3. User control and freedom: marked exits, undo and redo.
   4. Consistency and standards: same words and actions mean the same. Follow platform and industry conventions.
   5. Error prevention: remove error-prone conditions or confirm before commit.
   6. Recognition rather than recall: make options visible.
   7. Flexibility and efficiency: shortcuts for experts that do not clutter novices' view.
   8. Aesthetic and minimalist design: each extra element competes with the important ones.
   9. Help users recognise, diagnose and recover from errors: plain words, precise, with a fix.
   10. Help and documentation: ideally none needed. Otherwise searchable, task-focused, in context, in steps.
2. Usability has five parts: learnability, efficiency, memorability, errors, satisfaction. Their weight depends on the product. A yearly tax site needs learnability. A daily pro tool needs efficiency [3].
3. Response times: 0.1 s feels instant, 1 s keeps the flow of thought, 10 s is the limit of attention. Over 10 s show percent done and an interrupt. Over 1 s show that work is happening [2].
4. Test small and often. About five users find most problems in a round. Do three rounds of five with a redesign between, not one big study of fifteen. For distinct user groups, test 3 to 4 per group [4].
5. Users scan. In NN/g's study 79 percent always scanned and only 16 percent read word by word. Concise text (about half the words) improved measured usability by 58 percent, a scannable layout 47 percent, neutral wording 27 percent, all three 124 percent. Promotional "marketese" hurts [5].
6. Mental models: users expect a site to work like others they use. Be conservative with new patterns. Explain new ones, and expect that nobody reads the explanation [7].
7. The aesthetic-usability effect: attractive designs are seen as more usable and are forgiven small faults. It does not excuse big ones, and it can hide real problems in tests. Watch what users do, not what they say [8].
8. Krug (as summarised): people take the first workable option, which Wikipedia calls "satisficing". Design should assume this. The book is short on purpose, so a busy person reads it in one flight [9][6].
9. UX is bigger than UI (Norman and Nielsen). A good search box over a poor database is still a poor experience [10]. On the name: Krug's 2026 chapter says Norman coined the term user experience in 1993 [12]. Norman's own account credits Brenda Laurel's use of the phrase in 1986, and claims only that his Apple group, named in 1993, was the first to use it as the title of an activity [17].

## How they worked
- Nielsen runs heuristic evaluations (an expert checks a design against the list) and small user tests. He cares about cost per finding, so he argues for few users and quick rounds [4].
- He measures. Response limits date from 1993's Usability Engineering and were re-affirmed in 2014 [2]. Writing tests compared four site versions with the same content on time, errors, memory and satisfaction [5].
- Krug is known for brief, low-cost usability tests that teams run themselves (the sequel Rocket Surgery Made Easy teaches this) [9]. The fourth edition pitches the book as a refresher many pros reread at project start [6].
- Both write for practitioners with short, direct text.

## What they refused
- Elaborate, costly usability studies [4].
- Boastful, subjective copy [5].
- Clever subheadings and long paragraphs [5].
- Making users remember options [1].
- Error codes shown to users [1].
- Relying on documentation to rescue a confusing design [1].
- Letting visual polish hide usability problems [8].
- New interaction styles with no clear gain over the familiar [7].

## Decisions to study
- Fast feedback tiers. A selected table column highlights within 0.1 s. A sort that cannot finish in 0.1 s must finish within 1 s. Teaches: set a time budget per interaction [2].
- Progress bars. Use percent-done over 10 s. A spinner is the last resort. For 2 to 10 s a busy cursor and a small counter avoid "display inertia" (screens changing so fast that it stresses people) [2].
- Back button as undo. Users see Back as undo. Some mobile apps sent users up a hierarchy instead and broke the model. Overlays that need two Backs break it too [7].
- Pre-selected shipping insurance (Nomad Lane). A default that adds a charge. Teaches: defaults must not charge or sneak [7].
- Two search boxes on a library home page. Users typed into the wrong one and concluded the site lacked the content [7].
- The scanning study's concise version versus the promotional control. Same facts, half the words, a large gain [5].

## Rules for screen UI (Loupe's reading)
1. Always show what the system is doing. Check: every action has a visible response in 0.1 s for direct manipulation, in 1 s for navigation. Above 1 s there is a busy sign, above 10 s a percent-done bar and a cancel [2].
2. Use words the user uses. Check: read every label aloud to a user. Replace system terms with theirs (no "entity", "instance", "payload") [1].
3. Provide an exit and undo on every flow. Check: each screen has a visible back or cancel. Destructive actions are reversible for a short time [1].
4. Follow platform and industry conventions. Check: search is top right or a clear bar, logo goes home, links look like links, cart is where people look [1][7].
5. Prevent errors before reporting them. Check: constrain inputs (date pickers, formats), give defaults, and confirm only costly actions [1].
6. Make options visible. Check: no needed action sits behind an unlabelled gesture or icon. Recent and suggested items appear where typing is needed [1].
7. Give experts shortcuts without clutter. Check: keyboard shortcuts, saved views, and bulk actions exist but do not add visible controls to the first-time path [1].
8. Cut. Check: remove each element, label or paragraph that does not serve a task. Aim to halve copy length. Each paragraph holds one idea with the point first [1][5].
9. Write for scanning. Check: meaningful subheads (no puns), bullets for lists, key words in bold or links, and the conclusion first. Read only the headings. The page should still make sense [5].
10. Make errors plain. Check: no codes, say what went wrong, and give the fix, with the user's input kept [1].
11. Test with five people before launch and after each redesign. Check: a dated note with five sessions and the problems found per round [4].
12. Do not trust praise for looks. Check: judge a prototype by task completion and time, not by comments [8].

## Tensions
- Against Raskin: heuristic 4 says follow conventions. Raskin says that "intuitive" means familiar and that conventions protect weak designs. They agree on the cause (familiarity). They disagree on the prescription (stay familiar, or leap).
- Against Rams, Ive and minimal design: the aesthetic-usability effect says beauty buys forgiveness. It also says do not let beauty mask problems. A minimal design that hides controls breaks heuristic 6 (recognition), and Tog's discoverability rule.
- Heuristic 8 (minimalism) and heuristic 10 (help) agree with the Apple HIG. Heuristic 7 (shortcuts) conflicts with Raskin's "one way".
- The heuristics are broad. They tell you what to check and not how to fix. NN/g's own gulfs article says this [11].
- The five-user rule is about finding problems, not measuring. For numbers, the NN/g note says about 20 users [4].
- Krug's advice is for web content sites. It fits less for a dense professional tool, where learning cost is acceptable (see Usability 101: weight the five parts by product) [3].
- The scan study dates from the web of the 1990s and 2000s. Today's reading on mobile may differ. The direction (short and scannable) still holds, but do not quote the exact percentages as current.

## Sources
1. https://www.nngroup.com/articles/ten-usability-heuristics/ (primary, Nielsen)
2. https://www.nngroup.com/articles/response-times-3-important-limits/ (primary, Nielsen; excerpt of Usability Engineering, 1993, updated 2014)
3. https://www.nngroup.com/articles/usability-101-introduction-to-usability/ (primary, NN/g)
4. https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/ (primary, Nielsen 2000)
5. https://www.nngroup.com/articles/how-users-read-on-the-web/ (primary, Nielsen)
6. http://www.sensible.com/dont-make-me-think/ (primary, Krug's site; fourth edition page)
7. https://www.nngroup.com/articles/mental-models/ (primary, NN/g)
8. https://www.nngroup.com/articles/aesthetic-usability-effect/ (primary, NN/g)
9. https://en.wikipedia.org/wiki/Don%27t_Make_Me_Think (secondary)
10. https://www.nngroup.com/articles/definition-user-experience/ (primary, Norman and Nielsen)
11. https://www.nngroup.com/articles/two-ux-gulfs-evaluation-execution/ (primary, NN/g)
12. https://sensible.com/wp-content/uploads/2026/11/DMMT-rev4-Chapter-1.pdf (primary, Krug; chapter 1 of the 2026 edition, free sample)
13. https://sensible.com/downloads/ (primary, Krug; handouts from Rocket Surgery Made Easy)
14. https://builtin.com/design-ux/simplicity-ux-steve-krug-interview (primary, Krug; interview, Built In, 2020)
15. https://thespaceinbetween.co.nz/brave-ux-podcast/015-steve-krug (primary, Krug; Brave UX podcast transcript, 2021)
16. https://www.peachpit.com/store/dont-make-me-think-rev-4-a-common-sense-approach-to-9780135958728 (secondary, publisher's page with the 2026 table of contents)
17. https://jnd.org/where-did-the-term-user-experience-ux-come-from/ (primary, Norman, 2023; where the term user experience came from)
