# Information architecture, content and UX writing
Contents: Covers, Ideas the field shares, Main disagreements, The 10 strongest rules for screen UI, Techniques and numbers worth adopting, What is new compared with the canon, Best sources to go deeper.

Covers:
- jesse-james-garrett.md: strong. The five planes, the software/hypertext split and ia/recon were read in his own words (book intro, chapter 2, visual vocabulary, essays).
- morville-rosenfeld.md: strong for Morville (his own sites, the book excerpts and quotes with page numbers), medium for Rosenfeld (his A List Apart essay and a bio; his books and search-analytics detail were not reachable).
- abby-covert.md: strong. The whole book text was read from the free online edition. Her life story is thin (unverified beyond the book's own words).
- redish-halvorson.md: medium. Redish: bios and her book's table of contents were checked; her 2017 interview (UX-Radio) could not be re-fetched, so claims that rest on it are marked unverified. Halvorson: strong, from her own articles and Brain Traffic posts.
- ux-writing.md: medium. Saito and Yifrah strong (full essays). Podmajersky thin (site and book page only). NN/g and Jorgensen add numbers.
- content-style-guides.md: strong. Mailchimp, Polaris source files, Microsoft and Google pages were read directly.

## Ideas the field shares
1. Words are structure and interface, not decoration. Garrett's "surface" sits on structure; Saito says writers are designers; Redish says people come for information, not for the design [garrett, ux-writing, redish-halvorson].
2. Name things once and keep the name. Abby Covert's controlled vocabulary, Yifrah's "consistency in terminology", Morville's labeling warnings, Microsoft's "one term for one concept" [abby-covert, ux-writing, content-style-guides].
3. Start from purpose and the reader's question, before form. Garrett's strategy plane, Covert's "what before how", Halvorson's "why are we publishing this", Redish's find-understand-use [all].
4. Findability is a quality of its own. Morville's honeycomb, Rosenfeld's search logs, Polaris's "one home and many doors", Microsoft's "lead with what matters" [morville-rosenfeld, content-style-guides].
5. Classification is a human choice with politics. "Where do I put this?" versus "how can I describe this?" (Morville), the tomato (Covert and Morville), "ambiguity costs clarity; exactitude costs flexibility" (Covert) [morville-rosenfeld, abby-covert].
6. Plan for several structures at once: hierarchy, sequence, flat set, links. Covert's four patterns, Morville's schemes and structures, Polaris's multiple navigation schemes [abby-covert, morville-rosenfeld, content-style-guides].
7. Scanning is the normal way to read. Nielsen's 79%, Microsoft's F-pattern, Redish's headings and short text, Mailchimp's "some will read every word, others will scan" [redish-halvorson, content-style-guides].
8. Cut words, and cut again. Polaris's Jenga test, Microsoft's "prune every excess word", Nielsen's "half the words" [content-style-guides, redish-halvorson].
9. Voice is stable, tone moves with the user's state. Mailchimp, Microsoft and Moran's four tone dimensions [content-style-guides, ux-writing].
10. Content needs owners and governance, or it rots. Halvorson, Redish's two conflicting pages, Dropbox's monthly style-guide updates [redish-halvorson, ux-writing].
11. Test the words with people who were not in the room. Saito's five paper tests, Jorgensen's "why" question, Redish's paraphrase test, Covert's outsider definitions [ux-writing, redish-halvorson, abby-covert].
12. Objects such as diagrams, wireframes, vocabularies and style guides carry agreement between disciplines. Garrett's visual vocabulary, Covert's matrix, Rosenfeld's boundary objects [garrett, abby-covert, morville-rosenfeld].

## Main disagreements
- Research or judgment. Garrett wants IA to rest on the designer's judgment, with research used to define problems. Morville and Rosenfeld want card sorts, logs and many methods combined. Covert asks for both: "We listen to our users and our guts".
- What information is. Morville and Rosenfeld treat it largely as organized content; Covert says information is the user's interpretation, so you cannot make it, only arrange the things that prompt it.
- Consistency. Style guides (Dropbox, Mailchimp, Polaris, Microsoft) push consistent patterns throughout. Yifrah says only terms and message structure must be consistent, and flow consistency can hurt.
- Delight or clarity. Saito's delight in microcopy and Mailchimp's dry humor against NN/g ("no puns, no cute wordings") and Google ("no wackiness"). All agree: never in the common path.
- Voice. Mailchimp builds a full voice. Polaris says "don't worry too much about voice and tone". Microsoft sits between: three short traits.
- Scope of content strategy. Halvorson broadened it to governance, workflow and systems. Lovinger framed it as data philosophy. Some IAs said it was already their job.
- Personas. Redish accepts assumptive personas, then corrects them with data. Researchers who rely on evidence reject unverified personas.
- More words or fewer. Capital One's longer form lifted completion from 26% to 92%, and older users benefit from friction and static hints. Polaris and Microsoft say cut everything that is not needed. The way out: add words only where a user has a question.
- Seams. Morville argues for "beautiful seams" (Weiser). The seamless-product tradition values hiding them.

## The 10 strongest rules for screen UI
1. Write one sentence of intent per screen, naming the user and the goal. Check: a teammate can read it and say what the screen is for, and the screen has nothing that serves another purpose [garrett, abby-covert].
2. Keep one list of words the product says and words it never says. Check: every label, error and title matches the list, with one name per object and one verb per action [abby-covert, content-style-guides].
3. Decide the structure type before the layout. Check: each menu is named as hierarchy, sequence, flat set or link set, and the layout can change without changing it [garrett, abby-covert].
4. Give every item at least two routes to it for large sets. Check: any item can be reached by browse and by search or filter [morville-rosenfeld, abby-covert].
5. Lead with the point and keep one idea per line. Check: the first three words of each message carry its meaning, and the first screen holds the main action [content-style-guides, redish-halvorson].
6. Name verbs on buttons and say what happens. Check: each button is verb plus object in sentence case, with no "OK", "Submit" or "Click here" [content-style-guides, ux-writing].
7. Write errors as cause, then one fix, near the field. Check: no "invalid", no blame, user input kept, and nothing is shown before the user finishes [ux-writing, content-style-guides].
8. Put real text in every mock-up. Check: no lorem ipsum, no placeholder labels, in any design file [redish-halvorson].
9. Test words with outsiders. Check: five people paraphrase each key message, or pick between versions and explain why [ux-writing, abby-covert].
10. Give every string group an owner and a review date. Check: a named person and date exist for the style note, the term list and the error set [redish-halvorson, ux-writing].

## Techniques and numbers worth adopting
- Five planes: strategy, scope, structure, skeleton, surface. A one-line question per plane [garrett].
- UX honeycomb: useful, usable, desirable, findable, accessible, credible, valuable. Rank the seven for each product [morville-rosenfeld].
- Three circles: context, users, content. Balance them [morville-rosenfeld].
- Seven levels: object, interface, location, journey, structure, system, ecosystem. Name the level you change [abby-covert].
- Goal formula: intent, baseline, progress. Measure before changing; set flags on indicators [abby-covert].
- Noun-verb requirements ("A user can share a post"), with no interface in them [abby-covert].
- Facets as lenses: ask "how can I describe this?" instead of "where do I put this?" [morville-rosenfeld, abby-covert].
- Precision and recall for search: relevant found over all found, and over all relevant [morville-rosenfeld].
- Research cadence: weekly (2 to 6 hours), quarterly (8 to 24 hours), yearly (3 to 5 days) [morville-rosenfeld].
- Search-log review for zero-result queries and top queries [morville-rosenfeld].
- 35-word content purpose with business goal, substance, audience and objectives [redish-halvorson].
- Functional goals plus priority user needs, not "business goals" in general [redish-halvorson].
- Four tone sliders: formal/casual, serious/funny, respectful/irreverent, matter-of-fact/enthusiastic [ux-writing].
- Paper tests for words: reaction cards (25 words or fewer), highlighting, stickers, explain to a friend, choose a favorite [ux-writing].
- Nielsen 1997: 79% scan; concise +58%, scannable +47%, objective +27%, combined +124% (small studies) [redish-halvorson].
- Older adults need 1.4 to 1.7 times the time: no vanishing toasts, static labels, friction on risky actions [ux-writing].
- Plain reading level: grade 6 to 8 for general readers; sentences of 15 to 20 words; paragraphs of 3 to 7 lines [redish-halvorson, content-style-guides].
- Error anatomy: optional heading, body with fix, one-step button; red for critical, yellow for daily workflow [content-style-guides].

## What is new compared with the canon
- It adds a language layer. Norman, Krug and Nielsen tell you to match the real world and cut clutter. This field gives the method: term lists, nouns and verbs, facets, voice, tone and string ownership.
- It treats structure as its own plane. Rams and Ive speak mostly about form. Here, how things are grouped and named is design work before and under form.
- It brings in governance. A screen is not finished when it ships; someone must own and review its words (Halvorson, Dropbox).
- It measures words. Nielsen measured pages; these writers test single labels (17 of 20 people liked "license", and the "why" gave the design insight).
- It disagrees with the canon in places. Nielsen's heuristic of consistency becomes "terms and message shape only" for Yifrah. Rams's "less but better" meets the Capital One result that more words help when users have questions. Seamless hiding (Jobs, Ive) meets Morville's deliberate seams. Krug's "users do not read" is met by Redish's "but they do read if it is a conversation". (The canon positions here, Krug, Rams, Jobs and Ive, are from general knowledge and are unverified in this field's sources.)
- It makes the information itself subjective (Covert): the empty slot on the shelf, the blank space on a display, and the missing value also say something.

## Best sources to go deeper
- Abby Covert, How to Make Sense of Any Mess (free online): https://www.howtomakesenseofanymess.com/ . Shortest route to a complete working method.
- Jesse James Garrett, The Elements of User Experience, chapter 2 (PDF on his old site): http://www.jjg.net/elements/pdf/elements_ch02.pdf . Five planes in plain words.
- Peter Morville, User Experience Design (honeycomb): https://semanticstudios.com/user_experience_design/ . One page, seven facets.
- Louis Rosenfeld, Seeing the Elephant: https://alistapart.com/article/seeing-the-elephant-defragmenting-user-research/ . Cadence and combined research.
- Kristina Halvorson, The Discipline of Content Strategy: https://alistapart.com/article/thedisciplineofcontentstrategy . The founding article.
- Kinneret Yifrah, Breaking the rules (consistency): https://blog.prototypr.io/breaking-the-rules-when-consistency-in-microcopy-does-more-harm-than-good-a841b23475f0
- NN/g error message guidelines: https://www.nngroup.com/articles/error-message-guidelines/
- Mailchimp content style guide: https://styleguide.mailchimp.com/ and Shopify Polaris content: https://polaris.shopify.com/content/fundamentals
- Related folders: 06-public-service (Sarah Winters, GOV.UK content design), 12-info-design.
