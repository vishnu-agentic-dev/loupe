# Shopify Polaris and the Atlassian Design System
What it is: two design systems for work software. Polaris is Shopify's, for the merchant admin and third-party apps. The Atlassian Design System (ADS) is for Jira, Confluence and other Atlassian apps. Where: Canada and USA (Shopify, Ottawa), Australia and USA (Atlassian, Sydney). Polaris from 2017, ADS from about 2016 (dates unverified). Why it matters for screen UI: both put content, tone and error messages on the same level as colour and spacing. They are practical examples of calm, plain, task-first design.

Contents: What it is, History, What they believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.

## What it is
- Polaris: values, a "pro" design language, layout, colour roles, depth, type, motion, sound, content rules and web components. The docs have moved: polaris.shopify.com now points to shopify.dev, and the older design pages live in the public GitHub repository [1][16].
- ADS: tokens, foundations (accessibility, content, spacing, grid, colour, typography, iconography, elevation, motion, radius) and components [20]. (A mention of "Rovo UI for AI" in an earlier draft was not on the page read, so it was cut.)
- Shared idea: the system is a floor. Teams add what the problem needs above it [13][20].

## History
- Polaris began as Shopify's internal style guide and was opened to app developers (unverified). Today it is built on web components and is tied to the "Built for Shopify" quality programme [16].
- Shopify admin apps run inside the admin, so third-party apps must look and behave like it. "Merchant workflows often cross between apps and native pages" [16].
- ADS is used inside Atlassian and by Marketplace partners. It is built by developers, designers and content designers together [20].
- Atlassian's voice (bold, optimistic, practical with a wink) came from its brand. The UI guide adds how to turn each trait up or down [21].
- Detailed founding history for both systems: unverified (no founder interviews were found).

## What they believed
1. Care for the user comes first. Polaris values: Considerate, Empowering, Crafted, Efficient, Trustworthy, Familiar [1].
2. Delight comes from how well a tool works, "not with extra decoration or flair" [1].
3. Combine "the power of professional tools with the simplicity of consumer products" [1].
4. Words are design. "Each word and every period adds noise", so weigh every word [2].
5. Use friction on purpose. Add it to important decisions, then let users get back to work [1].
6. Polaris is "the floor, not the ceiling". Zoom out, explore on blank paper, then calibrate to the system [13].
7. ADS values: foundational, harmonious, empowering. It avoids "consistency for the sake of consistency" and "infinite flexibility" [20].
8. Tone is flexible, voice is not. Voice stays the same, tone changes with the user's situation [18][21].
9. Bad messaging can be the reason people leave an app. Good messaging is rarely the reason they stay [22].
10. Accessible design is better for everyone [28].
11. Content has "one home and many doors". Do not copy it. Link to it where the user may need it, and use progressive disclosure to avoid overload [12].
12. Show what an element can do before the user acts. Use explicit labels, hover or focus cues, and greyed states [15].

## How they worked
- Polaris process: zoom out to the whole admin, explore freely without the UI kit, then calibrate. Example: six different tag components were merged after a team looked at the whole product [13].
- Content is checked by reading aloud: "Does it sound like something a human would say? Ship it." [2]
- Tone is set by asking about the user's state: "What is the emotional state of the user ... and where are they on their journey?" [21]. Polaris adds a caution: you never know the merchant's mood, so do not tell them how to feel [18].
- Reduce reading level. Aim for US grade 7 and test with a readability tool [2][17].
- Components carry the accessibility work, so each team does not repeat it [11][28].
- Use a Jenga test for text: take away words until it falls over [2].

## What they refused
- Extra copy added to fill space (for example "Add a note..." with a trailing ellipsis) [18].
- Scary error words ("bad request", "fatal", "invalid") and raw error codes [3][18].
- Over-promising ("could double your sales") and bossy rules ("You need at least 10 products") [18].
- Celebrating by default. "Congrats!" may annoy a merchant after a long task [18].
- Dividers inside cards. Lines are for data and index tables only. Use surface colour for other groups [6].
- Several signals in one row. One severity signal per table row [19].
- Pronoun "we" in app text, apart from rare cases where a person acts for the user [3][17].
- Articles in buttons and labels: "Create password", not "Create a password" [23].
- "e.g.", "i.e.", "etc." and "&" in UI text. They do not localise well and confuse assistive tools [23].

## Decisions to study
- Weigh every word: "+" not "+ Add". Could this header, subcopy and button just be a button? [2] Lesson: delete text, and use a known icon when it is safe.
- Error message anatomy. Do: "To save this product, make 2 changes: Enter title, Add weight." Don't: "There are 2 errors on this page. Invalid title" [3]. Lesson: state the effect, then the fix, next to the field.
- The "pro" design language. Colour means one thing (red danger, green go), and icons are well-known [4]. Lesson: a dense tool can still be calm if each signal has one meaning.
- Density rule. Do not suddenly change density inside one action component [5]. Use surface colour instead of lines to divide a dense component [5].
- Depth, sparingly. Use shadow and bevel for key interactions only. A pressed element gets darker, a raised one lighter [7]. Lesson: depth is a state cue.
- Nested radius. An inner surface gets a smaller radius than its parent [6]. Lesson: nested shapes look made when their curves relate.
- Atlassian's message ladder. Banner only for critical system warnings. Flag for light confirmation. Inline or section message for local problems. Modal for a short task. Spotlight to teach [22]. Lesson: match the weight of the message to its urgency.
- "Practical, with a wink". The wink is for marketing; in UI it needs care and is often not right [21]. Lesson: charm is rationed.

## Techniques and numbers
- Polaris spacing grid: 4px. Line heights are multiples of 4px [19][9].
- Atlassian spacing: base unit 8px, scale 0 to 80px. Tokens: space.050 = 4px, space.075 = 6px, space.100 = 8px, space.150 = 12px, space.200 = 16px, space.250 = 20px [24].
- Reading level: US grade 7 [2][17].
- Elevation (ADS): four levels: sunken, default, raised, overlay. In dark mode a higher level has a lighter surface, and shadows still help [26].
- Motion (ADS): interactions 50 to 150ms; transitions 150 to 400ms. Dropdown enter 150ms, modal enter 250ms. Bigger elements take longer [27].
- ADS easing: ease-out bold cubic-bezier(0, 0.4, 0, 1) for entering panels and flags; ease-in-out bold (0.4, 0, 0, 1) for scale and reposition; ease-in practical (0.6, 0, 0.8, 0.6) for exits; ease-out practical (0.4, 1, 0.6, 1) for popups and hover fades [27].
- ADS motion principles: human, clarity, accessible, performant. Honour reduced-motion settings [27]. (Motion tokens are in early access.)
- Polaris motion principles: purposeful, responsive. A tick mark that mimics drawing is feedback [10].
- Polaris colour roles: background, surface, fill with "on-fill" text. Fills are small and the most vivid. Do not use a fill for a large surface [8].
- Polaris cards: at most one primary action in a card. Avoid primary buttons in tables [19].
- Polaris focus rules: never move focus without the user's action, except to interrupt a blocked task. After a failed submit, move focus to the error [11].
- Sound: only when it carries information. Always offer a way to turn it off [14].
- Capitalisation (ADS): sentence case in titles, menus, labels and buttons [23].
- ADS type principles: optimise for readability, create visual harmony, contextualise for different users. Type styles are tokens with size, line height and family [25].

## Rules for screen UI (Loupe's reading)
1. Weigh every word. Check: for each label, ask "could this be an icon or nothing?" Remove the words that fail.
2. Write errors as effect plus fix, beside the field. Check: no error says "invalid" or shows a code; each one names what to change.
3. Match the message type to urgency. Check: banners appear only for data loss or system failure; confirmations are light and fade.
4. Keep one voice and change tone with context. Check: the same words name the same thing everywhere; error text is more direct than onboarding text.
5. Do not tell users how to feel, and do not overpromise. Check: no "Congrats!" or "Don't worry" on routine steps (confirm with the plain fact, "Product saved"), and no numbers or rules in help text that the system cannot guarantee.
6. Use one primary action per container. Check: count filled buttons in each card or panel.
7. One signal per row or item. Check: each list item shows at most one status badge.
8. Separate with surface or space before lines. Check: dividers exist only in data tables.
9. Keep density even inside one component. Check: spacing tokens inside one component come from the same density level.
10. Use shadow for state, not decoration. Check: shadows appear only on raised or active things, with the same style for same roles.
11. Do not move keyboard focus uninvited. Check: after any async update, focus stays where the user was, unless an error needs attention.
12. Make audio optional. Check: every sound has a mute option and a visual twin.

## Tensions
- Calm and friendly. Polaris says "business casual" and plain-spoken, "not too playful" [18]. Atlassian says bold, optimistic and a wink [21]. For a calm minimal user, Polaris is the better model; Atlassian's wink must be used with care, and its own guide says so.
- Rams ("as little design as possible") fits Polaris's content rules. Polaris also allows bevels and shadows [7]. A minimal taste may drop the bevel and keep the rest.
- Consistency versus invention. Both say the system is the base. Polaris also says explore without the kit first [13]. Atlassian warns against "infinite flexibility" [20]. The two are compatible when exploration is a step, not the output.
- Work tools versus personal apps. Their density and table-heavy patterns suit admin screens, not a glanceable display. The content rules transfer well; the layouts do not.
- Evidence. Both give rules without published test data in the pages read. Treat them as strong practice, not research.

## Go deeper
- Polaris experience values (GitHub, source of the old polaris.shopify.com page). https://github.com/Shopify/polaris/blob/main/polaris.shopify.com/content/foundations/experience-values.mdx
- Polaris content fundamentals and error messages (same repo, content folder). https://github.com/Shopify/polaris/tree/main/polaris.shopify.com/content/content
- Shopify App Design Guidelines. https://shopify.dev/docs/apps/design
- Atlassian voice and tone, and designing messages. https://atlassian.design/foundations/content/voice-tone
- Atlassian Design System, About. https://atlassian.design/get-started/about-atlassian-design-system

## Sources
1. https://raw.githubusercontent.com/Shopify/polaris/main/polaris.shopify.com/content/foundations/experience-values.mdx (primary)
2. https://raw.githubusercontent.com/Shopify/polaris/main/polaris.shopify.com/content/content/fundamentals.mdx (primary)
3. https://raw.githubusercontent.com/Shopify/polaris/main/polaris.shopify.com/content/content/error-messages.mdx (primary)
4. https://raw.githubusercontent.com/Shopify/polaris/main/polaris.shopify.com/content/design/pro-design-language.mdx (primary)
5. https://raw.githubusercontent.com/Shopify/polaris/main/polaris.shopify.com/content/design/layout/density.mdx (primary)
6. https://raw.githubusercontent.com/Shopify/polaris/main/polaris.shopify.com/content/design/layout/spacial-organization.mdx (primary)
7. https://raw.githubusercontent.com/Shopify/polaris/main/polaris.shopify.com/content/design/depth/creating-depth.mdx (primary)
8. https://raw.githubusercontent.com/Shopify/polaris/main/polaris.shopify.com/content/design/colors/using-color.mdx (primary)
9. https://raw.githubusercontent.com/Shopify/polaris/main/polaris.shopify.com/content/design/typography/using-type.mdx (primary)
10. https://raw.githubusercontent.com/Shopify/polaris/main/polaris.shopify.com/content/design/motion/index.mdx and using-motion.mdx (primary)
11. https://raw.githubusercontent.com/Shopify/polaris/main/polaris.shopify.com/content/foundations/accessibility.mdx (primary)
12. https://raw.githubusercontent.com/Shopify/polaris/main/polaris.shopify.com/content/foundations/information-architecture.mdx (primary; one home, many doors; progressive disclosure)
13. https://raw.githubusercontent.com/Shopify/polaris/main/polaris.shopify.com/content/getting-started/designing-with-a-system.mdx (primary)
14. https://raw.githubusercontent.com/Shopify/polaris/main/polaris.shopify.com/content/design/sounds.mdx (primary)
15. https://raw.githubusercontent.com/Shopify/polaris/main/polaris.shopify.com/content/design/interaction-states.mdx (primary)
16. https://shopify.dev/docs/apps/design (primary)
17. https://shopify.dev/docs/apps/design/content (primary)
18. https://shopify.dev/docs/apps/design/content/voice-and-tone (primary)
19. https://shopify.dev/docs/apps/design/layout (primary)
20. https://atlassian.design/get-started/about-atlassian-design-system (primary)
21. https://atlassian.design/foundations/content/voice-tone (primary)
22. https://atlassian.design/foundations/content/designing-messages (primary)
23. https://atlassian.design/foundations/content/language-and-grammar (primary)
24. https://atlassian.design/foundations/spacing (primary)
25. https://atlassian.design/foundations/typography (primary)
26. https://atlassian.design/foundations/elevation (primary)
27. https://atlassian.design/foundations/motion (primary)
28. https://atlassian.design/foundations/accessibility (primary)

Thin: no interviews with the people who built these systems were found, so the "why" comes only from the systems' own pages. Atlassian's older Design Guidelines and Shopify's older principles pages were not read. Item 10 groups two pages.
