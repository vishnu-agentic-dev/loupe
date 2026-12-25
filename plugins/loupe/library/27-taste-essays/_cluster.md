# Essays on taste and quality
Covers: six files on writers who treat taste as something you can name, train and test.
- paul-graham.md: strong. "Taste for Makers" and "Writing, Briefly" were read in full. "How to Do Great Work" was read in large part. "Hackers and Painters" and "Design and Research" were read in key sections. All primary.
- ira-glass.md: strong. His Transom manifesto (three parts) was read in an earlier pass, but the site now blocks fetches with a captcha, so claims that rest only on it are marked unverified on re-check. The full text of the gap quote was re-read. The rest of the biography is from Wikipedia and the Marginalian.
- robert-pirsig.md: thin to medium. The book is under copyright, so the file rests on a quotation page with chapter numbers, summaries, the author's association page and a BBC programme page. No full primary text.
- craig-mod.md: strong. Ten of his own essays from 2010 to 2026 (and his essay index) were read, most in full. All primary.
- gruber-vinh.md: Gruber strong (ten of his own pieces from 2009 to 2026, read in full or in large part). Vinh thin (his blog could not be reached, so the file uses a publisher page, an interview, a 2010 profile and a 2020 news summary).
- zhuo-rubin.md: Zhuo medium to strong (nine of her essays, free parts only for paid ones). Rubin medium (two interviews, one Q&A, reference pages and a quote page; the book was not read).

## Ideas the field shares
1. Taste can be trained, and it is not only preference. Graham says it can be wrong and can improve. Glass says it is "killer" from the start. Zhuo calls it the Eye, built by studying lineage and giving reasons.
2. There is a gap between what the eye sees and what the hand can make. Glass names it. Zhuo gives it Wittgenstein's words. Graham's recipe is "very exacting taste, plus the ability to gratify it".
3. Volume and iteration close the gap. Glass: finish one piece a week or month. Graham: make successive versions and expect to throw work away. Rubin: make many things and put them out. Zhuo: put in the reps.
4. Quality lives in what nobody sees. Graham: Leonardo painted every leaf. Pirsig: a job nobody will see is seen and passed on. Mod: margins and dictionary paper. Gruber: Page Down must work.
5. Simple is a result of removing, not of hiding. Graham: ornament is camouflage for weak form. Mod: fewer items, clear edges. Rubin: a stripped-down sound. Gruber adds the limit: "as simple as possible, but not simpler".
6. Judge by use and feeling, not by spec. Pirsig: quality is an experience. Rubin: "the ecstatic". Mod: looking closely. Gruber: he finds the exact key that fails.
7. Design is how it works. Gruber (quoting Jobs), Graham (for the user, not the symptom), Zhuo (design as influencing an outcome).
8. Copy openly. Graham: copy, but not features that are flaws. Glass: steal one move at a time.
9. Do not design for an imagined audience. Graham: make what you want to use. Rubin: reactions say more about the person than about your work. Glass: tell it to a friend.
10. Effort is part of the value. Zhuo: "our souls need proof of work". Graham: good design is hard. Pirsig: care and gumption. Mod: diligence and humility.
11. Speed and fluency are respect for the user. Mod, with support from Gruber's focus on fundamentals.
12. One person owns the decision. Graham: design needs a single controlling mind. Zhuo and Soleio: "ask for the ball". Vinh: data cannot replace decision.

## Main disagreements
- Is taste objective? Graham and Zhuo say it is closer to objective than people think. Rubin says "no right or wrong". Pirsig says quality cannot be defined.
- Is early taste good? Glass says yes. Graham says your old taste was worse, not just different.
- Reduce or signal? Graham, Mod and Rubin praise reduction. Gruber says over-minimal UI hides what is clickable.
- Native or cross-platform? Gruber and Mod want native craft. A web or cross-platform build must still pass their tests (fundamentals, affordances, motion) without being native.
- Ship early or be fast first? Graham says ship the simplest thing and evolve. Mod says slowness in an early build already signals rot.
- Craft or feeling? Zhuo writes equations and tests. Rubin and Pirsig trust a felt signal that cannot be tested.
- What AI changes: Zhuo and Mod accept AI for the hand and guard the eye (Mod refuses it for his own prose). Rubin co-made a book, The Way of Code, with Anthropic, so his view is not neutral. Graham, Glass and Pirsig wrote before this question.
- Fonts: Graham backs a serif for body text. The Swiss school backs sans.

## The 10 strongest rules for screen UI
1. Clickable things look clickable and inert things look inert, and every state is labelled and every cycle closes. Check: a greyscale screenshot still shows which items are controls, and a multi-state control returns to its first state. (Gruber)
2. Treat latency as a feature. Check: measure input to response and open to ready on the target device, hold the main action to about 100 ms (Nielsen's limit in the canon) and track it per release. (Mod)
3. Finish the states nobody sees. Check: five rare states (empty, error, offline, loading, long text) each have designed content. (Graham, Pirsig)
4. Name the real problem in one sentence, and arrange controls like the things they control. Check: the sentence is in the note and a first-time user can say what each control acts on. (Graham)
5. Each pass, write down what you dislike in concrete terms, and ship finished small units on a steady cadence. Check: at least three specific defects per pass, each fixed or accepted, and complete units in the history. (Glass)
6. Show a rough version to a real person before polish. Check: one person who is not the author has used a working build before pixel work. (Graham, Zhuo, Rubin)
7. Platform fundamentals before surface style. Check: keyboard scrolling, selection, copy and paste, undo and focus order match the system apps. (Gruber)
8. Judge AI-made screens against a reference. Check: write three specific differences from the best reference for each generated screen. If you cannot, you cannot judge it. (Zhuo)
9. A display used during another activity must not pull the person out of it. Check: the main value reads in one short glance and nothing animates only for attention. (Pirsig)
10. Strip to the essentials, then restore only the last thing removed that made the value weaker. Check: remove elements one by one until the main value feels weaker, put back the last one, and keep a rough version if it has more life. (Rubin, Graham)

## Techniques and numbers worth adopting
- Graham's 14 qualities of good design as a review checklist (simple, timeless, right problem, suggestive, funny, hard, looks easy, symmetry, nature, redesign, copying, strange, chunks, daring).
- Graham's rewrite ratio: a short essay took 67 minutes, 23 to write and 44 to rewrite.
- Glass's cadence: one finished piece per week or month. Commission about a fourth more than you ship. Expect half of interviews to go unused.
- Glass's two-part test: action plus reflection. Tell it to a friend and watch where they lose interest.
- Mod's subcompact list: 3 to 7 items per issue, small files, scroll before paging, clear navigation, weeks (not days or months) as a publishing rhythm.
- Mod's speed tests: a 5,000-word file that lags on typing already costs trust. Photoshop took 3 to 5 seconds to open its export screen in 2019.
- Gruber's affordance forms: raised button, recessed well, faint button shape, a playful object, or at least an underline.
- Gruber's number: iOS Mail held four columns on a 320 px screen through place-giving slide animation.
- Zhuo's unambiguous outcome: "8 of our top 10 customers agree" is testable. "A clearer mental model" is not.
- Zhuo's judgement equation: decision model quality + richness of data + clarity of mind.
- Pirsig's gumption traps: ego, anxiety, boredom, impatience, and setbacks. Stop at the first sign of boredom.
- Rubin's felt signals: laugh, lean forward, rewind, lose track of place. Play a rough version to a friend with good taste early.
- Vinh's base-unit example: a 24 pt heading on 36 px line spacing is two 18 px baselines (one example from a book errata, not a universal).

## What is new compared with the canon
- Taste as a named, trainable skill. The canon has makers' principles (Rams, Vignelli) and rules (Norman, Nielsen). This field adds how a person builds the eye, why early work disappoints, and how to practise (Glass, Graham, Zhuo).
- A direct critique of calm minimalism from inside the Apple tradition. Gruber (2026) says the Apple-led trend toward too-minimal UI hides what is clickable. This disagrees with the canon's default of calm and minimal (Rams, Ive) at one exact point: affordance. Keep calm, but make controls look like controls.
- Fundamentals as the sign of quality. Gruber's Page Down test and Mod's fluency test turn "craft" into things a reviewer can try in a minute.
- Speed as a design value with a moral edge (Mod). The canon has response-time limits (Raskin, Nielsen). Mod adds a moral claim: software used by millions has a duty to raise its users, and slowness fails that duty.
- Participation against spectating (Pirsig). The motorcycle against the car window is a useful frame for displays used in motion, and is new to the canon.
- Feeling as the first test and subtraction as method (Rubin). This disagrees with Norman and Nielsen's heuristics and with Graham's confidence that taste has named qualities.
- Taste in the age of AI (Zhuo, Mod). What stays with the person: the eye, the decision, the agency. The canon says little on this.
- Where it disagrees with the canon: Graham on serif for body text against the Swiss school. Gruber on "too simple" against Rams. Rubin on no right or wrong against the principle lists.

## Best sources to go deeper
- Paul Graham, "Taste for Makers": https://paulgraham.com/taste.html
- Paul Graham, "How to Do Great Work": https://paulgraham.com/greatwork.html
- Ira Glass, Transom manifesto: https://transom.org/2004/ira-glass/
- Craig Mod, "Fast Software, the Best Software": https://craigmod.com/essays/fast_software/
- Craig Mod, "Brilliant Hardware in the Valley of the Software Slump": https://craigmod.com/essays/software_slump/
- John Gruber, "Obvious Affordances Are Due for a Comeback": https://daringfireball.net/2026/11/obvious_affordances_are_due_for_a_comeback
- John Gruber, "Electron and the Decline of Native Apps": https://daringfireball.net/2018/12/electron_and_the_decline_of_native_apps
- Julie Zhuo, "Eye, Hand, AI": https://lg.substack.com/p/eye-hand-ai-a-letter-to-my-daughter
- Rick Rubin interview in Complex: https://www.complex.com/music/a/eric-skelton/rick-rubin-interview-the-creative-act
- For Pirsig, read the book itself (chapters on gumption traps and Quality). For Vinh, read subtraction.com and "Ordering Disorder" if you have access.
