# Andy Matuschak and Michael Nielsen
Contents: Who, Life and influences, What they believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.

Who: Andy Matuschak, an independent applied researcher on tools for thought, and Michael Nielsen, a writer and researcher. Where: online; their joint work is in "Quantum Country" and the essay "How can we develop transformative tools for thought?" (2019) [3][4]. With Shan Carter (Google Brain at the time), Nielsen also wrote "Using Artificial Intelligence to Augment Human Intelligence" (Distill, 4 Dec 2017) [1]. Why they matter: they give the strongest case that AI should change how people think, not only do their tasks for them. They also give a method for testing a tool for thought: build, watch real users, repeat.

## Life and influences
- Matuschak's site says: "I'm an applied researcher, focused on creating user interfaces that expand what people can think and do." His present focus is an augmented book that helps people understand, remember and use what they read. He is funded by patrons. He helped build iOS at Apple and led R&D at Khan Academy [5].
- The site's own list says most of his "Letters from the lab" are first written for patrons and some are made public later [5]. Several newer pages on AI-aided malleable software, "convivial" learning and "two accidental tyrannies" were not readable when I fetched them (404 or patron-only). This file does not cover them.
- Nielsen's wider biography (physicist, author, open-science writer) is unverified here. His credited place in the sources is "YC Research" on the Distill essay [1].
- Influences named in their essays: Engelbart and Alan Kay [1][3], Schön (reflecting-in-action) and Herb Simon (sciences of the artificial) [9], and the history of notations such as Hindu-Arabic numerals [3].

## What they believed
- Two views of what computers are for. Cognitive outsourcing: the computer is an oracle that does the thinking. Cognitive transformation: the computer changes the operations and representations we think with. The second is the deeper idea of intelligence augmentation [1].
- Good tools offer interface primitives that users can internalise, as with Photoshop or a spreadsheet. After use, the primitive becomes part of how the user thinks [1].
- Generative interfaces are a "cartography" of a model: they let people explore what a model knows and bring it into their own creative work [1]. Examples: a font tool whose sliders move along learned directions (bolder, italic, condensed, serif), and iGAN, where the user sketches and the model fills in realistic shoe images [1].
- Tools for thought need a medium that does the job, not a pretty wrapper. The mnemonic medium (Quantum Country) puts spaced-repetition review inside an essay, so the reader remembers what they read [3][4].
- Books alone do not work for most readers. The transmission view of reading fails because understanding needs active practice over time [6]. This is the basis for AI that scaffolds reading and recall.
- Invention of tools for thought is slow and a public good. Few companies fund it, so research needs patrons and open work [3].
- Matuschak (2024): when AI is strong, what remains worth learning is what cannot be outsourced. He contrasts tasks with a clear target (translate code from one language to another), which AI can take over, with contingent ones (compose a cello concerto, design a product), where you discover what you want while doing [9]. For contingent work you still need to steer: notice what is wrong, say what you want, and judge by taste [9].

## How they worked
- Nielsen and Matuschak built Quantum Country as a live experiment. They collected review data from real readers and changed the design from it [3][4].
- Matuschak runs Wizard-of-Oz experiments. In 2023 he acted as a personal learning coach for one adult learner ("Alex") for a month, doing by hand what a future system might do. He wanted one person to feel "impossible superpowers" before scaling [7].
- He notes two learner types: syllabus learners (an outside course drives the loop) and exploration learners (curiosity drives it). Neither gives the pressure needed to design for deep learning. A live personal project does [7].
- Carter and Nielsen mix a survey of technical work with prototypes and open questions. The essay is itself interactive (Distill format) [1].

## What they refused
- "AI as oracle" as the only picture [1].
- The idea that reading a book transmits knowledge [6].
- Tools that look educational but do not change what the learner can do. This is my inference from one note title on his site, "Escaping educational aesthetics" [5]. Unverified: I did not read that note.
- Guessing future model power. He prefers "bright lines" of tasks that cannot be fully handed over [9].
- Cold, remote explanation. The 2019 essay prefers works that give an emotional understanding (it contrasts a text with a video on mathematics) [3]. The word "efficiency" is my gloss, not theirs.

## Decisions to study
- The mnemonic medium: prompts appear inside the text, at spaced intervals, with the reader in control [3][4].
- The font tool: a handful of named directions in a latent space, shown as sliders over a live preview [1].
- iGAN: the user draws a rough shape and colour, the model makes a realistic result, and the user nudges it [1].
- Executable books: essays whose figures are live, so the reader can make and test things [3].
- Wizard-of-Oz coach: simulate the AI with a human first [7].
- Insight through making: the tool-maker builds real artifacts with the tool, and the artifacts reveal design problems [3].
- Teaching steering: learn to see what is off in a result and say it [9].

## Techniques and numbers
- Distill essay dates: 4 Dec 2017. Models named: GAN-based interfaces from Zhu and others (2016); attribute vectors from Larsen and others, used in the font tool [1].
- iGAN training data: about fifty thousand shoe images from Zappos [1].
- Four attribute vectors in the font tool: bolding, italic, condensing, and a user-defined serif [1].
- The thought experiment in the 2019 essay: imagine Hindu-Arabic numerals as a new "medium" with its own tools, to show how powerful notation changes thought [3].
- Wizard-of-Oz study: one learner, four weeks, six-month study plan [7].

## Rules for screen UI (Loupe's reading)
1. Teach the user a primitive they can keep. Check: after a week of use, can a user do the core move without the AI? If not, the AI is an oracle, not a tool.
2. Offer named directions, not only a prompt. Check: for generated content, at least two sliders or handles change an attribute with live preview.
3. Let the user draw or sketch the intent. Check: for visual or layout output, rough direct input is accepted as well as words.
4. Put practice in the flow. Check: for learning content, review prompts sit inside the content, not in a separate app.
5. Keep the reader in control of schedule. Check: the user can skip, defer or turn off prompts without penalty.
6. Make figures live. Check: any explanation of a system has an interactive figure the user can change.
7. Support contingent tasks with exploration, not completion. Check: for open design tasks, the UI helps compare options and see consequences, and does not only produce one answer.
8. Help the user steer. Check: the UI points out what to look at in a result (differences, risks, choices) so the user can judge.
9. Test with one real person first. Check: before building a feature, you did it by hand for a user and watched their emotion, not only their clicks.
10. Treat delight as a design goal. Check: you can name the moment the user feels more capable, and that moment is in the first session.
11. Avoid educational decoration. Check: no badges, confetti or mascots where a real change in ability would be the reward.

## Tensions
- Cognitive transformation (Carter and Nielsen) vs the helper default of cognitive outsourcing in most AI products. HAX and PAIR mostly assume tasks are being done for the user [see hax-guidelines.md, pair-guidebook.md].
- Matuschak's "worth learning" list depends on a guess that some tasks stay contingent. He says plainly that tractable tasks will be taken [9].
- The 2017 Distill examples use GAN-era tools (fonts, shoes). Modern models make the interface idea more general but give less direct latent control. Lee covers the language-model version [see litt-lee-inkandswitch.md].
- Quantum Country is a long-form learning product. Its rules do not carry directly to quick utility apps. Rules 4 to 6 apply best to education and reading.
- Mnemonic medium and calm design agree on user control, but spaced prompts add interruptions. Their design makes them optional.

## Go deeper
- Carter and Nielsen, Using Artificial Intelligence to Augment Human Intelligence: https://distill.pub/2017/aia/.
- Matuschak and Nielsen, How can we develop transformative tools for thought?: https://numinous.productions/ttft/.
- Matuschak, Why books don't work: https://andymatuschak.org/books.
- Matuschak, What's worth learning if we have AGI?: https://andymatuschak.org/worth-learning-agi.
- Quantum Country: https://quantum.country/.
- Matuschak, Becoming a Wizard-of-Oz learning assistant: https://andymatuschak.org/woz-learning.

## Sources
1. Shan Carter and Michael Nielsen, Using Artificial Intelligence to Augment Human Intelligence, Distill, 4 Dec 2017, https://distill.pub/2017/aia/. Primary. Read in substance, not every section.
2. Matuschak, home page, https://andymatuschak.org/. Primary. Gives his bio.
3. Andy Matuschak and Michael Nielsen, How can we develop transformative tools for thought?, Oct 2019, https://numinous.productions/ttft/. Primary. Read substantially.
4. Quantum Country, https://quantum.country/. Not fetched (no response). Claims about it rest on the 2019 essay [3].
5. Matuschak, site index and notes list (the navigation text lists his essays and projects). Primary.
6. Matuschak, Why books don't work, https://andymatuschak.org/books. Primary.
7. Matuschak, Becoming a Wizard-of-Oz learning assistant, https://andymatuschak.org/woz-learning. Primary. Date unverified.
8. Matuschak, Ethics of AI-based invention: a personal inquiry. Only the title was seen, in the site index. Not read. No claim rests on it.
9. Matuschak, What's worth learning if we have AGI?, Mar 2024, https://andymatuschak.org/worth-learning-agi. Primary.
Unverified: Nielsen's career details; Quantum Country's numbers; any claims about Matuschak's newest essays on coding agents and malleable software, which I could not read.
