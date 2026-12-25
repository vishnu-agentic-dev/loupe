Contents: What it is, History, What they believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.
# Choosing a typeface for a product (and why AI picks Inter)
What it is: how to pick a typeface for a product screen, why AI code tools keep choosing Inter and system-ui, what Rasmus Andersson says about Inter, and what good alternatives look like. Where: San Francisco (Inter, Figma), Anthropic's design guidance, the open-font scene, 2016 to 2026. Why it matters for screen UI: the typeface is the most visible default in an interface. A default chosen by habit makes every product look alike.

## History
- 2016: Rasmus Andersson, a designer at Figma, starts a font because Figma's UI used Roboto and it was hard to read when small (he mentions 11 points/dps in the podcast [4]). A month-long search by the design team found nothing better [3][4].
- First try: a pixel-like font made over a weekend for about 11 points only (the podcast says "11 points/dps"). It failed in longer text. So he began a general UI workhorse in the family of Roboto, Helvetica and San Francisco [4].
- Aug 2017: first release as "Interface", renamed "Inter UI" after a name clash with Dalton Maag's InterFace. It became "Inter" with v3.3 in Feb 2019 [7].
- Late 2018: Figma's own redesign team proposes Inter for the product. Andersson stayed quiet because it was his side project [3].
- 20 Nov 2023: Inter 4.0, with Display designs on an optical size axis [6].
- 12 Nov 2025: Anthropic writes that LLMs asked for a landing page "will almost always conform to Inter fonts, purple gradients on white backgrounds" and calls the cause "distributional convergence" [1].
- 2026: Inter is the tenth most requested font on Google Fonts, with 853 billion accesses in 12 months to Dec 2026 (Wikipedia, secondary) [7].

## What they believed
Rasmus Andersson on Inter:
- Inter is "a workhorse of a typeface" for anything from detailed UI to signage [6].
- It is made "for computer screens". Screen UI is the new norm, and Inter aims to be the best utilitarian type for it, as Helvetica was for physical media 60 years earlier [5].
- It must be free and open: there was no good UI face you could use on a website without paying licence fees (he cites San Francisco). That is "almost why it exists" [4].
- The dream: something that helps communication "independently of social or economic status" [5].
- Text faces are about spacing, pacing, stem thickness and how letters relate. Display faces are about curves and details that affect rasterisation [3].
- A relative x-height of exactly three quarters of the cap height. He liked Roboto's lowercase-to-capital proportion, which he says San Francisco, Akkurat, Graphik, Aeonik and Helvetica share [3].
- The text design has a tall x-height, ink traps and bridges for contrast. The display design has clean lines for rhythm at large size [6].
- Fashion cycles pass. Helvetica lasts because it is general-purpose [4].
- Do not use Inter from Google Fonts "unless you have no other choice": it is outdated and lacks italics [17].
Others on choosing:
- Santa Maria: the typeface is chosen only when you know the job. Helvetica is fine as one tool, but not as a thoughtless default [9].
- Reichenstein: choosing a typeface is not typography. The choice is mostly tone. "The serifed typeface is a priest, the sans is a hacker", he says, in jest [10].
- Butterick: the fastest upgrade is a professional font. Skip system fonts, most free fonts, goofy and mono fonts for body text. A second font is fine, a third rare [8].
- Carter: a typeface made for one technology may age badly (unverified: not found on the TED page I could read).
- Apple: minimise the number of typefaces. Use the system fonts for legibility, and make custom fonts behave like them (Dynamic Type, Bold Text) [12].
- Anthropic: typography "instantly signals quality". Avoid boring, generic fonts. Pick one distinctive font and use it decisively [1].

## How they worked
- Andersson tested a small hack first, saw it fail on paragraphs, then widened the goal [4].
- He draws a little and spends the rest on spacing, kerning, metrics and tests against many text samples. He keeps a list of notes for the next 15-minute session [3].
- He backfilled Greek and Cyrillic from Roboto at first, then redrew each glyph. The font was dual-licensed for that reason [3].
- Native readers found errors in letters he could not judge himself [3].
- He ships features that UI needs: contextual alternates, slashed zero, tabular numbers, fractions, alternate sets that separate look-alike characters [6].
- Public Sans (US Web Design System, a government design team) wrote its design principles before the font: free web font, metrics like common system fonts, good italic, works in headlines, text and UI, few quirks, good multilingual support, tabular figures, "strong and neutral" [13].
- Atkinson Hyperlegible (Braille Institute, 2019) starts from one job: tell characters apart for low-vision readers. B8, O0, 1Il, EF, pq are drawn to differ; counters are open; tails and spurs are longer [14].
- Anthropic's design skill asks for a design plan first, then a review against the brief: "if any part of it reads like the generic default... revise that part" [2].

## What they refused
- Roboto at small sizes (about 11 px) for a dense tool UI [3][4].
- A face picked only because it is installed (system fonts as a default) when the job needs control [8].
- Proportional faces for drafts (iA): they signal "almost done" [10].
- A one-size face for all sizes: Inter adds Display for large text [6].
- Generic AI output: Inter, Roboto, Open Sans, Lato and default system fonts, as listed in Anthropic's 2025 prompt [1].
- Templated tells in the 2026 skill text: an accent on one word in a headline, all caps labels, labels above every block, numbered markers when the content is no sequence [2].
- Light weights for small text (Apple) [12].

## Decisions to study
- Figma's UI at small sizes: a dense tool needed a font tuned for small size, and that created Inter [3][4].
- iA Writer chose a mono face, then a duospace, on purpose. The face fits the job (drafting), not the trend [10].
- Public Sans from the US Web Design System: neutral and strong, with metrics close to common system fonts so the swap does not shift layout [13].
- Anthropic's Nov 2025 skill: an explicit "never use" list changed the output, and also improved other parts of the design [1].
- Anthropic's later skill text: "one family or two", set a type scale per The Elements of Typographic Style, and spend boldness in one place [2].
- Typewolf lists San Francisco, Maison Neue and Neue Haas Unica as close matches to Inter. They are neutral grotesques in the same lane [15].

## Techniques and numbers
- Why AI picks Inter and system-ui, in four causes:
  1. Training data: safe choices "dominate web training data", and the model samples from the "high-probability centre" [1].
  2. Inter is everywhere: figures above, plus use by Figma, GitLab, Mozilla, NASA, Unity, ISO [7][17].
  3. system-ui costs nothing: no download, no layout shift, instant render [16].
  4. Inter and system-ui are, in fact, good UI choices. The error is not using them, it is using them without a reason.
- Inter facts: 2000+ glyphs, 147 languages, weights 100 to 900, true italics, opsz axis, 18 key designs [6][5].
- Inter dialled for large text: use Inter Display or the opsz axis at headline size [6].
- Inter via CSS: font-family: InterVariable, sans-serif inside @supports (font-variation-settings: normal) [6].
- Modern system stacks by class: system-ui; Transitional (Charter, Sitka Text, Cambria); Humanist (Seravek, Gill Sans Nova, Calibri, Noto Sans); Neo-Grotesque (Inter-like) [16].
- Good free faces, per Butterick: IBM Plex (sans, serif, mono), Source Serif and Source Code, Cooper Hewitt, and Charter (Carter, 1987, drawn for fax and 300 dpi) [8].
- Other open families with UI aims: Public Sans [13], Atkinson Hyperlegible [14].
- Candidates I know from memory and did not read: Geist, Instrument Sans, Figtree, DM Sans, Hanken Grotesk, Newsreader, Source Serif 4, Literata (unverified).
- Anthropic's 2025 example sets: code (JetBrains Mono, Fira Code, Space Grotesk), editorial (Playfair Display, Crimson Pro), technical (IBM Plex, Source Sans 3), distinctive (Bricolage Grotesque, Newsreader) [1].
- Anthropic's pairing rule: high contrast is interesting (display plus mono, serif plus geometric sans, variable font across weights) [1].
- Anthropic's "use extremes" (weights 100 or 200 vs 800 or 900, size jumps of 3x or more) is for expressive pages [1].

## Rules for screen UI (Loupe's reading)
1. Write the job first: voice, size range, languages, numbers, platforms, load budget. Check: a five-line brief exists before the font is chosen.
2. Test three candidates from different design lanes, at real sizes with real copy. Check: screenshots at your smallest UI size and your largest title.
3. For a product UI, a neutral sans (Inter, Public Sans, Plex Sans, system-ui) is a sound base. Check: the file states why, and the reason is about the job.
4. If you use Inter, use the self-hosted full file with the opsz axis or Inter Display for large text. Check: titles over about 32 px use the display design; not Google's trimmed copy if you need features.
5. Prove that look-alike characters differ. Check: a test line "1Il O0 rn m" is clear at the smallest size; data views use tabular numbers.
6. Check language coverage before you commit. Check: every target script and currency sign renders without fallback glyphs.
7. Prefer a face with a true italic, 4 or more weights, and a variable file. Check: weights you use exist; no faux bold or faux italic.
8. Match fallback metrics so loading does not shift the layout. Check: with the web font blocked, the layout moves by under a line.
9. Use at most two families: a UI face and, if needed, one voice face for titles, numbers or quotes. Check: font-family count is 1 or 2.
10. Spend character in one place. Keep the rest neutral. Check: one element carries the distinct face; the rest stays in the base face.
11. Do not copy "extreme weights" advice into a calm product. Use size, space and a 400 to 700 weight range. Check: no weight under 400 on small text; heading steps are at most about 1.5x.
12. Read the licence. Check: an OFL or a bought licence file is in the repo and self-hosting is allowed.

## Tensions
- Anthropic's 2025 prompt bans Inter, Roboto and system fonts and wants extremes. A calm, functional style in the line of Rams and Apple's HIG (avoid light weights, minimise typefaces) pull the other way. Use the spirit (choose on purpose) and not the letter (avoid the best UI faces).
- Anthropic's own 2026 skill text is softer: one or two families, a clear scale, and boldness in one place [2]. Prefer it to the 2025 text.
- Inter is meant to be a Helvetica for screens [5]. Santa Maria warns against Helvetica as a thoughtless default [9]. Both are true: the face is fine, the habit is the problem.
- A face made for one technology may age badly (Carter, unverified). Inter is built on general principles with a display cut, so it may age better [6].
- Butterick says avoid system fonts and most free fonts. Apple and Public Sans say system or open fonts serve users well. For apps, a platform match often beats a boutique face [8][12][13].
- Reichenstein says face choice is not typography. Anthropic says typography carries the personality. For a calm product: setting first, then face.
- Wikipedia's Inter article and Typewolf are secondary and could change.
- I could not read Google Fonts Knowledge (it needs JavaScript) or Tailwind's and Next.js's default-font history. Claims that they made Inter the default are from memory, unverified.

## Go deeper
- The birth of Inter (interview): https://www.figma.com/blog/the-birth-of-inter/ (the full origin and process).
- The story behind Inter (Changelog #449): https://changelog.com/podcast/449 (why open source, naming, variable fonts).
- Inter's site and README: https://rsms.me/inter/ and https://github.com/rsms/inter (features, optical sizes, how to host).
- Improving frontend design through Skills: https://www.claude.com/blog/improving-frontend-design-through-skills (the model-side view, with a typography prompt).
- Practical Typography, font recommendations and free fonts: https://practicaltypography.com/free-fonts.html
- Public Sans design principles: https://github.com/uswds/public-sans ; Atkinson Hyperlegible: https://www.brailleinstitute.org/freefont/

## Sources
1. https://www.claude.com/blog/improving-frontend-design-through-skills (primary, Anthropic, 12 Nov 2025)
2. https://raw.githubusercontent.com/anthropics/skills/main/skills/frontend-design/SKILL.md (primary, Anthropic skill text, read Dec 2026)
3. https://www.figma.com/blog/the-birth-of-inter/ (primary, Andersson interview, 8 Aug 2019)
4. https://changelog.com/podcast/449 (primary, Andersson interview transcript)
5. https://rsms.me/work/inter/ (primary, Andersson)
6. https://rsms.me/inter/ and the GitHub release notes for v4.0 and v4.1 via api.github.com/repos/rsms/inter/releases (primary)
7. https://en.wikipedia.org/wiki/Inter_(typeface) (secondary, used for dates and Google Fonts usage)
8. https://practicaltypography.com/system-fonts.html , /free-fonts.html , /charter.html , /mixing-fonts.html , /summary-of-key-rules.html (primary, Butterick)
9. https://v5.jasonsantamaria.com/articles/the-sweatpants-of-typefaces and https://abookapart.com/products/on-web-typography (primary and publisher)
10. https://ia.net/topics/responsive-typography-the-basics and https://ia.net/topics/in-search-of-the-perfect-writing-font (primary, Reichenstein)
11. https://www.ted.com/talks/matthew_carter_my_life_in_typefaces/transcript (primary; the page gave only the description, not the talk text)
12. https://developer.apple.com/design/human-interface-guidelines/typography (primary)
13. https://github.com/uswds/public-sans (primary, README)
14. https://www.brailleinstitute.org/freefont/ (primary)
15. https://www.typewolf.com/inter (secondary, editorial)
16. https://modernfontstacks.com/ (secondary, reference)
17. https://raw.githubusercontent.com/rsms/inter/master/README.md (primary, Inter README)
