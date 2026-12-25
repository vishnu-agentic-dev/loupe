# Stripe design: color, checkout, docs and API craft
Contents: Who, Life and influences, What they believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.

Who: Stripe's design and engineering teams, seen through the posts they published: Daryl Koopersmith and Wilson Miner (color), Benjamin De Cock (Connect landing page front end), Sam Gerstenzang (Checkout), Ryan Paul (Markdoc), Brandur Leach (API versioning), and the authors of the Stripe Apps and Elements docs. Where: Stripe, 2011 to now. Why they matter for screen UI: payment forms and docs are where UI quality has direct money cost, and Stripe writes down the reasons.

Coverage note: this is a thin file on stated design philosophy. I found no Stripe-authored essay on why its pages look as they do. I found no Increment articles or Sessions talks. What follows is built from engineering and design posts and docs that are real, but each covers one slice. I did not read Stripe Press books.

## Life and influences
- Stripe says it started in 2011 and has kept every API version compatible since then [6]. It describes its mission as "economic infrastructure for the internet" [6].
- Wilson Miner and Daryl Koopersmith (both listed as Design) wrote the accessible color post in October 2019 [1]. No biography of either was read.
- Benjamin De Cock wrote the Connect front-end post in June 2017. The blog page lists him as the author [2].
- Checkout post by Sam Gerstenzang (2020) [3]. Markdoc post by Ryan Paul (2022) [4]. API versioning by Brandur Leach (2017) [6]. Agent checkout post by Mecozzi and Kaliski (2026) [9].
- Brandur Leach also wrote a personal essay, "Learning From Terminals to Design the Future of User Interfaces" (2017), which argues that speed and responsiveness matter more than whitespace [10]. Rauno Freiberg cites it (see rauno-freiberg.md). It is Brandur's own view, not a Stripe design statement.
- Stripe Press publishes books on ideas and craft. I read its landing page only, with its note that some expertise is "difficult to write down: judgment built through repetition" [11].

## What they believed
1. Accessibility and brand color do not have to trade off. A system with a good tool can have both [1].
2. A color system should be predictable: contrast is built in, hues stay vibrant, and no hue looks heavier than another at the same level [1].
3. Use a perceptually uniform model (CIELAB) to design color. HSL lightness is "flawed" because yellow looks lighter than blue at the same number [1].
4. Landing pages tell a story for each product, and they should look light on the surface while the tech is intricate [2].
5. Pick the lightest technology that does the job, and "optimize for the user": performance, accessibility and fallbacks come first [2].
6. A prebuilt checkout is worth more than a form you build, because specialist teams sweat details a single company cannot afford [3].
7. Docs should feel like an application, not a manual. They use your own test key in code samples, show content for your region and features, and have checklists and collapsible parts [4].
8. Content and code should be separate. Authoring should not be software development [4].
9. An API is a contract like a power grid. It should not change its voltage every two years [6].
10. Make an interface serve people and agents without two separate products [9].

## How they worked
- Build a tool to see the problem. For color they built a web app that shows Lab lightness and contrast curves, and even shows "imaginary" colors that cannot exist [1].
- Test with real components and interfaces, not only swatches [1].
- Choose the right tool by cost: CSS transitions first, then CSS animations, then the Web Animations API, then requestAnimationFrame for what the others cannot do [2].
- Use progressive enhancement and feature tests, and load polyfills only for browsers that need them, so nobody is penalized forever [2].
- Run an API review for outgoing changes (a short write-up sent to a mailing list) so the design is right the first time [6].
- Ship Checkout improvements without merchants changing code: "over 20 major releases in the last year" [3].
- For agents, reuse the human UI state and forms, with no agent-only fork, so there is no drift [9].

## What they refused
- Hand-picking colors by trial and error, and simple tints that look dull [1].
- Accessible colors that are "dark and muddy" [1].
- Fragile absolute positioning for background stripes (1px gaps from rounding) [2].
- Bitmap device images where a CSS drawing under 1KB works [2].
- Polyfills for everyone [2].
- Loops and variable assignment in docs markup, to keep content stateless and safe to edit [4].
- Major version prefixes (v1, v2) as the main way to change, because they make upgrades as painful as re-integrating [6].
- Silent upgrades. Accounts are pinned to a version on their first request [6].
- Showing every action to an agent at once [9].

## Decisions to study
- Color: Lab-based scales so each hue has the same contrast at a given level. Text on white passes WCAG, and also on the lightest tint of any hue [1].
- Badge component: moved both the background and text up one level so that all colors stay readable, with no tuning per color [1].
- Connect page: a CSS Grid with a skewed container for stripes, 3D cubes built from DOM elements with computed shading, and a laptop in CSS under 1KB [2].
- Docs platform: moved from a monolith that mixed HTML, Markdown, Ruby and ERB to Markdoc with a schema validator in CI and a VS Code extension that flags errors live [4].
- API versions are dates (for example 2017-05-24). Each version has a small set of changes, written as version-change modules applied backwards in time to the response. Docs and the API reference show warnings by the user's pinned version [6].
- Stripe Apps UI: a drawer view (ContextView) next to the page the user is on, a FocusView with a backdrop for a long task, and a FullPageView with its own URL and tabs. Apps use Stripe's components, not free styling [7].
- Elements: layouts stay fixed, while theme, variables and rules let merchants restyle it. Inputs on mobile should be at least 16px [8].
- Agent checkout: progressive tool disclosure. `submit_payment` is hidden until all fields are valid [9].

## Techniques and numbers
- Contrast: 4.5 for small text and 3.0 for large text (WCAG 2.0 as quoted). In Stripe's scale, two colors are safe for small text if they are 5 levels apart, and for icons and large text if 4 levels apart. At audit time, none of the old default text colors passed for small text except black [1].
- Animation choices: custom cubic-bezier curves held as global variables, not built-in ease-in, ease-out or linear. Animate only transform and opacity, use `will-change`. Duration "in most cases under 500 milliseconds". Reduced motion: `prefers-reduced-motion` stops decorative animations (the post notes Safari only at that time) [2].
- The Express demo animation is about 5KB in all, built on the Web Animations API, and starts when it enters the viewport via Intersection Observer [2].
- Checkout: 25 languages, 10 international payment methods, coupons, tax rates, address auto-complete and mobile wallets [3]. It picks payment methods by the customer's location [3]. The post says full-width keyboard input in Japan is handled [3].
- Markdoc: no loops, no variable assignment. It builds an AST, has per-tag schemas, and runs a validator in CI [4].
- API: first call pins the account to the latest version. A `Stripe-Version` header overrides it per request. Nearly 100 backwards-incompatible upgrades over six years [6].
- Idempotency keys: a repeated request with the same key returns the first response, kept for 24 hours. Queues with a dead-letter box retry failed payments [12].
- Agent test: 60 runs over six models on a fictional shop. With WebMCP: 42 percent fewer tokens, 39 percent faster, 38 percent fewer tool calls. Baseline: 1.8M tokens, 38.83 tool calls, more than 2.5 minutes [9].

## Rules for screen UI (Loupe's reading)
1. Build color from a perceptual model. Check: for each hue, level N has the same measured lightness and contrast.
2. Bake contrast into the scale. Check: a rule such as "5 levels apart for small text" exists and a test enforces it.
3. Test text on the lightest tint too. Check: each text color passes on white and on the palest background tint.
4. Do not let accessibility make color dull. Check: hues stay distinct at the dark end; view them side by side.
5. Prefer CSS and declarative motion first. Check: JS animation is used only where CSS cannot do the job.
6. Stay under 500ms for decorative motion, and shorter for interaction (see emil-kowalski.md). Check: durations audited; reduced motion respected.
7. Replace fragile pixel placement with a grid. Check: no 1px gaps at odd viewport sizes.
8. Load fallbacks only for browsers that need them. Check: the polyfill is feature-tested and lazy.
9. Fix the layout and open the skin. Check: a themeable component keeps structure fixed and exposes variables and a small rule set.
10. Keep inputs at 16px or more on mobile. Check: no iOS zoom on focus.
11. Make retries safe. Check: a repeated submit cannot charge or create twice.
12. Show only the actions that are valid now. Check: submit appears or enables only when the form is complete, for humans and agents.

## Tensions
- Stripe sells the value of its own prebuilt Checkout, so the Checkout post is marketing as well as advice [3]. Customer quotes in it are curated.
- Contrast numbers cite WCAG 2.0. The post checks the ratio only and says plainly that WCAG does not measure how vibrant colors look [1]. (My own note, not from the sources: newer contrast models such as APCA are a debated alternative.)
- 500ms is looser than the 200 to 300ms advice from Rauno and Emil. The Stripe post is about a marketing page, where longer motion is more acceptable [2].
- Stripe Apps limit styling to protect consistency. This conflicts with the freedom Saarinen wants for exploration (see linear-method.md), but it fits a platform where third parties live inside the product [7].
- Brandur's terminal essay argues against animation and whitespace for speed. Stripe's marketing page does the reverse [2][10].
- The 2017 Connect post predates `prefers-reduced-motion` support in most browsers and some APIs it praises (Intersection Observer) are now ordinary. Read it for method, not for browser support.

## Go deeper
- Designing accessible color systems: https://stripe.com/blog/accessible-color-systems
- Connect front-end experience: https://stripe.com/blog/connect-front-end-experience
- How prebuilt checkout pages maximize efficiency: https://stripe.com/blog/checkout
- Markdoc: https://stripe.dev/blog/markdoc
- API versioning: https://stripe.com/blog/api-versioning
- Agent checkout: https://stripe.dev/blog/how-stripe-is-designing-checkout-for-ai-agents
- Stripe Apps design: https://docs.stripe.com/stripe-apps/design

## Sources
1. https://stripe.com/blog/accessible-color-systems (primary; Oct 2019)
2. https://stripe.com/blog/connect-front-end-experience (primary; June 2017)
3. https://stripe.com/blog/checkout (primary; Sept 2020, company blog with marketing aims)
4. https://stripe.dev/blog/markdoc (primary; Sept 2022)
5. https://stripe.dev/blog (primary; index pages skimmed)
6. https://stripe.com/blog/api-versioning (primary; Aug 2017)
7. https://docs.stripe.com/stripe-apps/design (primary; read most of it, the style page only in part)
8. https://docs.stripe.com/elements/appearance-api (primary)
9. https://stripe.dev/blog/how-stripe-is-designing-checkout-for-ai-agents (primary; test numbers are Stripe's own)
10. https://brandur.org/interfaces (primary for Brandur, secondary for Stripe; personal essay)
11. https://press.stripe.com (primary; landing page only)
12. https://stripe.dev/blog/because-nobody-likes-being-charged-twice (primary; idempotency and queues)
Skimmed only: a mental-model post for payments, a post on silent integration errors, a fraud-model post (not about UI). Not read: Stripe Sessions talks, Increment articles, Stripe's design topic page (navigation only), Stripe Press books. Unverified: that these authors still work at Stripe.
