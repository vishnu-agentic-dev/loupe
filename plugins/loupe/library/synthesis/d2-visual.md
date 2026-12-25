Contents: Principles, Patterns, Numbers, Lenses, Tensions, Gaps.

# D2. Visual language: type, graphics, information design, architecture and world design

Scope: seven library fields. 09-type-masters, 10-screen-type, 11-graphic-masters, 12-info-design, 18-architecture, 20-east-asia, 21-world. File names below are relative to `library/`, and the folder number stands for the folder (for example `09/matthew-carter.md`).

This file adds only what the canon does not have. The canon already gives: purpose first, system first, grid, a type scale of 5 to 6 steps, 45 to 75 characters, flush left, one accent, colour as code, data-ink, small multiples, blur and grey tests, 44 pt targets, 4.5:1 contrast and the 0.1 s, 1 s, 10 s response times. It is not repeated here.

Sureness marks: **high** means a primary text, an official spec or a tested study. **medium** means one practitioner's own rule, or a good secondary source. **low** means unverified in the library, or the author's own inference.

## 1. Principles

**P1. Write the use conditions first, then test under the worst of them.** Frutiger drew for a moving bus at an angle, Carter for 6 pt phone-book ink, Worboys for a driver at speed, the Eameses for the Lota pot. Mies's Farnsworth House shows what happens when a pure form skips this. Files: `09/adrian-frutiger.md`, `09/matthew-carter.md`, `18/lynch-wayfinding.md`, `18/mies-van-der-rohe.md`, `21/india-design.md`. On screen: before any layout, write the distance, light, motion, hand, language and network limits. Then test with blur, distance, angle, sun, dark and a slow network. The canon says "list constraints". This adds "degrade until it fails, and compare".

**P2. Size follows reading distance and visual angle, not taste and not CSS px.** Reichenstein says text size is not a matter of taste. Butterick gives the eye's limit of 1 to 2 arcminutes. Road signs size letters by speed. Files: `10/oliver-reichenstein.md`, `10/matthew-butterick.md`, `18/lynch-wayfinding.md`. On screen: write the viewing distance for each device and derive the body size from it. A handlebar or wall display is sized by the angle the letters make at the eye (my inference: the library has no table for it).

**P3. Small text and large text are different shapes.** At small sizes, letters need heavier stems, wider forms, a larger x-height, open apertures and looser spacing. At large sizes, they need tighter spacing and finer contrast. Files: `09/erik-spiekermann.md`, `09/matthew-carter.md`, `10/variable-and-optical-type.md`, `10/web-typography-practice.md`. On screen: use the optical-size axis or a text and a display cut. Do not scale one drawing from 11 px to 64 px.

**P4. Make look-alike things different on purpose.** This applies to glyphs (I l 1, 0 O, 5 S, 6 G, rn m), to signs (circle orders, triangle warns, rectangle informs) and to places (one pictogram per Metro station). Files: `09/adrian-frutiger.md`, `09/matthew-carter.md`, `09/hoefler-frere-jones.md`, `18/lynch-wayfinding.md`, `21/latin-american-design.md`. On screen: proof the confusable glyphs at the smallest size. Give each signal class one shape as well as one colour.

**P5. Body text is the interface, so set it first.** Headings, grid, column width and chrome are derived from the body style. Files: `10/oliver-reichenstein.md`, `10/matthew-butterick.md`, `10/web-typography-practice.md`. On screen: write the body size, line height and measure before any other token. Then derive the column width from them, not by hand.

**P6. A type system is a programme with a code.** Frutiger's Univers numbers (55 is the regular text weight), Gerstner's programmes and Crouwel's 22-year Stedelijk grid show how. Le Corbusier's regulating lines are a test that the system can run on itself. Files: `09/adrian-frutiger.md`, `09/ruder-gerstner.md`, `09/wim-crouwel.md`, `18/le-corbusier-modulor.md`. On screen: tokens form a matrix (role by size by weight by state), every cell is drawn before release, and an overlay of alignment lines finds the near misses. The new part is the check: a newcomer can state the rule after looking at five screens.

**P7. Keep widths stable when state changes.** Retina's weights all have the same width, so a bold or selected state never reflows. Files: `09/hoefler-frere-jones.md`, `09/matthew-carter.md`. On screen: tabular figures for changing numbers, and no layout shift when a tab, row or label becomes bold or selected.

**P8. Position beats length, length beats angle and area, and all of them beat colour.** Bertin's variables and the Cleveland and McGill ranking that Munzner repeats were tested by Heer and Bostock. Files: `12/jacques-bertin.md`, `12/munzner-nyt-graphics.md`, `12/few-knaflic.md`. On screen: the main comparison sits on a shared baseline. Use hue only for categories and lightness for order. Never use shape to make things pop out.

**P9. A number with no context is not information.** Show a target, a past value, a range or a group next to it, and let people split an average. Files: `12/few-knaflic.md`, `12/hans-rosling.md`, `12/cairo-lupi.md`, `12/richard-saul-wurman.md`. On screen: every metric tile shows a comparison. If the user must subtract to see the status, show the difference instead.

**P10. Start from the question, then name the operation.** Bertin says information is the reply to a question. Munzner nests domain, abstraction, encoding and algorithm. Wurman gives five ways to organise: location, alphabet, time, category, hierarchy (LATCH). Files: `12/jacques-bertin.md`, `12/munzner-nyt-graphics.md`, `12/richard-saul-wurman.md`. On screen: each view names one question and one operation (compare, rank, find the odd one, see a trend), and each list names its LATCH order.

**P11. Make the place legible before you add labels.** Lynch's paths, edges, districts, nodes and landmarks give a mental map. Passini and Arthur give four stages: orient, decide, monitor, arrive. Beck shows that topology can beat geography. Files: `18/lynch-wayfinding.md`, `12/harry-beck.md`, `18/louis-kahn.md`. On screen: each section has one fixed anchor, each flow shows all four stages, and a "you are here" state is always visible. The canon has Norman's mental models but no model of space and route.

**P12. Light is a material: one lit focus, soft tone, a few steps.** Kahn, Barragan, Ando and Tanizaki treat light and shadow as the main design tools. Calm needs shadow, not only white. Files: `18/louis-kahn.md`, `18/barragan-ando.md`, `20/tanizaki-shadows.md`, `20/isamu-noguchi.md`. On screen: one bright area shows where to look and the rest steps down. Use no more than three tone steps per surface group, no large pure white at night, matte surfaces, and one slow gleam rather than many blinks.

**P13. Pace the information to the person's pace.** At walking pace, Gehl gives one new stimulus every 4 to 5 seconds. A road sign gives only the essential facts, in time to act. Glaser says the time between seeing and understanding is critical. Files: `18/gehl-jacobs.md`, `18/lynch-wayfinding.md`, `11/milton-glaser.md`, `12/few-knaflic.md`. On screen: a glance display gives the next action in one short glance and changes its main fact slowly. Real-time views are simpler than daily views (Few).

**P14. One organising idea, carried into every layer, including sound and touch.** Bass's one symbol across poster, title and ad. Nendo's one natural image across a whole train. The Wii's TV-shop wall, Wyman's station icons. Files: `11/saul-bass.md`, `11/chermayeff-geismar-haviv.md`, `20/nendo-takram.md`, `20/japanese-interfaces.md`, `21/latin-american-design.md`. On screen: write the idea in one line. Colour, shape, motion, sound and haptics each trace back to it. Rand's "one idea" in the canon stops at the visual layer. This goes further.

**P15. Meaning must survive without reading.** Neurath's Isotype, Wyman's pictograms for a city where many could not read, text-free UI for Indian users, and adinkra symbols with a story. Files: `12/otto-neurath-isotype.md`, `21/latin-american-design.md`, `21/india-design.md`, `21/african-design.md`. On screen: the main task works with the text hidden, through icon, sound or haptics. Each icon equals one fixed thing, and icons are counted, never scaled.

**P16. Each script is its own design problem.** Arabic, Indic, Han, kana and Hangul each have their own rhythm, leading, emphasis and line-break rules. Copying Latin habits breaks them. Files: `10/non-latin-type.md`, `21/rtl-and-arabic-interfaces.md`, `20/chinese-design-thought.md`, `20/korean-design.md`. On screen: set `lang` on every run, name a font for each script, keep letter-spacing at 0, use more leading, mirror order but not objects, and get a native reader to sign off.

**P17. Design for the weakest device and network.** M-Pesa on basic phones, USSD menus of 182 characters, Opera Mini's compression and Bo Bardi's "poor architecture" all treat scarcity as a source of form. Files: `21/african-design.md`, `21/india-design.md`, `21/latin-american-design.md`. On screen: the main task works offline, or on a slow 3G link, or fails with a clear next step. Short handles replace long identifiers.

**P18. Watch real use and count it. Purity that fails use is a failure.** Whyte's time-lapse, Gehl's counts, Marie Neurath's school tests and Yanagi's "look before the label" all start from what people do. The Farnsworth House and Crouwel's unreadable New Alphabet show the price of form first. Files: `18/william-whyte.md`, `18/gehl-jacobs.md`, `12/otto-neurath-isotype.md`, `20/yanagi-mingei.md`, `09/wim-crouwel.md`. On screen: each redesign starts from recorded sessions and a tally of stalls. Do not ship an experimental form for a reading or safety task.

## 2. Patterns

| Pattern | When | How, with numbers | Source |
|---|---|---|---|
| Constraint sheet | Any new product, or any glance, wearable or outdoor display | List 15 or more human and physical factors for the main control (hands, gloves, light, noise, distance, speed, cost). Write which choice each one drove | `21/india-design.md` (Lota), `09/matthew-carter.md` |
| Degrade test | Choosing a face, a size or a colour for hard conditions | Put the new option next to the old one. Blur 1 to 2 px, or step back, until one fails. Keep the one that lasts longer. Add arm's length, 30 degrees, dim and bright light | `09/matthew-carter.md`, `09/adrian-frutiger.md` |
| Glyph proof line | Every font choice, and every data or code view | Render `Il1 O0 5S 6G 3 8 B rn m cl d vv w` at the smallest UI size. Every pair can be told apart without context | `09/matthew-carter.md`, `09/erik-spiekermann.md` (DIN 1450) |
| Optical-size switch | Any type scale that spans more than about 2x | Use `font-optical-sizing: auto` or Inter Display. Apple: Text below 20 pt, Display from 20 pt; the SF Pro blend runs from 17 to 28 pt. Labels keep the text design | `10/variable-and-optical-type.md` |
| Duplexed state | Tabs, nav, tables, live numbers | `font-variant-numeric: tabular-nums`. Change weight with a grade axis, or reserve the bold width. Zero shift on hover and select | `09/hoefler-frere-jones.md` |
| Reversed tuning | Dark mode, night mode, backlit displays | Light text on dark looks bolder, so step the weight down or add tracking. Test on the real panel | `09/adrian-frutiger.md`, `09/erik-spiekermann.md` |
| Body-first setup | Any reading surface | Body 16 px or more (Butterick's range is 15 to 25 px). Line height 1.3 to 1.45. Width in rem: 33em is about 66 characters | `10/matthew-butterick.md`, `10/web-typography-practice.md` |
| Zoom-safe fluid type | Headlines that scale with the viewport | `clamp(2rem, 4vw + 1rem, 3rem)`. Never `vw` alone. Test at 200 percent text and with the WCAG 1.4.12 spacing overrides | `10/variable-and-optical-type.md` |
| Caps label | Short labels only: table heads, a button in caps | Letter-spacing 0.05em to 0.12em. Never letter-space lowercase body text. Not for eyebrows (slop Y3) | `10/matthew-butterick.md` |
| Script-aware run | Any product with more than one script | `lang` on each run; one font per script before the generic; letter-spacing 0; CJK line height 1.5 to 2.0; Arabic about 10 percent up next to Latin capitals; a 1/4 em gap between Han and Latin; emphasis by weight or dots, never by slant | `10/non-latin-type.md`, `20/chinese-design-thought.md` |
| Arabic CSS guard | Arabic text | No `opacity` or rgba on the text (joins overlap), `text-decoration-skip-ink`, line height checked for the kasra, no `word-break`, no per-letter spans | `21/rtl-and-arabic-interfaces.md` |
| Mirror order, not objects | RTL locales | Logical properties (`margin-inline-start`, `inset-inline`, `text-align: start`). Back, next, progress and sliders flip. Logos, ticks, photos, clocks and media play do not. One numeral family per screen | `21/rtl-and-arabic-interfaces.md` |
| Takeaway title | Any chart that asks for action | The title states the conclusion. Labels sit on the data. One or two notes. A stranger restates the point in a few seconds | `12/few-knaflic.md`, `12/cairo-lupi.md` |
| Grey plus one alert | Dashboards and status views | All data in grey; one hue, at varied strength, for what needs action. No more than two alert types. Red and green never alone | `12/few-knaflic.md` |
| Bullet graph | A measure against a target, in a small space | Bar about 1/3 of the container height, a short line across it for the target, grey bands for ranges, scale from zero. Replaces gauges | `12/few-knaflic.md` |
| Channel ladder | Choosing how to encode a field | Position on a shared scale, then unaligned position, length, angle, area, lightness, saturation. Do not size-code an area mark (map, treemap) | `12/munzner-nyt-graphics.md`, `12/jacques-bertin.md` |
| Orderable matrix | Tables and heat maps | Sort rows and columns so that similar items touch. Put the column people search by first | `12/jacques-bertin.md`, `09/wim-crouwel.md` |
| Isotype count | Showing quantities to a general audience | One icon equals one stated value, same size, no perspective. Show more by count, never by scale | `12/otto-neurath-isotype.md` |
| Beck diagram | Routes, pipelines, flows, step maps | Lines at 0, 45 and 90 degrees only, even spacing, one colour per line, a tick for a stop, a distinct mark for a change | `12/harry-beck.md`, `11/michael-bierut.md` |
| Four-stage flow | Any multi-step task or navigation | Show orient (where am I), decide (where next), monitor (am I on track) and arrive (done) as distinct states | `18/lynch-wayfinding.md` |
| Time, not distance | Routes and progress | Say "5 min", not only "375 m". Legible London uses 5-minute and 15-minute circles at 4.5 km/h | `18/lynch-wayfinding.md` |
| Shape code | Alerts, notices, signs | Circle for an order, triangle for a warning, rectangle for information. Only danger may break the code | `18/lynch-wayfinding.md` (Worboys) |
| Served and servant | Any screen with chrome | Hide all nav, bars and settings. The content still reads and fills the view. Then make the servant parts findable within one second | `18/louis-kahn.md` |
| Thick wall, one opening | Home, hero, focus views | A plain frame and one lit area (one number, one card). Everything else is a step darker or quieter | `18/barragan-ando.md`, `18/louis-kahn.md` |
| Tone ladder | Dark, dim and night screens | The lightest tone is a filter, the darkest is the alcove, and at most three steps sit between. No large `#fff` at night | `20/tanizaki-shadows.md` |
| Slow gleam | Live state, badges, idle screens | At most one thing glows or moves. Nothing loops faster than about once a second unless it is urgent and named in the spec | `20/tanizaki-shadows.md`, `18/barragan-ando.md` |
| Regulating-line pass | Final visual polish | Draw the main alignment lines and diagonals over a screenshot. Fix edges that miss by a few px | `18/le-corbusier-modulor.md` |
| Silhouette-first mark | Logos, app icons, favicons | One colour first. Render at 16 and 32 px, black on white and white on black. Show it in 5 real contexts. Score it: appropriate, memorable, simple | `11/chermayeff-geismar-haviv.md` |
| Motion vocabulary | A product's motion system | Fix a short list of allowed moves (Bass used 8 words for Psycho) and 2 to 3 hues plus neutrals | `11/saul-bass.md` |
| Station pictogram | Places, sections and categories that people must tell apart | One symbol per item, tied to its name, plus one colour per group and a distinct mark at crossings | `21/latin-american-design.md` (Wyman) |
| Toast by length | Feedback messages | A success toast lasts about 1.5 s (WeChat). Toss allows 3 to 5 s. Anything the user must read or act on goes in the page or a dialog. Errors stay until acted on | `20/chinese-design-thought.md`, `20/korean-design.md` |
| Three-part error | Errors | Situation, reason (if safe), fix. The fix is one tap. Prevention is considered first | `20/korean-design.md` (Toss) |
| Broadcast cap | Notifications, email, push | A per-user daily cap on each outbound channel. WeChat public accounts: 1 a day (3 if verified) | `20/chinese-design-thought.md` |
| Equal panes | Shared home screens and launchers | Tiles of equal weight; your own product is not bigger. Wii: 3 rows of 4, up to 48. At least one tile is live | `20/japanese-interfaces.md` |

## 3. Numbers

| Value | What it is for | Source | Sure |
|---|---|---|---|
| 15 to 25 px, 16 px minimum | Web body text | `10/matthew-butterick.md` | medium |
| 1.2 to 1.45; about 1.4 | Body line height (Butterick; Reichenstein for screens) | `10/matthew-butterick.md`, `10/oliver-reichenstein.md` | medium |
| 45 to 90 characters; 50 to 60 characters | Measure (Butterick's wide range; Spiekermann's narrow one) | `10/matthew-butterick.md`, `09/erik-spiekermann.md` | medium |
| 33em is about 66 characters | Measure in CSS (a character is about 0.5em) | `10/web-typography-practice.md` | medium |
| 0.05em to 0.12em | Tracking for all caps and small caps | `10/matthew-butterick.md` | medium |
| No more than about 1.5x body | Heading size, unless it is a display line | `10/matthew-butterick.md` | medium |
| Bold under 10 percent of a block | Emphasis budget | `10/matthew-butterick.md` | low |
| 20 pt (2015); 17 to 28 pt blend (2020) | Apple Text to Display switch | `10/variable-and-optical-type.md` | high |
| 17/11, 13/10, 16/12, 17/12, 29/23 pt | Apple default and minimum text: iOS, macOS, watchOS, visionOS, tvOS | `10/variable-and-optical-type.md` | high |
| 17 pt on 22 pt; tight and loose plus or minus 2 pt (1 pt on watch) | Apple body style and leading variants | `10/variable-and-optical-type.md` | high |
| Line height 1.5x, paragraph 2x, letters 0.12x, words 0.16x | WCAG 1.4.12 overrides that nothing may clip under | `10/variable-and-optical-type.md` | high |
| 200 percent | WCAG 1.4.4 text resize; `vw` type can fail it | `10/variable-and-optical-type.md` | high |
| About 10 px; 12 px | Below these, serifs and thin strokes turn to noise | `09/erik-spiekermann.md`, `10/oliver-reichenstein.md` | medium |
| 2 device px | Minimum bold stem at the smallest size | `09/matthew-carter.md` | medium |
| 97 percent | Width you can condense a variable font without readers noticing | `09/erik-spiekermann.md` | medium |
| 1 to 2 arcminutes; 143 ppi at 24 in, 286 ppi at 12 in | Eye's resolving limit | `10/matthew-butterick.md` | medium |
| Phone 30 cm, laptop 55 cm, desktop 70 cm or more | Viewing distances for sizing | `10/oliver-reichenstein.md` (the file's guide) | low |
| x-height = 0.75 cap height | Inter's text design | `10/variable-and-optical-type.md` | high |
| 64 styles: 687 KB variable against 7.2 MB static | Variable font weight budget | `09/erik-spiekermann.md` | medium |
| About 10 percent up (Apple); about 2 pt up (Shadeed) | Arabic beside Latin capitals | `10/non-latin-type.md`, `21/rtl-and-arabic-interfaces.md` | high, medium |
| Line height 1.5 to 2.0; headings 10 to 20 percent over body | Chinese text (clreq) | `10/non-latin-type.md` | high |
| Line gap 0.5 to 1 em; near 1 em past 35 characters | Japanese text (jlreq) | `10/non-latin-type.md` | high |
| 1/4 em (up to 1/2 em) | Gap between Han and Latin runs | `20/chinese-design-thought.md` | high |
| At least half the font size | Line gap where marks sit between lines | `10/non-latin-type.md` | high |
| One kashida per word at most | Arabic justification | `10/non-latin-type.md` | high |
| 115 percent | Latin scale inside Source Han | `10/non-latin-type.md` | medium |
| A few tenths more | Indic line height over Latin | `10/non-latin-type.md` | low |
| 22, 17, 15, 14, 12 pt | WeChat type sizes (follow the system font) | `20/chinese-design-thought.md` | high |
| 11,172 | Hangul syllable blocks a Korean font must cover | `20/korean-design.md` | high |
| About 4 chunks | Working memory; a line chart stores 12 values as one | `12/few-knaflic.md` | medium |
| 10 percent of men, 1 percent of women | Red-green colour blindness | `12/few-knaflic.md` | high |
| 2 | Maximum alert types on a real-time dashboard | `12/few-knaflic.md` | medium |
| 1/3; 75 percent black | Bullet graph bar thickness; second comparative mark | `12/few-knaflic.md` | high |
| 0, 25, 50, 75, 100 percent | The only pie slices people judge well | `12/few-knaflic.md` | medium |
| 80 px or more (40 px or less is bad); gridlines 8 px or more apart | Chart height for a 0 to 100 range | `12/munzner-nyt-graphics.md` (Heer and Bostock) | high |
| 0, 45, 90 degrees | Line angles in a diagram | `12/harry-beck.md` | medium |
| One glance of 1 to 2 s | Time to get the next action on a glance display | `18/lynch-wayfinding.md` (the file's check) | low |
| One new fact every 4 to 5 s | Walking-pace stimulus rhythm (riding is my inference) | `18/gehl-jacobs.md` | medium, low |
| 375 m = 5 min; 1.125 km = 15 min; 4.5 km/h | Walking map radii | `18/lynch-wayfinding.md` | medium |
| Letters up to 10 in; warnings 24 in minimum (30, 48, 72 in) | Road signs by speed | `18/lynch-wayfinding.md` | medium |
| About 100 yards | Countdown markers before an exit | `18/lynch-wayfinding.md` (GOV.UK) | high |
| Arm's length, 30 degrees, dim and bright | Legibility test conditions | `09/adrian-frutiger.md` | medium |
| Under 1 s with decoration removed | The key figure on a glance screen | `11/stefan-sagmeister.md` (the file's check) | low |
| 3 tone steps per surface group | Depth without borders | `20/tanizaki-shadows.md` (the file's rule) | low |
| About once a second at most | Loop or blink rate for non-urgent signals | `20/tanizaki-shadows.md` ("my number") | low |
| 3:1 | Main object against the background in dark mode | `18/louis-kahn.md` | medium |
| About 1 s from wake; tile assets under 200 KB | Home screen readiness | `20/japanese-interfaces.md` | low |
| 7 to 9 mm | Physical touch target size | `20/chinese-design-thought.md` | high |
| 2 to 5 tabs, best 4 or fewer | Tab bar | `20/chinese-design-thought.md` | high |
| 1.5 s; 3 to 5 s | Success toast (WeChat); toast lifetime (Toss) | `20/chinese-design-thought.md`, `20/korean-design.md` | high |
| 1 a day (3 if verified) | Broadcast cap | `20/chinese-design-thought.md` | high |
| 16 and 32 px; 5 contexts; 2 to 3 options | Mark tests; show only options you would ship | `11/chermayeff-geismar-haviv.md` | medium |
| 8 words | Bass's motion vocabulary for Psycho | `11/saul-bass.md` | medium |
| 182 characters | One USSD message | `21/african-design.md` | medium |
| About 90 percent | Opera Mini compression | `21/african-design.md` | medium |
| 15 or more factors | Lota test for one control | `21/india-design.md` | medium |
| 43, 70, 113, 183, 226 (ratio 1.618) | Modulor red series | `18/le-corbusier-modulor.md` | medium |
| About 12 unique spacing values or fewer | Drift threshold (Marseille used 15 measures) | `18/le-corbusier-modulor.md` | low |
| 22 years | Life of Crouwel's Stedelijk grid: a target for a good system | `09/wim-crouwel.md` | high |
| 90 percent or more | Share of existing components in a new screen | `20/yanagi-mingei.md` (the file's rule) | low |

## 4. Lenses

Add these to `skills/review/references/lenses.md` as sections 14 to 21. Use two or three in a review, as the canon says.

| Work | Lenses |
|---|---|
| Type choice, type scale, small or dense text | Type at the pixel |
| Any product in more than one language or script | Scripts and direction |
| Charts, dashboards, metric tiles, tables | Channel and context |
| Navigation, multi-step flows, maps, settings trees | Wayfinding |
| Dark mode, night mode, idle screens, a screen that feels harsh | Light and tone |
| Watch, handlebar, car, wall or kiosk displays | Glance |
| Logo, app icon, launch, onboarding, empty states | Mark and idea |
| Products for a wide public, weak phones or weak networks | Reach |

### 14. Type at the pixel (Carter, Frutiger, Spiekermann, Butterick, Reichenstein)
Read `09/matthew-carter.md`, `09/erik-spiekermann.md`, `10/matthew-butterick.md`.
- **Real pixels.** Was the type judged at 1x and at the device scale? Check: screenshots of every scale step at both densities.
- **Confusables.** Can I, l, 1 and 0, O be told apart? Check: the glyph proof line at the smallest size.
- **Size by distance.** Is the body size derived from a written viewing distance? Check: the distance is in the design note.
- **Optical size.** Do titles use the display design and labels the text design? Check: computed `font-optical-sizing` or the font file per role.
- **Stable state.** Does anything reflow on hover, select or a live number? Check: bounding boxes before and after; tabular figures on changing numbers.
- **Reversed.** Is dark mode tuned, not inverted? Check: the dark weight or tracking differs from light, and was seen on a real panel.

### 15. Scripts and direction (W3C alreq, clreq, jlreq, Apple, Khatt, Toss)
Read `10/non-latin-type.md`, `21/rtl-and-arabic-interfaces.md`.
- **Language.** Does each text run say its language? Check: `lang` on the root and on every foreign run.
- **Spacing.** Is letter-spacing 0 for Arabic, Indic and CJK? Check: computed letter-spacing per `:lang()`.
- **Height.** Do marks and matras clear the next line and the row? Check: the tallest real word in each locale fits its control.
- **Direction.** Is order mirrored and are objects kept? Check: an RTL screenshot. Back and progress flip; logos, ticks, clocks and media play do not.
- **Numbers.** One numeral family per screen, with digits in the right order. Check: a phone number, a price and a date read the same in both directions.
- **Native eye.** Check: a named native reader signed off each script.

### 16. Channel and context (Bertin, Munzner, Few, Knaflic, Rosling, Cairo)
Read `12/munzner-nyt-graphics.md`, `12/few-knaflic.md`.
- **Question.** What question does this view answer, and with which operation? Check: one line for each view.
- **Channel.** Is the main quantity on position along a shared scale? Check: no area, angle or colour carries the key comparison.
- **Context.** Does every number have a comparator? Check: no bare number on screen.
- **Colour.** Grey plus one alert hue? Check: in the grey shot only items that need action stand out; red and green are never alone.
- **Honest scale.** Do bars start at zero, and is any other range explained? Check: axis minimum per bar chart.
- **Words.** Does the title say the point, with labels on the data? Check: a stranger restates the point; no legend lookups.

### 17. Wayfinding (Lynch, Passini and Arthur, Worboys, Kinneir and Calvert, Beck)
Read `18/lynch-wayfinding.md`, `12/harry-beck.md`.
- **Legible first.** Can people find the main areas with the labels hidden? Check: label-off screenshot test.
- **Anchors.** Does each section have one landmark that never moves? Check: name it per section.
- **Four stages.** Orient, decide, monitor, arrive. Check: each flow has a screenshot of all four, with a clear "done".
- **Code.** One shape and colour per signal class. Check: orders, warnings and information each have one form.
- **Scale in time.** Check: routes and progress say time, not only distance or step count.

### 18. Light and tone (Kahn, Barragan, Ando, Tanizaki, Noguchi)
Read `18/louis-kahn.md`, `18/barragan-ando.md`, `20/tanizaki-shadows.md`.
- **One lit focus.** Is there one bright area and a quiet rest? Check: squint; exactly one area leads.
- **Tone steps.** Is depth made by tone, not boxes? Check: three tone steps or fewer per surface group; one border at most per group.
- **Night.** Check: no large `#fff` area in dark or night mode, and the main object holds 3:1 against its ground.
- **Gleam.** Check: one glowing or moving thing at most; no loop faster than once a second unless it is named as urgent.
- **Matte.** Check: no gloss, bevel or glass shine without a job.
- **Rest.** Check: an idle screen left for 30 s shows only what is needed and nothing moves without reason.

### 19. Glance (Worboys, Gehl, Few, Frutiger, Sagmeister)
Read `18/lynch-wayfinding.md`, `12/few-knaflic.md`, `09/adrian-frutiger.md`.
- **Conditions.** Is the constraint sheet written (distance, speed, light, vibration, gloves)? Check: it exists before the first mock.
- **One glance.** Does one short glance give the next action? Check: a person names it after a 1 to 2 s look.
- **Pace.** Check: the main fact changes no faster than every 4 to 5 s, except for danger.
- **Essentials.** Check: every word on screen is needed now; decoration removed, the key figure still reads in under 1 s.
- **Real test.** Check: a log from outdoors, at real speed, in sun and in the dark, at arm's length and at 30 degrees.

### 20. Mark and idea (Bass, Chermayeff Geismar Haviv, Glaser, Bierut, Wyman)
Read `11/chermayeff-geismar-haviv.md`, `11/saul-bass.md`, `11/milton-glaser.md`.
- **One idea.** What one image or sentence carries this? Check: it is written, and the main element shows it.
- **Silhouette.** Check: the mark reads at 16 and 32 px, in one colour, in both polarities.
- **In context.** Check: 5 real contexts, not a blank board.
- **Familiar plus one.** Check: the note names one familiar anchor and one fresh move.
- **Puzzle budget.** Check: any ambiguity decodes in three easy steps, and never on a safety or action control.
- **Honest.** Check: Glaser's "Road to Hell" questions pass; qualifiers are at body size.

### 21. Reach (Eames India Report, M-Pesa, text-free UI, Yanagi, Whyte)
Read `21/india-design.md`, `21/african-design.md`, `20/yanagi-mingei.md`.
- **First things.** Check: the three jobs without which the user fails are written, and each screen maps to one.
- **No reading.** Check: a tester finishes the main task with all text hidden.
- **Weak link.** Check: offline and slow 3G runs; the main task works or fails with a clear next step.
- **Short handles.** Check: the user never types more than a short handle or number.
- **Most repeated first.** Check: the top three flows by real use got the most design time.
- **Watched.** Check: the cycle started with recorded real sessions and a tally of stalls.

## 5. Tensions

New tensions, numbered after the canon's 15 in `skills/review/references/tensions.md`.

| # | One side | Other side | Default | Take the other side when |
|---|---|---|---|---|
| 16 | Invisible type, a crystal goblet (Warde, Spiekermann for text) | Type always speaks (Butterick; Lupton, unverified) | Invisible for long reading and for controls. One voice face in one place (title, number or brand) | A brand page or an editorial piece where voice is part of the job |
| 17 | Neutral grotesque, Helvetica-like (canon: Vignelli, Müller-Brockmann) | Open humanist forms at small sizes (Carter, Spiekermann, Frutiger) | A face with open apertures and distinct glyphs for UI text. Neutral grotesques only at display sizes | The face passes the glyph proof and the degrade test at the smallest size |
| 18 | Modular scale and baseline grid (Brown, Rutter, canon) | The eye decides; a baseline grid is fragile on the web (Butterick, Santa Maria) | A scale with a stated ratio, then adjust by eye. Vertical rhythm from a spacing unit, not a strict baseline lock | Print-like long reading, where the baseline can hold |
| 19 | One fixed size, chosen by the designer (iA Writer) | The reader controls size (Apple Dynamic Type, WCAG) | A strong default size, and the layout survives 200 percent text | Never block scaling. A glance display may fix sizes if the fixed size passes the distance test |
| 20 | System font as the material (Yanagi, Apple, speed) | A chosen face (Butterick, Santa Maria; slop Y1) | App UI: system font with a designed scale is fine, with a written reason. Brand and landing pages: a chosen face | The product must feel native on one platform: then the system font always |
| 21 | Cut hard (Neurath, Few, Beck) | Keep density and context (Wurman, Lupi) | Cut for monitor and glance screens. Keep context on explain and reflect screens, with structure from alignment | Context is the point (a story, a personal record, an expert analysis) |
| 22 | Topology, a clean diagram (Beck) | True geography and scale (Wurman, Rosling) | Topology for routes and flows. True scale when distance or size is the question | The user must judge distance or proportion |
| 23 | Animation teaches (Rosling, Bostock) | Motion distracts; flicker only for the urgent (Few) | Static by default. Animate only when time is the story, with play, pause, scrub and a readable end frame | Never on a monitor or glance screen, except one named urgent alert |
| 24 | A small puzzle engages (Glaser, Fukuda) | The plainest form (CGH, Beck, Krug) | Plain everywhere people act. A puzzle only in brand, launch or onboarding moments | The moment is slow and safe, and 5 people decode it in 5 s |
| 25 | One fixed mark (CGH, Bass) | A generated identity from a rule (Sagmeister, Bierut's H) | One fixed silhouette | The identity must live in many changing contexts and the rule is simple to state |
| 26 | Soft, low contrast, no pure black on white (Tanizaki, Nendo, Reichenstein) | Contrast rules (WCAG, canon) | Soft surfaces, off-white or dark grey fields, and text that still passes AA | Never below AA for text. Softness goes into surfaces and light, not into text |
| 27 | Remove all friction (canon, Gehl, Whyte) | Deliberate friction gives meaning (Ando, Zumthor's narrow door) | One tap for routine actions | A grave or irreversible action: use a hold or a swipe, not a tap |
| 28 | Quiet idle (Tanizaki, Zhang) | An idle screen alive with content (Wii channels) | One live item, no repeated motion more than once every few seconds, silent at night | A shared home screen where the live content is the reason to look |
| 29 | One global system (Apple and W3C RTL, Mies, IKEA) | Form from the place (Bo Bardi, Magalhaes, Mafundikwa, Jacobs) | One system with locale rules (scripts, numerals, mirroring), tested by native users | A product for one region: take colour, symbols and tone from that place |
| 30 | Extreme weights and 3x size jumps (Anthropic's 2025 frontend prompt) | Avoid thin weights; small steps (Apple, Butterick) | Weights 400 to 700 and steps of at most about 1.5x in a calm product | An expressive landing page the user asked for |
| 31 | Story screen (Knaflic, Rosling) | Monitor screen (Few) | Separate screens: the dashboard has no story panel; the story has few filters | A report read once, where the reader needs the conclusion more than the controls |

## 6. Gaps

- **Glance and round displays.** No library file gives a visual-angle table (minimum x-height in arcminutes at a distance), and none covers in-vehicle standards such as ISO 15008 or NHTSA glance limits. The 1 to 2 s glance and the 4 to 5 s pace are borrowed from road signs and walking. No source covers layout on a circular screen. This is the largest gap for a round handlebar display. (Update: field 26 covers much of it. See `26-spatial-auto/automotive-hmi.md` and `26-spatial-auto/round-and-small-displays.md` for NHTSA glance limits and sizes by visual angle, and section 7 of `synthesis/d3-interaction.md`.)
- **Dark mode type tuning.** Only sign practice (Frutiger, Spiekermann) and one Retina note. No measured values for weight or tracking change on OLED.
- **Indic type in UI.** The Devanagari and Tamil line-height figure is a guess. Indian number grouping (lakh, crore) and Indic input are not covered.
- **Colour construction.** These fields give colour as code and light as material, but no palette method (OKLCH, contrast-safe ramps). The dataviz skill and 25-web-craft may cover it. Check before adding.
- **Thin files:** `09/ellen-lupton.md` and `09/ruder-gerstner.md` (no book text); `11/japanese-graphic-masters.md`; `12/jacques-bertin.md` (no Sémiologie text); `12/harry-beck.md` (no words by Beck); `18/william-whyte.md` (seating numbers unverified); `18/gehl-jacobs.md` (no book text); `18/zumthor-pallasmaa.md` (Pallasmaa only from blurbs); `20/isamu-noguchi.md`; Takram, Sori Yanagi, Kakao and Naver; the African product side; `21/dutch-design.md`.
- **Unread key books:** Lynch's The Image of the City, Passini and Arthur's Wayfinding, Few's Information Dashboard Design, Knaflic, Munzner chapter 6, Bertin, Lissitzky's "Topography of Typography", Medhi and Toyama on text-free UI.
- **Evidence for beauty as function.** Sagmeister claims it, and no study in the library tests it.
- **Modern icon systems.** Aicher is in the canon, and Isotype and Wyman are here. Nobody covers a current icon grid, stroke rules and optical balance for UI icon sets.
- **Maps.** Beck, Wyman and Legible London give the principles, but there is nothing on digital map styling (label density, zoom levels, turn-by-turn glyphs).
- **Sound and haptics** appear in P14, but their numbers belong to 22-sound-haptics-voice. Join the two in the next synthesis.
