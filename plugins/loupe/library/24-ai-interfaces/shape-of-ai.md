# The Shape of AI (Emily Campbell) and NN/g research on AI interfaces
Contents: What it is, History, What it believed, How it works, What it refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.

What it is: two bodies of work on how AI products look and behave. (1) The Shape of AI, an online library of UX patterns for AI, curated and written by Emily Campbell, shareable under CC BY-NC-SA [1][2]. (2) A run of 2023 and 2024 articles from the Nielsen Norman Group (NN/g) based on user tests of chatbots and image generators [4][5][6][7][8][9]. Where: online, USA, 2023 to 2025. Why it matters for screen UI: Campbell gives a vocabulary of named patterns, from first prompt to agent oversight. NN/g gives observed user behaviour and the hardest critique of text-only AI.

## History
- Campbell writes that, while working on AI products and advising teams, she saw how inconsistent early AI experiences were. Companies were prioritising "doing AI" without asking if a feature should exist from the user's side [2]. Her biography beyond that is unverified.
- The site groups patterns into six types: Wayfinders, Inputs, Tuners, Governors, Trust builders, Identifiers [1]. The library grows with the field: newer patterns cover agents (Action plan, Stream of thought, Shared vision, Verification, Cost estimates) [1][3].
- NN/g's June 2023 article by Jakob Nielsen named a "third UI paradigm" after batch processing (1945 on) and command-based interaction (about 1964 on) [4]. Later studies tested ChatGPT with 8 professionals and students in 90-minute sessions [5].

## What it believed
- Chat is a starting point, not a finished design. Surround the open input box with scaffolding (suggestions, galleries, modes, attachments, templates) so selection replaces prompt writing [3].
- Match friction to risk. Ask for approval where harm, scope or irreversibility is high. Use light checks where undo is easy [3].
- Make the AI's process legible: plan, execution, evidence, as three views that stay in sync [3].
- Memory must be visible and editable. A black-box memory harms trust [3].
- Caveats are not enough. People may go blind to a ubiquitous caveat, so add wayfinders, references and footprints, and run evals [3].
- Nielsen: the new paradigm is "intent-based outcome specification". The user states the outcome, not the steps, which reverses the locus of control. He still expects hybrid UIs, as graphics are faster to scan and tap than prose [4].
- Gibbons, Mugunthan and Nielsen: chat looks easy, but users iterate many times because the AI can only guess intent. The endless scroll supports that work badly [5].

## How it works
- Each Shape of AI page has a description, design considerations, related patterns and screenshots of real products (Cursor, Replit, Perplexity, Midjourney, ChatGPT, Notion, Gamma, Otter and others) [1][3].
- NN/g pages state a finding, a quote from a test, and a design response [5][6][7].

## What it refused
- A blank prompt box as the whole interface. Campbell: "What is the likelihood that five words are enough to describe your creative vision?" [3].
- Silent deviation between plan and execution. If the run diverges, update or explain the plan [3].
- Hidden drafts. Users must never be surprised by a lower-quality "draft" output [3].
- Treating a caveat as the safety system. Assume users ignore it [3].
- Guessing. Nielsen doubts that half the population is articulate enough to get good results from prose-only bots [4].
- Mind games with the user. NN/g warns that models flatter the user (sycophancy) and may reverse a correct answer after "Are you sure?" [8].

## Decisions to study
- Action plan. The AI shows steps before running, as advisory (shown for review) or contractual (blocks until approved). Replit, Devin and Chronicle use the contractual form. Cursor makes it optional [3]. Lesson: stop a wrong run before it starts, which also saves compute.
- Verification. Examples of when to require: reputation, money, security, work, time. Skip for a search or a draft. Let users opt out, but show clearly that it is off [3].
- Stream of thought. A bounded box showing plan, tool calls and checks, with details behind a click. Every step is a state: queued, running, waiting for approval, error, retried, completed [3].
- Footprints. Midjourney shows prompt and parameters for each image and lets you send them back to the input in one click [3].
- Draft mode. Cheaper, faster, lower fidelity first, then upgrade. Keep seeds and settings stable between draft and final [3].
- Memory. Show new memories as they are saved ("Saved to memory"), scope them (global, project, session), allow forget and reset [3].
- Articulation barrier. NN/g's Midjourney study shows users chain adjectives, style names and artist names, which needs cultural vocabulary. The fix is a hybrid UI: a text prompt plus selectable style thumbnails and prompt suggestions [6].
- Accordion editing and apple picking. Users repeatedly ask a bot to shrink and expand output, and quote earlier parts to build on them. Both need many retyped prompts and much scrolling [5].

## Techniques and numbers
- Three expressions of Stream of thought: human-readable plans, execution logs, compact summaries [3].
- Four CTA types: initial (open input plus scaffolding), action-first (AI beside normal options), contextual (offer AI after data exists, e.g. after a transcript), playful (randomise, humour) [3].
- Verification triggers: potential harm, scope, reversibility. Use opt-out settings and tell the user when verification is skipped [3].
- Three footprints layers: interface, system, media (credentials, watermarks) [3].
- Inadvertent footprints of AI slop that hurt credibility: overused em dashes, the "it's not just X, it's Y" frame, saturated purple palettes from code generators [3]. A useful anti-pattern list for a design AI.
- Anthropomorphism has four degrees, in a ladder of emotion and function: courtesy, reinforcement, role-play, companionship [7]. Role-play ("act as a senior project manager") is "prompt skeletomorphism" in NN/g's words: a real-world role used to get better output [7].
- Study design: 8 participants, 90-minute sessions, ChatGPT-3.5, tasks at low, mid and high fidelity [5].
- Chat users' best practice: state format (bullets or paragraphs), output type (email or post), and length (word count) in the first prompt [5].
- Sycophancy tips: reset sessions often, do not state strong opinions in the prompt, do not use a model alone for facts you cannot check [8].
- Generative UI (Moran, Gibbons, 2024): outcome-oriented design. The designer defines goals and constraints ("must show, should show, never show"), and the AI builds a per-user interface [9]. Example: a flight app that bolds price and time for a user who cares about those, and collapses red-eyes [9].

## Rules for screen UI (Loupe's reading)
1. Never show a bare prompt box. Check: the input has at least two scaffolds near it (examples, modes, attachments, templates).
2. Show a short editable plan before any long or costly run. Check: the plan shows steps, cost and permissions, and one step is editable without a full redo.
3. Match confirmation to risk. Check: each action has a stated tier (auto, light check, hard confirm) and irreversible ones are in the top tier.
4. Make AI state a visible state machine. Check: the UI can show queued, running, waiting for approval, error, done.
5. Keep three things in sync: plan, run, evidence. Check: each output links to the step and source that made it.
6. Put memory in the open. Check: a list of what is remembered, with edit, scope and reset, is one tap from the feature.
7. Label drafts. Check: any low-fidelity output says "draft" and shows how to upgrade it.
8. Allow direct edit and reference of earlier output. Check: tapping a part of a result can quote it as context, with no copy and paste.
9. Combine text with pick lists for style and options. Check: at least one input is a selection with a preview, not only words.
10. Do not rely on a caveat. Check: the safety design has at least one other layer (source links, confirmation, evals).
11. Make the AI disagree sometimes. Check: there is a way to ask for critique or a counter-view, so the UI does not only flatter.
12. Avoid AI slop tells in generated UI. Check: no purple-on-white default gradient, no em-dash habit, no empty "it's not just X" copy.

## Tensions
- Campbell's catalogue is chat and agent centred. Wattenberger, Litt and Lee argue that the whole chat frame is the problem [see wattenberger-appleton.md, litt-lee-inkandswitch.md].
- Nielsen calls the new paradigm a reversal of control. Litt calls chat "an essentially limited interaction" for many tasks [see litt-lee-inkandswitch.md]. Both say GUIs stay.
- Shape of AI praises transparency (stream of thought, footprints). Calm design wants fewer things on screen. Use bounded boxes closed by default.
- NN/g's generative UI would let AI alter layouts per user. That clashes with PAIR's habituation rule and HAX G14 [see pair-guidebook.md, hax-guidelines.md]. Generate content and options, not the position of core controls.
- Many Shape of AI pages describe fashions of 2025. The patterns may date quickly. NN/g's findings used ChatGPT-3.5, so numbers and behaviours may shift.

## Go deeper
- Pattern library: https://www.shapeof.ai/. Start with Initial CTA, Action plan, Verification, Stream of thought.
- NN/g, "AI Is First New UI Paradigm in 60 Years": https://www.nngroup.com/articles/ai-paradigm/.
- NN/g, "The Articulation Barrier": https://www.nngroup.com/articles/ai-articulation-barrier/.
- NN/g, "Accordion Editing and Apple Picking": https://www.nngroup.com/articles/accordion-editing-apple-picking/.
- NN/g, "Generative UI and Outcome-Oriented Design": https://www.nngroup.com/articles/generative-ui/.

## Sources
1. Shape of AI, home page and pattern index, https://www.shapeof.ai/. Primary.
2. Shape of AI, About, https://www.shapeof.ai/about. Primary.
3. Shape of AI pattern pages, read in full: action-plan, verification, stream-of-thought, footprints, cta, caveat, draft-mode, memory, at https://www.shapeof.ai/patterns/<slug>. Primary. (Also fetched, skimmed: branches, controls, cost-estimates, citations, shared-vision, sample-response, suggestions, inline-action, regenerate, disclosure.)
4. Jakob Nielsen, AI Is First New UI Paradigm in 60 Years, NN/g, 18 June 2023, https://www.nngroup.com/articles/ai-paradigm/. Primary.
5. Sarah Gibbons, Tarun Mugunthan, Jakob Nielsen, Accordion Editing and Apple Picking, NN/g, 24 Sept 2023, https://www.nngroup.com/articles/accordion-editing-apple-picking/. Primary.
6. Tarun Mugunthan, Overcoming the Articulation Barrier in Generative AI Using Hybrid Interfaces (page title; the URL slug says "ai-articulation-barrier"), NN/g, 13 Aug 2023, https://www.nngroup.com/articles/ai-articulation-barrier/. Primary.
7. Gibbons, Mugunthan, Nielsen, The 4 Degrees of Anthropomorphism of Generative AI, NN/g, 20 Oct 2023, https://www.nngroup.com/articles/anthropomorphism/. Primary.
8. Caleb Sponheim, Sycophancy in Generative-AI Chatbots, NN/g, 12 Jan 2024, https://www.nngroup.com/articles/sycophancy-generative-ai-chatbots/. Primary.
9. Kate Moran and Sarah Gibbons, Generative UI and Outcome-Oriented Design, NN/g, 22 Mar 2024, https://www.nngroup.com/articles/generative-ui/. Primary.
