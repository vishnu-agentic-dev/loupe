# When the canon disagrees

The great designers do not agree on everything. Each row names the two sides, the default for Loupe, and when to take the other side. If a case is not here, ask which side serves the main task of this screen, choose, and write the reason down.

## Contents

1. Tool or loved object
2. Familiar or new
3. Visible or hidden controls
4. Dense or sparse
5. Undo or warn
6. One way or many
7. Simple or capable
8. Plain or warm
9. Grid or freedom
10. Lasting or current
11. Exact or imperfect
12. Method or taste
13. One answer or options
14. Asymmetric or centred
15. How many sizes

## The tensions

| # | One side | Other side | Default | Take the other side when |
|---|---|---|---|---|
| 1 | A neutral tool that steps back (Rams, Fukasawa, Morrison) | An object people love and want (Jobs, Ive: the iMac) | A tool that steps back, with one or two moments people love (finish, wait, empty state) | The feeling is the product: a game, a consumer brand, a personal app |
| 2 | Familiar patterns (Raskin, Nielsen, the HIG, Fukasawa's "most normal") | New forms for a new medium (Kay, Victor) | Familiar patterns everywhere, with at most one new idea in the product | The new idea gives a clear gain, and a test with people shows it |
| 3 | Visible controls (Norman, Tognazzini, Nielsen) | Hide the secondary ones (the HIG's progressive disclosure, Victor) | Primary and frequent actions are visible. Rare ones sit one predictable step away. Nothing needed hides behind hover alone, because touch has no hover | An expert tool where screen space is the scarce thing, and shortcuts are taught |
| 4 | Dense, comparable data (Tufte, Victor) | Focus and one action (Apple, Krug) | Sparse when people scan to act. Dense when people analyse | Always choose by the user's task on this screen, and get structure from alignment, not boxes |
| 5 | Universal undo, no warnings (Raskin) | Warn before loss (the HIG) | Undo for every routine action. Warn only for loss that is irreversible and unexpected. Never confirm routine success | Undo is not possible (a sent payment, a sent message): then confirm with the exact consequence |
| 6 | One way to do each task (Raskin) | Several routes (Tognazzini, the HIG) | One obvious way on screen. Shortcuts and gestures are extra routes, never the only one | Never for the only route: every gesture also has a visible control |
| 7 | Cut to make it simple (Jobs, Maeda's Reduce) | Never lose capability (Norman: "understandable power") | Organise and disclose before you delete. Test each cut against real tasks | A feature serves no task you can name: then delete it |
| 8 | No ornament (Loos, Rams, Vignelli) | Feeling is a function (Eames, Maeda's Emotion, Alexander, the HIG's Delight) | No ornament in working areas. Feeling is allowed where people enter, wait or finish, if it carries meaning | A brand or consumer page where the voice is part of the job, and the main task still works with it removed |
| 9 | The grid rules (Müller-Brockmann, Vignelli) | A grid guarantees nothing (Rand) | Always a grid. At most one deliberate break per page, for emphasis | Never zero grid. Change the grid if the content does not fit it |
| 10 | Built to last (Rams, Vignelli, Morrison) | Screens change every year; people expect a current look | Lasting structure and type. Current platform conventions. No effects that belong to one year | A short-lived page (an event, a launch) may follow the moment, on purpose |
| 11 | Exact refinement (Saint-Exupéry, Loos) | The honest beauty of imperfection (wabi-sabi, Alexander's roughness) | Exact pixels and alignment. Take wabi-sabi as honesty about real states, never as an excuse for sloppy work | Texture and photography that show real materials or real people |
| 12 | Method and tests (Ulm, Alexander's comparisons, Nielsen) | Trained taste (Jobs, Ive, Kocienda's demos) | An AI has no trusted eye of its own. Replace it with comparisons of two versions, checks, screenshots and the user's pick | The user gives a clear taste call: follow it, and say any cost you see |
| 13 | One recommended answer (Rand, Ive) | Options to choose from (the user's rule in loupe:direction) | The look of a new project: the user picks from options. A detail inside a set look: make the call and give the reason | The user asks you to decide |
| 14 | Asymmetric, flush left (Müller-Brockmann, Swiss style) | Classical, centred (late Tschichold) | Flush left and asymmetric balance by default | Short ceremonial text: a title page, an invitation, a one-line empty state |
| 15 | One or two sizes on a page (Vignelli) | A modest scale of about five (Bringhurst) | Three or four sizes on a page; five or six steps in the whole product | A dense tool may need one more step for meta text, never more |

## Two warnings

- **Minimal is a result, not a style.** Ive separates "real simplicity" from an applied minimal style, and Apple's HIG says "Simplicity isn't minimalism." A screen that hides controls, drops labels or shrinks contrast to look minimal fails Norman, Tognazzini and Nielsen. Cut what has no job. Keep what helps people act.
- **Do not borrow the morality.** Loos framed ornament as crime with racist arguments, and Ulm's "neutral" style is a taste too. Take the cost argument and the honesty argument. Leave the rest.

## Sources

The designer files in `library/c1-product/` to `library/c4-philosophy/` (under the plugin root) give the sources for each side. Each folder's `_cluster.md` lists the main disagreements of its group.

More tensions, each with a default and when to take the other side, are in section 5 of each library synthesis: d1 (attention, ethics, AI control), d2 (type, scripts, charts, light), d3 (springs and bounce, juice or calm, thumb zone or centre, sound cues, list stagger), d4 (services, words, accessibility, automation) and d5 (AI autonomy, chat or not, explanations). The files are in `library/synthesis/`.
