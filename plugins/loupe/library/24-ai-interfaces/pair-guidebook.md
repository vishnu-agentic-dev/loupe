# Google PAIR: the People + AI Guidebook
Contents: What it is, History, What it believed, How it works, What it refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.

What it is: a free guidebook for product teams that build with machine learning. It has six chapters, 23 short patterns and worksheets. It comes from the People + AI Research (PAIR) team at Google, and it is licensed CC BY-NC-SA 4.0 [1][7]. Where: Google, USA, 2019 onward (the first release date is unverified). Why it matters for screen UI: it is the most practical set of "what do I show, and when" rules for AI features: expectations, confidence, explanation, feedback, failure.

## History
- PAIR grew out of Google's "human-centered machine learning" effort [2]. The 2017 essay by Josh Lovejoy and Jess Holbrook appears in the chapter reference lists [1][4].
- The guidebook says its advice draws on dozens of Google user studies. It does not publish them, but lists academic and industry references: Nielsen Norman Group, Parasuraman and Riley on automation, Dietvorst on algorithm aversion, Luger and Sellen on assistants [1].
- It uses two running examples: a running app (RUN) and a plant identifier (Plant Pal) [3][4].
- The chapters I read: User Needs and Defining Success, Mental Models, Explainability and Trust, Feedback and Control, Errors and Graceful Failure, plus the pattern list. I did not read the Data Collection chapter [see Sources].

## What it believed
- Start from a human need, not from a model. "How might we solve X?" comes before "Can we use AI?" [5].
- Often a rule or heuristic beats AI. It is easier to build, explain and debug. Use plain rules when predictability, full transparency or cost of error dominate [5][7].
- Trust is "the willingness to take a risk based on the expectation of a benefit". Its three factors are ability, reliability and benevolence [3].
- The goal is calibrated trust, not maximum trust. Admitting a prediction may be wrong lowers trust in that item and raises it over time [3].
- Augment tasks people enjoy, own, or find high-stakes. Automate tasks that are boring, unsafe or beyond the user's skill [5].
- Keep a manual path. The non-AI way is a safe fallback, and a failure is a moment to teach the user [1][3].
- Errors come in kinds. A "context error" is the system working as built while the user sees a mistake [6].

## How it works
- Each chapter has "key considerations", then sections with "Aim for" and "Avoid" example pairs, then a worksheet with exercises. The team discusses answers together. It is a workshop kit, not a spec [1].
- The patterns page lists 23 patterns as questions a team asks in order: determine if AI adds value, set expectations, explain the benefit not the technology, be accountable for errors, invest in data, make precision and recall trade-offs, explain privacy, make it safe to explore, anchor on familiarity, add human-sourced context, decide on confidence, explain for understanding not completeness, go beyond in-the-moment explanations, automate more when risk is low [7].

## What it refused
- "AI magic" marketing. It says this sets mental models that overestimate what the product can do [1].
- Explaining everything. "Partial explanations" are the target. Long explanations belong in onboarding or marketing, not in the task flow [3][7].
- Showing raw model confidence by default. Show it only if it changes what the user does, and test it first [3].
- Dead ends when AI fails. Always give a way forward [1][6].
- Treating the first use as training data. "Don't assume users want the AI to start learning from the first use" [1].

## Decisions to study
- Onboarding script: "This is {feature}, and it'll help you by {benefit}. Right now, it's not able to {limit}. Over time, it'll change to become more relevant to you. You can help it get better by {action}" [1]. It sets benefit, limit, change and user role in four lines.
- Feedback wording ladder (five messages). "Thanks for your feedback" has no scope and no timing. "Thanks! Your next run recommendation won't include hills" has both. "We've updated your recommendations. Take a look" is immediate and shown [4].
- Confidence display kinds: categorical (high, medium, low), N-best alternatives, numeric percentage, data visualization. Numeric is risky because users may not know what 80% means. A 97% match for a song the user played many times looks wrong [3].
- Precision vs recall trade-off. In health, be conservative (precision). In music, give more (recall). The choice is a UI decision, not only a modelling one [7].
- Habituation errors. If an AI moves a folder icon, muscle memory opens the wrong folder. The fix is a fixed area for unpredictable AI output [6].
- The waiter test for failure: "We don't have Coke, but is Pepsi OK?" For high stakes, check the substitute is safe (the allergen example) [6].

## Techniques and numbers
- Automate when users lack skill or time, or the task is boring, awkward or dangerous. Augment when people enjoy it, own the result, face high stakes, or find preferences hard to say [4][5].
- Four trust moves at four stages: establish (state limits early, use familiar looks, cite third-party sources), grow (a sandbox, early control), maintain (raise automation step by step under user guidance), regain (a recovery plan, a way forward) [3].
- Three data-use facts to disclose: scope (what is collected), reach (one user or all users), removal (can it be reset) [3].
- Explanation types: partial; general system vs specific output; data sources and counterfactuals; model confidence; example-based; explanation by interaction ("what if?") [3].
- Explanation not needed when it matches a common mental model (a phone camera adjusting to light). Full explanation needed when accountability is legal (sentencing software) [3].
- Error risk is higher when the user is a novice, multitasking, or the model is unsure. Stakes are higher for health, safety, money, sensitive social settings [6].
- Error types: system limitation, context error, background error, mislabeled data, missing data, unexpected input, breaking habituation, miscalibrated input, low confidence, irrelevance, multiple systems, signal crashes [6].
- Feedback options should be mutually exclusive and cover the useful range. Thumbs up or down passes [4].
- Test with real content before real models: Lovejoy's "fake it till you make it" and "concept budgeting" [2].

## Rules for screen UI (Loupe's reading)
1. Ask "does this need a model?" first. Check: write the rule-based version in one sentence. If it works, ship that.
2. Describe the benefit, not the tech. Check: onboarding copy has no model name, only what the user gets.
3. State one limit in the first-run screen. Check: a sentence starting "It can't yet..." or "It works best when...".
4. Offer one cheap, reversible first try. Check: the first AI action can be undone with one tap.
5. Give a non-AI path for every AI step. Check: switch the model off and the task still completes.
6. Show confidence only when it changes the next action. Check: each confidence cue maps to a different behaviour (accept, check, choose).
7. Prefer "Because you did X" over "97% match". Check: no bare percentage without a unit the user knows.
8. Raise the explanation level with the stakes. Check: money, health or safety results show a reason; trivia does not.
9. Word feedback buttons by effect and timing. Check: label names what changes and when ("Show less pop, from now on").
10. Keep AI output in a fixed zone and keep the rest still. Check: toggle the AI off; no control moves.
11. Let users reset or edit what the system learned. Check: a "reset personalization" action exists and is reachable in two taps.
12. On failure, say what is missing and what to try. Check: every error offers a next step, never a dead end.

## Tensions
- PAIR leans on text, onboarding and worksheets. On a tiny glanceable display these are impossible. Use fixed zones and short states, as in rule 10.
- PAIR says to show reasons; Apple says wrong attributions magnify mistakes [see apple-ai-guidelines.md]. Keep attributions factual and cheap to remove.
- Calm and minimal screens want less text. PAIR's own advice "explain for understanding, not completeness" is the way to reconcile.
- It does not address agents that act for hours. Shape of AI patterns cover that (plans, verification, streams) [see shape-of-ai.md].
- Its trust advice rewards honesty about errors. Product teams under pressure to look magic will resist. The user should hold the line.

## Go deeper
- Mental Models chapter: https://pair.withgoogle.com/chapter/mental-models/ for the onboarding script.
- Explainability + Trust: https://pair.withgoogle.com/chapter/explainability-trust/ for confidence display types.
- Errors + Graceful Failure: https://pair.withgoogle.com/chapter/errors-failing/ for the error taxonomy.
- Patterns: https://pair.withgoogle.com/guidebook-v2/patterns, a 23-item checklist.
- Lovejoy, The UX of AI: https://design.google/library/ux-ai/.

## Sources
1. PAIR, Mental Models chapter, https://pair.withgoogle.com/chapter/mental-models/. Primary.
2. Josh Lovejoy, The UX of AI, https://design.google/library/ux-ai/. Primary.
3. PAIR, Explainability + Trust, https://pair.withgoogle.com/chapter/explainability-trust/. Primary.
4. PAIR, Feedback + Control, https://pair.withgoogle.com/chapter/feedback-controls/. Primary.
5. PAIR, User Needs + Defining Success, https://pair.withgoogle.com/chapter/user-needs/. Primary.
6. PAIR, Errors + Graceful Failure, https://pair.withgoogle.com/chapter/errors-failing/. Primary.
7. PAIR, Patterns, https://pair.withgoogle.com/guidebook-v2/patterns. Primary.
Also fetched but not read in depth: the Data Collection chapter, https://pair.withgoogle.com/chapter/data-collection/.
