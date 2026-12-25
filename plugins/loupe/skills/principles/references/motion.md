# Motion

Motion shows what changed and where it went. It answers an action. It never decorates.

## Contents

1. Rules
2. Timings and curves
3. Micro-interactions
4. Page and view transitions
5. Signature moments
6. What to leave out
7. CSS starters

## 1. Rules

- Motion answers an action. Nothing fades in on scroll. One first-load moment at most, once, under 700 ms.
- The more often a thing is used, the less it moves. A button pressed 50 times a day gets a press state and nothing more. The once-a-session moment gets the most.
- One celebration in the whole product, for the biggest moment.
- Slow where a person decides, fast where the app answers. A hold-to-confirm fills at an even pace. Letting go rolls back quickly.
- Longer travel takes longer time.
- From where it was tapped: menus and sheets grow out of their control. Lists stagger out from the tap, 20–30 ms per item, under 200 ms in total. A short list of 3 to 5 items may use up to 60 ms per item (Material).
- Any motion can be interrupted mid-way.
- Animate transform and opacity only. Never `transition: all`. Never top, left, width or height.
- Entrances start from scale 0.97 and transparent, never from zero.
- Nothing that the keyboard repeats animates (arrow keys in a list, typing).
- When the user changes the text size, turn transitions off for that moment, so the whole page does not animate at once.
- Only the first tooltip waits. The next ones show at once.
- Numbers that change use tabular figures, so they do not shake.
- With `prefers-reduced-motion: reduce`, nothing slides, rolls, flips or scales. The state changes at once. A shake becomes red words. There is no first-load moment.

## 2. Timings and curves

| Thing | Duration |
|---|---|
| Press | 120 ms |
| Menu, popover | 150 ms |
| State change, toast | 200 ms |
| Page or view change | up to 300 ms |
| First-load moment (once) | under 700 ms |

- **Curves** (Emil Kowalski): things that arrive `cubic-bezier(0.23, 1, 0.32, 1)`; things that move on screen `cubic-bezier(0.77, 0, 0.175, 1)`; sheets and drawers `cubic-bezier(0.32, 0.72, 0, 1)`.
- **Springs** for what a hand moves or can interrupt: set a duration and a bounce, and start from the current position and velocity. Bounce 0 by default, about 0.15 only after a flick with momentum, never above 0.4 (Apple). Motion libraries often add bounce by default: set it.
- Watch, car and other small screens run about 30% shorter; tablets about 30% longer (Material).
- Hover effects only for a real mouse: `@media (hover: hover) and (pointer: fine)`.

Extra cases:

| Thing | Duration | Curve |
|---|---|---|
| Element that moves on screen | 200–300 ms | the on-screen curve |
| Sheet, drawer | 300 ms | the sheet curve |
| Hold to confirm | 0.9–2 s at an even pace; release rolls back in about 180 ms | `linear` |

The same values as tokens, to paste into the tokens file:

```css
:root {
  --ease-out: cubic-bezier(0.23, 1, 0.32, 1);
  --ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);
  --ease-sheet: cubic-bezier(0.32, 0.72, 0, 1);
  --dur-press: 120ms;
  --dur-menu: 150ms;
  --dur-state: 200ms;
  --dur-page: 300ms;
}
```

Use the same ease-out curve for exits, about 20% faster. No bounce or overshoot, except a small spring bounce after a real flick (see Springs above).

## 3. Micro-interactions

Pick the few that answer real actions in this product.

| Pattern | What it does | Use for |
|---|---|---|
| Press feel | Scale to 0.97, or a tactile edge that pushes in | Every button |
| Spinner, then a check | The button is its own progress | Send, Save, Share |
| Hold to confirm | A copy of the label in the confirm colour is uncovered at an even pace; letting go rolls it back in about 180 ms; Enter confirms at once | Actions that are hard to undo |
| Says why it is grey | A disabled button names what is missing | Every disabled button |
| "Copied" | The button text swaps for about a second | Codes, IDs, links |
| Shake on error | A short shake plus words; words only with reduced motion | Wrong codes, failed sign-in |
| Grows into the next screen | The tapped tile becomes the page (View Transitions) | Lists that open details |
| Rolling numbers | Changed numbers roll instead of jumping | Counts, totals, timers |
| Crossfade icons with a blur | A hard swap looks like a glitch; a short blur looks like a morph | Play and pause, mic and stop |
| Reveal with a wipe | A mask uncovers the content instead of a fade | Real entrances only |
| Grow the same element | Change the element instead of swapping it, so the eye keeps it | Buttons that become progress, cards that expand |
| Fly it to where it went | An item moves to its new home, so people see where it went | Add to cart, move to folder |
| Pulse on success | One soft pulse for "saved" | Saves people need to trust |
| Slide in the direction of travel | Forward comes in from the right, back from the left | Steps, wizards |
| Rows glide to their new place | Re-ordered rows move | Sorted lists, boards |
| Undo puts it back | A removed item returns to the same spot | Deletes with Undo |
| Toasts stack | The newest in front, older ones peek out behind | Notifications |
| Sliding highlight | The highlight slides to the new choice | Segmented controls, tab bars |
| Skeleton, then reveal | The real layout in grey, then the content | Loads you can predict |
| Shimmer text | "Thinking..." with a moving shine | Waits for AI or slow work |
| Haptic tick | A short vibration on Android (`navigator.vibrate`) | Marking things done on a phone |

## 4. Page and view transitions

- Cross-document View Transitions take a few lines of CSS: `@view-transition { navigation: auto; }`. Views inside a single-page app use `document.startViewTransition()`. Other browsers just change page.
- **Fade and sweep** between pages.
- **Clip reveal**: a detail page opens out of the row that was tapped.
- **Shared element**: the tapped tile grows into the page.
- **Logo cover**: from a start page into the product, once.
- Keep each one at 300 ms or less. Pick one or two for the whole product.

## 5. Signature moments

People judge an experience by its peak and its end (the peak-end rule). Put one or two moments on the main journey's peak and end, and nowhere else. Build each one from a feature the product already has. Ideas that worked:

- **The product shows its work.** Show the real steps it is doing ("Read 4 files", "Checked 3 links") instead of a spinner. Only real steps.
- **Hold, then a stamp or a signature** draws itself, for the one important confirm.
- **A ticket or receipt shape** for a code, an order or a token.
- **A receipt that prints out** when something is sent.
- **A greeting that says what comes next** after sign-in ("Good morning. Next: your 3 pm review").
- **A first-load trace** of the wordmark, once, under 700 ms.

## 6. What to leave out

Too playful or no job in most products: 3D tilt, confetti, gooey shapes, squash and stretch, rubber banding, overshoot springs, scroll snapping and scroll-jacking, parallax, magnetic buttons, a spotlight that follows the mouse, labels hidden until hover, frosted glass, bending images, tab bars that bend, swipe gestures that fight the browser's own.

## 7. CSS starters

```css
.button { transition: transform var(--dur-press) var(--ease-out), background-color var(--dur-state) var(--ease-out); }
.button:active { transform: scale(0.97); }

@media (hover: hover) and (pointer: fine) {
  .button:hover { background-color: var(--action-hover); }
}

.menu[data-open] { animation: menu-in var(--dur-menu) var(--ease-out); transform-origin: var(--origin, top left); }
@keyframes menu-in { from { opacity: 0; transform: scale(0.97); } }

details { interpolate-size: allow-keywords; }

/* Near-zero instead of none, so code that waits for animationend or transitionend still runs. */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

## Sources

Emil Kowalski (`emil-design-eng` skill, MIT: curves, exits, hover, keyboard, timing rules). Charles Liu (20 micro-interactions and animation rules). Kopp (page transitions, hover patterns). Cecilia Kim (press feel, a fifth of a second, one celebration). bendoescareer (under 300 ms, frequency of use, interruptible, origin awareness, change blindness, labour illusion). Hairline (stagger by distance). Shiv (animated sorting, undo). Arshan Adili (button feedback patterns). The "10 tips" reel (pulse on success, grow the same element, blur crossfade, wipe reveal). dqnamo's kitchen (hold to confirm, signature, receipt).
