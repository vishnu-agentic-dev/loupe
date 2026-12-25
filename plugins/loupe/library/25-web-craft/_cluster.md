# Web craft and design systems
Contents: Covers, Ideas the field shares, Main disagreements, The 10 strongest rules for screen UI, Techniques and numbers worth adopting, What is new compared with the canon, Best sources to go deeper.

This field is about how screens are built in the browser and in component libraries: systems, layout that adapts, motion that feels right, and the product methods behind quality. The people are mostly alive and active, and many publish in the open. Most files rest on primary pages (their own sites and posts). Where I could not read a source, the file says so.

## Covers
- brad-frost.md: depth medium to strong. Atomic design, interface inventory, "deciding in the browser". The five atomic design chapters and his 2013 post were read. The 2016 book is not read in print.
- design-system-practice.md: depth THIN. Nathan Curtis's essays are on Medium, which blocked every request, so Curtis is second-hand and marked unverified. Jina Anne, Alla Kholmatova (publisher pages only), and token specs were read. Useful for token rules, weak for Curtis's methods.
- marcotte-simmons.md: depth medium to strong. Marcotte's three Responsive Web Design articles are read in full, plus Simmons's site, an interview and two WebKit posts on Grid. Simmons's own intrinsic-design talks were not read.
- chimero-web-essays.md: depth strong on four essays (two read in part). It does not redo his book *The Shape of Design*, which the canon covers.
- rauno-freiberg.md: depth strong. His long interaction essay, his Web Interface Guidelines and three essays on novelty, Vercel and aesthetics. The paid Devouring Details course is not read.
- emil-kowalski.md: depth strong. Seven essays, two AI for UI pages and the course landing page. Course content is paid and not read.
- linear-method.md: depth strong. The Linear Method page, eight Linear posts (redesign, refresh, quality, contextual menus) and nine posts by Karri Saarinen.
- stripe-design.md: depth medium on specific posts, THIN on design philosophy. No Stripe-authored essay on why its pages look as they do was found. No Sessions talks or Increment articles were read.
- friedman-argyle.md: depth medium. Many Friedman pattern articles and Argyle's code and web.dev posts. Argyle's talks were not read, and the view-transition pages are by Bramus.

## Ideas the field shares
1. Start from content and purpose, then build the frame. Frost: the page is the test of the system. Boulton via Marcotte: design content out. Chimero: draw the content, then the box. Friedman: order the interface around the task.
2. Design for change, not one frame. Chimero's "flux", Marcotte's fluid grids, Frost's states in templates, Friedman's drag and drop state lists, Rauno's interruptible gestures.
3. Frequency decides whether motion should exist. Rauno and Emil reached this on their own. Seen hundreds of times a day, the action gets no animation.
4. Fast beats fancy. Emil: under 300ms. Rauno: 200ms or less. Brandur Leach (cited by Rauno): speed over whitespace. Linear: speed is a product value.
5. Interruptible and immediate. Both Rauno and Emil say apply the input on frame one, and let a new input re-target a running animation (transitions, not keyframes).
6. Build in layers and use the platform. Marcotte and Simmons: HTML, then CSS, then JavaScript. Chimero: the web's grain. Argyle: native CSS before libraries. Stripe: the lightest technology that works.
7. Name design decisions and generate the rest. Kholmatova and Anne: tokens. Linear: 98 variables become three. Stripe: Lab-based scales with built-in contrast. Open Props: scales for size and easing.
8. Taste can be explained. Emil: "no magic". Rauno: understand why it feels right. Saarinen: taste is judgment built under constraint. Frost: justify with an inventory. Chimero is more cautious (see below).
9. Give attention only where it was earned. Saarinen: dim the sidebar, fewer borders. Rauno: spend novelty rarely. Emil: every animation needs a purpose.
10. User settings and access are defaults. Simmons (user settings override CSS), Stripe (reduced motion, contrast built into color), Emil (reduced motion), Argyle (media queries as tokens), Friedman (errors not by color alone).
11. A system is a product with people. Frost, Anne and Saarinen agree: without owners, a clear purpose and visible use, it fails.
12. Agents are now users of interfaces. Friedman (agent journey), Stripe (progressive tool disclosure), Saarinen (workbench for agents), Emil (taste written as skills).

## Main disagreements
- Atoms or opinions. Frost builds from atoms up. Saarinen says reusable atoms lead to disjointed molecules and prefers purpose-built, opinionated parts. Stripe's Elements and Apps fix structure and open only a skin.
- Is taste teachable by rules? Emil and Rauno write rules with reasons. Chimero worries that "taste" is too vague a basis for practice and asks for skill and discernment. Saarinen says experience under constraint.
- How long motion may take. Emil under 300ms (but Sonner 400ms, Vaul 500ms by choice). Rauno 200ms. Stripe's marketing page "under 500ms".
- Breakpoints or intrinsic sizing. Marcotte: content-out breakpoints. Simmons and Argyle: lean on grid, `clamp()` and native behaviour, with fewer media queries.
- Color model. Argyle builds from HSL and `calc()`. Stripe calls HSL lightness flawed and uses Lab. Linear moved its theme generator from HSL to LCH.
- Unify or fragment. Saarinen distrusts the unification of design and code. Design engineers (Rauno, Emil) work across both.
- Restraint or contrast. Linear's 2026 refresh calms the UI. Rauno defends "contrasting aesthetics" that can feel loud with intent.
- Evidence. Friedman and Saarinen state strong rules from personal tests or company results that readers cannot check. Rauno, Emil and Stripe give mechanisms you can test.

## The 10 strongest rules for screen UI
1. Name the job of every motion. Check: each transition can finish "this shows ..." with a real fact (origin, state change, relation).
2. No motion on high-frequency or keyboard actions. Check: command palette, list navigation, shortcuts and context menus enter with zero animation frames.
3. Keep interaction motion at or below 200 to 300ms and use ease-out for enter and exit. Check: durations are in tokens; anything over 300ms has a written reason.
4. Never enter from scale(0), and scale presses to about 0.97. Check: lowest enter scale is 0.9 or more; pressed buttons scale to 0.96 to 0.98.
5. Make input and animation interruptible, with immediate response. Check: spam any control and nothing jumps; dragging follows the finger on frame one.
6. Start with a fluid layout and let content set breakpoints. Check: resize from 320 to 1600px with no clipping, and each breakpoint has a content reason.
7. Build in layers. Check: with CSS and JS off the core task still works, and semantic elements are used.
8. Put design decisions into a few named inputs. Check: no raw hex, px or ms in components. A theme can be rebuilt from base, accent and contrast.
9. Make color and contrast structural. Check: scale in a perceptual space, each level has measured contrast, and "N levels apart" is stated for text.
10. Put attention where the work is. Check: the work area is brightest, structure is felt not seen (few borders), at most one high-novelty moment per screen.

Strong near-misses that did not make the ten: put errors above fields and never rely on color alone (Friedman); safe diagonal for submenus (Linear); progressive tool disclosure for agents (Stripe); explicit hit areas of 44px (Emil).

## Techniques and numbers worth adopting
- Motion: UI under 300ms. Micro 100 to 150ms, tooltips and dropdowns 150 to 250ms, modals and drawers 200 to 300ms, exits about 20 percent faster than enters (Emil). Interaction animation at most 200ms (Rauno).
- Easing: ease-out for enter and exit, ease-in-out for on-screen moves, `ease` for hover, linear for constant motion (Emil). Custom curves held in variables (Stripe, Open Props). iOS sheet curve `cubic-bezier(0.32, 0.72, 0, 1)` for 500ms (Vaul).
- Scale: press 0.97, enter from 0.9 to 0.95, dialog about 0.8 or more (Rauno), blur under 20px as a mask (Emil).
- Gestures: dismiss by distance or by velocity (Sonner uses 0.11 px per ms), damp drags past the edge, 100ms drag lockout after scroll hits top (Vaul), ignore a second finger.
- Tooltips: delay on first open, none on later ones (Emil, Radix, Base UI).
- Submenus: a triangle safe area from the cursor to the submenu, or a prediction cone (Linear, Rauno).
- Novelty: 60, 30, 10 for primary, secondary and accent. About 90 percent familiar, 10 percent novel (Rauno).
- Layout: 1080 wide with 360 columns for readable 14 to 16px text (Vercel). `display: grid-lanes` for masonry (WebKit). 540px sidenav breakpoint, content-led (Argyle).
- Type: input font at least 16px on mobile, `tabular-nums` for changing numbers, weights 400 and up, body about 65ch (Rauno, Emil).
- Color: LCH or Lab scales. Stripe's rule: 5 levels apart for small text, 4 for icons and large text. WCAG 4.5 for small text, 3.0 for large. Linear: 98 variables from 3 inputs.
- Tokens: Open Props sizes 4 to 480px, ease-1 to ease-5, spring easing from `linear()`.
- Process: 3 to 5 person teams, redesign in about 6 weeks with a feature flag, zero bugs older than 7 days (Linear). Review animation work the next day (Emil). 20-second gut test of an interface inventory (Frost).
- Platform: view transitions, same-document Chrome 111, cross-document Chrome 126 with `@view-transition { navigation: auto; }` (Chrome docs).
- Agents: hide actions until valid. Stripe measured 42 percent fewer tokens and 38 percent fewer tool calls (company test).

## What is new compared with the canon
- Numbers for feel. The canon (Rams, Norman, Victor) states principles. This field gives durations, scales, thresholds and curves, each with a reason.
- Frequency times novelty as a design variable for motion. The canon has no equivalent. See also ../07-motion/_cluster.md and ../04-apple-ui-makers/wwdc-design-talks.md for the Apple side.
- Interruptibility and responsiveness as first-class rules (Apple's fluid interface talks are the source Rauno builds on).
- Design systems as code: tokens, generated themes, validators in CI, and dependency maps. The canon covers grids and type but not this machinery.
- Responsive and intrinsic layout as an actual theory of the screen (Marcotte, Simmons) beyond Müller-Brockmann's fixed grid.
- Quality as business strategy with company data (Linear), and quality processes (zero-bug policy, small teams, no handoffs).
- Taste made explicit and written down for agents as skills (Emil). Taste defended against "against taste" posts (Saarinen). Chimero's AI as instrument is new relative to his book.
- Agents as users of screens: journeys, autonomy levels, progressive disclosure of actions.
- Platform CSS that did not exist in older books: container queries, anchor positioning, view transitions, Grid Lanes.

## Best sources to go deeper
- Rauno Freiberg, Invisible Details of Interaction Design: https://rauno.me/craft/interaction-design
- Emil Kowalski, You Don't Need Animations: https://emilkowal.ski/ui/you-dont-need-animations
- Karri Saarinen, Why is quality so rare? https://linear.app/now/why-is-quality-so-rare
- Linear, How we redesigned the Linear UI (part II): https://linear.app/now/how-we-redesigned-the-linear-ui
- Ethan Marcotte, Responsive Web Design (A List Apart): https://alistapart.com/article/responsive-web-design/
- Brad Frost, Atomic Design (free online): https://atomicdesign.bradfrost.com/
- Frank Chimero, The Web's Grain: https://frankchimero.com/blog/2015/the-webs-grain/
- Stripe, Designing accessible color systems: https://stripe.com/blog/accessible-color-systems
- Vitaly Friedman, Error messages UX: https://smart-interface-design-patterns.com/articles/error-messages-ux/
- Open Props: https://open-props.style/

## Gaps to fill
- Nathan Curtis (Medium) was blocked. Find his essays in another legal copy, or his talks.
- Kholmatova's book and Jina Anne's talks need a primary read.
- Stripe's design philosophy needs a primary source (Sessions talks, designer interviews).
- Jen Simmons's intrinsic-design talks and Adam Argyle's conference talks are unread.
- Rauno's paid course content is not read, and Emil's course is paid too.
