# Guidelines for Human-AI Interaction (Microsoft HAX, CHI 2019)
Contents: What it is, History, What it believed, How it was built, What it refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.

What it is: 18 design guidelines for any product with a visible AI feature, written by Saleema Amershi and 12 co-authors (Dan Weld, Mihaela Vorvoreanu, Adam Fourney, Besmira Nushi, Penny Collisson, Jina Suh, Shamsi Iqbal, Paul Bennett, Kori Inkpen, Jaime Teevan, Ruth Kikin-Gil, Eric Horvitz) [1]. Where: Microsoft Research, Redmond, and University of Washington; paper at CHI 2019, Glasgow, May 2019 [1]. Why it matters for screen UI: it is the most tested checklist for AI features. It turns "build trust" into 18 things a reviewer can see on a screen.

## History
- Eric Horvitz published "Principles of Mixed-Initiative User Interfaces" at CHI 1999, with 12 principles and the LookOut email scheduler [2]. The 2019 paper says 8 of its 18 guidelines map to those principles [1].
- Between 1999 and 2019 the advice on AI interfaces sat in many venues (AAAI, UbiComp, RecSys, SIGIR, HRI, KDD) and was hard to find [1]. Designers still shipped confusing AI.
- The team gathered 168 candidate recommendations from industry guidance, public articles and papers (the paper also says "more than 150") [1]. Three people clustered them into 35 concepts. They dropped concepts that were too vague ("build trust"), too narrow ("establish that the bot is not human"), or not AI-specific ("display output effectively"). That left 20 [1].
- Phase 2: 11 team members tested the 20 on 13 products for an hour each. The set fell to 18 [1].
- Phase 3: 49 practitioners tested the 18 on 20 popular products. Phase 4: experts (11 rated the look-alike pairs) checked the rewordings [1].
- Microsoft later published the HAX Toolkit with a design library and a poster. The toolkit page I could read only lists the four phases and points to a library I could not fetch [4].

## What it believed
- AI is probabilistic, so it breaks old usability rules. Consistency and error prevention are hard when the model changes over time and differs per user [1].
- Guidelines must be checkable on the interface. The team cut "explore vs exploit in moderation" and "be conservative at the start" because nobody could see them in a UI [1].
- Order the guidelines by time in the user's journey: initially, during interaction, when wrong, over time [1].
- Wrong answers are normal. Four of the five "when wrong" guidelines are about cheap invocation, dismissal, correction and scoping [1].
- Explanations matter most when stakes are high. Bunt and others found they matter less for low-cost cases like music picks [1].
- The guidelines do not cover ethics fully. A system can pass all 18 and still harm people [1].

## How it was built
- Rule of form: each guideline is a verb phrase of about 3 to 10 words, with one clarifying sentence, and no conjunctions, so a reviewer can say "applied" or "violated" [1].
- Splitting example: "allow efficient invocation, correction, and dismissal" became three guidelines (G7, G8, G9) [1].
- Merged away: "inform the user when to take control" and "fall back to a human" became instances of G10 (scope services when in doubt) [1].
- Test method: a modified heuristic evaluation. Participants rated each example from "clearly violated" to "clearly applied" on a 5-point scale, and rated each guideline from "very confusing" to "very clear" [1].

## What it refused
- Vague goals like "build trust" or "be transparent" with no observable form [1].
- Guidance about the model layer (costs and benefits of action, exploring vs exploiting). It left that to future designer and modeller work [1].
- Pretending one product fits all. The authors say voice assistants and activity trackers need extra guidance, and so do cars, surgery robots and finance [1].

## Decisions to study
- Pair G1 and G2. G1: say what the system can do. G2: say how well it does it, "how often the AI may make mistakes" [1]. Testers confused them until the wording became parallel. Lesson: separate "scope" from "reliability" on screen.
- G10 over G7 to G9. When unsure, narrow the service. Autocomplete showing 3 or 4 suggestions instead of forcing one is the model example [1].
- G14 "update and adapt cautiously". Example: a music app updates the new list but keeps the list above it unchanged after a tap [1]. Lesson: AI changes must not move things under the finger.
- G16 "convey the consequences of user actions". Example: hiding an ad says it will change future ads [1]. Lesson: feedback buttons must name their effect.
- The 20 to 18 cut. Evidence beat taste: guidelines nobody could find in real products were removed [1].

## Techniques and numbers
- The 18 guidelines [1]:
  - Initially: G1 Make clear what the system can do. G2 Make clear how well the system can do what it can do.
  - During interaction: G3 Time services based on context. G4 Show contextually relevant information. G5 Match relevant social norms. G6 Mitigate social biases.
  - When wrong: G7 Support efficient invocation. G8 Support efficient dismissal. G9 Support efficient correction. G10 Scope services when in doubt. G11 Make clear why the system did what it did.
  - Over time: G12 Remember recent interactions. G13 Learn from user behavior. G14 Update and adapt cautiously. G15 Encourage granular feedback. G16 Convey the consequences of user actions. G17 Provide global controls. G18 Notify users about changes.
- Study size: 49 participants, 20 products, 10 categories (e-commerce, navigation, music, activity trackers, autocomplete, social feeds, email, voice assistants, photo organizers, web search), 785 examples: 313 applications, 277 violations, 89 neutral, 106 "does not apply" [1].
- Most applied: G1, G4, G12. Most relevant but least applied: G2, G11, G17 [1].
- Hard to see in one session: G10 and G14. Hardest to understand: G5 and G6 [1].
- Look-alike pairs that testers mixed up: G1 and G2, G1 and G11, G3 and G4, G4 and G13, G12 and G13, G15 and G17 [1]. Use these pairs as a review trap list.
- Horvitz 1999 principles worth keeping beside the 18: add value over direct manipulation; consider uncertainty about goals; consider the user's attention when timing; use dialog to resolve key doubts; allow direct invocation and termination; minimise the cost of poor guesses; scope precision to match uncertainty; keep working memory; keep learning [2].
- Horvitz LookOut behaviour: probability of intent picks one of three actions (do nothing, ask, act). If unsure of a date it shows the week view, not a bad guess. A question times out politely, longer when the user seems to be thinking [2].
- Lovejoy (Google, 2018): "concept budgeting". Spend the user's attention on a few new ideas. Keep the UI familiar when the AI is new [3].

## Rules for screen UI (Loupe's reading)
1. Show what the feature can do on first contact (examples, placeholder text). Check: a new user sees at least two concrete example inputs without leaving the screen.
2. State reliability in words, not only in claims of power. Check: the UI or onboarding says when the feature is often wrong, with hedged phrasing like "we think".
3. Time AI output to the task. Check: no AI prompt appears during a primary task unless it relates to that task.
4. Make summon and dismiss one step each. Check: count taps or words to start and to ignore the AI. Both are 1.
5. Give a correction control next to the output, using the controls the user already knows. Check: after a wrong result, the fix is on the same screen with no re-prompt needed.
6. When unsure, do less, and offer 2 to 4 options. Check: a low-confidence case shows alternatives or a narrower result, never one confident guess.
7. Give a short reason for each result. Check: "why" is one tap or one line away.
8. Do not rearrange known UI because a model changed its mind. Check: positions of persistent items stay stable between sessions.
9. Make each feedback control say what it changes and when. Check: the label reads like "Show fewer X", not "thumbs down".
10. Keep a global settings page for what the AI watches and does. Check: one screen lists data used and lets the user switch it off.
11. Announce new AI abilities once, at the point of use. Check: a changed feature shows a one-time note.
12. Test each AI screen with the 6 trap pairs in a review. Check: reviewers can say which guideline a given violation belongs to.

## Tensions
- Checklists are inspection tools. They cannot find a feature that should not exist. PAIR asks "does this need AI?" first; HAX assumes it does [1][see pair-guidebook.md].
- G13 (learn from behaviour) can clash with G14 (adapt cautiously) and with G16 (convey consequences) when the model is deep and opaque. The authors say so [1].
- Voice and glanceable devices are weak spots. Voice assistants had the most "does not apply" answers [1]. A small round display has no room for G11 text, so reasons must be compact or deferred.
- Heavy rules for explanation conflict with calm UI. Apply G11 as "one tap away", not always visible.
- Wattenberger and Litt argue that some AI should never ask or explain at all, but extend the senses (see litt-lee-inkandswitch.md). The 18 guidelines assume an assistant that acts and must be steered.

## Go deeper
- The paper itself: https://doi.org/10.1145/3290605.3300233 (free PDF on Microsoft Research). The appendix gives 3 good and 3 bad examples per guideline.
- Horvitz 1999, https://erichorvitz.com/chi99horvitz.pdf: the root of the thinking, with a worked design.
- HAX Toolkit library: https://www.microsoft.com/en-us/haxtoolkit/library/ (patterns per guideline; blocked from my fetch tool).
- Lovejoy, "The UX of AI": https://design.google/library/ux-ai/ for a made-product story.

## Sources
1. Amershi and others, Guidelines for Human-AI Interaction, CHI 2019, PDF read from https://www.microsoft.com/en-us/research/wp-content/uploads/2019/01/Guidelines-for-Human-AI-Interaction-camera-ready.pdf. Primary.
2. Eric Horvitz, Principles of Mixed-Initiative User Interfaces, CHI 1999, https://erichorvitz.com/chi99horvitz.pdf. Re-read for the 12 principles and the LookOut week-view example. Primary. The timeout detail and the list under "Horvitz 1999 principles worth keeping" are paraphrases, not re-checked.
3. Josh Lovejoy, The UX of AI, Google Design, https://design.google/library/ux-ai/. Primary.
4. Microsoft HAX Toolkit AI guidelines page, https://www.microsoft.com/en-us/haxtoolkit/ai-guidelines/ (read through a summariser; only the four-phase framing). Primary, thin.
