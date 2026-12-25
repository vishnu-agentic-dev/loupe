# Bruce Tognazzini
Who: "Tog". Apple employee from 1978, founded the Apple Human Interface Group, wrote the first Apple II interface guidelines and the 1987 "Apple Desktop Interface" edition. Later at Sun, WebMD and Nielsen Norman Group. Retired in 2024 [4].
Why they matter for screen UI: his First Principles list is the most practical checklist in this group. It has numbers (50 ms, Fitts's law, colour-blind share) and costs.

## What they believed
1. Anticipate. Put all the information and tools a user needs for the next step in one place, without sending them to another screen. A tool users cannot find is missing [1].
2. Autonomy. Users should feel in charge and may choose inefficient paths. Status must be visible at a glance and accurate [1].
3. Consistency has six levels, from platform down to the meaning of gestures and shortcuts (strictest). Things that behave differently must look different. Users' expectations outweigh logic [1].
4. Discoverability. Hiding complexity increases it. Simplify the showroom, not the working tool. Hidden essential controls (invisible scroll bars, buried Save) cost real time. He estimated 21 person-years per day lost to Mac scroll bars hidden by default (a rough figure) [1].
5. Defaults. Offer a default only where one choice clearly wins. Say what will happen in words, not "Default". Auto-select field contents [1].
6. Efficiency is the user's time, not the machine's. Labour costs far more than computing [1].
7. Fitts's law. Time to hit a target depends on distance and size. Screen edges and corners are fast. A one-pixel gap at an edge can slow edge tools 20 to 30 percent [1].
8. Latency. Acknowledge a click within 50 ms and block repeats. Move waiting into the background [1].
9. Protect users' work. Never lose input from an error, a network failure or a crash. Keep entries across failed submits and save continuously [1].
10. Colour. About 10 percent of males and under 1 percent of females are colour blind. Every colour code needs a second cue [1].
11. Simplicity without the "illusion of simplicity". Reveal advanced features progressively. Do not remove needed capability. (His examples: the iPad's missing alarm option and photo search) [1].
12. Navigation must be visible. Users cannot hold a reliable map. Highlight the current item, use breadcrumbs, use overlays for subtasks [1].
13. Buyers are a third kind of user. Apple designs for the purchase moment (clean look, hidden scroll bars) and neglects the experts who recommend products later. Software can change after sale, so it can start simple and grow [2].

## How they worked
- He started at Apple by showing Jobs an animated demo in 1978. Jobs had Raskin recruit him [4].
- He wrote the guideline text in drafts (1978, 1979, 1980, 1981), then the 1987 edition for Apple II and Mac with Jim Batson's mouse interface [4].
- He puts numbers on principles. He sums time across multiple targets and recommends testing with a stopwatch [1].
- He insists on testing with real users, including long-term learning, for example hiring temps for a week or two to see end-state productivity [1].
- He tests visual changes against the old design, because fashion can lower usability [1].
- He built Sun's Starfire video prototype (1994) to argue for a usability-centred vision of computing [4].

## What they refused
- Visual change for fashion's sake, with no test against the old design [1].
- Hidden essentials: scroll bars, Save, sync in a submenu [1].
- Colour as the only code [1].
- Moving or hidden targets [3].
- The label "Default" and reset buttons with unclear scope [1].
- Wizards for people who need to explore. Use strict guidance only for novice, one-off tasks [1].
- Dropping needed features for a clean look [1].
- Auto-hiding that serves the showroom and hurts the user [2].

## Decisions to study
- Invisible scroll bars on Mac. A scroll bar is a status display (position and length). Removing it saves a pixel strip and costs orientation [1][2].
- Xerox Star drag rule: dragging within a volume moves, across volumes copies. Logical to the designer, so users' expectations overruled it [1].
- Trash can that destroys files (his "human-interface object" principle). A metaphor that misleads should become a new object [1].
- The mile-high menu bar (credited to him by Spolsky). The edge of the screen is a target of effectively infinite height [4][1].
- The iPad's lost 90-minute alarm. A removed option pushed users to workarounds [1].
- The Apple Desktop Interface edition (1987). The origin of the "metaphors, direct manipulation, see-and-point, feedback, consistency, forgiveness, stability, aesthetic integrity" list in Apple's early guidance (this list is NOT verified in my sources; only Wikipedia says he expanded the principles in this edition) [4].

## Rules for screen UI (Loupe's reading)
1. Put the next step's information on the current screen. Check: for each step in a flow, list what the user needs to decide. All of it is on screen or one tap away in the same context [1].
2. Make large targets for important actions and place them near where the hand or pointer already is. Check: primary action at least 44 x 44 pt (Apple) and in reach. Destructive actions are small or far from the primary one [1].
3. Use screen edges for frequent tools on desktop. Check: no gap between the edge of the screen and the first item of an edge bar [1].
4. Acknowledge every click or tap within 50 ms. Check: record a screen capture at 60 fps. A visible change appears within 3 frames. Disable the control after the first tap [1].
5. Do not lose input. Check: submit a failed form, go offline mid-edit, reload. The text remains [1].
6. Pair colour with a second cue. Check: greyscale and a colour-blind simulation both show the same meaning [1].
7. Name defaults by their result. Check: no button reads "Default" or "Reset" without scope ("Reset this filter", "Reset all settings") [1].
8. Show the current location. Check: the current nav item is highlighted, a title names the screen, and a back path exists [1].
9. Make things that act differently look different. Check: a link that navigates and a button that acts are styled differently, and inert text does not look tappable [1].
10. Reveal advanced features by stage, not by deletion. Check: a power feature moved out of sight is still reachable in under 3 steps, and a hint appears once at the right moment and then stops [1].
11. Provide Undo and a clear exit everywhere. Check: each flow can be cancelled at each step without data loss [1].
12. Test with the oldest, slowest expected users for text size. Check: body text is readable by a person with presbyopia (use larger sizes, and test with the system text scale at 200 percent) [1].

## Tensions
- Against Raskin: Tog wants consistency "at the level of gestures", and tolerates several routes. Raskin wants one. Tog also defends Autonomy, which includes inefficient choices.
- Against Apple's current look: he criticises hidden scroll bars and removed options. The HIG leans to minimal chrome and "deference". He says Apple optimises for the buyer [2].
- Against Victor: Tog says hidden controls fail. Victor hides controls until hover in his BART widget.
- Some figures (21 person-years, 20 to 30 percent edge loss, Mac menu 5 times faster) are his own estimates, not tests I could check.
- Several of his points are for pointer-and-screen-edge desktops (Fitts at the edge). On touch, edges and corners matter less. Thumb reach matters more. Fitts's law itself still holds [1].

## Sources
1. https://asktog.com/atc/principles-of-interaction-design/ (primary, First Principles of Interaction Design)
2. https://asktog.com/atc/the-third-user/ (primary)
3. https://asktog.com/ (primary, index page and bio)
4. https://en.wikipedia.org/wiki/Bruce_Tognazzini (secondary)
