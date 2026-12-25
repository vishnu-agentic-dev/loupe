# Apple visionOS spatial design
Contents: What it is, History, What it believed, How it works, What it refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.

What it is: Apple's design language for Apple Vision Pro, a headset where UI floats as windows in the room. Where: Apple Design team, Cupertino, 2023 to now. Why it matters for screen UI: it is the most complete public rulebook for comfort, target size and gaze, and most of it carries over to any display that a person must read while their body is busy.

## History
- Apple announced Vision Pro at WWDC in June 2023. The visionOS HIG page is dated 21 June 2023 [5]. Related WWDC23 design sessions listed on the page: spatial input, spatial user interfaces, vision and motion, SharePlay, sound, SwiftUI and UIKit [1].
- The design team put familiar parts first (windows, sidebars, tab bars, search fields). The new parts are depth, immersion and eye-and-hand input [1].
- The language is built on the point system of iOS. A point works at any distance because the system scales a window as it moves away [1][2].
- The HIG changed in 2024 to add billboarding advice for text in space [8]. The system font stays SF Pro, but body and title weights are heavier [4][8].
- Apple states one hard limit: Vision Pro must not be used while operating a vehicle or heavy machinery, or while moving in unsafe places [5].

## What it believed
- Keep what is familiar, then add one thing that only this device can do. Find "one key moment" that is spatial, and do not make the whole app immersive [1].
- Put people at the centre. The most important content goes in the middle of the field of view. Edges are for content that is not needed all the time [1][2].
- Bring content to the person. Do not make the person move to reach it [5].
- Comfort comes before effect. Avoid fast or large motion, head-locked content, near content that stays for long, and repeating patterns that confuse depth [3][6].
- Depth is a tool for hierarchy, used lightly. A small depth step is enough to show what matters. Text stays flat [1].
- Eyes aim, hands confirm. The eye picks the target. A small pinch commits it. Hands can rest in the lap [2].
- Do more with less. A subtle light on the floor gives a sense of a room. You do not need every detail [1].
- The person is in control of how immersed they are. Start in a window, and go further only when the moment needs it [1].

## How it works
- Windows are flat glass panes. The default is 1280 by 720 pt. The system places the first window about 2 m away, so it looks about 3 m wide [7].
- Dynamic scale keeps window size and target size the same in the field of view, wherever the window sits [2].
- The glass material shows the room through it and adapts to light. There is no separate light or dark mode [4].
- Vibrancy pulls light and colour from behind the glass to keep text readable. It has three levels: primary, secondary, tertiary [4].
- The hover effect shows where the eye is. It is subtle and drawn by the system, so the app never learns where people look until they tap [2][6].
- Tab bars and tooltips open when the eye stays on them. This keeps the UI clean while the eye is elsewhere [2][6].

## What it refused
- Solid opaque windows. They feel heavy and hide the room [4][7].
- Custom window frames. They look broken unless they match the system exactly [7].
- Sharp corners on touch targets. Eyes are pulled to corners and lose the centre [2][6].
- Thick outlines and edge effects on targets [2].
- Head-locked HUDs. Use world-locked, or a slow "lazy follow" [3].
- Many windows. One window is the aim [1].
- 3D text. It is hard to read, especially at an angle [1].
- Custom gestures, unless the standard set cannot do the job. A custom gesture must be easy to explain, easy to repeat, and unlike common hand moves [2].

## Decisions to study
- 60 pt minimum target area, made of size plus space. A 44 pt button is fine if 8 pt of empty space surrounds it [2][4]. Lesson: a target is a zone, not a shape. Space counts.
- Playback controls in the cinema are small and near, and the screen is large and far. Near and small still wins on hierarchy [1]. Lesson: nearness is a ranking signal.
- Modals push the main view back but sit at the old distance, so the eyes do not refocus [2]. Lesson: avoid forcing focus changes.
- Body text moved from regular to medium weight and titles from semibold to bold, with wider tracking [4]. Lesson: when the background is unknown, add weight, not size alone.
- Fade-out during movement. When content must move, fade it out, move it, fade it in [1][3]. Lesson: hide motion that cannot be made calm.
- The hover delay has three settings: none, short, long. Subtle cues appear at once. Extra information waits [6].

## Techniques and numbers
- Target area 60 pt minimum. Margin 16 pt around items, or centres 60 pt apart [6].
- Standard button 44 pt. Mini button 28 pt. Gap between stacked buttons 16 pt. Gap between list items for hover 4 pt [4].
- Content at least 1 m away for reading [6]. Place it slightly below the line of sight. Eyes find downward and sideways easier than up and diagonal [3].
- Avoid oscillating motion near 0.2 Hz (one cycle per 5 s). If it is needed, keep the amplitude small and the object semi-transparent. Provide a Reduce Motion option [3].
- Keep six or fewer items in a tab bar [4].
- App icon: up to three 1024 by 1024 px layers, cropped by a circular mask [4].
- Nested corner rule: inner radius plus padding equals outer radius. Use continuous corners [4].
- Tracking table: at 60 pt, tracking is +4 (1/1000 em), or +0.26 pt [8].
- Slow down a change from a dark to a bright scene so the eye can adapt [3].

## Rules for screen UI (Loupe's reading)
1. Size a target as size plus space, and name the total. Check: for each control, write "visible size + clear margin = total"; compare it to the minimum for the input (finger, glove, gaze).
2. Round the shape of any target that people aim at. Check: no interactive element has a sharp corner on its hit shape.
3. Put the most important item at the centre of the view. Check: cover the screen with a 3 by 3 grid; the top item sits in the centre cell.
4. Use depth or size to rank, not borders and effects. Check: remove all shadows in a screenshot; the ranking must still read.
5. Raise font weight before font size when the background varies. Check: test the text on the lightest and the darkest real background; body is medium or heavier.
6. Keep text flat and facing the viewer. Check: no rotated or perspective text on glanceable screens.
7. Never lock moving content to the viewer's head or hand without a slow follow. Check: any element that follows motion uses smoothing of at least 300 ms (my suggestion, unverified).
8. Fade content out while it moves a long way. Check: scene changes use a fade, not a slide of more than a third of the screen.
9. Give every cue a second path. Check: a gesture or gaze action also has a button or voice path.
10. Do not use a vehicle-banned device for a moving context. Check: read the maker's safety text before copying a pattern into a rider or driver product.

## Tensions
- Apple says spatial apps "shouldn't be quick things you jump into for a minute" [1]. A glanceable display wants the opposite. Take the comfort rules, not the immersion goals.
- Eye-based targeting needs eye tracking. A small handlebar display has none. Only the target-size, centre and hover-feedback lessons carry over.
- Rams and the calm canon would remove glass, blur and vibrancy. Apple adds them for legibility on a changing background. For a small display in sun, a plain dark face may beat blur (inference).
- Content sits at 1 m or more. A handlebar display sits near 0.5 to 0.7 m (my estimate), where eye strain rises [6]. See xr-design.

## Go deeper
- WWDC23 10072, Principles of spatial design: the best 25 minutes on familiar versus new, comfort and depth. https://developer.apple.com/videos/play/wwdc2023/10072/
- WWDC23 10073, Design for spatial input: the eye and target rules with numbers. https://developer.apple.com/videos/play/wwdc2023/10073/
- WWDC23 10078, Design considerations for vision and motion: depth cues, motion and head-locking, by Apple vision scientists. https://developer.apple.com/videos/play/wwdc2023/10078/
- WWDC23 10076, Design for spatial user interfaces: materials, vibrancy, type and layout rules. https://developer.apple.com/videos/play/wwdc2023/10076/
- HIG, Eyes: the printed version of the target and delay rules. https://developer.apple.com/design/human-interface-guidelines/eyes

## Sources
1. WWDC23 10072, Principles of spatial design (Nathan Gitter, Amy DeDonato), full transcript. Primary. https://developer.apple.com/videos/play/wwdc2023/10072/
2. WWDC23 10073, Design for spatial input (Israel Pastrana Vicente, Eugene Krivoruchko), full transcript. Primary. https://developer.apple.com/videos/play/wwdc2023/10073/
3. WWDC23 10078, Design considerations for vision and motion (Manda Paul, Herman Damveld), full transcript. Primary. https://developer.apple.com/videos/play/wwdc2023/10078/
4. WWDC23 10076, Design for spatial user interfaces (Miquel Estany Rodriguez, Lorena Pazmino), transcript, first two thirds (UI foundations, layout, start of components). Primary. https://developer.apple.com/videos/play/wwdc2023/10076/
5. Apple HIG, Designing for visionOS. Primary. https://developer.apple.com/design/human-interface-guidelines/designing-for-visionos
6. Apple HIG, Eyes. Primary. https://developer.apple.com/design/human-interface-guidelines/eyes
7. Apple HIG, Windows (visionOS section). Primary. https://developer.apple.com/design/human-interface-guidelines/windows
8. Apple HIG, Typography (visionOS section and tracking table). Primary. https://developer.apple.com/design/human-interface-guidelines/typography
