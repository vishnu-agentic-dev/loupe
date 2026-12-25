# Emil Kowalski: animation craft for the web
Contents: Who, Life and influences, What they believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.

Who: Design engineer. Built the toast library Sonner (2023) and the drawer library Vaul. Teaches the course animations.dev and, now, "AI for UI". Where: web, React and CSS, active 2023 to now (dates from his pages). Why they matter for screen UI: he turns the "feel" of motion into numbers and rules, and he gives the reason for each one.

## Life and influences
- His home page says he is a design engineer, now working on AI for UI. Earlier he worked at Linear and Vercel, where he "helped build the visual side of the product and marketing surfaces" [1]. No birth place or early life is given on the pages read. I found no biography page.
- Projects he lists: aiforui.dev, Sonner (toast), animations.dev (course), Vaul (drawer) [1].
- Sonner came in 2023. He says it has more than 40 million npm downloads a week and users such as Cursor, X and OpenAI (his claim, unverified) [5].
- animations.dev says 13,000+ designers and engineers took the course. Enrollment opens only a few times a year [8].
- He credits Paul Graham ("a thousand barely audible voices all singing in tune") [4][5], Steve Jobs on exposure to the best work [6], Anu Atluru on taste, Julie Zhuo, Ira Glass (the taste gap), Brian Lovin's App Dissection, Josh Wootonn on sidebar performance [2][6].
- Products he points to as models: Raycast (no animation), Family's iOS app (snappy), Apple's Dynamic Island, iOS sheets, Apple Maps snap points [2][3][5].
- He says he once believed animation was an art you either "get" or do not, and that tricks proved otherwise [4].

## What they believed
1. Taste is a trained instinct, not personal preference [6].
2. Almost every "taste" decision has a logical reason if you look closely. There is "no magic involved" [7].
3. Study great work, ask why it feels good, practise, and take critique [6].
4. Before you animate, ask what the animation is for. Valid purposes: explain, show a state change, keep spatial consistency, bring delight [3].
5. How often the user sees an animation decides if it should exist. Seen hundreds of times a day, it should go. Never animate keyboard actions [2][3].
6. UI motion must be fast. Fast motion lifts perceived speed. A 180ms dropdown feels more responsive than a 400ms one [3][4].
7. Interfaces should feel as if they listen: give feedback on every action at once [4].
8. Web apps feel less alive than native apps because change is instant, and nothing in the real world appears at once. Springs help [2].
9. Unseen details compound. Users may not name them, but the sum shows. "The less details users notice, the better" [5].
10. Beauty is under-used in software and is leverage for a product to stand out. DX and looks are why Sonner won [5].
11. With AI, keep friction where thinking matters. You still need to wrestle with the problem and justify choices [9].

## How they worked
- Build a thing, feel that it is wrong, then find the cause. He rebuilt Family's drawer on the web without knowing Apple's values, by trial and error [2].
- Review animations the next day with fresh eyes [2].
- Test on a real phone. He connected an iPhone by cable to Safari dev tools and used the local server over the LAN. Xcode Simulator is the other choice [10].
- Build on accessible primitives: Vaul sits on Radix Dialog, and its API copies Radix [10].
- Ship with interactive docs so people can touch the component before they install it. He made a custom docs site for Sonner [5].
- Name by feeling, not by function. "Sonner" is French for "to ring", chosen to be distinct, at a cost to discoverability [5].
- Write the why down, then give the notes to an agent as a skill. His skills repo is github.com/emilkowalski/skills [7].

## What they refused
- Animation for its own sake. "Sometimes the best animation is no animation" [3].
- scale(0) entrances, ease-in for UI, and the built-in CSS easings, which he finds too weak [4].
- Keyframes for things that can change mid-flight (toasts), because keyframes are not interruptible [5].
- Animating layout properties such as padding and margin [2].
- Letting accessibility lapse: reduced motion should change the effect, for example to a fade [2].
- AI hype and "software factory" talk. He says model and tool choice give marginal gains, and many loud voices sell tokens [9].
- Frictionless work that outsources thinking [9].

## Decisions to study
- Sonner uses 400ms `ease`, not ease-out, on purpose: "a bit slower than usual" to feel elegant and fit the toast, page and name [2]. This breaks his own ease-out rule with a stated reason.
- Sonner switched from keyframes to CSS transitions so that adding toasts quickly re-targets smoothly [5].
- Sonner swipe: dismiss if distance passes a threshold or velocity is above 0.11 (found by trial and error), so a short flick works [5].
- Vaul drag lag: setting a CSS variable on the drawer made the browser recalculate style on every child. With about 20 list items the drag stuttered. Setting `transform` directly on the element fixed it [10].
- Vaul keyboard: turn off the browser's scroll-up behaviour and size the drawer from `visualViewport` so it sits on top of the keyboard and stays scrollable. There is a slight delay, which he accepts [10].
- Raycast opens with no animation, and he says that is the best experience. A morphing feedback widget is fine because few people use it daily [2][3].

## Techniques and numbers
- Duration: micro-interactions 100 to 150ms, tooltips and dropdowns 150 to 250ms, modals and drawers 200 to 300ms. UI should stay under 300ms. Exit can be about 20 percent faster than enter. Bigger elements go slower [7][4].
- Press feedback: `transform: scale(0.97)` on `:active` [4]. Entrance: start at scale 0.9 or higher, for example 0.93 or 0.95, never 0 [4][7].
- Easing: ease-out for enter and exit. ease-in-out for things that move on screen. `ease` for hover. `linear` for constant motion like a progress bar. Default ease-out [7].
- Popovers: set `transform-origin` to the trigger. Radix gives `--radix-dropdown-menu-content-transform-origin`, Base UI gives `--transform-origin` [4].
- Tooltips: delay on first open. Then skip delay and animation for the next ones (Base UI `data-instant` with `transition-duration: 0ms`) [4].
- Blur as a mask: add `filter: blur()` of about 2px during a crossfade. Keep blur under 20px [4][7].
- Hit area: at least 44px, extended with a pseudo-element if the visible part is small [7].
- Perf: animate `transform` and `opacity` only (composite step). Use CSS or WAAPI when the main thread is busy. Framer Motion uses requestAnimationFrame, so it drops frames under load. A Vercel tab indicator dropped frames until moved to CSS [2].
- Sonner stack: gap 14px per index, scale down 0.05 per index, `transition: transform 400ms ease`, all toasts take the height of the front toast in stacked mode, 4s timer, timer pauses when the tab is hidden, an `:after` pseudo-element fills gaps so hover is not lost, pointer capture during drag, drag upward has friction [5].
- Vaul: `cubic-bezier(0.32, 0.72, 0, 1)` over 500ms (matches iOS sheets, from Ionic), 100ms drag lockout after scroll reaches top, damped drag past the top, ignore second finger, snap points by fraction or pixels, momentum can skip points. Background scale sets border radius in step with drag progress [10].
- Clip-path: `inset()` clips without touching layout, good for reveals and comparison sliders. His reveal uses `cubic-bezier(0.77, 0, 0.175, 1)` over 1s (only the start of the article read) [11].
- Type rules in his skill: body at about 65ch, `tabular-nums` for prices, `text-overflow: ellipsis`, looser tracking on uppercase labels, underline only for links [7].

## Rules for screen UI (Loupe's reading)
1. Name the purpose of each animation. Check: you can finish "this animation helps the user to ..." in one line.
2. No animation on keyboard-driven or very frequent actions. Check: command menus, list navigation and shortcuts respond in zero frames of motion.
3. Keep UI motion under 300ms, most under 200ms. Check: grep the durations; any above 300ms has a written reason (marketing, large sheet).
4. Use ease-out or a custom ease-out for enter and exit. Check: no `ease-in` in UI transitions.
5. Never enter from scale(0). Check: the lowest start scale is 0.9 or more.
6. Add press feedback. Check: tappable controls scale to about 0.97 on `:active`.
7. Make popovers origin-aware. Check: `transform-origin` follows the trigger.
8. Make motion interruptible. Check: spam the control and the element re-targets with no jump (transitions, not keyframes, for state that can flip).
9. Animate only transform and opacity. Check: no animated `width`, `height`, `margin` or `top` in hot paths, and a main-thread stress test keeps 60 fps.
10. Respect reduced motion. Check: `prefers-reduced-motion` swaps movement for a fade.
11. Make small hit areas bigger. Check: all targets are at least 44px.
12. Write the reason next to the rule. Check: each motion token or guideline states why, so a person or an agent can apply it in a new case.

## Tensions
- "Under 300ms" is not universal. His own Sonner (400ms ease) and Vaul (500ms) are slower, because they are physical, large and meant to feel graceful [2][5][10]. Rauno gives a stricter 200ms (see rauno-freiberg.md).
- "Never animate keyboard actions" is strict, and he gives no number for how long a mouse-driven menu may animate. His feedback-morph example says delight is fine for rare use [3].
- He sells courses and has a business reason to say taste can be taught. Chimero and Rams would say taste is wider than rules (see chimero-web-essays.md). His own post allows that "the more creative part ... is up to you" [7].
- Putting taste into agent skills raises a risk: strict rules make output uniform. He answers with selective friction on the creative decisions [7][9].
- Springs are advised in one post [2], but his shipped libraries use cubic-bezier and CSS transitions.

## Go deeper
- You Don't Need Animations: https://emilkowal.ski/ui/you-dont-need-animations . Best short piece on frequency.
- 7 Practical Animation Tips: https://emilkowal.ski/ui/7-practical-animation-tips
- Building a Toast Component: https://emilkowal.ski/ui/building-a-toast-component
- Building a Drawer Component: https://emilkowal.ski/ui/building-a-drawer-component
- Agents with Taste: https://aiforui.dev/agents-with-taste . Skills with tables and a flowchart.
- Course page: https://animations.dev (paid; landing page only was read).

## Sources
1. https://emilkowal.ski/ (primary; home)
2. https://emilkowal.ski/ui/great-animations (primary)
3. https://emilkowal.ski/ui/you-dont-need-animations (primary)
4. https://emilkowal.ski/ui/7-practical-animation-tips (primary)
5. https://emilkowal.ski/ui/building-a-toast-component (primary)
6. https://emilkowal.ski/ui/developing-taste (primary)
7. https://aiforui.dev/agents-with-taste (primary)
8. https://animations.dev (primary; landing page, marketing claims unverified)
9. https://aiforui.dev/mental-models (primary)
10. https://emilkowal.ski/ui/building-a-drawer-component (primary)
11. https://emilkowal.ski/ui/the-magic-of-clip-path (primary; read the first third)
Also read: https://sonner.emilkowal.ski (primary; demo page). Not read: the course content (paid), the skills repo itself, his X posts.
