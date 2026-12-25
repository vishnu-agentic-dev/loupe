# Interaction design as a discipline
Contents: Covers, Ideas the field shares, Main disagreements, The 10 strongest rules for screen UI, Techniques and numbers worth adopting, What is new compared with the canon, Best sources to go deeper.

Covers:
- `bill-moggridge.md`: thin. His book interviews (designinginteractions.com) were offline. I read one column of his, an obituary and Wikipedia.
- `bill-verplank.md`: medium. His full Sketchbook was read, so the ideas are strong. The Plank paper could not be read. Biography and talks are thin.
- `alan-cooper.md`: strong. Primary essays and book excerpts (Myth of Metaphor, About Face 4 chapter 1, Inmates sample, Dubberly interview).
- `brenda-laurel.md`: medium. Book samples, a GDC keynote and interviews. The body of the book was not read in full.
- `dan-saffer.md`: thin. The *Microinteractions* text was not readable. Only the five-part list, a secondary summary, two Wired essays and CMU AI pages were read.
- `jon-kolko.md`: strong. His whole free essay archive was available.

## Ideas the field shares
1. Behaviour is the material, not the shape. (Moggridge, Verplank, Cooper, Kolko.) Computers made responses plastic [Verplank], and the GRiD story showed the software mattered more than the case [Moggridge].
2. Ask three questions of every control: how do I do, how do I feel, how do I know. (Verplank.)
3. Design for time. Words, pictures, objects and time are four dimensions [Moggridge, from Crampton Smith]. Transitions are as important as states, and users get interrupted [Laurel, with Norman].
4. Goals last, tasks change. (Cooper, echoed by Kolko's focus on value and outcomes.)
5. Design for a specific person, not "the user". (Cooper's personas, Kolko's insight statements and value proposition.)
6. Show the model the user already holds. Match the represented model to the mental model, not to the code. (Cooper, Verplank's "know".)
7. Metaphor is a weak base. Prefer idioms, or look for something richer. (Cooper, Laurel's "alternatives to metaphor", Verplank's "beware fanatics".)
8. Keep many options alive and separate making from judging. (Verplank, Moggridge's loop of alternatives and prototypes, Kolko's wall.)
9. Synthesis, not data, makes the idea. Group evidence from the bottom up and write one clear sentence. (Kolko, Cooper's persona and goals work.)
10. Small details make the feel. (Saffer's microinteractions, Kolko's craft, Eames' line that Saffer quotes.)
11. Mixed teams make better products. (Moggridge's "shared mind", Cooper's two-person pairs, Kolko's studio.)
12. Intent and ethics are design matters. (Laurel on emotional outcomes, Kolko on manipulation, Saffer on teaching algorithms human needs.)

## Main disagreements
- **Design first or prototype first.** Cooper wants goal-directed design before code, with designers apart from programmers. Moggridge, IDEO and Verplank favour fast prototypes and many alternatives. Verplank also warns against a single design iterated [alan-cooper.md, bill-verplank.md].
- **Is design thinking real.** Moggridge defends it as an evolved, tacit process. Norman calls it a useful myth. Kolko notes its backlash and ties it to participatory design [bill-moggridge.md, jon-kolko.md].
- **Personas versus empathy.** Cooper builds a precise archetype. Kolko builds from observed behaviour and abductive insight, and doubts requirement lists. Cooper's own goals are close to a requirements model [alan-cooper.md, jon-kolko.md].
- **Compromise.** Cooper balances people, business and technology as odds that multiply. Kolko says great products do not need compromise [alan-cooper.md, jon-kolko.md].
- **Metaphor.** Cooper says it is a myth. Laurel keeps a dramatic frame and asks for better alternatives. Verplank treats it as part of the cool-versus-hot choice [alan-cooper.md, brenda-laurel.md, bill-verplank.md].
- **Engagement versus calm.** Laurel wants a rising action and felt presence. Saffer wants delight in details. The canon (Rams, Ive) and Cooper's polite software want quiet. A glanceable display usually sides with quiet, with care for transitions.
- **Testing.** Cooper moved effort from late usability testing to early design. Nielsen and Krug (canon) lean the other way.

## The 10 strongest rules for screen UI
1. Write the do/feel/know line for every control. Check: three short lines per control, and "know" never says "they will figure it out". (Verplank)
2. Design for one primary persona with named goals before drawing a screen. Check: a one-page persona exists and each screen names the goal it serves. (Cooper)
3. Start flows from a goal, not a task or a feature. Check: the flow's first line is a goal sentence, and steps that serve only the tool are cut. (Cooper)
4. Choose button or handle on purpose. Check: continuous values use drag, slider or dial, with a stepped or typed path for precision. (Verplank)
5. Design transitions and the return from interruption. Check: after 30 seconds away, the screen shows where the user was and the next step without a tap. (Laurel, Moggridge's time dimension)
6. Write insight statements and a value proposition, then use them to cut features. Check: each feature ties to the one-sentence value proposition or goes on a "later" list with a reason. (Kolko)
7. Treat each small moment as a microinteraction with trigger, rules, feedback and loop. Check: the main five moments per screen are written down in four parts, and feedback sits where the trigger was. (Saffer)
8. Let people correct and direct automatic or AI behaviour. Check: each automatic choice has a "not this" control, and AI features offer directing, monitoring, iterating and approving. (Saffer)
9. Prefer idioms to metaphors and undo to "Are you sure?". Check: no real-object skeuomorph without a new function, and confirmation boxes appear only for actions that cannot be undone. (Cooper)
10. Sketch several alternatives and judge them in a separate pass. Check: three sketches exist for each key screen before it is built, and the reasons for the choice are written. (Verplank, Moggridge)

## Techniques and numbers worth adopting
- Do/feel/know audit; button versus handle; path versus map knowledge; Lynch's five parts (landmark, district, edge, path, node) applied to modes and flows [Verplank].
- Persona page (name, photo, job, goals, one quote), one primary persona, three scenario types (context, key path, validation) [Cooper].
- Three models: implementation, mental, represented [Cooper].
- Four dimensions: words, visual, physical, time [Moggridge, secondary].
- Aristotle's six elements as a flow checklist; the whole action with a rising shape [Laurel].
- Five microinteraction parts; the Zone of Decision (yellow 3 to 5 s, decision in about 1 s) [Saffer].
- Empathic process: observe, transcribe, explode into utterances, group bottom-up with action names, ask Why, insight statements, value proposition, hero flows [Kolko]. For small teams run it with 10 to 20 notes, not thousands (my scaling).
- Reframing: frame equals entity plus context plus embodiment [Kolko].
- Research quantities from Purple Moon: about 1,100 children in dyads, about 10,000 questionnaires [Laurel]. The scale is for a company, not a small team.
- Plank haptic numbers were cut: the paper could not be read, so nothing is verified. For a knob, use the button-or-handle rule and the detent check in the Verplank file.

## What is new compared with the canon
The canon file for interaction (Norman, Victor, Kay, Raskin, Tognazzini, Apple HIG, Tufte, Nielsen and Krug) is about how a screen works. This cluster adds how the design is found and framed.
- **Goals over tasks.** Cooper answers Norman's activity-centered design with the point that activity says what, not why.
- **Do/feel/know and path versus map.** A compact frame for controls and for novices versus learners.
- **Dramatic arc and resumption.** Laurel's whole action, with transitions and reminders for interrupted users.
- **Microinteraction anatomy.** A parts list for the small moments the canon treats under feedback and response time.
- **Synthesis as a skill.** Kolko's method gives a path from raw research to a sentence that cuts features. The canon says "test with 5 people" but not how to reach the idea to test.
- **Personas as a tool, and its limits.** Cooper's strict persona against Kolko's empathy.
- **The AI verbs.** Directing, monitoring, iterating, approving (Saffer, 2026), and the call to correct the algorithm. Not in the canon.
- **Ethics of intent.** Laurel and Kolko both ask the designer to own the behaviour change a product aims at.
- **Time-boxed craft.** Kolko's argument that tools commoditise the work and that hand craft restores judgment.

## Best sources to go deeper
- Verplank, Interaction Design Sketchbook: https://ccrma.stanford.edu/courses/250a-fall-2004/IDSketchbok.pdf
- Cooper, The Myth of Metaphor: http://web.cs.wpi.edu/~dcb/courses/CS3041/Myth-of-Metaphor.pdf
- Dubberly on Cooper's process: http://www.dubberly.com/articles/alan-cooper-and-the-goal-directed-design-process.html
- Kolko, Abductive Thinking and Sensemaking: https://www.jonkolko.com/writing/abductive-thinking-and-sensemaking
- Kolko, A Process for Empathetic Design: https://www.jonkolko.com/writing/a-process-for-empathetic-design
- Laurel, Computers as Theatre sample: https://www.informit.com/content/images/9780321918628/samplepages/0321918622.pdf
- Laurel, New Players, New Games: http://www.tauzero.com/Brenda_Laurel/Recent_Talks/NewPlayersNewGames.html
- Saffer on AI interaction: https://hcii.cmu.edu/news/looking-ahead-ai-needs-ui
- Moggridge, Design Thinking: Dear Don: http://www.core77.com/blog/columns/design_thinking_dear_don__17042.asp
- Gaps to fill later: the *Designing Interactions* interviews (site offline), and the *Microinteractions* book text (not readable).
