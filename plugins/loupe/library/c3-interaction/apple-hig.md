# Apple Human Interface Guidelines
Who: Apple's public design rulebook. The first Apple II guide was drafted by Bruce Tognazzini in 1978. A combined Apple II and Macintosh "Apple Desktop Interface" edition came in 1987. The current HIG is a web document that covers iOS, iPadOS, macOS, tvOS, watchOS and visionOS [16].
Why they matter for screen UI: it is the most complete, checkable statement of what Apple means by "simple and clear". It has numbers (sizes, contrast, padding) that an AI can apply.

Contents: Limits of this file, The eight principles (June 2026), What they believed, How they worked, What they refused, Decisions to study, Rules for screen UI, Tensions, Sources.

## Limits of this file
The 1987 original text was not readable. archive.org is blocked in this environment, and the old Apple library page did not return its text. The classic Mac list (metaphors, direct manipulation, see-and-point, feedback, consistency, WYSIWYG, user control, forgiveness, perceived stability, aesthetic integrity) is NOT sourced here. The "clarity, deference, depth" trio was an iOS 7 era framing. It is not stated on the current pages I fetched. Everything below comes from the current HIG pages (JSON content behind developer.apple.com) unless marked.

## The eight principles (June 2026)
Apple "reintroduced" design principles on 8 June 2026 [18]. They are "tools to help you weigh competing priorities", not rules [18].

| Principle | In one line | What it asks |
|---|---|---|
| Purpose | Make something meaningful | Create value, keep focused, find new ways to solve the problem |
| Agency | Let people do things their own way | Stay out of the way, give freedom to explore, help people recover from mistakes |
| Responsibility | Act in people's best interest | Be transparent about what the product does and why; collect only the data it needs |
| Familiarity | Build on what people know | Known concepts, consistent visuals and behaviour, clear feedback |
| Flexibility | Adapt to diverse contexts and needs | Design for everyone, preserve context, many input methods, care on every platform |
| Simplicity | Be clear and direct | "Simplicity isn't minimalism": include just what is necessary, be concise, establish hierarchy |
| Craft | Care about every detail | Quality sets the tone; experiment and iterate; shipping is not the finish line |
| Delight | Make it human | Name the emotion, create defining moments, "don't mistake delight for decoration", consider the whole |

The key line for minimal design: simplicity "isn't minimalism". The aim is "a focused, useful experience that keeps the important things close by and lets the others fall away" [18].

## What they believed
1. Match the weight of feedback to the weight of the news. Passive for status, interrupting for a warning that prevents data loss [1].
2. Do not warn when the loss is the expected result. The Finder does not ask each time you trash a file. Alerts lose force if overused [1].
3. Most actions should simply succeed with no confirmation. People expect success and mainly need to hear about failure. Confirm only important things (a payment) [1].
4. Explain why a command cannot run [1].
5. Hierarchy comes from order, alignment, grouping and indentation. People assume aligned items are related and indented items are subordinate. Negative space, shapes or separators show relation [3].
6. Use progressive disclosure. Too many choices make it hard to find and to understand what is there. Hide detail behind disclosure, menus, nested views [3].
7. Controls and content are different layers. The Liquid Glass material forms a functional layer above content. Do not use it in the content layer, and use it sparingly in custom controls [10][3].
8. Limit onscreen controls. Make secondary actions discoverable with little effort [2].
9. Forgiveness: let people undo many times, show the result of an undo, name the action ("Undo Typing"). Undo also helps people explore safely [6].
10. Modality needs a clear benefit. Keep modal tasks short, give an obvious exit, name the task, do not stack modals [7].
11. Teach by doing. Onboarding should be fast, optional, interactive, and contextual. Provide sensible defaults so setup can wait [9].
12. The best loading finishes before people notice. Show something at once, load in the background [8].
13. Motion has a job. It conveys status or gives feedback. It should be brief, precise, optional, and cancellable. Avoid it on frequent interactions [5].
14. Never rely on one channel. Pair colour with text or shape, sound with haptics, motion with a static cue [1][4][12].
15. Design for the body and the setting. iPhone is held in one or two hands at a foot or two. Middle and bottom reach is easiest [2]. On a Mac, use large displays to cut nesting and modality, and support keyboard shortcuts and resizing [14].

## How they worked
- Platform first. Each platform section starts from device facts: display, ergonomics, inputs, typical session length [2][14].
- Use the system component whenever one exists. It brings accessibility, motion and appearance rules free [4][13].
- Test at the extremes. Preview with the largest and smallest layouts, different text sizes and locales, in bright and dim light [3][12].
- Layout follows available space (size classes), not device model or orientation. Functionality stays the same. Only the amount shown changes [3].
- The guideline is written as "do this, because this happens to people". Most items carry a reason.

## What they refused
- Alerts for trivia [1].
- A modal task that becomes "an app within your app" [7].
- Gratuitous or required animation. Making people wait for it [5].
- Light font weights at small sizes (avoid Ultralight, Thin, Light) [11].
- Same colour for different meanings, and colour as the only signal [12][4].
- Custom multi-finger gestures for frequent actions. A gesture with no button alternative [4].
- Auto-dismissing timed UI that people may need longer to read [4].
- Redefining standard undo gestures [6].
- Mixing many typefaces [11].
- Splash and licence text that delays first use [9].
- Hard-coded system colours and size-based layout decisions [12][3].

## Decisions to study
- Feedback by importance: Mail shows last update and unread count quietly in the toolbar. Data-loss warnings interrupt. Lesson: two channels, chosen by stakes [1].
- Undo as a labelled, visible action ("Redo Bold", scroll to the restored paragraph). Lesson: undo works only if the user can predict and see its effect [6].
- Dynamic Type. Layout stacks, rows grow, and not all text scales (tab titles stay). Lesson: design for text growth as a first-class case [3][11].
- Liquid Glass versus standard materials. Controls float above content in their own layer. Lesson: separate the control layer from the content layer by material, not by heavy borders [10].
- One prominent button per view (two at most). Same-size buttons for equal options. Prominence by style, not size [13].
- watchOS: avoid indeterminate spinners, send a notification when done. Lesson: do not hold attention you do not need [1][8].

## Rules for screen UI (Loupe's reading)
1. One primary action per view. Style it as prominent, keep others quieter. Check: count filled or accented buttons per screen. More than two fails. Equal options share the same size [13].
2. Minimum hit area 44 x 44 pt on touch (60 x 60 pt in visionOS). Space controls: about 12 pt around bezeled controls, about 24 pt around unbezeled ones. Check: measure the hit region, not the glyph [4][13].
3. Text contrast at least 4.5:1 for text up to 17 pt, 3:1 for 18 pt and up or bold. Check: run a contrast tool on every text and icon pair in light and dark [4].
4. Body text defaults to 17 pt on iOS (11 pt floor) and 13 pt on macOS (10 pt floor). Check: no text under the floor. Allow text growth of at least 200 percent. Layout must reflow, not clip [4][11].
5. Never use colour alone. Check: view the screen in greyscale. Each state and category must still be clear from shape, icon or label [4][12].
6. Interrupt only for what matters. Check: list every alert, banner and modal. Each must be about risk, failure, or a needed decision. Routine success needs none [1][7].
7. Warn before irreversible, unexpected data loss. Provide undo for the rest. Check: every delete and overwrite is either undoable or guarded, and do not guard the expected ones [1][6].
8. Every modal has a visible dismiss control and a title that names its task. Check: one modal at a time, no hierarchy deeper than one path [7].
9. Press, loading and error states exist for each control. Check: custom button without a press state fails [13]. Something appears at once during load (skeleton or placeholder) [8].
10. Order and group by importance. Check: top and leading side hold the key item. Related items sit under one group with space between groups. Alignment edges are few [3].
11. Use motion only to explain change. Keep it short, interruptible, and replaced by fades under Reduce Motion. Check: turn on reduced motion and confirm no zoom or slide remains [4][5].
12. Offer a button for every gesture, and offer keyboard access on desktop. Check: each swipe action also exists as a visible control [4][14].

## Tensions
- Apple says use system components and conventions (consistency). Victor and Kay want new media, and Raskin says familiar is not the same as good. For product screens, follow convention unless a clear gain exists.
- Apple warns only for unexpected loss. Raskin would drop most warnings and use universal undo. They agree on undo and differ on how far to go [6].
- The current HIG is large and platform-specific. Some rules (pt sizes, Liquid Glass) do not map to web CSS one for one. Translate pt to CSS px at 1:1 as a working approximation, and say so.
- Apple's own products sometimes break these rules (hidden scroll bars, thin type), as Tognazzini argues in "The Third User". The HIG states a standard, and shipped software does not always meet it.
- Liquid Glass puts text over moving content. That is a legibility risk. The HIG itself requires the regular variant for text-heavy parts and Increase Contrast support [10][4].

## Sources
1. https://developer.apple.com/design/human-interface-guidelines/feedback (primary, via the site's JSON endpoint)
2. https://developer.apple.com/design/human-interface-guidelines/designing-for-ios (primary)
3. https://developer.apple.com/design/human-interface-guidelines/layout (primary)
4. https://developer.apple.com/design/human-interface-guidelines/accessibility (primary)
5. https://developer.apple.com/design/human-interface-guidelines/motion (primary)
6. https://developer.apple.com/design/human-interface-guidelines/undo-and-redo (primary)
7. https://developer.apple.com/design/human-interface-guidelines/modality (primary)
8. https://developer.apple.com/design/human-interface-guidelines/loading (primary)
9. https://developer.apple.com/design/human-interface-guidelines/onboarding (primary)
10. https://developer.apple.com/design/human-interface-guidelines/materials (primary)
11. https://developer.apple.com/design/human-interface-guidelines/typography (primary)
12. https://developer.apple.com/design/human-interface-guidelines/color (primary)
13. https://developer.apple.com/design/human-interface-guidelines/buttons (primary)
14. https://developer.apple.com/design/human-interface-guidelines/designing-for-macos (primary)
15. https://en.wikipedia.org/wiki/Human_interface_guidelines (secondary)
16. https://en.wikipedia.org/wiki/Bruce_Tognazzini (secondary; 1978 draft, 1987 edition)
17. https://asktog.com/atc/the-third-user/ (primary, Tognazzini)
18. https://developer.apple.com/design/human-interface-guidelines/design-principles (primary, fetched as .md on 24 Dec 2026; change log: "June 8, 2026: Reintroduced design principles")
Fetched as page JSON: https://developer.apple.com/tutorials/data/design/human-interface-guidelines/<page>.json
