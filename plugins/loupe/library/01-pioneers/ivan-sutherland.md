# Ivan Sutherland
Who: American computer scientist who made Sketchpad (1963), the first interactive drawing program with a graphical interface, and wrote "The Ultimate Display" (1965). Where: United States, born 1938. Why they matter for screen UI: he showed that a person can point at a picture and change it directly, with live feedback and with rules the machine keeps. He also set the long goal of a display that matches the world.

Contents: Life and influences, What they believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.

## Life and influences
- Born 16 May 1938 in Hastings, Nebraska. BS at Carnegie Tech (1959), MS at Caltech (1960), PhD at MIT (1963) [5][6].
- His MIT thesis supervisor was Claude Shannon. Marvin Minsky and Steven Coons were on the committee [5].
- He worked on the TX-2 at Lincoln Laboratory. The TX-2 had a display and a light pen [4], and Sketchpad used push buttons [2]. That was unusual for its time (unverified).
- He replaced Licklider as head of IPTO at ARPA (1964 to 1966). He then moved to Harvard (1965 to 1968) and Utah (1968 to 1974), where he and David Evans founded Evans and Sutherland in 1968. Unverified: the 1968 founding date was not in a fetched page. Other dates are from [5].
- At Harvard he and a student (Bob Sproull) built the first head-mounted display with tracked head position, nicknamed the "Sword of Damocles" (1968) [5]. The ceiling mount behind the nickname is unverified.
- Later: Caltech (1974 to 1978), a consulting firm, then Sun Microsystems Laboratories (from 1990). Turing Award 1988. Kyoto Prize 2012 [4][5].

## What they believed
1. A computer display is a window onto a world that need not follow physical rules. The Ultimate Display idea: "a looking glass into a mathematical wonderland" [1].
2. Drawing is a good way to give a machine information. The thesis abstract calls it "a novel communication medium for a computer" and says that, except for legends, no written language is used [2].
3. Use as many human senses as you can. People have trained their eye and hand for decades, and computers use very little of that. He names force feedback and voice as unused channels, and writes that "syllable voice input should not be ignored" [1].
4. Make the screen content from what the user means, not what the user types. Pointing is a basic action and the computer should understand it [1][4].
5. Simplicity is a design strategy and a test of understanding. Keep asking "how short can it be?" [3].
6. Fun drives good research. He says technology is fun, "a grand game or puzzle", that he turned down well-paid administrative jobs because they would take the fun away, and that without the fun none of us would go on [3].
7. Deadlines help. He says deadlines inspire extra effort, and a self-imposed deadline can raise urgency, like the "charette" before an architecture exam [3].
8. Take a hard first step and finish. "Technology and Courage" names four kinds of courage: to start, to go on, to talk or write, and to stop [3].

## How they worked
- Working code first. The Sketchpad thesis is also a program that ran in front of people, and a film of it was shown widely (unverified) [4].
- He chose a hard but concrete aim (draw with a light pen and have the machine keep geometric rules) and let the data structures follow [2][4].
- He worked with the whole system in mind: hardware (TX-2 display, light pen, button box), the data structure (ring structures), and the user model [2][4].
- In "Technology and Courage" he advises students to ask "How short can it be?" and says the best work is simply expressed. He calls a list of things to say an "enumeration special", a trick he learned from Licklider for starting on an unfamiliar topic [3].
- As IPTO head he funded wide, long bets. His term ran only two years, so his main legacy is at Harvard and Utah [5].

## What they refused
- The idea that a display is only a printer on a screen. He wanted real interactivity [1].
- Long, padded work. He says the best work is simply expressed [3].
- Waiting for tomorrow's hardware to explain a concept: he showed the concept on a machine that existed [4].
- Joyless work. He turned down administrative jobs that would remove the fun of technology [3].
- Describing a shape with numbers when it can be shown by pointing [2][4].

## Decisions to study
- Pointing with the light pen, then pressing a button on the side box. The system holds a selection, and the user sees the result at once. This is the point-then-button grammar of direct manipulation [2][4].
- Rubber-band lines. When you place a line, one end follows the pen and the line is drawn live. You see the result before you commit. Unverified: no fetched source describes this detail.
- Flicking the pen away from a point ends a line, so no extra button is needed. Unverified: the only source for this was dead, so treat it as a lead, not a fact.
- Master drawings and instances. You draw a shape once, make copies as instances, and every instance changes when the master changes [4].
- Constraints that persist. You can state "these two lines are equal" or "this line is vertical". The system keeps that true when you move parts. The abstract says the topology of a drawing is stored and "automatically indicated" [2]. Unverified: that each constraint shows as a symbol the user can delete.
- A ring data structure. Items link to each other in loops, so moving one linked item can reach everything attached to it [4].
- A large virtual page with a zoom window. The drawing area was much larger than the screen window, and the user could zoom and pan. Unverified: neither fetched page describes zoom or a large virtual page.
- The head-mounted display of 1968. Image drawn from the head position, so the view stays fixed to the room (the "pose" detail is from [5]).

## Techniques and numbers
- Hardware: TX-2 at MIT Lincoln Laboratory, with a CRT display, a light pen [4] and push buttons [2]. Exact sizes and counts: unverified, so not listed.
- 1965 "Ultimate Display" claim: a room where a computer controls matter. "A chair displayed in such a room would be good enough to sit in" [1].
- Input list in the 1965 paper: typewriter, light pen or RAND tablet stylus, joysticks, a joystick with force feedback, and syllable voice input. He notes that a program needs to know which sub-part the user points at [1].
- The thesis abstract states the aim as a "man-machine graphical communication system" [2].
- IPTO term: 1964 to 1966 [5].

## Rules for screen UI (Loupe's reading)
1. Let people point at the thing and act on it, not describe it. Check: a user can do the main edit by tapping or clicking the object, with no typing of names or numbers.
2. Show the result live while the user is placing or sizing. Check: during any drag, the final shape is already visible and updates every frame.
3. Use select, then act. Check: one tap picks the object, and a second tap or button applies a command to it.
4. Let one edit to a master update all its copies. Check: change a style, symbol or component once and see every use change.
5. Keep relationships alive. Check: when the user moves a thing that is connected to others, the connected things follow, as the user expects.
6. Show rules and constraints on the screen, and let the user delete them. Check: any rule the system enforces has a visible mark and a way to remove it.
7. Give a way to zoom or pan to a big canvas, and show where you are. Check: a user can reach any part of a large document within three actions and never loses their place.
8. Use more than the eyes where it helps. Check: for any critical alert on a device, there is a second channel (touch, sound) that works without looking.
9. Ask "How short can it be?" of each flow. Check: count the steps for the top task, then remove one.
10. Stop an action by the simplest gesture. Check: ending or cancelling an action needs no extra button when a movement away would do (the pen flick, unverified).

## Tensions
- Light pen and large vertical screens tire the arm, and the mouse replaced the pen on desks. Engelbart's team tested light pens and found the mouse faster for their tasks [see engelbart file].
- Direct manipulation and constraint systems are powerful but hard to inspect. A drawing full of constraints can become hard to understand. Sutherland's answer is to draw the constraints visibly [4]. Later systems often hid them.
- "Ultimate Display" is a dream of full sensory display. Today's headsets still fall short on touch and on comfort. Treat the paper as a direction and not a spec [1].
- Sutherland's emphasis on fun and short solutions sits against Engelbart's emphasis on a long training investment. The two define two ways to make tools: delight the maker, or build the skill of the user.
- Licklider's partnership view (dialogue, shared goals) and Sutherland's picture of a drawing partner are close, but Sutherland starts from the picture, not the language.

## Go deeper
- "The Ultimate Display" (IFIP Congress, 1965). Short, and it is worth reading all of it.
- "Sketchpad: A Man-Machine Graphical Communication System" (MIT thesis, 1963; Cambridge TR-574, 2003 re-issue with a foreword by Alan Blackwell and Kerry Rodden). Scans exist only as images online. Read the abstract page and the Wikipedia "Sketchpad" page for a text account.
- "Technology and Courage" (Sun Labs perspectives paper, 1996): short advice on how to do research.
- Computer History Museum, "Research and Fun" oral history (2005) and the Sketchpad demonstration film. Not read here; find them on computerhistory.org.
- Alan Kay's comments on Sketchpad (see the canon file on Kay).

## Sources
1. Ivan Sutherland, "The Ultimate Display", Proceedings of IFIP Congress 1965. Primary. Read in full. https://worrydream.com/refs/Sutherland%20-%20The%20Ultimate%20Display.pdf
2. Ivan Sutherland, "Sketchpad: A Man-Machine Graphical Communication System", Cambridge Computer Laboratory Technical Report 574 (2003), abstract page. Primary, only the abstract was readable. https://www.cl.cam.ac.uk/techreports/UCAM-CL-TR-574.html
3. Ivan Sutherland, "Technology and Courage", Sun Microsystems Laboratories, 1996. Primary. Read in full. http://cseweb.ucsd.edu/~wgg/smli_ps-1.pdf
4. Wikipedia, "Sketchpad". Secondary. https://en.wikipedia.org/wiki/Sketchpad
5. Wikipedia, "Ivan Sutherland". Secondary. https://en.wikipedia.org/wiki/Ivan_Sutherland
6. Computer History Museum, fellow profile for Ivan Sutherland. Secondary. https://computerhistory.org/profile/ivan-sutherland/
