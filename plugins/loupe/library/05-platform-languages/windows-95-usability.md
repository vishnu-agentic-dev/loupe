# Windows 95 and test-driven design (Kent Sullivan, CHI 1996)
What it is: the Windows 95 shell (Start button, taskbar, Explorer) and the usability engineering process behind it, described by Kent Sullivan of Microsoft in "The Windows 95 User Interface: A Case Study in Usability Engineering" (CHI '96). Where: USA (Microsoft, Redmond), 1992 to 1995. Why it matters for screen UI: it is the best-known case where lab observation changed a main control, and the Start idea still organises most desktop UIs.

Contents: What it is, History, What they believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.

## What it is
- A new shell for Windows: desktop, taskbar with a Start button and a notification area, Windows Explorer, shortcuts, long file names [7].
- The Start menu is a single entry point that nests programs, documents, settings and shut down [8].
- The taskbar shows each running program as a button [6][7].
- The CHI 1996 paper is the formal account of the process. It is listed in CrossRef as DOI 10.1145/238386.238611 [10]. I could not read it (the ACM site blocked access). Everything about its text below is unverified. The facts here come from people who worked on the shell.

## History
- Planning began about March 1992, just before Windows 3.1. The project was called "Chicago" [7].
- Daniel Oran, a Microsoft program manager with a behavioural psychology background, created and named the Start menu and taskbar in 1993 [8]. He had worked on teaching chimpanzees to use a keyboard under B. F. Skinner at Harvard [6]. He left Microsoft in 1994, before release (the visible text of [6] says so; the rest of that page is paywalled) [6].
- Windows 3.1 was hard for non-technical users. In a Microsoft study one user needed twenty minutes to open a text editor. The user was a Boeing propulsion engineer, "a rocket scientist". A programmer's first reaction was "Our customers are morons!" Oran took the opposite view: if users cannot find the way, the design has failed [6].
- Release: 24 August 1995 [7]. The ad used "Start Me Up" by the Rolling Stones [7]. Brian Eno made the start-up sound [9].

## What they believed
1. If test users fail, the design failed. Not the users [6].
2. Watch what people do. Raymond Chen of the shell team writes that you must "ignore what the user said and base any conclusions on what they did" [3].
3. People "lie" in surveys and focus groups, often without meaning to. They state reasons they wish were true, they say what the sponsor wants to hear, or they contradict themselves [3].
4. Speculation is weak. "There's no substitute for actually running experiments" [4].
5. A starting point must say it is a starting point. People booted the PC and sat still, unsure what to do next [1].
6. Put each feature where the first guess goes. Users asked to shut down clicked Start, "because, after all, when you want to shut down, you have to start somewhere" [1].
7. Discoverability costs something. The Start arrow appeared only once, and some users still found it annoying [2].
8. Do not hide rare things. The people who open the full list want the rare item [5].

## How they worked
- Observe a real person do a simple task, first with the old product, then with the new design [6].
- Iterate the control until testing improves. Chen says the "System" button became "Start", and that the change "sent our usability numbers through the roof" [1].
- Oran's sign of success: a test subject used the Start menu to finish the task before being told how (unverified: the part of [6] that read supported this was paywalled).
- Compatibility tests were also brute force: the team bought a copy of every PC program in a local store and tried them [7].
- Lab results shaped rules for later products. Chen praises the Office team (Jensen Harris) for rules taken "directly from watching people use the product in the labs" and for dropping rules that "turned out to not matter at all" [4].

## What they refused
- Task Manager as the way to see what is running. Most people never found it [6].
- Tabs across the top for running programs. They took too much of a 640 x 480 screen, so Oran made them smaller buttons [6].
- A "System" button. Users would not click it. Its name sounded technical [6][1].
- A separate Shut down button beside Start. It would have been criticised as a waste of screen space [1].
- Adaptive menus for All Programs. The most-used list already shows frequent items. Hiding the rest under a chevron would hide exactly what users look for [5].

## Decisions to study
- Rename System to Start. One word, imperative, with a label that says "click here". Chen's paraphrase: "You dummy. Click here." [1] Lesson: a good label can be more important than a new layout.
- A bouncing arrow at the Start button. Testing showed people did not see it. The arrow appeared once and left on the first click, and some people still hated it [2]. Lesson: put the guide where the miss happened and remove it after one use.
- The taskbar. It fixed a clear problem: people could not tell what was open. They would open another Solitaire window instead [6]. Lesson: show state where it can be seen at all times.
- Shut down under Start. It matches the user's own guess in the test [1]. Lesson: let test behaviour decide where things go, not the logic of the software.
- The start-up sound. The brief asked for "inspiring, universal ... optimistic, futuristic, sentimental, emotional" in 3.25 seconds. Eno wrote 84 pieces and the final one was six seconds [9]. Lesson: tiny, strict limits make good small pieces. Use it for earcons on small devices.

## Techniques and numbers
- Test setup: a user, a simple task, a programmer or designer watching; one-way glass in Microsoft labs [3][6].
- Screen limit in 1993 to 1994: 640 x 480 [6].
- A typical user runs about five different programs regularly (Chen, 2003, about Windows XP, no source given) [5].
- Start-up sound: 3.25 s brief, six seconds final, 84 drafts [9].
- Metric: the speed and success of first use (could the user start without help?) [6][1]. Exact paper numbers: unverified.

## Rules for screen UI (Loupe's reading)
1. Give the first screen one obvious start action, labelled with a verb. Check: show a new user the screen with no help; ask them to begin; they must act within 5 seconds.
2. Test by watching, not asking. Check: each design change is backed by at least five recorded task runs, and results list what people did, not what they said.
3. If a user fails, log it as a defect in the design. Check: no bug is closed as "user error" without a design change or a documented reason.
4. Put an action where the first guess goes. Check: ask five people "where would you find X?" before placing it; use the majority answer.
5. Show what is running or pending in a place that is always visible. Check: a user can name the open tasks without opening a menu.
6. Add a one-time hint where a test failed, and remove it after first use. Check: the hint is stored as dismissed after one click and never returns. Expect that some users still dislike it [2].
7. Do not hide rare items behind "smart" menus if the user goes to the list to find rare items. Check: the "all" view shows everything with no collapse.
8. Let the screen size set the layout. Check: the design works at the smallest supported size before the large one is drawn.
9. Treat sound and short moments as design. Check: any start-up cue is under 4 seconds and can be muted.

## Tensions
- Test everything versus vision. Jobs said people do not know what they want (see the Jobs file in the canon). Chen agrees that stated wants are unreliable, but he still tests behaviour. The two views share one point: do not trust opinions.
- Nielsen and Krug (canon) say test with few users and often. Microsoft ran a very large programme (size unverified). Both agree on observation.
- Start is a label with a command tone ("You dummy. Click here."). A calm, minimal brand may prefer a quiet cue. The test result, though, favoured clarity.
- Windows 8 replaced the Start menu with a full-screen Start screen, and the Start menu name and form returned in Windows 10 [8]. Even a well-tested idea is hard to move.
- The 1995 UI had a lot of chrome: 3D buttons and grey bevels. It was clear, but it is not minimal. The lessons are about process, not the look.

## Go deeper
- The paper itself: Sullivan, CHI '96, DOI 10.1145/238386.238611. Try it from a university library. https://doi.org/10.1145/238386.238611
- Raymond Chen, "Why do you have to click the Start button to shut down?" (2003). https://devblogs.microsoft.com/oldnewthing/20030722-00/?p=43083
- Raymond Chen, "People lie on surveys and focus groups, often unwittingly" (2004). https://devblogs.microsoft.com/oldnewthing/20041012-00/?p=37593
- Business Insider, "The man who invented the Start menu" (2015): Oran's story (partly paywalled). https://www.businessinsider.com/history-of-the-windows-start-button-2015-7
- Wikipedia, "Start menu": for dates and the Windows 8 story. https://en.wikipedia.org/wiki/Start_menu

## Sources
1. https://devblogs.microsoft.com/oldnewthing/20030722-00/?p=43083 (primary: a Windows shell developer, read through the site's own API)
2. https://devblogs.microsoft.com/oldnewthing/20051025-01/?p=33643 (primary, same author)
3. https://devblogs.microsoft.com/oldnewthing/20041012-00/?p=37593 (primary, same author; includes a quote from an Office program manager)
4. https://devblogs.microsoft.com/oldnewthing/20060317-14/?p=31863 (primary, same author)
5. https://devblogs.microsoft.com/oldnewthing/20030730-00/?p=43023 (primary, same author)
6. https://www.businessinsider.com/history-of-the-windows-start-button-2015-7 (secondary, interview with Oran; only the visible text read)
7. https://en.wikipedia.org/wiki/Windows_95 (secondary)
8. https://en.wikipedia.org/wiki/Start_menu (secondary)
9. https://en.wikipedia.org/wiki/The_Microsoft_Sound (secondary, quotes Eno)
10. https://api.crossref.org/works?query.bibliographic=Windows+95+user+interface+case+study+usability+engineering+Sullivan (metadata only)

Thin: Sullivan's paper and the 1995 Windows Interface Guidelines were not read. For the paper's numbers and method, treat this file as a summary of the shell team's stories, not of the paper.
