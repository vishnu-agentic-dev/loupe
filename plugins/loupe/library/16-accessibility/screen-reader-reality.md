# How screen reader users really navigate: WebAIM surveys and Léonie Watson
Contents: What it is, History, What they believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.

What it is: the evidence on how blind and low-vision people use a screen reader to move through web pages and apps, from two sources. One is the WebAIM Screen Reader User Survey (10 editions, 2009 to 2024). The other is the writing of Léonie Watson, a blind developer and standards leader, on tink.uk. Where: international (survey: 47 percent North America, 31 percent Europe, 22 percent rest of world in 2024 [2]); Watson is in the United Kingdom. Why it matters for screen UI: a screen reader turns a screen into a time-ordered stream of speech or braille. Structure, names and order are the interface. This also models voice and glanceable UI, where there is no spatial overview.

## History
- WebAIM (Web Accessibility In Mind, Utah State University, general knowledge: unverified) ran its first survey in December 2008 to January 2009 with 1,121 valid responses. Then 74 percent used JAWS, 23 percent Window-Eyes, 8 percent NVDA, 6 percent VoiceOver [1].
- Survey 10 ran December 2023 to January 2024 with 1,539 valid responses. The sample is not controlled; WebAIM says it may not represent all users [2].
- Léonie Watson has worked in the web for almost 30 years. She started online in the early 1990s, moved to web design in 1997 and lost her sight along the way. She is co-founder and director of TetraLogical, chair of the W3C Board of Directors and co-chair of the W3C Web Applications Working Group. She led the first United Nations global web accessibility audit and was in the original GOV.UK team. She founded the Inclusive Design 24 conference, co-created the Inclusive Design Principles and co-wrote *Digital Accessibility Ethics* [3].
- Her blog covers screen reader behaviour and ARIA (2009 to 2015), voice and CSS Speech (2015 to 2022), and AI and accessibility (2023 to 2026) [4][5].

## What they believed
- A screen reader makes the page linear. A sighted user takes in layout at a glance. A screen reader user hears one item after another, like an automated phone menu. Fast navigation tools exist, but they rely on structure the author must supply [6].
- Expert users do not read the page; they hunt. In 2024, 71.6 percent said they first navigate by headings on a long page, 13.6 percent use Find, 6.4 percent read through, 4.8 percent use links, 3.7 percent use landmarks [2].
- Heading levels matter: 88.8 percent find them very or somewhat useful, 57 percent very useful [2].
- Landmarks are used often by few: 31.8 percent use them whenever available or often, but only 3.7 percent use them as the first method [2].
- Users are fast and have customised their tools. Experienced users listen at 300 words per minute or more [6]. Watson listens at about 520 wpm, against about 150 wpm for conversation [7]. She keeps a voice from the 1980s because it is fast and responsive, not because it sounds good [7].
- Users are expert, not helpless. 58.3 percent rate themselves advanced; 71.6 percent use more than one screen reader; 38 percent use braille output [2].
- Mobile is central. 91.3 percent use a screen reader on a phone; of all respondents, 70.6 percent commonly use VoiceOver and 34.7 percent TalkBack (multiple answers allowed); iOS is the main platform for 70.6 percent; 58 percent prefer an app over the website for banking or shopping; 49.5 percent use phone and desktop about equally [2].
- The best fix is better sites, not better tools. 85.9 percent say more accessible sites would help most; only 14.1 percent say better assistive technology. Only 34.6 percent said the web became more accessible in the past year; 18.6 percent said less [2].
- Screen readers are not only for blind people. Some people with dyslexia, low literacy or other needs also use them [8].

## How they worked
- WebAIM: an open online survey, repeated, with the same core questions to show trends. They publish tables with counts and notes on bias in the sample (for example, mostly expert users) [1][2].
- Watson: write from lived use. She explains the mechanism (modes, buffers, keystrokes), tests across NVDA, JAWS and VoiceOver, then states what authors should do [9][10].
- Her posts often start from a real task: shopping, a contract, a date picker, an image without alt text. She names the failure and the missing semantics, then the fix [11][12].
- She builds small demos and proofs (for example a 2015 demo of CSS Speech using the Web Speech API) [5].

## What they refused
- Screen reader detection. It is "disability detection": it leaks personal data, risks a separate lesser site, guesses the wrong reason for use, and doubles work for each breakpoint [13].
- Styling one control to look like another. A set of radio buttons styled as buttons breaks key use and screen reader shortcuts. "Be consistent": make behaviour match the perceived affordance [14].
- Giving the same text to every image. On one fashion site every product photo had the page title as alt text [11].
- Overloading roles. Applying the navigation role to a `ul` inside a `nav` makes the screen reader announce the landmark twice and drop the list [15].
- The claim that accessibility has failed and AI UI will fix it (Jakob Nielsen's 2024 claim). Watson's reply: her day runs on accessible services; AI barely understands accessibility [16][11].
- Accessibility overlays and privacy-leaking widgets [11][4].

## Decisions to study
- Interaction modes. Windows screen readers keep a virtual copy of the page (browse or virtual mode) and take most keys. `h` jumps to the next heading, `t` to a table, `l` to a list, `g` to a graphic. In a form field the reader passes keys through (focus or forms mode). Custom widgets such as tab sets need ARIA roles so the reader switches to application mode, and then the script must supply all keys [9].
- Tables. With real `th`, `caption`, and rows and columns, a reader says the table size and the headers for each cell. You do not need to make cells focusable; keyboard focus and screen reader focus are different things [17].
- Landmarks and `nav`. Use the HTML element. Do not stack the role on the wrong element [15].
- Image alt text. Over 30 percent of home page images lacked it in 2020, and about 10 percent of images with alt text had useless text such as "image". Image recognition (VoiceOver, JAWS Picture Smart) helps and uses certainty words like "probably", but author text is still needed [12].
- AI as compensation versus augmentation. AI that describes the real world adds ability. AI that patches missing human-made access is a symptom. "Accessibility is resistance" (13 July 2026): if the web were accessible, fewer people would need AI to compensate [11].
- BeMyAI (2023 beta): a chatbot description got a telephone colour wrong, insisted it was right, and denied a large yellow pencil. Lesson: confident wrong answers need a way to verify [18].
- CSS Speech: authors can design visual style but not the aural style of content. She argues for a small, user-controlled aural style layer, with an off switch, like `prefers-reduced-motion` [5].

## Techniques and numbers
- Most problematic items, 2024 survey, in order: CAPTCHA, menus, tabs and dialogs that do not behave as expected, links or buttons that do not make sense, screens that change unexpectedly, lack of keyboard access, images with missing or wrong alt text, complex forms, missing or wrong headings, too many links, complex data tables, missing search, missing skip link. The order is almost unchanged in 14 years [2].
- Primary desktop reader: JAWS 40.5 percent, NVDA 37.7, VoiceOver 9.7. In Asia and Africa NVDA leads (about 70 percent). Chrome is the main browser for 52.3 percent. The top pair is JAWS with Chrome (24.7 percent) [2].
- Beginners use Find 2.5 times more than advanced users; advanced users use headings more (78 percent against 47 percent) [2].
- Link text should make sense out of context, since users list all links. Put the distinguishing words of a paragraph in its first sentence, since users jump paragraph to paragraph [6].
- Screen readers pause on punctuation; the verbosity setting decides if punctuation is spoken; headings are announced with level; the page title is read first; `lang` sets the voice [6].
- Speech facts: normal English about 150 wpm; reading silently about 238 wpm for non-fiction; screen reader users 300 to 520 wpm [6][7][11].
- Neural voices sound human but run in the cloud, so they add delay, send everything the user reads to a server, and fail offline. Watson picks speed and reliability over voice quality [7].
- Reading a 125,000 word legal text takes about 9 hours at 238 wpm and about 4 hours at 500 wpm [11].

## Rules for screen UI (Loupe's reading)
1. Build one real heading outline. Check: list headings only; the page makes sense as an outline with no skipped levels.
2. Name every control from its purpose, not its look. Check: read the accessible names; each is unique and makes sense in a list of links or buttons.
3. Use real landmarks once each (`main`, `nav`, `header`) and label repeats. Check: landmark list has one `main`; duplicates have distinct names.
4. Make behaviour match the look. If it looks like a button, it is one with the same keys. Check: operate each control with keyboard and a screen reader; the announced role equals the visual role.
5. Never mislead with ARIA. Check: roles sit on the matching HTML element; no `role="navigation"` on a list inside a `nav`.
6. Put the key fact first in every label, heading and paragraph. Check: the first three words of each differ from its neighbours.
7. Avoid unannounced change. Check: when content updates, a status message is spoken or focus is moved on purpose; nothing reorders itself under the user.
8. Write alt text for purpose and give each image its own. Check: no two images on a page share alt text; decorative images have empty alt; no "image of".
9. Give data tables real headers and a caption. Check: with a screen reader the cell reads with its column header.
10. Offer a way past repeated content: skip link, headings, landmarks. Check: from the top, reach main content in two keystrokes.
11. Do not rely on CAPTCHA with images or audio. Check: login and forms have an alternative that is not a visual or audio puzzle.
12. For voice output (voice apps, glanceable audio), keep messages short, front-loaded and skippable, and let the user set speed. Check: the user can interrupt, repeat and speed up; no message needs more than one hearing to act on.
13. Do not detect assistive technology. Check: no code branches on screen reader presence.

## Tensions
- Survey respondents skew expert and are recruited through accessibility networks. WebAIM says the sample is not controlled [2]. Many users worldwide, especially outside rich countries, may use only a phone (general knowledge, unverified); the survey shows iOS share falls to 31 to 40 percent in Asia, Africa and South America [2].
- Watson writes for web content. Native app semantics (iOS accessibility traits, Android roles) follow different rules, though the structure-first idea carries over (see Haben Girma's WWDC talk in hendren-girma.md).
- Many blind users listen at speeds that sighted designers never test. Voice UI built for ordinary speech and "friendly" pace can frustrate them. Voice design for a mass audience (slower, warmer) is a trade-off to decide with users [7].
- Pickering (heydon-pickering.md) says live regions are better than moving focus; Watson says screen reader behaviour varies and needs testing across readers. Both agree on native HTML first.
- Watson accepts AI as augmentation and warns of AI as compensation; Nielsen's view and some AI-UI hype see AI as a replacement for accessible design. Treat AI description as a fallback, never the plan [11][16].

## Go deeper
- WebAIM Screen Reader User Survey 10: https://webaim.org/projects/screenreadersurvey10/. Full tables, read the "problematic items" section first.
- WebAIM, Designing for Screen Reader Compatibility: https://webaim.org/techniques/screenreader/. Short guide with an "Implication" line for each way users navigate.
- Watson, Understanding screen reader interaction modes: https://tink.uk/understanding-screen-reader-interaction-modes/. Explains why custom widgets break.
- Watson, Notes on synthetic speech: https://tink.uk/notes-on-synthetic-speech/. Voice design from a heavy user's side.
- Watson, Accessibility is resistance!: https://tink.uk/accessibility-is-resistance/. AI as compensation or augmentation.
- Watson, Perceived affordances and the functionality mismatch: https://tink.uk/perceived-affordances-and-the-functionality-mismatch/.

## Sources
1. https://webaim.org/projects/screenreadersurvey/ (primary data: WebAIM survey 1, 2009)
2. https://webaim.org/projects/screenreadersurvey10/ (primary data: WebAIM survey 10, 2024)
3. https://tink.uk/about/ (primary: Watson bio, 2026)
4. https://tink.uk/ and https://tink.uk/tag/screen-readers/ (primary: post lists)
5. https://tink.uk/why-we-need-css-speech/ (primary, 18 October 2022)
6. https://webaim.org/techniques/screenreader/ (primary: WebAIM article)
7. https://tink.uk/notes-on-synthetic-speech/ (primary, 12 September 2021)
8. https://inclusive-components.design/toggle-button/ (secondary here: Pickering, for the point on who uses screen readers)
9. https://tink.uk/understanding-screen-reader-interaction-modes/ (primary, 21 September 2014)
10. https://tink.uk/using-tabbed-interfaces-with-a-screen-reader/ (primary, 29 May 2012)
11. https://tink.uk/accessibility-is-resistance/ (primary, 13 July 2026)
12. https://tink.uk/thoughts-on-screen-readers-and-image-recognition/ (primary, 2 January 2021)
13. https://tink.uk/thoughts-on-screen-reader-detection/ (primary, 27 February 2014)
14. https://tink.uk/perceived-affordances-and-the-functionality-mismatch/ (primary, 14 July 2022)
15. https://tink.uk/screen-readers-aria-html5-too-much-information/ (primary, 12 April 2013)
16. https://tink.uk/nielsen-needs-to-think-again/ (primary, 7 March 2024)
17. https://tink.uk/how-screen-readers-navigate-data-tables/ (primary, 28 September 2020)
18. https://tink.uk/adventures-with-bemyai/ (primary, 17 August 2023)
