---
name: principles
description: Principles for UI that looks designed by hand for its subject, not generated. Covers hierarchy, layout, type, colour, shape, spacing, controls, states, motion, UX laws, UI copy and honest behaviour, with exact CSS rules for button padding, nested corners, motion curves and timings. Use it for any UI work, new or existing, in plain CSS, React, Tailwind or any other stack: a screen, component, page, landing page, dashboard, app, prototype or email. Use it even when the user only says "build", "make it look good", "polish", "premium", "minimal", "like Apple", "clean it up", "redesign", "make it less AI" or "it looks generic", or names one component. When a new project has no look yet, start with loupe:direction. Before you call UI work done, run loupe:check.
---

# Design principles

## The bar

- It looks premium, as if a strong studio made it by hand. It never looks like one more AI-made product.
- It has little clutter and no overload. A first-time user finds the way.
- Motion is smooth and short, never slow or showy.
- Every part belongs to the page. Nothing looks slapped on top.
- The line runs from Dieter Rams through Jony Ive and Steve Jobs: less, but better. It works first. It is beautiful because it is well made.

For the reasons and the people behind these rules, use loupe:ask. To review a screen, use loupe:review.

## Before you build

1. **Find the look.** If the project has a design file (DESIGN.md, docs/design.md or a tokens file), follow it exactly. On style, it wins over this skill. So do the user's design rules in the Loupe session note. If the look is not set: for a product, run loupe:direction, so the user picks from options (its first direction is the default look below). For a small or quick build, use the default look and say so. For a small change, match the UI that exists.
2. **Say the screen in one sentence:** who it is for, what they do, and why. If the sentence needs "and" three times, it is three screens. Distinct choices come from the subject's own world (its materials, objects, words), not from a template.
3. **Plan the tokens before the markup.** 4–6 named colours with one job each, one or two typefaces with roles, a spacing scale, radii, motion durations and curves. Keep them in one tokens file of CSS custom properties. Components use tokens only.
4. **Test the plan against the defaults** in "Avoid the AI defaults" below. If a part of the plan is what you would make for any similar product, change that part, and tell the user what you changed.
5. **A new kind of product?** For an AI feature, a glanceable, wearable or in-vehicle display, a game, voice, sound or haptics, gestures, a chart or dashboard, or a public service, check the design library before you plan (loupe:ask, or loupe:researcher for a full brief). For an AI, agent or voice feature, also read section 2 of `${CLAUDE_PLUGIN_ROOT}/library/synthesis/d5-ai.md` before the first screen.

## Way of working

For a new product, a new main screen or a redesign. For a small change, do steps 5 and 6.

1. **Write the sentences.** The product in one sentence, each main screen in one, and the conceptual model in two, for example "notes live in notebooks; a notebook can be shared" (Norman).
2. **Set the system before the screens:** grid, type scale, spacing unit, colour roles, radii and motion, as tokens (Vignelli, Müller-Brockmann).
3. **Make real variants.** For the hardest screen, build two or three working versions with real content. Compare two at a time, and write down why one wins (Kocienda, Alexander).
4. **Reduce.** Remove each element in turn. Keep it only if a task breaks. When a removal starts to hurt, put back the last thing (Saint-Exupéry, Maeda).
5. **Test for inevitability.** For three choices, ask "why not the other way?". Each answer comes from the task (Ive).
6. **Live with it.** Do the main task end to end with real-length content, at phone and laptop widths, and by keyboard alone. Fix each friction, then run loupe:review.

## The default look: calm and functional

Start here unless the design file or the user says otherwise. It is minimal as a result, not as a style. Apple's HIG says "Simplicity isn't minimalism": cut what has no job, and keep what helps people act.

- **Field.** A neutral page (white or a cool off-white; near-black in dark mode) and one ink colour. Surfaces only for things that float or belong together.
- **Signal.** One accent with one job: the main action or the live state, like the one green switch on a Braun radio. Status colours only for status. The accent covers less than about 10% of a screen.
- **Type.** One family, two at most, with a role for each weight: regular for text, medium or semibold for labels and headings. For app UI, the platform font is fine when the scale is designed. Brand pages get a chosen face. Nothing thinner than regular below 16 px.
- **Depth only for layers.** Content sits flat. Only what floats over content (a bar, a menu, a sheet) gets a material or a shadow, and all of it takes light from one direction. Depth inside a surface comes from up to three tone steps, not boxes. At night, no large areas of pure white.
- **Corners.** One radius family, nested by the rule in `references/craft.md`.
- **Real content.** Real words, data and photos at real lengths. Never lorem ipsum or stock decoration.
- **One considered detail.** Plain at first look, with one thing that rewards a second look: a well-set number, an exact transition, a careful empty state.

**Where the beauty comes from**, strongest first: scale contrast with space around it (Vignelli); rhythm from one spacing unit (Bringhurst); few edges on one grid (Müller-Brockmann); type set well; restraint (fewer colours, weights, borders and effects than your first idea); every state as finished as the main one (Ive).

## Principles

1. **One main action per screen.** Put rare things behind progressive disclosure. In a list, group and order the choices: order speeds a decision more than cutting does (Hick's law).
2. **Rebuild, do not re-skin.** When the look changes, rebuild the layout, copy and motion around the main action.
3. **Group with space and alignment first, lines second, surfaces last.** Use a surface (card, tile) only for things that belong together: one order, one ticket, one message. Boxes everywhere add noise and are the strongest AI tell.
4. **Spend boldness in one place.** One signature moment, one accent. Keep everything around it quiet and exact.
5. **Every element has a job.** Cut captions, labels, icons and decoration that do not help. You do not need to ask. Before you finish, remove one more thing.
6. **Be consistent.** One button shape, one chip shape, one card shape. The same gaps between a title, its text and its actions on every screen. People learn the system once.
7. **Words are design.** Name things in the user's terms. A button says what happens ("Save changes") and the toast uses the same verb ("Saved"). Errors say the fix. Empty states say what will appear and what to do. Use sentence case. For copy, follow `references/ui-copy.md`.
8. **The screen holds still.** Reserve space for what loads. Keep the main button in the same place on every screen. Back returns to the same scroll position.
9. **Every action answers at once.** A press shows within 100 ms. Anything slower than 400 ms shows progress: a skeleton, or the real steps. Save drafts optimistically and never block input on the network.
10. **Design for people, not for a checklist.** Low vision, no mouse, shaky hands, motion sickness, large text, a second language. Test at the largest text size, by keyboard alone, and one-handed on a phone.
11. **Honest behaviour only.** Help people do what they came to do. Never pressure, scare or keep score against them. See `references/ux-laws.md`, Behaviour.
12. **Show what things are.** A button looks like a button, a link like a link, and text that does nothing looks like text. A toggle names its state, so nobody reads it as the action (Norman).
13. **Decide for people, and let them undo.** Strong defaults before settings. Undo instead of "Are you sure?". Warn only before a loss that is permanent and unexpected (Ive, Raskin, Apple HIG).
14. **Ask for the least attention.** Tag each element "now" or "good to know"; "good to know" stays small and still. Each alert sits on one rung: a quiet light or count, then a tone or haptic, then a banner, then an alarm. Only danger uses the top rung, and only critical alerts are on at first run (Weiser, Case).
15. **AI features: the user directs, sees, corrects and approves.** AI output is a draft, with edit, undo or retry beside it. Never auto-send, auto-pay or auto-delete. Core controls stay where they are, and AI output goes in a fixed place (Microsoft's human-AI guidelines, Google PAIR, Apple HIG).

## Before you write CSS or motion

Read the reference for the part you build. Do not guess values.

| You build | Read |
|---|---|
| Buttons, corners, spacing, type, lists, tabs, menus, forms, states, icons, colour, targets, charts; React, Tailwind or mobile notes | `references/craft.md` |
| Any motion: press, hover, menus, toasts, page changes, springs | `references/motion.md` |
| Words on screen: labels, errors, empty states, AI copy | `references/ui-copy.md` |
| UX laws and honest behaviour | `references/ux-laws.md` |

These hold every time, with no need to look them up:

- Targets of at least 44 × 44 px (48 px on touch-first screens). Text contrast of at least 4.5:1 (3:1 for large text), in light and dark mode.
- Spacing from one 4/8 scale. The gap between groups is at least twice the gap inside a group.
- Every control has hover (mouse only), press, focus-visible, loading, error and empty states. A disabled control says why.
- Durations: press 120 ms, menu 150 ms, state change 200 ms, page change up to 300 ms. Exits about 20% faster. A press scales to 0.97.
- Curves: things that arrive `cubic-bezier(0.23, 1, 0.32, 1)`; things that move on screen `cubic-bezier(0.77, 0, 0.175, 1)`; sheets and drawers `cubic-bezier(0.32, 0.72, 0, 1)`. Springs only for what a hand moves, with bounce 0 by default.
- Animate transform and opacity only. Never `transition: all`. Hover effects only inside `@media (hover: hover) and (pointer: fine)`.
- With `prefers-reduced-motion: reduce`, nothing slides, rolls or scales. The state changes at once.
- Button padding (Ariakit), the same space on all four sides of the label: `--py: 0.5em; --px: calc(var(--py) + (1lh - 1cap) / 2); padding: var(--py) var(--px);`
- Nested corners: `--r-inner: max(calc(var(--r-outer) - var(--pad) - var(--border)), calc(var(--r-outer) / 2));`

## Avoid the AI defaults

These read as generated. One alone can be fine. Together they are slop. Do not use them unless the brief asks for one on purpose. The full list, with fixes and IDs, is `${CLAUDE_PLUGIN_ROOT}/skills/check/references/tells.md`.

- **Layout:** cards everywhere, cards in cards, three icon cards in a row, an icon tile above each heading, eyebrow labels, middle dots, numbered sections that are not steps, pills above the headline.
- **Type and surface:** Inter for everything, more than two families, justified text, thin small text, Lucide icons, sparkle icons for AI, cream with terracotta, purple-to-blue gradients, gradient text, glass, glow blobs, coloured left borders, one grey shadow on every card, several accents or primary buttons in one view.
- **Motion:** fade-in on scroll, pulsing dots, a light that follows the cursor, an arrow on every button.
- **Words:** em dashes, buzzwords (seamless, powerful, unlock, elevate), stacks of two-word sentences, made-up numbers, "Thinking..." with no noun, gushing assistant lines.
- **Tricks:** pre-ticked consent, confirmshaming, sound that plays by itself, permission prompts on load, pie and gauge charts.

AI design also falls into a few whole looks: warm cream with a serif and a terracotta accent; near-black with one acid accent; broadsheet hairlines with zero radius; the SaaS card kit. Any of them can be right when the brief calls for it. Never use one by default.

## Check

1. Run loupe:check on the changed code and screens.
2. Take screenshots of each changed screen at 390 px and 1280 px wide, and look at them. Look at the grey shot too (the order still reads without colour) and the blurred shot (the main action still stands out).
3. For a new main screen, a redesign or a release, run loupe:review. It asks loupe:reviewer for a fresh-eyes read.
4. Fix what you find. Take the screenshots again. Repeat until the check is clean and the screens look right.

Sources: the Sources section of each reference file, and the design library's syntheses (`library/synthesis/`).
