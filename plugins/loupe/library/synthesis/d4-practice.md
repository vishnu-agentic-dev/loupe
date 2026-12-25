# D4: Practice and systems
Contents: Scope, 1 Principles, 2 Patterns, 3 Numbers, 4 Lenses, 5 Tensions, 6 Gaps.

## Scope
Fields: 06 public service, 13 IA and content, 14 research and product, 16 accessibility, 25 web craft, 19 industrial design II, 28 films and talks. The canon (Rams, Ive, Jobs, Norman, Nielsen, Krug, Tufte, Vignelli and the others) and loupe:principles are the base. This file keeps only what they do not already say: the service around the screen, the words, the evidence, the full range of bodies and conditions, the machinery of a system, the object around a small screen, and automation. Source names in brackets are files in the library folders (for example `govuk-design-principles` is `06-public-service/govuk-design-principles.md`).

What these fields add in one line: the canon tells you how a good screen looks and behaves; these fields tell you which screens should exist, what they say, who they fail, and how you know.

## 1. Principles

1. **The unit of design is the whole service, not the screen.** Downe's 15 principles, the GOV.UK Service Standard ("solve a whole problem"), Pahlka on rules and procurement (`lou-downe`, `govuk-design-principles`, `code-for-america`). On screen: map the steps before and after the app (the letter, the call, the wait, the human) and design the hand-offs. A good screen on a bad rule still fails.

2. **Say the cost before step one.** Downe principle 4, GOV.UK start pages (`lou-downe`, `govuk-design-principles`). On screen: the first view of any task answers how long, how much, and what you need. People decide to start with full knowledge.

3. **One thing per page when the task is hard.** GOV.UK one question per page, COGA "help users focus", Industrial Facility's one-job product, Teenage Engineering's four controls per page (`govuk-design-principles`, `cognitive-accessibility`, `industrial-facility-bouroullec`, `teenage-engineering-nothing`). On screen: a form or a glance display shows one question or one decision, with one heading that is the question and one primary action. The canon's "one purpose per screen" becomes a hard limit for stressed, tired or moving users.

4. **Words are structure. Name each thing once.** Covert's controlled vocabulary, Microsoft's "one term for one concept", Yifrah's consistency of terms, Winters's content design (`abby-covert`, `content-style-guides`, `ux-writing`, `sarah-winters`). On screen: one name per object and one verb per action across buttons, toasts, errors, emails and help. Keep a list of words the product never says.

5. **The system adapts to the person, not the other way.** GOV.UK accepts spaces, hyphens and case; Code for America found benefits denied for a middle initial; COGA asks to accept many formats (`govuk-design-principles`, `code-for-america`, `cognitive-accessibility`). On screen: normalise input silently; a mismatch gets a "confirm this" step, never a rejection.

6. **Ask once, then use what you hold.** Estonia's once-only rule, WCAG 3.3.7 Redundant Entry, Fadell's learning in place of setup (`digital-public-infrastructure`, `wcag-and-wai`, `tony-fadell`). On screen: no field asks for a fact the system already has; a learned default shows what it learned and how to undo it.

7. **Disability is a mismatch, and everyone is in one sometimes.** Holmes's Persona Spectrum, Hendren, Girma, the IHCD (`kat-holmes`, `hendren-girma`, `universal-design`). On screen: test each feature against permanent, temporary and situational limits. For a handlebar display or a voice app, the situational case (sun, gloves, vibration, noise, one hand) is the normal case.

8. **There is no average user.** Daniels measured 4,063 pilots and found none average on 10 dimensions; Dreyfuss's body charts; Spool and Christensen on averages (`ninety-nine-percent-invisible`, `henry-dreyfuss`, `jared-spool`, `jobs-to-be-done`). On screen: design to the ends of the range (small hands, large text, slow reader, old phone) and give adjustment where people differ.

9. **Structure is the interface for people and machines that do not see.** WebAIM survey (headings first), Watson, Pickering, Stripe's agent tests, Friedman's agent journey (`screen-reader-reality`, `heydon-pickering`, `stripe-design`, `friedman-argyle`). On screen: the heading outline, landmarks, names and order must carry the same hierarchy as the visual design. A screen reader, a voice assistant, a search engine and an AI agent all read this layer.

10. **Spend restraint on decoration, never on access.** The accessibility field's main correction to minimal styling (`wcag-and-wai`, `cognitive-accessibility`, `16-accessibility/_cluster`). On screen: thin grey type, icon-only controls, hidden gestures and auto-hiding chrome are not minimal; they are missing parts. Keep contrast, labels, focus and target size; cut ornament instead.

11. **Automation shows its mode, its next move and the way back.** Sarter and the Children of the Magenta, Fadell's quiet-then-loud alerts, Friedman's autonomy levels, Nothing's AI status view (`ninety-nine-percent-invisible`, `tony-fadell`, `friedman-argyle`, `teenage-engineering-nothing`). On screen: an automatic feature always says what mode it is in, what it does now, what it will do next, and how to take over. A handover states the cause in one line.

12. **Calm by channel: move state off the screen.** Industrial Facility (SUSA, Posting Card), Nothing's Glyph light, Holmes and WCAG on never one channel (`industrial-facility-bouroullec`, `teenage-engineering-nothing`, `wcag-and-wai`). On screen: key state reads from light, sound or haptic without opening the screen, and each channel carries the full meaning on its own.

13. **Decisions are named inputs; generate the rest.** Linear's 3 inputs for 98 variables, Stripe's perceptual scales with contrast built in, USWDS contrast grades, GOV.UK named colour functions (`linear-method`, `stripe-design`, `uswds-usds`, `govuk-design-principles`). On screen: a theme is base, accent and contrast; every colour pair has a known contrast by construction, not by audit.

14. **Fix the appetite before the design.** Shape Up (fixed time, variable scope), Knapp's five days, Getting Real (`basecamp-shape-up`, `jake-knapp-sprint`). On screen: each feature has a time budget before any mock-up; when time runs short, cut scope, never quality of the states.

15. **Ask about the past and watch what people do.** Hall, Torres, Moesta, the 99PI steering-wheel study, Dreyfuss in people's homes (`erika-hall`, `torres-cagan`, `jobs-to-be-done`, `ninety-nine-percent-invisible`, `henry-dreyfuss`). On screen: no design decision rests on "would you use this?". A rough prototype and an observed task with a pass mark set in advance decide.

16. **Habit hides flaws; test the first minute.** Fadell's noticing (the "Charge before use" sticker), landmark talks, Spool's experience rot (`tony-fadell`, `landmark-design-talks`, `jared-spool`). On screen: every release, someone does the first run on a clean device and logs each pause. Stickers, warnings and setup walls before first value are design faults.

17. **People see and control who has their data.** Estonia's access log, India's consent artefacts, Industrial Facility's local data and no read receipts (`digital-public-infrastructure`, `industrial-facility-bouroullec`). On screen: one place lists who can see or act on the user's data or money, each with revoke, within two taps.

18. **Words and patterns need owners, or they rot.** Halvorson, Frost's governance questions, Spool's experience rot, USWDS review twice a year (`redish-halvorson`, `brad-frost`, `uswds-usds`). On screen: every string group and component has a named owner and a review date. A design system without an owner is a snapshot.

19. **Change is a design task.** Loewy's MAYA, Dreyfuss's survival form, Stewart on change aversion, Linear's redesign behind a flag (`raymond-loewy`, `henry-dreyfuss`, `landmark-design-talks`, `linear-method`). On screen: each release moves a few visible things, keeps a known part as an anchor, and ships habit changes with notice and a way back.

## 2. Patterns

Format: when to use, how (with numbers), source. Patterns already in loupe:principles (press scale, timings, tooltip delay, hover-menu tracking, skeletons) are not repeated.

### Service and forms
| Pattern | When | How and numbers | Source |
|---|---|---|---|
| Start page | Any task longer than one screen | Before step one: time, cost, what you need, who can use it. One start button | `govuk-design-principles`, `lou-downe` |
| Question page | Forms, setup, any step where a person decides | One heading that is the question, one input group, one primary button, a Back link that keeps answers | `govuk-design-principles` |
| Check answers | Before an action that is hard to undo (submit, pay, send) | List every answer with a Change link that returns to the step and back again | `govuk-design-principles`, `uswds-usds` |
| Error summary plus field error | Any form error | Validate on submit. Same text at the top and at the field. Start with a verb, name the field in the label's words, no "please", "sorry", "invalid", "oops". Move focus to the summary. Several errors: "To save this, make 2 changes" with a list | `govuk-design-principles`, `content-style-guides` |
| Forgiving input | Codes, phone numbers, names, dates | Strip spaces and hyphens, ignore case, accept many date and phone formats. A mismatch gets "Is this right?" not a denial. Test with "O'Brien", " 12-34 ", a middle initial | `govuk-design-principles`, `code-for-america`, `cognitive-accessibility` |
| Save and resume | Tasks over about 3 steps | Show steps done, current and to come. Close at step 3, return, land at step 3. Do not hide earlier answers in an accordion | `uswds-usds`, `cognitive-accessibility` |
| No dead end | Every "no", "not eligible", "no result" and failed ID check | Each leads to a next step, another route or a person. A biometric miss offers a code or a human and does not lock after one try | `lou-downe`, `digital-public-infrastructure` |
| Help in the same place | Multi-screen products | The help or human route sits in the same relative position on every screen (WCAG 3.2.6) | `wcag-and-wai`, `cognitive-accessibility` |
| Sensitive data last | Forms that ask for money, health or identity | Ask after the user has seen the value and the effort. Explain why each item is needed | `cognitive-accessibility` |
| Friction for risk | Money, health, personal data, sending to others | A short explicit confirmation that names the consequence, not a toast with undo. Routine actions stay one tap with undo | `ux-writing`, canon tension 5 |

### Data, trust and channels
| Pattern | When | How and numbers | Source |
|---|---|---|---|
| Access ledger | Any product that shares data or acts for the user | A plain list: who, what, since when, last used, revoke. Reachable in two taps | `digital-public-infrastructure`, `industrial-facility-bouroullec` |
| Visible limits | Offline, delegated, free-tier, voucher or capped modes | Show the cap and what is left in the mode itself (UPI Lite showed the per-payment and wallet caps) | `digital-public-infrastructure` |
| Weakest-channel route | Core tasks for wide audiences, voice apps, devices that lose signal | The main task can finish by SMS, voice or offline, with the limits shown | `digital-public-infrastructure` |
| Retry cap | Status checks, payments, any call to a slow backend | At most 3 automatic tries, 90 s apart, enforced by the platform. Then "We will tell you when it is done" | `digital-public-infrastructure` (UPI 2025 outage) |
| Handle, not number | Sign-in, payment, lookup | Identify by something the person knows (phone, short handle), never a long number they must look up | `digital-public-infrastructure` |
| Finite feed | Social or update streams in a calm product | The list ends. No infinite scroll, no read receipts ("garden, not stream") | `industrial-facility-bouroullec` |

### Words and structure
| Pattern | When | How and numbers | Source |
|---|---|---|---|
| Controlled vocabulary | Start of any product; before any copy is written | List terms, define each simply, mark words in definitions that need their own entry, note synonyms and "words we don't say", test with outsiders | `abby-covert` |
| Structure type first | Any menu or navigation | Name each as hierarchy, sequence, flat set or link set before layout. Large sets get two routes (browse and search or filter) | `abby-covert`, `morville-rosenfeld` |
| Noun-verb requirement | Specs and change folders | "A rider can mute a turn alert." No interface words in the requirement | `abby-covert` |
| Job story | Each screen's purpose | "When [situation], I want [action], so I can [outcome]." No age, no role | `sarah-winters`, `jobs-to-be-done` |
| Front-loaded text | Links, paragraphs, list items, voice output | The words that tell items apart come first. Links make sense in a links list. Page titles 40 to 60 characters, key word first | `screen-reader-reality`, `ux-writing` |
| Words for numbers | Readings a person must judge (temperature, battery, speed) | Pair the figure with a word ("18°C, cool"); no mixed units | `cognitive-accessibility` |
| String ownership | Any product with more than a few screens | Each string group (errors, onboarding, emails) has an owner and a review date. Count the strings (Dropbox had over 27,000) | `ux-writing`, `redish-halvorson` |

### Automation, AI and agents
| Pattern | When | How and numbers | Source |
|---|---|---|---|
| Mode line | Any automatic or AI feature | Always visible: mode, what it is doing now, what comes next. A handover states the cause and the next action in one line | `ninety-nine-percent-invisible` |
| Learned default with a receipt | Settings the user's behaviour already answers | Infer after a few uses (Nest: about 3 days). Say what was learned, let the user change or undo it | `tony-fadell` |
| Quiet, then loud | Alerts that can wait | First stage quiet and plain with the cause; escalate only if ignored and still urgent | `tony-fadell` |
| Autonomy ladder | Agents and AI actions | Suggest, Draft, Confirm, Bounded, Monitor. Choose the level by reversibility and impact; retries never double an action (idempotency) | `friedman-argyle`, `stripe-design` |
| Progressive tool disclosure | Interfaces that agents use | Expose only actions valid now. Stripe's test: 42% fewer tokens, 38% fewer tool calls | `stripe-design` |
| Manual path | Every automatic task | A reachable manual way exists and is used sometimes, so the skill does not fade | `ninety-nine-percent-invisible` |
| Name the worker | Several AI services in one product | A status view names which model or service acts and what it does | `teenage-engineering-nothing` |

### Accessible components
| Pattern | When | How and numbers | Source |
|---|---|---|---|
| Live status region | Toasts, copy confirmations, async results | An empty `role="status"` element exists at load; fill it after a short delay; empty and refill to announce again | `heydon-pickering` |
| Toggletip | Short help next to a control | A button plus a status region filled on click; not hover-only | `heydon-pickering` |
| Card link | Clickable cards | The link sits on the heading, a pseudo-element stretches it; ignore a click if mousedown to mouseup is 200 ms or more (text selection) | `heydon-pickering` |
| Simple mode | Products with many functions, or users under load | A mode with 3 to 6 functions; at most 5 main choices per screen | `cognitive-accessibility` |
| Carousel, if forced | Only when a stakeholder insists | Labels or thumbnails, not dots; grouped prev and next; auto-advance waits 7 s and has pause | `friedman-argyle`, `wcag-and-wai` (2.2.2) |

### Systems
| Pattern | When | How and numbers | Source |
|---|---|---|---|
| Three-input theme | Any themeable product, dark mode | Base, accent, contrast in LCH or OKLCH generate all surfaces and text. Stripe rule: 5 steps apart on the scale for small text, 4 for icons and large text | `linear-method`, `stripe-design` |
| Contrast grades | Choosing colour pairs | USWDS grade gap 40 for AA large, 50 for AA, 70 for AAA | `uswds-usds` |
| Meaning legend | Colour and shape in any product, glance displays | One page: each colour and shape has one meaning. A new screen cannot add one without a new meaning. Teenage Engineering: red or orange means record | `teenage-engineering-nothing`, `henry-dreyfuss` |
| Interface inventory | Before a redesign or a system | Screenshot every button, form, heading and icon variant into one sheet; count variants per pattern; name purpose and use for each | `brad-frost`, `design-system-practice` |
| Governance sheet | Any shared component set | In writing: how a pattern is requested, approved, changed, retired, and who updates the docs | `brad-frost` |

### Practice
| Pattern | When | How and numbers | Source |
|---|---|---|---|
| Pitch with appetite | Before building a feature | Problem, appetite (1 to 2 weeks or 6 weeks), solution as breadboard or fat marker sketch, rabbit holes, no-gos | `basecamp-shape-up` |
| Epicentre first | New screen | Build the core unit the screen cannot live without, then its regular, blank and error states, then navigation | `basecamp-shape-up` |
| Question first research | Before any research | Write the question type (generative, descriptive, evaluative, causal), the decision it feeds and the date | `erika-hall` |
| Four risks | Every design review of a feature | One line each, with evidence: value, usability, feasibility, viability | `torres-cagan` |
| Knowledge gap | Onboarding, help, new concepts | Write what the user knows now and what the screen needs; remove or explain each step in the gap where it is used | `jared-spool` |
| First-minute log | Every release | A clean device: install, sign in, first value. Log each pause; the list must shrink | `tony-fadell` |
| Persona Spectrum pass | Each feature | 4 senses (touch, see, hear, speak) by permanent, temporary, situational: 12 cells | `kat-holmes` |
| Constraint log | Hard design choices | List each constraint and what it shaped; remove effects tied to no constraint | `28-films-shows/_cluster`, `industrial-facility-bouroullec` |

## 3. Numbers

Sure: H = official spec or measured primary page; M = primary but a company or author claim, or a small study; L = secondary, promotional or unverified.

### Text and reading
| Value | What | Source | Sure |
|---|---|---|---|
| 16 px min body; 45 to 90 characters, 66 target; line height 1.5 or more for long text | Body text | `uswds-usds` | H |
| 19 px body on 25 px lines; type 80, 48, 36, 27, 24, 19, 16; line heights in steps of 5 px | GOV.UK type scale | `govuk-design-principles` | H |
| 3 lines | Helper text people will read | `govuk-design-principles` | M |
| 20 to 28% of a page | How much people read | `sarah-winters` | L |
| 79% scan; concise +58%, scannable +47%, both with objective +124% | Web reading (Nielsen 1997) | `redish-halvorson` | M (small studies) |
| Grade 6 to 8 (Polaris 7); sentences 15 to 20 words; paragraphs 3 to 7 lines | Plain language | `redish-halvorson`, `content-style-guides` | M |
| 1,500 most common words; split paragraphs over 50 words; lists for 3 or more items | Cognitive access | `cognitive-accessibility` | H (W3C Note) |
| 40 to 60 characters, key word first | Page titles | `ux-writing` | M |
| 26% to 92% | Completion when a form added explaining words (Capital One) | `13-ia-content/_cluster` | M |
| 20% to 60% | Message rate after suggested wording (Stewart, Facebook) | `landmark-design-talks` | M |

### Access limits (WCAG 2.2 and field data)
| Value | What | Source | Sure |
|---|---|---|---|
| 3:1 | Non-text contrast: control edges, icons, focus, chart parts (1.4.11) | `wcag-and-wai` | H |
| 2 px solid, 3:1 against unfocused | Focus indicator (2.4.13) | `wcag-and-wai` | H |
| 320 CSS px reflow (= 1280 px at 400%); 200% text resize | Layout survives the user | `wcag-and-wai` | H |
| Line 1.5, paragraph 2, letter 0.12, word 0.16 (times font size) | User text-spacing override must not break the page | `wcag-and-wai` | H |
| 24 by 24 CSS px, or spaced so 24 px circles do not overlap | AA target minimum (2.5.8); keep 44 for primary | `wcag-and-wai` | H |
| 5 s; 3 flashes per second | Moving content needs pause; flash limit | `wcag-and-wai` | H |
| 95.9% of pages fail; 56.1 errors per page; six failure types = 96% of errors | WebAIM Million 2026 | `wcag-and-wai` | H |
| Low contrast 83.9%, alt 53.1%, labels 51%, empty links 46.3%, empty buttons 30.6%, no lang 13.5% | The six failures, share of pages | `wcag-and-wai` | H |
| 59.1 vs 42 errors | Pages with ARIA vs without; 22% of ARIA menus add barriers | `wcag-and-wai` | H |
| 71.6% headings first; 91.3% use a phone reader; 58% prefer the app | Screen reader survey 2024 | `screen-reader-reality` | H |
| 150 wpm speech; 238 wpm silent reading; 300 to 520 wpm heavy reader users | Voice output speed | `screen-reader-reality` | H |
| JAWS 40.5%, NVDA 37.7%, VoiceOver 9.7% (desktop) | Which readers to test | `screen-reader-reality` | H |
| About 30% | Share of access tests that tools can automate | `uswds-usds` | L |
| 8% of men, 0.5% of women | Colour vision difference | `uswds-usds` | M |
| 1.4 to 1.7 times | Time older adults need per task | `ux-writing` | M |

### Service, trust and scale
| Value | What | Source | Sure |
|---|---|---|---|
| 53% of calls; 60% of service cost; 78% of casework from form errors | Cost of unclear services (Downe, 2017 GDS study) | `lou-downe` | M (study not published) |
| 70 to 11 minutes | Time to apply cut in Minnesota (CfA) | `code-for-america` | M |
| 10% cost, 85% function (Byrne); 18 to 24 months (Whong) | Pahlka's laws on large systems | `code-for-america` | M |
| 3 tries, 90 s apart | Status-check cap after the UPI outage | `digital-public-infrastructure` | M |
| ₹500 per payment, ₹2,000 wallet (later about ₹5,000) | UPI Lite caps shown in the UI | `digital-public-infrastructure` | L |
| $23 to $0.15 | Onboarding cost with e-KYC (World Bank, quoted) | `digital-public-infrastructure` | L |
| 8.5% iris, 6% fingerprint failure; 69% face success in one scheme | Biometric failure: why no dead ends | `digital-public-infrastructure` | L |
| 2 taps | Reach of the consent and revoke list (rule, not measured) | `06-public-service/_cluster` | M |
| 24 h | Idempotency key retention, so retries do not double | `stripe-design` | H |
| 42% fewer tokens, 38% fewer tool calls, 39% faster | Agent test with progressive disclosure | `stripe-design` | M (company test) |

### Body, object and glance
| Value | What | Source | Sure |
|---|---|---|---|
| 4,063 pilots, 10 dimensions, 0 average; under 5% on 3 | The average fits nobody | `ninety-nine-percent-invisible` | H (transcript) |
| 0.7 s per call; over 2,000 faces | Dreyfuss aiming dots and handset data | `henry-dreyfuss` | M |
| About 3 days | Nest learning window | `tony-fadell` | M |
| 4 main controls per page | OP-1 parameter limit | `teenage-engineering-nothing` | M |
| 40 RAL colours | A short colour scale beats a huge one | `teenage-engineering-nothing` | M |
| 7 pigments, 1 board, coin cell | Posting Card e-paper device | `industrial-facility-bouroullec` | H |
| 12 cells | Persona Spectrum (4 senses by 3 durations) | `kat-holmes` | H |
| 5 or fewer main choices; 3 to 6 functions in a simple mode | Cognitive load | `cognitive-accessibility` | H |
| 1 min 38 s; 4 min 20 s | AF447: captain's return and impact; automation surprise kills | `ninety-nine-percent-invisible` | H |

### Craft and process
| Value | What | Source | Sure |
|---|---|---|---|
| 200 ms | Card click guard (text selection) | `heydon-pickering` | M |
| 7 s, with pause | Minimum auto-advance wait | `friedman-argyle` | M |
| 5 levels apart (small text), 4 (icons, large text) | Stripe's perceptual colour scale | `stripe-design` | H |
| 3 inputs, 98 variables | Linear theme generator | `linear-method` | H |
| 60, 30, 10 | Primary, secondary, novelty colour share | `rauno-freiberg` | M |
| 1 to 2 weeks or 6 weeks; 2-week cool-down | Shape Up appetites | `basecamp-shape-up` | H |
| 7 days; teams of 3 to 5; redesign in about 6 weeks | Linear zero-bug limit and team size | `linear-method` | M |
| 5 users in a day; 7 people or fewer; one Decider | Design sprint | `jake-knapp-sprint` | H |
| 20 s per site, scored 1 to 10 | Frost's gut test | `brad-frost` | H |
| 2 to 6 h weekly, 8 to 24 h quarterly, 3 to 5 days yearly | Research cadence | `morville-rosenfeld` | M |
| Twice a year | Content review (USWDS earn-trust check) | `uswds-usds` | H |

## 4. Lenses

New lenses in the style of `skills/review/references/lenses.md`. Use two or three per review. Each question has a check someone else can repeat.

### Which lens when
| Work | Lenses |
|---|---|
| Forms, sign-up, payments, any task with steps | Service; Words |
| Any finished screen, before done | Mismatch; Non-visual |
| AI features, agents, smart defaults, alerts | Automation |
| A glance display, a device, a voice app | Object; Mismatch |
| A new feature or scope decision | Evidence |
| A component library, theme or redesign | System; Change |

### Service: Downe and GOV.UK
- **Whole task.** Does the design cover before, during and after the screen? Check: a map shows each step, channel and hand-off; each has an owner.
- **Cost up front.** Check: the start view answers how long, how much, what you need.
- **No dead ends.** Check: follow every "no" path; each ends at a next step, another route or a person.
- **Ask once.** Check: list every field; none asks for data the system holds or asked earlier in the flow.
- **Explain the decision.** Check: any refusal or score says why and how to contest it (Downe 13).
- **Weakest channel.** Check: the main task works on a slow phone, offline or by voice, with limits shown.

### Words: Covert, Winters, the style guides
- **One name.** Check: grep the strings; each object has one noun, each action one verb, all in the term list.
- **Front-loaded.** Check: the first three words of each message carry its meaning.
- **Error formula.** Check: each error names the field, says what to do, starts with a verb, keeps the input.
- **Out of context.** Check: read every link and button as a list with no page around it; each still makes sense.
- **Outsider test.** Check: five people outside the team paraphrase each key message correctly.

### Mismatch: Holmes, Dreyfuss, 99PI, universal design
- **Persona Spectrum.** Check: the 12 cells are filled for the feature; each has a pass or a fix.
- **Ends of the range.** Check: the main flow passes at 200% text, 320 px width, one hand, low vision and a low-end phone.
- **Situational.** Check: test in sun glare, with gloves, while walking, with sound off.
- **Never one channel.** Check: turn off colour, then sound, then the display; every alert still arrives.
- **Adjustment.** Check: text size, brightness and target size can change where bodies differ.

### Non-visual: Watson, Pickering, WebAIM
- **Headings list.** Check: read the page as a headings list; it is an outline of the content, levels in order.
- **Names.** Check: every control has an accessible name that matches its visible label.
- **Native first.** Check: each custom control has a note on the native element and passes Tab, arrows, Enter, Space, Escape.
- **No surprise.** Check: let the screen sit for a minute; nothing moves, reroutes or announces unasked.
- **Announced change.** Check: async results and toasts reach a status region.

### Automation: Sarter, Fadell, Friedman
- **Mode, now, next.** Check: at any moment the UI says the mode, the current action and the next one.
- **Handover.** Check: when automation stops, one line says why and what to do.
- **Level.** Check: each AI action has an autonomy level chosen by reversibility and impact, written down.
- **Learned, shown, undoable.** Check: each inferred default says what it learned and has undo.
- **Manual path.** Check: every automatic task has a reachable manual way.

### Object: Industrial Facility, Teenage Engineering, Castiglioni
- **One job.** Check: the product or display fits one sentence; each extra feature beats that sentence or goes.
- **Off-screen state.** Check: key state reads by light, sound or touch with the screen off.
- **Meaning legend.** Check: a one-page legend of colours and shapes exists; each has one meaning.
- **Real size.** Check: the smallest label is rendered on the target device at real distance; 1 l I and 0 O differ.
- **Survival form.** Check: each new control names the known pattern it keeps.

### Evidence: Hall, Torres, Cagan, Shape Up
- **Appetite.** Check: the brief states a time budget before any mock-up.
- **Question first.** Check: each research task names its question type and the decision it feeds.
- **Behaviour.** Check: the test observed a task with a pass mark set in advance; no "would you use this?".
- **Four risks.** Check: one line of evidence each for value, usability, feasibility, viability.
- **Rival.** Check: the brief names a non-software rival, including doing nothing.

### System: Frost, Linear, Stripe, USWDS
- **Named inputs.** Check: no raw colour, size or duration outside the tokens; the theme rebuilds from base, accent, contrast.
- **Contrast by construction.** Check: text pairs sit the required steps apart on a perceptual scale.
- **Inventory.** Check: count variants per pattern; any count above the documented set is a fix.
- **Owner.** Check: the system and each string group have an owner and a review date.

### Change: Loewy, Dreyfuss, Stewart
- **One step ahead.** Check: a release changes a few visible things, not all of them.
- **Notice and way back.** Check: a habit change ships with a note, a reason and a way to revert or compare.
- **First minute.** Check: the clean-device log for this release is shorter than the last one.

## 5. Tensions

New disagreements, not in `skills/review/references/tensions.md`.

| # | One side | Other side | Default | Take the other side when |
|---|---|---|---|---|
| 1 | Validate on submit (GOV.UK) | Validate as people type (common web practice) | Validate when the user leaves the field or submits; never show red before they finish. Keep input on error | A hard format limit (length, password rules) that the user cannot know: show the rule live as a neutral hint |
| 2 | Fewer words (Polaris, Microsoft, Nielsen "half the words") | More words where people have questions (Capital One 26% to 92%, older users) | Cut every word that answers no question. Add words at the exact point of doubt | Money, health, identity or first use: explain more, near the field |
| 3 | Consistent patterns everywhere (style guides, Nielsen) | Context over consistency (Yifrah, Getting Real) | Terms and message shapes are always consistent. Layout and flow may differ when the task differs | Never vary terms. Vary a flow only with a written reason |
| 4 | Fast and final (UPI) | Reviewable and editable (GOV.UK check answers) | Low-value, frequent actions are instant with undo. High-value or irreversible ones get a check-answers step | The user does it many times a day and the amount is small |
| 5 | Seamless, hide the machine (Antonelli, Jobs, Fadell) | Beautiful seams, show the machine (Morville via Weiser, Sarter) | Hide plumbing the user cannot act on. Show mode, state and limits of anything that acts for the user | Never hide state of automation or AI. Hide only what has no decision attached |
| 6 | Learn quietly from use (Fadell) | Local data, user owns it (Hecht, Colin) | Learn on the device where possible; show what was learned; give export and delete | Cloud learning only when the gain is clear, stated and opt-in |
| 7 | 24 px targets (WCAG AA) | 44 pt targets (Apple, canon) | 44 for primary and frequent controls, 48 on touch-first and glance screens. 24 is the floor for dense secondary controls | Never below 24. Dense pro tools with a mouse may use 24 to 32 with spacing |
| 8 | Fast, flat, interruptible speech (Watson, heavy reader users) | Warm, slow, human voice (voice assistants) | Short, front-loaded, interruptible lines with a speed control. Warmth in word choice, not in slowness | A one-off greeting or an emotional moment, still skippable |
| 9 | Atoms first (Frost) | Opinionated parts for a purpose (Saarinen, Stripe Elements) | Few small primitives plus purpose-built composites for the product's key screens | A large multi-team system: more atoms and stricter governance |
| 10 | One design for all (Mace, universal) | Several ways in (Holmes, Treviranus, inclusive) | One default path that most people can use, plus an alternate route and settings | A crisis or public service: the alternate routes are mandatory, not extra |
| 11 | Visible, proud assistive design (Hendren) | Discreet assistive design | Offer both: the access feature works well and can look like any other control | Never hide access features behind a detection or a separate site |
| 12 | One time box (Knapp's five days) | Continuous discovery (Torres, Cagan) | Fix the appetite per feature (Shape Up); talk to a user every week | A new product with no users yet: one sprint to test the founding bet |
| 13 | Research first (Hall, Young) | Build the epicentre and learn from use (Getting Real) | For a quick or solo build: build the epicentre, then test it with 5 people. For anything public or high harm: question-first research | Harm is high (money, health, access): research before building |
| 14 | Content-out breakpoints (Marcotte) | Intrinsic layout with few media queries (Simmons, Argyle) | Intrinsic first (grid, `clamp()`, container queries); add a breakpoint only where content breaks | A layout that must change structure (nav to tab bar) |
| 15 | HSL scales (Argyle) | Perceptual scales (Stripe Lab, Linear LCH) | OKLCH for all generated scales; contrast checked per step | A quick prototype with one accent |
| 16 | One official look (GOV.UK, USWDS) | Many apps on shared rails (UPI) | One strict system for the user's own product family | Building on a shared protocol others will skin: fix the behaviour, free the look |

## 6. Gaps
- **Books not read** across all seven fields: Winters *Content Design*, Downe *Good Services*, Pahlka *Recoding America*, Holmes *Mismatch*, Hendren *What Can a Body Do?*, Pullin *Design Meets Disability*, Dreyfuss *Designing for People*, Loewy, Munari, Mari, Fadell *Build*, Kholmatova, Portigal *Interviewing Users*. Most claims rest on talks, posts and reviews.
- **Design systems are thin**: Nathan Curtis (Medium blocked), Jina Anne's talks, token tiers (unverified common practice). No primary source on Stripe's design philosophy.
- **Glance and in-motion use** has no study with numbers here: no glance-time limits, no viewing-distance type sizes, no vibration or glove data. The motorcycle display needs the automotive field (26) and NHTSA or ISO glance rules.
- **Voice**: Hall's conversational design is read only in chapter 1; voice timing rules (pause lengths, barge-in) come from the sound and voice field, not this one.
- **Non-English and non-Latin scripts**: only one DPI rule (render Hindi, Tamil and one right-to-left language). No data on line length or type size for Indic scripts.
- **India and Estonia interface detail** is thin and partly promotional; NPCI, UIDAI and DigiLocker pages could not be fetched.
- **Evidence quality**: many numbers are company claims (Linear, Stripe agent test, CDL, CfA) or old small studies (Nielsen 1997). The "Sure" column marks them; treat M and L as starting values.
- **Films and shows**: no transcripts for Abstract, the Hustwit films or Design Matters, so those lessons are second-hand.
- **Industrial II**: Loewy, Sapper and the Bouroullecs have almost no primary voice; Nothing's own pages were blocked.
- **Research craft**: interviewing technique (Portigal) and analysis methods are thin; no source on testing with disabled participants in practice (recruiting, pay, consent).
- **Measurement**: no shared method here for timing a whole task or for a calm or trust metric; Downe's 0 to 4 scale and CfA's minutes-to-apply are the only ones.
