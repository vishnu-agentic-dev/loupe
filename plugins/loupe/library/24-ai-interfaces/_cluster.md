# Human-AI interaction
Contents: Covers, Ideas the field shares, Main disagreements, The 10 strongest rules for screen UI, Techniques and numbers worth adopting, What is new compared with the canon, Best sources to go deeper.

Folder: 24-ai-interfaces/. Seven subject files. Sources are primary pages, PDFs and official JSON feeds. Key claims were re-checked against the pages in a later pass.

## Covers
- hax-guidelines.md: strong. The full CHI 2019 paper (18 guidelines, method, 785 examples) was read in full, and Horvitz's 1999 mixed-initiative paper was read for its 12 principles and LookOut. The HAX toolkit pages were thin (one summarised page).
- pair-guidebook.md: strong. Six PAIR chapters read in full plus Lovejoy's essay. The data-collection chapter was only fetched, not studied.
- apple-ai-guidelines.md: medium. Only two HIG pages exist on the subject, and both were read in full. The file is complete but short on source count.
- shape-of-ai.md: strong on patterns (about 10 pages read, 8 in full) and on six NN/g articles. The site grows, so newer patterns may be missing.
- wattenberger-appleton.md: strong. Six Wattenberger essays and seven Appleton pages read, including a full talk transcript. Wattenberger's employer is only what her home page says.
- litt-lee-inkandswitch.md: strong for Litt (seven essays in full), Ink & Switch (two long essays), and Lee (six posts). Two Lee URLs were 404.
- matuschak-nielsen.md: thin on the newest AI work. The Distill essay, the 2019 tools-for-thought essay and three Matuschak essays were read. Newer pages on agents, malleable software and "tyrannies" were 404 or patron-only. Nielsen's wider biography is unverified.

## Ideas the field shares
1. Calibrated trust is the goal, not maximum trust. Users should know when to rely and when to check (PAIR, HAX G2 and G11, Apple, Appleton on capability gaslighting).
2. Say what the system can and cannot do, at first contact and where it fails (HAX G1 and G2, PAIR onboarding, Apple limitations, Shape of AI caveat and wayfinders).
3. Mistakes are normal, so design recovery first: edit, undo, retry, alternatives (HAX G9 and G10, PAIR error taxonomy, Apple corrections, Shape of AI branches).
4. Match friction to risk. Act quietly on small, reversible things. Confirm before costly or harmful ones (Horvitz's cost-benefit rule, Shape of AI verification and action plan, Apple destructive-action advice, Litt's autonomy slider).
5. A blank prompt box is not an interface. Add scaffolds: examples, controls, modes, presets (Wattenberger, Shape of AI initial CTA, NN/g articulation barrier, Appleton).
6. Words and direct manipulation are complementary. Use words for rough direction and pointing, sliders or dragging for fine control (Litt's precepts, Wattenberger's Sketchpad and VisiCalc, Lee, Carter and Nielsen's font tool, NN/g hybrid UIs).
7. Keep the human's own thinking in play. Do not become the "operated machine" (Wattenberger's no man's land, Litt's teleportation and understanding essays, Appleton's critical professor, Matuschak on contingent tasks, Carter and Nielsen's cognitive transformation).
8. Show the process, but in bounded form: plan, steps, sources, "because you did X" (HAX G11, PAIR explainability, Shape of AI stream of thought and footprints).
9. Users control memory, learning and data (HAX G13, G15 and G17, PAIR feedback and control, Apple privacy and on-device guidance, Shape of AI memory, Ink & Switch local-first).
10. Keep known UI stable and put AI output in a fixed zone (HAX G14, PAIR habituation advice).
11. Make AI features optional with a non-AI path (PAIR automate vs augment, Apple, Litt on GUIs for repeated work).
12. Users should be able to shape their tools (Ink & Switch malleable software, Litt, Appleton's folk interfaces, Wattenberger's tool vs machine).

## Main disagreements
- Chat vs not chat. Shape of AI and NN/g treat chat as a base to improve. Wattenberger, Appleton, Litt, Lee and Carter and Nielsen say chat is the wrong default for many tasks. Litt's middle: chat is right for open questions, wrong for pointing, repeated flows and display.
- Assistant vs HUD. HAX, PAIR and Apple assume a feature that suggests or acts. Litt (after Weiser) says make users aware of more with no agent in the loop.
- Explain everything vs keep the screen calm. PAIR and Shape of AI favour visible reasons and plans. Weiser, Rams-like calm and Apple favour fewer elements. Resolution in sources: explanations scale with stakes and sit one tap away.
- Remove friction vs keep it. Product teams sell speed. Litt (teleportation, Borgmann), Wattenberger and Matuschak want good friction kept where it builds understanding.
- Generated or personalised UI (NN/g) vs stable UI (HAX G14, PAIR). Generate content and options. Keep controls in place.
- Challenging AI (Appleton) vs predictable AI (HAX, PAIR). Opt-in personas resolve most of it.
- Users should understand to verify (common view) vs understand to participate (Litt 2026).
- Evidence: HAX, PAIR and NN/g rest on user studies. The essays by Wattenberger, Appleton, Litt and Lee rest on argument and prototypes. Treat them as strong hypotheses.

## The 10 strongest rules for screen UI
1. Never ship a bare prompt box. Check: the first screen shows at least two example inputs or a set of controls, plus one stated limit ("It works best when...").
2. Put correction beside every output. Check: from any AI result the user can edit, undo, regenerate or choose another option in one tap, with no re-prompt.
3. Match confirmation to risk and reversibility. Check: every action is tagged auto, light check or hard confirm, and anything destructive, costly or sent to others is hard confirm or has clear undo.
4. Show confidence only where it changes the next action. Check: each cue maps to accept, check or choose. Low confidence shows 2 to 4 options or asks. High confidence just shows. No bare percentages.
5. Give a short reason, scaled to stakes. Check: "Because you did X" is one tap away for any result involving money, health, safety or work, and absent for trivia.
6. Show a plan before long or costly runs, and state while running. Check: the plan is editable, and the run shows queued, running, waiting, error, done with a specific noun-and-verb message.
7. Keep the interface still. Check: turn the AI off and no control moves. AI output lives in a fixed zone. Persistent items never reorder because a model changed its mind.
8. Pair words with pointing and fine controls. Check: any text result has selectable parts that can be quoted in a follow-up, and at least one slider or toggle for tone, length or style.
9. Make memory, data and learning visible and resettable. Check: one screen lists what the AI remembers and watches, with edit, scope and reset reachable in two taps. Feedback buttons say what changes ("Show less X").
10. Ship a non-AI path and keep the user's skill alive. Check: with the model off the task still completes. Steps that build understanding (naming, choosing, reading) are kept when learning is the goal.

## Techniques and numbers worth adopting
- 18 HAX guidelines in four phases (initially, during, when wrong, over time), with six confusable pairs to test reviewers (1/2, 1/11, 3/4, 4/13, 12/13, 15/17). Study base: 49 practitioners, 20 products, 785 examples [hax-guidelines.md].
- Horvitz's 12 mixed-initiative principles. Core: act only when expected benefit beats cost, and ask when unsure [hax-guidelines.md].
- PAIR error taxonomy, five feedback wording levels, and trust factors (ability, reliability, benevolence) [pair-guidebook.md].
- Offer 2 to 4 diverse options, most likely first. Apply a confidence floor to proactive output [apple-ai-guidelines.md].
- Shape of AI's six pattern types (wayfinders, inputs, tuners, governors, trust builders, identifiers) as a review checklist [shape-of-ai.md].
- Action plan in two forms, advisory or contractual. Verification triggers: harm, scope, reversibility [shape-of-ai.md].
- NN/g: accordion editing and apple picking. Four degrees of anthropomorphism. Sycophancy: reset sessions, avoid strong opinions in prompts [shape-of-ai.md].
- Context as controls, not typed text. Temperature: 0 predictable, over 0.7 more original. Prompt chaining and "spell-check sized" tools [wattenberger-appleton.md].
- Autonomy slider: tight loop for core work, loose background runs for secondary work. /explain-diff structure: background, intuition, details [litt-lee-inkandswitch.md].
- Local-first seven ideals as a pass or fail list per app [litt-lee-inkandswitch.md].
- Feature steering with sliders over a live preview. Wizard-of-Oz: do the AI's job by hand for one real user first [matuschak-nielsen.md].

## What is new compared with the canon
- Output is probabilistic. Norman's feedback and error ideas need a new layer: confidence, calibrated trust, and an error taxonomy. This field supplies it.
- The "interface agent" debate of 1992 comes back. Weiser's invisible computer is applied by Litt as the HUD. This extends the canon's Weiser and Raskin lines to LLMs.
- Chat is a command line. This challenges the idea that natural language is the end state of simple interfaces. It agrees with Victor and Kay: direct manipulation and visible state beat a stream of text.
- Plan, run and evidence as separate views is new. There is no equivalent in Rams, Apple's older HIG or Nielsen's ten heuristics.
- Understanding is the bottleneck. Efficiency alone is not the goal. This revises Tufte-and-Krug minimalism: remove clutter, not the user's chance to think.
- Calm design and explanation can conflict. The canon says "less, but better". This field adds a rule: scale reasons with stakes, and keep them one tap away.
- Malleable software and local-first add a user-as-maker axis the canon covers only through Kay and Alexander.
- For a glanceable device (a watch, a vehicle display): HAX G3 and G8 (timing, dismissal), Apple's on-device and confidence-floor advice, Litt's HUD (show senses, no talk), and the no-network path apply most.
- For voice and dictation apps: correction beside output, 2 to 4 options on low confidence, action plan or confirm before sending, specific progress text, and a clear limit statement at first use.

## Best sources to go deeper
- Amershi and others, Guidelines for Human-AI Interaction (CHI 2019) and Horvitz 1999.
- Google PAIR People + AI Guidebook: https://pair.withgoogle.com/guidebook/.
- Apple HIG: Machine learning and Generative AI.
- Shape of AI: https://www.shapeof.ai/.
- NN/g: AI Is First New UI Paradigm in 60 Years; Accordion Editing and Apple Picking.
- Wattenberger: Why Chatbots Are Not the Future; Chat is AI's command line.
- Appleton: Squish Meets Structure; Language Model Sketchbook.
- Litt: Enough AI copilots! We need AI HUDs; Is chat a good UI for AI?; AI as teleportation.
- Ink & Switch: Malleable software; Local-first software.
- Lee: Thoughts at the boundary between machine and mind; Synthesizer for thought.
- Carter and Nielsen, Distill 2017; Matuschak and Nielsen, How can we develop transformative tools for thought?
