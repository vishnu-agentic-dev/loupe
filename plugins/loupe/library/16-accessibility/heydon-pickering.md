# Heydon Pickering
Contents: Life and influences, What they believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.

Who: designer, front-end engineer, writer and illustrator; author of *Inclusive Components* (free online since 2017, book edition later), *Inclusive Design Patterns* (Smashing, 2016) and, with Andy Bell, *Every Layout*. Where: United Kingdom, 2010s to now. Why they matter for screen UI: they show, component by component, how plain HTML, a little CSS and a small amount of script give a control that works for keyboard, screen reader, touch and mouse at once. Pickering uses "they" in their own bio [1].

## Life and influences
- Worked with The Paciello Group (an accessibility consultancy), the BBC, Smashing Magazine (as accessibility editor) and Bulb Energy, as designer, engineer, writer and illustrator. Shortlisted for Designer of the Year at The Net Awards [1][2].
- *Inclusive Design Patterns* was published by Smashing in 2016 (312 pages, hardcover). It sold over 10,000 copies; they gave the proceeds to the ACLU and the Democratic Socialists of America [1][3].
- *Inclusive Components* began as a blog, "a blog trying to be a pattern library", (the posts are dated from 2017). The blog was later reworked into a book of 47,000+ words with updated demos and a bonus chapter on modal dialogs [4][1].
- Co-author, with Henny Swan, Ian Pouncey and Léonie Watson, of the Inclusive Design Principles (seven principles) [5].
- *Every Layout* (with Andy Bell) teaches intrinsic CSS layout with no breakpoints or magic numbers, so that layouts adapt to the user's font size, zoom and window. The free "axioms and rudiments" are online [6].
- They cite Jeremy Keith's "material honesty" (do not use one material as a substitute for another) and Don Norman's perceived affordance as ideas behind their work [7].

## What they believed
- The web is full of interfaces that ignore the range of abilities, circumstances and preferences of users. A component is "a bit of what you make as a designer and developer" and can be made better one at a time [8].
- Start with sound document structure, then solve layout with CSS, then add behaviour with script, and only if it helps. Many inclusion problems come from the tension between logical structure, visual layout and intuitive interaction. "Compromise is inevitable, but it should be an equitable sort of compromise" [7][9].
- Native HTML first. A checkbox with a label is already an accessible on/off control: it gives label, role and state to every screen reader without script [10].
- Screen readers are not only for blind people. Some people with dyslexia, low literacy or a preference to hear text use them. "Supporting screen reader software is supporting screen reader software, not blind people" [10].
- It is a myth that screen readers do not understand JavaScript. Major screen readers react to changes in the DOM as they occur. State changes just need honest markup [10].
- An inclusive component is clear and easy to use, works with different inputs and outputs, is responsive and device agnostic, is performant and is under the user's control. A later addition: no third party that harms privacy [11].
- A feature that costs too much performance has a net negative effect and should be dropped. Choice such as a dark theme is a nice-to-have, only worth it if done efficiently [12].
- The best inclusive solution is often what you leave out. A carousel that never moves without the user's say-so is the only inclusive carousel [11].
- "If in doubt, spell it out." Instructions and visible text beat clever icons [11].
- Tolerate content. A card or table that breaks with long or short content limits what authors can say [9].

## How they worked
- One post per component. Show the naive version, name each failure for a different user group, then rebuild step by step with code and a live demo [7][10].
- Test with real screen readers (the posts quote NVDA and JAWS output) and in keyboard-only mode [7][9].
- Progressive enhancement. The tab interface is built from a table of contents of links to sections; script upgrades it. The menu button is built from a plain list of links. The toggletip is built from a button and an empty live region [7][13][14].
- Keep a short list of rules: use real buttons, real headings, real lists, real tables; add ARIA only for state and for behaviour the platform lacks [9][15].
- Release as a free blog first, then add a paid book with updated demos [1][4].

## What they refused
- ARIA roles on top of the wrong element. A heading turned into a button with `role="button"` removes the heading from heading navigation and forces custom key handling. Wrap a real button inside the heading instead [15].
- Menu roles for site navigation. ARIA `menu` is for application behaviour, not navigation. A site "menu" is a button with `aria-expanded` that shows a list of links [16].
- Disguising one control as another. A table of contents styled as tabs invites tab behaviours it does not offer. Radio buttons styled as buttons confuse key use (Léonie Watson makes the same point; see screen-reader-reality.md) [7].
- Block links that wrap a whole card, because the screen reader reads all content as one long link label. They link the heading and stretch its `::after` to cover the card, or use a script that ignores clicks held over 200 ms (text selection) [9].
- Moving focus to announce messages. Focus moves are overused; a live region can announce without taking focus [17].
- Hover-only tooltips for touch and for crucial information [14].
- Layout tables. Their one use of `role="presentation"` on a table is to rescue an old layout table; real data tables use `th` and `caption` [18].
- Auto-moving carousels and anything that moves without consent (WCAG 2.2.2) [11].

## Decisions to study
- Toggle button: use a labelled checkbox or `aria-pressed`. The label names the thing, the state says on or off. Rule of thumb: never change the pressed state and the label together; if the label changes (play to pause), drop `aria-pressed` [10].
- Collapsible section: a real `button` inside the heading with `aria-expanded` on the button (not on the panel). The icon is `aria-hidden` and `focusable="false"` [15].
- Tabbed interface: arrow keys move between tabs, Tab leaves the tab list and enters the panel. Inactive tabs get `tabindex="-1"` [7].
- Navigation menu button: a button before a list inside `nav`, with `aria-expanded`. Place the button inside the landmark so the region is not empty when the list is hidden [16].
- Toggletip: an "i" button that fills an empty live region with the text on click, so touch, keyboard and screen reader users all get it. The tooltip proper stays for supplementary labels [14].
- Card: one primary link on the heading, with the click area stretched over the card [9].
- Notifications: `role="status"` live region, added to the DOM before the message, with a short pause between append and fill; the user controls verbosity [17].
- Data tables: use `th` for headers and `caption` for the name; the screen reader reads the column header when entering a cell. For narrow screens a second list view can replace the table [18].
- Theme switcher: dark mode with a 153 byte `filter: invert(100%)` rule, then a `aria-pressed` toggle that stores choice in `localStorage` [12]. Today, prefer `prefers-color-scheme` as the default (general knowledge, unverified).

## Techniques and numbers
- Card click-through guard: ignore a click if the time between mousedown and mouseup is 200 ms or more (the user is probably selecting text) [9].
- Card layout: flex column, `flex-grow: 1` on the text, `margin-top: auto` on the last child; spacing with the owl selector `> * + *` [9].
- Live region pattern: container with `role="status"` (or `aria-live="polite"`) exists first; text is added after a short delay; re-announcing needs the region to be emptied and refilled [14][17].
- Focus style on a scroll region: `outline: 4px solid` with a negative offset [11].
- Hidden-content rule: `display: none` or `hidden` hides content from screen readers and from the tab order. `aria-hidden` on decorative icons only [15][7].
- Link text must be unique and meaningful when read from a link list, so avoid repeated "read more" [9].
- Use `lang`, headings in order, landmarks and lists as free navigation aids [19].

## Rules for screen UI (Loupe's reading)
1. Use the native element before inventing one. Check: for every custom control, a note says which native element was tried and why it failed.
2. If a control uses ARIA, it follows the full keyboard pattern for that role. Check: tab, arrow, Enter, Space and Escape do what the pattern says.
3. State lives on the control, not on the target. A disclosure button has `aria-expanded`; a toggle has `aria-pressed`. Check: inspect the DOM; the attribute is on the button.
4. Never change the label and the pressed state together. Check: read the control with a screen reader before and after; it does not say "Unmute, pressed".
5. Show the same action in the same way for all inputs. Check: a card, tab or menu is operable by mouse, touch, keyboard and screen reader with the same result.
6. Never let a component move on its own. Check: no auto-advancing carousel or ticker without a visible pause control.
7. Announce updates with a polite live region, not by stealing focus. Check: trigger a save; focus stays where it was and the status is read.
8. One link per card, on the heading, with the full card as hit area. Check: the card has one tab stop and a unique link name.
9. Make components tolerate short and long content. Check: paste 2 words and 40 words into every card title; layout holds.
10. Give a dark or high contrast option cheaply or not at all. Check: the theme switch adds under a few hundred bytes of CSS or uses the OS setting.
11. For hidden menus, keep the control inside its landmark. Check: with the list hidden the `nav` still contains a button.
12. Test with a real screen reader and keyboard on every new component. Check: a recorded pass with one Windows screen reader and VoiceOver.

## Tensions
- Pickering prefers semantic HTML and small script; many design systems ship large component libraries. Their point about cost (performance as an inclusion issue) agrees with Rams-style restraint.
- They say screen readers read JavaScript changes well, but the WebAIM data shows pages with more ARIA have more errors [20]. Their advice is to use less ARIA, not more.
- Some older advice in the posts is dated (for example `title` fallbacks, `role="alert"` choices, and notes about old browsers). Check the current ARIA practice guide [15][21] before copying code.
- Léonie Watson argues that visual and functional mismatch is the core harm; Pickering agrees on radio and tab cases but is looser on card pattern tricks, which rely on script.

## Go deeper
- Inclusive Components (free): https://inclusive-components.design/. Start with Toggle Buttons, Tabbed Interfaces and Notifications.
- Cards: https://inclusive-components.design/cards/. The clearest example of balancing structure, layout and click area.
- Menus and menu buttons: https://inclusive-components.design/menus-menu-buttons/. Corrects the common misuse of menu roles.
- Inclusive Design Principles: https://inclusivedesignprinciples.info/. Seven short principles.
- Every Layout (free axioms): https://every-layout.dev/. Layout that adapts to the user.
- ARIA APG Read Me First: https://www.w3.org/WAI/ARIA/apg/practices/read-me-first/. The official version of their "no ARIA is better than bad ARIA" stance.

## Sources
1. https://book.inclusive-components.design/ (primary: book page with author bio)
2. https://www.smashingmagazine.com/author/heydon-pickering/ (secondary: publisher author page)
3. https://www.smashingmagazine.com/inclusive-design-patterns/ (secondary: publisher announcement, 2016)
4. https://inclusive-components.design/ (primary: blog index) and https://inclusive-components.design/about-the-project (primary)
5. https://inclusivedesignprinciples.info/ (primary: the principles, with the four contributors)
6. https://every-layout.dev/ (primary: product page)
7. https://inclusive-components.design/tabbed-interfaces/ (primary, 5 October 2017)
8. https://inclusive-components.design/about-the-project (primary)
9. https://inclusive-components.design/cards/ (primary, 4 June 2018)
10. https://inclusive-components.design/toggle-button/ (primary, 31 March 2017)
11. https://inclusive-components.design/a-content-slider/ (primary, 22 November 2017)
12. https://inclusive-components.design/a-theme-switcher/ (primary, 8 September 2017)
13. https://inclusive-components.design/a-todo-list/ (primary, 7 April 2017)
14. https://inclusive-components.design/tooltips-toggletips/ (primary, 25 July 2017)
15. https://inclusive-components.design/collapsible-sections/ (primary, 26 October 2017) and https://www.w3.org/WAI/ARIA/apg/practices/read-me-first/ (primary: W3C)
16. https://inclusive-components.design/menus-menu-buttons/ (primary)
17. https://inclusive-components.design/notifications/ (primary, 27 February 2018)
18. https://inclusive-components.design/data-tables/ (primary, 31 March 2018)
19. https://inclusive-components.design/a-todo-list/ (primary; headings, sections and lists)
20. https://webaim.org/projects/million/ (primary data: WebAIM 2026)
21. https://www.w3.org/WAI/ARIA/apg/practices/read-me-first/ (primary: W3C)
