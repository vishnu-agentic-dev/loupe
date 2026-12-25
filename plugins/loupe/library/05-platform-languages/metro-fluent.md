# Microsoft Metro and Fluent
What it is: two Microsoft design languages. Metro (2010 to about 2015) put typography and content first. Fluent (2017 to now) is the later system built on light, depth, motion, material and scale. Where: USA (Redmond), 2007 to now. Why it matters for screen UI: Metro is the strongest argument for type and content over chrome. Fluent shows what happens when a flat system gets back some depth, and its published numbers are useful.

Contents: What it is, History, What they believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.

## What it is
- Metro: large type, flat colour tiles, little chrome, motion as a main element, sliding panes. Its stated focus is "typography and simplified icons, absence of clutter" and "content before chrome" [1].
- The name was a code name. Microsoft dropped "Metro" in August 2012 and used "Microsoft Design Language" [1][3]. People still say Metro.
- Fluent Design System, shown at Build on 11 May 2017 as the true successor of Metro [5]. Five parts: light, depth, motion, material, scale [5]. Fluent 2 is the current system, across Windows, web, iOS, Android and macOS [10][12].

## History
- Roots: Swiss graphic design, plus early Microsoft products such as Encarta 95 and MSN 2.0 [1]. Windows Media Center put text first in navigation. The 2007 Zune software and the 2009 Zune HD pushed big type further [1][16].
- Designers cite the signs of public transport systems as inspiration. The first internal name was "Airport", for the clean grids of European transport signs [1][3].
- Windows Phone 7 launched Metro in 2010. Xbox 360, Windows 8 and Outlook.com followed [1].
- Reception: good on phones (IDSA gave Windows Phone 7 a Gold, a People's Choice and a Best in Show award in 2011) [1]. Poor on the Windows 8 desktop, which mixed two modes [1].
- Joe Belfiore, an architect of the phone UI, explained it at Nokia World in October 2011 [2]. Mike Kruzeniski and Albert Shum also led the design (unverified here; their own pages were not readable).
- Windows 10 had a second version, MDL2, with thinner borders and a hamburger menu [1].
- 2017: Fluent. Project Neon was its code name. It added blur, light and depth to the flat style [5]. Windows 11 added Mica, a tinted opaque material [7].

## What they believed
1. People come first. Belfiore listed three values: "People first", "Celebrate me", "Right here, right now" [2]. The home screen showed people and live information, not a grid of apps [2].
2. Typography carries the interface. Type is both the content and the navigation [1][2].
3. Motion makes an emotional bond. Belfiore said motion helps to "create an emotional connection", and screenshots can not show it [2].
4. Remove the chrome so the content is the control. IDSA's Isabel Ancona praised "data becomes the visual elements and controls" [1].
5. Design should be authentically digital. A Windows 8 principle, as I recall it: no fake materials, do more with less, be fast and fluid. Unverified (the Microsoft page is gone).
6. Fluent: be natural on each platform. Reuse native components about 80% of the time and spend effort on signature moments [10].
7. Fluent: built for focus. Less clutter keeps people "centered, calm, and confident" [10].
8. Space shows meaning. Close things look related. More space around a thing means more importance [13].

## How they worked
- Reuse and evolve. Metro came from earlier projects (Media Center, Zune) in other teams. It was not a one-time invention [1].
- Other divisions took it up because they liked it, for example Xbox. It was not forced from the top [1].
- Hardware and software together: Belfiore said the smooth feel needed GPU-drawn UI, "no lag, no stutter" [2].
- Fluent was released step by step. Aaron Woodman: "It's going to be a journey" [5].

## What they refused
- The grid of identical app icons found on iOS and Android [1][2].
- Chrome: frames, windows and buttons that exist only to look like controls [1].
- Visual noise. Fluent: "Our products shouldn't get in the way" [10].
- Slides on top-level navigation. Fluent 2 uses a quick fade for large page changes, to avoid false hierarchy and disorientation [11].
- Custom animation where a standard one exists [9].

## Decisions to study
- Live tiles. A tile showed fresh data, so the home screen was a glance surface [2]. Lesson: the idle screen can be an information screen. This fits glanceable displays.
- All-caps and lowercase titles. Critics said all caps "shout" [1]. Lesson: a style choice used everywhere turns into noise.
- Applying a phone idea to a desktop. Windows 8 mixed modes and was judged "an awkward hybrid" by the press [1]. Lesson: an input model does not transfer by default.
- Dropping the name. Even a good name cost the company [3][4]. Wired argued a UI should not have a brand name at all [4]. Lesson: the user needs the product, not the system name.
- Acrylic and Mica. Acrylic is for transient, light-dismiss surfaces. Mica is opaque, lightly tinted by the wallpaper, and shows window focus [7][14]. Smoke dims content under a modal [7]. Lesson: each material has one job. Blur is not decoration.
- Fluent 2 principle "Natural on every platform". Use native fonts: Segoe on Windows, San Francisco on Apple platforms [12][10]. Lesson: respect the host.

## Techniques and numbers
- Fluent type ramp (web): Caption 1 12/16, Body 1 14/20, Subtitle 2 16/22, Title 3 24/32, Title 1 32/40, Display 68/92 [12].
- Spacing base unit 4px. Ramp: 2, 4, 6, 8, 10, 12, 16, 20, 24, 28, 32, 36, 40, 48, 52, 56. The 2, 6 and 10 values exist to align icons [13].
- Elevation (Windows 11): window and dialog 128, flyout 32, tooltip 16, card 8, control 2. Stroke 1 [8].
- Windows motion durations: 167, 250 or 333ms. Entrance ease cubic-bezier(0, 0, 0, 1). Point-to-point cubic-bezier(0.55, 0.55, 0, 1) [9]. Some small effects use 83ms [9].
- Touch target about 7.5mm (40 x 40px at 135 PPI, scale 1.0) [15]. Make a frequent or risky target larger and put it away from the edge [15].
- Fluent motion principles: functional, natural, consistent, appealing. Larger elements get more time. Important elements get more prominent, longer motion; minor ones move together [11].
- Staggering is good for most lists. Skip it for very large groups, where it makes the total too long [11].
- Fluent 2 principles: natural on every platform, built for focus, one for all and all for one, unmistakably Microsoft [10].

## Rules for screen UI (Loupe's reading)
1. Let type make the hierarchy. Check: blur the screenshot; the order of importance is still clear from size and weight alone.
2. Make the idle screen useful. Check: the first screen has live data for the main task, not only launch icons.
3. Cut chrome. Check: remove every border and background that only decorates; if grouping fails, restore only that one.
4. Use proximity and space for grouping. Check: gaps inside groups are smaller than gaps between groups, and there are no divider lines where space is enough.
5. Give each material one job. Check: translucent blur appears only on transient layers (menus, flyouts), never on base content.
6. Use a fade for full-screen changes and motion for local changes. Check: top-level navigation does not slide whole pages.
7. Time motion by size. Check: small element 83 to 167ms, larger 250 to 333ms, and nothing above about 400ms.
8. Do not copy an input model across devices. Check: each screen was designed for the device's real input (touch, knob, voice).
9. Do not set a long run of text in all caps. Check: caps only for short labels; test reading speed on three lines.
10. Respect the host. Check: system font and system controls are used unless a custom one has a named reason.
11. Do not give the system a brand the user must learn. Check: no screen shows the name of the design language.

## Tensions
- Metro versus Material and Apple. Metro refuses skeuomorphic depth. Material rebuilds depth as physics [see material-design.md]. Apple's HIG uses depth and layers. Fluent came back to depth after flat styles.
- Metro versus Rams. Both want less. Metro's "typography first" suits Swiss tradition (Müller-Brockmann is in the canon). But a flat tile can hide what is tappable. Rams asked that good design makes a product understandable (see the Rams file in the canon).
- Calm. Metro's big motion and bright tiles are loud for a calm style. Fluent 2's "built for focus" is closer to calm [10].
- Metro on a desktop failed in the press. The same language worked on a phone. The idea is not universal [1].
- Source gap. The best primary Metro sources (Kruzeniski's essay, the Windows Phone design guide, MIX10 talk) were not readable.

## Go deeper
- Fluent 2 design principles, motion, layout and typography pages. https://fluent2.microsoft.design/design-principles
- Microsoft Learn, Windows motion and materials (primary, with numbers). https://learn.microsoft.com/en-us/windows/apps/design/signature-experiences/materials
- All About Windows Phone, notes on Belfiore's Nokia World talk (2011). http://allaboutwindowsphone.com/features/item/13479_Building_a_different_kind_of_U.php
- Verge, "Fluent Design is Microsoft's new Metro UI" (2017). https://www.theverge.com/2017/5/11/15615812/microsoft-fluent-design-system-project-neon-features
- Wikipedia, Metro (design language): use its references to find Kruzeniski's "How Print Design is the Future of Interaction" and the MIX10 talk "Windows Phone UI and Design Language". https://en.wikipedia.org/wiki/Metro_(design_language)

## Sources
1. https://en.wikipedia.org/wiki/Metro_(design_language) (secondary)
2. http://allaboutwindowsphone.com/features/item/13479_Building_a_different_kind_of_U.php (secondary, report of Belfiore's talk)
3. https://bits.blogs.nytimes.com/2012/08/03/microsoft-drops-metro-name-for-new-product-look/ (secondary)
4. https://www.wired.com/2012/08/microsoft-doesnt-need-a-name-for-its-ui-metro-or-not/ (secondary, opinion)
5. https://www.theverge.com/2017/5/11/15615812/microsoft-fluent-design-system-project-neon-features (secondary)
6. https://en.wikipedia.org/wiki/Fluent_Design_System (secondary)
7. https://learn.microsoft.com/en-us/windows/apps/design/signature-experiences/materials (primary)
8. https://learn.microsoft.com/en-us/windows/apps/design/signature-experiences/layering (primary)
9. https://learn.microsoft.com/en-us/windows/apps/design/signature-experiences/motion (primary)
10. https://fluent2.microsoft.design/design-principles (primary)
11. https://fluent2.microsoft.design/motion (primary)
12. https://fluent2.microsoft.design/typography (primary)
13. https://fluent2.microsoft.design/layout (primary)
14. https://fluent2.microsoft.design/material (primary)
15. https://learn.microsoft.com/en-us/windows/apps/design/input/guidelines-for-targeting (primary)
16. https://www.engadget.com/2009/09/17/zune-hd-review/ (secondary, 2009 review)

Unverified claims: Windows 8 principles including "authentically digital"; Kruzeniski and Shum roles. Not read: kruzeniski.com (site down), the Windows Phone Metro PDF, MIX10 video, the CNET and Fast Company pieces (blocked).
