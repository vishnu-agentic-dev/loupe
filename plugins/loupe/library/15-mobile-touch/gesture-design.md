# Gesture design
What it is: the craft of using swipes, pulls, pinches, holds and edge moves as controls on a touchscreen, and of keeping them findable, safe and fair. Where: platform guides (Apple, Google), the W3C, and design research, 2010 to now. Why it matters for screen UI: gestures are fast and calm, but they have no visible label, they clash with system gestures, and some users cannot perform them.

Contents: What it is, History, What they believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.

## What it is
- A gesture is a touch move with meaning: tap, double tap, drag, flick or swipe, pinch, spread, press, press and drag, rotate. Wroblewski's audit of six platform families found "more consistency than diversity" in this set [12].
- Gestures work in three roles: direct manipulation (drag a card), shortcut (swipe to jump back) and command (shake to undo).
- Every gesture has four needs: people can find it, they can perform it, it does not clash with another, and there is another way to do the job [4][7].

## History
- 2007 to 2009 (general knowledge, unverified): the first iPhone and Android phones set the basic gesture set. Apps then added their own moves, such as swipe on a row and pull to refresh (see brichter-matas.md).
- 20 April 2010: Wroblewski published the Touch Gesture Reference Guide and a gesture audit of the main platforms [12].
- 9 May 2010: Nielsen's iPad findings reported low discoverability, low memorability and accidental activation. USA Today's menu sat behind a tap on its logo, and no tester found it [2]. On 28 May 2010 Norman and Nielsen wrote "Gestural Interfaces: A Step Backwards In Usability" [1].
- 2011: Clark argued that OS gestures belong at the screen edge, and that gesture shortcuts should be taught, not pruned [10][11].
- 2016: NN/g measured hidden navigation. Hidden menus were used in 57% of mobile cases against 86% for a mix of visible and hidden [3].
- Android 10 (API 29): full gesture navigation, with an inward swipe from either edge as Back. Android 13 (API 33): predictive back, which previews where Back leads [5][6]. The release years (2019 and 2022) are unverified, from general knowledge.
- WCAG 2.2 has 2.5.7 Dragging Movements and 2.5.8 Target Size (Minimum), next to 2.5.1 Pointer Gestures [7][8][9]. The release year (2023) and the fact that 2.5.1 came with WCAG 2.1 are unverified.

## What they believed
1. Gestures need the same basics as any UI: visibility, feedback, consistency, undo, discoverability, scale, reliability. Norman and Nielsen list seven, and say the new platforms drop them [1].
2. Experiment in the lab, not on customers. Radical ideas often fail and "bold explorations should remain inside" labs until tested [1].
3. Hidden controls cost use. A tab bar or visible bar gets used more than a drawer or icon menu [3] (also luke-wroblewski.md).
4. Do not prune gesture shortcuts. Teach them, after the user has done the slow way, in steps [10].
5. Never make a gesture the only way. Apple: custom gestures must be "not the only way to perform an important action" [4]. W3C: every multi-point or path-based gesture needs a single-pointer option [7].
6. Use shortcut gestures to add to standard controls, not replace them. People need a familiar path "even if it means an extra tap or two" [4].
7. Do not hijack a standard gesture, and do not build a new gesture for a standard task [4][10].
8. System gestures own the edges. Apps should not fight the system for them [4][5][11].
9. People tap only what they see. Hoober prefers "boring" visible controls to secret ones [13].
10. A new gesture may start in one app, spread, and become expected, as pull to refresh did. So it is fair to try new ones in advanced controls or shortcuts [12].

## How they worked
- Norman and Nielsen listed concrete clashes: Apple Mail swipe-to-delete works only on unopened mail, and long-press does the same thing on Android with no clue to show it [1].
- Nielsen's team ran user tests of real iPad apps and recorded what users could not find [2].
- NN/g measured hidden and visible menus with 179 people on 6 live sites, using five metrics: use, time to first use, task difficulty, discoverability and task time [3].
- Clark read an app gesture by gesture, listed what each replaced, and proposed a better design [10].
- Wroblewski, Willis and Villamor read platform docs and sorted gestures by the user's goal (change mode, delete, scroll) rather than by gesture name [12].
- Platform teams publish the rules: opt-out regions on Android, standard tables on iOS [4][5].

## What they refused
- Gesture-only controls with no visible clue [1][4][13].
- Different gestures for the same job in different apps, such as swipe versus pinch versus plus and minus for zoom [1].
- Misleading signifiers, for example a permanent Menu key that does nothing in many places [1].
- A Back that exits the app without warning. Norman and Nielsen wanted a hard stop at the top level [1].
- Print metaphors without touch response: pages that look like a book but do not turn [2][14].
- Using unusual gestures for common tasks, such as a four-finger swipe in the canvas [11].
- Drag as the only way to move something. WCAG 2.5.7 asks for a single-pointer alternative [8].

## Decisions to study
- Android 10 gesture navigation: Back is an inward swipe from the left or right edge. Apps that had a drawer or slider on an edge clash with it. The fix: pass the system a list of rectangles that should get touch input (setSystemGestureExclusionRects). Drawer and SeekBar opt out by themselves. Home and quick-switch gestures at the bottom cannot be excluded [5].
- Predictive back (Android 13, default on in later targets): while you hold the swipe, the screen shows what is behind. You can then finish or cancel. Lesson: show the result of a gesture before it commits [6].
- Twitter 2011: removing the swipe-back shortcut because half of staff did not know it, and replacing it with a second tap on the Home tab. Clark: a tap is too easy to hit by mistake and loses your place; a swipe takes enough intent to protect deep state [10].
- Apple's iOS 5 four- and five-finger swipes on iPad: strong idea, wrong place. They live in the canvas and compete with apps [11].
- Hidden navigation study: on mobile, hidden menu use 57% versus 86% for a visible and hidden mix. On desktop, hidden menu use fell to 27% [3].
- Snapchat and VSCO "compass not map" navigation: no menus, only swipes. A Google Design essay says digital natives find it intuitive and older users call it unintuitive [14].

## Techniques and numbers
- Android Back: inward swipe from the left or right edge. Exclusion list: List of Rect via setSystemGestureExclusionRects. Games may use immersive mode to switch system gestures off for the moment [5].
- Android predictive back: user previews the destination, can cancel mid-gesture. Use AndroidX Activity 1.6.0 or later. The system back animation is on by default in newer targets [6].
- iOS extras: three-finger swipe left to undo and right to redo. Three-finger pinch in to copy and out to paste. Shake to undo. Four-finger swipe on iPad to switch apps [4].
- iOS corner swipes: both directions from the bottom corners, only sideways from the top corners (Notification Center takes the downward swipe, as of 2011) [10].
- W3C 2.5.1 (level A): path-based or multi-point gestures need a one-pointer option. Exception for essential cases such as a signature [7].
- W3C 2.5.7 (level AA): any drag needs a single-pointer, non-drag option. A slider can accept a tap on the track [8].
- W3C 2.5.8 (level AA): targets at least 24 by 24 CSS pixels, or enough space around undersized ones. Exceptions: inline links, user-agent controls, equivalent control, essential [9].
- Edge touches may fail on cases or curved screens. Pad by a few millimetres (Hoober) [13].
- Teach a gesture after the user has done the long way several times. Use a text overlay and an animation. Do not teach at first launch [10].
- Signage: icons that show the touch (Cue), animation that hints at motion, a peek of the off-screen tool, a hint that fades as the user learns [15] (via Clark) and [12].
- Core gestures to rely on in web content: tap, drag, swipe [12].
- Reliable hit rate: touch accuracy is lower at the edges. Make edge rows taller (Hoober: rows at least 9 or 10 mm high; accuracy runs from 7 mm at the centre of the screen to 12 mm at the corners) [13].

## Rules for screen UI (Loupe's reading)
1. Every gesture action must also have a visible control. Check: turn the gesture off. The user can still do the task with taps.
2. Do not give a new meaning to swipe, tap or pinch. Check: each standard gesture does what the platform says. Custom ones are listed and taught.
3. Do not start a custom swipe within the system edge zone. Check: on Android, edge-start gestures use exclusion rects. On iOS, no app swipe begins at the screen edge or the top corners (unverified for iOS beyond Clark's 2011 note).
4. Show what the gesture will do while it is happening. Check: during a drag the user sees progress and the point where release triggers.
5. Let the user cancel in mid-gesture. Check: moving back to the start cancels. Nothing changes.
6. Teach after use, not before. Check: the hint shows once the user has taken the long path 3 or more times, and can be dismissed for good.
7. Never make drag the only way. Check: reorder, slide and move all have a tap or button option.
8. Keep hidden navigation to the least-used items. Check: no top-level section sits only behind an icon menu if it fits in a bar.
9. Back goes to the previous state the user saw. At the top level it must not quit the app by surprise. Check: press Back at the top screen. It exits only with a clear step.
10. Make destructive swipes recoverable. Check: swipe delete offers undo, or needs a second step.
11. Keep gesture signals the same across the product. Check: one gesture means one thing on every screen where it is allowed.
12. Check gestures with a screen reader, a switch and a keyboard (Apple: "more than one way to interact"). Check: every gesture has an accessible equivalent [4].

## Tensions
- Speed and calm versus findability. A swipe is faster and cleaner than a button but cannot be seen. Hoober, Norman and Nielsen choose visible controls. Clark teaches gestures but keeps a path. Matas's Paper hides almost all chrome [13][1][10] (see brichter-matas.md).
- Apple's rule that custom gestures should be rare versus the pull to refresh story: a custom gesture, invented by an app maker, became a standard. Both can be true: wait for a clear win, then it spreads.
- Edge gestures help OS-versus-app clarity (Clark's view) but they are hard on cases and curved screens (Hoober) and they clash with side drawers (Android doc) [11][13][5].
- Predictive back reduces regret but needs the app to expose back state. Apps with custom back stacks must migrate [6].
- Accessibility versus delight. A one-pointer alternative adds UI. WCAG treats it as the minimum, not an option [7][8].
- Norman and Nielsen (2010) argued for sameness and criticised Apple and Google. Today the platforms have more consistent gestures, so some of their complaints are old. The base principles still hold.

## Go deeper
- Norman and Nielsen, "Gestural Interfaces: A Step Backwards In Usability": https://jnd.org/gestural-interfaces-a-step-backwards-in-usability/ . A short list of core principles and clear examples.
- Apple HIG, Gestures: https://developer.apple.com/design/human-interface-guidelines/gestures . Short, with rules on custom gestures.
- Android, Ensure compatibility with gesture navigation: https://developer.android.com/develop/ui/views/touch-and-input/gestures/gesturenav . The edge conflicts, with code.
- W3C Understanding 2.5.1 Pointer Gestures: https://www.w3.org/WAI/WCAG22/Understanding/pointer-gestures.html . The access rule with examples.
- Clark, "Gestures in #NewNewTwitter": https://bigmedium.com/ideas/twitter-iphone-gestures.html . The best case study on teaching shortcuts.
- NN/g, "Hamburger Menus and Hidden Navigation Hurt UX Metrics": https://www.nngroup.com/articles/hamburger-menus/ . Numbers on hidden menus.

## Sources
1. https://jnd.org/gestural-interfaces-a-step-backwards-in-usability/ . Norman and Nielsen, Interactions, 28 May 2010 (online). Primary. Read in full.
2. https://www.nngroup.com/articles/ipad-usability-first-findings/ . Nielsen, 9 May 2010. Primary research. Read.
3. https://www.nngroup.com/articles/hamburger-menus/ . Pernice and Budiu, 26 Jun 2016. Primary research. Read.
4. https://developer.apple.com/design/human-interface-guidelines/gestures . Apple (read through the page's JSON content). Primary. Read.
5. https://developer.android.com/develop/ui/views/touch-and-input/gestures/gesturenav . Google. Primary. Read.
6. https://developer.android.com/guide/navigation/custom-back/predictive-back-gesture . Google. Primary. Read the top part and the opt-out section.
7. https://www.w3.org/WAI/WCAG22/Understanding/pointer-gestures.html . W3C. Primary. Read.
8. https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html . W3C. Primary. Read.
9. https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html . W3C. Primary. Read.
10. https://bigmedium.com/ideas/twitter-iphone-gestures.html . Clark, 17 Dec 2011. Primary. Read.
11. https://bigmedium.com/ideas/ipad-ios5-gestures.html . Clark, 23 Oct 2011. Primary. Read.
12. https://mobile-first.abookapart.com/07-chapter-5 and https://www.lukew.com/ff/1071/touch-gesture-reference-guide . Wroblewski. Primary. Read.
13. https://www.uxmatters.com/mt/archives/2017/07/design-for-fingers-touch-and-people-part-3.php . Hoober, 2017. Primary. Read.
14. https://design.google/library/no-such-thing-offline . Google Design essay on digital natives. Secondary. Read the first half.
15. https://bigmedium.com/ideas/cue-icons-teaching-touch.html . Clark, 24 Oct 2011. Primary. Read.
