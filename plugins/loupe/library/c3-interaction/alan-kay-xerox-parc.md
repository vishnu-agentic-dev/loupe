# Alan Kay and Xerox PARC
Who: computer scientist who led the Learning Research Group at Xerox PARC. Conceived the Dynabook, shaped Smalltalk, and pushed the overlapping-window, modeless, bitmapped interface.
Why they matter for screen UI: PARC built the base of the graphical interface (bitmap display, windows, mouse, WYSIWYG editing). Kay's deeper point is that the computer is a medium for thinking and learning, not a tool with menus.

## Limits of this file
Kay's key interface essay ("User Interface: A Personal View") exists online only as a scanned PDF with no text layer, so it was not read. The "interface as a medium" claims below come from the 1972 paper (a third-party transcription) [1], the Early History of Smalltalk essay (first 100,000 of 153,000 characters for this file) [2], and secondary pages. The profile `profiles/alan-kay.md` later read all of the Early History, "Personal Dynamic Media" (1977, Viewpoints Research Institute reprint) and Kay's Hacker News answers; use it for detail. Treat this file as thinner than the Norman, Victor and Apple files.

## What they believed
1. The computer is a personal, dynamic medium, like a book or a piano that the owner controls and shapes. The device is a "personal dynamic medium", not only a vehicle for apps [1][2][3].
2. The user is an active agent. Kay described a child as a "verb" rather than a noun: someone who builds models in order to act [1].
3. Software matters more than hardware. In 1972 he said the programming environment was more important than the specific hardware [3].
4. Learning uses several mentalities (doing, seeing, symbols), drawing on Bruner and Piaget. A tool for learners should start from the concrete and iconic and lead to the symbolic. Kay worried that symbol-first systems were hard for children [2].
5. The interface should be modeless where possible. The team at PARC aimed for direct manipulation and a modeless feel. Kay criticised rigid, hierarchical menus. He wanted a flatter interface in which users can move between any two states [2].
6. Overlapping windows treat each window as a document lying on a desk, which greatly increases the usable display area. They were the most-redesigned class in Smalltalk [2].
7. Design for the real user by testing with them. In 1973 Adele Goldberg and colleagues ran experiments with children. Those children built real tools (painting, illustration, music, circuit design) [2].
8. Build the hardest, deepest capability well, and derive the simpler things from it [2].
9. The future is made, not forecast. The saying "The best way to predict the future is to invent it" is credited to Kay. He dated it to a 1971 PARC meeting. The earliest print evidence that links it to Kay is from 1982. Dennis Gabor wrote "we cannot predict the future, but we can invent it" in 1963 [7][6].
10. A change of viewpoint is worth a lot ("A change in perspective is worth 80 IQ points", 1982 talk) [6].

## How they worked
- Build the thing, then use it. The Alto was built in about three months as the "Interim Dynabook". The first Alto showed a bitmap in April 1973 [2][4].
- Work from a distant target. Kay fixed on a notebook-sized machine (in 1972: under 4 pounds, readable flat display, about $500) and let the 1970s hardware catch up [1].
- Make hard calls about trade-offs. In the 1972 paper he lists his three unproven assumptions (the flat display, a standalone 8K machine, the price) and says plainly that the paper is speculative [1].
- Iterate the interface by redesign. Windows, corners, menus and the editor each went through many rounds [2].
- Watch children and teachers use it, and learn from what they make [2].
- Use scenes. After a first page on education, the 1972 paper tells the story of two nine-year-olds and a father on a plane. The product is argued through stories of use [1].

## What they refused
- Technology as a cure for social problems. Kay opens the 1972 paper by criticising "teaching machines" and cheap fixes that treat symptoms [1].
- The child as passive recipient [1].
- Rigid, hierarchical menus [2].
- Symbolic-only systems for novices [2].
- Software that is a sealed application. His objects model: everything is an object, objects send messages [2].
- Saying "it cannot be done yet" as a reason to stop. "Let's just do it" ends the 1972 paper [1].

## Decisions to study
- Overlapping windows (PARC, adopted by Lisa and Mac). Teaches: a spatial desk metaphor makes many documents manageable. It also created window-management costs we still pay.
- Bitmapped display and WYSIWYG (Alto, Bravo). 606 x 808 pixels, BitBLT as the basic drawing operation. Teaches: when the screen shows the final form, the user can work by sight [4].
- Mouse on the Alto (three buttons, ball design). Teaches: a pointing device made direct action possible [4].
- The 1972 Dynabook spec: 12 x 9 x 1 inch, about 4,000 characters, book-like contrast, a keyboard drawn on a touch screen. Teaches: a clear target of use fixes the hard choices. Much of it was met by tablets 40 years later [1][3].
- The "Joe Book" box object for children (draw, grow, turn messages). Teaches: let a learner shape the thing in small, visible steps [2].
- Jobs's PARC visit in December 1979. He was shown the mouse-driven WYSIWYG interface and carried the ideas to Lisa and Mac [4]. Teaches that ideas travel through people and a strong editor, not only papers.

## Rules for screen UI (Loupe's reading)
1. Prefer direct action on a visible object to a command. Check: for each task, ask if the user can drag, tap, type into or resize the thing itself. If a dialog is the only route, justify it [8][9].
2. Avoid modes. Check: the same input does the same thing in every state. Where a mode must exist, show it constantly and make it easy to leave (see jef-raskin.md).
3. Let many documents or views coexist, and keep context when moving between them. Check: a user can leave a task and return to the same place with the same state.
4. Show the final form while editing (WYSIWYG). Check: the editing view and the output view match for type size, spacing, colour.
5. Start concrete. Show a working example, then let the user abstract from it. Check: the first screen shows a result, not an empty builder (Victor agrees).
6. Make a flat structure: any state reachable from any other in few steps. Check: no more than about three levels of menu depth to reach a common action [2].
7. Let users shape the tool. Check: users can rename, rearrange or save their own views and shortcuts. Note this is a medium-level rule and applies mainly to creative and professional tools.
8. Test with real, novice users from the first prototype. Check: at least one dated test note per major screen. (This is Kay's practice with children, applied.)
9. Write the target scene before the spec. Check: a two-sentence story of a named person using the screen in a real place. Each feature in the spec must serve it.

## Tensions
- Kay wants the user to shape the system (an open medium). Apple, Norman and Krug want a clear, closed, consistent product. A medium is rich but costs learning. A product is fast to learn but fixed.
- PARC's overlapping windows are heavy on small screens. Apple's HIG moved mobile to one task per screen, and modal sheets.
- Kay judged that consumer pricing made the 1984 Mac "more like a toy than a vehicle" (2018) [10], and he said in 2016: "Today's tablets don't fulfill the service ideas." [11]. The wider claim that he dismissed Mac-style GUIs as mere icon-based tools without real programmability is common in retellings of his talks, but no primary source for it was read. Treat that version as unverified.
- The "invent the future" attitude works for research labs. A product team still needs to ship to people who expect familiar patterns (Raskin: intuitive equals familiar).

## Sources
1. https://www.mprove.de/visionreality/media/kay72.html (primary, Kay 1972, "A Personal Computer for Children of All Ages"; a third-party transcription by J. P. Tuttle, not a copy from Kay or the publisher; the Viewpoints Research Institute scan is at https://tinlizzie.org/VPRIPapers/hc_pers_comp_for_children.pdf)
2. https://worrydream.com/EarlyHistoryOfSmalltalk/ (primary, Kay 1993, "The Early History of Smalltalk"; HTML edition on Bret Victor's site, a reprint of the ACM HOPL II paper; first 100,000 of 153,000 characters read for this file)
3. https://en.wikipedia.org/wiki/Dynabook (secondary)
4. https://en.wikipedia.org/wiki/Xerox_Alto (secondary)
5. https://en.wikipedia.org/wiki/Alan_Kay (secondary)
6. https://en.wikiquote.org/wiki/Alan_Kay (secondary, quotes with dates)
7. https://quoteinvestigator.com/2012/09/27/invent-the-future/ (secondary, quote history)
8. https://en.wikipedia.org/wiki/Direct_manipulation_interface (secondary)
9. https://www.nngroup.com/articles/direct-manipulation/ (secondary, NN/g)
10. https://news.ycombinator.com/item?id=16836140 (primary, Kay on Hacker News, 14 April 2018, on the Lisa, the Mac and the market)
11. https://news.ycombinator.com/item?id=11939851 (primary, Kay's Hacker News AMA, 20 to 23 June 2016)
Not read: https://tinlizzie.org/VPRIPapers/hc_user_interface.pdf (scan, no text layer in this environment).
