# Government and public-service design

Covers:
- `govuk-design-principles.md` (strong): the 11 principles, the 14-point Service Standard and the Design System, with many numbers and patterns read in full from gov.uk pages.
- `sarah-winters.md` (medium): content design as a role, from GDS posts, the style guide and her company's posts. Her book was not read. Published at GDS as Sarah Richards (link between the names inferred).
- `lou-downe.md` (medium to thin): the 15 principles of a good service, the scale and design for crisis, from Lou's own site and the Service Standard. The book text was not read.
- `uswds-usds.md` (medium to strong): the 13-play Playbook and the USWDS principles, spacing, colour and type rules. The 2025 to 2026 events come from Wikipedia and are flagged as contested.
- `code-for-america.md` (medium): Pahlka's TED talk and essays, plus Code for America's results. The book Recoding America was not read (publisher and interviews blocked).
- `digital-public-infrastructure.md` (thin to medium): India Stack, UPI, Aadhaar, DigiLocker, and Estonia. NPCI, UIDAI and DigiLocker sites could not be fetched. Many figures come from Wikipedia and promotional pages. Interface detail is thin.

## Ideas the field shares
1. Start with user needs, not the organisation's needs. GDS principle 1, USWDS "start with real user needs", Downe principle 5 (agnostic of organisational structure).
2. Design the whole service, not the web page. Downe, GDS Service Standard ("solve a whole problem"), Pahlka (the work after the screen decides the result).
3. Plain language is a design material. Richards/Winters ("understand, remember, act"), GOV.UK style guide, and USWDS plain-language guidance (the plain-language guide landing page only).
4. Accessibility is a base condition, not a late feature. GOV.UK (focus state, WCAG 2.2), USWDS (Section 508, contrast grades), Downe (principle on inclusion).
5. Build small, ship, learn, repeat. GDS "iterate, then iterate again", Playbook play on agile, Pahlka's "product, not project".
6. Design for the common case first, then the edge. Winters (the 10-second VAT visit), Service Standard (assisted digital for the rest).
7. Share the parts. GOV.UK Design System, USWDS tokens and components, X-Road, UPI rails: build once, reuse in many places.
8. Ask for data once and re-use it. Estonia once-only, Aadhaar e-KYC, and CfA's "ask once" fix (Pahlka's file).
9. Show who has what. Estonia's access log, UPI Circle limits, consent artefacts in India's data layer, USWDS "earn trust" checks.
10. Measure the outcome and the cost of failure. Downe's call-cost study (53% of calls were people checking how), CfA's minutes-to-apply, e-Estonia's "time not spent with the state".
11. Make good defaults for people who are tired, stressed or in crisis. Downe's design-for-crisis principles, GOV.UK one-question pages, UPI's few-step payment.
12. Open work and open code. GDS blog culture, USWDS and the Design System are public, India Stack and X-Road are open (with the caveat that critics doubt India's claim).

## Main disagreements
- One look or many apps. GOV.UK and USWDS enforce one visual language so that people trust the state. UPI lets many apps look different on shared rails. Estonia tries to make the screen vanish.
- Central or decentralised data. Aadhaar holds one national database. Estonia says data stays in each registry, joined by an exchange layer and an access log.
- Design-led or operating-model-led. GDS and Downe say better design of services fixes outcomes. Pahlka says design is not enough: rules, budgets and procurement decide, and a good screen on a bad rule fails.
- Instant or reversible. UPI makes payments fast and final. Government forms (GOV.UK) include check-answers and edit steps. Fraud and error pay the price of speed.
- Validate when. GOV.UK says validate on submit. Common web advice is to check as people type. The field does not use the advice that was standard in commercial UX.
- Is "inclusion" measured by reach or by who fails? India reports reach (1.3 billion numbers, 17% to about 80% accounts). Critics report who is cut off (failure rates, ration denials). Both are true.
- Delight. Commercial design (and the canon) values delight and brand. GOV.UK and USWDS ask for calm, plain and no brand expression, and say so.
- Promotion. Several sources here (e-Estonia, India Stack, CDL) sell the thing they describe. Weigh the numbers.

## The 10 strongest rules for screen UI
1. One question per screen for a form. Check: each screen has one heading that is the question, one input group, one primary button. (GOV.UK)
2. Write errors as instructions in the user's words, in the same text at the field and at the top. Check: starts with a verb, no "invalid", "please" or "oops"; focus moves to the summary. (GOV.UK)
3. Never clear input on error and never reject for a trivial mismatch. Check: type "O'Brien", " 12-34 ", a middle initial; each gets a "confirm this" step, not a denial. (GOV.UK, CfA)
4. Say time, cost and what you need before step one. Check: the start screen answers how long, how much, what do I need. (GOV.UK, Downe principle 4)
5. No dead ends and no cold hand-offs. Check: every "no" and every biometric or ID failure leads to a next step, a human or an alternate route. (GOV.UK, India critique)
6. Plain text at 16px or more with lines of 45 to 90 characters. Check: measure at 320px and 1280px. (USWDS)
7. Take every size, space and colour from tokens, and choose colour pairs by contrast grade. Check: no raw hex or pixel values outside the token file; each pair at 4.5:1 (3:1 for large text). (USWDS, GOV.UK)
8. Make the task work on the weakest channel. Check: the main task can be done by SMS, voice or offline with the stated limits shown. (UPI 123PAY, Lite)
9. Give one place to see, limit and revoke what others can do with your data or money. Check: a list of who has access, each with a revoke action, within two taps. (India consent, Estonia log, UPI Circle)
10. Do not ask for what the system already holds, and time the whole task. Check: pre-filled or skipped fields; the full time for a first-time user on a phone is tracked and has a target. (Estonia, CfA)

## Techniques and numbers worth adopting
- GOV.UK scales: spacing 0, 5, 10, 15, 20, 25, 30, 40, 50, 60 px; type 80, 48, 36, 27, 24, 19, 16 px; body 19px on 25px lines; all line heights multiples of 5px. Focus: yellow fill with thick black underline.
- USWDS: 8px spacing tokens; 16px minimum body; measure 45 to 90 characters (66 target); line height at least 1.5; contrast grades with a gap of 40 for large text, 50 for AA, 70 for AAA.
- Helper text: stop at 3 lines (GOV.UK).
- Error message formula (GOV.UK): name the field, say what to do, same text in two places, read it aloud.
- Service Standard: 14 points. Downe: 15 principles, each scored 0 to 4 on the Good Services Scale.
- Downe's cost study: 80% of central government spend is on services; up to 60% of that goes on calls and casework; 53% of calls are people checking how to do a thing.
- Job story: "When [situation], I want [action], so I can [goal]." (Winters)
- CfA: time to apply is a product metric (Minnesota reported 70 minutes cut to 11).
- UPI: a client may check payment status at most 3 times, 90 seconds apart, and the platform must enforce it (the April 2025 outage lesson).
- UPI Lite offline caps (₹500 per payment; ₹2,000 wallet, later reported ₹5,000) as a model of showing limits.
- Pahlka's laws: Byrne (10% of the cost gives 85% of the function), Whong (a replacement system always arrives in 18 to 24 months).

## What is new compared with the canon
- The unit of design moves up from the object and the screen to the service, the law behind it and the staff who run it. The canon says little about this. Downe and Pahlka make it the main point.
- Plain language and the common case become measurable craft. Winters adds rules, tests and a job title. Nielsen and Krug are the nearest in the canon, but this field turned them into law-backed standards.
- Standards and checklists are design tools. A written Service Standard, a Playbook and a design system with named tokens replace taste with something a team can audit. Rams' "as little design as possible" appears here as policy.
- Accessibility sits next to beauty as a hard limit, with numbers (contrast grades, focus states). The canon mentions colour-not-alone but does not go this far.
- Exclusion ethics. The canon asks "is it good for the user". This field asks "who is left out, and what does the state owe them". The India critiques are the clearest case: a design can scale to 1.3 billion and still deny some people food.
- Infrastructure as design. UPI and X-Road show that one protocol choice (a handle, one API, an access log) shapes millions of screens.
- Where it disagrees with the canon: it puts validation at submit, against common web advice; it prefers plain over delight and no brand voice; it avoids hidden controls and gestures; it prefers familiar patterns over new ones for trust. It does not offer a theory of beauty. Treat it as a floor for quality, not a source of style.
- For calm product UI (apps, voice apps, glanceable displays): take the one-thing-per-screen rule, the error formula, token scales, the weakest-channel rule and visible limits. Do not copy the visual identity.

## Best sources to go deeper
- GOV.UK Design Principles and Service Manual: https://www.gov.uk/guidance/government-design-principles and https://www.gov.uk/service-manual
- GOV.UK Design System: https://design-system.service.gov.uk/
- Digital Services Playbook: https://playbook.cio.gov/
- USWDS: https://designsystem.digital.gov/
- Lou Downe, Good Services (book) and the 15 principles: https://www.loudowne.com/ (site) and the book from BIS Publishers
- Sarah Winters, Content Design (book) and GDS blog posts on content design
- Jennifer Pahlka, Recoding America (book) and the Eating Policy essays (https://www.eatingpolicy.com/)
- Pahlka, TED2012: https://www.ted.com/talks/jennifer_pahlka_coding_a_better_government
- India Stack: https://indiastack.org/ and NPCI's UPI pages (not read here)
- e-Estonia: https://e-estonia.com/ (promotional; read with care)
