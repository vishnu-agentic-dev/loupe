# HCI as a science
Covers: seven files. Depth is rated by how much primary text I could read. Many original papers and books are paywalled or in copyright, so several files lean on author pages, abstracts, serious secondary sources and reproductions.
- ben-shneiderman.md: strong. His own site and many of his own papers (eight rules, direct manipulation, lift-off touch, dynamic queries, human-centred AI). Three scanned papers (the 1983 DM paper, the 1996 mantra, the 1991 touch paper) were unreadable beyond abstracts, so the kiosk numbers are marked unverified.
- card-moran-newell.md: medium. A Kieras KLM guide and secondary sources gave the operators and times. The 1983 book and the 1980 KLM paper were not read.
- fitts-and-hick.md: medium. A reproduction of Fitts's data and Hick's abstract, plus modern guidance (Nielsen Norman Group). The 1952, 1953 and 1954 papers are paywalled.
- information-foraging.md: thin. No Pirolli and Card paper was readable. The file rests on Nielsen Norman Group summaries and the optimal foraging background.
- herbert-simon.md: medium. Nobel autobiography, Wikipedia pages and a page-cited quote collection. The 1962 "Architecture of Complexity" paper and the NAS memoir of Newell are scans I could not read, so the Hora and Tempus numbers are unverified. The Nobel lecture and the book itself were not read (the only full text found was an unlicensed PDF, which I did not use).
- suchman-winograd.md: thin to medium. Suchman's own profile and a long magazine feature on her PARC work, a long profile of Winograd, Wikipedia and Wikiquote. The two books were not available.
- mark-weiser.md: strong. Four primary papers (1991, 1993, 1995, 1996) read, the 1993 one as a blog copy.

## Ideas the field shares
1. Human performance can be modelled, measured and predicted, so design can be compared with numbers. (Card, Moran and Newell; Fitts; Hick.)
2. People are limited processors: small working memory, bounded attention, slow serial choice. Design for the limit, not for the ideal. (Simon; Card, Moran and Newell; Hick.)
3. Attention is the scarce resource. (Simon; Weiser; Pirolli and Card.)
4. People adapt to the cost structure of their environment: they search where the payoff per effort is best. (Simon's scissors; Pirolli and Card's foraging.)
5. "Good enough, fast" beats the best answer, found late. (Simon's satisficing; Pirolli's patch leaving; Fitts's speed-accuracy trade.)
6. Show the world, not a description of it. Visible objects and spatial layout cut search and memory load. (Shneiderman's direct manipulation; Larkin and Simon's diagrams.)
7. Information scent: users follow cues to guess where a goal lies, and the cue's quality decides the path. (Pirolli and Card; mirrored in Shneiderman's overview first.)
8. Complex systems should be built from stable, loosely linked modules, so that work survives interruption. (Simon's Hora and Tempus; Shneiderman's layers.)
9. Action is situated. Real use departs from plan, so design for recovery and for the setting. (Suchman; Winograd and Flores; Weiser's calm design.)
10. A tool in good use disappears from awareness; it shows itself when it breaks. (Weiser from Simon's "compiling" and Heidegger; Winograd's readiness-to-hand.)
11. Evaluate with real people on real tasks in the real place. (Suchman's video; Card and Newell's expert and novice timings; Fitts's experiments.)
12. Technology should amplify people and keep them in control. (Shneiderman's human-centred AI; Weiser; Winograd's IA.)

## Main disagreements
- Models vs situations. Card, Moran and Newell (and Simon) model action as plans run by a processor. Suchman and Winograd say action emerges in the setting. Vera and Simon (1993) replied that symbol systems can cover it. Practical route: use models for routine, skilled, short tasks; use observation for open work.
- Visible vs invisible. Shneiderman wants the interface to show objects and keep the user in control. Weiser wants technology to vanish into the background. They agree on user control and differ on how much the interface should show.
- Satisficing vs optimising. Simon: people (and good designs) accept the first good-enough option. Pirolli and Card: foragers do optimise, to a rate of gain (though with limited information). Both fit the data, at different scales.
- AI. Newell and Simon (1958) expected machines to match the mind soon. Winograd and Flores (1986) argued the rationalist plan cannot work. Shneiderman's later view: automation and human control can both be high.
- Fewer choices: Hick's law is often quoted as "fewer options is faster". The law is logarithmic, and the gain is small for equal options. It says to group and order choices.
- Pointing: Fitts's law holds for rapid pointing. Steering and touch screens differ (the steering law; edge targets fail on touch).

## The 10 strongest rules for screen UI
1. Size touch targets in millimetres, not pixels, and keep gaps. Check: primary targets are at least 10 by 10 mm on the real device, with 2 mm between neighbours.
2. Give every action visible feedback in about 100 ms. Check: each control changes on press within 100 ms; a long action shows progress.
3. Make every action reversible. Check: undo exists for each change; the few exceptions are named.
4. Compare designs by counting steps before building. Check: write the keystroke, pointing, hand-move and think steps for the top three tasks and compare total times.
5. Remove thinking steps. Check: each screen shows what to do next without a search or a remembered code; values needed in step 3 stay visible in step 3.
6. Label links by the user's goal words. Check: show five people the label alone; at least four name the right content.
7. Show the payoff before the click. Check: lists show counts, status or a preview so the user can judge value first.
8. Put each item in the centre or the periphery of attention. Check: every element is tagged "needs attention now" or "good to know"; the second kind is quiet by default, and the user can move items between the two.
9. Build work that survives interruption. Check: close the app mid-task; on return, the work resumes at the last whole step with partial input kept.
10. Show machine state and faults where the user acts. Check: after any action, the screen shows what the system did and what comes next; an error is shown on the faulty object.

## Techniques and numbers worth adopting
- Keystroke-level model times (seconds): K 0.12 (fast typist) to 0.28 (average), P 1.1, H 0.4, M 1.2 (details in card-moran-newell.md).
- Fitts: movement time = a + b log2(2A/W) or the Shannon form log2(A/W+1); mouse throughput about 4 to 5 bits per second, touch higher; the data for 1954 had IDs of 1 to 7 bits.
- Hick-Hyman: time = b log2(n+1); about 5 bits per second of choice information in the classic data (a rough figure).
- Foraging: the marginal value theorem. Leave a patch when the rate of gain falls to the average rate. On the web, leave when scent falls.
- Satisficing: set an aspiration level, take the first option that meets it, lower the level after a time.
- Eight golden rules of interface design (Shneiderman): consistency, universal usability, feedback, closure, error prevention, easy reversal, user control, low memory load.
- Visual information-seeking mantra: overview first, zoom and filter, then details on demand.
- Dynamic queries: results update in under 100 ms as sliders move.
- Lift-off touch: let the user aim on touch down and commit on lift.
- Hora and Tempus: with a 1 percent interruption chance per part, building a 1,000-part item in one piece takes thousands of times as long as building in ten-part modules (the exact factor, about 4,000, is unverified).
- Calm tech: three signs (moves between centre and periphery, widens peripheral reach, gives locatedness).
- Video-record people using the real device; look for where they stop and look at the tool (breakdown).

## What is new compared with the canon
- The canon (Rams, Ive, Jobs, Apple HIG, Norman, Victor, Raskin, Tufte, Nielsen) stresses taste, craft and principles. This field adds measurable laws and timings. It lets a reviewer compare two designs with arithmetic, and it checks claims against data.
- Norman and Raskin cover mental models and efficiency in prose. Card, Moran and Newell supply the unit costs behind Raskin's GOMS-style arguments. Check Raskin's claims with these numbers.
- Nielsen applies foraging in practice (scent, decoy). This field gives the theory and its limit.
- Weiser adds the idea that a device may best be quiet. It disagrees with any design that rewards demand for attention, and with the attention economy. It agrees with Rams on restraint.
- Suchman and Winograd disagree with the cognitive-model basis of GOMS and with Simon. The canon has no strong critique of that kind.
- Shneiderman gives named, checkable rules (eight golden rules) and a stance on human control for AI that the canon lacks.
- Simon gives the "good enough" argument with a mechanism, and the near-decomposable module argument for resumable flows.

## Best sources to go deeper
- Shneiderman's own site and papers (human-centred AI, 2020; eight golden rules): https://www.cs.umd.edu/~ben/
- Card, Moran and Newell, *The Psychology of Human-Computer Interaction* (1983). Not read.
- Pirolli, *Information Foraging Theory* (Oxford, 2007), and Pirolli and Card, "Information Foraging" (Psychological Review, 1999). Not read.
- Simon, "The Architecture of Complexity" (1962): https://faculty.sites.iastate.edu/tesfatsi/archive/tesfatsi/ArchitectureOfComplexity.HSimon1962.pdf (scanned image)
- Simon, *The Sciences of the Artificial* (MIT Press). Not read.
- Suchman, *Plans and Situated Actions* (1987). Not read.
- Winograd and Flores, *Understanding Computers and Cognition* (1986). Not read.
- Weiser, "The Computer for the 21st Century" (1991), "Designing Calm Technology" (1995): https://calmtech.com/papers/designing-calm-technology.html
- MacKenzie's writing on Fitts's law and throughput (the source I used for the 1954 data and the ISO method).
