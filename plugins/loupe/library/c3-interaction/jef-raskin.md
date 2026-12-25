# Jef Raskin
Who: started the Macintosh project at Apple in 1979, later built the Canon Cat, wrote The Humane Interface (2000), and began the Archy project.
Why they matter for screen UI: he treated interface design as an engineering discipline with measurable costs: attention, keystrokes, errors, modes. He is the strongest voice against modes, warning dialogs and "intuitive" as a goal.

## Limits of this file
No book text was read, apart from the publisher's contents, preface and errata [13]. A second pass added a primary source on early aims, not on the later interface rules: his 1979 Apple memo "Computers by the Millions" [7]. An earlier version cited a CV on raskincenter.org. It is dropped: the site says that it is not affiliated with the Raskin family, and its summaries read as machine-written (my reading). jefraskin.com now carries unrelated pages, and humane.sourceforge.net and his Humane Interface chapters were not reachable. Sources are Wikipedia pages on Raskin, the book, the Canon Cat and modes, plus primary essays and papers ("Intuitive Equals Familiar", 1994; the Macintosh papers at Stanford). Part one of "The Mac and Me" (1995) was read for `profiles/jef-raskin.md`, which is the deeper source. Book claims are secondary summaries.

## What they believed
1. "Intuitive" means "familiar". People find an interface easy when it uses skills they already have. His test case: a computer-literate teacher who had never seen a mouse could not work it out, then used it at once after one explanation, because its motion resembled a joystick [3].
2. So novelty has a cost, and "intuitive" scores really measure familiarity. A big improvement must differ from what people know, so it gets rejected as "unintuitive". He called this a catch-22 that protects the status quo [3].
3. Modes are a main source of error. An interface is modal when the user's attention is elsewhere and the same input does different things in different states. Caps Lock is the standard example [2][5].
4. If a mode is needed, use a quasimode: a state that lasts only while the user holds a physical action (a held key). The user cannot forget they are in it. Shift is the model [2][5].
5. Habituation is the goal. The interface should let users form habits that free attention from low-level detail. Modeless, consistent behaviour and no blocking warnings support this [2].
6. Monotony: one way to do each task. Many apps give three (button, menu, shortcut). More ways mean more to learn and more to choose from [2].
7. Warning dialogs ("Are you sure?") get dismissed by habit, so they fail. Use universal undo, even across sessions, so the warnings are not needed [2].
8. Icons without text are often cryptic. Use words with, or instead of, symbols [2].
9. Measure efficiency. The book compares keystroke-level models (GOMS), Fitts's law and Hick's law, all aimed at less time per task [2].
10. Content is its own name. He proposed no file names or folders (find by content), no separate apps (tools work on any text), and a zoomable space [2].
11. In 1979 he already wrote that the machine should become an "information appliance", not a "mere appliance": its presence taken for granted. He argued that a self-contained, complete, essentially un-expandable computer makes software simpler and cheaper, and that a million users make updates and phone support impractical, so software must be better tested before it ships [7].

## How they worked
- He wrote the Apple II BASIC manual and joined Apple in 1978 as publications manager. He pushed for a computer that was easy from the first minute [1].
- In 1979 he started the Macintosh project as a low-cost appliance with a built-in bit-mapped screen (256 by 256 pixels in his January 1980 summary) [9]. In his plan the keyboard did the text work and a pointing device served graphics [10]. He recruited Bill Atkinson to Apple and hired Burrell Smith, Bud Tribble, Joanna Hoffman and Brian Howard for the Mac team [8].
- In January 1981 Jobs took over the project (Hertzfeld's date) [11]. The common story says he merged it with the Lisa team's GUI; Raskin said that "the Lisa was an upsized Macintosh" [10]. Hertzfeld says Raskin was against the mouse; Raskin said that a pointing device was essential but the mouse was not the best choice [8]. Who decided the one-button mouse is disputed [1].
- After leaving Apple in 1982 he built the SwyftCard and Swyft, then the Canon Cat (1987), a text appliance with no mouse, no icons, one stream of text, a "Leap" key for incremental search and a "Use Front" key for commands [1][4].
- In 1979 he reasoned from scale. Each support call, update or loose part costs a lot at a million units, so the design must remove it. This is the same habit as his later keystroke counts [7].
- On the Canon Cat, two Leap keys were the main way to move through the text [12]. The Humane Environment, his last system, was renamed Archy on 1 January 2005 [1]. ZoomWorld, his zooming interface, is a section of The Humane Interface [13]; Archy never had a working version of it [1].
- He tested ideas against numbers (keystroke counts, time models) as well as by taste [2].
- He later carried the ideas into Archy. His son Aza continued the work [2].

## What they refused
- Modes without constant, physical reminders [2][5].
- The word "intuitive" as a design target [3].
- "Are you sure?" dialogs [2].
- Several ways to do one thing [2].
- Hidden file systems that force users to name and file work [2].
- Application silos [2].
- Design by taste with no measure. He proposed that interface design be regulated like building codes (a claim that is mostly rhetorical) [2].

## Decisions to study
- Canon Cat (1987). All data is one long text stream split into pages. Search with Leap keys, commands by holding Use Front plus a key. No pointer. It was admired but did not sell: Canon stopped it after six months and 20,000 units. Tognazzini blamed the hardware and the clerical market, Raskin blamed Canon's marketing, and another story blames a fight between Canon divisions [12]. Teaches: a radically consistent interface can be fast, and still fail on familiarity and distribution.
- Quasimodes (Shift, held keys). The user holds the state with the hand, so there is no forgotten state. Teaches: tie state to a physical action. On screens: press-and-hold, drag, spring-loaded tools [5].
- Universal undo over warnings. Teaches: it is better to do and reverse than to ask and block.
- "Intuitive Equals Familiar" (1994). Teaches: judge a design by the skills it reuses.
- Raskin's early Macintosh concept versus Jobs's version. Teaches: the final Mac took Raskin's aim (one machine, easy from the start) but swapped the means (mouse, icons) [1].

## Rules for screen UI (Loupe's reading)
1. Do not add a mode. Check: list each state that changes what a tap, key or drag does (edit mode, selection mode, toggle). Each needs a clear on-screen sign and a one-step exit. Prefer press-and-hold or a visible tool selection over a hidden toggle.
2. Use quasimodes for temporary tools. Check: if a state is short-lived, it ends when the user lets go (drag handles, hold-to-record, shift to constrain).
3. One main way to do each frequent task. Check: if a task has a button, a menu item and a gesture, name the main one. The others must be shortcuts that match, not new behaviours.
4. Prefer undo to confirmation. Check: for each "Are you sure?", ask if undo (with a timed toast) can replace it. Keep confirmation only where undo is impossible (see apple-hig.md).
5. Keep behaviour identical everywhere so that habits form. Check: the same gesture or key has the same effect in every screen and state. A gesture that sometimes scrolls and sometimes drags fails.
6. Reuse known patterns. Check: for each custom control, name the familiar pattern it replaces. If there is none, the control must carry a signifier and a short on-screen cue.
7. Add a label to an icon unless it is universal. Check: a stranger can say what each icon does without hover. Use text with icons in main navigation.
8. Count the cost. Check: for each frequent task, count taps, keystrokes and decisions. Compare with the previous design or a competitor. Report the numbers.
9. Do not make the user name or file things when search will do. Check: creating a new item needs no name or folder choice before use. A default name is fine.

## Tensions
- Against Norman: Norman wants visible, discoverable controls. Raskin wants fewer choices and strong habit. Both distrust modes and error-prone dialogs.
- Against Apple's HIG: the HIG keeps warnings for unexpected data loss, and allows many routes (button, menu, gesture). Raskin wants a single route and few warnings.
- Against Victor and Kay: they want new media. Raskin says users resist what is unfamiliar. The Cat shows his own risk: a better design that is too different can fail.
- On screens: touch interfaces cannot do held-key quasimodes as simply. Press-and-hold and drag work. Thumb-reach and accidental-touch make "one way only" harder, since a gesture needs a visible alternative for accessibility (HIG).
- His 'content is the name' idea has been adopted (search-first apps, no save buttons) but folders persist, since users value them.

## Sources
1. https://en.wikipedia.org/wiki/Jef_Raskin (secondary)
2. https://en.wikipedia.org/wiki/The_Humane_Interface (secondary, summary of the book)
3. https://www.asktog.com/papers/raskinintuit.html (primary, Raskin 1994, "Intuitive Equals Familiar")
4. https://en.wikipedia.org/wiki/Canon_Cat (secondary)
5. https://en.wikipedia.org/wiki/Mode_(computer_interface) (secondary, quotes Raskin on modes)
6. https://en.wikipedia.org/wiki/Bruce_Tognazzini (secondary; notes Raskin recruited Tognazzini in 1978)
7. https://www.digibarn.com/friends/jef-raskin/writings/millions.html (primary, Raskin, "Computers by the Millions", 1979)
8. https://www.folklore.org/The_Father_of_The_Macintosh.html (secondary, Andy Hertzfeld's story, with comments by Raskin of March 2004 in his own words)
9. https://web.stanford.edu/dept/SUL/sites/mac/primary/docs/bom/jan80.html (primary, Raskin, "January 1980 Overall Summary of the Macintosh System", Stanford University Libraries)
10. https://web.stanford.edu/dept/SUL/sites/mac/primary/interviews/raskin/trans.html (primary, interview with Raskin by Alex Pang, Stanford, 13 April 2000; transcribed and edited by Pang, reviewed by Raskin)
11. https://www.folklore.org/Five_Different_Macs.html (secondary, Andy Hertzfeld, "Five Different Macintoshes")
12. https://www.landsnail.com/apple/local/cat/canon.html (secondary, David T. Craig, 1994; quotes Raskin and Tognazzini on the Cat)
13. https://www.informit.com/store/humane-interface-new-directions-for-designing-interactive-9780201379372 (publisher's page: contents and description, plus Raskin's preface and errata, primary)
