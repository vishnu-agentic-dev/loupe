# Linear and Karri Saarinen: quality as method
Contents: Who, Life and influences, What they believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.

Who: Linear, a software company founded 2019, and its co-founder and CEO Karri Saarinen, a designer. Co-founders: Jori Lallo (CPO) and Tuomas Artman (CTO). Where: California (Saarinen) and a team spread across North America and Europe, 2019 to now. Why they matter for screen UI: they show a product whose speed, density and calm come from written principles and a small team with taste, and they explain these choices in public.

## Life and influences
- Saarinen says he is originally from Finland and lives in California [10]. He was a principal designer at Airbnb before he left in 2019 to start Linear [11]. He also worked at Coinbase [9][13].
- Before Linear, he and Lallo built a company in Y Combinator's Summer 2012 batch. He says he wished he had then understood effective product development [9].
- In 2010 he wrote that products need a "soul", and that great taste in the person in charge gives it. He cites Paul Graham ("Taste for Makers") and John Gruber ("The Auteur Theory of Design") [12].
- In 2012 he wrote about Jiro Ono and said a maker must eat well to make well [12]. In 2026 he used the same sushi test (could I serve a better dinner than Jiro?) against the claim that taste is only consumption [8].
- He cites Christopher Alexander (quality without a name; form fitting context) in 2025 and 2026 [1][7].
- Why he left: he found issue trackers such as Jira badly designed, noisy and hard to read. He wrote a Chrome extension at Airbnb to tone down Jira, and about 100 people there used it [11].
- Linear says more than 50,000 companies use it, including OpenAI, Coinbase and Ramp (company claim) [4]. Its page lists investors such as Accel, Sequoia, and founders of Figma, Stripe and Vercel [4].

## What they believed
1. Quality is a business strategy. Linear says it was profitable in year two and had over 10,000 paying customers in year four with almost no marketing (company claim) [1].
2. Craft is deliberate attention to making something excellent, not because someone checks. AI tries to split judgment and taste from making. Craft cannot be fully outsourced [1].
3. Design is a search, not a production pipeline. Early work needs freedom. Constraints help later, when reality should push back [5].
4. Output is not design. Design means understanding the problem so well that you know what should exist. "The form is there. The fit is not" [7].
5. Tools carry opinions. Linear chooses an opinionated, purpose-built system over generic blocks [6][2].
6. Every feature should earn its place. The cost of building falls, but the cost of carrying does not [3].
7. Don't compete for attention you haven't earned. Structure should be felt, not seen [14].
8. Redesign is needed. Design debt grows and is best paid in larger sweeps every two to three years, and fast [15][16].
9. Speed and simplicity first, then power as teams scale. Say no to busy work [2].
10. Taste is judgment built through experience under constraint. It acts throughout the work, not only at the end as a filter [8].
11. AI needs form. Chat is a weak container. Use a "workbench" of structured UI, and place AI tools on it [13].

## How they worked
- Small teams: 3 to 5 people with good taste over large committees. No handoffs. Whole team iterates toward "right" [1].
- Quality is the north star for each team, with intuition and customers over data. Hire for craft by work trials. Internal-only MVPs. Zero bug policy: fix within 7 days [1].
- Work in cycles (2 weeks is common), small issues, one named owner for each project and issue, short specs, cross-functional design and engineering pairs, and a changelog [2].
- Redesign: Saarinen explored alone in Figma, drawing a full set of screens each day, hundreds in all. He called it a "concept" so that people would say yes, like a concept car [15][16].
- Stress tests before build on three areas: environment (Electron app in macOS, Windows, browser), appearance (light, dark, custom themes), hierarchy (list, board, split views) [16].
- Feature flags and a dev toolbar to compare old and new UI in one click. In 2026 they used Claude Code to build a colour tool inside that toolbar in hours [14].
- Ship in public with frequent launches rather than one big launch [9].

## What they refused
- Metrics and A/B tests in place of judgment. "Does it convert?" instead of "Does this feel right?" [1].
- Big flexible tools that let every team invent its own workflow, which brings chaos at scale [2].
- Invented terms. "Projects should be called projects" [2].
- Large pull requests and big design changes. Measure progress with real work [2].
- The "unification" of design and code into one medium. Code is a medium of commitment and can narrow what a designer dares to try [5].
- Atomic blocks as the base of a system. At Airbnb he judged that reusable atoms get used in many ways and lead to disjointed molecules, and he wanted components as living, evolving parts [17]. See brad-frost.md.
- Bright side bars, many icons and many separators. The 2026 refresh dimmed the sidebar, shrank icons and softened borders [14].
- Incremental redesign, one view at a time. Saarinen argues that the experience is holistic and visual, so piecemeal updates leave it disjointed [15].

## Decisions to study
- Contextual menu safe area (2020, Andreas Eldh): draw a triangle from the cursor to the submenu so the pointer can take the diagonal path. Reasoning: the shortest path is Euclidean, not the "upside down L" Manhattan path, and people use these menus hundreds of times a day [18].
- Theme generation in LCH colour (uniform lightness) instead of HSL: 98 variables reduced to three: base colour, accent, contrast. A contrast variable makes accessible high-contrast themes automatic [16].
- The 2024 redesign took about six weeks with a small team, a kickoff offsite, daily design and engineering handoff in pairs, and a feature flag for internal testing [16].
- The 2026 refresh (Aufmann and Heckel): warmer, less saturated grey, dimmer sidebar, compact tabs, fewer borders. They say that if most people do not notice, it is a good sign [14].
- Navigation was dropped from the 2024 scope to avoid engineering risk and a change to behaviour. Saarinen chose a visual redesign only [16].

## Techniques and numbers
- 2-week cycles, unfinished items roll over; projects of 1 to 3 weeks for 1 to 3 people in the early stage; weekly cycles in the first months (Monday plan, Friday review) [9][2].
- Zero bug policy: 7 days. Team size 3 to 5 [1].
- Redesign: normally 5 to 7 people for the job, done by a small team in about 6 weeks. Hundreds of concept screens [16].
- Design debt payment every 2 to 3 years if the product evolves fast [15].
- Colour: LCH, three inputs (base, accent, contrast), 98 derived variables, elevation tied to surface lightness [16].
- Context menu: triangle between cursor and submenu, built in a React component that reads the submenu's bounding box and the mouse position [18].
- Airbnb design language principles (2016): Unified, Universal, Iconic, Conversational. First a "foundation" of type, colour, icons, spacing and IA, then components [17].
- Interface features: keyboard shortcuts for almost every action (C to create an issue), a command menu on Cmd+K, a context menu that teaches shortcuts [18].

## Rules for screen UI (Loupe's reading)
1. Give each element only the attention it has earned. Check: in a screenshot, the work area is the brightest and loudest part; navigation recedes.
2. Make structure felt, not seen. Check: count borders and separators; each one has a reason, and none is full contrast without need.
3. Shrink the icon set. Check: icons only where they speed recognition; no decorative coloured backgrounds.
4. Build from a few inputs. Check: a theme can be rebuilt from base, accent and contrast, and contrast has a high-contrast setting.
5. Use perceptually uniform colour for generated themes. Check: swapping hues keeps equal lightness for equal steps.
6. Protect the diagonal. Check: moving the pointer straight to a submenu item never closes it.
7. Teach shortcuts inside the menus. Check: each menu item shows its key.
8. Name things plainly. Check: no invented terms for common objects.
9. Make every feature earn its place. Check: each addition has a written reason, an owner and a way to remove it.
10. Fix bugs fast and count them. Check: a bug older than 7 days is an exception that someone owns.
11. Run a UI stress test before build. Check: the direction is tried on every view type and on each platform before code starts.
12. Pay design debt on a schedule. Check: the team has a dated plan to rebalance the whole product, not just new screens.

## Tensions
- Quality-as-method claims come from the company and its founder. The numbers (profit in year two, 10,000 customers, zero marketing) are not independently checked here [1].
- "Intuition over data" fits a small team with known taste. It is hard to copy in a large company, and Saarinen says the answer is small teams [1].
- He argues against atoms (Airbnb essay) and against generic primitives (2025 essay), but Linear's own system uses tokens and a theme generator, which is a system of inputs [6][16][17]. The difference is opinionated, purpose-built parts, not a minimal set.
- "Unification is a risk" [5] sits against design-engineer writing that says designers should code (see rauno-freiberg.md and emil-kowalski.md). Saarinen says some designers should code, but he wants a protected exploration phase.
- Brad Frost's method asks for an inventory and shared parts. Saarinen starts from a concept and a bold reset (see brad-frost.md).
- The 2024 UI work added density. The 2026 refresh pulled attention back. Both claim "calm", which shows that calm is a repeating job, not a state.

## Go deeper
- The Linear Method: https://linear.app/method . Principles and practices in short form.
- Why is quality so rare? https://linear.app/now/why-is-quality-so-rare . The Config 2025 keynote.
- How we redesigned the Linear UI (part II): https://linear.app/now/how-we-redesigned-the-linear-ui
- A calmer interface for a product in motion (2026): https://linear.app/now/behind-the-latest-design-refresh
- Invisible details, building contextual menus: https://linear.app/now/invisible-details
- Karri Saarinen's notes: https://karrisaarinen.com

## Sources
1. https://linear.app/now/why-is-quality-so-rare (primary; May 2025)
2. https://linear.app/method/introduction (primary; principles and practices)
3. https://karrisaarinen.com/posts/every-feature-should-earn-its-place/ (primary; "Every feature should earn its place", April 2026)
4. https://linear.app/about (primary; company claims)
5. https://karrisaarinen.com/posts/design-is-a-search/ (primary; "Design is a search", Dec 2025)
6. https://karrisaarinen.com/posts/part-2-design-is-a-search-for-the-opinions/ (primary; "Part 2: Design is a search for the opinions", Dec 2025)
7. https://linear.app/now/output-isn-t-design (primary; April 2026)
8. https://karrisaarinen.com/posts/against-against-taste/ (primary; "Against Against Taste", Feb 2026)
9. https://karrisaarinen.com/posts/building-at-the-early-stage/ (primary; "Building at the early stage", Jan 2021)
10. https://karrisaarinen.com/ (primary; about text on the index page)
11. https://karrisaarinen.com/posts/starting-linear-app/ (primary; "Starting Linear", April 2019)
12. https://karrisaarinen.com/posts/soul/ and https://karrisaarinen.com/jiro/ (primary; "Your Product Needs a Soul", 2010, and "Jiro's Dream", 2012)
13. https://karrisaarinen.com/posts/design-for-the-ai-age/ (primary; "Design for the AI age", April 2025)
14. https://linear.app/now/behind-the-latest-design-refresh (primary; Aufmann and Heckel, March 2026)
15. https://linear.app/now/a-design-reset (primary; March 2024)
16. https://linear.app/now/how-we-redesigned-the-linear-ui (primary; March 2024)
17. https://karrisaarinen.com/posts/building-airbnb-design-system/ (primary; "Building the Airbnb design system", 2016, first published on the Airbnb design blog)
18. https://linear.app/now/invisible-details (primary; Andreas Eldh, Sept 2020)
Also read in part: other Linear "Now" posts on agents and loops (2026), the Linear Method contents page. Not read: Linear's quality interview series, Config talk video, Linear's changelog.
