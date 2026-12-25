# Apple design history
Who: the line of people and decisions from the Snow White language (Hartmut Esslinger, frog, 1982 to 1990), the original Macintosh team (folklore.org stories, Susan Kare), the Human Interface Guidelines, to the iPhone launch in 2007.
Why for screen UI: this is the working record of how a GUI got its type, icons, corners, rules and tone, and where it later went wrong or right.

## What they believed
1. A computer is a home object, not only a machine. In 1983 Jobs said computers were about to become "new objects" in every work, school and home setting, and that most were ugly [4].
2. Design is a system, not a case. Esslinger's Snow White language set rules for colour, line spacing, corner radii, port icons and logo, so all products looked like one family (1984 to 1990) [1][2].
3. Rules had hard numbers. For example 2 mm grooves spaced 10 mm apart, 3 mm rear and 2 mm front corner radii, zero-draft walls [1]. A grid you can check is a grid you can keep.
4. Ease of use is a moral and commercial goal. The Mac team treated the graphical interface as a "telephone" against the "telegraph" of command lines: people should not learn "special incantations" [4].
5. Pictures and type carry meaning. Kare drew 32 by 32 pixel icons on graph paper, using mosaic and needlepoint ideas, and designed the first proportional fonts for Mac (Chicago, Geneva) [5]. Her aim was to make the machine "easier to use and more approachable" [5].
6. Metaphors need a central idea. Alan Kay's talk, copied by Hertzfeld to the whole team: find "a central metaphor that's so good that everything aligns to it. Design meetings are no longer necessary, it designs itself" [6].
7. Consistency, forgiveness and feedback became written rules in the Human Interface Guidelines. The June 2026 version lists eight principles: purpose, agency, responsibility, familiarity, flexibility, simplicity, craft and delight [7]. It also says "Simplicity isn't minimalism" [7].
8. Craft is a stated value. "Your design is a reflection of how much you care" (HIG, 2026) [7]. Delight is not decoration [7].
9. A product is one idea in one sentence. iPhone: "An iPod, a phone, and an Internet communicator ... one device" [4].

## How they worked
- Mac team: small group, 90-hour weeks, a ping-pong table and a Defender machine in the work area. Competition and play were used on purpose [8].
- Steve Jobs pushed from the outside with observation. Rounded rectangles: he walked Bill Atkinson around the block to show them on signs [9]. Boot time: he argued in "lives saved" [10].
- A single graphic designer in a team of programmers, with fast feedback. Each icon went through a consensus loop and Jobs approved the main desktop icons [5].
- Shipping rule: no slip. The team did final releases every few hours, and Jobs accepted a known minor bug [11].
- Esslinger won a bake-off among several designers. The name Snow White came from the seven code-named projects [1]. His fee was $2 million a year [2]. The IIc, an early product, was a compromise between Apple's in-house design and frog's [1].
- Guidelines: Apple published a classic Macintosh Human Interface Guidelines for developers [3]. Its text was not read for this file.

## What they refused
- Command-line "incantations" (slash-qz, Morse code) as the way to use a computer [4].
- Beige boxes with no design care. Esslinger "detested" Apple beige and insisted on one off-white across the line [1].
- A computer that looks like a typewriter. Variable-width type was chosen to differ from monospaced machines [5].
- A name and brand by committee. The team kept "Macintosh" and ignored an order to call it "Bicycle" [13].
- Letting a spec slide because engineers said it was impossible (the reality-distortion stories) [14].
- In the HIG: locking people into modes, dark patterns, and unclear data use [7].

## Decisions to study
- **Snow White (1984 to 1990).** Fixed colour, horizontal and vertical grooves that were also vents, one logo treatment. Teaches: a family look from a small set of checkable rules, tied to real needs such as ventilation [1]. The language was phased out from 1990 [1]. My reading: one fixed stripe motif on every product tied the look to its decade.
- **Macintosh icons and fonts (1983 to 1984).** 32 by 32 pixels, each with one clear idea (scissors for cut, a finger for paste) [5]. Teaches: icon design under hard limits forces clarity. Happy Mac and the bomb icon added personality to error and start states [5].
- **RoundRects in QuickDraw.** A UI primitive added because Jobs saw rounded rectangles everywhere. Atkinson first said "no way", then found it easy [9]. Teaches: a visual rule drawn from the real world can be worth the cost.
- **Mac HIG to current HIG.** From a rulebook for consistency to principles for judging trade-offs. The June 2026 page "Reintroduced design principles" and says they are "tools to help you weigh competing priorities" [7]. Teaches: principles, not only patterns.
- **iPhone launch (Macworld, January 2007).** Jobs named three products (a widescreen iPod with touch controls, a phone, an internet communicator) and then said they were one device [4]. Teaches: one idea per product, said in one sentence, and software, not fixed buttons, sets the controls.
- **iOS 7 (2013).** Ive took over Human Interface (typefaces, icons, taps). The new alert sounds were chosen to feel coherent with glass, aluminium and Helvetica Neue [15]. Teaches: software should match the hardware's character. See also the Ive file.

## Rules for screen UI (Loupe's reading)
1. **Write the grid in numbers.** Define spacing, radii, stroke and type scales as tokens, like Snow White's 2 mm and 10 mm. Check: every value on screen maps to a token; no stray 13 px or 7 px gaps.
2. **One family, one vocabulary.** Same corner radius family, one icon style, one tone of voice across screens. Check: put 5 screens side by side; they look like one product.
3. **Icons: one idea per icon, tested small.** Draw icons for the size they will show at (16 to 32 px grid). Check: view at actual size; the meaning survives without a label, or a label is added.
4. **Choose a central metaphor.** One organising idea for the app (like desktop, or feed, or canvas). Check: a one-line metaphor in the README; navigation and names follow it.
5. **Respect minimums.** Hit targets: 44 by 44 pt default on iOS and iPadOS, 28 by 28 pt as a floor. Text contrast: 4.5:1 for normal text; prefer Regular weight or heavier for small text [7]. Check: run a contrast tool and measure targets.
6. **Few typefaces, clear hierarchy.** Change weight, size and colour to show importance; minimise typefaces [7]. Check: at most 2 families; every text role has one style.
7. **Let people undo.** Build forgiveness in: reversible actions, no lost work [7]. Check: for each destructive action there is undo or a confirm with a clear name.
8. **Give clear feedback for every action.** Show when controls are available, when content changes, and what is happening [7]. Check: every tap shows a response at once (suggested budget: under 100 ms; state change, haptic or motion).
9. **Delight is a defined moment.** Put character in error, empty and start states, not in everything [7][5]. Check: list the 3 to 5 "defining moments" and what each does.
10. **Test the look as well as the logic.** After a visual change, benchmark learnability and speed against the old version [16]. Check: a before-and-after task test exists for every visual redesign.
11. **Cut your own system.** If a rule only serves a past trend, remove it. Check: each rule has a named user benefit.

## Tensions
- Snow White shows that a strong system can become a cliche. Rams's Braun system lasted longer because it was quieter [1][17].
- In 1997 Esslinger told Jobs that the existing team was talented and said he urged a focus on "evolving digital-consumer trends", taking some credit for what followed. Ive's account differs [15]. Credit in the Apple story is disputed.
- Consistency vs. fresh ideas. The HIG asks for familiar patterns, while Ive's "disconnect from the past" asks for new ones [7][18].
- Apple HIG now includes Liquid Glass materials with depth and layering [7]. Tognazzini wrote in 2014 that discoverability problems had "come roaring back", and one commenter on his page blamed Apple's flat UI [16]. Depth returns, which suggests the 2013 flat step went too far (my reading).
- Delight vs. task: the HIG itself warns "don't mistake delight for decoration" [7].
- Not all HIG rules fit the web: platform sizes (pt) and system fonts do not translate. Use the ratios, not the numbers, off Apple platforms.

## Sources
1. https://en.wikipedia.org/wiki/Snow_White_design_language : Wikipedia, Snow White design language. Secondary.
2. https://en.wikipedia.org/wiki/Hartmut_Esslinger : Wikipedia, Esslinger. Secondary.
3. https://en.wikipedia.org/wiki/Human_interface_guidelines : Wikipedia, HIG overview. Secondary.
4. https://book.stevejobsarchive.com : "Make Something Wonderful" (Aspen 1983, Mac 1984, iPhone 2007). Primary.
5. https://en.wikipedia.org/wiki/Susan_Kare : Wikipedia, Susan Kare, quoting her. Secondary.
6. https://www.folklore.org/Creative_Think.html : Hertzfeld's notes of Alan Kay's 1982 talk. Primary witness.
7. https://developer.apple.com/design/human-interface-guidelines/design-principles.md and the .md pages for accessibility, typography, color, layout, materials (fetched 24 Dec 2026). Primary (official).
8. https://www.folklore.org/Make_a_Mess,_Clean_it_Up!.html : Donn Denman. Primary witness.
9. https://www.folklore.org/Round_Rects_Are_Everywhere.html : Hertzfeld. Primary witness.
10. https://www.folklore.org/Saving_Lives.html : Hertzfeld. Primary witness.
11. https://www.folklore.org/Real_Artists_Ship.html : Hertzfeld. Primary witness.
13. https://www.folklore.org/Bicycle.html : Hertzfeld. Primary witness.
14. https://www.folklore.org/Reality_Distortion_Field.html : Hertzfeld. Primary witness.
15. https://www.newyorker.com/magazine/2015/02/23/shape-things-come : New Yorker, on iOS 7 and sounds. Secondary.
16. https://asktog.com/atc/principles-of-interaction-design/ : Bruce Tognazzini, First Principles of Interaction Design (2014). Primary (author's own).
17. https://designmuseum.org/designers/dieter-rams : Design Museum. Secondary.
18. https://en.wikiquote.org/wiki/Jonathan_Ive : Wikiquote. Secondary.

Not covered well: the 1987 Macintosh Human Interface Guidelines text (archive.org and Apple's old PDF are blocked); only the Wikipedia list and the 2026 HIG were read. Esslinger's own book "Keep It Simple" and the Computer History Museum oral history were not fetched.
