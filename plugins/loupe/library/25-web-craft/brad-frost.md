# Brad Frost: Atomic Design
Contents: Who, Life and influences, What they believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.

Who: web designer and developer who gave design systems their best-known mental model, atoms, molecules, organisms, templates and pages. Where: Pittsburgh, USA, writing since about 2013. Why they matter for screen UI: he turns "build a consistent UI" into a method you can run, with named parts, a workflow and a plan for keeping the system alive.

## Life and influences
- Frost is a web designer, developer, speaker, writer, teacher, musician and artist in Pittsburgh. He made Pattern Lab, This Is Responsive, Styleguides.io, the Style Guides Podcast and Death to Bullshit, and he wrote the book *Atomic Design* [7].
- He has never taken a computer science class. He spent high school in the art room. He says this made the move to a developer desk uncomfortable [4].
- The idea came from his high school chemistry teacher, Mr. Rae, who made students balance hundreds of equations. Atoms bond into molecules, and molecules form organisms [2][6].
- He first published the method as a blog post on 10 June 2013. The post opens with Stephen Hay: "We're not designing pages, we're designing systems of components" [6].
- Influences he names: Ethan Marcotte (responsive design gave the field fluid grids, flexible media and media queries, then pieces needed their own care), Josh Duck's periodic table of HTML, Mark Boulton on content structure, Frank Chimero on moving between part and whole, Dan Mall on "deciding in the browser" [1][2][4].
- The book is free to read online, chapter by chapter [1]. Pattern Lab is his tool for building these systems [3].

## What they believed
1. Design systems, not pages. A page is one output of a system of parts. Web work has moved from pages to components [1][6].
2. Modularity is old (Ford's assembly line, object-oriented code) but it matters more now, because devices and viewports keep multiplying [1].
3. Atomic design is a mental model, not five steps. You move between atoms and pages all the time, like a painter who steps back from the canvas [2].
4. Templates show content structure, not content. "What is your content made from, not what your content is" (Mark Boulton, quoted) [2].
5. Pages, with real content, are the test of the system. If a name wraps onto five lines, fix it at the atom level [2].
6. Front-end development is design. Static comps are hypotheses. HTML, CSS and presentational JavaScript confront the real medium [4].
7. A design system is a product and a people problem. It dies without a team, governance and visible use [1][5].
8. The taxonomy is a tool. If "atoms" confuses your company, rename the layers. GE used Principles, Basics, Components, Templates, Features, Applications [2].
9. Atomic design is for any UI, not only the web. He applies it to Instagram's native app [2].

## How they worked
- Start with an interface inventory. Gather people from all disciplines. Screenshot one instance of each unique pattern, in categories, then present the pile and agree names [4].
- Pitch by showing. Seeing 20 button styles side by side sells a system better than talking [4].
- Set visual direction early with cheap exercises: the 20-second gut test, style tiles and element collages. Avoid full comps for direction [4].
- Build in the browser from the first week. Designers react to live patterns and make spot comps only to solve hard responsive problems at the organism level [4].
- Each finished pattern improves every template that contains it. The cost of a new template falls as the project goes on [4].
- If stakeholders say no to a system, build it anyway. "Ask forgiveness, not permission" [4].
- After launch: show the value of a first small system, then make it official with people, governance and a roadmap [5].

## What they refused
- The waterfall: wireframe PDF, then Photoshop file, then handoff, then "this doesn't work in a browser" (his "homepage_v9_final" story) [4].
- A wall between designers and front-end developers [4].
- Naming components by where they live ("homepage carousel") or by content ("product card") [5].
- Style guides that become one discipline's secret. He wants a "watering hole" for the whole company [1][5].
- Treating atomic design as dogma or as a CSS architecture. He says it has nothing to do with CSS or JavaScript structure [2].

## Decisions to study
- The five layers. Atoms are single elements (label, input, button). Molecules are small units that do one job (a search form). Organisms are page sections (a header). Templates are layouts with content structure. Pages hold real content and variants. Lesson: the top two layers are where the system gets tested [2].
- Template variation list: one item in a cart versus ten, a dashboard with or without recent activity, a 40 versus a 340 character headline, admin versus normal user. Lesson: design the edges of content first [2].
- The interface inventory (five steps: round up the team, prepare to screenshot, screenshot exercise, present findings, agree next steps). Lesson: evidence of inconsistency is the best pitch [4].
- The ten "Make it ..." principles for a lasting system: official, adaptable, maintainable, cross-disciplinary, approachable, visible, bigger, context-agnostic, contextual, last [5].
- Pattern Lab: a static site generator where each partial includes smaller ones (a header includes a logo, a nav and a search) and JSON feeds the dummy content [3].

## Techniques and numbers
- The 20-second gut test: show 20 to 30 sites for 20 seconds each. Each person scores 1 (would quit) to 10 (ecstatic). Discuss the five lowest, five highest and most contested scores [4].
- Audit categories: global elements, navigation, image types, icons, forms, buttons (primary, secondary, big, small, disabled, active, loading, text-link look), headings, blocks, lists, media, ads [4].
- Naming exercise: blur the content in each pattern so people name the structure, not the content [5].
- Governance questions to answer in writing: how new patterns are requested, how old ones retire, how bugs are handled, who approves, who updates docs, who changes patterns, how changes ship, how people learn of changes [5].
- Three change types: modify, add, remove patterns [5].

## Rules for screen UI (Loupe's reading)
1. Name components by structure, never by page or content. Check: no class or component name contains "home", "product", "checkout" and similar words for a generic pattern; "card" beats "product-card".
2. Build parts and whole together. After you style a component, render it inside a real template. Check: every component appears in at least one full screen with real data.
3. Test components with content extremes. Check: each text slot is tried at very short, very long and empty; each list at 0, 1 and many items.
4. Template specs state content structure: character limits, image ratios, number of items. Check: a spec lists max lengths for headings and body.
5. Keep small components to one job. Check: you can describe each molecule in one short sentence with one verb.
6. Audit before you systematize. Check: before adding a "new" button style, list the existing variants and show why none fit.
7. Treat static mockups as hypotheses and confirm in a real viewport. Check: the work was checked in a browser at a phone, a tablet and a wide width.
8. Document each pattern with what it is made of and where it is used. Check: every pattern page has "composed of" and "used in" lists.
9. Use words the team understands. Check: a short glossary exists and matches the code names.
10. For a solo project, shrink the system, do not skip it: tokens plus about 8 to 12 patterns. Check: spacing, type and color come from named tokens, not raw values.

## Tensions
- Karri Saarinen (Airbnb DLS, see linear-method.md) says free-floating atoms get reused in too many ways and cause drift. He wants whole components with required parts instead [Linear file].
- Chimero and the web's grain (see chimero-web-essays.md) warn against heavy tooling for small work. Frost's full workflow is made for teams and big sites. A one-person app needs a thin version.
- Atomic labels can hide the real problem, which is governance. Frost agrees: chapter 5 is mostly about people.
- The "ask forgiveness" advice works only if you can ship the system with the product. It can create a second shadow system in a large company.
- Rams' "as little design as possible" (canon) points the other way from "inventory every pattern": the inventory exists to reduce count, not to grow it.

## Go deeper
- Atomic Design, chapter 2: https://atomicdesign.bradfrost.com/chapter-2/ . The method itself, short and clear.
- Chapter 4, The Atomic Workflow: https://atomicdesign.bradfrost.com/chapter-4/ . Inventory, gut test, in-browser work.
- Chapter 5, Maintaining Design Systems: https://atomicdesign.bradfrost.com/chapter-5/ . The long game.
- The 2013 post: https://bradfrost.com/blog/post/atomic-web-design/ . The first statement.
- Ethan Marcotte on responsive design: see marcotte-simmons.md.

## Sources
1. https://atomicdesign.bradfrost.com/chapter-1/ (primary; read in part, headings and sections on modularity, style guides, challenges)
2. https://atomicdesign.bradfrost.com/chapter-2/ (primary; read in full)
3. https://atomicdesign.bradfrost.com/chapter-3/ (primary; read headings and the opening only)
4. https://atomicdesign.bradfrost.com/chapter-4/ (primary; read the key sections listed above)
5. https://atomicdesign.bradfrost.com/chapter-5/ (primary; read the summary list, naming, team and governance sections)
6. https://bradfrost.com/blog/post/atomic-web-design/ (primary; 2013 post)
7. https://bradfrost.com/about/ (primary; bio)
Not from a fetched page (unverified): the year the book was published (about 2016) and the claim that Pattern Lab was built with a second author.
