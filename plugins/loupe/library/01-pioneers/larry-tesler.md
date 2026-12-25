# Larry Tesler
Who: American computer scientist and designer at Stanford AI Lab, Xerox PARC, Apple, Amazon and Yahoo. He pushed modeless editing, cut/copy/paste and the "law of conservation of complexity". Where: United States, 1945 to 2020. Why they matter for screen UI: he is the best source on how a text editor lost its modes, and he gives a clear way to decide who pays for complexity.

Contents: Life and influences, What they believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.

## Life and influences
- Born 24 April 1945 in the Bronx. He went to Stanford at age 16 and worked in the Stanford AI Lab (SAIL) from 1968 to 1973. There he wrote the document system PUB [1][3][5].
- In 1973 he ran early user studies of editors. The most frequent participant was Sylvia Amundsen (then Adams), who knew IBM ATS. He says they called the studies "interviews", not tests, so that the user would not seem to be the thing tested [3].
- He joined Xerox PARC in 1973. With Tim Mott he made Gypsy (1974 to 1975), a modeless text editor with the first practical cut, copy and paste. In 1976 he worked on the Smalltalk browser [1][2].
- He moved to Apple in 1980 (until 1997). He worked on the Lisa user interface with Bill Atkinson and others, then on the Macintosh, Apple's Newton and later efforts [1][5].
- Claim "he argued for the one-button mouse in a 1980 memo": unverified. No fetched page supports it.
- After Apple he led Stagecast (1997 to 2001), then Amazon (user experience, 2001 to 2005), Yahoo (2005 to 2008) and worked at 23andMe. He died on 16 February 2020 [5].
- He credits earlier work, such as Teitelman's Undo, and notes that NLS used a verb-first design [1].

## What they believed
1. A user should never be in a mode they cannot see. Pressing a key in an editor should always do the same thing. His web domain, nomodes.com, carries the slogan [1][2].
2. The user should name the thing first, then say what to do with it (noun, then verb). It lets the user change their mind, and the screen shows the selection first [1].
3. Copy and move are two steps with a free choice in between. You cut, then do other things, then paste. The actions are not locked in a single move command [1].
4. Test the next build with a person who has not seen it, as often as you can. Fix what you see. He wanted every build, in the early work, tried on a first-timer [1][3].
5. Watch. Do not "test". In 1973 he preferred observing what people tried over a list of tasks with scores [3].
6. Complexity can be moved, not removed. For each task, someone carries what is left: the user, the application developer or the platform developer. The designer's job is to decide who [2].
7. Simplify again. "When you think it's as simple as it can be, there is probably a way to make it even simpler" [1].
8. Choose battles. "If you need to fight an uphill battle, choose a short hill" [1].
9. Team up. Good work came from pairs and small teams, such as him with Tim Mott [1].
10. Plan for prototype maintenance. A prototype that people use will have to be kept going [1].

## How they worked
- He started from a clear observed failure: people struggled with editors with modes. He and Mott made Gypsy on the Alto, and tried it on people who were not programmers [1]. (Who exactly: unverified.)
- He kept notes on his 1973 studies and posted them on nomodes.com for others to read [3].
- He used dedicated keys at first, then menus on the Mac, which had a smaller keyboard [1]. (Exact key set: unverified.)
- At Apple he wrote up the Lisa interface rules with others and tried them on first-time users [1][5].
- He worked as manager and a spokesman as much as a builder. He recruited and championed ideas, such as the ARM investment at Apple (his CV says an investment of under 5 million dollars led to a gain of over 800 million) [3].

## What they refused
- Modes in text editing. In Bravo, a typed key in the wrong mode ran a command and not text. In Gypsy, typing always entered text [1].
- A move or copy that needs the user to hold a state for many steps [1].
- Prefix command grammar (verb, then object), as in NLS, as a base for the average user [1].
- A "user test" that only counts errors, when watching shows why [3].
- Hiding irreducible complexity with false simplicity: he says that moving it to the user is a decision with a price [2].

## Decisions to study
- Gypsy's click and type. You click to place the cursor and type. The typing never means a command. Commands came from the mouse and special keys [1].
- Select, then act. You select text with a mouse (drag, double-click for a word). Then you pick Cut, Copy, Delete or something else. This is the noun-verb order. NLS had the verb first, and that is why NLS had so many modes [1].
- Cut and paste as separate steps. Gypsy move and copy took four strokes. BravoX needed two and Star three, but both used a mode. Gypsy's choice was four strokes and no mode [1].
- Double-click. Tesler credits Tim Mott with the idea of a double-click as a quick way to select a word [1].
- Pop-up menus at the pointer. These are the base of today's contextual menu [1].
- Lisa dialogs that are "locally modeless". A dialog may block its parent window, but the rest of the system stays usable [1][5].
- One-button mouse (unverified: the 1980 memo is in no fetched source; the reasoning, fewer buttons and fewer ways to be wrong, is my inference). Engelbart's team settled on three buttons [see engelbart file].
- Law of Conservation of Complexity (about 1984), in the nomodes.com pages. Each application has an irreducible amount. Moving it down to the platform means it is solved once for all apps [2].

## Techniques and numbers
- Gypsy's move or copy: 4 strokes. BravoX: 2. Star: 3, but modal [1].
- NLS verb-first grammar versus noun-first: as Tesler read it, NLS needed a verb first and then a noun, and he says it was meant as a temporary tool for software testing [1].
- 1973 observation studies of novices at an editor, with the notes on nomodes.com [3]. Sample size: unverified.
- Complexity ledger: for each task write "who pays": user, app developer or platform developer. Platform change pays most when many apps use it [2].
- ARM investment: under 5 million dollars, a gain of over 800 million (his own CV, a self-report) [3].

## Rules for screen UI (Loupe's reading)
1. Make selection the first step. Check: for any editing action, the user can pick the object first and then see the actions that fit it.
2. Make plain input mean one thing. Check: type text, click and tap anywhere in a field and the result is always the same; count the places where a key or tap changes meaning.
3. Keep cut and paste as two steps with free actions between them. Check: after Cut, the user can scroll, open another item, and still paste.
4. Make Undo available for every action and never ask the user to confirm first. Check: 10 random actions in the product and Undo reverses each one.
5. Keep a ledger of complexity. Check: for each hard task, write who carries the complexity, and note why. If it is the user, give the reason.
6. Test every build with a person who has never seen it. Check: at least one new person per week tries the main task, and you record where they stop.
7. Watch, then ask. Check: first watch five people use the product without help and write what each tried first; ask questions after.
8. A dialog should block only what it must. Check: while a dialog is open, the rest of the product still scrolls, reads and (if safe) edits.
9. Fewer buttons, fewer modes, fewer states. Check: count the input types (click, long press, double tap) and give each a unique, always-visible meaning.
10. Keep simplifying after it works. Check: for the top task, list the steps, then try to remove one more before shipping.
11. Choose battles that can be won soon. Check: for each design fight, write the smallest version that you can ship in one cycle.

## Tensions
- Tesler versus Engelbart. Engelbart wanted a rich grammar that experts could grow into. Tesler wanted no modes and quick learning. Asked about the critique that easy computers keep people from learning more powerful tools, Tesler calls it "a fair criticism". He still prefers an interface a person can use in the first minutes [1][4].
- Tesler and Raskin agree on modelessness, and differ on the mouse as the main path (see Raskin in the canon; the Raskin view is from the canon, not from my sources here).
- Tesler versus Nelson. Cut and paste is a way to copy that loses origin. Nelson wants quotes that stay tied to their source [see nelson file].
- Modeless is not the same as simple. A system with no modes may need more commands on screen. A menu bar can grow long.
- Tesler's own examples of Star and BravoX show that fewer strokes can come with a mode. The choice is a trade, not a rule [1].

## Go deeper
- Larry Tesler, "A Personal History of Modeless Text Editing and Cut/Copy-Paste", interactions, 2012. Read first.
- nomodes.com: the pages on the law of conservation of complexity, adages and coinages, the 1973 user study notes, and the CV and articles lists. https://www.nomodes.com/
- 99% Invisible, "Of Mice and Men" (episode 149), which has Tesler speaking on Engelbart and Jobs.
- Computer History Museum and PARC oral histories of Tesler (not read here).

## Sources
1. Larry Tesler, "A Personal History of Modeless Text Editing and Cut/Copy-Paste", interactions, July and August 2012. Primary. Read, with one column lost in text extraction (the early 1960s part); I used the CV page for that. http://worrydream.com/refs/Tesler%20-%20A%20Personal%20History%20of%20Modeless%20Text%20Editing%20and%20Cut-Copy-Paste.pdf
2. Larry Tesler, nomodes.com pages "Complexity Law" and "Adages and Coinages". Primary. https://www.nomodes.com/larry-tesler-consulting/complexity-law and https://www.nomodes.com/larry-tesler-consulting/adages-and-coinages
3. Larry Tesler, nomodes.com 1973 user study notes, and CV page 1980 to 1997. Primary. https://www.nomodes.com/larry-tesler-consulting/1973-user-study-notes and https://www.nomodes.com/larry-tesler-consulting/1980-1997
4. 99% Invisible, "Of Mice and Men", episode 149 (transcript). Secondary with primary voices. https://99percentinvisible.org/episode/of-mice-and-men/transcript/
5. Wikipedia, "Larry Tesler". Secondary. https://en.wikipedia.org/wiki/Larry_Tesler
