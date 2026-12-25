# Mixed reality design: Microsoft and Meta (comfort, distance, ergonomics)
Contents: What it is, History, What they believe, How it works, What they refuse, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.

What it is: the public comfort rules for head-worn displays from Microsoft (HoloLens and Windows Mixed Reality) and Meta (Quest, Horizon OS). Where: USA, about 2015 to now. Why it matters for screen UI: they turn eye and neck science into numbers (angles, metres, point sizes) that also help any display that is read at a distance while the body is busy.

## History
- Microsoft shipped HoloLens in 2016 and HoloLens 2 in 2019, and the Windows Mixed Reality headsets in 2017 (unverified, from general knowledge). The comfort page was last updated on 2021-10-19 [1].
- HoloLens uses a fixed focal distance of about 2.0 m. That fact drives most of Microsoft's advice [1][3].
- Meta's Horizon OS pages are newer. "Key considerations" is dated 7 Oct 2025 and "Comfort" is dated 17 Dec 2025 [5][6].
- Apple's visionOS rules (see visionos-spatial) agree with both on the main points: keep content in view, far enough away, world-locked, and still [7].

## What they believe
- The eyes must focus (accommodate) and turn in (converge) on the same distance. When the display forces one and the content asks for another, people get fatigue. This is the vergence-accommodation conflict [1].
- Near content is the main risk. The odds of discomfort grow fast as distance falls under 1 m [1].
- Content that moves in depth, or that makes the eyes switch often between near and far, tires people more than still content [1].
- Neck and arm effort matter as much as eye effort. Do not make people hold a hand up or look far up [1].
- A HUD locked to the head is the worst case. Use body-locking, world-locking, or a slow follow [1][5].
- Start from the physical world. Ask how a person would do the same task with real objects [5].
- Prototype in the real device early. A 2D mockup misleads about size, distance and layout [5].
- Do not fill the view. Keep controls in one panel, not many floating windows [6].

## How it works
- Optical distance: HoloLens fixes it near 2 m. Immersive headsets sit between 1.25 and 2.5 m [1].
- Reprojection and 60 FPS keep holograms steady. A lower rate adds delay and judder [1][3].
- Hologram stability has four failure words: accuracy, judder, drift, jumpiness. A fifth, colour separation, comes from the colour-sequential display when the eye follows a moving hologram [3].
- Text in a head-worn display is made of light. White is bright. Black is transparent, so black text needs a bright back plate [2].
- Meta uses angular scaling. An element keeps the same visual angle at any distance, with a minimum and a maximum size [5].
- Billboarding turns labels to face the viewer, with axis limits [5].

## What they refuse
- Holograms closer than 40 cm. Fade starts at 40 cm and a clipping plane sits at 30 cm [1]. (The stability page says clip at 85 cm and fade from 1 m for comfort when content is stationary [3].)
- Head-locked HUDs, rigid in the view [1][5].
- Light and semilight type under 42 pt. Thin vertical strokes "vibrate" [2].
- 3D extruded text, except in a logo [2].
- More than two font families in one context [2].
- Constant air-tap or raised-arm input for long periods [1].
- Gaze targets high above the horizon [1].
- Large objects placed behind walls or real objects. Depth cues clash [5].

## Decisions to study
- HoloLens 2 point-and-commit: a ray leaves the palm, not the finger, and switches off inside about 50 cm so people use near touch [4]. Lesson: free the fingers for the real action, and change mode by distance.
- A "depth budget": do not keep users in near, moving-depth content more than 25% of the time [1]. Lesson: treat strain as a budget you spend.
- Body-locked HUD: it follows the body but does not rotate with the head [1]. Lesson: a display fixed to the machine, not the eye, is calmer.
- Meta's "passthrough periphery": show the real world at the view edges to ground the user [6]. Lesson: keep a stable reference in the edge of the field.
- Meta text and window distance: a window pulled further away shrinks in angle, so scale it up to keep size and target [5]. Lesson: define size as angle.
- Meta names "riding in a moving vehicle" as a posture that content must adapt to, with standing, sitting and lying [6].

## Techniques and numbers
- Best placement zone: 1.25 m to 5 m. Prefer 1 m or more for any content people use for long [1].
- Meta default: about 1 m, slightly below the line of sight [5].
- Gaze limits [1]: avoid more than 10 degrees above the horizon, more than 60 degrees below it, and more than 45 degrees of neck turn. Rest gaze is 10 to 20 degrees below the horizon. The best content zone is 0 to 35 degrees below it.
- Minimum legible text [2]: 0.35 to 0.4 degrees at 2 m (12.2 to 14 mm tall). At 45 cm: 0.4 to 0.5 degrees (3.1 to 3.9 mm).
- Comfortably legible text [2]: 0.6 to 0.75 degrees at 2 m (20.9 to 26.2 mm). At 45 cm: 0.65 to 0.8 degrees (5.1 to 6.3 mm).
- Frame rate floor: 60 FPS. At 30 FPS the engine adds about 33 ms of extra delay [1][3].
- Teleport-style travel: a "blink" move of 100 m/s with a fade, so motion stays brief [1].
- Light colours on a dark base are most legible. Use white text on a dark or coloured plate [2].
- Meta states that a head-locked HUD "can tire them quickly" in passthrough [5].

## Rules for screen UI (Loupe's reading)
1. Specify type and targets as visual angle, then convert to size for the real distance. Check: the spec lists degrees and the viewing distance, and a table converts to mm (height = 2 x distance x tan(angle / 2)).
2. Use at least 0.35 degrees for the smallest text and aim for 0.6 degrees or more for text people must read in one look. Check: measure text height in mm at the mount distance and compare.
3. Never put critical content more than 10 degrees above or 60 degrees below the resting line of sight. Check: draw the angle from the eye to each critical element.
4. Keep the main content near the centre and slightly below the eye line. Check: the key readout sits in the middle third and lower half of the visible area.
5. Avoid light weights for small text. Check: no weight under regular below the size where strokes are thinner than about 1 mm (my reading of the 42 pt rule, unverified).
6. Keep depth changes to a minimum: same distance for related UI. Check: no element is closer or further than its neighbours without a reason.
7. Lock to the machine, not to the eye. Check: if the display moves, it follows with smoothing and never snaps.
8. Keep the frame rate at 60 FPS or more for anything that moves. Check: log frame time on the real device; no stretch above 16.7 ms.
9. Limit font families to two. Check: count families in the stylesheet.
10. Add a stable frame or edge. Check: a screen with moving content still has a fixed reference ring, bezel or horizon.

## Tensions
- Microsoft says 1.25 to 5 m. A handlebar pod sits at about 0.5 to 0.7 m (my estimate). That is inside the zone that Microsoft treats as risky for long use [1]. But a flat screen has no vergence-accommodation conflict, because content and screen are at one depth. The numbers apply to head-worn optics, so use only the angle, not the distance, rules.
- The two vendors differ on stationary content distance: 50 cm possible [3], 85 cm clip [3], 40 cm fade [1]. All three are in Microsoft's own pages. Pick the angle rules and test.
- Meta and Apple want slow follow. Microsoft prefers body-lock. For a handlebar, the display is already fixed to the vehicle.
- None of these sources test riding. Motorcycle vibration and glove use are not covered.

## Go deeper
- Microsoft, Comfort (mixed reality): the strongest short page on vergence-accommodation conflict, with numbers. https://learn.microsoft.com/en-us/windows/mixed-reality/design/comfort
- Microsoft, Typography: min and comfortable text size by angle. https://learn.microsoft.com/en-us/windows/mixed-reality/design/typography
- Meta, Key considerations: object placement, angular scaling, billboarding. https://developers.meta.com/horizon/design/mr-design-guideline
- Meta, Comfort: passthrough periphery and motion sickness. https://developers.meta.com/horizon/design/comfort
- WWDC23 10078, Design considerations for vision and motion: the science of depth cues and motion. https://developer.apple.com/videos/play/wwdc2023/10078/

## Sources
1. Microsoft Learn, Comfort (mixed reality), full page. Primary (guideline). https://learn.microsoft.com/en-us/windows/mixed-reality/design/comfort
2. Microsoft Learn, Typography (mixed reality), full page. Primary. https://learn.microsoft.com/en-us/windows/mixed-reality/design/typography
3. Microsoft Learn, Hologram stability, read in part (frame rate, distance, terms). Primary. https://learn.microsoft.com/en-us/windows/mixed-reality/develop/advanced-concepts/hologram-stability
4. Microsoft Learn, Point and commit with hands, read in part (ray from palm, 50 cm). Primary. https://learn.microsoft.com/en-us/windows/mixed-reality/design/point-and-commit
5. Meta Horizon OS, Key considerations (updated 7 Oct 2025), full page. Primary. https://developers.meta.com/horizon/design/mr-design-guideline
6. Meta Horizon OS, Comfort (updated 17 Dec 2025), full page. Primary. https://developers.meta.com/horizon/design/comfort
7. WWDC23 10078, Design considerations for vision and motion, full transcript. Primary. https://developer.apple.com/videos/play/wwdc2023/10078/
