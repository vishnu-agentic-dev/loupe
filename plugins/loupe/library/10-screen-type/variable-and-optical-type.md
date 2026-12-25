Contents: What it is, History, What they believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.
# Variable fonts, optical sizes and fluid type
What it is: the set of ideas and tools that let one typeface change with size, weight, width and screen: optical size (opsz), variable font axes, tracking tables, text styles with Dynamic Type, and fluid type with CSS. Where: Apple Park and the OpenType group (2016), Google and the web community, 2007 to now. Why it matters for screen UI: small text needs a different shape from large text, and a screen can now do this in one font file.

## History
- Metal type: each size was cut on its own punch, so adjusting a design to its size cost nothing extra. Small sizes had more width and x-height, less stroke contrast and looser spacing [10][1].
- Digital outline fonts stored one drawing per glyph, so most fonts work best near one size. That made type "a bit more crude" than before [1].
- 1990s: Matthew Carter drew Verdana and Georgia for Microsoft, for Microsoft for screens (from general knowledge, unverified: the TED page text I could read does not give the detail). The TED page names Verdana, Georgia and Bell Centennial [11].
- 2007: Tim Ahrens wrote his paper on size-specific adjustments. Jason Santa Maria later pointed to it and wished for optical sizes on screens, where type meets "the widest variety of unknown, and sometimes harsh, conditions" [10].
- 2012: iA proposed "responsive typefaces" with three grades for screens of different density [14].
- 2015: Apple's San Francisco came as SF Text (below 20 pt) and SF Display (20 pt and above) [1].
- 2016: variable fonts were added to OpenType, with an optical size axis among them [1][4].
- 2020 (WWDC): SF Pro and New York ship as variable fonts with dynamic optical sizes. The blend from Text to Display now runs between 17 and 28 pt [1].
- 2022 (WWDC): SF Pro gains width styles (Condensed, Compressed, Expanded). SF Arabic gets optical sizes [2].
- 20 Nov 2023: Inter 4.0 adds six Display designs on an opsz axis and releases "Inter Display" as static fonts. Inter 4.1 follows on 16 Nov 2024 [12].

## What they believed
- Legibility at small size depends on spacing and on small details: the dot of the i, open apertures, sturdier thin strokes [1][2].
- Smaller gaps fill up first, with ink or with pixels. So small type needs more space between letters [1].
- Optical sizes pair with tracking. Without tracking, the switch from Text to Display shows as a jump in line length [1].
- One font that adapts automatically beats a menu of Text and Display cuts [1].
- Hierarchy in a system needs weight, size, colour, and now width. Two or three styles are usually enough [2].
- Neutral voices sit near the centre of the weight and width map. Expressive voices sit at the edges [2].
- Light weights are hard to see when text is small. Avoid Ultralight, Thin and Light [3].
- Fluid type should follow the user, not fight them. Use rem inside clamp so the user's text size still counts [8].
- A typeface made only for one technology may age badly (unverified: attributed to Carter from memory, not found on the TED page I could read).
- A constraint is not a compromise. Work to the highest standard the medium allows (Eames idea, unverified here).

## How they worked
- Apple's type team checks each size band at the real scale ratio, because the difference "feels much less pronounced" when seen at true proportions [1].
- Carter drew several versions of a hard letter, such as a lowercase a, on the bitmap, then picked the least bad one (unverified, from memory of the talk).
- For Bell Centennial he drew every character on graph paper and built ink traps (missing pixels at stroke joins) to cancel ink spread on cheap paper (unverified; the TED page says only that it was designed for phone books) [11].
- Rasmus Andersson spends time on spacing, pacing and stem thickness for text, and on curves for display [15]. Inter ships a text design with ink traps and bridges, and a display design with clean lines [13].
- iA tested one face on several screens and changed weight per grade until the text looked the same [14].
- Fluid-type authors work out the clamp values from two points: a minimum size at a small viewport and a maximum at a large one [8].

## What they refused
- A single drawing for all sizes when a better one is cheap [1].
- Using the kerning API to fit text. Use tracking instead: the system can then drop ligatures that clash [1].
- Embedding system fonts in an app. Use the system API [3].
- Tracking Arabic with non-optimised fonts. They break joins. Use zero tracking or the system font [see non-latin-type].
- Fluid type with vw alone. It ignores the user's text size and can block 200 percent zoom [7][8].
- Leaving custom fonts without Dynamic Type support [3].
- Tight leading for three or more lines, even in tight spaces [3].

## Decisions to study
- SF Text and Display, then one variable SF Pro. Lesson: start with two cuts when tools are weak, then merge when the format allows [1].
- Tracking tables published in Apple Design Resources. Lesson: if you mock up in a design tool, you must apply the same tracking or your comps will not match the app [1][3].
- SF Compact for narrow columns on watchOS, with tight leading. Lesson: a small display wants its own family or settings [2][1].
- Width axis (2022): vertical proportions stay equal across widths, so swapping widths does not change visual scale. Lesson: change one variable at a time [2].
- Inter 4.0 (2023): same family, text and display designs on one axis. Lesson: an open font can follow the system-font model [12].
- Georgia and Verdana: designed for screens, still in use decades later (general knowledge, unverified). Lesson: a design for a medium can outlive the medium.

## Techniques and numbers
- Apple text/display split: 20 pt (2015). Variable blend: 17 to 28 pt (2020) [1].
- Apple default and minimum sizes: iOS and iPadOS 17 and 11 pt; macOS 13 and 10; tvOS 29 and 23; visionOS 17 and 12; watchOS 16 and 12 [3].
- Body text style at 17 pt has a 22 pt line height. Tight leading is 20 pt, loose is 24 pt. On iOS and macOS the step is 2 pt. On watchOS it is 1 pt [1].
- The bold trait on a text style maps to medium, semibold, bold or heavy, depending on the style [1].
- Prefer Regular, Medium, Semibold or Bold for system text [3].
- Apple's font names for CSS: system-ui, ui-rounded, ui-serif, ui-monospace [1].
- Web axes registered in the spec: weight, width, slant, italic, optical size [4].
- CSS: font-optical-sizing: auto (the default behaviour) or font-variation-settings: "opsz" 36 for a manual value. The value usually matches the font-size in CSS px [4].
- File cost: Regular, Bold and their italics can reach 500 KB or more as separate files. A variable font puts all styles in one file [5].
- Fluid type pattern: font-size: clamp(2rem, 4vw + 1rem, 3rem). The size is 2rem up to a 400 px viewport and 3rem from 800 px [8].
- Fluid pre-clamp: calc(16px + 3vw) on the root, with a media query to stop scaling [6].
- WCAG 1.4.12: content must survive line height 1.5x, paragraph spacing 2x, letter spacing 0.12x and word spacing 0.16x the font size [9].
- WCAG 1.4.4: text must scale to 200 percent without loss. Fluid type with vw or a clamp cap can fail it, so test the zoom [7][8].
- iA graded fonts: lighter for high-density, regular for Retina landscape, bolder for Retina portrait [14].
- Inter's text design has a relative x-height of exactly three quarters of the cap height [15].

## Rules for screen UI (Loupe's reading)
1. Use a font with an optical size axis for any UI that spans small and large text. Check: the font file lists an opsz axis, or you ship a text cut and a display cut.
2. Leave font-optical-sizing on auto. Check: no code sets it to none without a written reason.
3. Without opsz, tighten large text and loosen small text by a few percent. Check: a 14 px label and a 64 px title use different letter-spacing values, and you have looked at both.
4. Judge optical size by how big the letters look to the eye, not by CSS px. On a small display seen from far away, pick the text design. Check: you can state the viewing distance and the letter height in degrees or millimetres. (My inference from [1], not from the sources.)
5. Avoid thin or light weights on small text (HIG gives no px limit; my line is about 20 px). Check: no weight under 400 on text smaller than 20 px.
6. Use at most 3 or 4 weights in a product, each with one job. Check: list weights; each has a role.
7. Do not use a compressed width for paragraphs. Use width styles for titles, labels or narrow columns. Check: no condensed face in text over 2 lines.
8. Write fluid sizes as clamp() with rem plus vw, never vw alone. Check: change the browser's default size to 200 percent; the text grows.
9. Test the page with 200 percent zoom and with WCAG text-spacing overrides. Check: no overlap, no clipped text.
10. Set line height in unitless values, and use a looser value for long, wide, or Arabic text. Check: body 1.4 to 1.5, labels 1.2 to 1.3, no fixed heights on text boxes.
11. On Apple platforms use text styles and Dynamic Type. Check: no hard-coded point sizes; the app works at the largest accessibility size.
12. Match tracking to size in mock-ups when the tool lacks it. Check: the comp's text width equals the built text width within a few pixels.

## Tensions
- Reichenstein's three grades (2012) targeted screen density. Today the density fix is mostly done by the OS, and the size fix by opsz. The idea still holds for low-end screens and for text on dark backgrounds (unverified).
- Butterick says screens no longer need special rules, because pixel density passes the limit of the eye [16]. Apple built whole faces for screens. Both are right at their own density.
- Fluid type and the modular scale (Brown) can fight: a fixed ratio on a fluid base moves all sizes together, which may hit tap-size or line-length limits.
- Variable fonts add axes, and each axis is a chance for the design to drift. Apple advises keeping to the named instances for the system fonts [1].
- Web cannot use SF as a file. system-ui gives the user's system font, so the design differs per platform. Inter or another open face gives control but costs a download.
- Google Fonts Knowledge, which has articles on these axes, could not be read here (the pages need JavaScript). Details on Google's own guidance are missing.

## Go deeper
- WWDC20 "The details of UI typography": https://developer.apple.com/videos/play/wwdc2020/10175/ (optical sizes, tracking, text styles; the best talk on the topic).
- WWDC22 "Meet the expanded San Francisco font family": https://developer.apple.com/videos/play/wwdc2022/110381/ (width axis and choosing styles).
- Apple HIG Typography: https://developer.apple.com/design/human-interface-guidelines/typography (sizes, weights, Dynamic Type).
- Matthew Carter, "My life in typefaces": https://www.ted.com/talks/matthew_carter_my_life_in_typefaces (Verdana, Georgia and design under constraint).
- Adrian Bece, "Modern Fluid Typography Using CSS Clamp": https://www.smashingmagazine.com/2022/01/modern-fluid-typography-css-clamp/
- Adrian Roselli, "Responsive Type and Zoom": https://adrianroselli.com/2019/12/responsive-type-and-zoom.html (the accessibility test).

## Sources
1. https://developer.apple.com/videos/play/wwdc2020/10175/ (primary, transcript; Loïc Sander and Jiang)
2. https://developer.apple.com/videos/play/wwdc2022/110381/ (primary, transcript)
3. https://developer.apple.com/design/human-interface-guidelines/typography (primary, read from the HIG data file)
4. https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_fonts/Variable_fonts_guide (secondary, reference)
5. https://web.dev/articles/variable-fonts (secondary, reference)
6. https://www.madebymike.com.au/writing/precise-control-responsive-typography/ (primary, Riethmuller, 17 Mar 2015)
7. https://adrianroselli.com/2019/12/responsive-type-and-zoom.html (primary, Roselli, updated 20 Oct 2025)
8. https://www.smashingmagazine.com/2022/01/modern-fluid-typography-css-clamp/ (primary, Bece)
9. https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html and https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html (primary, W3C)
10. https://v5.jasonsantamaria.com/articles/size-specific-adjustments-to-type-designs (primary, quotes Ahrens and Mugikura)
11. https://www.ted.com/talks/matthew_carter_my_life_in_typefaces/transcript (primary, TED2014; the page gave only the description, not the talk text)
12. https://api.github.com/repos/rsms/inter/releases/tags/v4.0 (primary, Inter release notes; v4.1 notes from the same API)
13. https://rsms.me/inter/ (primary)
14. https://ia.net/topics/responsive-typography and https://ia.net/topics/responsive-typography-the-basics (primary, iA)
15. https://www.figma.com/blog/the-birth-of-inter/ (primary, interview with Rasmus Andersson, 8 Aug 2019)
16. https://practicaltypography.com/screen-reading-considerations.html (primary, Butterick)
