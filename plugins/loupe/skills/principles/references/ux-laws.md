# UX laws, behaviour and accessibility

How the laws turn into design decisions. Use them to choose between options and to explain a choice in one line.

A path marked "library:" is in the design library, under `library/` in the plugin root. Open it for the evidence and the limits of a law.

## Contents

1. UX laws
2. Behaviour: honest patterns only
3. Accessibility: the people, not the checklist

## 1. UX laws

| Law | In one line | What it means for the design |
|---|---|---|
| Aesthetic-usability | People forgive and trust a beautiful product more | Craft is not decoration: it buys trust. But beauty can hide faults in a test, so judge by task success (library: `17-psychology/emotional-design.md`) |
| Hick | Decision time grows with the log of the number of choices, and order makes the search faster | One main action keeps focus. For lists, group and order the choices: order helps more than cutting (library: `02-hci-science/fitts-and-hick.md`) |
| Fitts | Big, near targets are faster | 44–48 px minimum; the main action near the thumb; a big confirm |
| Jakob | People expect what they already know | Use standard patterns for standard jobs (sign-in, search, chat, tabs) |
| Miller | People hold about four chunks at once (Cowan), not seven | Group numbers and codes (482 913); group lists by type or time. Never cut a menu to seven items for this reason (library: `17-psychology/working-memory.md`) |
| Doherty threshold | Answers within 400 ms keep people in flow (source not checked in the library) | Instant press states; optimistic saves; skeletons for slow loads |
| Proximity | Near means related | A label sits next to what it labels; a source sits under its line |
| Similarity | Alike means the same kind | One shape and colour per kind of thing, everywhere |
| Common region | A shared background groups | Use surfaces only to group what belongs together |
| Uniform connectedness | Things joined by a line or a box belong together | Step lines, a tab joined to its panel |
| Prägnanz | People see the simplest shape | One card shape, one chip shape, one button shape |
| Visual hierarchy | The eye goes to the biggest, strongest thing first | Make the most important thing the biggest; nothing competes with it |
| Progressive disclosure | Show more on request | Details behind a tap; advanced settings behind "More" |
| Recognition over recall | Show it, do not make people remember it | Recent items on screen; keyboard shortcuts shown as hints |
| Von Restorff | The odd one out is remembered | Keep the accent colour for the one thing that matters most |
| Serial position | First and last items are remembered | Put the most used link first and the least used last |
| Peak-end | People judge by the peak and the end | Put the signature moment at the peak and the end of the main journey |
| Goal-gradient | Effort grows near the goal (source not checked in the library) | Show progress ("2 of 3 done"); start with credit for steps already done |
| Zeigarnik | Unfinished tasks stay on the mind (weak evidence; not checked in the library) | Keep the open task in view until it is done |
| Tesler | Complexity has to live somewhere | Let the system carry it (defaults, checks, formatting), not the user |
| Postel | Accept input loosely, give output strictly | Accept many formats; show one clean format back |
| Occam's razor | The simplest option wins | Remove whatever does not help |
| Pareto | Most use comes from a few features | Give the main journey's screens the most care |
| Parkinson | A task fills the time it is given | Short paths: one tap for the common action; auto-submit complete codes |
| Paradox of the active user | People start using, not reading | Teach in place (hints, empty states that teach); no product tours |
| Default effect | People keep the default | Use safe defaults only; never pre-fill a choice the person must make |
| Visibility of system status | Always show what is happening | Badges for modes, real progress steps, clear live states |
| Redundancy gain | Seeing and hearing together beats either alone | Any sound or spoken line also shows on screen |
| Feedback loops | Every action answers | Press states, toasts, checks, "Copied" |
| Cognitive load | Less to process, fewer mistakes | One task per screen; space; plain words |

## 2. Behaviour: honest patterns only

Use product psychology only to help people do what they came to do. Nothing sells, scares or keeps score against them.

| Pattern | Honest use |
|---|---|
| Loading the trigger | End each task with what comes next ("Next: review at 3 pm"), so it is easy to come back |
| Endowed progress | Count what is already done ("Day 3 of 14"); never show an empty bar |
| Fresh start | Each day or session starts clean; no running tally of misses |
| IKEA effect | Let people add their own items and label them as theirs |
| Reciprocity | The product gives value first, before it asks for data, sharing or money |
| Symmetric choice | Yes and no have the same size, weight and place. "No" uses neutral words. Boxes start unticked. Cancel takes no more steps than sign-up |
| Natural end | Finishing an item shows a calm "done" state. No autoplay, endless scroll or streak that punishes absence, unless the user turns it on |
| Full price | The first price view shows the total: fees, tax and the renewal date |

Do not use: variable rewards, streaks to lose, loss aversion, countdowns, scarcity ("only 2 left"), fake social proof, decoys, price anchoring, sunk-cost prompts, curiosity gaps, confirm-shaming ("No thanks, I like paying more"), or hard-to-find cancel and unsubscribe paths.

The test for any pattern (Mathur et al., "Dark Patterns at Scale", 2019): is it asymmetric (unequal weight on the choices), covert (a hidden effect), deceptive, hiding information, or restrictive (fewer choices)? One yes is enough to drop it. Detail: library `23-humane-ethics/deceptive-patterns.md`.

## 3. Accessibility: the people, not the checklist

Think of the people (Ariakit): low vision, no mouse, shaky hands, motion sickness, a noisy room, a second language, an older first-time user. Then test like them:

- At the largest text size (200% zoom, and the system's large text).
- By keyboard alone: a visible focus, a logical order, Esc closes, Enter confirms.
- One-handed on a phone: main actions in the thumb zone.
- With reduced motion on.
- In each language the product ships, with its longest strings.
- With a screen reader on the main journey: every control has a name, and headings go h1, h2, h3.

## Sources

Laws of UX (Jon Yablonski; lawsofux.com). Adam Hayes (20 UX laws). Jack, Zen UX Design (cognitive load). Charles Liu (20 product-psychology terms; laws). bendoescareer (19 principles). Ariakit (accessibility for people).
