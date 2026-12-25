# Code for America and Jennifer Pahlka
Contents: Who, Life and influences, What she believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.

Who: Jennifer Pahlka founded Code for America (CfA, a US civic technology non-profit) and wrote *Recoding America: Why Government Is Failing in the Digital Age and How We Can Do Better* (Metropolitan Books, 2023). Where: USA, 2009 to now. Why she matters for screen UI: she shows what happens after the screen is designed. Forms fail because of rules, funding and contracts upstream, and a good designer must see that chain.

## Life and influences
- Born 1969, studied American Studies at Yale (1991). She ran the Game Developers Conference group at CMP Media, then co-chaired the Web 2.0 events with O'Reilly Media (2005 to 2009) [2].
- At the Gov 2.0 Summit in 2009 a city official from Tucson told her to watch local government, where cities were in crisis. That began Code for America [3]. In July 2010 CfA announced fellows: 20 chosen from 360 applicants, placed in Boston, Philadelphia, Washington and Seattle [3].
- Tim O'Reilly's line shaped her view: government is "what we do together that we can't do alone" [1]. She married O'Reilly in 2015 [2].
- US deputy chief technology officer (June 2013 to June 2014). She set up the US Digital Service after visiting the UK's GDS [2]. In 2026 she still calls GDS's founding letter, Martha Lane Fox's "Revolution not Evolution", the spark for USDS too [7].
- Left the CfA director role in Jan 2020. In March 2020 co-founded United States Digital Response to help states in the pandemic. In July 2020 co-led a California strike team on the backlogged unemployment system [2].
- Now writes the Substack *Eating Policy* ("In government, culture eats policy") and is a senior fellow at the Niskanen Center [6]. The Federation of American Scientists page calls her a former senior fellow there [16].

## What she believed
1. Government is not politics. Politics is "the six-inch layer on top" of a deep ocean of bureaucracy, and that is where the work happens. "We're not going to fix government until we fix citizenship" [1].
2. Government should work like the internet: permissionless, open, generative [1].
3. Delivery is policy. Impact, not intent, is "all that really matters" [9].
4. Rules grow more rigid at each layer. She calls this the "cascade of rigidity": each level reads the rule more strictly, because no one is blamed for being too careful [9][13].
5. Fund and run technology as a product, not a project. "Project management is the art of getting things done. Product management is the art of deciding what to do" (a line she credits to Bennett Hillenbrand) [8].
6. Software is never done. If it is not updated it rots. She wants the maintenance budget line called ROT, with a reader's backronym "Recurring Obligations for Technology" [8].
7. "Paperwork favors the powerful." Complexity lets large contractors and well-staffed groups win, and hurts those with the least help [10].
8. Most reform work, including her own, may keep a failing system alive. She says CfA is "in important respects capacity substitution" [10].
9. A digital service is a wedge, "never the point". The point is a new operating model: funding, hiring, decision rights and metrics [7].

## How they worked
- CfA sent fellows into city halls. Fellows first staffed the 311 call centre (answering real calls from the public) and learned the knowledge base failed on simple problems [1].
- Small apps, fast. A Boston school-choice tool took 3 people about 2.5 months. She was told the normal route would take 2 years and about $2 million [1].
- Discovery sprints before build. Test the riskiest part (for example, a data link) first [8].
- Talk to users who dropped out. In Rhode Island, a technologist (Marina Nitze) interviewed families who quit becoming foster parents. Over 80% dropped out because staff could not answer calls. A shared spreadsheet and a "finish-up weekend" licensed 174 families in two days [13].
- Compare how different states read the same law. The working group has met for 9 years and covers every state [13].
- CfA's own services (GetCalFresh, GetCTC, Clear My Record) are built as simple, mobile-friendly front doors over messy back ends [3].

## What they refused
- The idea that government should act "like a private company, or even like a tech company" [1].
- Contempt for bureaucracy. That contempt "keeps this thing that we own... working against us" [1].
- Telling constituents they are wrong. Her banana-peeling piece: the real rule may not forbid it, but the effect on daycares is that they serve chips, so impact decides [9].
- Waterfall projects that put users last. Project funding ramps up, builds, then drops to maintenance, and later asks for "modernization" [8].
- Performing reform. When the old system takes the words ("agile", "human-centred design") but not the power or the incentives, she calls it co-optation [10].
- Hoping one rescue or one billionaire will fix it. "It was never a knife fight" [11].

## Decisions to study
- Adopt-a-Hydrant. A small app that spread to other cities because it was open and adaptable (Honolulu used it for tsunami sirens, Seattle for storm drains) [1].
- Opossum on Boston's Citizens Connect. A public report let a neighbour act, so the app was a platform for people to help each other [1].
- GetCalFresh. It cut a food-benefit application from 45 minutes to under 10 and worked on a phone (CfA claim, via Wikipedia) [3]. When I fetched the site, it said "You can't apply on this website" and sent people to the state's BenefitsCal. The service moved to one official front door [14].
- Automatic Medicaid renewals in Minnesota (ex parte renewals). Caseworker time fell from 70 minutes to 11 (CfA claim) [4].
- Colorado's 2026 reset: the state moved its IT office from a project model to a product model, with new job descriptions. It laid off 173 and posted 95 new roles. Pahlka and Kelly Taylor call it a rare move from pilot to system change [7].

## Techniques and numbers
- Byrne's Law (Mike Byrne): most government tech projects could cost 10% of what they do and still give 85% of the function [8].
- Whong's Law: every agency is working on a "new system" that will be ready in 18 to 24 months, so no improvements are made now [8].
- California's unemployment system had a replacement procurement open for 11 years with no request for proposal out. New Jersey fixed its system every few days instead [8].
- Staff-curve test: in the project model, headcount jumps then drops. In the product model a small team learns first and grows slowly, and does not shut down [8].
- Texts to clients: in Connecticut, reminders helped deliver $4.8 million in SNAP (CfA figure) [4].
- California: 6.2 million households got $12.8 billion in food benefits through its digital enrolment (CfA figure) [4].
- Three Horizons for reform: H1 the current system, H3 the future, H2+ work builds H3, H2- work props up H1 [10].
- California's strike team found fraud rules that denied benefits because a middle initial did not match the supporting document [2].

## Rules for screen UI (Loupe's reading)
1. Time the whole application and set a target. Check: record minutes for a first-time user on a phone; fail the release if it grows.
2. Never reject on a trivial mismatch. Check: a middle initial, a hyphen or a case difference gives a "confirm this" step, not a denial.
3. Ask once. Check: any fact the system already holds is pre-filled or skipped.
4. Test the words of every rule on someone who must apply it. Check: five real users read the screen and say what they must do.
5. Run odd real queries against your search. Check: the top 20 failed search terms from logs return a useful result (for example, "opossum").
6. Send a timely, short text about a deadline or a change. Check: each time-bound step has a reminder with the date and one action.
7. Offer one official front door. Check: one URL or entry point per task, and old URLs redirect to it.
8. Look at what happens after the screen. Check: for each form, write down who reads it and what they do next.
9. Fund and plan screens as a product. Check: a named owner and a maintenance plan exist before launch.
10. Make small public tools easy to reuse. Check: configuration, not code edits, adapts it to a new use.
11. Treat a "pilot" as a claim to test at scale. Check: a written plan says what rule or budget must change for it to run everywhere.

## Tensions
- Speed and openness versus law. Pahlka says the DOGE push may fail by hitting the "wall" of rules, yet she wants the wall to fall. Critics on the left saw her stance as helping DOGE (she says so herself) [11].
- Her ideas conflict with a pure design view. GDS and USDS leaders put design and user research first. She says that without changes to hiring, procurement and funding, the design team is a tourist and everything snaps back [7].
- Her self-critique. She says much of CfA, USDR and the HealthCare.gov rescue was H2-, work that relieved pressure on a failing system [10].
- Civic hacking versus professional delivery. CfA ended its volunteer Brigade programme in 2023 [3].
- Participation versus speed. In "Why Nothing Works" she questions whether more stakeholder voice gives better results, and says "I would have believed it because I wanted to believe it" about one such tool [12].
- Evidence is partly self-reported by CfA and by Pahlka. I did not read the book.

## Go deeper
- TED2012, "Coding a better government": https://www.ted.com/talks/jennifer_pahlka_coding_a_better_government
- Eating Policy, "Project vs Product Funding": https://www.eatingpolicy.com/p/project-vs-product-funding
- Eating Policy, "A Three Horizons Framework for Government Reform": https://www.eatingpolicy.com/p/a-three-horizons-framework-for-government
- Eating Policy, "Stop telling constituents they're wrong": https://www.eatingpolicy.com/p/stop-telling-constituents-theyre
- The book *Recoding America* (Chapter 10 on product and project, per her own notes): https://www.recodingamerica.us/

## Sources
1. Jennifer Pahlka, TED2012 talk transcript, "Coding a better government". Primary. https://www.ted.com/talks/jennifer_pahlka_coding_a_better_government/transcript
2. Wikipedia, Jennifer Pahlka. Secondary. https://en.wikipedia.org/wiki/Jennifer_Pahlka
3. Wikipedia, Code for America. Secondary. https://en.wikipedia.org/wiki/Code_for_America
4. Code for America, Social safety net page. Primary (organisation claims). https://codeforamerica.org/programs/social-safety-net/
5. Code for America, About. Primary. https://codeforamerica.org/about/
6. Recoding America, book site (blurbs, author bio). Primary (promotion). https://www.recodingamerica.us/
7. Pahlka and Kelly Taylor, "The Digital Service Was Never the Point", 30 May 2026. Primary. https://www.eatingpolicy.com/p/the-digital-service-was-never-the
8. Pahlka, "Project vs Product Funding", 3 June 2024. Primary. https://www.eatingpolicy.com/p/project-vs-product-funding
9. Pahlka, "Stop telling constituents they're wrong", 22 Nov 2024. Primary. https://www.eatingpolicy.com/p/stop-telling-constituents-theyre
10. Pahlka, "A Three Horizons Framework for Government Reform", 24 Apr 2026 (first part read). Primary. https://www.eatingpolicy.com/p/a-three-horizons-framework-for-government
11. Pahlka, "Bringing Elon to a knife fight", 13 Dec 2024. Primary. https://www.eatingpolicy.com/p/bringing-elon-to-a-knife-fight
12. Pahlka, "Why Nothing Works", 28 Feb 2025. Primary. https://www.eatingpolicy.com/p/why-nothing-works
13. Marina Nitze (guest on Eating Policy), "How to Peel a Banana", 21 Sept 2026 (first half read). Primary (Nitze, not Pahlka). https://www.eatingpolicy.com/p/how-to-peel-a-banana
14. GetCalFresh website. Primary. https://www.getcalfresh.org/
15. Eating Policy home page (the newsletter description). Primary. https://www.eatingpolicy.com/
16. Federation of American Scientists, expert page for Pahlka. Secondary. https://fas.org/expert/jennifer-pahlka/
Not read: the book; her other talks and interviews (the Macmillan excerpt, NYT and the Conversations with Tyler page were blocked). Not verified: the Cloudflare-blocked book excerpts and any figure from them.
