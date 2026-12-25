# Craft rules

Exact rules that make any look hold up when people click around off-script. Each rule says where it applies.

## Contents

1. Buttons
2. Corners and spacing
3. Type
4. Lists and rows
5. Tabs, menus and dropdowns
6. Forms
7. States
8. Stable screens
9. Icons
10. Colour
11. Texture and decoration
12. Small parts
13. Targets, page and charts
14. Stack notes

## 1. Buttons

**Padding (Ariakit).** The side padding gets the spare room above the capitals, so the space round the label is the same on all four sides. It is in em, so it grows with large text.

```css
.button {
  --py: 0.5em;
  --px: calc(var(--py) + (1lh - 1cap) / 2);
  display: inline-flex;
  align-items: center;
  gap: var(--px);
  padding: var(--py) var(--px);
}
/* An icon at the start pulls into the padding: same space above, below and beside it. */
.button > svg:first-child { margin-inline-start: calc(var(--py) - var(--px)); }
.button > svg:last-child { margin-inline-end: calc(var(--py) - var(--px)); }
```

**Pill buttons (Ariakit's pill fix).** In a plain pill the icon sits off-centre in the round end, and the curve eats the corners, so the text looks too close to the edge. Fix both:

- Pull the icon in until it is centred in the round end.
- Give the text end back the strip the curve cuts off: `r × (1 − π/4)`, with the real radius (`0.5em + 0.5lh` for the padding above), not `999px`.
- Let each part name its own edge room, and hand it to the first and last child with two rules. Then it works with the icon at either end, or with no icon.

**Variants.** Each shape comes in primary, secondary and ghost. The hit area never moves on hover. One primary button per screen.

**Press.** Scale to 0.97 in 120 ms, or a tactile edge that pushes in 2 px for big touch buttons.

## 2. Corners and spacing

**Nested corners (Ariakit).** An inner corner is the outer radius minus the padding (and minus the border), never less than half the outer radius. Once the padding is twice the outer radius, the inner element goes back to its own radius.

```css
--r-inner: max(calc(var(--r-outer) - var(--pad) - var(--border)), calc(var(--r-outer) / 2));
```

**Spacing** on a 4/8 scale: 4, 8, 12, 16, 24, 32, 48, 64. Use the same gaps between a title, its text and its buttons on every screen.

**Surfaces** only where things belong together. Everywhere else, use lines and space.

## 3. Type

- Three or four sizes on a page. A headline a bit smaller than first instinct.
- Tight tracking on big headlines only. Body text keeps the default.
- Headline sizes with `clamp()`, so they scale between phone and desktop.
- Body lines of 45–75 characters. Body text 16 px or more, with a line height of 1.3 to 1.45.
- In dark mode, step the weight down or add a little tracking. With a variable font, use the display design above about 28 px and the text design for labels.
- One or two typefaces. If two, make them clearly different. Mono only for codes, times and numbers that must align.
- `font-variant-numeric: tabular-nums` for numbers that change or sit in columns.
- Labels and buttons trimmed to the capitals with `text-box-trim` where supported, so they centre visually.
- Acronyms in small caps (`font-variant-caps: all-small-caps`) in running text, for Latin scripts.
- Curly quotes and apostrophes. Underlines about 0.2 em below the text (`text-underline-offset`).
- Long file names cut in the middle, so the extension still shows.
- Card titles cut at two lines (`line-clamp: 2`).
- Hyphens only in narrow columns, and only for languages that hyphenate well.
- Scripts other than Latin often need about 1.1–1.2 times the Latin size to read the same. Check each script you ship. Many scripts have no capitals and no true italic: do not build a design on all-caps labels or italic accents if those scripts must work.

## 4. Lists and rows

**Gaps belong to the list (Ariakit).** Each row's hit area also covers the gap above it. Then hover never blinks off between rows, and a click in a gap opens the row below.

```css
.list > li + li > a { position: relative; }
.list > li + li > a::before {
  content: "";
  position: absolute;
  inset-inline: 0;
  bottom: 100%;
  height: var(--gap);
}
```

**Stage the focus.** During a step-by-step task, the current row is lit and the rest dim.

**Order changes glide.** When rows re-order, they move to their new place, so people can follow each one.

## 5. Tabs, menus and dropdowns

**Tabs that do not jump.** When the chosen tab turns bold, a hidden bold copy of the label reserves the width.

```css
.tab::after {
  content: attr(data-label);
  font-weight: 700;
  visibility: hidden;
  height: 0;
  overflow: hidden;
  display: block;
}
```

**Folder tabs (Ariakit).** The chosen tab joins its panel with corners that curve outward: one radial gradient per corner, a 1 px ring for the border, each colour stop softened by a fifth of a pixel. When the first tab is chosen, `:has()` squares off the panel's corner.

**Hover menus (Ariakit).** If a menu opens on hover, use no close delay and no "safe triangle". Track the pointer's last points and check every 50 ms whether it is heading for the menu. A menu that opens on a tap needs none of this.

**Dropdowns that you draw yourself.** They look clickable (a clear caret, a hover state, at least 44 px tall). They open upward near the bottom edge, so no item is cut off. Arrow keys, Enter and Esc work. Add a search box once the list passes about 10 items. They open in about 150 ms. A native `<select>` already does most of this, so prefer it when it fits.

## 6. Forms

- The label sits above the field. A placeholder is a hint, never the label.
- Reward early, punish late: show progress at once, but show an error only when the person moves on.
- Errors say the fix: "Type a 10-digit phone number", not "Invalid input".
- Group numbers as people type them (card numbers, phone numbers, codes).
- Use the right `autocomplete`, `inputmode` and `type`. One-time codes use `autocomplete="one-time-code"`, accept paste, and submit on the last digit.
- Code boxes need no borders when the tile contrasts with the page. Give each state a look: empty, typing, wrong, done.
- Save drafts as people type (debounced). Never lose input on an error.
- Forgive the format: accept spaces, dashes, brackets and either case, and clean the value yourself.
- On a submit with errors, show a summary at the top that links to each field, and keep every answer (GOV.UK).
- A long or rare form asks one question per page, then shows a "check your answers" page before the final submit (GOV.UK).
- Never block paste, and never turn off `autocomplete` on a password field (WCAG 3.3.8).
- Library: `06-public-service/govuk-design-principles.md`, `13-ia-content/ux-writing.md`.

## 7. States

- Every control: default, hover (mouse only), press, focus-visible, disabled, loading, error.
- A disabled button says why: "Add 2 more items first".
- A chosen item has a tick and a border, not colour alone.
- An empty screen says what will appear here and what to do to get it.
- A risky action sits apart from Save and Continue, and asks before it acts. Offer Undo where you can, instead of asking.
- A loading state that takes over 400 ms shows a skeleton of the real layout, or the real steps the system is doing. Do not fake steps.
- After a copy action, the button says "Copied" for about a second.

## 8. Stable screens

- Reserve space for what loads (images with width and height, skeletons with the real size), so nothing jumps.
- Back returns to the same scroll position.
- The main button stays in the same place on every screen, so the thumb learns it.
- The next row peeks above the bottom of the screen, so a page never looks finished when there is more.

## 9. Icons

- One set and one weight everywhere. Choose a set for the brief, not the default one.
- 24 px icons in targets of 44–48 px.
- The filled version only for the chosen state.
- A word beside every icon, except the few everyone knows (close, search, menu, play).
- Icons take the text colour. No icon tiles above headings.

## 10. Colour

- 4–6 named colours, each with one job: action, success, warning, danger, info, and any product-specific job (live, AI draft). Each job colour stays distinct from the others and from the brand colour.
- Text contrast of at least 4.5:1, or 3:1 for large text. No grey text on coloured backgrounds.
- An accent colour is rare: one accent thing per section.
- Dark mode, if you ship it, keeps the same contrast. If you do not ship it, leave the tokens ready for it.
- Printouts are black on white. QR codes are dark on light.

## 11. Texture and decoration

- At most one pattern (a grid, dots, contour lines), cut to the layout with a CSS mask, and only where it has a reason.
- Patterns can carry a job: stripes mean "not available"; red stripes that fade in towards a risky button warn.
- No photos unless they are good and real. Bad images make a bad site.
- No glows, grain, dithering, 3D or a light that follows the pointer.

## 12. Small parts

- **Keyboard keys.** One `<kbd>`, sized in em with a 1 px minimum border, colours from one variable.
- **Separators with no divider elements.** `column-rule` on a flex or grid row (in newer browsers), so no line hangs at the end of a wrapped row. Other browsers just show the gap.
- **Segmented answers** (Yes / No / Not sure) have equal targets. Stack them when a language makes the labels too wide.

## 13. Targets, page and charts

- **Targets** of at least 44 × 44 px, and 48 px on touch-first screens. Hit areas cover the gaps between list rows. On a screen used in motion or at a glance (a watch, a car, a bike), primary targets are about 1 cm.
- **No white flash.** Set the page background in the HTML.
- **Charts.** Compare by position on a shared baseline (bars, dots). Bars start at zero. Grey plus one alert colour. The title states the takeaway, and every number has its context. No pies, doughnuts or gauges. Use the dataviz skill when it is available.

## 14. Stack notes

- **Plain CSS first.** Custom properties for tokens. Native elements (`<button>`, `<dialog>`, `<details>`, `<form>`). Modern CSS (`:has()`, `clamp()`, container queries, View Transitions) with a plain fallback.
- **React.** Tokens as CSS variables, not JS style objects. Keep motion in CSS where you can. Use the Web Animations API or a small library only for what CSS cannot do. Respect reduced motion in JS too.
- **Tailwind.** Put the tokens in the theme (`@theme` in v4) and use them instead of default palette classes such as `bg-indigo-500`. Avoid `transition-all`, a `shadow-*` on everything, `backdrop-blur` and `bg-clip-text`. Use `motion-safe:` and `motion-reduce:`. In v3, turn on `future.hoverOnlyWhenSupported`.
- **Mobile apps.** The same rules in the platform's terms: 48 dp targets on Android, 44 pt on iOS, system text sizes, the system's reduced-motion setting.
- **Switch.** A track of about 52 × 32 px. Off is an outline with a small knob; on is filled with a bigger knob and a tick. A press swells the knob a little.
- **One add button** that grows into its menu from where it was tapped, instead of many add buttons.
- **Sliding highlight.** In segmented controls and tab bars, the highlight slides to the new choice.

## Sources

Ariakit (button padding 1 Dec, pill buttons 27 Nov, nested corners 29 Nov, hover menus 2 Dec, keyboard keys 4 Dec, folder tabs 6 Dec, list gaps 7 Dec, patterns 8 Dec, separators 10 Dec). Charles Liu (type rules, tabs that do not jump, code entry). David Feldman (forms, states). bendoescareer (visual stability, the illusion of completeness). Ania Kubow (switch sizes). designmotionhq (dropdowns). Laws of UX (Jon Yablonski). Anthropic's `frontend-design` skill (grounding in the subject, the default looks, "spend boldness in one place"). The default look and its levers come from the design canon (the c1 to c4 files in the design library): Rams, Ive, Vignelli, Bringhurst, Müller-Brockmann, Norman, Raskin and the Apple HIG design principles. The rules on attention, AI features, springs, small screens, body type, tone steps, group gaps and charts come from the design library's syntheses (`library/synthesis/`), with their sources there.
