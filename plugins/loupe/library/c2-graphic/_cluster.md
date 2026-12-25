# Group summary: graphic design, typography and grids
Covers: Vignelli, Müller-Brockmann, Tschichold, Rand, Aicher, Bringhurst, Swiss style and Bauhaus.
Depth: Vignelli is strong (primary text read in full). Müller-Brockmann is medium (interview, no book excerpt). Bringhurst is medium (web adaptation, not the book). Rand is medium. Tschichold, Aicher and the Bauhaus are thin (encyclopedia level).

## Ideas the whole group shares
1. Structure comes first. A grid, a type scale and a spacing system are set before any single screen. (Vignelli, Müller-Brockmann, Aicher, Bringhurst.)
2. Few faces, few sizes, few colours. Each has a job. Most of them name a number: Vignelli about 6 to 12 faces and 1 to 2 sizes per page; Bringhurst a "modest set" of related sizes.
3. Hierarchy comes from scale, weight and space, not from decoration, boxes or loud colour.
4. White space is an active element. It groups, ranks and gives calm.
5. Flush left, ragged right is the default. Centred and justified are exceptions.
6. Content decides form. Start from meaning and the user's task, then choose the grid and the format. (Vignelli's semantics, Müller-Brockmann's "theme first", Rand's idea first.)
7. Consistency is a design goal in itself, and a system serves many makers over time. They write the rules down (Canon, Neue Grafik, Penguin rules, IBM manuals, Munich system).
8. Colour is a code. It signals function or identity, not mood. (Vignelli, Aicher, Rand's one-accent logic.)
9. Reduce and remove. Take away what has no job. Timelessness over fashion.
10. Objectivity and legibility serve the public. Design has a social duty (Müller-Brockmann refused harmful clients; Vignelli's three responsibilities).
11. Rules are tools with reasons, not laws. Tschichold's change and Rand's "a grid can be set aside" both say this.

## Main disagreements
- Play vs objectivity. Rand wants wit and handwriting; Vignelli and Müller-Brockmann want neutral, forceful, not entertaining. Aicher sits with reason, with small touches of play.
- Symmetry. Müller-Brockmann links centred axes with fascist architecture. Tschichold returned to centred classical book setting. Vignelli allows centred for short, ceremonial text.
- Which sans. Müller-Brockmann prefers Akzidenz-Grotesk; Vignelli uses Helvetica and Univers; Aicher Univers (Munich), then built Rotis, which critics reject for text.
- Margins and spacing. Vignelli likes tight margins and tight type for tension. Bringhurst favours comfortable measure and spacing for reading.
- How many sizes. Vignelli says one or two. Bringhurst's example uses five, and real UIs need more states than a page.
- Grid vs flexibility. Müller-Brockmann and Vignelli call the grid a tool for endless variation; Rand notes it guarantees nothing; Vignelli admits great design needs no grid.
- Neutrality itself. Swiss style claims objectivity; others read it as a taste, and Bayer's case shows neutral skill can serve bad ends.

## The 10 strongest rules for screen UI across the group
1. Set the grid first: margin, column count per breakpoint, gutter, all as tokens. Check: overlay at 360, 768 and 1280 px; every block edge aligns.
2. Use a fixed type scale of at most 5 to 6 related sizes, in relative units. Check: list computed font sizes; every one is a scale step; browser text at 200 percent causes no overlap.
3. Limit families to one or two, with weights bound to roles. Check: count font-family values; each weight has one documented job.
4. Keep the reading line to 45-75 characters (about 66 ideal) and use unitless line height 1.4-1.6 for body text. Check: count characters on narrow and wide screens; no px line-height.
5. Make all vertical spacing multiples of one base line (or half). Check: gaps between blocks are multiples of 12 or 24 px for a 24 px line.
6. Align text flush left, ragged right; centre only short ceremonial text. Check: no justified text; centred blocks under 3 lines.
7. Build hierarchy from size contrast, weight and space, and test in greyscale. Check: remove colour; reading order stays; remove dividers; grouping stays.
8. Give each colour one meaning (status, category, brand), with a short palette. Check: a colour table lists meaning per hue; none is decorative.
9. Build icons and marks on a construction grid and pass the blur, small-size and one-colour tests. Check: icons share stroke, canvas and angles; the primary action survives a 4-8 px blur; 16 px render still reads.
10. Write the rules down, with the reason for each, and enforce them by tokens and lint, not by memory. Check: a style doc exists; a hard-coded size or colour outside the tokens fails review or CI.

## Notes for use
- Print numbers (measure, 66 characters, tight margins) are starting values; test on real devices.
- Where a rule says "Check", a reviewer can run it in dev tools or on a screenshot without taste judgement.
- Details tagged "to verify" in the person files came from general knowledge, not from a fetched page.
