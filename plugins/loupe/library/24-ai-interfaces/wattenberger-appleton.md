# Amelia Wattenberger and Maggie Appleton
Contents: Who, Life and influences, What they believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.

Who: two designer-engineers who argue, in public essays and talks, that chat is a weak interface for language models. Where: both work, or worked, at GitHub. Wattenberger's site says she is a Principal Research Engineer on a small R&D team within GitHub, and that her team shipped the Copilot for Docs prototype. Appleton is a Staff Research Engineer at GitHub Next from Oct 2025 [1][8][15]. Why they matter: they give the clearest "what to build instead of a chatbox" for a designer: controls, context, direct manipulation, structure, small tools.

## Life and influences
- Wattenberger writes on her own site (wattenberger.com). She says her team shipped Copilot for Docs, a prototype [1]. Her home page gives her role as above [15]. That the prototype came from GitHub Next is general knowledge (unverified). Her essays borrow from biology (spines, prosthetics), physical craft and the history of computing (Sketchpad, VisiCalc, Xerox Star) [2][4][6].
- Appleton's own About page: designer, anthropologist and developer. Roles: Staff Research Engineer at GitHub Next (Oct 2025 on), Lead Design Engineer at Normally (Jul 2024 to Jan 2025), Founding Product Designer at Elicit (Jun 2022 to Jun 2024), Head of Design at HASH [8]. Her work grows in a public "digital garden" with seedling, budding and evergreen notes [9].
- Appleton's frames come from anthropology and the history of tools for thought: Waddington, Andy Clark (extended mind), Engelbart, Kay [12]. She credits Cristobal Sciutto for the term "folk interfaces" [13].

## What they believed
- Wattenberger (2023): a text box has no affordances. A good glove looks hand-shaped. A chat box looks like a login form, a search box and a card field. The burden of learning what works lands on every user [1].
- A prompt is a pile of context (who are you, how to answer, what not to do, what I want). Do not make the user type all of it. Bake it into controls and sliders [1].
- Chat answers are isolated. Natural language gets you to the right neighbourhood, but it cannot take you to the right house. You cannot point at one phrase and say "this one" [1].
- Chat breaks flow. The user flips between implement and evaluate every few seconds, like a long compile loop [1].
- No man's land: a spectrum from tool (human does most, in control) to machine (AI does most, human only presses a button). In the middle the human must decide but does not control the outcome. She wants "more tools and fewer operated machines" [1].
- Chat is AI's command line. We kept the command line and added Sketchpad (1963, move a point and the relations follow), VisiCalc (1979, change a value and watch the model update) and the Star (1981, state visible, objects you select). AI needs the same three steps [6].
- Interfaces "lost their senses": they became text under glass. Make typing feel like painting. Use more touch, sound, movement, and keep friction that helps thinking [4].
- Hard and soft: UI joins hard, deterministic machines to soft humans. LLMs are soft. Too soft feels adrift. Use segments (hard) joined by soft materials, like vertebrae and discs [3].
- Knowledge needs a place: answers should come with the map around them (a table, the neighbouring docs, a distribution), so users see unknown unknowns [5].
- Appleton (2023): language models are "tiny reasoning engines", not sources of truth. The best use is small, scoped, "spell-check sized" tools that do one thing well [10].
- Appleton (2025): current chat bots flatter and stay passive. They should challenge. She uses a "critical professor" system prompt to get pointed questions, not praise [11].

## How they worked
- Wattenberger builds interactive essays: live demos, sliders and animation inside the argument [2][6].
- Appleton keeps a Figma file of tiny interface sketches, then writes long, illustrated notes [9]. She speaks at conferences and publishes the transcript with slides [10].

## What they refused
- The shallow wrapper: "we send them text and they send back text" [1].
- The magic button and Tab-mashing that turns the user into a WALL-E passenger [1].
- An endlessly confident oracle. She says the user cannot tell if the bot understood or where the information came from [1].
- Capability gaslighting. Appleton's term for vendors who say models are smarter than they are, or who say the model is "just autocomplete" when it is not [10].
- A bot that agrees with everything [11].

## Decisions to study
- Wattenberger's writing tutor and Copilot for Docs: instead of a free prompt, the user sets type of writing, audience, feeling, inspirations; or experience-level sliders. Context becomes controls [1].
- Her Taipei day-plan demos [6]: the AI keeps a timeline with opening hours and travel time, and the user drags lunch later. Edits ripple. State (confirmed, planned, undecided) sits in the work, not in a chat log.
- Appleton's Daemons: background characters with set personalities (devil's advocate, encourager, synthesiser, evidence fetcher) highlight a sentence and suggest. Ignore them and the suggestion fades [7].
- Branches: explore cause chains and consequences as a visual tree [7].
- Epi: model moves (rephrase, critique, find evidence, list assumptions) put in the right-click context menu of a writing area [7].
- TextFX-style tools (Appleton cites it in her talk): narrow, named creative functions, not a chat [10].
- Her sliders for Copilot for Docs: a new developer and an experienced one get different answers from the same question [1].

## Techniques and numbers
- Temperature: 0 gives the most predictable answer. Over 0.7 gives more "original" ideas. At 2 the output turns to nonsense (Appleton's live demo) [10].
- Prompt chaining: break a job into small steps, each prompt does one thing. This adds control and lets you swap deterministic code between steps [10].
- Wattenberger's four layers of a UI (hard to soft): content, primitives, blocks, flow. Hard parts at the base, soft parts joined to them [3].
- Chat-as-tool-for-thought moves: park a thought outside working memory with the bot, then move on; react to its replies as in a conversation, like sketching while thinking [2].
- Knowledge in place: pair each answer with a table, a map of related topics or a distribution (price and rating for the pizza example). Keep it light and easy to scan or ignore [5].
- Critical professor prompt: tell the model to critique, ask pointed questions, not to flatter [11].
- Folk interfaces: people reconfigure software for their own use (a browser as a file viewer). Design for hackability [13].

## Rules for screen UI (Loupe's reading)
1. Make the first prompt a form of controls. Check: type, audience, tone and length are selectable, and each setting is visible after use.
2. Let the user point at a part of the output. Check: any phrase, row or region can be selected and sent as "this one" with a short instruction.
3. Show direct manipulation for fine tuning. Check: after the AI makes a plan, the user can drag or edit it, and dependent items update.
4. Put state in the work, not in chat. Check: a screen reader of the page would show planned, confirmed, pending without scrolling a log.
5. Offer the map around the answer. Check: each answer has at least one structured companion (table, related topics, range).
6. Keep the tool to one job. Check: you can state in one short sentence what a feature does, and it needs no mode switch.
7. Avoid the no man's land. Check: for each AI step, decide if the human is deciding (give control) or not (automate fully and show result), not half of each.
8. Use ambient, ignorable suggestions. Check: suggestions fade if ignored and never block input.
9. Give the AI a stance. Check: there is a mode or persona that challenges (critique, devil's advocate), and it is not on by default only in flattering form.
10. Keep helpful friction. Check: steps that make users think (naming, ordering, choosing) stay, and only rote steps are removed.
11. Use other senses where they help. Check: at least one feedback type besides text exists (motion, sound, haptics) for state changes.
12. Make setups editable by users. Check: users can change prompts, presets and layouts without a developer.

## Tensions
- Wattenberger says add controls so users do not type context. Litt says natural language and precise input are complementary, so keep both [see litt-lee-inkandswitch.md].
- Appleton wants the bot to challenge. PAIR and HAX ask for predictability and user control [see pair-guidebook.md]. A challenging persona must be opt-in.
- Both want many small tools. Apple and a calm product want one integrated experience. Many tools means many places to learn.
- Wattenberger's richer senses (motion, sound, touch) can fight a calm, minimal product. Use them for state, not decoration.
- Appleton's critique of sycophancy is a claim about current model behaviour. She links to outside sources and runs one prompt exercise, with no study of her own [11]. NN/g also reports sycophancy [see shape-of-ai.md].
- The "chat is the command line" argument is an analogy, not a test. No user study is cited [6].

## Go deeper
- Wattenberger, Why Chatbots Are Not the Future: https://wattenberger.com/thoughts/boo-chatbots.
- Wattenberger, Chat is AI's command line: https://wattenberger.com/thoughts/ai-is-still-in-its-terminal-era. Also Bridging the hard and the soft: https://wattenberger.com/thoughts/hard-and-soft.
- Appleton, Language Model Sketchbook: https://maggieappleton.com/lm-sketchbook.
- Appleton, Squish Meets Structure talk: https://maggieappleton.com/squish-structure.
- Appleton, A Treatise on AI Chatbots Undermining the Enlightenment: https://maggieappleton.com/ai-enlightenment.
- Appleton, Folk Interfaces: https://maggieappleton.com/folk-interfaces.

## Sources
1. Wattenberger, Why Chatbots Are Not the Future of Interfaces, 26 Apr 2023, https://wattenberger.com/thoughts/boo-chatbots. Primary.
2. Wattenberger, LLMs as a tool for thought, 1 Nov 2024. Primary.
3. Wattenberger, Bridging the hard and the soft, 1 May 2024. Primary.
4. Wattenberger, Our interfaces have lost their senses, 11 Mar 2025. Primary.
5. Wattenberger, Putting knowledge in its place, 31 Jan 2024. Primary.
6. Wattenberger, Chat is AI's command line, 27 Sep 2026, https://wattenberger.com/thoughts/ai-is-still-in-its-terminal-era. Primary.
7. Appleton, Language Model Sketchbook, or Why I Hate Chatbots (planted 2023). Primary.
8. Appleton, About page. Primary.
9. Appleton, home page and garden notes. Primary.
10. Appleton, Squish Meets Structure: Designing with Language Models (2023 talk, transcript). Primary.
11. Appleton, A Treatise on AI Chatbots Undermining the Enlightenment (2025). Primary.
12. Appleton, Tools for Thought as Cultural Practices, not Computational Objects. Primary.
13. Appleton, Folk Interfaces. Primary.
14. Appleton, Dark Forest and Generative AI, and talks list. Primary, skimmed only. No claim rests on it.
15. Wattenberger, home page, https://wattenberger.com/. Primary.
