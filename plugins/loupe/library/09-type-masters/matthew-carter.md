Contents: Who, Life and influences, What they believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.
# Matthew Carter
Who: British-born type designer, born 1937, working in the US since 1965. Where: London, Haarlem, New York, Cambridge (Massachusetts). Why he matters for screen UI: he designed type for the worst conditions (phone-book newsprint, then 1990s screens) and wrote down how a constraint becomes a design, not a compromise.

## Life and influences
- Born in London in 1937, the son of the printing historian Harry Carter. At 19 he went to the Netherlands and trained as a punchcutter at Enschede [2].
- 1963 consultant to Crosfield Electronics. 1965 to 1971 at Mergenthaler Linotype in New York. Then freelance for Linotype from London [2].
- In the mid-1960s, phototype gave him only 18 spacing units per letter. He had to draw three related Helvetica Compressed faces inside that box [1].
- 1978: Bell Centennial for the US phone books. 1980 to 1984: typographic consultant to HMSO, the UK government printer [2].
- 1981: co-founded Bitstream, the first independent US digital foundry, with Mike Parker and others. Charter followed in 1987 [2][10].
- 1992: Carter & Cone with Cherie Cone (Mantinia, Sophia, Galliard) [2].
- 1993 to 1996: Georgia and Verdana for Microsoft, hand-hinted by Tom Rickner. Verdana first shipped 8 July 1996 [5][7][8]. Later: Tahoma, Walker, Miller, Yale type, Carter Sans (about 2010 to 2011) [4][9]. He was honoured with a MacArthur Fellowship (reported in a 2010 interview) [9].
- He teaches at Yale and credits Charles Eames, whose idea of working with constraints but not making compromises he quotes often [1][3].
- Spiekermann interviewed him in 1993 [2]. Tobias Frere-Jones, quoted in The New Yorker, praises the "proud" capital R of Verdana [3].

## What they believed
- A typeface is industrial design. It is manufactured, it has a function, and the function is to be read [1].
- Type hides its methods. Two designers using the same software and the same Bezier curves make different letters, because the designers differ [1].
- Constraint is not compromise. If you work at the highest standard the technology allows, even a result "well short of the ideal" is not a compromise [1][3].
- He is "a pragmatist, not an idealist, out of necessity". On screen you choose which of two lowercase e shapes is less bad, not a platonic form [1][3].
- A face made only to fix a technical problem is "self-obsoleting". Microsoft told him good screens were a decade away, so he judged ten years of use worth the work [1].
- But a technical cause does not decide the design. Charter began as a data-saving idea, the problem vanished, and he kept the face because he liked its plain, unfussy quality [1].
- Text type is more interesting to him than display type, because the imperative of legibility limits freedom [9].
- He welcomes odd and wild type, and learns from unexpected uses of his own faces [2][9].
- Handling physical type teaches spacing and the cost of a choice. Fewer choices make you think harder before you commit [2].

## How they worked
- Bell Centennial: every character drawn by hand, pixel by pixel, on quadrille paper, four weights, two years. Then encoded line by line [1][6].
- He studied ink spread on cheap paper and cut notches (ink traps) where strokes meet, so ink would fill them [1][6].
- Verdana and Georgia: drawn on screen "from the pixel up". For a hard letter like a lowercase a he made three or four bitmaps, stood back, and chose the least bad [1].
- He found by experiment that an italic has an optimum slant at which the left and right strokes of an h break at the same pixel level [1].
- Degrade to learn. He put his face on one screen and Microsoft's MS Sans on another, then backed away until one could no longer be read [3].
- After the alphabet comes the "heavy lifting": print about 40 pages of text. At first it all looks wrong. He changes things, changes them back, and eventually "you realize suddenly you're looking at a typeface" [3].
- He does the capitals H and O first, then R, which holds parts of all classes of shape [3].
- He avoids doing a face start to finish. He mixes a large multi-weight project with one-off faces and lets work age: ten years at Bitstream gave him one face [2].

## What they refused
- Helvetica for the phone book. AT&T wanted it, but its letters are made as alike as possible, "not the recipe for legibility at small size" [1].
- Varying the size of numerals (as old faces do) for the phone book. When printed they seemed to vibrate [3].
- Treating Bezier smoothness or "dead straight" lines as virtues. The tool does not decide the look [1].
- Designing for screen from print outlines. Before 1993 screen fonts were adapted print fonts and looked "scrawny and wan" [3].
- Nostalgia about type purity. He called the Emigre and Ray Gun era wonderful pluralism and said people said the same about Baskerville in 1757 [2].

## Decisions to study
1. Bell Centennial (1978). 6 pt on newsprint. Four fonts, each with a job: Name and Number (wider, heavier), Address (narrower), Bold Listing, Sub-Caption. Open forms, square-cut terminals on a c e g s, ink traps. Saved lines per page and so paper and money [3][6]. Lesson: rank by weight and width, and save space by shaping type to its role.
2. Charter (1987). Designed to survive 300 dpi laser printers and fax. Simple polygonal serifs. It still works well on screens [10][1].
3. Verdana (1996). Wide, loose spacing, tall x-height, wide apertures. Capital I has serifs. i j l, I J L and 1 drawn apart. Bold heavy enough at 8 ppem [5][3][8].
4. Georgia (1993). A Scotch Roman made for screens: tall x-height, reduced contrast, thickened thin strokes, text figures. Its bold is very bold, because on a binary screen a stem can go from 1 pixel to 2, a jump bigger than print bolds [7].
5. Yale type, print and Street versions. The Street cut is heavier, wider and has a bigger x-height. Reason: you see a sign from a distance, at an angle, at night, from a bus or a car at 70 mph [4].

## Techniques and numbers
- Bell Centennial: 6 pt target. Minimum vertical stem for Name and Number lowercase: 0.008 inch. Typesetter resolution about 850 lines per inch, so the lightest strokes were 4 to 6 scan lines. Press tolerance: plus or minus 0.0015 inch [6].
- Phototype of the 1960s: 18 spacing units. Today a design could use 1,000. He doubts the result would be better in proportion to 1,000 to 18 [1].
- Verdana is wider and has looser spacing than print faces because tight pairs clash on few pixels (r n becomes m). Microsoft cites research that wider letterspacing helps reading from screen [5].
- Spiekermann's summary of the lesson: slightly extended letters have more open counters; subtle thick-thin contrast does not survive single pixels; tiny serifs add noise at about 10 pixels or less [11].
- Test method: back away, or blur, until unreadable; compare with a baseline face [3].
- Optical rule: the sign cut of a face needs more weight, width and x-height than the print cut [4].

## Rules for screen UI (Loupe's reading)
1. Judge type at the real pixel grid of the target device. Check: screenshots at 1x and at the device scale, for every size on the type scale; no sign-off from a zoomed design file only.
2. On small or coarse displays, loosen the spacing and open the shapes. Check: test strings "rn m", "cl d", "vv w", "li h" at the smallest size; none merge.
3. Make the bold weight survive the grid. Check: at the smallest size, bold stems are at least 2 device pixels and clearly different from regular.
4. Rank by weight and width inside dense lists, with few sizes. Check: a list of 20 rows uses no more than 2 sizes and the key field differs by weight.
5. Use a face with distinct glyphs for codes, IDs and numbers. Check: "Il1 O0 5S 6G" are distinguishable at body size.
6. Write the constraints first (size, resolution, glare, distance, vibration). Check: the design note lists each constraint and the choice it drove.
7. Degrade-test every change. Check: blur or distance test, side by side with the previous face; the new one stays readable longer.
8. Give distance reading its own cut or setting: heavier, wider, larger x-height. Check: the glance display uses a different weight and spacing from the phone version of the same text.
9. Proof with real copy, about 40 lines of it, not lorem ipsum. Check: the review screenshot uses real data of worst-case length.
10. Treat the screen as a medium with a life. Revisit pixel-era choices when the display improves. Check: a note states which choices exist only for a low-resolution target and when to review them.

## Tensions
- Carter says a face made for one technology is "self-obsoleting" [1]. Screens now reach print quality, and variable fonts with an optical-size axis make one file adapt to size [11]. His wide spacing is not always wanted: Microsoft's own font manager found Verdana uncomfortable for e-books [8].
- IKEA's 2009 switch to Verdana drew public anger. Verdana became a symbol of sameness [8]. A face built for coverage is not always a brand voice. Spiekermann says brands need their own voice [11].
- Frutiger (see adrian-frutiger.md) designed for distance and angle after legibility research [see that file] and never wanted to design on screen. Carter worked directly on screen.
- Butterick advises using Miller (Carter's print twin) for paper, because Georgia's screen choices make it a poorer fit for print [7].

## Go deeper
- TED 2014, "My life in typefaces". The best 15 minutes on constraint, Bell Centennial, Charter, Verdana. https://www.ted.com/talks/matthew_carter_my_life_in_typefaces/transcript
- The New Yorker, "Man of Letters" (2005). Process and personality. http://www.newyorker.com/magazine/2005/12/05/man-of-letters-4
- Eye 11, "Reputations: Matthew Carter" (1993), interview by Spiekermann. http://www.eyemagazine.com/feature/article/reputations-matthew-carter
- Print magazine interview on Carter Sans, Yale type and Walker. http://www.printmag.com/interviews/an-interview-with-matthew-carter/
- Microsoft's Verdana notes. https://learn.microsoft.com/en-us/typography/font-list/verdana

## Sources
1. TED2014, Matthew Carter, "My life in typefaces", transcript (read from the page data). Primary. https://www.ted.com/talks/matthew_carter_my_life_in_typefaces/transcript
2. Eye 11, "Reputations: Matthew Carter", interview by Erik Spiekermann, 1993. Primary. http://www.eyemagazine.com/feature/article/reputations-matthew-carter
3. Alec Wilkinson, "Man of Letters", The New Yorker, 28 Nov 2005. Secondary with Carter quotes. http://www.newyorker.com/magazine/2005/12/05/man-of-letters-4
4. Interview with Matthew Carter, Print magazine (about Carter Sans and Yale). Primary. http://www.printmag.com/interviews/an-interview-with-matthew-carter/
5. Microsoft Learn, "Verdana font family". Secondary (vendor). https://learn.microsoft.com/en-us/typography/font-list/verdana
6. Nick Sherman, "Bell Centennial". Secondary. http://nicksherman.com/articles/bellCentennial.html
7. Wikipedia, "Georgia (typeface)". Secondary. https://en.wikipedia.org/wiki/Georgia_(typeface)
8. Wikipedia, "Verdana". Secondary. https://en.wikipedia.org/wiki/Verdana
9. Creative Bloq (Computer Arts), interview with Matthew Carter, 2010. Primary. http://www.creativebloq.com/computer-arts/matthew-carter-1118715
10. Matthew Butterick, "Charter", Practical Typography. Secondary. http://practicaltypography.com/charter.html
11. Erik Spiekermann, Stop Stealing Sheep, 4th edition (PDF pages 40, 68, 94). Secondary on Carter. https://storage.googleapis.com/gd-prod/documents/stop_stealing_sheep.pdf
