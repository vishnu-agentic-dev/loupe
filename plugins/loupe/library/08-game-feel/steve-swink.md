# Steve Swink
Who: Game designer and author of "Game Feel" (2009). Where: USA, 2000s to now. Why they matter for screen UI: he gave a name and a method to the feel of real-time control, which is what makes a touch screen or a dial feel alive or dead.
Contents: Life and influences; What they believed; How they worked; What they refused; Decisions to study; Techniques and numbers; Rules for screen UI; Tensions; Go deeper; Sources.

## Life and influences
- Swink is a game designer and lecturer. He wrote "Game Feel: A Game Designer's Guide to Virtual Sensation" (CRC Press, 2009, 376 pages). [3]
- The 2007 Gamasutra article is a short form of his ideas on game feel. (That the book grew from a thesis: unverified.) [1]
- He uses natural mapping in the article (a stove with dials and burners), the idea Norman made known. [1]
- Mario 64 is his main case study in the article. He cites Giles Goddard on Miyamoto's "garden". [1]
- His blog lists later work on the game SCALE (2012 and 2013 posts on the home page). [5]

## What they believed
- Game feel is "real-time control of virtual objects in a simulated space, with interactions emphasized by polish". [2]
- Feel has six parts: input, response, context, polish, metaphor, rules. [1]
- Feel is a "virtual sensation". It is physical, even on a flat screen. [1]
- Moment-to-moment control must be fun before any goal exists. The goal on top gives it meaning. [1]
- Constraints define sensation. A thing feels like something because of what pushes against it. [1]
- Time has levels: moment to moment, 5 minutes, 30 minutes, 1 to 2 hours, 20+ hours. Mario 64 works at all of them. [1]
- Polish (particles, shake, squash and stretch, sound) can make a plain action feel strong. [1]
- A good metaphor tells the player how an object should behave before they touch it. [1]
- Feel is often left until late polish. It should start at the prototype. [1]

## How they worked
- Start from a "magic garden": a plain space with one controllable object, where you tune until moving is pleasant. [1]
- Prototype the six layers one at a time. Change one and test. [1]
- Test with varied primitives: change the world (walls, slopes) while the control stays the same. [1]
- Break an effect into motion, tactile, visual and sound parts. This is the "squishy decomposition". [1]

## What they refused
- Calling feel "just polish". He splits polish from the core response. [1][2]
- Treating more input as better. The NES Mario pad has two button states, yet the response is rich. [1]

## Decisions to study
- **Input versus reaction sensitivity.** How much does the input change, and how much does the screen react? In Zuma the mouse input is reduced: the frog stays still and only aims. Strange Attractors keeps a nuanced reaction. [1]
- **Mario's acceleration.** Gradual speed up, jump height set by how long you hold, button combinations, state-dependent meaning. [1][2]
- **ADSR response.** Wikipedia says the music ADSR envelope describes how a response starts, settles, holds and ends. [2]
- **Natural mapping.** Control and result should move the same way (Norman). [1]
- **Metaphor.** Swapping a car model for a running fat man ("Run Fatty Run") changes the feel, because people have set ideas of how a car should handle. [1]
- **Rules as feel.** A throwaway goal tests if the control is fun alone. [1]

## Techniques and numbers
- Time thresholds of about 10 Hz, 100 ms and 1 s are often quoted for feel (unverified: I did not find them in [1], [2] or [4]).
- Input levels: micro, macro, tactile. [2]
- Seven principles (via Wikipedia, not checked in the book): predictable results, instant response, easy but deep, novelty, appealing response, organic motion, harmony. [2]
- Polish types: animation, visual effects, sound effects, cinematic, tactile. [2]
- Coyote time and jump buffering as feel tools (from the survey, not Swink). [4]
- Squish decomposition: motion, tactile, visual, sound (the article uses "squishy" as its example). [1]

## Rules for screen UI (Loupe's reading)
1. Make the first control fun alone, with no goal. Check: build a blank screen with one control; five people play for a minute and ask to continue.
2. Respond inside 100 ms (a common rule of thumb, unverified here). Check: record the screen at 60 fps; touch to first visible change is under 6 frames.
3. Give every motion a shape: start, hold, stop. Check: no element jumps in or out; each has an attack and a release.
4. Make the control and the result move the same way. Check: swipe right moves the thing right, at a speed related to the finger.
5. Clamp the input to what is useful. Check: the user cannot overshoot a limit by moving fast.
6. Keep response rich when the input is poor (one tap, one dial). Check: list the states of one button and see that each has a distinct reaction.
7. Tune with real context. Check: test the same control on empty, full and edge-case screens.
8. Add polish last but plan it first. Check: a polish list (sound, shake, squash) exists for each key action.
9. Choose a metaphor and keep it. Check: a user can predict what a new element does from the first one.
10. Test the 5-minute and 1-hour use, not only first use. Check: write what feels good at each time scale; each has an entry.
11. Break feel into parts to debug it. Check: "it feels wrong" is rewritten as motion, tactile, visual or sound.

## Tensions
- Swink says feel is a design object, yet Wilson challenges parts of his view, and the term has no agreed definition. [2][4]
- Polish helps feel, but too much hides weak control. Kao's study finds medium and high juice beat none and extreme. [4]
- Games need fast response. Calm UI wants slow ease. The two can fit only by tuning.
- Metaphor helps, but a strong metaphor can limit a new control.

## Go deeper
- "Game Feel: The Secret Ingredient" (2007). Why: the short, free form of the book. https://www.gamedeveloper.com/design/game-feel-the-secret-ingredient
- "Game Feel", CRC Press. Why: the full method, tests and exercises. Buy or borrow it legally. https://www.routledge.com/Game-Feel-A-Game-Designers-Guide-to-Virtual-Sensation/Swink/p/book/9780123743282
- Pichlmair and Johansen, "Designing Game Feel. A Survey". Why: a map of over 200 sources. https://arxiv.org/abs/2011.09201
- Swink's blog, http://www.steveswink.com. Why: his later work (I read only the home page).

## Sources
1. Steve Swink, "Game Feel: The Secret Ingredient", Gamasutra, 23 Nov 2007. https://www.gamedeveloper.com/design/game-feel-the-secret-ingredient (primary)
2. Wikipedia, "Game feel". https://en.wikipedia.org/wiki/Game_feel (secondary; summarises the book)
3. Routledge/CRC publisher page for "Game Feel". https://www.routledge.com/Game-Feel-A-Game-Designers-Guide-to-Virtual-Sensation/Swink/p/book/9780123743282 (secondary)
4. Pichlmair and Johansen, "Designing Game Feel. A Survey". https://arxiv.org/html/2011.09201 (secondary, academic)
5. steveswink.com blog home page (list of posts only; the individual posts could not be read). http://www.steveswink.com (primary)
