# Design for the next billion users
What it is: the practice of designing for people who come online on cheap phones, slow or costly data, shared devices, several languages and, for some, little reading skill. It draws on Google's Next Billion Users research, Jan Chipchase's field work, M-Pesa, feature phones and KaiOS. Where: India, Kenya, Uganda, Indonesia, Brazil, South Asia and similar markets, 2002 to now. Why it matters for screen UI: it shows which "default" design assumptions (fast data, one user, one phone, text, minimal style) are local habits, not laws.

Contents: What it is, History, What they believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.

## What it is
- A set of constraints that appear together: data costs money, networks drop, phones are small and low-spec, phones are shared, many people read little or in a second language, and many do not use cards or banks [1][2][5][6].
- Not one market. Google's field researcher stresses that a first-time user in rural India has needs unlike a Los Angeles technophile, and says to go and ask in person [1].
- Many of the figures below are from 2007 to about 2018. Phones, prices and networks have changed. Treat them as patterns to check, not facts to quote (see Tensions).

## History
- 2002: researchers at Gamos and the Commonwealth Telecommunications Organisation found people in Uganda, Botswana and Ghana using airtime as money. This led to M-Pesa [10].
- 2005 to 2007: M-Pesa pilot in Kenya (Oct 2005), full launch in March 2007 by Vodafone and Safaricom. The first plan was loan repayment for a microfinance partner. Users did other things, so the team re-aimed at sending money home and paying for goods [10].
- About 2007: Jan Chipchase, then at Nokia, gave his TED talk on how people in India, China, Uganda and elsewhere use phones. He said about three billion people would have cellular service by the end of that year, and that the next billion would take about two more years [6].
- 2017 to 2018: Google's Next Billion Users team published nine design points, offline rules, global accessibility advice and a shared-phone privacy study [1][2][3][7]. (Exact dates unverified; the sources are undated or partly dated.)
- 2017: KaiOS launched for feature phones, forked from Firefox OS. The JioPhone (KaiOS, 4G) was announced July 2017 and shipped Aug 2017. Google invested $22 million in KaiOS in June 2018 [12].
- 2017 to 2019: companies reported large gains from light web apps in India and Indonesia (Flipkart Lite, Twitter Lite, Tokopedia) [13].

## What they believed
1. Internet access is not guaranteed. Design for slow, broken or no connection. Ask: can the product work with no internet at all? [1][2]
2. Data is money. Prepaid data may be the main cost. People switch data off to save it, and an app can cost as much as a meal. Respect the data budget and show what you spend [1][2][5].
3. Phones are small and old. Many cost $40 to $60 and carry 512 MB of memory. Support them [1][5].
4. Language is more than translation. Many places have several languages. Some users cannot read or write. Cut text entry and use pictures and sound [1][3][6][9].
5. Phones and accounts are shared. "One account, one user" is a Western default. In South Asia many women share phones and also get checked by family. They use deletes, locks and private modes [7].
6. Social ties are the main use. Social media is "the internet" for many people. Trust comes by word of mouth and by a person in the room [1].
7. Cash and mobile money matter more than cards. Cash on delivery is popular. Less than 2% of Indians had a credit card (as stated in the essay, about 2017) [1].
8. Do not make one's own taste the standard. The essay on next-billion users warns that minimal Western styles can fail in busy, colourful places [1].
9. The street will innovate around your design. Build for base needs and learn from how people hack them. Chipchase calls this "street-up innovation" [6].
10. Go and see. Chipchase looks in bags and pockets and follows people with cameras "like stalking with permission". Google's researchers talk with locals "over tea" [1][6].

## How they worked
- Field studies in homes, markets and stations, with local partners, native-speaker interviewers and paper forms when devices fail [1][4].
- Chipchase's method: ask what people carry, then what they use. The answer (keys, money, phone) points to survival needs. Then watch how they remember, delegate and share [6].
- Cognitive think-alouds on a survey with 2 to 3 people before launch. Test words with local-language experts, since "you" may mean the whole household [4].
- Match survey method to the people: online for connected users, face to face for shopkeepers on feature phones, phone or SMS for short closed questions [4].
- Google Station (free Wi-Fi in 100 Indian train stations, as stated): the team added on-site agents to leverage person-to-person trust, and added a line before the phone number field, "Your number is safe with us" [1].
- Sambasivan and colleagues ran a qualitative study in India, Pakistan and Bangladesh on how women manage privacy on shared phones [7].
- NN/g measured before and after a rewrite for low literacy users with 50 people [8].

## What they refused
- Assume fast, cheap data. Design that needs 3G or Wi-Fi is wrong for much of the world [1][2][5].
- Assume a bank account or card [1].
- Assume the phone is private. Sambasivan: "One account, one user" is the default model, and it fails when sharing is a cultural norm [7].
- Hide offline state. The Google guide wants an offline pin and a "cloud off" icon with a text label [2].
- Make the user choose between a download and a bill. Show file size next to every download button [2].
- Dense text, scrolling and menu hunts for low-literacy users, who "plow" word by word [8].
- Treat users with disabilities as a rare edge. Google says an estimated 80% of people with disabilities live in emerging markets (as stated) [3].
- Treat the people as a niche. Chipchase: a "big idea" now must "embrace everyone on the planet" [6].

## Decisions to study
- M-Pesa: money moves by SIM menu or USSD on cheap phones, with a PIN, through shops that act as agents. It started as a loan tool and was re-aimed once users showed what they wanted. A 5% airtime discount helped agents and users start. Safaricom used SIM toolkit menus. Vodacom in Tanzania mostly used USSD. It grew to about 17 million accounts in Kenya by 2012. Fees on small withdrawals were around 10% [10]. Lessons: build on an existing street habit; trust comes from agents; no smartphone needed.
- Chipchase's Uganda "sente" story: a worker in the capital buys a prepaid airtime card, reads the number to a village kiosk operator, who tops up their phone and pays out cash minus a commission. Anyone with a phone becomes an ATM. Lesson: local people built a bank before any bank came [6].
- YouTube Go and "offline nearby sharing": videos pass phone to phone with no data. Hike messenger can hide chats and open them later with a password, which suits shared phones [1].
- Flipkart Lite (a light web app): 63% of users arrived over 2G. It used 3x less data than the native app and raised time on site from 70 seconds to 3.5 minutes. Conversion rose 70% for users who added it to their home screen (company-reported) [13].
- Twitter Lite: under 3% of the storage of the Android app; image data cut by up to 70% as you scroll; pages per session up 65%; Tweets sent up 75% (company-reported) [13].
- Text-free interfaces (Medhi and others): replace text with photos, drawings and audio. Most low-literacy phone users know number pads, so digits are fine. An icon-based design beat speech-based in multi-language countries, in one review [9].
- Google Station sign-in: before asking a phone number, state it is safe, since a woman's photo had been misused in a local case [1].

## Techniques and numbers
- Data: in the essay's words, in "about 95 percent of emerging markets" people use prepaid data, and many can afford only 250 MB a month. Uganda: internet cost about 11% of monthly spending. Data plans can reach more than 10% of income [1][2][5].
- Phones: $40 to $60, 512 MB memory (essay). Test layouts at 480 by 800 and screens under 4 inches. Scale from 4" to 7" [1][3].
- Touch targets: Google's global accessibility advice says 48 by 48 dp is the minimum. Use large text by default. Test in portrait and landscape, since cracked screens can have dead zones [3].
- Contrast: 4.5:1 for normal text, 3:1 for large text. Test in direct sun and with a dimmed screen [3].
- Do not rely on colour alone. Red does not mean "alert" everywhere [3].
- Build for billions (Android docs): over half of users may meet your app over 2G (statement in the docs, undated). Cache and queue: show local data first, queue sends and run them when the network returns. Do not tell the user the network is lost unless the task needs it. Serve WebP, request images at the size needed, use low-res placeholders [5].
- Updates: update over Wi-Fi by default, and let the user control data use [1][5].
- App weight: use vector icons, WebP photos, split builds by density, remove unused code [5].
- Speed on cheap devices: aim for 60 frames a second (about 16 ms per frame). Cut or drop animation on low-cost devices. Show a placeholder UI during launch. Give touch feedback on every touchable item [5].
- Offline UI: offline pin icon plus the word "offline" for downloaded content. "Cloud off" plus "no internet" text when disconnected. Download icon with the word "download" and the file size. A delete action that shows space saved. Progress in seconds, with pause and cancel. A tab for offline files on the home screen [2].
- Language: India has 22 languages with over a million speakers each (essay). Allow space for text growth. Show dates and numbers in the local format [1][5].
- Low literacy: text at about a 6th grade level on key pages, one column, a linear menu, no moving text, search that tolerates spelling errors, main point on top. The NN/g test with 50 people showed task success for lower-literacy users from 46% to 82% and task time from 22.3 to 9.5 minutes after a rewrite (US, health content) [8].
- USSD: messages up to 182 characters, held as a live session, not store-and-forward. Fast, but menu-only and text-only [11].
- KaiOS: keypad phones, HTML5 web apps on the Gecko engine, runs on 256 MB of memory, 88 languages, KaiStore. JioPhone: 512 MB RAM, 4 GB storage [12].
- Shared-phone design hints: improve discovery of privacy controls, offer content hiding, plan for several users, and use visible delete affordances such as an X [7].
- Survey words: "scratching" means buffering in East Africa. "Netpack" means mobile data in India [4].

## Rules for screen UI (Loupe's reading)
1. Make the core task work offline and queue the rest. Check: switch on airplane mode and complete the main task. Changes sync later.
2. Show the cost of data. Check: each download or video shows its size before the tap. Updates default to Wi-Fi.
3. Budget for a weak phone. Check: the app runs at 480 by 800, under 4 inches, with 512 MB. The first screen shows in a few seconds on 2G or on a throttled network.
4. Pair every icon with a word, and cut typing. Check: no icon-only navigation. Each form can be done with taps and defaults.
5. Write at a low reading level and use one column. Check: the main page reads at about grade 6 to 8, with no moving text.
6. Make targets at least 48 dp, with whole rows tappable, and work in both orientations. Check: the app is usable on a cracked-screen phone with a dead zone.
7. Contrast at least 4.5:1, tested in sun. Check: a photo of the phone outdoors still shows labels and states.
8. Do not assume one user per phone. Check: a second person can use the phone without seeing the first person's private items. Private mode and delete are easy to find.
9. Do not rely on cards. Check: payment has cash on delivery, mobile money or local wallets where they are the norm.
10. Say who has your data before you ask for it. Check: the phone-number step states, in plain words, how the number is used.
11. Test with local people, local language experts and local words. Check: the team has talked to at least five real users in the target place, in their language, before release.
12. Test your visual style in the place. Check: show the design to local users and ask how it looks. If dense and colourful wins, change the density, not the hierarchy.

## Tensions
- Calm, minimal style versus local taste. Google's researcher heard "I don't like the way it looks" about a white, muted app. UC Browser, with a dense, feature-heavy design, was popular in India [1]. This challenges the Rams and Ive defaults. The honest rule: minimal is a result of removing what is not needed, not a look to add. In a busy market the right "less" may still be dense.
- "Constraints help" (Wroblewski) versus "constraints hurt" (the people who live with them). A designer can choose a small screen as a discipline. A user may have no choice [1].
- Voice-first is widely said to suit low-literacy users. In the reviews I read, icons beat speech where many dialects exist, because speech needs a language and accent match [9]. Voice-first remains thin in this file.
- Old data, big claims. Chipchase's figures are from about 2007. The 250 MB and 95% numbers are about 2017. Wikipedia notes M-Pesa's poverty-reduction claims were contested in a 2019 paper [10]. The Android doc's "over half on 2G" is undated.
- Western safety defaults can harm. Hiding a chat suits a shared phone, but it can also help a person hide things from family or an abuser. Sambasivan notes participants held mixed views on monitoring [7].
- Digital public infrastructure (06-public-service) and M-Pesa both succeeded by fitting what people already did, not by a new interface. See digital-public-infrastructure.md.
- Gestures and touch rules in the rest of this folder assume a modern touchscreen. KaiOS phones use keys, so many touch rules do not apply there (general knowledge: D-pad and soft keys; no source fetched).

## Go deeper
- Google Design, "Connectivity, Culture, and Credit: Nine ways designers can be more empathic and effective when creating products for emerging markets": https://design.google/library/connectivity-culture-and-credit . The best short brief.
- Google Design, "Design for Offline": https://design.google/library/offline-design . Patterns with icons and labels.
- Google Design, "Designing for Global Accessibility" (3 parts): https://design.google/library/designing-global-accessibility-part-2 . Practical tests and numbers.
- Jan Chipchase TED talk transcript, "The anthropology of mobile phones": https://www.ted.com/talks/jan_chipchase_the_anthropology_of_mobile_phones/transcript . Field research in plain words.
- Sambasivan et al., "Privacy is not for me, it's for those rich women" (SOUPS 2018): https://www.usenix.org/system/files/conference/soups2018/soups2018-sambasivan.pdf . The best study of shared phones.
- Android, Build for Billions: https://developer.android.com/docs/quality-guidelines/build-for-billions . Concrete engineering rules.
- Chipchase's book "Hidden in Plain Sight" (2013) and the Medhi, Sagar and Toyama paper on text-free UIs (ITID 2007) are the best next reads. I could not open either (unverified).

## Sources
1. https://design.google/library/connectivity-culture-and-credit . Google Next Billion Users field researcher. Primary (practitioner). Read in full. Undated.
2. https://design.google/library/offline-design . Google designers Simpson and Yousefi. Primary. Read.
3. https://design.google/library/designing-global-accessibility-part-1 , -part-2 and -part-iii . Weber and Sambasivan. Primary. Read all three.
4. https://design.google/library/connecting-with-a-global-audience-survey-methods . Google. Primary. Read the first half.
5. https://developer.android.com/docs/quality-guidelines/build-for-billions (index, /connectivity, /data-cost, /device-capacity, /ui). Google. Primary. Read most of connectivity and UI; skimmed data-cost and device-capacity.
6. https://www.ted.com/talks/jan_chipchase_the_anthropology_of_mobile_phones/transcript . Chipchase, TED. Primary. Read in full (via the page's embedded transcript).
7. https://www.usenix.org/system/files/conference/soups2018/soups2018-sambasivan.pdf . Sambasivan et al., SOUPS 2018. Primary (paper). Read the abstract, intro and discussion (text extracted by script, so some errors).
8. https://www.nngroup.com/articles/writing-for-lower-literacy-users/ . NN/g (Nielsen). Primary research. Read in full. The data is from the US.
9. https://thesai.org/Downloads/Volume7No8/Paper_25-Influence_of_Adopting_a_Text_Free_User_Interface.pdf . Alduhailan and Alshamari, IJACSA 2016. Secondary (it reviews Medhi and others). Read the background section (text extracted by script).
10. https://en.wikipedia.org/wiki/M-Pesa . Secondary. Read.
11. https://en.wikipedia.org/wiki/Unstructured_Supplementary_Service_Data . Secondary. Read the summary.
12. https://en.wikipedia.org/wiki/KaiOS and https://en.wikipedia.org/wiki/Jio_Phone . Secondary. Read.
13. https://web.dev/case-studies/flipkart , /twitter , /tokopedia . Google web.dev case studies. Primary, company-reported. Read.
