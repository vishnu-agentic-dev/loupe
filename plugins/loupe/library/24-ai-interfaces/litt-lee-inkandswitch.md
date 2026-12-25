# Geoffrey Litt, Ink & Switch, and Linus Lee
Contents: Who, Life and influences, What they believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.

Who: Geoffrey Litt (researcher in malleable software and AI interfaces), the Ink & Switch research lab (local-first, malleable software), and Linus Lee (builder of "interfaces for thought" on language models). Where: Litt works at Notion and was a senior researcher at Ink & Switch, with a PhD in HCI at MIT under Daniel Jackson [1]. Lee grew up in Korea and Indiana, now works at Engram, and earlier worked at Thrive Capital, Notion and Replit [8]. Why they matter: they ask what AI should do to the tool, not only what it should say. Their answer: extend the senses, keep the user's hands on the work, and let users shape their own tools.

## Life and influences
- Litt cites Mark Weiser (1992 talk on "copilot" vs invisible computer), Jeffrey Heer ("Agency plus Automation"), Andrea diSessa (Changing Minds), Albert Borgmann (technology and everyday life), Fred Brooks and Harlan Mills (the surgical team), Bonnie Nardi and James Miller (end-user programming), and Winograd and Flores [2][3][5][6][7].
- Ink & Switch is an independent industrial research lab. Its pieces in this file: "Local-first software" (Kleppmann, Wiggins, van Hardenberg, McGranaghan, 2019) and "Malleable software" (Litt, Horowitz, van Hardenberg, Matthews, June 2025) [9][10]. The malleable essay builds on MacLean and others (1990), HyperCard, and Arc Boosts [10].
- Lee cites Matt Webb (files as boundary objects), Terence Tao (notation), and music synthesisers [12][14][15]. His site lists research on interpretable language models and "Prism" [15][16].

## What they believed
- Litt (2023): LLMs will let normal users make small tools and describe changes to the software they use. The bottleneck was turning fuzzy intent into code, and it is opening. Expect one-off scripts, one-off GUIs, mods and recombination [2].
- Litt (2025): the "copilot" metaphor makes the AI a person to talk to. A HUD (head-up display) makes the human aware of more, with nothing to talk to. Spellcheck is a HUD: red squiggles give a new sense. Delegate routine work. For extraordinary work, equip the expert [3].
- Litt on chat: three precepts. Text is not the universal information display (a map beats directions). Natural language and precise input are complementary ("put that there" needs both voice and pointing). GUIs make repeated workflows better. Chat is best for open-ended questions [4].
- Litt on work: delegate secondary tasks (guides to the codebase, spikes, clear bugs, docs) so you spend your time on the main thing, like a surgeon in a prepped theatre. Use an autonomy slider: tight loops for core work, loose background runs for the rest [5].
- Litt on loss: AI is like teleportation. The journey held things you did not plan (serendipity, social contact, thinking). Like Borgmann's stove, the inconvenience carried more than heat. Look at secondary effects before removing friction [6].
- Litt on structure: good designs expose systematic structure (numbered gears), not paper it over with mode buttons (the nightmare bicycle). People can learn structure [7].
- Litt (2026): when agents write the code, understanding is the bottleneck. Do not understand only to verify (agents verify well). Understand to participate in the next idea. Cognitive debt is like tech debt [17].
- Ink & Switch: software should have a "gentle slope" from user to creator with no cliff. Think tools, not apps (a knife, not an avocado slicer). Allow communal creation (copy and tweak a neighbour's tool) [10].
- Ink & Switch local-first: seven ideals. Fast (no spinners). Works on many devices. Works offline. Easy collaboration. Long life (the "long now"). Privacy and security by default. User keeps ultimate ownership and control [9].
- Lee (2022): a text prompt is one lever, with no direct manipulation. Interface design is part of the alignment problem. Interfaces and notations are the vocabulary humans and machines share, and coarse ones make alignment harder. First-generation interfaces expose the raw capability. Later ones find new metaphors [11][12].
- Lee: a good AI interface needs a "boundary object for thought", like the file is for software and users. Good representations can be directly manipulated, and hold shared context [12].
- Lee (2024): maths of a medium makes new tools. Sound gave synthesisers, light gave filters and histograms. Language models give an instrument for thought: decompose text into features, then steer them [15].

## How they worked
- Litt writes short essays plus prototypes. He builds custom debug UIs with AI (a Prolog interpreter view) to see program behaviour [3]. He wrote an /explain-diff skill for agent output [17].
- Ink & Switch builds prototypes and reports (PushPin, Cambria, Farm, Patchwork, Potluck, Embark) and states what failed [10].
- Lee builds public prototypes and writes the idea after: Prism, notation experiments, a notes system [12][14][15].

## What they refused
- The assumption that every AI feature is a chatbot or an agent [3][4].
- Mode-button design that hides the system (the nightmare bicycle) [7].
- Apps that lock data in the vendor's cloud and die with the company [9].
- "Verify only" as the human role [17].
- A black-box prompt as the only control [11][12].

## Decisions to study
- HUD design: add a sense (a squiggle, a heatmap, a custom debugger), not a persona [3].
- Hybrid interaction: Litt's chat dialogue ends in an interface where the user asks in words and then gets a custom GUI to adjust [2][4].
- Ink & Switch Cambria, Farm and Patchwork: data that moves between versions and tools; users reshape software [10].
- Potluck and Embark: documents with live calculations and maps, built by users [10].
- Local-first CRDT apps: the data lives on the device, sync is a service [9].
- /explain-diff: a generated explainer with background first, then intuition, then details; plus quizzes and micro-world demos [17].
- Lee's Prism: decompose a sentence into concept features, then steer by adding one ("discussions about parenthood") [15].
- Lee's heatmaps, spectrogram view, track view (tone and style over time), semantic diffs, and a concept library as interface ideas for text [15].

## Techniques and numbers
- Weiser's quote on a cockpit: you should no more run into another plane than walk through a wall [3].
- Litt's tests for chat vs GUI: open-ended question gets chat; repeated script gets GUI; reference needs pointing; spatial needs a map [4].
- Autonomy: primary tasks keep a fast loop (tab-complete). Secondary tasks run for hours in the background [5].
- Explainer principles: teach background, give intuition before detail, use interactive figures [17].
- Malleable software: the essay uses HyperCard's levels and Arc Boosts as examples of a gentle slope [10].
- Lee's four properties of a good notation (after Tao): unambiguous, expressive, suggestive, with natural transformation [14].
- Local-first adoption test: seven ideals, each a yes or no per app [9].

## Rules for screen UI (Loupe's reading)
1. Prefer adding a sense over adding an assistant. Check: for each AI feature, ask if it can show information in place (a squiggle, a heatmap) without opening a dialogue.
2. Pair words with pointing. Check: any chat output has a selectable region or handle for follow-up.
3. Use a GUI for repeat work. Check: any workflow a user does three times has a button, form or shortcut that skips prompting.
4. Show structure, not mode buttons. Check: controls are a few composable parameters, not a list of one-off presets.
5. Give the user an autonomy control. Check: each task type has a visible level (suggest, ask, auto) with a default.
6. Keep thinking friction. Check: any feature that removes steps has a note of what the user lost (reading, choosing, naming), and keeps one step if learning is the goal.
7. Explain changes, do not only show diffs. Check: after an agent edit, there is a short explanation with background first and a way to inspect the effect.
8. Make state a shared object. Check: the user and the AI both point at the same item (a card, a selection, a plan), not at a long thread.
9. Keep user data local when you can. Check: the app opens and edits with no network and no spinner.
10. Give a gentle slope. Check: a user can change a setting, then a rule, then a script, without leaving the product.
11. Let users steer by features. Check: for generated content, at least one slider or toggle changes tone, length or concept, with a preview.
12. Design for the expert as well as the beginner. Check: a pro can see what the AI did and edit by hand at the same place.

## Tensions
- Litt's HUD idea vs Apple and PAIR: those guides offer suggestion UIs and confidence. HUD says fewer suggestions, more senses [see apple-ai-guidelines.md, pair-guidebook.md].
- Malleable software vs calm, polished products: user-made UIs may give less consistency. This is my inference, and the essay's prototypes are research work, not shipped products [10].
- Litt wants friction kept. Many products sell removing friction. Both are right for different tasks, and he gives no rule for which [6].
- Lee's feature-steering interface depends on interpretable models that few products have today. Treat it as a direction, not a toolkit [15].
- "Understand to participate" costs the user's time. Wattenberger and Appleton also want human thinking kept [see wattenberger-appleton.md]. Agent products often sell the opposite.
- Local-first has hard problems (merge conflicts, big data, server-side AI). The 2019 paper lists them [9].

## Go deeper
- Litt, Enough AI copilots! We need AI HUDs: https://geoffreylitt.com/2025/07/27/enough-ai-copilots-we-need-ai-huds.html.
- Litt, Is chat a good UI for AI? A Socratic dialogue (June 2025, geoffreylitt.com).
- Ink & Switch, Malleable software: https://www.inkandswitch.com/essay/malleable-software/.
- Ink & Switch, Local-first software: https://www.inkandswitch.com/essay/local-first/.
- Lee, Synthesizer for thought: https://thesephist.com/posts/synth/.
- Lee, Thoughts at the boundary between machine and mind: https://thesephist.com/posts/representation/.

## Sources
1. Litt, home page, https://www.geoffreylitt.com/. Primary.
2. Litt, Malleable software in the age of LLMs, Mar 2023. Primary.
3. Litt, Enough AI copilots! We need AI HUDs, Jul 2025, https://geoffreylitt.com/2025/07/27/enough-ai-copilots-we-need-ai-huds.html. Primary.
4. Litt, Is chat a good UI for AI? A Socratic dialogue, Jun 2025. Primary.
5. Litt, Code like a surgeon, Oct 2025. Primary.
6. Litt, AI as teleportation, Sep 2025. Primary.
7. Litt, Avoid the nightmare bicycle, Mar 2025. Primary.
8. Lee, home page, https://thesephist.com/. Primary.
9. Kleppmann, Wiggins, van Hardenberg, McGranaghan, Local-first software, Ink & Switch, Apr 2019, https://www.inkandswitch.com/essay/local-first/. Primary.
10. Litt, Horowitz, van Hardenberg, Matthews, Malleable software, Ink & Switch, Jun 2025, https://www.inkandswitch.com/essay/malleable-software/. Primary.
11. Lee, Imagining better interfaces to language models, 1 May 2022. Primary.
12. Lee, Thoughts at the boundary between machine and mind, 5 May 2022, https://thesephist.com/posts/representation/. Primary.
13. Lee, AI as a creative collaborator, 16 Nov 2021. Primary, skimmed.
14. Lee, Notational intelligence, 2 Jan 2022. Primary.
15. Lee, Synthesizer for thought, 23 Jun 2024, https://thesephist.com/posts/synth/. Primary.
16. Lee, research page. Primary, skimmed.
17. Litt, Understanding is the new bottleneck, Jul 2026 (talk text). Primary. https://geoffreylitt.com/2026/07/02/understanding-is-the-new-bottleneck.html (2 July 2026, from the URL and the site feed).
Unverified: Litt's and Lee's current employers come from their own home pages and may have changed.
