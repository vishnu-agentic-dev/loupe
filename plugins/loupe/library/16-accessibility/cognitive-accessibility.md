# Cognitive accessibility: the W3C COGA guidance
Contents: What it is, History, What they believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.

What it is: "Making Content Usable for People with Cognitive and Learning Disabilities", a W3C Working Group Note (29 April 2021) from the Cognitive and Learning Disabilities Accessibility Task Force (COGA). It sets 8 objectives, about 57 design patterns, user stories, personas and test questions. Where: international (W3C), work through the 2010s and 2020s (start date not checked). Editors: Lisa Seeman-Horwitz, Rachael Bradley Montgomery, Steve Lee and Ruoxi Ran. Why it matters for screen UI: it covers memory, attention, language and executive function, which the older sensory and motor rules of WCAG barely reach. Its advice reads as plain good design: few choices, clear words, no surprises, easy undo [1][2].

## History
- The task force works for two W3C groups: Accessibility Guidelines (AG) and Accessible Platform Architectures (APA) [3].
- It first produced user research, issue papers and a Roadmap and Gap Analysis (Working Draft, 11 December 2018, editors Lisa Seeman and Michael Cooper). The gap analysis found needs that WCAG 2.0 and 2.1 did not meet [4].
- A second paper split off the practical advice. That is the "usable" note [1][4].
- Parts reached the standard. WCAG 2.2 (October 2023) added Consistent Help (3.2.6, A), Redundant Entry (3.3.7, A), and Accessible Authentication (3.3.8 AA, 3.3.9 AAA) [5][6][7].
- The note is supplemental. "Following this guidance is not required for conformance to WCAG", and the group does not expect it to become a Recommendation [1].

## What they believed
- People with cognitive and learning disabilities form a large, varied, often hidden group. Diagnosis is rare, only some functions are affected, and one person may be an excellent engineer and have dyslexia [1].
- Typical needs: short-term and working memory (one to three items at once for some people), processing speed, language, attention and focus, social and literal-language limits, numeracy, and mental fatigue in long multi-step tasks [1].
- Many of these limits also arrive for anyone who is stressed, distracted, tired, in a noisy place or new to the language. For disabled people they are persistent and can decide whether a task is possible alone [1].
- Design, structure and language decide access. A single vague label ("mode") on a heating unit left a person with mild dementia unable to use it, and the note says such design has led to emergencies such as hypothermia [1].
- The objective is independence: tasks like booking a doctor, health insurance, social services or banking should be done without a helper [1].
- Following the guidance helps everyone, but for some people the patterns are the difference between using content alone and not at all [1].
- Include people with cognitive and learning disabilities in research and on the team: "they're the experts in what works for them" [1].
- Support personalisation. Many users rely on add-ons and extensions; do not disable them. Let users simplify the interface [1].

## How they worked
- Group of researchers, practitioners and people with lived experience. They wrote user stories ("I need ...") first, then patterns, then personas and test questions for each objective [1].
- Each pattern has the same parts: user need, what to do, how it helps, more details, getting started, examples with "Use" and "Avoid" [1].
- Many patterns have a testable form: a pattern is probably applied if the "use" example is present and the "avoid" examples are absent [1].
- Mapping tables link objectives, user stories, patterns and personas (Appendix A) [1].
- Testing guidance: focus groups, usability tests, peer researchers, and test questions per objective. Small teams can find cheap ways to involve users [1].

## What they refused
- Treating accessibility as only sensory and motor. "Traditionally, accessibility focused on ... vision, hearing, or mobility" [1].
- Memory tests as gatekeepers: remembered passwords, transcribed one-time codes, puzzles, voice menus that need a number remembered. WCAG 3.3.8 now requires another way [1][5].
- Blocking copy and paste or password managers in login fields. This fails 3.3.8 unless there is an alternative [5].
- Metaphor, jokes and idiom in instructions without a plain explanation [1].
- Surprise: pop-ups, auto-routing, content that moves. The note's example: a GPS that automatically reroutes after a small delay can leave a user with poor sense of direction completely lost [1].
- Timeouts that wipe work, and time pressure with no warning [1].

## Decisions to study
- Accessible Authentication (3.3.8): a cognitive function test (remembering a password, solving a puzzle, transcribing a code) is not allowed in any step unless another method exists, help is given, or the test is object recognition or the user's own content. Lesson: support paste, autofill, passkeys and magic links, and do not use split one-digit code boxes that break paste [5].
- Redundant Entry (3.3.7): data already given in the same process must be pre-filled or selectable (for example "billing address is the same as shipping"). Browser autofill does not satisfy it; the content must do it [6].
- Consistent Help (3.2.6): help in the same relative place on every page where it appears [7].
- Voice menus: provide a reserved word or digit ("0" or "help") to reach a human at any time, tolerate slow, quiet or stuttering speech, avoid promotion. Lesson for voice apps: never trap a user in a menu [1].
- "Avoid too much content": five or fewer main choices per screen, extra links in the footer or under "more". The note's example is a doctor app with five choices, each with icon, text and space [1].
- Personalisation and simplification: let users hide non-essential features, get less or simpler text, and return to the full version. "Typically, a simple application has 3 to 6 functions" [1].
- GPS rerouting example (pattern 4.9.1): changes of route, context or orientation only by user request, with a way to go back [1].

## Techniques and numbers
The eight objectives [1]:
1. Help users understand what things are and how to use them.
2. Help users find what they need.
3. Use clear and understandable content.
4. Help users avoid mistakes and know how to correct them.
5. Help users focus.
6. Ensure processes do not rely on memory.
7. Provide help and support.
8. Support adaptation and personalisation.

Concrete values and methods [1]:
- Use the most common 1,500 words or phrases; explain or remove jargon and acronyms; do not give words new meanings.
- Paragraphs of more than 50 words (English): split. One topic per paragraph; aim first. One point per sentence. Use lists for three or more items; numbered lists for three or more steps.
- Literal language; no similes or metaphors without an explanation.
- Put white space around sections; keep it adjustable; do not push key content below the fold.
- Provide words for numbers (cold, warm, hot) as well as figures; avoid mixed units.
- One icon, one meaning, next to its text. In left-to-right languages put a single icon left of its text.
- Show progress in multi-step tasks: steps done, current, pending, and key choices. Do not hide completed choices inside an accordion.
- Let users go back (standard back button) without losing work. Support undo.
- Avoid timeouts, warn at the start if one is needed, and keep data when it expires. Ask for sensitive data at the last step.
- Forms: ask for as little as possible; mark required fields; accept many formats (phone, date); split long numbers while supporting autocomplete; offer only valid choices; correct errors only when the correction is reliable.
- Interruptions: let users turn off or limit notifications, ads, pop-ups, moving content and sound.
- Reminders: set only on request, using calendar APIs.
- For memory limits: each step must hold the information needed to continue, and instructions and labels come before the action button.

## Rules for screen UI (Loupe's reading)
1. Offer at most five main choices on one screen. Check: count primary actions per screen; more than five are grouped or moved under "more".
2. Use common words in labels. Check: run labels and messages against a common-word list; replace or explain what fails; no invented terms.
3. One idea per sentence and under about 50 words per paragraph. Check: count words; split long ones.
4. Never ask the user to remember a value across screens. Check: each step shows what it needs (summary of earlier choices, labels beside inputs); no digits or codes to hold in the head.
5. Support paste, autofill, password managers and passkeys. Check: paste into every credential and code field; a one-time code accepts a whole pasted string.
6. Pre-fill repeated data and let the user choose "same as". Check: no field repeats within a flow without a prefill or a choice.
7. Show where the user is. Check: multi-step flows show steps done, current, next; a returning user can tell the state in two seconds.
8. Make every action reversible or confirmed. Check: back works and keeps entered data; destructive actions have undo.
9. Do not change context without a request. Check: no auto-reroute, auto-submit, surprise pop-up or moving layout; any such change has a switch and a way back.
10. Give a human way out, same place every time. Check: help or contact control is in the same position on each screen; voice flows have a "help" word that reaches a person.
11. Keep time pressure off. Check: no timeout on the main task, or a warning at the start, and saved progress.
12. Let users simplify. Check: a simple mode exists with 3 to 6 functions and a clear route back.
13. Pair icons with words, one meaning each. Check: every icon has a visible label or a defined meaning; no two icons for the same action.
14. Do not rely on numbers alone for important states. Check: key values also show in words or by level (low, medium, high).

## Tensions
- Calm, minimal design and COGA agree on fewer choices and white space. They disagree on hidden controls: minimal UIs often hide features behind gestures, long-presses or icon-only buttons. COGA wants visible, labelled, familiar controls [1].
- COGA asks for conventional patterns (standard link colours, familiar icons). Design taste often wants a new signature. Convention wins for tasks that matter [1].
- Simplified versions are a double-edged tool. Heydon Pickering and Léonie Watson warn against separate "accessible versions". COGA asks for simplification options generated from the same code base as the main interface, with an easy return [1].
- Security versus access: timeouts and one-time codes protect accounts but burden memory. WCAG 3.3.8 forces a second route, such as passkeys or links, rather than weakening security [5].
- The guidance is supplementary and many patterns have no pass or fail test yet. Evidence is expert and user-research based; the note gives few numbers from controlled studies (none found in the pages read) [1].
- Some advice is written for text-heavy web content. It needs adapting for glanceable displays, where "five choices" is too many and "under 50 words" is too long.

## Go deeper
- Making Content Usable for People with Cognitive and Learning Disabilities: https://www.w3.org/TR/coga-usable/. Read the summary (section 1) and the patterns for your task.
- Understanding 3.3.8 Accessible Authentication (Minimum): https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html. Login design rules, with failure examples.
- Understanding 3.3.7 Redundant Entry: https://www.w3.org/WAI/WCAG22/Understanding/redundant-entry.html.
- Cognitive Accessibility Roadmap and Gap Analysis: https://www.w3.org/TR/coga-gap-analysis/. The research base and user needs.
- COGA Task Force page: https://www.w3.org/WAI/GL/task-forces/coga/.

## Sources
1. https://www.w3.org/TR/coga-usable/ (primary: W3C Working Group Note, 29 April 2021; read the summary, introduction, user stories and design patterns)
2. https://www.w3.org/WAI/cognitive/ (primary: W3C WAI page on cognitive accessibility; read the summary)
3. https://www.w3.org/WAI/GL/task-forces/coga/ (primary: COGA Task Force page)
4. https://www.w3.org/TR/coga-gap-analysis/ (primary: Working Draft, 11 December 2018; abstract and status read, body skimmed)
5. https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html (primary: W3C)
6. https://www.w3.org/WAI/WCAG22/Understanding/redundant-entry.html (primary: W3C)
7. https://www.w3.org/WAI/WCAG22/Understanding/consistent-help.html (primary: W3C)
8. https://www.w3.org/WAI/people-use-web/abilities-barriers/cognitive/ (primary: W3C; read the introduction on cognitive and learning disabilities)
