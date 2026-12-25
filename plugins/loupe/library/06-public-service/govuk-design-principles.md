# GOV.UK design principles and the GDS Service Manual
Contents: What it is, History, What they believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.

What it is: the 11 Government Design Principles (2012), the 14-point Service Standard, the Service Manual and the GOV.UK Design System, all made by the UK Government Digital Service (GDS). Where: United Kingdom, 2010 to now. Why it matters for screen UI: it is the best documented case of a whole country's forms and pages built for stressed, mixed-skill people, with the reasons written next to every rule.

## History
- Nov 2010: Martha Lane Fox's report "Directgov 2010 and beyond: revolution not evolution" argued for a single government site and a central digital team [14][15]. GDS began in April 2011 [15].
- Mar to May 2011: the "alphagov" prototype. A small team put about 100 user needs on cards and built it in 12 weeks for £261,000. They published it early on purpose, to get feedback [8].
- 2011: Richard Pope wrote the first design rules ("Do less", "Find the quick do", "Consistent, not uniform"). Ben Terrett (Head of Design) and Russell Davies joined in Nov 2011 [8].
- 31 Jan 2012: GOV.UK beta, "building GOV.UK the way Google build Google". 667 user needs were rewritten [9]. 3 Apr 2012: the design principles went online as a single HTML page, one URL for each principle [9][10].
- 17 Oct 2012: GOV.UK replaced Directgov. By 1 May 2013 all 24 ministerial departments had moved, and 222 subdomains were closed [11][12]. It won the Design Museum's Design of the Year in April 2013 (secondary) [13].
- 2018: the Design System joined patterns, components and code in one place, with a community contribution model [7]. 2019: the 14-point Service Standard. 2025: an 11th principle, "Minimise environmental impact" [1].
- 2023: GOV.UK Verify (a shared login) closed, because departments would not keep funding it. GOV.UK One Login replaced it [15]. A reminder that platform ideas can fail on governance, not on design.

## What they believed
1. Start with user needs, not what users ask for. "What they ask for isn't always what they need" [1].
2. Do less. Government should do only what only government can do, and build shared platforms (Pay, Notify, registers) others can reuse [1][16].
3. Do the hard work to make it simple. Looking simple is easy. Being simple when the back end is complex is hard. "It's always been that way" is not an answer [1].
4. Iterate, then iterate again. Ship small, test with real users, delete what does not work, scrap a prototype if needed [1].
5. This is for everyone. Accessible design is good design. "If we have to sacrifice elegance, so be it." The people who most need a service often find it hardest to use [1].
6. Build services, not websites. A service is something that helps people do something. Offline steps (letters, calls) are part of the design [1][2].
7. Be consistent, not uniform. Same words and patterns where possible, but not a straitjacket. Share what works and why [1].
8. Make things open. Share code, designs and failures [1].
9. The design is the words. The beta team called the language "a sort of web service vernacular", written so that nobody notices it [4].
10. Rules must be short enough to follow. Terrett said guidelines work if they are "simple, clear, helpful and easy to share", and that huge PDFs go unread [10].

## How they worked
- They wrote user needs on index cards and spread them on the floor, the only surface big enough to see them all and sort them [8].
- They designed for the whole country. Terrett tore a hole in a persona poster, wrote "Users" over it, and put it in the window facing the street [10].
- They tested language, not just layout. Style arguments were settled by one question, "what does the user say?" (see sarah-winters) [5].
- They removed a homepage carousel in July 2012 after research and replaced it with a plain text list [10].
- Loosemore: the principles "give every single member of the team a frame of reference within which they can make their own decisions" [10].
- Teams must test all parts of a service, including letters, with real and potential users [2].

## What they refused
- A new logo or identity. The URL was the identity. They wrote GOV.UK in capitals and spent about 10 minutes on it [4]. (A 2025 brand refresh was costed at about £532,000 and criticised in the press, secondary [13].)
- Jokes and quirky copy. Some pages are read at hard times of life [4].
- Cover-every-case content. Directgov tried to cover all eventualities and was full of caveats [5].
- Browser validation, asterisks on required fields, and error text like "oops", "sorry" or "invalid" [6][17].
- Long help text. "Do not use help text to explain the interface. If you have to do that, you've made your service too complicated" [18].

## Decisions to study
- One question per page. The Question pages pattern says to start with one question per page, with a back link, a heading and a continue button. It helps people focus and helps screen readers [19].
- Validation on submit, not on blur. It keeps what the user typed, adds an error summary and moves focus to it. It accepts messy input (spaces in a postcode) instead of rejecting it [20].
- Start page that sets expectations. The service name states the problem. The page gives cost, time, other ways to apply and documents needed. It keeps eligibility out of the start page [21].
- Ineligible is not an error. Send the user to a page that says why and what to do next [20][22].
- Task list status with the fewest labels ("Completed", "Incomplete"), because users must remember them [23].
- The Design System itself. It replaced five scattered sources, with tested accessibility and a monthly cross-department panel that approved 6 first contributions [7].

## Techniques and numbers
- 14 Service Standard points. Point 4: succeed "first time, with the minimum of help". Point 5: provide assisted digital support for people without skills or access [2].
- Type scale (large screens, wider than 640px): 80, 48, 36, 27, 24, 19, 16 px. Body is 19px on a 25px line. Every line height is a multiple of 5px [24].
- Spacing scale: 0, 5, 10, 15, 20, 25, 30, 40, 50, 60 px. The top units shrink on small screens. Default page width is 1020px, one column first [25][26].
- Colours (functional): text #0b0c0c, secondary text #484949, brand blue #1d70b8, focus yellow #ffdd00, error #ca3535, success #0f7a52. The guide tells teams not to copy hex values but to use named functions, so palette updates flow through [27].
- Focus state: yellow fill with a thick black bottom border, built to pass WCAG 2.2 non-text contrast on any background [28].
- Helper text: people "are unlikely to read anything longer than 3 lines" [18].
- Error message formula: name the field in the label's words, say what to do, same text at the field and in the summary. Do not use "please", "sorry", "valid", "invalid", "oops". Read it aloud to check [17].
- Beta scale: 667 user needs, 24 departments, 50,000 documents, 223 policies rewritten [9][12].

## Rules for screen UI (Loupe's reading)
1. Ask one thing per screen when the task is a form. Check: each screen has one heading that is the question, one input group, one primary button.
2. Never clear the user's input on error. Check: trigger an error, and every field keeps its value.
3. Validate when the user commits, not while they type. Check: no red text appears before the first submit, except for a hard length limit.
4. Accept the messy input. Check: spaces, hyphens and case differences in codes and numbers do not cause errors.
5. Write the error as an instruction in the label's own words. Check: message starts with a verb ("Enter...", "Select..."), has no "please", "invalid" or "oops".
6. Say time, cost and prerequisites before the first step. Check: the start screen answers "how long", "how much", "what do I need".
7. No dead ends. Check: every "no" outcome (not eligible, no result) leads to a next step.
8. Show the back route on every step. Check: a visible Back link and a working browser back button that keeps the earlier answers.
9. Use few, plain status labels. Check: at most 3 states in a status list, each with text (not colour alone).
10. Make focus visible and high contrast. Check: tab through the page and the focused item is obvious on light and dark backgrounds.
11. Base sizes on one scale. Check: all text sizes and gaps come from a short list of steps; no stray 17px or 13px values.
12. Do not use help text to explain the interface. Check: if a screen needs a paragraph of how-to, redesign the screen.

## Tensions
- Plain beats beautiful. GOV.UK accepts a loss of elegance and brand. It disagrees with Apple and Jobs on delight, and it does not hide controls. Its stance is close to Rams's "as little design as possible", but the reasons are access and trust, not taste.
- Late validation goes against common web advice to check fields as people type. GDS says inline checks cause problems for slow typists and assistive tools, but it invites research that says otherwise [20].
- Plain English rules can clash with legal accuracy. A reader claimed HMRC was told to write "will" where "may" is true (anonymous comment, unverified) [5]. A critic said "20 to 28% of a page is read" is used to justify showing less information and forcing clicks [5].
- Consistent not uniform is hard to enforce. Many teams copy the look without the research behind it.
- Built for forms and public information. It is not a guide for dense dashboards or glanceable displays.

## Go deeper
- Government Design Principles (the 11 principles with a blog post for each): https://www.gov.uk/guidance/government-design-principles
- A GDS Story, 2010 to 2012 (a dated, linked history with quotes): https://gds.blog.gov.uk/story-2011/
- GOV.UK Design System, patterns for question pages and validation: https://design-system.service.gov.uk/patterns/question-pages/
- Service Standard (14 points): https://www.gov.uk/service-manual/service-standard
- Introducing the beta of GOV.UK (Loosemore, 2012): https://gds.blog.gov.uk/2012/01/31/beta/

## Sources
1. Government Design Principles, gov.uk. Primary. https://www.gov.uk/guidance/government-design-principles
2. Service Standard overview and points 4 and 5, gov.uk. Primary. https://www.gov.uk/service-manual/service-standard
3. Service Manual, Designing good questions (accessible-question update dated 2026). Primary. https://www.gov.uk/service-manual/design/designing-good-questions
4. Russell Davies, "Writing simply", GDS blog, 2012. Primary. https://gds.blog.gov.uk/2012/02/07/writing-simply/
5. Sarah Richards, "It's all about the words" (2012) and the 2012 style guide post, with reader comments. Primary. https://gds.blog.gov.uk/2012/01/11/its-all-about-the-words/ and https://gds.blog.gov.uk/2012/07/02/gov-uk-editorial-style-guide/
6. GOV.UK Design System, Button component. Primary. https://design-system.service.gov.uk/components/button/
7. "Introducing the GOV.UK Design System", GDS blog, 2018. Primary. https://gds.blog.gov.uk/2018/06/22/introducing-the-gov-uk-design-system/
8. A GDS Story 2011. Primary (GDS retrospective). https://gds.blog.gov.uk/story-2011/
9. Tom Loosemore, "Introducing the beta of GOV.UK", 2012. Primary. https://gds.blog.gov.uk/2012/01/31/beta/
10. A GDS Story 2012 (Terrett and Loosemore quotes). Primary (GDS retrospective). https://gds.blog.gov.uk/story-2012/
11. A GDS Story 2010. Primary. https://gds.blog.gov.uk/story-2010/
12. Neil Williams, "24 departments later", 2013. Primary. https://gds.blog.gov.uk/2013/04/30/24-departments-later/
13. Wikipedia, GOV.UK (dates, awards, 2025 brand cost). Secondary. https://en.wikipedia.org/wiki/GOV.UK
14. Directgov 2010 and beyond, gov.uk publication page (the PDF was not read). Primary page only. https://www.gov.uk/government/publications/directgov-2010-and-beyond-revolution-not-evolution-a-report-by-martha-lane-fox
15. Wikipedia, Government Digital Service (Verify, history). Secondary. https://en.wikipedia.org/wiki/Government_Digital_Service
16. GDS, "UK approach to digital public infrastructure", Dec 2026. Primary. https://gds.blog.gov.uk/2026/12/22/uk-approach-to-digital-public-infrastructure-dpi/
17. Design System, Error message component. Primary. https://design-system.service.gov.uk/components/error-message/
18. Service Manual, Designing good questions (help text section). Primary. Same URL as 3.
19. Design System, Question pages pattern. Primary. https://design-system.service.gov.uk/patterns/question-pages/
20. Design System, Validation pattern. Primary. https://design-system.service.gov.uk/patterns/validation/
21. Design System, Start using a service pattern. Primary. https://design-system.service.gov.uk/patterns/start-using-a-service/
22. Design System, Error message component (eligibility note). Primary. Same URL as 17.
23. Design System, Complete multiple tasks (task list) pattern. Primary. https://design-system.service.gov.uk/patterns/complete-multiple-tasks/
24. Design System, Type scale. Primary. https://design-system.service.gov.uk/styles/type-scale/
25. Design System, Spacing. Primary. https://design-system.service.gov.uk/styles/spacing/
26. Design System, Layout. Primary. https://design-system.service.gov.uk/styles/layout/
27. Design System, Colour. Primary. https://design-system.service.gov.uk/styles/colour/
28. Design System, Focus states. Primary. https://design-system.service.gov.uk/get-started/focus-states/
Not verified (general knowledge): the Transport typeface origins (Kinneir and Calvert); only the name "New Transport" was confirmed on a page [13].
