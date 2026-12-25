# Don Norman
Who: cognitive scientist and designer, author of The Design of Everyday Things, co-founder of Nielsen Norman Group, early Apple "User Experience Architect" (his title from 1993). He does not claim the term user experience: he credits Brenda Laurel's use of it in 1986, and says only that his Apple group was the first to use it as the title of an activity [12].
Why they matter for screen UI: he gave the field its working vocabulary (signifier, mapping, feedback, conceptual model, the two gulfs). A reviewer can use it to say exactly why a screen fails.

## What they believed
1. Design is communication. The object talks to the user, and the designer is absent when the user arrives. Every handle, switch and label is a message [4].
2. Users build a conceptual model, a story that links parts, reasons and purpose. The designer's model reaches the user only through the "system image" (the product, its labels, its help). If the image is poor, the user builds a wrong model [4][9].
3. Affordance is a relation between an agent and the world. Gibson meant it as real, whether or not anyone sees it. For designers, what counts is what the user perceives. On a screen, you only control perceived affordances [6]. Norman later said "signifier" is the better word: any perceivable cue that tells people where and how to act. It can be built or accidental, physical or social [1][3].
4. The core principles are: visibility (see state and options by looking), good mapping (controls to effects, state to display), continuous feedback, and a coherent conceptual model [1][2].
5. Every action has two gulfs. The gulf of execution is the gap between intent and the actions the system allows. The gulf of evaluation is the effort to read the system state and judge whether the goal was met. Seven stages of action work as a checklist: goal, intention, action plan, execution, perceive, interpret, evaluate [1][7].
6. Evaluation has two parts, perceive and interpret. A cue can be visible and still misread. Fixing visibility does not fix interpretation [7].
7. Errors split into slips (right goal, wrong execution, common in experts on autopilot) and mistakes (wrong goal from a wrong model). "User error" is usually a design error, because the design made the error easy [8][2].
8. Simplicity is not the aim. Capability does not need more features, and ease does not need fewer. The aim is understandable power. Tools to get there: modularity, mapping, a good conceptual model, and a sense of control when things fail [5].
9. User experience is wider than the interface. It covers the whole interaction with a company, its products and services. Meeting the real need comes first. Elegance comes after [10].
10. People think in stories and remember places. A logically neat design can still fail (his example is BMW iDrive: one knob, 700+ functions, nested menus) [4].

## How they worked
- He treats observation of real people as the start of design, then idea generation, prototype, test, repeat. The book frames this as the double diamond: first find the right problem, then solve it [2]. In 2006 he argued that for many projects the order is "design, then study" [13].
- He analyses a failure by stage. Which of the seven stages broke? Was it a gulf of execution or of evaluation? This turns "it feels confusing" into a fixable cause [1][7].
- He reads everyday objects (doors, showers, stoves) as small interface studies, then carries the lesson to software [4].
- He revises his own terms in public. He admitted that "affordance" caused confusion and moved to "signifier" [3][6].

## What they refused
- Blaming the user. Error is a design signal [8].
- "Simple" as a slogan. A one-button phone is simple and useless [5].
- Hidden function behind a single control, as in iDrive [4].
- Greyed-out menu items with no reason given. They show that something exists but not why it is off or how to enable it [4].
- Features piled on for marketing. He names featuritis as a risk, and says complexity is fine but confusion is not [2].
- Treating the interface as the whole of UX [10].

## Decisions to study
- The Bluetooth switch case (NN/g, applying Norman's gulfs). The Windows 10 switch showed state with a label that read like a slider. People read "Off" as the current state when it was the action. The old checkbox worked because the mark alone carried the state. Lesson: state display must not depend on guessing whether a label names the state or the action [7].
- BMW iDrive. One controller for hundreds of functions failed because it merged separate things and hid location. Lesson: spatial, separate controls match how memory works [4].
- Delft hotel shower. The soap dish, handle and rack "told" him what to do. Lesson: shape and placement can carry instruction with no text [4].
- Desire lines and social signifiers (worn grass paths, crowded platforms, "edit wear"). Lesson: use traces of use as cues. On screens this means recent items, read/unread state, scroll position [3].
- Scroll bars as signifiers. A scroll bar shows where you are and how much remains. E-readers lost the book's thickness cue unless designers add one [3].
- NN/g slip remedies: constraints (return date cannot be before departure), suggestions, good defaults, forgiving input formats [8].

## Rules for screen UI (Loupe's reading)
1. Every interactive element must look interactive, and every non-interactive element must not. Check: show a screenshot to someone for 5 seconds with no hover. They must name which items they can click or tap. Flat text links that match body text fail.
2. Show system state in a form that needs no interpretation. Check: for each toggle, ask "does the label name the state or the action?" If both readings are possible, change it. Avoid double negatives such as a "Hide notifications" switch showing "Off" [7].
3. Give feedback for every action, and make it match the action. Check: tap each control. Something visible must change at once (press state, new state, message). No silent success and no silent failure.
4. Map controls to effects by position and form. Check: a control that changes a thing sits next to or on that thing, and its direction matches the result (up is more, right is forward).
5. Make one coherent model for the whole product. Check: write the model in two sentences ("items live in lists; lists live in projects"). Each screen must obey it. Any screen that needs an exception to the sentences is suspect.
6. Treat each error as a design fault. Check: for each form field, list the likely slip. A constraint, default or format fix must exist before an error message does [8].
7. Error messages state the problem, the cause and the fix, in plain words. Check: no codes, no blame ("You entered..."), and a next action present.
8. Disabled controls explain why. Check: a disabled button has a visible reason or a hint on tap or hover.
9. Do not remove capability to look simple. Hide it by structure (grouping, progressive reveal), not by deletion. Check: list the tasks the old design supported. All must still be reachable [5].
10. Use cues of use (position, progress, recent, unread) where physical objects would show wear. Check: a user can tell where they are and how much is left in any long list or flow [3].
11. Fix the cause by stage. When a user fails, name the stage (perceive, interpret, plan, execute) before you change the design. Check: the review note names the stage.

## Tensions
- Raskin says "intuitive" is only "familiar". Norman agrees in part (people use prior models) but still wants signifiers that carry new users, not habit alone [9].
- Norman defends visible controls. Victor and Raskin (in different ways) want less interface, and Victor wants less interaction [see bret-victor.md].
- Tog's autonomy and Norman's constraints can clash: forcing functions limit choice. Norman's answer is to force only where error is costly.
- Norman's "affordance" talk invited a decade of misuse (every shadow called an affordance). Even he dropped it. An AI should use "signifier" and say what perceivable cue it means.
- His examples are mostly physical. On a flat screen, nothing has weight or depth, so every cue must be drawn. The mapping idea transfers, but "natural" mapping is weaker on a screen.

## Sources
1. https://en.wikipedia.org/wiki/The_Design_of_Everyday_Things (secondary; concepts, seven stages, gulfs)
2. https://jnd.org/books/the-design-of-everyday-things-revised-and-expanded-edition/ (primary, publisher page and table of contents)
3. https://jnd.org/signifiers-not-affordances/ (primary, 2008 column)
4. https://jnd.org/design-as-communication/ (primary, about 2004: the page links a Chinese translation dated December 2004)
5. https://jnd.org/simplicity-is-not-the-answer/ (primary, 2008)
6. https://jnd.org/affordances-and-design/ (primary)
7. https://www.nngroup.com/articles/two-ux-gulfs-evaluation-execution/ (secondary, NN/g)
8. https://www.nngroup.com/articles/slips/ (secondary, NN/g)
9. https://www.nngroup.com/articles/mental-models/ (secondary, NN/g)
10. https://www.nngroup.com/articles/definition-user-experience/ (primary, Norman and Nielsen)
11. https://jnd.org/ (primary; the quotes "Simplicity is in the mind, complexity is in the world" appear there)
12. https://jnd.org/where-did-the-term-user-experience-ux-come-from/ (primary, 2023; his own account of the name of his Apple office and of Brenda Laurel's earlier use)
13. https://jnd.org/why-doing-user-observations-first-is-wrong/ (primary, Interactions, 2006)

Note: no full book text was read. Book content comes from the publisher page, Wikipedia and Norman's essays. The profile (`profiles/don-norman.md`) also read the 2013 preface of The Design of Everyday Things and two chapters of Design for a Better World, which he posts on jnd.org. Items 7 to 9 apply his ideas and are NN/g's reading, not his words.
