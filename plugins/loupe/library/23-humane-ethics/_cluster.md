# Calm, ethics and humane technology
Covers: seven files. Depth is rated by how much primary text I could read. Books were mostly out of reach (paywalled or in copyright), and several author sites blocked automatic fetching, so some files lean on essays, official pages, and serious secondary sources.
- amber-case.md: strong. The calmtech.com pages (principles, patterns, exercises), copies of Weiser's primary papers hosted there, her TED summary page (the transcript did not load), her Institute pages and an IEEE Spectrum article. Her books were not read. See also 02-hci-science/mark-weiser.md.
- deceptive-patterns.md: strong. Harry Brignull's free online book (about 19 chapters and sections read), his 2011 article, the 2019 Mathur et al. study (HTML copy) and the deceptive.design pages. The law summaries are his, not a lawyer's.
- humane-tech.md: medium to strong. The 2014 TEDxBrussels transcript, CHT pages, the Ledger of Harms and a 2018 Verge profile. The 2017 TED talk was read only as a summary (its claims are marked unverified in the file); the 2025 talk was not re-checked. The 2013 deck, the original Medium essay and his Senate testimony were not read.
- bowles-monteiro.md: medium. About 25 essays and posts by Bowles and Monteiro (cennydd.com and muledesign.com), mostly primary. Future Ethics, Ruined by Design, and Monteiro's Webstock talk were not read.
- friedman-costanza-chock.md: medium for Friedman (the VSD Lab method pages in full), thin for Costanza-Chock (the Network principles and history pages plus Wikipedia; the Design Justice book and essay were blocked).
- fogg-eyal.md: medium for Fogg (his behavior-model site and homepage, primary), thin for Eyal (his TechCrunch article, a Psyche guide, Wikipedia; his books were not read). Fogg's ethics papers were not read.
- kathy-sierra.md: thin. Wikipedia, a publisher blurb with the chapter list, and a note-taker's summary of one keynote. None of her own writing was read.

## Ideas the field shares
1. Attention is the scarce resource, so a screen should ask for as little as it needs. (Weiser and Case; Harris; Sierra's "cognitive resources".)
2. Interrupt in proportion to importance. A quiet channel, then a louder one, then an alarm for real danger. (Case's intrusion ladder; Harris's call to batch notifications.)
3. Success is the user's outcome, not time on the product. (Harris's "time well spent" metric; Sierra's "awesome users"; Case's "being human".)
4. Design is not neutral. Defaults, layout, wording and metrics carry values, and a team can choose them or let them happen. (Bowles; Monteiro; Friedman's interactional stance; Harris.)
5. Harm can be foreseen, so "unintended" is often "unconsidered". Teams should look for harm on purpose, early. (Bowles; Friedman's value scenarios and Envisioning Cards; Hall's hazard maps at Mule Design.)
6. Look past the user to those who are affected but never in the room: indirect stakeholders, bystanders, the next owner. (Friedman; Costanza-Chock; Bowles; Monteiro.)
7. Choice must be real. "No" has to be as cheap and as visible as "yes". (Brignull; Friedman's informed consent model.)
8. Small costs and tiny frictions steer people. Both good and bad design use them, so the test is whose goal they serve. (Fogg's simplicity; Brignull's levers; Sierra's blocks and leaks.)
9. Influence can be honest: give reasons and facts, let the person decline. Manipulation hides the intent, exploits weakness and restricts choice. (Brignull with Sunstein's test; Mathur's five traits; Bowles.)
10. Systems fail gracefully, and quietly: a usable state when the network or sensor fails. (Case; Weiser.)
11. The answer is not only a better individual designer. Incentives, law, professional rules and metrics matter too. (Harris and CHT; Brignull's laws; Monteiro's licence and union; Bowles' "ethical infrastructure".)
12. Practice beats perfection. A team improves by repeated small checks. (Friedman's "progress, not perfection"; Bowles' skill of anticipation.)

## Main disagreements
- Who fixes it: the individual or the system. Eyal says treat overuse as a personal habit and take control. Harris, Brignull and Bowles say the design and the business model cause it, so change them. Fogg says education: teach people the tactics. The law (EU, FTC) now sides with the design view in some cases.
- Is persuasion the problem? Fogg and Eyal teach persuasion as a neutral skill. Bowles says all design is not manipulation and asks for a line; Brignull says influence is fine if it is honest. Harris says the persuasion techniques themselves need new rules. They agree on the conduct, not on the words.
- What to call it. Eyal: "overuse", not addiction. Harris: slot-machine design and "addiction". Brignull: the word choice hides the loop. The science on "tech addiction" is contested.
- Who decides. VSD starts from a research team who find and "legitimate" stakeholders. Design justice says affected people must lead. Monteiro wants designers to be professional gatekeepers with a licence. Costanza-Chock wants the designer as facilitator. These are different claims on power.
- Calm versus engagement. Weiser and Case want technology that vanishes and asks for little. Hook design wants repeated return. Sierra wants the user to put in practice effort that pays back. Where useful effort ends and a leak starts is not settled.
- Inside or outside. Bowles favours ethicists inside product teams, and distrusts a single chief ethics officer. Monteiro favours outside bodies (a licence, a union). CHT works from outside, with public campaigns and policy.
- Scope. Harris's frame is society wide (human downgrading, systems). Case's and Brignull's are screen level. A product team needs both, and the sources give few ways to link them.

## The 10 strongest rules for screen UI
1. Make "no" as easy as "yes". Rule: same size, weight and position for accept and decline, with neutral wording. Check: decline is one tap, equally prominent, and no label shames the user. (Brignull)
2. Show the full price and renewal terms before asking for payment. Check: the first price view shows total, fees, tax and renewal date, and cancel is no longer than sign-up. (Brignull)
3. Silent by default. Rule: only safety events, destructive confirmations and streams the user chose may interrupt. Check: list every notification; each is critical or opt-in, and the rest are off on first run. (Case, Harris)
4. Match intrusion to importance with a ladder: quiet light or number, then tone or haptic, then banner, then alarm. Check: map each alert to a rung; only danger uses the alarm rung. (Case)
5. Do not measure success by time on screen. Check: the top dashboard metric is a task done or an outcome the user rated, and any feature is scored "good hours created minus time spent". (Harris, Sierra)
6. Give every session a natural end. Rule: no autoplay of the next item, no endless feed or streak that punishes absence by default. Check: finish an item and the screen offers "done", not more. (Harris, Brignull)
7. List who could be hurt before design starts. Rule: direct users, indirect people, likely misusers. Check: the brief has these lists, one possible harm for each, and a design change or reason to accept it. (Friedman, Bowles)
8. Run the sunlight test and the future owners test. Check: each growth tactic survives being read aloud as a headline, and each data store is safe in hostile hands. (Bowles)
9. Drop any option that a small group strongly rejects (value dams), then choose among the rest by wide appeal. Check: the option log shows what was removed and why. (Friedman)
10. Fix ability before adding persuasion, and make the user's goal the test of any nudge. Rule: cut steps, then add prompts, and each prompt serves a goal the user already has. Check: step counts fall first; each notification names a user goal, and any that serves only a growth metric is removed. (Fogg, Sierra, Eyal as a counter-example)

## Techniques and numbers worth adopting
- Case's eight communication patterns and the 81-point Calm Tech Certified list (six categories). The ambient ramp: change state gradually, as a bus light grows brighter as the bus comes.
- The one-year battery exercise: design a device that must last about a year, to force minimum technology.
- Brignull's 18 pattern types, Mathur's 5 traits (asymmetric, covert, deceptive, information hiding, restrictive), and the study counts: 1,818 patterns on about 11,000 shopping sites.
- Legal anchors: EU Unfair Commercial Practices Directive (31 banned practices), GDPR consent "freely given, specific, informed and unambiguous", US FTC deception and unfairness tests.
- CHT's value metric: positive hours minus hours on site. Ledger of Harms as a list to audit against.
- Friedman: 22 methods, tripartite investigation (conceptual, empirical, technical), 42 Envisioning Cards in five suits, value dams and flows, stakeholder tokens, value scenarios.
- Design Justice Network: 10 principles, including "impact over intent" and "facilitator, not expert".
- Bowles: sunlight test, future owners test, adversary personas, a four-step responsible process (anticipate, evaluate, act, ethical infrastructure).
- Monteiro: the speech to every client ("we work for the people affected"), a hazard map overlaid on flows (by Erika Hall at Mule).
- Fogg: B=MAP; prompts as Facilitator, Signal or Spark; ability as the scarcest of time, money, effort, thought, social cost; the motivation wave.
- Sierra: three boards (can't do, can do with effort, mastered); a sub-skill fits in three sessions of 45 to 90 minutes.

## What is new compared with the canon
- Adds a moral test to the canon's craft tests. Rams, Norman, Nielsen and the Apple HIG ask whether a screen is clear and good to use. This field asks who benefits and who is harmed. A screen can be clean and still be a trap.
- Adds an adversary view. The canon assumes a designer who wants the user to succeed. Brignull, Bowles and Friedman's Security Cards assume some teams, or a later owner, will not.
- Adds a metric critique. Nielsen and Krug measure task success and satisfaction. Harris and Sierra ask whether the user is better off after use, and Brignull shows how A/B tests can find manipulation that "works".
- Extends Weiser (already in 02-hci-science/mark-weiser.md) into usable rules: Case's ladder, patterns and certification.
- Pushes against the canon's quiet assumption that more engagement is good. Weiser and Case say the best interaction may be the one the user does not notice. Rams' "as little design as possible" is the nearest canon match; the canon seldom says "ask for less attention" in so many words (my reading).
- Qualifies nudge-style behavioural design (see 17-psychology). Fogg and Eyal apply behavioural science as a neutral tool; Bowles, Brignull and Harris show where that tool is used against the user.
- Adds participation and power. The canon talks of "the user"; Costanza-Chock and Friedman ask who gets to be in the room, and Monteiro asks who the designer works for.
- Adds law. Dark patterns are now named in EU and US rules; "ship it" is no longer only a design call.

## Best sources to go deeper
- Harry Brignull, Deceptive Patterns (free online book, deceptive.design). The best single source here, with legal and design chapters.
- calmtech.com (Amber Case's principles, patterns and exercises) and Weiser's 1995 "Designing Calm Technology" hosted there.
- Tristan Harris, TED 2017 "How a handful of tech companies control billions of minds every day" (transcript on ted.com), and the CHT course pages.
- Cennydd Bowles, essays at cennydd.com/writing: "The law isn't enough: we need ethics", "A future owners test", "Responsible design: a process attempt". Then Future Ethics (2018).
- Mike Monteiro, "Who Do Designers Really Work For" and "Design's Lost Generation" (muledesign.com/blog), then Ruined by Design (2019).
- VSD Lab (vsdesign.org): the method pages and the free Envisioning Cards. Design Justice Network principles at designjustice.org.
- Fogg's behaviormodel.org pages, read with Brignull's critique of Hooked and Bowles' "Poachers turned gamekeepers".
- Books not read in this pass and worth reading: Future Ethics, Ruined by Design, Design Justice (Costanza-Chock), Value Sensitive Design (Friedman and Hendry), Hooked and Indistractable (Eyal), Persuasive Technology (Fogg), Badass (Sierra).
