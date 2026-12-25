# Ethan Marcotte and Jen Simmons: responsive and intrinsic web design
Contents: Who, Life and influences, What they believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.

Who: Ethan Marcotte named and defined responsive web design (2010). Jen Simmons championed CSS Grid and the "intrinsic" approach to layout that grew out of it. Where: USA, 2009 to now. Why they matter for screen UI: they explain how a layout should bend to any screen without a separate design for each one, and they show how to let content and the user's device set the shape.

## Life and influences
- Marcotte studied literature, learned Photoshop on his own, and took his first studio job about a year after school, around 1999 or 2000. He worked with former photographers, fine artists and architects, and says the people made him love the web [5].
- In 2000 he read John Allsopp's "A Dao of Web Design". It told designers to stop forcing print control on the web and to design "for the ebb and flow of things" [1][5].
- He wrote "Fluid Grids" (ALA, March 2009), "Responsive Web Design" (ALA, 25 May 2010) and "Fluid Images" (2011). He worked on the Boston Globe, New York Magazine and the Sundance Film Festival [1][5][4][2][3].
- The name came from a bookstore find, *Interactive Architecture*, about buildings that respond to people. He called the page a "conversation" between person and design [1][5].
- Later books: *Responsive Web Design* (A Book Apart, about 2011, unverified year) and *Responsive Design: Patterns & Principles* (2015) [7][6].
- Jen Simmons: BA in sociology (Gordon College, 1991), MFA in Film and Media Arts (Temple, 2007). She has built websites since 1998 and made the Bartik theme for Drupal. She hosted *The Web Ahead* (2011 to 2015) [8][9].
- She worked at Mozilla from 2016 (she designed Firefox's Grid Inspector), joined the CSS Working Group in 2016, and since 2020 works at Apple on Safari and WebKit. She runs the Layout Land video channel [8].
- Her experimental layout lab shows 2016 to 2019 demos with talks such as "Revolutionize Your Page: Real Art Direction on the Web", "Everything You Know About Web Design Just Changed" and "Designing Intrinsic Layouts" [10].

## What they believed
1. The web is not print. Control is a limit of the printed page, not a virtue. Design for flexibility [1].
2. Do not build one site per device. "An iPhone website, an iPad website" is a zero-sum game [1].
3. Responsive design has three ingredients: fluid grids, flexible images and media queries. It also needs a new way of thinking, with content that adapts instead of being quarantined [1].
4. Media queries are "conditional comments for the rest of us". Use them to fix stress points, not to target devices [1].
5. Breakpoints defend the integrity of content. They are not tied to device shapes [4].
6. Design "content out", not "canvas in" (Mark Boulton, quoted). Start from the smallest content piece and find where it loses shape [4].
7. Responsive also means responsible. Many people use slow networks and old phones. Heavy pages harm them [5].
8. No one true way. A separate mobile experience is fine if research supports it [1][5].
9. (Simmons) Know your medium. A designer who can write HTML and CSS can prototype in the real material. She would only hire designers who can [11].
10. (Simmons) CSS is declarative and forgiving on purpose. Everything you write is a suggestion. The browser and the user's settings can override it [11].
11. (Simmons) Layer the stack: HTML does the job, CSS styles it, JavaScript comes last. Progressive enhancement makes a site survive failure [11].
12. (Simmons) Twelve-column frameworks make boring sites. Grid brings rows, white space, diagonals and fresh graphic design [11].

## How they worked
- Marcotte at the Boston Globe: build the comps in HTML and CSS, then make a responsive prototype. In client reviews hand out real devices instead of projecting fixed images [5].
- His method to find breakpoints: start with the smallest version of an element, widen it until its seams show, then add a breakpoint. He checks four things: width, hierarchy, interaction, density [4].
- He works from a "good enough" design to HTML and CSS, and pogo-sticks back to Photoshop when needed. He wanted web-native design tools [5].
- Simmons: make demos on a new spec behind browser flags, send feedback to browser makers, and treat spec work as a dialogue between makers and authors [11].
- Simmons: ship Grid with feature queries (`@supports`) and a simple single-column fallback that is readable on its own [11].
- Simmons' lab: many variations of one idea (for example 12 card layouts), each a small page you can open and read [10].

## What they refused
- Fixed-width sites justified by a "minimum screen resolution". Marcotte called it "a little white lie" [2].
- Hacks for layout (tables, floats) that fight the tool, and frameworks that make every site a row of boxes on 12 columns [2][11].
- Absolutism. He was "suspicious of people who suggest there's one true way" [5].
- Styling inside JavaScript or inline styles for everything. Simmons calls it the same bad architecture the industry already left [11].
- Div-and-span soup in place of the right HTML element [11].

## Decisions to study
- The 2010 article's page: a magazine layout with `max-width` queries at 600px and 400px, and a six-across image row at `min-width` 1300px. Lesson: three small query blocks reshape a fluid base [1].
- Fluid grid math: target ÷ context = result, for example 24px ÷ 16px = 1.5em. For widths, divide a column's width by its container to get a percentage. Lesson: relative units keep proportions [2].
- Fluid images: `img { max-width: 100%; }`, taken from Richard Rutter's experiments, with extra care for old Internet Explorer [3].
- Vox's "river and rocks": content flows around modules, and layout is generated from content priority rather than columns [4].
- Grid Lanes (Dec 2025): `display: grid-lanes; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 16px;` makes a masonry layout with "zero media queries or container queries". Lesson: let the browser decide the number of columns from a minimum size [12].

## Techniques and numbers
- Breakpoint example widths in the 2010 article: 600px (linearize), 400px (two-up images), 1300px (six-up) [1].
- Marcotte's line: "target ÷ context = result" for em type sizes. Body 16px, h1 24px = 1.5em, list 14px = 0.875em [2].
- Mark Boulton's three grid benefits: connectedness, alignment points that solve layout problems, visual pathways for the eye [4].
- Use height queries as well as width queries. The Field Museum menu is a left rail on tall, wide screens and moves to the top below a width or height [4].
- Grid Lanes flow tolerance and tab order: the browser places each item in the lane that gets it highest, and tab order follows visible content across lanes [12][13].
- Intrinsic design (Simmons, via Wikipedia): mix fixed, content-sized and fluid tracks in one layout [8]. Modern values: `minmax(20ch, 1fr)`, `auto-fill`, `ch` and `lh` units, as in her Grid Lanes demo with `gap: 2lh` [12].
- Declarative CSS means unknown lines are skipped. Use that: write the safe default first, enhance after [11].

## Rules for screen UI (Loupe's reading)
1. Start from a fluid base. Check: resize from 320px to 1600px and nothing overflows, clips or needs horizontal scroll.
2. Let content choose the breakpoint. Check: each breakpoint has a written reason such as "nav wraps at 640px", not "iPad".
3. Prefer intrinsic sizing over breakpoints. Check: layouts use `minmax()`, `auto-fit`, `clamp()` and `ch` first, and media queries only for real structural changes.
4. Keep line length readable. Check: body text measure is about 45 to 75 characters at every width.
5. Make images and video flexible. Check: every media element has `max-width: 100%` and fixed aspect ratio so layout does not jump.
6. Check hierarchy, not only width, when the layout collapses. Check: for each module, the single-column order matches importance.
7. Test with a real device, not only a resized window. Check: at least one real phone viewed the page.
8. Build in order: HTML, then CSS, then JavaScript. Check: with JavaScript off, the core task still works.
9. Use semantic HTML elements (button, nav, main, aside, form). Check: no clickable div with a role added by hand.
10. Respect user settings: larger text, reduced motion, dark mode. Check: browser zoom to 200% and a larger default font both keep layout intact.
11. Give the unsupported case a plain but complete layout. Check: wrap new CSS in `@supports` and confirm the fallback is readable.

## Tensions
- Marcotte accepted media queries as a way to add control back. Simmons moves further to intrinsic layout, which tries to need fewer of them. Chimero (chimero-web-essays.md) warns that image-versus-text sizing creates the core break in every responsive layout.
- Grid gave art direction, but the same tools make heavy pages. Marcotte's "design responsibly" stresses weight. Rauno's Vercel essay (rauno-freiberg.md) says performance is part of craft.
- Device-agnostic design fits a glanceable round display badly. For a small fixed screen (such as a watch or a vehicle display) one fixed layout can be correct. Marcotte himself allows that.
- Tension with Swiss grids in the canon: Müller-Brockmann starts from a fixed page and a modular grid. Marcotte and Boulton reverse it to content-out.

## Go deeper
- "Responsive Web Design" (ALA, 2010): https://alistapart.com/article/responsive-web-design/ . The founding essay, short.
- "Frameworks" (ALA, 2015): https://alistapart.com/article/frameworks/ . Principles after the patterns: seams, hierarchy, density.
- Creative Bloq interview with Marcotte (2014): https://www.creativebloq.com/netmag/ethan-marcotte-how-responsive-web-design-came-about-61411189 . Life, Allsopp, beauty, sustainability.
- Jen Simmons on CaSE, "Modern CSS": https://www.case-podcast.org/1-modern-css-with-jen-simmons/transcript . Her views on CSS, progressive enhancement and Grid.
- "Introducing CSS Grid Lanes": https://webkit.org/blog/17660/introducing-css-grid-lanes/ . A current example of intrinsic layout.
- Jen Simmons' lab: https://labs.jensimmons.com/ . Demos and a list of her talks.

## Sources
1. https://alistapart.com/article/responsive-web-design/ (primary; read in full)
2. https://alistapart.com/article/fluidgrids/ (primary; read the intro and the formula section)
3. https://unstoppablerobotninja.com/entry/fluid-images/ (primary; read the max-width section)
4. https://alistapart.com/article/frameworks/ (primary; read the article body)
5. https://www.creativebloq.com/netmag/ethan-marcotte-how-responsive-web-design-came-about-61411189 (secondary, interview, 2014; read in full)
6. https://ethanmarcotte.com/about/ (primary; lists books, articles, talks)
7. https://ethanmarcotte.com/books/responsive-design-patterns-and-principles/ (primary; book page, short)
8. https://en.wikipedia.org/wiki/Jen_Simmons (secondary; basic dates only)
9. https://jensimmons.com/ (primary; short bio line)
10. https://labs.jensimmons.com/ (primary; talk list and demos)
11. https://www.case-podcast.org/1-modern-css-with-jen-simmons/transcript (primary; podcast transcript, read about two thirds)
12. https://webkit.org/blog/17660/introducing-css-grid-lanes/ (primary; Simmons, Etemad, Stewart, Dec 2025)
13. https://webkit.org/blog/18098/introducing-the-field-guide-to-grid-lanes/ (primary; Simmons, Jun 2026)
Unverified (not from a fetched page): the A Book Apart edition year of the first book, and the content of Simmons' "intrinsic design" talks (only Wikipedia's one-line summary was read).
