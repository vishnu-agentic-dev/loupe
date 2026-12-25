Contents: What it is, History, What they believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.
# The Middle East and North Africa: right-to-left interfaces, Islamic geometric pattern, Arabic in UI
What it is: three linked topics. (1) The rules for right-to-left (RTL) interfaces: what to mirror, what to keep, how to mix directions. (2) Islamic geometric pattern as a construction system: a few shapes and fixed rules produce huge variety. (3) Arabic as it behaves in a UI: joined letters, tall marks, numerals, justification. Type design itself is covered in another field. Where: the Arab world, Iran and Turkey, from the 9th century to now, plus today's standards bodies (W3C, Unicode, Apple, Google). Why it matters for screen UI: Arabic alone has over 290 million first-language speakers [5], and RTL bugs are easy to spot for native readers. The pattern tradition is also a model of "complexity from simple rules". This file has no single person as subject. The "voices" are standards authors, one Arabic-speaking developer, and the pattern tradition's modern students.

## History
- 9th century onward: geometric patterns in Islamic art grow from earlier Greek, Roman and Sasanian designs. Girih (strapwork) appears by about 1000 CE and flourishes to the 15th century [7][8].
- 1220 and 1230: 8- and 12-point girih rosettes appear at the Alâeddin Mosque in Konya and in Baghdad [7].
- 1453: the Darb-e Imam shrine in Isfahan shows a more complex, non-repeating pattern drawn at two scales [8].
- Late 15th century: the Topkapı Scroll (114 patterns) records girih tiles and templates [7][8].
- 1925: Ernest Hankin, an early Western student of the patterns, publishes an analysis of how they are drawn [7].
- 2007: physicists Peter Lu and Paul Steinhardt publish in Science that girih tiles can give quasi-periodic patterns like Penrose tilings [7][8].
- 2002 onward: Craig Kaplan shows how to generate Islamic star patterns by algorithm. Eric Broug and Jay Bonner teach the traditional constructions [7].
- Unicode Bidirectional Algorithm (UAX #9): the standard way to order mixed RTL and LTR text. It includes directional isolates, now preferred over older "embedding" characters [4][11].
- W3C's Arabic Layout Requirements (alreq) and the i18n articles set the web rules. Apple's HIG has a right-to-left page. Material Design has a bidirectionality page I could not read [1][2][3][4].

## What they believed
- Start with direction as a property of the whole page: set it on the root and let the layout flip. W3C: put dir on the html element and the page flows right to left. Block text aligns right, tables run right to left, form input starts on the right [3].
- Declare language and direction separately. A language tag does not set direction [3].
- Use logical, not physical, terms: start and end, not left and right. W3C says to use logical "start" and "end" values for margins, padding and alignment, and to avoid "left" and "right" in HTML attributes [3][6].
- Do not set base direction with CSS alone. Use markup [3].
- Flip what has a reading direction. Do not flip what is a thing. Apple: flip back and next controls, progress bars and sliders. Do not flip logos, checkmarks, clocks, photographs or other real-world objects [1].
- A number keeps its digit order. "Don't reverse the order of numerals in a specific number" [1].
- Arabic is a cursive script. Letters join, so any effect that separates them breaks the word [2][5].
- Pattern tradition: patterns are built from a circle, a grid, a few polygons and fixed rules. The 8-pointed star is two squares, one turned 45 degrees. A circle can be divided into six to give a hexagon grid [7].
- Hankin's rule on edges: if a star falls in a corner, show exactly one quarter. If along an edge, exactly one half [7].
- Complexity can come from few parts. Five girih tiles with lines drawn on them make a whole family of patterns [8].

## How they worked
- Pattern makers started with ruler and compass on a grid, copied a repeat unit, and pricked the pattern through a paper template to the wall. The Topkapı Scroll shows girih lines on top of the tiles, so the construction is visible [7][8].
- Girih tiles let artisans cover large areas with fewer errors. The Isfahan wall shows a non-repeating pattern at two scales: a large pattern seen from a distance and a smaller one, part of the larger, seen up close [8].
- Moroccan woodwork used only 5 of the 17 wallpaper symmetry groups, mostly p4mm and c2mm. The "Hasba" (measure) method starts from rosettes [7].
- Web developers work in this order: set dir on the root, use logical CSS, set fonts per script, then test with real text and mixed content [3][5].
- Test mixed content. Run the page with an Arabic title that contains a Latin brand name, with numbers, with a long user-written phrase, and with a button that has a short Arabic word [5].
- For text you do not control, wrap it in an isolate: dir="auto" on a tight wrapper, or the bdi element [4].

## What they refused
- Mirroring everything blindly. Apple says an icon of a real-world object (such as a clock) should not be flipped, and right-handed tools need no flip [1].
- Flipping logos: "confuses people and can have legal repercussions" [1].
- Right-aligning a long paragraph that is in Latin script. Apple: align a paragraph of three or more lines to match its own language [1].
- Using CSS direction alone, or "left" and "right" in markup [3].
- Breaking a joined word by letter-spacing, truncation in the wrong direction, or word-break rules. Shadeed lists these as the common mistakes of non-Arabic speakers [5].
- Kashida (stretching joins) used too much: it gives uneven colour [2].
- Hankin noted that patterns need the leftover spaces between polygons to be "reasonably symmetrical". Ugly gaps mean the construction is wrong [7].

## Decisions to study
- Apple's mirroring rules: a clear list of flip, do not flip, and reverse order [1].
- The font-size balance: Arabic and Hebrew have no capitals, so they look small beside uppercase Latin. Apple suggests raising the RTL size by about 2 points in buttons, labels and titles [1].
- Spotify's playback buttons do not flip in Arabic, because they show tape direction, not reading direction. The send arrow in messaging apps is flipped in some apps and not in others [5].
- Form fields: email and phone inputs stay left-aligned in RTL, but an Arabic placeholder aligns right, and typing then flips alignment [5].
- Twitter's Arabic word "تغريد" was hard to read: poor font, heavy weight, small dots crowded the letters [5]. LinkedIn's button "تم" (Done) was too small and needed a min-width [5].
- Darb-e Imam (1453): a non-repeating pattern with large and small scale readings [8].
- The Topkapı Scroll: a pattern book that shows its own construction lines [7].

## Techniques and numbers
- Three numeral families: European (0 to 9, used in North-West Africa), Arabic-Indic (٠ to ٩, used in Egypt, Saudi Arabia, Iraq) and Eastern Arabic-Indic (۰ to ۹, Iran and Afghanistan) [2]. Pick one for each screen and keep it.
- Numbers write low digits on the right even in RTL text. The percent sign goes on the left after the number in Arabic digits (٪١٢) [2].
- The Arabic alphabet has 28 letters (29 with hamzah). Letters change shape by position and neighbour, so fonts hold hundreds of glyphs [2].
- Arabic ascenders and descenders extend further than Latin ones. Align mixed lines with care [2].
- Six ways to justify Arabic: word spaces, intra-word spaces, wider forms, kashida, ligatures, alternates. Often used together [2].
- Fonts on small screens: choose larger loop and teeth height and small descenders, and use a different style for titles than for long text [2].
- Fix list for CSS: letter-spacing 0; no rgba or opacity on Arabic text (it shows overlaps between joined letters); line-height checked with the Arabic font so marks such as kasra are not clipped; text-decoration-skip-ink so underlines do not cover dots; min-width on short buttons; no abbreviations that cut a word; no word-break [5].
- Logical CSS: margin-inline-start, padding-inline-end, inset-inline, text-align: start, border-inline-end. Block and inline replace vertical and horizontal [6].
- Pattern numbers: 8-point star = two squares at 45 degrees. Grid of octagons leaves square gaps. Girih = 5 tiles. Topkapı Scroll = 114 patterns [7][8].

## Rules for screen UI (Loupe's reading)
- Set dir and lang on the root and build with logical properties. Check: search the CSS for left, right, margin-left, padding-right, float and text-align left. Each hit must be gone or justified.
- Mirror the order, not the objects. Check: back, next, progress and sliders flip. Logos, checkmarks, photos and a clock icon do not.
- Keep digit order inside numbers. Check: a phone number, price and date read the same in both directions.
- Use one numeral family per screen. Check: scan a screen in Arabic for a mix of ٠١٢ and 012.
- Isolate user and unknown text. Check: put a Latin name inside an Arabic sentence and an Arabic name inside an English sentence. Punctuation stays in the right place.
- Set letter-spacing to 0 and avoid opacity on Arabic text. Check: zoom to 400 percent. Joined letters stay connected and one colour.
- Choose a real Arabic font and test line height. Check: render two lines with marks above and below. No mark is clipped, and lines do not touch.
- Balance script size. Check: Arabic next to uppercase Latin looks the same visual size. If not, raise it by about 2 points.
- Give short Arabic words room. Check: a button labelled "Done" translated to a two-letter word still has a comfortable tap target (use min-width).
- Truncate at the logical end and never cut a word into letters. Check: long Arabic and long English strings both end with an ellipsis on the correct side.
- If you use geometric pattern, build it from a circle or grid with stated rules, keep it low contrast, and never put it under body text. Check: the pattern has a written construction (shapes, angles, repeat) and text over it keeps at least 4.5:1 contrast (a WCAG number from memory: unverified).
- Let a pattern show two scales: a calm large shape, and fine detail only when near. Check: at thumbnail size the large shape alone reads.

## Tensions
- Apple and others disagree on some icons. Messenger and Twitter did not flip the send icon, while others did. Shadeed prefers flipping [5].
- Apple says avoid flipping real-world objects. Material says an object held in the right hand needs no flip (reported by Shadeed). Both say "it depends on meaning", which needs human review, not a script [1][5].
- W3C says use markup for direction. Shadeed also sets direction in CSS. The W3C view is stricter [3][5].
- Designing "for RTL" by flipping a Latin design is the standard mistake. A true Arabic UI needs its own type, spacing and sometimes layout.
- Geometric pattern is rich and dense. The canon's calm, minimal taste favours restraint. Use the pattern's logic (few parts, strict rules, edge handling) more than its surface.
- Pattern is also sacred and cultural decoration. Using it as a trendy skin for a product without context can offend.
- Lu and Steinhardt's claim that artisans used girih tiles for quasi-periodic patterns is debated: the tile method is plausible, but there is no evidence that medieval artisans used Penrose-style subdivision [8].
- Standards texts here are tools, not personal taste. They hold less "voice" than a designer's essays, so the file leans on rules.

## Go deeper
- W3C, Arabic Layout Requirements: https://www.w3.org/TR/alreq/ (the best long reference, with figures).
- W3C i18n, "Structural markup and right-to-left text in HTML": https://www.w3.org/International/questions/qa-html-dir (short and practical).
- W3C i18n, "Inline markup and bidirectional text in HTML": https://www.w3.org/International/articles/inline-bidi-markup/ (mixed content).
- Ahmad Shadeed, "Right-to-left styling 101": https://rtlstyling.com/posts/rtl-styling (a native Arabic reader's checklist).
- Apple HIG, "Right to left": https://developer.apple.com/design/human-interface-guidelines/right-to-left (the clearest flip rules).
- Lu and Steinhardt, Science 315 (2007), 1106 to 1110, doi:10.1126/science.1135491 (could not fetch the PDF). Eric Broug, Islamic Geometric Patterns (Thames and Hudson). Neither read here.

## Sources
1. Apple, Human Interface Guidelines, "Right to left" (read through the developer.apple.com JSON feed): https://developer.apple.com/design/human-interface-guidelines/right-to-left. Primary guideline.
2. W3C, Arabic Layout Requirements: https://www.w3.org/TR/alreq/. Primary standard (working group note).
3. W3C i18n, "Structural markup and right-to-left text in HTML": https://www.w3.org/International/questions/qa-html-dir. Primary guidance.
4. W3C i18n, "Inline markup and bidirectional text in HTML": https://www.w3.org/International/articles/inline-bidi-markup/. Primary guidance.
5. Ahmad Shadeed, "Right-to-left styling" (2019, updated 2020): https://rtlstyling.com/posts/rtl-styling. Primary (a native Arabic speaker and front-end developer).
6. MDN, CSS logical properties and values: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_logical_properties_and_values. Primary documentation.
7. Wikipedia, Islamic geometric patterns: https://en.wikipedia.org/wiki/Islamic_geometric_patterns. Secondary (cites Hankin 1925, Broug, Bonner, Kaplan, Lu and Steinhardt).
8. Wikipedia, Girih: https://en.wikipedia.org/wiki/Girih. Secondary.
9. Wikipedia, Arabic script: https://en.wikipedia.org/wiki/Arabic_script. Secondary (skimmed for styles).
10. Wikipedia, Right-to-left script: https://en.wikipedia.org/wiki/Right-to-left_script. Secondary (skimmed).
11. Unicode, UAX #9, Unicode Bidirectional Algorithm: https://www.unicode.org/reports/tr9/. Primary standard (skimmed headings and the isolate section, not read in full).
Not fetched: Material Design bidirectionality page (JavaScript page, no text); Lu and Steinhardt's paper (access denied).
