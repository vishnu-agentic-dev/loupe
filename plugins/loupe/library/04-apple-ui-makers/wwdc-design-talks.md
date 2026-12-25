Contents: What it is, History, What they believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.
# Apple WWDC design sessions (2014 to 2026)
What it is: the public design talks that Apple's design evangelism and Human Interface teams give to developers each June. Where: Cupertino and San Jose, USA, 2014 to 2026. Why they matter for screen UI: they are Apple's own words on feel, motion, feedback, hierarchy and craft, with numbers you can copy.

## History
- WWDC has had design sessions for years. Before 2014 most talks were about code. From 2014 to 2018 Apple built a set of talks on how to design, not only how to code.
- 2014: "Prototyping: Fake It Till You Make It". A small team shows how to test ideas with pictures, Keynote animation and thin code [6].
- 2016: "Iterative UI Design" shows how to draw many options and then cut them [7].
- 2017: "Essential Design Principles" by Mike Stern, who runs the Design Evangelism team. He says the Human Interface Guidelines go back to 1978 [1].
- 2018 was the peak. "Designing Fluid Interfaces" explains the iPhone X gesture UI [4]. "The Qualities of Great Design" is 13 interviews on care and quality [2]. "Intentional Design" and "The Life of a Button" cover intent and details [3][5].
- 2023: "Animate with springs" gives one spring model for all Apple frameworks [8].
- 2025: "Meet Liquid Glass", "Get to know the new design system" and "Design foundations from idea to interface" [9][10][11].
- 2026: "Principles of great design" adds a design principles page to the HIG [12]. A presenter called Chan opens both the 2018 fluid talk and the 2025 glass talk, and a Doug speaks in 2018 and 2026. The first names match, so these are probably the same people (unverified). If so, the line from the iPhone X to Liquid Glass is one team.

## What they believed
- Design serves human needs: safety and predictability, knowledge, achievement, beauty and joy. Beauty alone is not the goal [1].
- Quality is care. People feel intent. Variable gaps between wall panels signal bad craft, and the same is true of UI details [2].
- A tool must feel like an extension of the mind. The key causes are fast response, redirectable gestures, one-to-one tracking and soft boundaries [4].
- Design behaviour, not animation. Control moves from the designer's timeline to a running, always-active behaviour that responds to the person [4].
- Springs beat timed curves because they keep position and velocity continuous, so they can pick up where a gesture ended [8].
- Every screen must answer three questions: where am I, what can I do, where can I go [1][11].
- Feedback is a conversation with the person: before, during and after a touch [5].
- Be intentional. Remove UI, dig for the deeper need, focus on one extreme user, add a personal voice, and say things directly [3].
- Simple does not mean minimal. Hiding everything in one place is not simple. Every element should earn its place [12].
- Glass, depth and motion are for the control layer. Content comes first [9][10].
- Test it. "An interactive demo is worth a million static designs" (paraphrase of [4]).

## How they worked
- They prototype every day, and fake everything except the one thing under test. The three questions: what must be more real, what can I fake, where will people use it [6].
- Draw many options, then cut. Draw 11 more alternatives for a menu screen: change row size, change type, do a 180 (text-led to image-led), push one idea to the extreme, try other navigation. Then judge as a third party [7].
- Design in Keynote with real screenshots as references, believable content, and zoom at real device size [6][7].
- Build the gesture and motion as a running demo. The iPhone X UI was built this way, and it gave the engineers a target [4].
- Ask a stranger to use the app, think aloud, then explain the app to them. What you say aloud shows the gaps in the design [1].
- Write a list of all features, set it aside, define the person and their goals, then cut features that do not fit [7][11].
- Get fresh eyes. After you use your own work for a while you get blind spots [2].

## What they refused
- Timers and delays that make an interface wait before it reacts [4].
- Gestures that are only seen at the end, such as a swipe recogniser that fires after the touch ends [4].
- Hard stops at the edge of a scroll. An interface that just stops looks frozen [4].
- Bounce with no purpose. Start with no overshoot [4][8].
- A cross-platform icon in place of the one the platform users know (the "sharrow" case) [1].
- A "Home" tab. Stern's colleague says a tab bar is a high-level map of what an app offers, and Home names no content [3].
- A hamburger menu that hides what an app can do [1].
- A label that says "quality". The speaker says you do not need to add a quality label to your app, because the experience must show it [2].
- Glass on glass, glass in the content layer, and tint on every control [9].

## Decisions to study
- iPhone X home gesture (2017): one two-axis gesture for home, app switch and multitasking. People can change their mind mid-gesture. Teaches: parallel thought and gesture is faster than think-then-act [4].
- Music mini-player (2018): tap to open uses 100% damping, swipe to dismiss uses 80% damping, because the swipe carries momentum. Teaches: match bounce to input energy [4].
- Flashlight button on the iPhone X lock screen: it grows with pressure and bounces on a light tap, which hints that a harder press works. Teaches: feedback can teach [4].
- Things 3 date entry: "June 31" becomes July 1 with no error. Teaches: infer intent instead of showing an error [1].
- Print dialog: three basic controls up front, the rest one click away. Teaches: progressive disclosure with the 80/20 rule [1].
- Action sheet (2025): it springs from the control that opened it, not from the screen bottom. Teaches: show where a surface came from [10].

## Techniques and numbers
- Swipe hysteresis: about 10 points of movement before a touch becomes a swipe [4].
- Highlight a button on touch down, confirm on touch up. Make the hit area bigger than the picture. Let the person drag off to cancel and drag back to re-arm [4][5].
- Single tap plus double tap adds about half a second of delay to the single tap. Avoid it [4].
- Spring controls in 2018: damping (100% = no overshoot, 0% = oscillates forever) and response. Do not use duration [4].
- Spring controls in 2023: duration and bounce. Bounce 0 is the default. About 0.15 feels brisk. About 0.30 shows clear bounce. Above about 0.4 is too much for a UI. Negative bounce gives a flatter "overdamped" curve [8].
- Conversion: stiffness = (2 pi / duration)^2. Damping = 1 minus (4 pi x bounce / duration) when bounce is 0 or more [8].
- Linear motion only for a repeating indicator. Ease-in-out cannot start with a velocity, so do not use it after a gesture [8].
- Project momentum: end point = position plus velocity-based travel using the scroll deceleration rate. Pick the target (corner, page) from the projected point, not the finger position [4].
- Interrupt detection: use acceleration spikes, not a "wait until slow" timer [4].
- Motion blur and stretch add information to each frame. Smooth means fewer large jumps per frame, not only more frames [4].
- Concentric corners: inner radius = outer radius minus padding. Capsule radius = half the height [10].
- Liquid Glass Clear variant needs all three: media-rich content under it, content that tolerates a dimming layer, and bold bright content above it [9].
- One scroll-edge effect per view. Soft is the default on iOS. Hard is for pinned headers and macOS [10].
- UI sound has four building blocks: timbre, frequency, duration and loudness. A short UI sound for a button that is pressed often. Two clicks (down and up) feel better than one [5].
- Run the squint test: blur your eyes and see where they land first. That is your visual hierarchy [11].
- Use semantic colours (label, secondary background) so dark mode and contrast settings adapt [11].

## Rules for screen UI (Loupe's reading)
1. Respond in the first frame to every touch. Check: tap each control in a screen recording and count frames to the first visible change. It must be the next frame or two.
2. Never add a timer to wait for a gesture. Check: grep for delays and double-tap waits. Each one needs a reason.
3. Track the finger one-to-one during a drag. Check: the touch point stays on the same spot of the content from start to end.
4. Make gestures redirectable. Check: start a gesture and change direction before lifting. The UI follows.
5. Start every spring with no overshoot. Add bounce only when the input has momentum. Check: list each overshoot and name the gesture that carries the energy.
6. Give soft edges. Check: drag past every end. Nothing just stops.
7. Every screen answers where I am, what I can do, where I can go. Check: cover the app name and ask a new person the three questions.
8. Group by proximity, order by mapping. Check: each control sits next to the thing it changes; a slider for a range, a dial for rotation.
9. Use the platform symbol for common actions. Check: compare each glyph with the system library. A text label if no shorthand exists.
10. Keep type and colour limited. Check: count the font sizes and colours on a screen. Few and purposeful.
11. Put glass or heavy effects only on the navigation layer. Check: no glass behind body text, no glass on glass, tint on at most the primary action.
12. Prototype the feel before the polish. Check: the first review is on a real device in the real place of use, with fake content.

## Tensions
- Apple says "simple is not minimal" [12]. Rams and Ive say the same in other words: minimal is a result.
- Visibility versus calm. Stern warns that hiding status "would reduce clutter" but cut usability [1]. Calm UI designers hide more. Check which signals are needed at a glance.
- Fluid motion versus restraint. The 2018 talk says bounce must be purposeful [4]. The 2025 glass motion flexes and shimmers on every touch [9], and NN/g criticises that motion [see liquid-glass.md].
- Platform consistency versus brand. Stern wants the platform icon [1]. A custom product (a vehicle display, a smart appliance) has no platform to copy.
- The talks describe touch on a phone. Gloves, vibration and direct sun, as on a bike or in a car, break several assumptions (hysteresis, hit area, small glass).
- Apple talks mix teaching and marketing. The 2018 quality talk is interviews, not research [2].

## Go deeper
- Designing Fluid Interfaces (2018): https://developer.apple.com/videos/play/wwdc2018/803/ . The best 64 minutes on feel.
- Essential Design Principles (2017): https://developer.apple.com/videos/play/wwdc2017/802/ . Feedback, visibility, consistency, mental models, proximity, mapping, affordance, progressive disclosure.
- Animate with springs (2023): https://developer.apple.com/videos/play/wwdc2023/10158/ . The maths of springs and when to use bounce.
- Principles of great design (2026): https://developer.apple.com/videos/play/wwdc2026/250/ . Apple's eight principles in 17 minutes.
- The Life of a Button (2018): https://developer.apple.com/videos/play/wwdc2018/804/ . One control, three phases, plus sound.
- Prototyping: Fake It Till You Make It (2014): https://developer.apple.com/videos/play/wwdc2014/223/ .

## Sources
1. https://developer.apple.com/videos/play/wwdc2017/802/ : Essential Design Principles, Mike Stern. Primary. Read in full.
2. https://developer.apple.com/videos/play/wwdc2018/801/ : The Qualities of Great Design, Lauren Strehlow. Primary. Read in full.
3. https://developer.apple.com/videos/play/wwdc2018/802/ : Intentional Design, Doug LeMoine. Primary. Read in full (first 130 lines of the transcript).
4. https://developer.apple.com/videos/play/wwdc2018/803/ : Designing Fluid Interfaces (Chan, Nathan de Vries, Marcos). Primary. Read in full. Surnames of Chan and Marcos: unverified.
5. https://developer.apple.com/videos/play/wwdc2018/804/ : The Life of a Button (Julian and Hugo; the surname Missig is unverified). Primary. Read in full.
6. https://developer.apple.com/videos/play/wwdc2014/223/ : Prototyping: Fake It Till You Make It. Primary. Read about half, sampled evenly.
7. https://developer.apple.com/videos/play/wwdc2016/805/ : Iterative UI Design (Ryan Olshavsky, Jonathan Cho). Primary. Read about half, sampled evenly.
8. https://developer.apple.com/videos/play/wwdc2023/10158/ : Animate with springs. Primary. Read in full.
9. https://developer.apple.com/videos/play/wwdc2025/219/ : Meet Liquid Glass. Primary. Read in full.
10. https://developer.apple.com/videos/play/wwdc2025/356/ : Get to know the new design system. Primary. Read in full.
11. https://developer.apple.com/videos/play/wwdc2025/359/ : Design foundations from idea to interface. Primary. Read in full.
12. https://developer.apple.com/videos/play/wwdc2026/250/ : Principles of great design. Primary. Read in full.
13. https://developer.apple.com/videos/design/ : the index of design sessions used to find the list above. Secondary.
