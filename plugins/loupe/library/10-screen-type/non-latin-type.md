Contents: What it is, History, What they believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.
# Non-Latin type on screens: Arabic, Indic and CJK
What it is: the people, fonts and standards that make Arabic, Indic and Chinese, Japanese and Korean (CJK) text work in interfaces. Key figures: Huda Smitshuijzen AbiFarès (Arabic), Indian Type Foundry and Ek Type (India), Noto and Source Han (Google and Adobe). Where: Beirut, Amsterdam, Mumbai, Ahmedabad, Mountain View, Tokyo, 2001 to now. Why it matters for screen UI: most of the world does not read Latin, and a Latin-only type scale breaks in other scripts.

## History
- 2001: Huda Smitshuijzen AbiFarès publishes Arabic Typography: A Comprehensive Sourcebook (Saqi Books). A revised and concise edition follows in 2021 [3].
- Jan 2006: a three-day workshop at Mediamatic, Amsterdam, starts the Typographic Matchmaking project. Five Dutch type designers each pair with an Arab designer to make a matching Arabic font for one of their Latin faces. The book (BIS Publishers) appears in 2007 [3][5].
- 2009: the Indian Type Foundry (ITF) is founded by Satya Rajpurohit and a co-founder (the second name is not on the page I read). It has over 300 retail families in 20 writing systems [10].
- 2013: Google releases the first Noto fonts (created 2012 to 2020 by Wikipedia's account). The aim is "no tofu", the empty boxes that show when a font lacks a character. Noto Sans and Serif Latin are by Steve Matteson. It covers 162 of 168 Unicode 16 scripts as of 2024 (secondary source) [12].
- 2014: Adobe and Google release Source Han Sans (Noto Sans CJK) for Chinese, Japanese and Korean. Ken Lunde of Adobe gathers the glyphs [13]. The 2014 date is from Wikipedia [13].
- 2021 to 2022: Apple adds SF Arabic and SF Arabic Rounded, with weights and optical sizes. The HIG now lists SF Arabic, Armenian, Georgian and Hebrew [2][15].
- 26 Apr 2024 to 12 Jul 2026: AbiFarès curates "Inner Structures, Outer Rhythms" (contemporary Arab and Persian graphic design) at the Aga Khan Museum, Toronto. A June 2026 podcast covers it [4][16].

## What they believed
- Arabic fonts must be designed for modern bilingual use, not copied from old calligraphic models [5].
- Good Arabic fonts need written guidelines, shared conventions, legibility research and common technical standards. All four were missing in 2006 [5].
- A "truly bilingual" family matches the Latin in visual size, weight, colour, contrast and stroke ends [5].
- A native reader must be on the team. Bilak and Atrissi: it is "crucial" for proportions, skeleton and the overall look [5].
- Latin skills do not transfer. Bilak says his Latin spacing habits "simply didn't work" and that Arabic rhythm is "almost musical" [5].
- India's scripts need the same care: ITF and Ek Type stress script grammar and script tradition, and they write documentation to raise awareness [10][11].
- Ek Type works as an open, collaborative studio, with mentoring of young type designers. "Ek" means "one" in several Indian languages [11].
- Noto's goal is visual harmony across scripts: compatible heights and stroke thickness [12].
- A system font family should bring its weights and optical sizes to other scripts, so reading is comfortable in every script [2].
- Text direction is a layout matter, not only a text matter. In Arabic the whole UI flows right to left [1].

## How they worked
- AbiFarès frames a design project as research plus a build plus a public book. The pilot gave each pair a clear brief and published the process [5].
- The brief had six items: same visual size at the same point size, two weights (book and bold), same look and feel as the Latin, a truly bilingual result, a character set for both Arabic and Farsi, and production for common Arabic DTP software [5].
- Pairs picked what to carry over. For Fedra Arabic: keep the baseline, ascender and descender, define two new middle heights, copy the character of the curves, not the shapes [5].
- Khatt runs symposia, books, workshops and a podcast, so the field builds its own audience and its own next designers [3][4][16].
- ITF mixes retail fonts, custom fonts for big brands and free fonts. Its free list includes Poppins, Satoshi, Hind, Khand, General Sans and Clash Display [10].
- Source Han: a base design by Ryoko Nishizuka of Adobe, with glyphs drawn by foundries in China, Japan and Korea, one team per region, merged by Ken Lunde [13].
- The W3C language groups write "layout requirements" with native experts: Arabic and Persian (alreq), Indic (ilreq), Japanese (jlreq), Chinese (clreq) [6][7][8][9].
- Inter's maker asked native readers. A Russian user said a Cyrillic glyph "looks totally wrong" but could not say why. Andersson redrew it. Lesson: native eyes find what rules miss [14].

## What they refused
- Arabic type based only on old calligraphy styles. AbiFarès says such fonts set back bilingual design in the Arab world [5].
- Fonts that break joins when tracked. Apple says use zero tracking, or the system font, which adds proper kashida [1].
- Excessive kashida. It makes uneven text colour [6].
- Tatweel (U+0640) for forced joining. ZWJ is the recommended route [6].
- Treating Arabic numerals as one thing. Western and Eastern forms are both in use, and they vary by country [1].
- Flipping every image and symbol in RTL. Photos, a sunrise or the magnifier angle stay [1].
- Letter-spacing Indic text per code point. Space goes after each syllable [7].
- Tracking in Japanese body text. Books use solid setting. Tsumegumi (tight setting) is for large type, magazines and ads [8].

## Decisions to study
- Typographic Matchmaking (2006 to 2007): five Latin-Arabic pairs, with a published brief. Lesson: set the brief as match criteria (size, weight, colour, contrast) and test them [5].
- Fedra Arabic: non-calligraphic, but it keeps the structure of the Arabic system. Lesson: borrow the character, not the shapes [5].
- SF Arabic: a Naskh-based contemporary face with nine weights and optical sizes. Text sizes get angular terminals, more width and contrast. Display sizes get a simpler geometry [1][2].
- Source Han Sans: Latin letters scaled to 115 percent of Source Sans so they sit well next to Han characters [13]. Lesson: set cross-script size by eye, not by point size.
- Source Han has five regional versions, since one Unicode code point can have different shapes in Japan, Korea, mainland China, Taiwan and Hong Kong. The first Traditional Chinese release caused a naming dispute [13].
- Noto: a free, open family aimed at zero tofu. Lesson: a fallback font must be chosen, not left to chance [12].

## Techniques and numbers
- Apple says about 660 million people use the Arabic script, in more than 22 countries. It calls Arabic the third most written language after Latin and Chinese [1].
- Arabic letters change form by position (isolated, initial, medial, final). Fonts are larger than Latin fonts for that reason [1].
- Arabic words are shorter in width but taller, especially with dots and vocalisation marks. Add vertical space where marks are used, to avoid clipping [1].
- Arabic has no case. To balance it against Latin capitals, raise the Arabic size by about 10 percent [1].
- Apple's platforms apply more leading for Arabic and other locales that benefit from taller lines [17].
- Justified Arabic can use four tools: word spaces, alternate letter shapes, ligatures and kashida. Using several at once gives the best colour. Kashida should go at chosen joins, and not more than one per word [6].
- Arabic emphasis by stretching is not letterspacing, and it is not even across the word [6].
- Indic: letter-spacing falls after each orthographic syllable. Selection, backspace, drop caps and vertical breaks follow grapheme clusters [7].
- Chinese: line gap (leading) is usually 50 to 100 percent of the font size. That is a line height of 1.5 to 2.0. Rarely above 100 percent. Headings run 10 to 20 percent larger than body [9].
- Japanese: line gap is between half an em and a full em. Half an em for short lines, near one em when lines pass 35 characters [8].
- Japanese footnote line gap is about half an em of the footnote size. A subtitle is about two thirds of the heading size [8].
- Hanging punctuation applies only to full stops and commas that would wrap to a line head [8].
- Emphasis marks: below the text in horizontal Chinese, above it in horizontal Japanese [9].
- Interlinear marks need a line gap of at least half the font size (single side) [9].
- Source Han weights: seven (ExtraLight to Heavy). It has 65,535 glyphs, the limit for its font format [13].
- Apple's WWDC22 talk says SF Pro covers Latin, Greek and Cyrillic, and tells you to plan a fallback for other scripts [2].

## Rules for screen UI (Loupe's reading)
1. Test every screen with real text in each target script. Check: a screenshot set exists for Hindi, Tamil, Arabic, Japanese and any other target; no tofu, no clipped marks.
2. Name a font per script, with a fallback that matches height and weight. Check: the CSS stack lists a script font before the generic one; Noto is a safe base.
3. Never set letter-spacing on Arabic, Indic or CJK body text. Check: letter-spacing is 0 whenever lang is not Latin; uppercase tracking applies to Latin only.
4. Raise line height for tall scripts: Arabic and Indic by a few tenths over Latin, CJK to 1.5 to 2.0 for reading text (the Indic figure is my guess, unverified). Check: marks and matras do not touch the next line at the smallest size.
5. Match scripts by eye in mixed text. Arabic about 10 percent up next to Latin caps; Latin scaled in Han text. Check: set a mixed sentence; x-heights look equal.
6. Set the lang attribute on every text run. Check: lang="ja" or "zh-Hans" or "zh-Hant" selects the right glyph forms for shared Han characters.
7. Mirror layout for RTL, but do not mirror photos, clocks, or the search glass. Check: a native reader reviews the RTL screens.
8. Pick the numeral system by locale and offer a choice. Check: Arabic UI shows Eastern or Western digits as the user's region implies.
9. Do not justify Arabic text unless the engine supports kashida. Do not use italics for Arabic emphasis (the Khatt brief drops italics as not a convention [5]). I would also avoid them for CJK, but I did not verify it. Check: emphasis uses weight, colour or the script's own marks.
10. Never split text into per-letter elements for Arabic or Indic. Check: selection, caret and animation work on whole grapheme clusters.
11. Keep control sizes tall enough for stacked marks. Check: the tallest word in the locale (with vowel marks) fits its row.
12. Get a native reader to review type and layout before release. Check: a named reviewer per script has signed off.

## Tensions
- One family for all scripts (SF, Noto) gives harmony. AbiFarès, Bilak and Atrissi say each script has its own rhythm, so harmony must be earned by matching colour and contrast, not by copying shapes [5][2].
- Apple's Arabic optical sizes make small text angular, wide and contrasty, which departs from the smooth display look [1]. Choose clarity at small size over unity with the display look.
- Han unification saves code points but forces per-region fonts and a lang attribute [13].
- ITF and Noto: free fonts spread fast but can be uneven. Check each script's font with a native reader.
- Western ideas of a calm, minimal UI (more air, thin weights, tight tracking) can fail in scripts with fine details, stacked marks or joined letters.
- Wikipedia is used here for Noto and Source Han facts only. It is a secondary source and its counts change.
- Ek Type and ITF's best-known Google Fonts families (such as Mukta and Hind) are known to me from memory, not read here (unverified).

## Go deeper
- WWDC22 "Design for Arabic": https://developer.apple.com/videos/play/wwdc2022/110441/ (typography, directionality, numerals, symbols).
- Typographic Matchmaking pilot project: https://www.khtt.net/en/page/1452/typographic-matchmaking-pilot-project (brief, goals and five case studies).
- W3C Arabic and Persian Layout Requirements: https://www.w3.org/TR/alreq/
- W3C Indic Layout Requirements: https://www.w3.org/TR/ilreq/
- W3C Requirements for Japanese and Chinese Text Layout: https://www.w3.org/TR/jlreq/ and https://www.w3.org/TR/clreq/
- Ek Type about page: https://www.ektype.in/about.html ; ITF about page: https://indiantypefoundry.com/about
- AbiFarès's book Arabic Typography: A Comprehensive Sourcebook (Saqi, 2001; revised 2021): a publisher's book, not read here.

## Sources
1. https://developer.apple.com/videos/play/wwdc2022/110441/ (primary, Apple design team, transcript)
2. https://developer.apple.com/videos/play/wwdc2022/110381/ (primary, transcript)
3. https://www.khtt.net/en/page/351/huda-smitshuijzen-abifar%C3%A8s (primary, her bio)
4. https://www.khtt.net/ and https://www.khtt.net/en/page/373/about-the-khatt-foundation (primary)
5. https://www.khtt.net/en/page/1452/typographic-matchmaking-pilot-project , /page/1713/the-goals-of-the-project , /page/1714/the-design-brief , /page/586/fedra-arabic-balancing-legibility-with-simplicity , /page/1424/a-turning-point-for-arabic-typography-and-design , /page/1715/typographic-matchmaking (all primary, khtt.net/en)
6. https://www.w3.org/TR/alreq/ (primary standard, sections 4 and 7)
7. https://www.w3.org/TR/ilreq/ (primary standard)
8. https://www.w3.org/TR/jlreq/ (primary standard)
9. https://www.w3.org/TR/clreq/ (primary standard)
10. https://indiantypefoundry.com/about (primary)
11. https://www.ektype.in/about.html (primary)
12. https://en.wikipedia.org/wiki/Noto_fonts (secondary)
13. https://en.wikipedia.org/wiki/Source_Han_Sans (secondary) and https://github.com/adobe-fonts/source-han-sans (primary, README)
14. https://www.figma.com/blog/the-birth-of-inter/ (primary, interview with Rasmus Andersson)
15. https://developer.apple.com/design/human-interface-guidelines/typography (primary)
16. https://www.khtt.net/en/page/39453/the-shape-of-culture-arabic-typography (primary, podcast page)
17. https://developer.apple.com/videos/play/wwdc2020/10175/ (primary, transcript)
