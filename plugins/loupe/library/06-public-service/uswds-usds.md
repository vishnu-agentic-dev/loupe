# The U.S. Web Design System and the U.S. Digital Service playbook
Contents: What it is, History, What they believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.

What it is: two linked US federal efforts. The Digital Services Playbook (2014) is 13 "plays" for building public digital services. The U.S. Web Design System (USWDS, 2015) is the shared style guide, tokens and components for federal websites. Where: United States, 2013 to now. Why it matters for screen UI: USWDS gives exact, checkable numbers for type, spacing, colour contrast and buttons, and the playbook gives the process around them.

## History
- Oct 2013: HealthCare.gov launched and failed under load. A rescue effort, with engineers such as Mikey Dickerson (a former Google engineer), helped fix it. This pushed the idea of a standing digital team [9].
- Jennifer Pahlka (Code for America founder) visited the UK's GDS, then served as US deputy CTO from June 2013 to June 2014 and helped found the US Digital Service (USDS) [9].
- 18F, a digital agency inside the General Services Administration (GSA), was announced 19 March 2014. USDS launched 11 Aug 2014, with Mikey Dickerson, who worked on the HealthCare.gov rescue, as first head [9][10].
- 2014: the Digital Services Playbook. 2015: the "U.S. Web Design Standards" (later USWDS) by 18F and USDS, guided by an advisory board from CFPB, FDA, VA, SSA, Education, IRS and GSA [1][3].
- Dec 2018: the 21st Century IDEA Act required federal public sites to have a consistent look, be mobile friendly and accessible. USWDS principles are written to match it [2][10].
- 2019: USWDS 2.0 with its own typeface, Public Sans. 2022: version 3.0 with Sass [10][12]. Sept 2023: 94 agencies, 160 websites, about 1.1 billion page views (as reported) [10].
- 2025: USDS was renamed the U.S. DOGE Service (20 Jan). Staff were dismissed in Feb, and 21 of 65 remaining resigned on 25 Feb. 18F was eliminated on 1 March [9][11]. In Sept 2026 USWDS leadership changed and the new team planned AI-based accessibility testing. About 200 technologists began an independent copy of the system (as reported; recent and contested) [10]. The playbook page I read is headed "from the U.S. DOGE Service" [1].

## What they believed
USWDS design principles [2]:
1. Start with real user needs. Test your own assumptions with real people.
2. Earn trust. "Trust has to be earned every time." Be reliable, consistent and honest, and a good steward of data, resources and time.
3. Embrace accessibility. Treat legal rules as a start. "Design generously" and see the rules as design constraints that help all users.
4. Promote continuity. A consistent experience across services, time, agencies and devices. "Consistency is not necessarily conformity."
5. Listen. Measure how well it works at every stage. Continuous feedback gives continuous improvement.

Playbook [1]: understand what people need; address the whole experience; make it simple and intuitive; build with agile practice; structure budgets and contracts for delivery; one accountable leader; experienced teams; modern stack; flexible hosting; automate testing; reusable security and privacy; use data; default to open.

USDS values (2016): hire and empower great people; find the truth, tell the truth; optimise for results, not optics; go where the work is; create momentum; design with users, not for them [4].

## How they worked
- Ship a first working version in no more than three months, then release improvements several times a month [1].
- Keep teams small, close to the business owner, with one product owner who has authority and is accountable for how well the service meets user needs [1].
- Add a contracting officer to the team when vendors build, and write contracts for frequent deliverables [1].
- Research first: spend time with current and prospective users early, use prototypes, test in the field, document and share findings [1][2].
- Build the design system from many agencies' needs, publish it open source, and ask agencies to use tokens, not custom values [3][6].

## What they refused
- Big-bang projects delivered late. The playbook opens by saying too many projects "do not work well, are delivered late, or are over budget" [1].
- Constraints of silos deciding the design: "The needs of people, not constraints of government structures or silos, should inform technical and design decisions" [1].
- Custom colours and one-off styles. USWDS asks teams to use its tokens and avoid custom colours [6].
- Fake buttons. "Avoid using div or img tags to create buttons" [7].
- Treating accessibility as a late checklist. USWDS says to build it into every decision, and that no system is ever "100% accessible", so teams must test their own work [8].
- Relying on colour alone, and on pure black text on pure white. USWDS says avoiding pure black on white helps people with dyslexia, light sensitivity and autism [6].
- Helvetica as a default voice. The team called Public Sans "simple, neutral, and isn't Helvetica" (as quoted in a Vice article) [12].

## Decisions to study
- The banner component. A small bar says "an official website of the United States government", to establish trust before the page loads [2].
- Colour grades. Every colour family has grades 5 to 90 on a lightness scale, with grade 50 passing contrast against both white and black. You choose pairs by the grade gap (the "magic number"), not by a contrast tool at the end [6].
- Public Sans. Built from Libre Franklin with rounded terminals removed, for a sharper institutional tone, 9 weights, open licence. It was a test of USWDS's font-normalisation feature, so type hierarchy stays steady if a team swaps typeface [12].
- Principles that match a law (IDEA Act), so a designer can cite a statute in a design review [2][10].
- Disabled controls. USWDS says explain why an action is unavailable and how to make it available. A native disabled button leaves the tab order, but aria-disabled keeps it, and the app must block the action [7].

## Techniques and numbers
- Body text at least 16px. Measure (line length) 45 to 90 characters, 66 as a target for long text. Line height at least 1.5 for long text, 1 to 1.35 for short headings. At least 0.5em between list items [5].
- Spacing tokens are multiples of 8px, with extra tokens for 2px, 4px and 12px [13].
- Contrast: 4.5:1 for most text and 3:1 for large text (19px and up bold, 24px and up regular). Grade gap 40+ passes AA large, 50+ passes AA, 70+ passes AAA [6].
- About 8% of men and 0.5% of women have colour insensitivity (4.5% of the population, quoted from NIH). USWDS says a 4.5% share of 1.4 billion page views is about 60 million [6].
- Buttons: sentence case, a short verb first ("File a complaint", not "Complaint filing"), one distinctive primary action, avoid many buttons on a page. Use standard buttons for steps that go to a next page and outline buttons for actions on the current page [7].
- Accessibility baseline: Section 508 and WCAG 2.0 AA, with USWDS aiming for WCAG 2.1 AA and WCAG 2.2 where it can. It reported on 44 components in March 2025 using a VPAT [8].
- Playbook measurement: monitor response time, latency, throughput and error rates, and watch median, 95th and 98th percentile [1].
- The "Earn trust" checklist asks: can users undo actions or edit data they entered? Review content at least twice a year. Fix broken links [2].
- Multi-step processes: tell people where they are in each step and let them exit and come back later [1][2].

## Rules for screen UI (Loupe's reading)
1. Mark the service as official or trusted on every entry point. Check: a visible identity line on first screen and in e-mail.
2. Use tokens only. Check: grep the CSS for raw colour or pixel values outside the token file.
3. Pick text and background pairs by lightness grade. Check: each pair has a documented contrast ratio of at least 4.5:1 (3:1 for large text).
4. Keep body text at 16px or more and lines at 45 to 90 characters. Check: measure on a 320px and a 1280px screen.
5. Give a long paragraph a line height of at least 1.5. Check: computed style on body text.
6. Lead button labels with a verb, in sentence case. Check: no label is a noun phrase or in title case.
7. One primary action per view. Check: only one button has the strongest style.
8. Real buttons and links for actions. Check: no clickable div; Enter and Space work as expected.
9. Disabled controls explain themselves. Check: next to each disabled action is a line saying how to enable it.
10. Always show progress in a multi-step task, and save state to resume. Check: close the tab at step 3, return, and land at step 3.
11. Let users undo or edit what they entered. Check: every submitted value has an edit path.
12. Do not rely on automation alone for accessibility. Check: a manual keyboard and screen reader pass is on the release list (critics say only about 30% of tests can be automated, as reported) [10].

## Tensions
- Single owner versus shared rules. The playbook asks for one accountable product owner, while USWDS asks for agencies to share tokens. Pahlka later argues that a digital service alone cannot change the operating model (see code-for-america) [14].
- Consistency versus identity. USWDS says use tokens and avoid custom colour. Brands want their own look. GOV.UK takes the same line in the UK (see govuk-design-principles).
- Neutral type. A deliberately generic typeface supports trust but gives little character. For a personal product with calm warmth, the choice is different.
- Legal compliance as the base. IDEA and Section 508 make the system durable but political. Leadership change in 2025 and 2026 shows the risk of a design system tied to one agency.
- Plain look for forms. USWDS suits content and forms. It is not a model for glanceable, motion-led or dense data displays.
- Playbook is process-heavy and targets software projects. It gives no visual rules.

## Go deeper
- Digital Services Playbook: https://playbook.cio.gov/
- USWDS design principles: https://designsystem.digital.gov/design-principles/
- USWDS typography, colour and spacing tokens: https://designsystem.digital.gov/components/typography/
- USWDS accessibility: https://designsystem.digital.gov/documentation/accessibility/
- Plain language guides (Plain Writing Act of 2010): https://www.plainlanguage.gov/guidelines/ (this redirects to a Digital.gov landing page that names four sub-guides; I did not read the sub-guides)

## Sources
1. Digital Services Playbook, playbook.cio.gov (all 13 plays). Primary. https://playbook.cio.gov/
2. USWDS, Design principles. Primary. https://designsystem.digital.gov/design-principles/
3. USWDS, About (mission, history). Primary. https://designsystem.digital.gov/about/
4. USDS, Mission and values. Primary. https://www.usds.gov/mission
5. USWDS, Typography. Primary. https://designsystem.digital.gov/components/typography/
6. USWDS, Color overview (grades, magic numbers). Primary. https://designsystem.digital.gov/design-tokens/color/overview/
7. USWDS, Button. Primary. https://designsystem.digital.gov/components/button/
8. USWDS, Accessibility. Primary. https://designsystem.digital.gov/documentation/accessibility/
9. Wikipedia, United States Digital Service. Secondary. https://en.wikipedia.org/wiki/United_States_Digital_Service
10. Wikipedia, U.S. Web Design System (including 2026 events as reported). Secondary. https://en.wikipedia.org/wiki/U.S._Web_Design_System
11. Wikipedia, 18F. Secondary. https://en.wikipedia.org/wiki/18F
12. Vice, "Why the US Government Just Made Its Own Font" (2019). Secondary. https://www.vice.com/en/article/why-the-us-government-just-made-its-own-font/
13. USWDS, Spacing units. Primary. https://designsystem.digital.gov/design-tokens/spacing-units/
14. Jennifer Pahlka and Kelly Taylor, "The Digital Service Was Never the Point", Eating Policy, 30 May 2026. Primary (Pahlka). https://www.eatingpolicy.com/p/the-digital-service-was-never-the
Also read: Wikipedia HealthCare.gov (launch crisis facts, secondary); Digital.gov plain language guide series landing page (primary).
Not read: the 18F method cards, the TechFAR handbook, USWDS component pages beyond Button. Not verified: the claim that the playbook date is 2014 (it comes from [9]).
