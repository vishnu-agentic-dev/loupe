Contents: What it is, History, What they believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.
# Liquid Glass and Alan Dye (2025)
What it is: Apple's design language announced on 9 June 2025 for iOS 26, iPadOS 26, macOS Tahoe 26, watchOS 26, tvOS 26 and visionOS 26. It is a translucent material that bends and reflects the content behind it, and it is used for controls and navigation. Alan Dye led Human Interface design when it launched. Why it matters for screen UI: it is the largest current test of whether a rich material layer can sit on top of content without harming legibility.

## History
- Alan Dye: born in Buffalo, studied at Syracuse (1997), joined Apple in 2006, led Human Interface design from 2015 (Wikipedia, secondary) [8].
- Before glass: Aqua (2000) had depth and light. iOS 7 (2013) added real-time blur and layers. visionOS (2023) used glass panels in space. WWDC25 says Liquid Glass builds on all three [4].
- Apple's own press line (9 June 2025): Dye called it the "broadest software design update ever" and said the design was inspired by visionOS [1].
- Federighi said Apple's industrial design studio did real material studies of glass while the team worked [14].
- Beta period, summer 2025: the first betas were very clear. Beta 3 added frost and made the glass easier to read [6]. After criticism of too little glass, beta 4 made bars clearer again, with small changes so text stays readable [5].
- September 2025: iOS 26 shipped. NN/g published a usability review: transparency hurt legibility, buttons were smaller, and navigation was less predictable [9].
- October 2025: iOS 26.1 beta added a setting to switch between Clear and Tinted looks [7].
- 5 December 2025: Dye left for Meta as chief design officer. Stephen Lemay, who also worked on slide to unlock, took his role (secondary) [8].
- 8 June 2026: Apple previewed iOS 27. A slider between clear and tinted (Wikipedia, secondary [8]). Apple also changes the default way the glass is rendered, to improve contrast, and updates how app icons are rendered [10].

## What they believed
From Apple's talks [2][3][4][11]:
- Controls should float above content and let content show through. Content comes first.
- Material should be alive: it reacts to touch, light and motion.
- Shapes should match hardware. Corners should sit concentric with the display and with each other.
- One shared design across all devices gives familiarity.
- The 2026 Apple principle list: purpose, agency, responsibility, familiarity, flexibility, simplicity, craft, delight. On simplicity the speaker says "we don't mean minimal" [11].
Dye's view (press quotes) [1]:
- Dye framed it as the broadest software design update ever, and tied it to visionOS [1]. I found no longer first-person statement from him.

## How they worked
- Studied real glass and then simulated its optics and lensing in software [14][4].
- Rebuilt the system parts first (tab bars, toolbars, sliders, sheets), so apps adopt most of it by recompiling with a new SDK [2].
- Gave developers a standard rule set: use system components, remove custom bar backgrounds, group bar items, and let scroll edge effects take over [3].
- Shipped accessibility modifiers from the start: Reduce Transparency, Increase Contrast, Reduce Motion. The glass adapts to them [4].
- Changed it in public. The beta feedback led to more frost (beta 3 and 4) and then to a user setting [5][6][7].

## What they refused
- Glass on content. Apple says to use glass for the navigation layer that floats above the content, not for content itself [4].
- Glass on glass. Do not stack glass elements on glass [4].
- Tint on everything. Tint only the primary action [4].
- Custom bar backgrounds, which break the effect [3].
- Mixing symbols and text in one grouped bar [3].
- It also refused to hold the first look: they added frost after complaints [5][6].

## Decisions to study
- Regular versus Clear variant. Regular adapts for legibility. Clear is more see-through and needs three conditions: the element is over media-rich content, the content is not harmed by a dimming layer, and the content above it is bold and bright [4].
- Tab bars that shrink while you scroll and grow back when you scroll up [1][3].
- The Search tab at the end of the tab bar and search at the bottom of the screen on iPhone. NN/g said this moved a known place [3][9].
- Scroll edge effects: a soft or hard fade where content meets bars. One per view [3].
- Concentric shapes for controls and corners (see Techniques) [3][4].
- The Clear versus Tinted switch in 26.1 and the slider in iOS 27. Teaches: a taste choice you cannot decide for all users becomes a setting [7][10].

## Techniques and numbers
- Lensing: the glass bends light and does not just blur. It gives edges and depth [4].
- Three shape types: fixed (set radius), capsule (radius = height / 2), concentric (radius = parent radius minus padding) [3].
- Sheets and controls nest so that padding stays equal around a curve [3].
- Scroll edge effect: one per view. Soft for floating bars, hard where text must stay readable under them (as in macOS) [3].
- Tint: for primary actions only. Use system colours so contrast adapts to light, dark and accessibility modes [3][4].
- Type: bolder and left-aligned in sheets and alerts [3].
- Use a text label when a symbol alone is ambiguous [3].
- Background extension: stretch content under the sidebar so the layout feels edge to edge [3].
- WWDC23 spring model: duration and bounce. Default bounce 0, about 0.15 for brisk, about 0.3 noticeable, above 0.4 is too much. Liquid Glass motion uses the same kit [see wwdc-design-talks.md].

## Rules for screen UI (Loupe's reading)
1. Put glass only on the navigation layer. Check: remove glass from every content card. Nothing breaks.
2. Never stack glass on glass. Check: no glass element sits inside another.
3. Test legibility over the worst background, not the best. Check: text on the glass keeps contrast over bright and busy images, and with Reduce Transparency on.
4. Tint only the main action. Check: one tinted control per screen.
5. Keep known things in known places. Check: back, search and tab positions match the last version, or you added a clear reason and a cue.
6. Keep touch targets large when the look gets lighter. Check: each target is at least 44 x 44 pt (Apple HIG minimum, general knowledge, unverified here), even when the visible shape is smaller.
7. Make motion explain, not decorate. Check: every animation tells you what changed. A button that wiggles with no state change fails.
8. Use concentric corners. Check: inner radius equals outer radius minus padding at every nest level.
9. Put a label on any ambiguous symbol. Check: show icons without labels to five people. At least four say the right action.
10. Ship a user setting for taste. Check: a clear/tinted or contrast choice exists and the default favours reading.
11. Test on the final build, not a mock-up. Check: the betas showed that issues show only with real content behind the glass.

## Tensions
- Spectacle versus usability. NN/g says the language puts "spectacle over usability" [9]. Apple answered with more frost and a setting [5][6][7][10].
- Visual unity versus value. One language across phone, watch, TV and headset helps familiarity. The Verge reviewer says the change is "slightly different" and reads as born of efficiency more than inspiration [12].
- Designer view: Wired (15 September 2025) quotes designers who say the glass too often muddies focus, with low contrast and distracting effects [13].
- Apple's own talk says content comes first. The NN/g review says the glass often wins. The two are not in conflict only if rules 1 to 3 hold.
- The creator left in December 2025, six months after launch. The 2026 revamp changes the default rendering and so reads as a partial correction (my reading) [8][10].
- Outdoor and glare use: a glass look on a sunlit display used with gloves is the worst case for contrast. Apply rules 3 and 6 strictly [inference].

## Go deeper
- WWDC25, Meet Liquid Glass: https://developer.apple.com/videos/play/wwdc2025/219/ .
- WWDC25, Get to know the new design system: https://developer.apple.com/videos/play/wwdc2025/356/ .
- WWDC25, Design foundations from idea to interface: https://developer.apple.com/videos/play/wwdc2025/359/ .
- NN/g, Liquid Glass Is Cracked, and Usability Suffers in iOS 26: https://www.nngroup.com/articles/liquid-glass/ .
- Apple newsroom, 9 June 2025: https://www.apple.com/newsroom/2025/06/apple-introduces-a-delightful-and-elegant-new-software-design/ .

## Sources
1. https://www.apple.com/newsroom/2025/06/apple-introduces-a-delightful-and-elegant-new-software-design/ : Apple newsroom, 9 June 2025, new software design. Primary. Read.
2. https://developer.apple.com/videos/play/wwdc2025/356/ : Get to know the new design system. Primary. Read in full.
3. Same, section on shapes, bars and scroll edges. Primary. (same page as 2)
4. https://developer.apple.com/videos/play/wwdc2025/219/ : Meet Liquid Glass. Primary. Read in full.
5. https://www.macrumors.com/2025/07/22/apple-liquid-glass-ios-26-beta-4/ : MacRumors, "Apple Improves Liquid Glass in iOS 26 Beta 4, Reversing Some Beta 3 Changes" (22 July 2025). Secondary. Read in full.
6. https://www.theverge.com/news/700066/apple-liquid-glass-frosted-ios-26-developer-beta : The Verge, "Apple just added more frost to its Liquid Glass design". Secondary. Read.
7. https://www.macrumors.com/2025/10/20/ios-26-1-liquid-glass-toggle/ : MacRumors, iOS 26.1 beta 4 Clear and Tinted toggle (20 October 2025). Secondary. Read in full.
8. https://en.wikipedia.org/wiki/Liquid_Glass and https://en.wikipedia.org/wiki/Alan_Dye : dates and bios (Dye left 5 December 2025 for Meta; Lemay succeeded him). Secondary. Read both.
9. https://www.nngroup.com/articles/liquid-glass/ : NN/g, Liquid Glass Is Cracked, and Usability Suffers in iOS 26. Secondary (research firm). Read in full.
10. https://9to5mac.com/2026/06/08/apple-updates-liquid-glass-ui-in-ios-27-with-new-slider-to-customize-how-it-looks/ : 9to5Mac, iOS 27 slider, default rendering and icon pipeline (8 June 2026). Secondary. Read in full.
11. https://developer.apple.com/videos/play/wwdc2026/250/ : Principles of great design. Primary. Read in full.
12. https://www.theverge.com/apple/682833/apples-liquid-glass-redesign-doesnt-look-like-much : The Verge, David Pierce, "Apple's Liquid Glass redesign doesn't look like much". Secondary. Read in part.
13. https://www.wired.com/story/liquid-glass-could-be-one-of-apples-most-divisive-system-designs-yet/ : Wired, Craig Grannell (15 September 2025). Secondary. Read in full.
14. https://www.techradar.com/phones/ios/we-did-all-this-work-with-physical-glass-simulating-as-closely-as-we-could-the-actual-properties-of-glass-for-liquid-glass-says-apples-craig-federighi-then-they-went-further : TechRadar interview with Craig Federighi (10 June 2025). Secondary, quotes him. Read in part.
Claims marked "unverified" or "inference" are general knowledge or my own reasoning. The 2026 revamp rests on 9to5Mac and Wikipedia, so treat details as provisional.
