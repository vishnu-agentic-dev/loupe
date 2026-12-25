Contents: What it is, History, Life and influences, What they believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.
# Korean design: Hangul as a designed script, and Toss, Kakao, Naver
Who: King Sejong (r. 1418 to 1450) and the scholars of his court, who made Hangul; Toss (a Korean finance app) and its writing and design teams; Kakao (KakaoTalk); Naver (search, Nanum fonts). Where: Seoul, Korea, 1443 to now. Why they matter for screen UI: Hangul is a rare script made on purpose by named people with a stated goal (easy for everyone, fast to learn). It also maps well to keyboards and screens. Toss publishes the most detailed rules I found for words in a mobile app, including error messages and consent screens.

Note on evidence: medium for Hangul (secondary pages and the Old Korean preface, but not the Haerye text itself). Strong for Toss (three articles in full, in Korean, primary). Thin for Kakao and Naver (Wikipedia and one Naver font page).

## What it is
- Hangul (한글) is the Korean alphabet. Its letters are built from simple shapes, and letters are stacked into square syllable blocks [1][2].
- Hunminjeongeum ("the correct sounds for the instruction of the people") is the 1446 document that announced the script. Its explanation (the Haerye) was written by scholars led by Jeong Inji [2].
- Toss's writing system has five core values and eight principles, and a separate six-point error message checklist [4][5].
- Toss also made a consent screen for loans that works like a bank clerk who points at a paper [6].

## History
- 1418 to 1450: King Sejong reigns [1].
- Late 1443 or early 1444: the script is finished and announced. 1446 (9th month): the Hunminjeongeum is published. 9 October is Hangul Day [1][2].
- The Haerye text was lost, then found again in 1940 (the Kansong copy). It became a National Treasure in 1962 and was put on UNESCO's Memory of the World list in 1997 [2].
- Scholars of Chinese learning opposed it. Command of Chinese characters was a mark of rank, and the new script made reading easy for all [1].
- 1900s: the Hangul movement spreads use of the script [1].
- 2008: Naver starts to release Nanum fonts. Today the page lists about 150 fonts, all free, also for business use [7].
- Mar 2010: KakaoTalk launches. It reached about 90 percent of the Korean market [8].
- 2022 (15 Nov): Toss publishes its 8 writing principles [4].
- Toss error message and system articles [5][9]. The consent screen article is dated 4 Dec 2026 [6].
- Sep to Oct 2025: Kakao redesigns the friends tab with a feed, users protest, Kakao first says it will roll back, then says rollback is "technically impossible" (15 Oct 2025) [8].

## Life and influences
- Sejong is said to have made the script for people who could not write Chinese characters. In the preface (in translation) he says Korean sounds differ from Chinese, that common people cannot say what they feel in writing, that he is "distressed" by this, and that he has "newly designed twenty-eight letters" for everyone to use "at their ease" and "convenient for their daily use" [2][3].
- The court scholars wrote the Haerye explaining the design. This makes Hangul one of few scripts with a design document [2].
- Toss: the 2022 article was written by a Toss UX writer (named Kim Jayu on the page). The system started with 4 principles and grew to 8 as teams used them [4].
- The consent screen article was by a Toss Visual Designer (Han Dajeong) who worked with the loan product designer [6].
- Kakao and Naver: I read no staff accounts. Facts about them come from Wikipedia and Naver's font page.

## What they believed
- Sejong: a script should be learned easily. A wise person can learn it in a morning, and a slow person in ten days (a famous line, unverified: I did not read it in a page).
- Letters should follow the speech organs. Five base consonants copy the shape of the mouth at the moment of sound: ㄱ the root of the tongue blocking the upper palate, ㄴ the tongue touching the palate, ㅁ the mouth, ㅅ the teeth, ㅇ the throat [1].
- Related sounds get related shapes. Adding a stroke makes the sound "harsher" (ㄱ to ㅋ) [1].
- Vowels are built from three simple marks. The usual account is: a dot for heaven, a horizontal line for earth, a vertical line for human (unverified: the English page I read words this differently).
- Letters combine into blocks: initial, vowel and an optional final [1].
- Toss: all teams write with one standard. The five core values are Clear, Concise, Casual, Respect and Emotional [4].
- Toss: the best error is the one that does not occur. The role of an error message is to help the user take the next step (Navigating) [5].
- Toss: a conversion rate is not proof of understanding. A consent screen with about 90 percent conversion had users who did not read it [6].

## How they worked
- Hangul: a small group made a system, wrote why, and published the reasons. The design is close to a spec [2].
- Toss writing: a "pyramid" from abstract to concrete: core values, principles, guidelines, templates, and a system (tools in the product) [4].
- Toss grew the system by use: they removed rules that people already followed and added new ones when a gap showed (a single "weed cutting" rule split into three) [4].
- Toss errors: writers took one product each, rewrote every error message, cross-checked each other, then asked developers to apply them, in about 100 threads. Patterns appeared, so they made templates (for example, a maintenance dialog where only the bank name and time change), then a tool that inserts the text into components [9].
- Toss consent screen: the team started on paper, not on a phone frame. They scanned the loan document, laid out two columns, then used the phone frame as a camera moving over the paper [6].
- Toss tested with real users and found that nobody read the old screen [6].

## What they refused
- Sejong: the rule that only the learned could write [1][2].
- Toss: threats and fear. "Suggest over force": do not write "you lose out if you leave" on a screen that a user is about to leave. Offer the benefit instead [4].
- Toss: slang, memes and jargon. "Universal words" means all ages and fields understand them [4].
- Toss: filler words, filler sentences, and "empty screen" fillers. A sentence written because the screen looks empty should go [4].
- Toss: explaining everything the maker knows. Leave out what the user already knows [4].
- Toss: provider language in errors (for example, "unknown ID" for an expired ID card) and developer codes [5].
- Toss: negative wording ("you cannot") where a positive option exists ("you can do X") [5].
- Toss consent screen: closing animations that look good but add steps; a "tell me more" button where no extra text existed [6].
- Naver: charging for fonts. All Nanum fonts are free [7].

## Decisions to study
- One script made of parts: 14 basic consonants and 10 vowels give 24 basic letters (51 with the combined forms), and 11,172 precomposed blocks [1].
- Why blocks, not a line of letters: Hangul reads as square syllables, which sit well in the same grid as Han characters [1]. (The second half is my reading.)
- The Dubeolsik keyboard puts consonants on the left and vowels on the right, so typing alternates hands [1].
- Toss "Predictable hint": a button label should tell the user what the next screen is. A button "pay later elsewhere" opened a survey; that surprise is the fault [4].
- Toss "loan paid off" push: a message that congratulates the user. The writer found that when she paid off her own loan, the account just vanished, and saw that repayment is a reward moment [4].
- Toss toast vs dialog: a toast lasts 3 to 5 seconds, so it cannot carry long text; a loan that cannot be cancelled needs a dialog [5].
- Toss one-tap support: put a button in the error that opens support, so the user does not hunt for a phone number [5].
- Toss consent screen: the camera moves over the paper, important lines get a highlighter, and at the end the view pulls back to show the whole page. Result: more taps, but conversion rose 4.6 percentage points [6].
- Naver Maru Buri: a serif for screens, made over 4 years with feedback from more than 60,000 users (from 2018); supports 11,172 characters [7].
- Kakao friends tab feed (2025): a case of a big change that users disliked, and a rollback that was not possible [8].

## Techniques and numbers
- Hangul: 28 letters at the start (4 now unused, unverified), 24 basic today, 11,172 blocks, 1446 publish date [1][2].
- Hangul Day: 9 Oct. Memory of the World: 1997 [2].
- Toss: 5 core values, 8 principles, 6 error principles [4][5].
- Toss toast: 3 to 5 seconds [5].
- Toss consent: 90 percent old conversion; plus 4.6 points after the change; taps doubled (as the article states in summary form) [6].
- Toss error structure: situation, reason, fix [5].
- Toss tone: the polite-but-soft ending "~해요" (haeyo style) even for errors that are the company's fault; and "~할 수 있어요" (you can) in place of "~해야 해요" (you must) [5][9].
- Naver: 150 fonts, free for business use, since 2008 [7].
- Kakao: 90 percent market share; emoticon store since 2012 (unverified date from Wikipedia summary) [8].

## Rules for screen UI (Loupe's reading)
1. Put a hint in the label of what comes next. Check: for each button, a new user can state the next screen from the label alone.
2. Pull the weeds. Check: remove each word whose removal changes no meaning; then remove each sentence that repeats the title.
3. Write for the ear, one message per sentence. Check: read each line aloud; replace any word nobody says in daily speech; each sentence fits one breath.
4. Offer, do not threaten. Check: no screen uses "you will lose" as the only reason to stay or act.
5. Write errors in three parts. Check: each error says the situation, the reason (if it is safe to) and the fix.
6. Prevent first. Check: for each error, a note says why it could not be avoided by changing the flow.
7. Choose the container for the length. Check: toasts (3 to 5 seconds) carry only short lines; anything the user must read or act on goes in a dialog or in the page.
8. Make the fix one tap. Check: if the fix is "contact support", the error has a button that opens it in the app.
9. Frame limits as options. Check: error text uses "you can" lines and avoids "cannot" and "must" where a positive phrase is true.
10. Test comprehension, not conversion. Check: for each legal or consent screen, five users restate the main risks in their own words without looking.
11. Show where the user is in a long text. Check: a long document view keeps the whole page in view, marks the current part, and zooms out at the end.
12. For Korean text, ship a screen-tested font. Check: the font covers all 11,172 syllable blocks, or a fallback is set, and body text is tested at the smallest size on a low-end phone.

## Tensions
- Toss "Casual" voice is a taste choice. A bank may need a formal voice for some users; Toss's own value "Respect" is the balance. Some commenters under the article call it "Pangyo dialect" (English loan words), as a class marker [4].
- Hangul's "learn in a morning" claim is a famous story, not a measured fact. Linguists still debate whether it is a featural script (Sampson) or only partly so (DeFrancis) [1].
- Toss's consent change was a business win and a user win. The article is by the company and reports its own numbers.
- Toss's easy tone must not hide risk. The consent article itself says the "I understood" button works like a signature [6].
- Kakao's 2025 case shows that large share does not protect from a feed that users do not want. Data from Wikipedia only [8].
- Free fonts (Naver) help the web, but they come from one large firm and serve its brand.

## Go deeper
- Toss, "8 writing principles": https://toss.tech/article/8-writing-principles-of-toss
- Toss, "6 principles of good error messages": https://toss.tech/article/how-to-write-error-message
- Toss, "From guidelines to a system": https://toss.tech/article/introducing-toss-error-message-system
- Toss, consent screens: https://toss.tech/article/terms
- Toss, "What should the first UX writer do?": https://toss.tech/article/1st_uxwriter (fetched, not read in full)
- Hunminjeongeum Eonhaebon (Old Korean, Wikisource): https://ko.wikisource.org/wiki/%ED%9B%88%EB%AF%BC%EC%A0%95%EC%9D%8C_%EC%96%B8%ED%95%B4%EB%B3%B8
- Naver Hangul fonts: https://hangeul.naver.com/font
- Books on Hangul by Kim-Renaud and by Ledyard (not read).

## Sources
1. English Wikipedia, "Hangul", https://en.wikipedia.org/wiki/Hangul . Secondary. Read.
2. English Wikipedia, "Hunminjeongeum", https://en.wikipedia.org/wiki/Hunminjeongeum . Secondary. Read.
3. Wikisource (Korean), Hunminjeongeum Eonhaebon, link above. Primary (15th-century text), read the preface and letter list in part. Meaning taken through the English preface in [2].
4. Toss Tech, "토스의 8가지 라이팅 원칙들", 15 Nov 2022. Primary. Read in full.
5. Toss Tech, "좋은 에러 메시지를 만드는 6가지 원칙". Primary. Read in full.
6. Toss Tech, "그냥 넘기던 약관, 제대로 이해하게 만들 수 있을까?" by Han Dajeong, 4 Dec 2026, https://toss.tech/article/terms . Primary. Read in full.
7. Naver, Hangeul Hangeul Beautiful fonts, https://hangeul.naver.com/font . Primary. Read.
8. English Wikipedia, "KakaoTalk" and "Naver". Secondary. Read in part.
9. Toss Tech, "가이드라인을 시스템으로 만드는 법". Primary. Read in full.
Also seen, not read in detail: Pretendard on GitHub (header only), Cheonjiin keypad pages (empty).
Unverified: the vowel symbolism (heaven, earth, human); the "learn in a morning" line; Sejong's 28 letters including four now unused; Kakao emoticon store date.
