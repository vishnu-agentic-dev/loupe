# Ted Nelson
Who: American information theorist who coined "hypertext" and spent a life on Project Xanadu, a design for linked, versioned, owned documents. Where: United States, born 1937. Why they matter for screen UI: he is the loudest critic of the desktop, file and paper metaphors that most UI copies, and he gives a precise model for links, versions and quotation.

Contents: Life and influences, What they believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.

## Life and influences
- Born 1937. BA in philosophy at Swarthmore (1959). Master's in sociology at Harvard (1963 per his CV; Wikipedia says 1962). PhD at Keio University in 2002 [4][3].
- He began to think of writing as a non-sequential, connected thing in his student years (details of dates: unverified). He coined the word "hypertext" in 1963 and published it in 1965 [3][4].
- He names Bush's trails as an earlier idea in his own survey [1]. His view of the lack in both Bush and Engelbart is my reading, not a quote.
- His own CV lists the Hypertext Editing System (1966 to 1967) and claims the Back button came from that work [3]. Treat this as his own claim.
- "Computer Lib / Dream Machines" (1974) was self published, with a first run paid for by about 2,000 US dollars [4][5]. "Literary Machines" followed in 1981 [4].
- In April 1988 Autodesk announced it would acquire 80 percent of Xanadu [6]. Autodesk divested the group in August 1992 [4]. Nelson released the code as Project Udanax in 1998 [4]. (An earlier draft said 1999, which no fetched page supports.)
- Gary Wolf's 1995 Wired piece called Xanadu "the longest-running vaporware story in the history of the computer industry" [6].

## What they believed
1. "The purpose of computers is human freedom" is his motto from Computer Lib [2]. Computers are for everybody, and people should understand them [5].
2. A document is not a stack of pages. It is a set of parts and the connections between parts. The links are as real as the text [1].
3. Everything on the screen should be connected back to where it came from. A quotation should keep its tie to the source, and the system should show it [1].
4. Links should work in both directions and should not break. The address of a piece of content should stay the same when other things change [1].
5. Versions of a document should be kept and be comparable side by side. Nelson compares this to the film edit list, where small pieces are lined up from stored material [1].
6. The user, not the system, should own the work. Copies are paid for by use through "transcopyright" (every quote is paid to the original author automatically). He treats this as a requirement, not an add-on [1].
7. The design of a system is a conceptual structure first. Nelson separates "virtuality" (what the user is told to think the thing is) from "interface" (the buttons) [2].
8. Metaphors can lie. A "clipboard" or a "desktop" copies a physical thing and makes users imagine the limits of that thing. A system should be what it appears to be [2].
9. "Intuitive" is a misnomer. An "intuitive interface" is one that is "retroactively obvious" once it is shown. Well-designed software unfolds itself in use ("self-revealing") [2].
10. A tool that simulates paper (WYSIWYG) keeps the page, and the page keeps the old limits [2].
11. Hierarchy and the file are ways the machine stores things. He wrote an article called "The Tyranny of the File" (Datamation, 1986, listed in the references of [1]), and holds that they should not shape how people think [2].

## How they worked
- He writes a lot and talks a lot. He tells his case through slogans, diagrams and large paper handouts. The slogan "10 seconds" (the user should understand a new thing in 10 seconds) is quoted widely but has no primary source I read; Wikiquote lists it as his "motto" [5].
- He explains the data model first and the interface later. His writing on "Xanalogical" structure is a set of definitions, not screens [1].
- He worked with small teams of programmers, who built the Xanadu back end (the "Green" and "Gold" designs) over decades [6][4].
- He demonstrates with mock-ups and sketches. Few of his designs shipped as a general system. Autodesk funded a team that wrote a C version of the software [4]. Unverified: the claim that a 1988 "transpointing windows" demo was the most complete.

## What they refused
- The file, the folder and the single hierarchy as the base of how people think about information [2].
- Paper simulation: the page as the unit of a document [2].
- Links that point one way, break when the target moves, or hide the source [1].
- "Cybercrud", his word from Computer Lib (1974) for "putting things over on people using computers" [2].
- Embedded markup (HTML) as a way to describe content. He prefers links held outside the content. He says the Web "trivialized" his original model into one-way links that break [1]. Wolf reports he called it a "trivial simplification" [6].
- Cut and paste, as a model of copying. He says the real need is a quote that keeps a tie to the original (transclusion) [1]. Unverified: that he attacks cut and paste by name, and the term "pullacross".

## Decisions to study
- Transclusion. A quote is not copied. It is the same content, shown in another place, with the origin known. If the source changes, the viewer can see it [1].
- Content links as overlays. A link is an object with endpoints on content, and it is separate from the text. The text does not change when a link is added [1].
- Permanent addresses. Each piece of content gets a permanent address that stays fixed when text is inserted [1]. (The "tumbler" address form is from general knowledge: unverified.)
- Version and content lists. A document is a list of spans of stored content (like an edit decision list), so a new version shares most of the old one and the system can show what is the same and what is different [1].
- Side-by-side comparison. Documents and versions sit next to each other so the user can compare them [1][6]. Unverified: the name "transpointing windows" and the connecting lines.
- Stretchtext. Text expands and contracts in place, as more detail is asked for [4]. Nelson's CV lists a 1966 paper on "stretchable hypertext" [3]. Compare to Engelbart's view control.
- Transcopyright. A publisher lets anyone quote. The quoted part is fetched from the origin and the owner is paid [1][4].

## Techniques and numbers
- Xanadu parts named in the survey: permanent content addresses, bidirectional links of several types, version management, "docuverse" (one world of documents) [1].
- Rules of Xanalogical structure from the survey: the documents are made of content by reference, and each link is a separate list of endpoints [1].
- "Back button" claim: 1966 to 1967, Hypertext Editing System. From his CV. Unverified by an outside source [3].
- Computer Lib first run: about 2,000 US dollars of printing cost [4][5].
- Autodesk: announced 80 percent in 1988 [6]. Divested in August 1992 [4]. Udanax code released in 1998 [4].
- Wolf (1995) tells a project history of decades with no shipped system [6].

## Rules for screen UI (Loupe's reading)
1. Show where content came from. Check: any quoted, pasted or imported item has a visible tie to its source and a way to jump to it.
2. Links must not break and must work both ways. Check: move or rename the target and the link still works, and the target lists what links to it.
3. Keep versions and make them comparable. Check: the user can open two versions side by side and see what is the same and what changed.
4. Do not force one hierarchy. Check: an item can appear in more than one place or collection, with no copy.
5. Do not let a metaphor hide a missing ability. Check: when an icon or word suggests a physical thing (clipboard, folder), list what the real thing can do that the software cannot, and the reverse. Fix any surprise.
6. Design the conceptual structure before the buttons. Check: you can explain the model of the product in five plain sentences without naming a control.
7. Test understanding in a short time. Check: a new user explains what the product does after about 10 seconds of looking (treat the 10-second figure as a rule of thumb).
8. Do not imitate paper where the screen can do more. Check: for each paper-like view (page, sheet, file), the screen also offers what paper cannot (a link, a filter, a comparison).
9. The user owns the work and can take it out. Check: every item can be exported with its links and history, with no loss.
10. Let people expand or collapse detail in place. Check: a long item shows the short form first and the full form in the same place, not on a new screen.

## Tensions
- Nelson versus Engelbart. Engelbart's NLS is built on the numbered outline, which is a hierarchy. Nelson holds that hierarchy is the wrong base, though he is more interested in view and link than in training [see engelbart file].
- Nelson versus Apple and PARC. Cut, copy and paste and the desktop metaphor are what he criticises most [see tesler file]. Tesler's modeless editing is a good interface for the wrong model, in Nelson's view.
- Nelson versus the web. Web links are one way, break, and are held inside the page. His design is harder to build, and a simpler web won [4][6].
- A good model that did not ship. Wolf's article and Nelson's own response show that a clear model is not a product. The project took decades, and parts that did ship (transclusion in wikis, version diff in code tools) came from others [6].
- "Intuitive" is a word he rejects. Many UI guides use it. A design that is learned in use may suit a screen better than one that claims to need no learning.
- Some of his claims (Back button, "10 seconds") rest on his own word. Check before you quote them.

## Go deeper
- "Xanalogical Structure, Needed Now More than Ever" (ACM Computing Surveys, 1999): http://xanadu.com.au/ted/XUsurvey/xuDation.html
- "Ted's ComParadigm in OneLiners" for the one-line positions on interface and metaphor: http://xanadu.com.au/ted/TN/WRITINGS/TCOMPARADIGM/tedCompOneLiners.html
- Ted Nelson's CV (his own list of dates): http://hyperland.com/TNvita
- Gary Wolf, "The Curse of Xanadu", Wired 3.06, June 1995: https://www.wired.com/1995/06/xanadu/
- Computer Lib / Dream Machines (1974, revised 1987) and Literary Machines (1981), books not read here.

## Sources
1. Ted Nelson, "Xanalogical Structure, Needed Now More than Ever: Parallel Documents, Deep Links to Content, Deep Versioning and Deep Re-Use", ACM Computing Surveys 31(4es), 1999. Primary. Read most of it. http://xanadu.com.au/ted/XUsurvey/xuDation.html
2. Ted Nelson, "Ted's ComParadigm in OneLiners" (one-line positions on interface, metaphor, hierarchy, WYSIWYG, "intuitive"). Primary. Read. http://xanadu.com.au/ted/TN/WRITINGS/TCOMPARADIGM/tedCompOneLiners.html
3. Ted Nelson, curriculum vitae at hyperland.com. Primary (self-report). http://hyperland.com/TNvita
4. Wikipedia, "Ted Nelson", "Computer Lib/Dream Machines" and "Project Xanadu". Secondary. https://en.wikipedia.org/wiki/Ted_Nelson https://en.wikipedia.org/wiki/Computer_Lib/Dream_Machines https://en.wikipedia.org/wiki/Project_Xanadu
5. Wikiquote, "Ted Nelson" (includes the "10 seconds" motto without primary source), and the ibiblio Internet Pioneers page on Nelson. Secondary. https://en.wikiquote.org/wiki/Ted_Nelson http://www.ibiblio.org/pioneers/nelson.html
6. Gary Wolf, "The Curse of Xanadu", Wired, June 1995. Secondary and critical. Read in part. https://www.wired.com/1995/06/xanadu/
