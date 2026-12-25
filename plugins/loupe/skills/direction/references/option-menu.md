# Option menu

The choice rows for a design direction, and a starting catalogue of patterns. Use the codes as written, so boards, the prototype and the pick sheet match. Add options from your research. Drop options that do not fit the subject, and say why.

## Contents

1. Choice rows
2. Directions (colour and mood)
3. Type and icons
4. Buttons: shape, finish, hover
5. Press and feedback
6. Small parts
7. Navigation
8. Texture
9. Motion, craft, behaviour, signature moments

## 1. Choice rows

| # | Row | Codes | How many to pick |
|---|---|---|---|
| 1 | Direction (colour and mood) | A, B, C, or a mix | one |
| 2 | Type; mono for codes | T1–T3; M1–M2 | one each |
| 3 | Icons | I1–I2 | one |
| 4 | Button shape | S1–S3 | one |
| 5 | Button finish | F1–F2 | one |
| 6 | Hover | H1–H6 | none to two |
| 7 | Press and feedback | P1–P8 | any |
| 8 | Small parts | K1–K7 | any |
| 9 | Signature moments | numbered | any, usually one or two |
| 10 | Page transitions and micro-interactions | by name | any |
| 11 | Navigation | N1–N3 (phone), D1–D2 (desktop) | one each |
| 12 | Texture | X0–X2, X3–X4 | one, plus job stripes |
| 13 | Craft rules | R, from loupe:principles craft | any (usually all) |
| 14 | Behaviour | B, from loupe:principles ux-laws | any |
| 15 | Start page statement | written options | one |

## 2. Directions (colour and mood)

Build 2–3 directions that feel clearly different, each with the same content on its board.

- **Direction A is the calm default** from loupe:principles ("The default look: calm and functional"), made for this subject: its own neutrals, its one accent, its type. B and C differ in voice (for example warmer, bolder or more editorial), not only in hue. If the user already said they want the calm look, A is the base and B and C are variations of it. The user still picks.

- **A full set per direction:** base (page), surface, ink (text), action colour, one accent with one job, and the job colours (success, warning, danger, info, plus any product-specific job).
- **Sample, then fix.** Sample hex values from the references, then adjust for contrast: action colour with white text at 4.5:1 or more; body text at 4.5:1 or more on base and surface.
- **One accent, one job.** The accent appears for one thing only (the live state, the main action, the chosen item).
- **Hue distance.** If two job colours sit less than about 50° apart in hue, give one of them a second cue: a tag, a shape or a pattern.
- **Say the feel and the risk:** for example "editorial, black and white; hard on older eyes without large text".
- Leave out cream or oat bases and a terracotta accent unless the brief truly calls for warmth and earns it with its own photos and type.

## 3. Type and icons

**Type (T1–T3).** Offer three: for example one family with a width axis (condensed headlines and calm body from one family), a warm, round family, and a very legible neutral pair. For app UI, one of the three may be the platform font (system-ui) with a designed scale, because that is what native apps use. For each: licence, scripts covered, files to load, good for, costs. Show every script the product ships, with its own strings. Drop Inter.

- Three or four sizes per page. A headline a bit smaller than first instinct. Tight tracking on big headlines only.
- **Mono (M1–M2)** only for codes, tokens, times and numbers that must align.
- Self-host fonts (for example from Fontsource), so pages do not depend on a font CDN.

**Icons (I1–I2).** Offer two sets that are not the AI default. Leave out Lucide and the sets that look like it (Heroicons, Tabler) unless the user asks. Either way: 24 px icons in 44–48 px targets, one weight, filled only for the chosen state, a word beside each icon except the universal ones, and icons in the text colour.

## 4. Buttons: shape, finish, hover

Every shape uses the button padding rule from loupe:principles. The hit area never moves on hover. Hover styles are for a mouse only.

| Code | Option | Good for |
|---|---|---|
| S1 | Pill, with the pill fix | Friendly, confident directions |
| S2 | Rounded, about 12 px | Soft, calm directions |
| S3 | Sharp, about 6 px | Editorial, strict directions |
| F1 | Flat: one colour, no shadow | The quietest; strict directions |
| F2 | Lit from above: a soft gradient, a 1 px light line on top, a darker line at the bottom, a tight contact shadow; pressed, the gradient flips and the button sinks 1 px; no coloured glow | Tactile directions; pairs with a tactile press |
| H1 | Plain: the fill darkens | Anywhere; the safest, but the most common |
| H2 | Arrow shift: the arrow leaves on the right and comes back on the left; the quiet version is a 3 px slide | Links to another page only |
| H3 | Rollover: the label rolls up to a fresh copy; 0.75 s on `cubic-bezier(0.19, 1, 0.22, 1)`, which reads as about 0.2 s | Any button |
| H4 | Arrow reveal: the pill gives up room on one side and a round arrow grows into it, so the outer width never changes; 0.5 s on `cubic-bezier(0.165, 0.84, 0.44, 1)`, the arrow slides in 0.1 s later | The one main action on a page |
| H5 | Dock: a separate arrow ball waits after the pill; the pill grows under it, the ball settles in a little smaller and the arrow swaps for a fresh one; no overshoot | Start pages, sign-in |
| H6 | Viewfinder: four corners just inside the edge open outward while a darker fill wipes in from the left; 0.5 s and 0.6 s on `cubic-bezier(0.2, 0.7, 0.1, 1)` | Scan, QR and code screens only |

## 5. Press and feedback

| Code | Option | Use on |
|---|---|---|
| P1 | Press feel: shrink to 97%, or a tactile edge that pushes in 2 px | Shrink on every button; tactile on big touch buttons |
| P2 | Spinner, then a check: the button is its own progress | Send, Save, Share |
| P3 | Hold to confirm: a copy of the label in the confirm colour is uncovered at an even pace over 0.9–2 s; letting go rolls it back in about 180 ms; Undo for 5 s; Enter confirms at once | Actions that are hard to undo |
| P4 | Slide to confirm: harder to trigger by accident, slower | Instead of P3, for the riskiest action |
| P5 | Says why it is grey: "Add 2 more items first" | Every disabled button |
| P6 | "Copied" for about a second | Codes, IDs, links |
| P7 | Shake on error, plus words (words only with reduced motion) | Wrong codes, failed sign-in |
| P8 | Grows into the next screen (View Transitions) | Rows and tiles that open details |

## 6. Small parts

| Code | Option | Use on |
|---|---|---|
| K1 | Keyboard keys: one `<kbd>`, sized in em with a 1 px minimum, colours from one variable | Shortcut hints |
| K2 | Separators with no divider elements: `column-rule` on a flex or grid row; no line left hanging when it wraps | Header links, meta rows |
| K3 | Segmented answer with equal targets; stacks when a language makes labels too wide | Yes / No / Not sure |
| K4 | Switch: a 52 × 32 track; off is an outline with a small knob, on is filled with a bigger knob and a tick; a press swells the knob | Settings |
| K5 | One add button that grows into its menu from where it was tapped | Screens with several "add" actions |
| K6 | Folder tabs: the chosen tab joins its panel with corners that curve outward | Tabbed panels |
| K7 | Sliding highlight: the highlight slides to the new choice | Segmented controls, tab bars, step lines |

## 7. Navigation

**Phone.**

| Code | Option | Good for | Costs |
|---|---|---|---|
| N1 | Home is the menu: today's main thing first, then plain rows to every feature; the main action at the thumb | Fewest parts; nothing to learn | Deeper pages need a clear Back |
| N2 | Floating tab bar: 4 places and the main action in the middle | Everything one tap away; familiar | One more part to build and test |
| N3 | The input bar is the navigation (chat-first or voice-first products) | The most direct for those products | Opening pages by command is new logic |

Extras: the tab bar shrinks while scrolling; the big title shrinks into the top bar; the tapped row grows into its page; one add button opens a small menu.

**Desktop.** D1: one header row (logo, links, then tools and the account); all the width goes to the content. D2: a left sidebar; room for many links; costs width on tablets.

Leave out: swipe between tabs and swipe back from anywhere (they fight the browser), side drawers that hide things, long-press shortcuts nobody finds.

## 8. Texture

| Code | Option | Where |
|---|---|---|
| X0 | None | Anywhere |
| X1 | A grid snapped to the layout, faded at the edges | Start or landing page only |
| X2 | Dots with a hole round the headline | Start or landing page only |
| X3 | Stripes mean "not available" | Sold out, booked, disabled slots |
| X4 | Red stripes fade in towards the one risky button | Delete, stop sharing |

Pick one texture (X0–X2). X3 and X4 are jobs, not decoration, so they go with any texture.

## 9. Motion, craft, behaviour, signature moments

- **Motion:** offer page transitions and micro-interactions by name from loupe:principles `references/motion.md`. State the timing rules once, as a set the user ticks.
- **Craft (R):** list the craft rules from loupe:principles `references/craft.md` that apply. Usually all of them.
- **Behaviour (B):** list the honest patterns from loupe:principles `references/ux-laws.md` that fit the product.
- **Signature moments:** offer 4–10 numbered ideas built on features the product already has, placed on the peak and the end of the main journey (`references/motion.md`, Signature moments).

## Sources

Kopp's hover reel and the sites it names (Pools, Virugroup, Delta Cafés, details.so Vault), whose CSS gave the timings above. Ariakit (pill fix, keyboard keys, separators, folder tabs, patterns). Arshan Adili (feedback patterns, navigation do-nots). dqnamo's kitchen (hold to confirm). Ania Kubow (switch, lit finish). Shiv and Arshan Adili (sliding highlight).
