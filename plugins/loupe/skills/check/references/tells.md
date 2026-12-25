# AI tells and their fixes

The full list. It holds AI tells and the craft faults that the design canon names (loupe:review and the canon files in the library). `scripts/scan.mjs` checks the rows marked **scan** in the source code. `scripts/pages.mjs` checks the rows marked **page** in a real browser. Rows marked **look** need your eyes on a screenshot.

One tell alone is often fine. Several together make a page read as AI-made. A tell is also fine when the brief asks for it on purpose: put `loupe-allow <ID> <reason>` in a comment on the same line or the line above, and the scanner skips it there.

## Contents

- Copy (C)
- Type (Y)
- Colour and surface (K)
- Layout (L)
- Icons and decoration (I)
- Motion (M)
- Controls and states (S)
- Accessibility (A)
- Honest behaviour (E)
- Data (D)
- Sources

## Copy

| ID | Tell | Do instead | Check |
|---|---|---|---|
| C1 | Em dashes in sentences; a spaced en dash as punctuation | A full stop, a colon, a comma or brackets | scan |
| C2 | Middle dots between items ("Design · Build · Ship") | Commas, or separate lines | scan |
| C3 | Buzzwords: seamless, powerful, effortless, supercharge, unlock, elevate, revolutionise, cutting-edge, next-level, game-changer, leverage, robust, delve, empower, streamline, magic | Plain words that say what the thing does | scan |
| C4 | Stacks of two-word sentences ("Fast. Simple. Secure.") | One plain sentence. One short tagline on its own is fine | scan |
| C5 | Made-up numbers ("10x faster", "Trusted by 10,000+ teams", "99.9%") | Real numbers with a source. Label demo numbers as demo | scan |
| C6 | Emojis in headings, buttons or as icons | Words, or an icon from the chosen set | scan |
| C7 | An arrow on every button and link ("Get started →") | An arrow only on a link that goes to another page | scan |
| C8 | Fake urgency: streaks to lose, countdowns, "only 2 left", "don't miss out" | Honest prompts (design-principles, Behaviour) | scan |
| C9 | Captions, labels and footnotes that do not help | Delete them | look |
| C10 | Vague buttons and errors ("Submit", "Something went wrong") | Say what happens or what to fix: "Save changes", "Type a 10-digit number" | look |
| C11 | Progress text with no noun: "Thinking...", "Processing...", "Generating...", "Working...", "Analysing..." | Say what is happening, a noun and a verb: "Summarising 3 pages" | scan |
| C12 | A bare confidence number: "92% match", "87% sure" | Show confidence only where it changes the next step, as options or a plain flag, not a bare number | scan |
| C13 | Gushing or human-pretending assistant copy: "As an AI", "I'd love to", "I'm so happy to" (in UI text, not in a model prompt) | Plain, direct words | scan |
| C14 | A generic prompt placeholder: "Ask anything", "Type a message", "How can I help?" | Say what it can do, and show two example inputs near the box | scan |

## Type

| ID | Tell | Do instead | Check |
|---|---|---|---|
| Y1 | Inter, or the system default, for everything (Inter is a fix; only the system default is a check) | A typeface chosen for this brief. For app UI, the platform font is fine when the type system (scale, weights, tracking by size) is designed; brand and marketing pages get a chosen face | scan |
| Y2 | One italic or coloured word in the headline; Instrument Serif, alone or with Space Grotesk | One style per headline | scan |
| Y3 | Eyebrows: a tiny, all-caps, tracked-out label above the heading | The heading says it | scan |
| Y4 | Too many font sizes; a giant headline | Three or four sizes on a page; a headline a bit smaller than first instinct | scan |
| Y5 | Gradient text | Solid ink | scan |
| Y6 | Skipped heading levels; more than one h1 | h1, then h2, then h3 | page |
| Y7 | Monospace for small labels and meta text | Mono only for codes, times and numbers that must align | look |
| Y8 | Lines of body text longer than about 75 characters | 45–75 characters | page |
| Y9 | More than two type families (a mono family for code does not count) | One family; two at most, each with a role | scan |
| Y10 | Justified text | Flush left, ragged right. Justify only with `hyphens: auto` and a wide column | scan |
| Y11 | Line height in px | A unitless line height: 1.4–1.6 for body text, 1.1–1.25 for big headings | scan |
| Y12 | Tiny or thin text: text under 12 px, or a weight under 400 below 16 px | 12 px or more; regular weight or heavier for small text | page |
| Y13 | Text sized in `vw` alone (`font-size: 5vw`). It ignores the user's zoom and font size | `clamp(<rem>, <vw> + <rem>, <rem>)`, so the text keeps a rem part | scan |
| Y14 | A font weight that changes on hover, focus or select | The bold text is wider, so the layout shifts. Reserve the width, or change the colour instead | scan |

## Colour and surface

| ID | Tell | Do instead | Check |
|---|---|---|---|
| K1 | Cream, beige or oat page backgrounds (near `#F4F1EA`), often with a terracotta accent (near `#D97757`) | White or a cool neutral, unless the brief asks for warmth and earns it with its own photos and type | scan |
| K2 | Purple-to-blue or violet-to-pink gradients | Flat colour | scan |
| K3 | Blurred glow blobs behind the hero; dithering; iridescent, aurora or grain backgrounds | Nothing, or a texture with a job | scan |
| K4 | Glass cards and frosted menus (backdrop blur) | Solid surfaces. A bar that floats over scrolling content (a toolbar, a tab bar) may use a translucent material: give it a solid fallback in `@media (prefers-reduced-transparency: reduce)`, check text contrast over the busiest content, and mark the line `loupe-allow K4` | scan |
| K5 | Everything in a card; cards inside cards | Lines and space. A surface only for things that belong together | page |
| K6 | The same soft grey shadow under every card | No shadow, or one shadow with a job (it lifts what floats) | scan |
| K7 | Coloured left borders as accents | A tag, a heading or a tinted box | scan |
| K8 | Grey text on colour; contrast under 4.5:1 (3:1 for large text) | Contrast of at least 4.5:1 | page |
| K9 | Low-contrast dark mode | The same contrast rules in dark mode | page |
| K10 | Raw colour values in components (only when the project has a tokens file) | Colours from the tokens file only | scan |
| K11 | Colour used as decoration: more than one accent hue on a page | A neutral page and one accent with one job, plus the status colours | page |
| K12 | Hierarchy that needs colour to read | Size, weight and space carry the order; colour adds meaning | look (grey shot) |

## Layout

| ID | Tell | Do instead | Check |
|---|---|---|---|
| L1 | Three (or four) icon cards in a row: the feature grid | Rows, or a layout made for this content | page |
| L2 | An icon in a rounded tile above each heading | No tiles. An icon beside a word, where it helps | page |
| L3 | Numbered sections ("01", "02", "03") when the content is not a sequence | Real headings | scan |
| L4 | A pill above the headline ("New", "v2.4", "Now in beta") | Nothing | page |
| L5 | A hero with a big number, a small label and a gradient accent, whatever the subject | Open with the most typical thing in this subject's world | look |
| L6 | One radius on everything, whatever the nesting | Nested corners (design-principles, craft) | look |
| L7 | Content wider than the screen; words broken across lines | Fit every width; wrap only between words | page |
| L8 | More than two primary buttons in one view | One prominent action; the rest quieter | page |
| L9 | Spacing off the scale (13 px, 22 px) | Steps from the spacing scale: 4, 8, 12, 16, 24, 32, 48, 64 | scan |
| L10 | The main action does not stand out in a blurred view (the squint test) | Give the main action the most contrast and space on the screen | look (blur shot) |

## Icons and decoration

| ID | Tell | Do instead | Check |
|---|---|---|---|
| I1 | Sparkle or magic-wand icons for AI | A plain label ("AI draft") and one clear marker | scan |
| I2 | Lucide icons everywhere (the set AI tools pick first); Heroicons and Tabler look the same | A set chosen for the brief (for example Phosphor or Material Symbols) or your own | scan |
| I3 | Pulsing "live" dots; more than one thing that pulses | One pulse in the whole product, for the one live thing | scan |
| I4 | A light or line that follows the cursor | Nothing | scan |
| I5 | Decoration with no job: blobs, floating shapes, 3D, confetti | Cut it. Spend boldness in one place | look |

## Motion

| ID | Tell | Do instead | Check |
|---|---|---|---|
| M1 | Sections that fade in on scroll | Content is there when the page opens. Motion answers an action | scan |
| M2 | `transition: all` | Name the properties | scan |
| M3 | Animating layout: top, left, width, height, margin | transform and opacity | scan |
| M4 | Hover effects on touch screens | Hover rules inside `@media (hover: hover) and (pointer: fine)` | scan |
| M5 | Things move, and there is no reduced-motion rule | `@media (prefers-reduced-motion: reduce)`: state changes at once | scan |
| M6 | UI transitions longer than 300 ms | Press 120 ms, menu 150 ms, state change 200 ms, page up to 300 ms | scan |
| M7 | Buttons with no press state | A press: scale to 0.97, or a tactile edge | scan |
| M8 | Entrances from nothing (scale 0, a long slide) and bouncy overshoot | Start from 0.97 and transparent; ease-out; no bounce | look |
| M9 | Icons that swap hard | A crossfade with a short blur | look |

## Controls and states

| ID | Tell | Do instead | Check |
|---|---|---|---|
| S1 | A disabled button that does not say why | Say what is missing: "Add 2 more items first" | look |
| S2 | A spinner where the layout is known | A skeleton, or the real steps | look |
| S3 | Gaps in a list that do not click; hover that blinks off between rows | Each row's hit area covers the gap | look |
| S4 | Tap targets under 44 × 44 px (48 on touch-first screens) | Bigger targets | page |
| S5 | A placeholder as the only label | A label above the field | page |
| S6 | `outline: none` with no other focus style | A visible `:focus-visible` style | scan |
| S7 | A border round every input or code box | Contrast between the tile and the page | look |
| S8 | Empty screens that say nothing | Say what will appear here and what to do | look |
| S9 | Layout that jumps while content loads | Reserve the space | look |
| S10 | Links in running text that look like body text (same colour, no underline) | An underline, or a clear colour change plus weight | page |
| S11 | Field text under 16 px (`input`, `select`, `textarea`) | 16 px or more. Below that, iOS Safari zooms the page when the field gets focus | scan |

## Accessibility

| ID | Tell | Do instead | Check |
|---|---|---|---|
| A1 | An image with no `alt` attribute | Add `alt` text that says what the image shows. Use `alt=""` for a decorative image | both |
| A2 | An `<html>` tag with no `lang` attribute | Set `lang`, for example `<html lang="en">` | both |
| A3 | A viewport tag that blocks zoom (`user-scalable=no`, or `maximum-scale` under 2) | Remove both. Let people zoom | scan |
| A4 | A positive `tabindex` (1 or higher) | Use `tabindex="0"` or `-1`. Fix the order in the markup | scan |
| A5 | Vague link text: "click here", "here", "read more", "learn more", "more", "link", "this", "details" | Say where the link goes: "Read the pricing guide" | both |
| A6 | A button or link with no accessible name (an icon with no text, label or title) | Add visible text, `aria-label`, or an image alt or SVG title | page |
| A7 | A click handler on a `div` or `span` with no `role` | Use a `button` or a link | scan |
| A8 | An email, phone, password, name or address field with no `autocomplete` attribute | Add the matching `autocomplete` value, for example `autocomplete="email"` | scan |
| A9 | Blocked paste (an `onpaste` handler that calls `preventDefault`), or a password field with `autocomplete="off"` | Let people paste, and let password managers fill (WCAG 3.3.8) | scan |
| A10 | `aria-hidden="true"` on a focusable element: a button, a link with `href`, a field, or anything with `tabindex` 0 or more | A hidden element must not take focus. Remove it from the tab order, or do not hide it | scan |
| A11 | Text that clips when the text spacing grows (line height 1.5, letter spacing 0.12 em, word spacing 0.16 em; WCAG 1.4.12) | No fixed heights on boxes that hold text. Let the box grow | page |

## Honest behaviour

| ID | Tell | Do instead | Check |
|---|---|---|---|
| E1 | A consent box that is ticked at the start (newsletter, marketing, partner offers) | Consent boxes start unticked | scan |
| E2 | Confirmshaming: the "no" button shames the user ("No thanks, I don't want to save money") | Use neutral words for "no": "No thanks", "Not now" | scan |
| E3 | A video or audio tag that plays sound by itself (`autoplay` with no `muted`) | No autoplay with sound. Give a play control | scan |
| E4 | A permission asked on load: notifications, location, camera, microphone or speech | Ask after the action that needs it | scan |

## Data

| ID | Tell | Do instead | Check |
|---|---|---|---|
| D1 | A pie, doughnut, gauge or 3D chart | Compare values by position on a shared baseline: bars or dots. A pie or gauge hides the differences (Few, Tufte) | scan |

## Sources

Charles Liu (20 slop indicators; animation and type rules), Kopp (unslop steps), Michael Quoc Ly ("20 reasons why your app looks vibecoded"), the Impeccable detector's examples, Ariakit's CSS series, Emil Kowalski (`emil-design-eng` skill, MIT), David Feldman (forms and states), and Anthropic's `frontend-design` skill (its list of defaults that read as generated). The rules C11 to C14, E1 to E4, Y13, Y14, S11, A9 to A11 and D1 come from the design library: GOV.UK, WCAG 2.2, Few and Tufte, Mathur and others on dark patterns, and the human-AI interaction guidelines.
