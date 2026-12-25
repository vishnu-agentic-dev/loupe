# Digital public infrastructure: India's UPI, Aadhaar and DigiLocker, and Estonia's e-government
Contents: What it is, History, What they believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.

What it is: "digital public infrastructure" (DPI) means shared digital rails run or governed by the state (identity, payments, data exchange) on which many apps and services sit. India's India Stack (Aadhaar identity, UPI payments, data consent) and Estonia's X-Road, e-ID and once-only rule are the two best-known cases. Where: India, 2009 to now; Estonia, 1991 to now. Why it matters for screen UI: when the rails are good, the screen can be very small. This file is about design at the scale of a country, so most lessons are about what to put behind the screen. Coverage of actual interfaces is thin: NPCI's UPI guidelines and the UIDAI and DigiLocker sites could not be fetched (access denied or empty), so interface details come from secondary pages.

## History
- India: UIDAI formed in 2009, first Aadhaar issued 2010, e-KYC 2012, eSign and DigiLocker 2015, UPI launched 11 April 2016 with 21 banks, BHIM app Dec 2016, Account Aggregator (consent data sharing) 2021 [1][6][7][9][10].
- UPI started with 21 banks. In Aug 2025 it handled about 20 billion transactions in one month [6]. Zero merchant fees from 2019 helped small payments [6]. As reported in 2026, a small fee on some larger merchant payments is planned [6].
- Aadhaar rose to over 1.3 billion numbers, about 95% of Indians [2]. In Sept 2018 the Supreme Court upheld it but struck down private-sector mandatory use [7].
- Estonia: independence 1991. A first information policy was drafted in 1994 with about 1% of GDP for IT. First e-banking 1996, e-tax 2000, X-Road 2001, mandatory ID card with digital signature 2002, i-voting (2005 per the e-Estonia timeline; one third of votes by 2014, as listed), a major cyber attack 2007 (year as listed on the timeline), e-residency 2014 [22][24]. By Dec 2024 the state says all government services are online, with divorce last [13].
- Estonia did not start from blank. It had registers and computing experience [16]. 
- Dec 2026: the UK's GDS says the UK has not adopted a formal DPI framework, and that the examples (X-Road, India's scale approach, Singapore, Denmark) are lessons, not blueprints [23].

## What they believed
1. Build the primitives, not the apps. India Stack names three: identity, payments and data. Solve them once, as open APIs, and let many apps compete on top [1][11].
2. Interoperable by design. UPI lets any licensed app reach any bank through one set of APIs [3].
3. Data stays where it is. X-Road is an exchange layer, not a central database. Citizens give data once and agencies re-use it [14][18].
4. Governance matters more than code. Adopters rarely change X-Road's source code. They change the "governance and trust model" around it [14].
5. See who looked at your data. Estonian residents can see who accessed their data [18].
6. Consent is a product. India's data layer uses a standard consent artefact and a "consent manager", so people approve, manage and revoke in one place [4].
7. Go beyond online forms to no form. Better than a good portal is a state that already holds the data and just acts. Estonia calls this proactive service [18][15].
8. Policy comes before technology. Technology "cannot substitute for effective public policy" [16].
9. Technology can feel empowering to the poor. Nilekani in 2009 noted most Indian mobiles were prepaid and many were recharged at under 20 US cents [12].

## How they worked
- India: a bank-owned non-profit (NPCI) runs a central switch. Banks hold the money. Fintech apps sit on top. The result is a "three-tiered cake" [3].
- Aadhaar enrolment took four demographic fields (name, address, gender, birth date) plus photo, iris and fingerprints. People without documents could still enrol [11].
- Aadhaar answers in small pieces. e-auth returns only yes or no. e-KYC returns data only with consent. Offline XML and masked or virtual numbers let people share less [2][7][11].
- Estonia built the exchange layer first (X-Road in 2001), then services on it, and kept law and institutions in step [14][16].
- Estonia tests proactivity with life events. Since 2020 parents of newborns no longer apply for benefits [22].
- Both countries export their stack: X-Road runs in about 35 countries, from Kyrgyzstan to Mexican states. Kyrgyzstan's Tunduk handled 363,000 requests in 2018 and about 3.5 billion in 2024 (as reported) [14].

## What they refused
- A wallet you must fund first. UPI moves money straight between bank accounts [3].
- One locked-in provider. UPI works with many apps and banks, and a user can link several accounts to one app [3][6].
- A central data lake. X-Road avoids one big database [14].
- App-only inclusion. UPI 123PAY offers four routes for feature phones: an installed app, a missed call, voice (IVR) and sound-based offline payment [6].
- Online-only measures of success. e-Estonia argues the best measure of digital government is "how much of their time" people no longer spend dealing with the state (an advocacy essay, not neutral) [15].
- (Critics say both stacks refuse too little: Aadhaar became compulsory for much of daily life [7][5].)

## Decisions to study
- The UPI handle. Money moves by a virtual payment address or mobile number, with a separate UPI PIN as the second factor, and a QR code for each account. This replaced account numbers, IFSC codes and card details at the screen [3][6].
- Small-value design. UPI Lite works offline for small payments, with a per-transaction cap (₹500 in the latest figure) and wallet cap (₹2,000, later reported ₹5,000), because about half of UPI payments are under ₹200 and the main network must stay stable [6].
- Delegated payments. UPI Circle lets a primary user allow up to 5 secondary users to pay, either fully within a limit or with the primary user's PIN per payment [6].
- e-RUPI. A voucher tied to a person and a purpose (donations, gift vouchers, Covid vaccine subsidies) [3].
- The April 2025 UPI outage. Banks kept calling the "check transaction" API. The rule allowed 3 checks, 90 seconds apart, but the platform did not enforce it, so a flood caused a 5-hour outage [6]. A lesson for any client UI that polls.
- Estonia's divorce service. The last service to go online, with pre-filled forms, because it is emotionally hard. 53% of divorce applications have been filed online since launch (state claim) [13].
- Bürokratt. A chat assistant that understands everyday Estonian, runs 24 hours and hands the user to a person when it cannot help [20].

## Techniques and numbers
- Aadhaar e-KYC cut a bank's cost of onboarding a customer from about $23 to $0.15 (World Bank figure, quoted by India Stack and the 2021 essay). [1][11].
- Bank-account holding among Indian adults rose from 17% (2009) to almost 80% (2018) (partly policy, partly e-KYC) [11].
- Aadhaar Virtual ID: a 16-digit number made from the Aadhaar number, in use from 2018 [7]. Face authentication added in 2018 [7].
- DigiLocker: login by OTP to the Aadhaar-linked phone. Issuers push signed documents as links. Users also upload up to 1 GB, 10 MB per file. Sections: certificates, profile, issuers, requesters. 9.4 billion documents issued by Dec 2024 (as reported) [9].
- UPI scale: Wikipedia reports 10 years of UPI on 5 Aug 2026, with ₹314 trillion moved in FY 2025 to 26 [6].
- Estonia: the ID card page says 99% of residents have an ID card [17]. The state claims e-tax takes about 3 minutes, cabinet meetings fell from 5 hours to 30 minutes, and 98% to 99% of people declare income online (e-Estonia timeline claims, not audited) [24]. Wikipedia adds that 99% of prescriptions are handled online [22].
- UN E-Government Index: Estonia fell from 2nd (2024) to 8th (2026). e-Estonia argues the index counts online services but not services that are no longer needed [15].
- Failure rates from India Stack critics (via Wikipedia): iris 8.5% and fingerprint 6% failure in 2022 national figures; a Rajasthan face authentication scheme succeeded 69.11% of the time in Jan to Apr 2025 [5].

## Rules for screen UI (Loupe's reading)
1. Identify people by a handle they know (phone number, short ID), not long account numbers. Check: no step asks for a number the user must look up.
2. Pay or confirm with one clear second factor on a screen that always looks the same. Check: the confirm screen shows amount, payee and a single PIN or biometric field.
3. Give every primary task a low-end route (SMS, voice, missed call, offline). Check: the task can finish with no app and no data.
4. Show limits in the interface for offline, delegated or voucher modes. Check: each shows its cap and what is left.
5. Ask for the least data and reply with the least data. Check: the screen shows only fields the next step needs, and a yes or no where that is enough.
6. Give one place to see and revoke consent. Check: a list of who has access, with a revoke button, is reachable in two taps.
7. Show who looked at the user's data and when. Check: an access log exists and is readable by a non-expert.
8. A failed ID or biometric check must never be a dead end. Check: every biometric screen offers an OTP or a human route and does not lock out after one miss.
9. Cap client retries. Check: status checks stop after 3 tries with a wait; the screen then says "we will tell you".
10. Prefer "done for you" to "fill this in". Check: if the system already holds a fact, the screen confirms it instead of asking.
11. Let an assistant say "I cannot help" and hand over with context. Check: the chat carries the history to a person.
12. Plan for many scripts and long strings. Check: render all key screens in Hindi, Tamil and one right-to-left language, and nothing clips.

## Tensions
- Exclusion. Aadhaar-linked welfare has been tied to denials. Reported figures: 2 to 5% biometric failure estimated in 2011, 88% of cancelled ration cards in a Jharkhand study belonging to real people, and 2.5 million Rajasthan families denied rations between Sept 2016 and June 2017 (Human Rights Watch, as summarised by Wikipedia) [5]. A "universal" screen can still shut the poorest out.
- Consent when mandatory. UIDAI says use needs explicit consent, but critics say consent is empty when a service requires it [5].
- Central or distributed. India's identity database is central (more than 1.3 billion numbers). Estonia stresses decentralised data and logs. Both claim privacy; the risks differ [5][14][18].
- Open claims. The Financial Times (2023, via Wikipedia) questioned India Stack's "open API" claim, noting its source code is not public [5].
- Irreversible and instant. Fast payments with no undo give scammers an edge. Wikipedia notes the rise in frauds but gives no UPI-specific fraud figure for the UI [6].
- Consistency. GOV.UK enforces one look. UPI lets many apps look different over one protocol. Estonia tries to remove the screen. The right choice depends on who owns the rails.
- Sources are promotional. e-Estonia is run by a state agency that sells the model. India Stack is run by iSPIRT, which promotes it. Treat numbers as claims.
- Little of this helps a glanceable device directly. It teaches what to put behind a tiny screen: a handle, one confirmation, a cap, a fallback.

## Go deeper
- India Stack (iSPIRT): https://indiastack.org/ (pages on identity, payments, data, open networks)
- "The Internet Country" (2021 long essay, enthusiast but detailed): https://tigerfeathers.substack.com/p/the-internet-country
- X-Road at 25: https://e-estonia.com/estonias-data-exchange-platform-25-years-and-growing/
- Estonia's 1994 plan, podcast page: https://e-estonia.com/building-a-digital-nation-lessons-from-1994-for-the-ai-age/
- UK GDS on DPI: https://gds.blog.gov.uk/2026/12/22/uk-approach-to-digital-public-infrastructure-dpi/
- NPCI's UPI product pages and procedural guidelines (npci.org.in): not readable by my tools. Read them directly.

## Sources
1. India Stack home (iSPIRT), timeline and statistics. Primary (promoter). https://indiastack.org/
2. India Stack, Identity (Aadhaar auth modes, DigiLocker, eSign). Primary. https://indiastack.org/identity.html
3. India Stack, Payments (UPI structure, AutoPay, e-RUPI). Primary. https://indiastack.org/payments.html
4. India Stack, Data (DEPA, consent artefact, Account Aggregators), and Open networks (OCEN). Primary. https://indiastack.org/data.html and https://indiastack.org/open-networks.html
5. Wikipedia, India Stack (criticisms). Secondary. https://en.wikipedia.org/wiki/India_Stack
6. Wikipedia, Unified Payments Interface. Secondary. https://en.wikipedia.org/wiki/Unified_Payments_Interface
7. Wikipedia, Aadhaar. Secondary. https://en.wikipedia.org/wiki/Aadhaar
8. (Not used; criticism figures are cited to 5 and 7.)
9. Wikipedia, DigiLocker. Secondary. https://en.wikipedia.org/wiki/DigiLocker
10. Wikipedia, BHIM. Secondary. https://en.wikipedia.org/wiki/BHIM
11. Aaryaman Vir and Rahul Sanghi, "The Internet Country", Jan 2021. Secondary (volunteers with iSPIRT). https://tigerfeathers.substack.com/p/the-internet-country
12. Nandan Nilekani, TED2009, "Ideas for India's future" (transcript). Primary. Tangential: it is about India's ideas, not Aadhaar. https://www.ted.com/talks/nandan_nilekani_ideas_for_india_s_future
13. e-Estonia, "Bureaucrazy" (100% digital services, divorce). Primary (state promotion). https://e-estonia.com/bureaucrazy/
14. e-Estonia, "Estonia's data exchange platform 25 years and growing". Primary (state promotion). https://e-estonia.com/estonias-data-exchange-platform-25-years-and-growing/
15. e-Estonia, "Measuring digital government: what really matters" (2026 opinion piece). Primary (advocacy). https://e-estonia.com/measuring-digital-government-what-really-matters/
16. e-Estonia, "Building a digital nation: lessons from 1994 for the AI age" (podcast summary). Primary. https://e-estonia.com/building-a-digital-nation-lessons-from-1994-for-the-ai-age/
17. e-Estonia, ID-card page. Primary. https://e-estonia.com/solutions/estonian-e-identity/id-card/
18. e-Estonia, e-Governance page. Primary. https://e-estonia.com/service/e-governance/
19. e-Estonia, Agentic state page. Primary. https://e-estonia.com/service/agentic-state/
20. e-Estonia, Bürokratt page. Primary. https://e-estonia.com/service/burokratt/
21. (Cut: a skimmed page with no URL that no claim relies on.)
22. Wikipedia, e-Estonia. Secondary. https://en.wikipedia.org/wiki/E-Estonia
23. GDS blog, "UK approach to digital public infrastructure (DPI)", 22 Dec 2026. Primary. https://gds.blog.gov.uk/2026/12/22/uk-approach-to-digital-public-infrastructure-dpi/
24. e-Estonia, Story (timeline 1991 to 2026). Primary (state promotion). https://e-estonia.com/story/
Blocked or empty: NPCI (npci.org.in, bhimupi.org.in), UIDAI, DigiLocker, IMF, UNDP, Google Pay developer pages, Medium, Rest of World. Not verified: any claim about the UPI PIN screen or NPCI's published UX or branding rules; I know of none from a page I read.
