# Computing pioneers and the vision of augmentation

Covers:
- vannevar-bush.md: strong. The 1945 essay was read in full on a w3.org copy, with Engelbart's and Nelson's readings of it.
- jcr-licklider.md: medium to strong. "Man-Computer Symbiosis" (about 85 percent) and half of the 1963 memo were read. The 1968 paper with Taylor was an unreadable scan.
- douglas-engelbart.md: strong. The 1962 report (about 35 percent) and the 1968 paper (about 60 percent) are primary. The Doug Engelbart Institute pages and a Tesler and Christina Engelbart interview add the mouse and demo detail.
- ivan-sutherland.md: medium. "The Ultimate Display" and "Technology and Courage" were read in full. The Sketchpad thesis was an image-only scan, so Sketchpad detail comes from the abstract and Wikipedia. Rubber-band lines, the pen flick, visible constraint symbols and the zoom window are marked unverified in the file.
- ted-nelson.md: strong. His 1999 survey, model pages, one-liners and CV are primary. Wolf's critique gives the other side. His books were not read.
- larry-tesler.md: strong. His 2012 article and the nomodes.com pages are primary. One column of the article was lost in text extraction.
- bill-atkinson.md: thin to medium. I found no primary writing by him. The file rests on five folklore.org tellings and Wikipedia pages.

## Ideas the field shares
1. The computer should extend a person, not replace them. Licklider calls it symbiosis, Engelbart calls it augmentation, Bush calls it a "private file and library". Same aim, different words.
2. Thinking is associative and has structure, and tools should keep that structure. Bush has trails, Engelbart has statement links, Nelson has links that do not break.
3. Selection is the first act. Bush calls selection the prime act of use. Sutherland points then presses a button. Tesler selects then acts.
4. Show the result while the user acts. Sutherland has light-pen pointing with a button and live constraints (the rubber-band line is unverified), Atkinson has flicker-free drawing and FatBits, Engelbart has the command feedback line.
5. Give the user a view of the same thing in many ways. Engelbart has level and filter views. Nelson has side-by-side versions. Sutherland's zoom window is unverified.
6. Real-time response is the base. Licklider's time-sharing, Sutherland's light pen and Atkinson's fast QuickDraw all say a delay breaks the partnership.
7. Build, use, learn, then build again. Engelbart's bootstrapping, Atkinson's daily loop and Tesler's constant first-time users are the same loop.
8. The people who make the tool should use it first. Engelbart's team ran their lab in NLS.
9. Pick the input device by trial. The 1964 to 1965 mouse tests are the model. Tesler also preferred observing people to scoring them.
10. The structure of content matters more than its look. Engelbart's outlines and names, Nelson's content lists and Sutherland's master and instance all separate what a thing is from how it is shown.
11. Simplicity is work, not a starting condition. Sutherland's "how short can it be?" and Tesler's "make it even simpler" say the same.
12. Funding that trusts long bets is part of the design. Bush's report, Licklider and Sutherland at ARPA, and the Engelbart grants are the same method.

## Main disagreements
- Ease against ceiling. Engelbart wants a tool that rewards years of skill. Tesler and Atkinson want learning in minutes. Tesler calls the "dumbing down" criticism fair. Christina Engelbart's tricycle versus bicycle image sums it up.
- Partner against extension. Licklider imagines two unlike partners in dialogue. Engelbart trains the human and extends the human's own abilities.
- Hierarchy against web. Engelbart's NLS is a numbered outline. Nelson says hierarchy and files are what to escape. Bush also preferred the web of trails to the index.
- Metaphor. Atkinson's and Tesler's Mac used the desktop, folder and clipboard. Nelson says metaphors hide what the system can do. Cut and paste loses origin.
- Modes. NLS had a verb-first grammar with many modes. Tesler made editing modeless. Tesler also notes that fewer strokes can bring a mode back (Star, BravoX).
- Shipping against model. Nelson's complete model never shipped. The Mac shipped with a simpler, faster design (Atkinson's fast QuickDraw), though no source read here compares it with Smalltalk or Star. Wolf's Xanadu critique puts the cost in plain view.
- Who owns the claim. Credit for the mouse, cut and paste, the Back button and Xerox ideas is disputed, and some claims rest on the claimant alone.

## The 10 strongest rules for screen UI
1. Select first, then act. Check: for every edit, the user can pick the object and then see which actions fit it. (Bush, Sutherland, Tesler)
2. Plain input always means one thing. Check: typing, tapping and clicking have one meaning in each context, and no hidden state changes it. (Tesler)
3. Show the result while the user is acting. Check: during drag, resize or draw, the final result is on screen every frame. (Sutherland, Atkinson)
4. Say what the next input will do. Check: a half-entered command is shown, and the pointer or highlight shows if the target is valid. (Engelbart)
5. Give the same content several views, with fast switching. Check: any long list or document has an outline or collapsed view and a filter. (Engelbart, Nelson)
6. Names and links must survive edits. Check: move or rename an item and every link to it still works, and the target lists its inbound links. (Engelbart, Nelson, Bush)
7. Show where content came from. Check: a quote, import or paste has a visible tie to its source. (Nelson, Bush)
8. Make Undo free and universal. Check: 10 random actions all reverse, with no confirm dialog first. (Tesler)
9. Draw fast, off screen, with no flicker, and keep the selection visible on any background. Check: test on the slowest device and on three backgrounds. (Atkinson)
10. Keep a ledger of complexity and test every build on a first-time user. Check: for each hard task, write who carries the complexity; every week a new person tries the main task. (Tesler, Atkinson, Engelbart)

## Techniques and numbers worth adopting
- The complexity ledger: user, app developer or platform developer, for each task. (Tesler)
- Four-part system check: tool, language, method and training. (Engelbart's H-LAM/T)
- View control: level, truncation and content filter, each changed in seconds. (Engelbart)
- Device trials: 6 devices, speed and error counts. (Engelbart and English, 1964 to 1965)
- Master and instance, and persistent constraints. (Sutherland) Visible constraint symbols, the rubber-band preview and the pen flick are unverified.
- Offscreen compose, marching ants, 8 times magnifier. (Atkinson, MacPaint)
- Polaroid log of the interface over time. (Atkinson and the Lisa team)
- Observe novices rather than "test" them. (Tesler, 1973)
- Paging at 1, 10 and 100 pages, one-key links. (Bush)
- The 85 percent clerical self-study: measure how much of your own working time goes to chores. (Licklider)
- Go and no-go choice by the "how short can it be?" test. (Sutherland)

## What is new compared with the canon
The canon (Rams, Ive, Jobs, Norman, Victor, Kay, Raskin and others) gives principles and taste. This cluster adds origins and trade-offs.
- Raskin's noun-first selection and no-modes rule have a source here: Tesler's Gypsy and his critique of NLS. The canon states the rule. This file gives the stroke counts (4 for Gypsy, 2 for BravoX, 3 for Star) and shows that the rule has a cost.
- The canon's response-time numbers get a root in Licklider's time-sharing and Sutherland's light-pen loop.
- Engelbart gives the strongest case against "easy first", which most of the canon does not argue.
- Nelson gives a design vocabulary for links, versions and quotation. It is absent from the canon.
- Bush and Licklider give the aim and the evidence of time spent on chores. Few canon sources give any numbers on this.
- Atkinson's work gives concrete drawing techniques (regions, offscreen compose, marching ants, FatBits) behind the look of the early Mac.
- This cluster also records who disputes whom, and which claims rest on the claimant's word (the Back button, the "10 seconds" motto).

## Best sources to go deeper
1. Vannevar Bush, "As We May Think", The Atlantic, July 1945 (a copy at w3.org).
2. J. C. R. Licklider, "Man-Computer Symbiosis", 1960.
3. Douglas Engelbart, "Augmenting Human Intellect: A Conceptual Framework", 1962, and Engelbart and English, 1968. https://www.dougengelbart.org/
4. The 1968 demo and the outline of it at the Doug Engelbart Institute.
5. Ivan Sutherland, "The Ultimate Display" (1965) and "Technology and Courage" (1996).
6. Ted Nelson, "Xanalogical Structure, Needed Now More than Ever" (1999), and Wolf's "The Curse of Xanadu" for the other side.
7. Larry Tesler, "A Personal History of Modeless Text Editing and Cut/Copy-Paste" (2012), and nomodes.com.
8. folklore.org stories by Andy Hertzfeld on Atkinson and the Lisa and Mac interface.
9. 99% Invisible, "Of Mice and Men" (episode 149).
10. Not read here, and worth a later pass: the Sketchpad thesis (a scan), Licklider and Taylor "The Computer as a Communication Device" (1968), Waldrop's "The Dream Machine", Nelson's "Computer Lib" and "Literary Machines", and oral histories of Tesler and Atkinson.
