# Psychology and perception for design
Covers: the science under screen UI. Each file is one person or school, with the evidence for the rules and the places where the rules are misquoted.
- gestalt-psychology: strong. Wertheimer's 1923 paper was read in full. The modern review (Wagemans 2012) could not be opened.
- james-gibson: medium. A good biography and two Norman essays. Gibson's own text was not available in a legal copy.
- daniel-kahneman: strong. His Nobel autobiography, Nobel lecture and TED talk were read. The book chapter on cognitive ease was not available, so fluency rests on abstracts.
- csikszentmihalyi-flow: strong for the TED talk, the 1996 Wired interview and a games thesis. The 1990 book was not read.
- working-memory: strong for Miller (full text). Cowan and later work rest on abstracts and on Johnson and Nielsen.
- colin-ware: thin. No text by Ware could be opened. It rests on Ware's preface (quoted by Few), publisher pages and Healey's survey of the research.
- johnson-weinschenk: medium. Johnson's UXmatters articles, CV and book contents are good. Weinschenk is covered by her company site and five blog posts. Neither book was read.
- emotional-design: medium. Norman's TED talk and his study write-up are primary. Walter is covered by his site and Mailchimp's voice guide, not by his book.
- media-equation: thin to medium. One abstract, a publisher page, an interview, and Wikipedia accounts of the studies. The book and papers were behind paywalls.

## Ideas the field shares
1. Perception is organised and active, not a camera. The whole is seen first (Wertheimer). We perceive by exploring (Gibson). Vision builds short-lived models for a task (Ware, via Healey).
2. Attention is the scarce resource. About 110 bits per second in all (Csikszentmihalyi). Effort is a limited resource (Kahneman). Four spotlights (Johnson, Cowan). Heavy multitaskers are worse at filtering, memory and switching (Nass).
3. Count chunks, not data. Memory span is set by familiar units (Miller). Show options so people recognise them and do not recall them (Johnson, Nielsen).
4. Ease is felt, and it changes judgment. Easy to process means liked, believed and trusted (Reber, Alter and Oppenheimer, Kahneman). Looks change perceived ease (Kurosu, Norman).
5. There is a fast, automatic mode and a slow, deliberate one. Kahneman's two systems, Norman's visceral, behavioural and reflective levels, and Weinschenk's three brains are three versions. All three are teaching models, not maps of the brain.
6. Meaning is read from the world, not added later. Affordances and signifiers (Gibson, Norman). Social meaning in words, voices and faces (Reeves and Nass).
7. Context and goals change what is seen. Objective set (Wertheimer). Biased by experience, context and goals (Johnson). A letter among letters and a number among numbers (Kahneman).
8. Clear goals and quick feedback make a task absorbing (Csikszentmihalyi). Endings dominate memory (Kahneman). Feeling in control is behavioural design (Norman).
9. Mood is part of function. An anxious person focuses and a happy person looks wide (Norman, after Isen). One voice, many tones (Mailchimp). Emotion should fit what the agent does (Nass line of work).
10. The "laws" have conditions. Grouping factors have graded strength (Wertheimer). Rules need an order of precedence (Johnson). The four-chunk limit holds only when chunking is blocked (Cowan). Pop-out is a spectrum (Healey).
11. Let the machine do the remembering and the choosing where it can. Auto-applied coupons (Nielsen), anticipatory design (Weinschenk), defaults (Kahneman).
12. Most popular versions of these ideas are wrong in one respect. The seven laws, the 7 plus or minus 2 menu rule, "good affordance", "make it pop" and "get users into flow" each distort the source.

## Main disagreements
- Direct or constructed perception. Gibson says we perceive the world directly. Kahneman, Ware and Johnson describe inference, models and bias. They agree that seeing serves action.
- Seven or four. Miller said "about seven" and doubted the number. Cowan and Johnson say four. Nielsen (2009) still says seven. Use four when you design.
- Beauty and use. Norman says pleasant things work better. His own clock study and the NN/g review show beauty can mask faults, and helps only with minor ones.
- Flow or speed. Csikszentmihalyi's goal is deep, long absorption. A glance display wants the opposite: the answer in one look.
- Personality or invisibility. Walter, Norman and Nass say products have a character whether you design it or not. Rams-style and calm design want the tool to step back. The Mailchimp guide's "subtle over noisy" lies between them.
- Fewer choices. Weinschenk says cut them. She also notes people like to have many. Choice overload is not settled (unverified).
- Evidence quality. Kahneman's priming chapter did not replicate. Weinschenk's three-brain story is dated. Much of the media-equation work is 1990s lab work with students. The core of each line is sound, but the pop versions overreach.

## The 10 strongest rules for screen UI
1. Group by space before colour or boxes. The gap inside a group is smaller than the gap between groups (2 to 1 at least, 4 to 1 for a strong split). Check: blur the screenshot. You can still count and name the groups. (Wertheimer)
2. Give the one key signal one unique feature, and do not rely on a combination. Check: squint. Exactly one thing stands out and it is the right one. Remove one feature at a time and it still stands out. (Ware, Treisman)
3. Every control has a perceivable signifier, and nothing that looks pressable is inert. Check: show for 5 seconds with no hover and ask people to point at what they can act on. (Gibson, Norman)
4. Never make a user carry a value from one screen to the next, and never require more than about 4 held items. Check: list what the user must remember at each step. Four or fewer, and the rest is on screen. (Miller, Cowan, Nielsen)
5. Show options instead of asking for recall, and do not cut lists to "seven". Check: no task needs a typed command or code from memory. Long lists are scannable. (Johnson, Miller)
6. Make the main path fluent. Spend friction only on irreversible acts, and set defensible defaults. Check: a new user finishes the main task without reading. Pay, send and delete each state their consequence in plain words. (Kahneman)
7. Design the ending and the worst moment of every flow. Check: name the last screen of each flow. It is calm and clear, and the painful step is short. (Kahneman)
8. Keep one voice and change the tone to the user's state. No jokes at failure. Check: three strings from three screens read as one speaker, and the error text is the plainest. (Mailchimp, Walter, Norman)
9. Hold the product to human manners, and do not use a face in place of manners. Do not collect ratings inside the thing rated. Check: read each dialog aloud as if a person said it. Compare in-app ratings with an outside survey. (Reeves and Nass, Clippy)
10. Decide if the screen is a craft tool or a utility. Protect attention on craft screens and cut time to the answer on utility screens. Check: write "craft" or "utility" in the spec. A craft screen has no non-urgent interruptions, a utility screen has an answer visible in under 1 second. (Csikszentmihalyi, Johnson)

Runners-up: put the fine detail where the gaze rests and keep the edge for coarse change (Johnson on the fovea); give a digest for any video over 5 minutes (Weinschenk); do not build a rule on one famous small study (Kahneman 2012); test beauty with task success, not ratings (NN/g).

## Techniques and numbers worth adopting
- Wertheimer's gap demo: 3 mm inside a group, 12 mm between groups, a 1 to 4 ratio. Working default for UI: at least 2 to 1 (unverified default).
- Preattentive tasks finish in under about 200 to 250 ms. A unique feature pops. A conjunction does not (Healey).
- Channel strength: position and length are readable as numbers. Hue is for categories. Area is poor (Few, after Ware).
- Chunk limit: 4 plus or minus 1 (Cowan, Johnson). 2.5 bits, about 6 categories, for one coded dimension (Miller). At most 5 coded categories without a legend (Few).
- Information in short-term memory fades in about 20 seconds (Nielsen).
- Attention budget: about 110 bits per second, about 60 for speech (Csikszentmihalyi).
- Reaction times: 0.08 s for a reflex, about 0.7 s for a conscious click (Johnson).
- Retina: the fovea is about 1 percent of the retina and gets about 50 percent of the visual cortex. Thumbnail at arm's length is the sharp area, about 300 pixels per inch. Eyes jump at least 3 times a second (Johnson).
- The psychological present is about 3 seconds (Kahneman).
- Aesthetic-usability effect: 26 ATM designs, 252 people, beauty tracked perceived ease more than real ease (Kurosu and Kashimura, in NN/g).
- Peak-end: the memory of an episode follows its peak and its end (Kahneman).
- Test with two computers: ratings on the same machine run high (Reeves and Nass).
- A "squint test", a blur test and a greyscale test check grouping and pop-out at no cost.

## What is new compared with the canon
- The canon says what good design looks like. This field says why it works and where it stops. It gives each canon rule a mechanism: Norman's affordance goes back to Gibson, Tufte's clarity to the visual channels (Ware), Nielsen's "recognition rather than recall" to Miller and Johnson, and Raskin's habit to Weinschenk's three conditions.
- It adds limits to the canon. Rams said "less". Wertheimer showed fewer elements do not make a surer structure. Nielsen quoted seven. Cowan and Johnson say four, and Nielsen himself calls the menu rule a misconception.
- It disagrees with Rams-style neutrality on one point. Norman, Walter and Nass say feeling and personality are part of function. Where it agrees: Mailchimp's rule that the subtle beats the noisy, and Norman's note that beauty must not hide poor use.
- It disagrees with Tufte's density when change blindness and the narrow fovea are counted: dense screens need a guide to where to look.
- It supplies the missing time axis. Kahneman's peak-end and Csikszentmihalyi's goals and feedback ask for design of a whole episode, not a screen.
- It adds a warning label. Several popular findings (priming, the three-brain story, some choice and nudge claims) are weak. Rules from this field need a test in context.
- It adds a social layer that the canon barely covers. The media equation is the basis for voice, chat and agent products.

## Best sources to go deeper
- Wertheimer (1923): https://psychclassics.yorku.ca/Wertheimer/Forms/forms.htm . Short, concrete and the origin of every Gestalt slide.
- Miller (1956): https://psychclassics.yorku.ca/Miller/ . Read the chunking section, skip the rest of the myth.
- Norman, "Signifiers, not affordances": https://jnd.org/signifiers-not-affordances/ . Ends the affordance confusion.
- Kahneman, Nobel lecture: https://www.nobelprize.org/uploads/2018/06/kahnemann-lecture.pdf . The clearest account of accessibility and System 1.
- Kahneman, TED talk on experience and memory: https://www.ted.com/talks/daniel_kahneman_the_riddle_of_experience_vs_memory/transcript . Peak-end in 20 minutes.
- Csikszentmihalyi, Wired 1996: https://www.wired.com/1996/09/czik/ . His advice for designers, in his words.
- Healey, "Perception in Visualization": https://www.csc2.ncsu.edu/faculty/healey/PP/ . The best free map of preattentive research.
- Johnson, UXmatters articles (2010): https://www.uxmatters.com/mt/archives/2010/08/updating-our-understanding-of-perception-and-cognition-part-ii.php . Research with design consequences.
- Mailchimp Voice and Tone: https://styleguide.mailchimp.com/voice-and-tone/ . A working model of personality as a rule set.
- Books worth owning, which could not be read here: Ware (Information Visualization), Norman (Emotional Design), Reeves and Nass (The Media Equation), Johnson (Designing with the Mind in Mind), Kahneman (Thinking, Fast and Slow, with care on priming). Notes or highlights from any of them would deepen this field.
