Contents: What it is, History, Life and influences, What they believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.
# Chinese design thought: Allen Zhang and WeChat, liu bai (leaving white), Chinese type on screens
Who: Zhang Xiaolong (Allen Zhang), maker of Foxmail and head of WeChat at Tencent. Also the old Chinese idea of useful emptiness (Dao De Jing, ch. 11) and painters' liu bai. Where: Guangzhou, China, 2005 to now (Zhang); about 4th century BC to now (Dao De Jing); China and the Han-script world (type). Why they matter for screen UI: WeChat is one of the most used apps on earth and its design rules are published. Liu bai gives a name to empty space as an active part of a layout. Han type has rules for the grid, spacing and emphasis that differ from Latin.

Note on evidence: medium for the WeChat guidelines (primary, read in full), thin for Zhang's own words (I read a Tencent case study and a news profile, not the Open Class talks). The phrase "use and leave" is not in any page I read: it is unverified. Liu bai rests on the Dao De Jing text and general knowledge of painting.

## What it is
- WeChat is a chat app that became a platform: payments, small apps ("Mini Programs"), public accounts, a feed called Moments.
- Its official design guide for Mini Programs sets four principles: Friendliness and Politeness, Clarity and Precision, Convenience and Elegance, Consistency and Stability [1].
- Liu bai (留白, "leave white") is the practice in painting and layout of leaving a part of the surface empty on purpose, so that the empty part works.
- Chinese type on screens means the rules for Han characters: a square frame, even spacing, four type styles, emphasis by dots rather than italics, and rules for where punctuation may fall [4].

## History
- Dao De Jing, chapter 11, on the use of emptiness [3]. (Date, about 4th century BC: unverified.)
- c. 550: Xie He lists six principles of painting [6]. (Detail from a secondary Wikipedia page.)
- 1990s: Zhang writes Foxmail alone. It had 2 million users in 4 years, when Tencent had 100,000 [5]. He refused ads in it [5].
- Mar 2005: Tencent buys Foxmail. Zhang's team (about 20 people) moves in [2]. QQ Mail becomes the top mail product in China by Mar 2008 [2].
- 19 Nov 2010: WeChat project starts, mostly from the mail team [2].
- 21 Jan 2011: WeChat 1.0 on iOS. Growth stays slow for months [2].
- 10 May 2011: version 2.0 adds voice. 3 Aug 2011: 2.5 adds Nearby People. 1 Oct 2011: 3.0 adds Shake and Drift Bottle [2].
- 19 Apr 2012: version 4.0 adds Moments [2]. 29 Mar 2012: 100 million users in 433 days [2].
- 9 Jan 2017: Mini Programs launch at the Open Class Pro event. Zhang also posted "2007.1.9" in Moments that day, a nod to the date of the first iPhone keynote (zh Wikipedia) [7].
- 4 Nov 2026 (draft): W3C's "Requirements for Chinese Text Layout" (clreq) is a Group Note [4].

## Life and influences
- Zhang is a programmer first. He wrote Foxmail as a solo author and added a language pack so fans could translate it into a dozen languages [5].
- He is reported as an Apple fan with two hobbies, weekly tennis and late-night music [5].
- The 2016 People's China City News profile (secondary, uses a flattering tone) says he was a "protective" maker who would not let business plans touch the experience, and would say "add it after I leave Tencent" [5].
- WeChat grew from the mail team, not a social-network team. Their design creed was "less is more" and extreme care for user experience [2].
- The profile and Wikipedia both say he gave very long internal talks (one reportedly 8 hours 20 minutes, 178 slides, July 2012) [5][7]. I did not read the talks.

## What they believed
- Zhang: a feature must work for every user or it is not the target. He dropped a phone-bump contact swap because it was niche [2].
- Zhang: the core of Shake is "the simplest, most natural action", which meets an instinct and links people. Competitors copied it with changes but each change added something and lost the core [2].
- Zhang to the CEO, Pony Ma, who asked for more depth: it is already the simplest; adding anything would subtract [2].
- The company line in the guide: respect the user's right to information and to act. A friendly, efficient, consistent experience wins for both user and provider [1].
- Zhang is said to worry that users spend long hours in the app and to want them to leave sooner [5]. This fits the well-known phrase "use and leave" (用完即走), which I did not find in any page I read (unverified).
- Dao De Jing 11: thirty spokes meet in a hub, and the empty hole is what makes the cart useful. Clay is shaped into a vessel, and the empty space makes it useful. Doors and windows are cut for a room, and the space makes it useful. "What we make is the benefit; what is empty is the use" [3].
- Painters: the unpainted part (sky, water, mist) is part of the image. Ma Yuan's "one-corner" compositions are the usual example (unverified: not read).
- Type: a Han character sits in a square frame, and every character takes the same space, so text is even, not rhythmic like Latin [4].

## How they worked
- Zhang's WeChat team put out a version every few weeks and chose one growth point per version (voice, Nearby, Shake, Moments) [2].
- For Shake the team designed the screen, sound and animation up front, then checked [2].
- Moments took 3 to 4 months and more than 20 UI versions. The UI mock-ups "ran from A to Z and beyond" [2].
- The team met at night, often at 3 or 4 am; they planned the 100-million-user event over a midnight meal [2].
- They thought about context, "what time, what place, what person" uses a feature [2].
- The guide is a short set of rules plus a control library (WeUI) so developers copy standard parts [1].

## What they refused
- Ads in Foxmail [5].
- A big commercial push at the cost of experience. Zhang held the line even with senior managers [5].
- Spam. Public accounts could send only 1 message per day (3 for verified accounts) [5]. The profile quotes a post by Zhang: "From now on, WeChat is quiet" [5].
- Direct reading of public-account pages from outside; the team put a middle page in the way [5].
- A "go-to-the-prize" launch for 100 million users: the team would not give away iPads and made a QR-code event that tells you your sign-up number [2].
- Loud toasts for errors. Success toasts vanish after 1.5 seconds, but errors must be clear and stay [1].

## Decisions to study
- Voice with a proximity sensor. Phone far from the ear: speaker. Phone at the ear: earpiece. Why: it fits the real situation of a meeting [2]. Voice, in the words of staff, "kept WeChat alive" in 2011 [2].
- Shake. A single physical action finds a stranger at the same moment [2].
- Moments, built on the address book, with no strangers [2].
- Mini Programs: small apps in the chat, no install. The guide says nav should "tell users where they are, where they can go, how to return" [1].
- One tab bar per page, 2 to 5 tabs, 4 best [1].
- Loading: local feedback first; modal loading only with care; cancel for long loads [1].
- Form errors: show the reason at the top and at the field [1].
- Reduce typing: use camera, location API, choices, search history [1].
- Public account limits (1 per day) [5].

## Techniques and numbers
- Touch target: about 7 to 9 mm physical size, whatever the pixels [1].
- Tabs: minimum 2, maximum 5, advised no more than 4; one tab bar per page [1].
- Toast: vanishes after 1.5 seconds. Not for errors [1].
- Font sizes: 22, 17, 15, 14, 12 pt, following the system font [1].
- Growth: 100 million users in 433 days [2].
- Moments: 3 to 4 months, 20+ UI versions [2].
- Public accounts: 1 broadcast per day (3 if verified) [5].
- Han text: character frame is a 1:1 square; Han-Latin gap is about 1/4 em (it may be expanded up to 1/2 em; some styles fix the gap at 1/4) [4].
- Four type styles: Song (serif), Kai (brush), Hei (sans), Fangsong [4].
- Emphasis uses dots beside the character, not italics [4]. (That synthetic slant on Han is a bad idea is general knowledge: unverified.)
- Line gap: at least half the font size where marks sit between lines [4].
- Punctuation placement differs by region: mainland China puts marks in the lower-left corner of the frame; Taiwan and Hong Kong often centre them [4].
- Line-break rules: some marks may not start a line, some may not end one [4].
- Open fonts: Source Han Sans (Adobe and Google, 2014; the same design as Noto Sans CJK; SIL Open Font License) [8]. See also 10-screen-type/non-latin-type.md.

## Rules for screen UI (Loupe's reading)
1. Put the empty part into the design as a part. Check: each screen has a named area of empty space, and it is not filled by a late request without a design review.
2. Make the core action as simple and natural as a physical move. Check: the main task takes one gesture or one tap, and a new user does it without help.
3. Fight additions that dilute the core. Check: each new feature must pass "does it work for every user?" and "does it remove or add to the core action?"
4. Cap broadcast. Check: a sender cannot send more than N messages a day to a user, and N is set low (1 is the WeChat example).
5. Give local feedback first. Check: a slow section shows its own loading state, and the whole screen is not blocked for a part-page load.
6. Keep success toasts short and errors clear. Check: success toasts last about 1.5 seconds; error text stays until the user acts and says what to do.
7. Limit tab bars. Check: 2 to 4 tabs, one bar per page.
8. Size touch by physical size. Check: targets are 7 to 9 mm on the real device, not only a pixel count.
9. Reduce typing. Check: for each form field, a camera, a location, a choice list or a history item is offered before the keyboard.
10. For Han text, use the square grid. Check: Han and Latin runs have 1/4 em gaps (or an inserted automatic gap); emphasis is dots or weight, not slant.
11. Pick the Han style by role. Check: each text role (body, title, quote) has one named style from Song, Hei, Kai or Fangsong, and the choice is tested at the smallest size on a real screen.
12. Check punctuation by region. Check: the app ships region-specific punctuation (mainland, Taiwan, Hong Kong) and not one default.

## Tensions
- "Use and leave" vs. the business of WeChat: it holds payments, feed, games and news; the product is not light. Zhang himself got blame for bloat (zh Wikipedia, secondary) [7].
- A high number of features sits against the faith in "the simplest, most natural action". The Mini Program platform made WeChat an operating system.
- Liu bai from painting is a mood, not a measured rule. In dense Chinese interfaces (super apps), a crowded look is common and often liked. Do not assume Chinese users want empty screens.
- The Dao De Jing's usefulness of the empty is used here as an analogy for UI. The authors did not write about screens.
- The profile of Zhang is flattering and from one newspaper; the Tencent case study is an internal-style PR text.
- Guides from WeChat reflect WeChat's platform interests (consistency of the WeChat look, official menu).

## Go deeper
- WeChat Mini Program design guide (English): https://developers.weixin.qq.com/miniprogram/en/design/
- W3C, Requirements for Chinese Text Layout: https://www.w3.org/TR/clreq/
- Dao De Jing, chapter 11 (Wikisource): https://en.wikisource.org/wiki/Translation:Tao_Te_Ching
- Tencent case study of WeChat's first 433 days (Chinese): https://tech.163.com/14/0228/14/9M67OQ9100094ODU.html
- Allen Zhang's WeChat Open Class talks (Chinese video and transcripts; not read).
- Wikipedia, "Source Han Sans": https://en.wikipedia.org/wiki/Source_Han_Sans

## Sources
1. WeChat, Mini Program Design Guidelines (English), https://developers.weixin.qq.com/miniprogram/en/design/ . Primary. Read in full.
2. NetEase Tech, reprint of Tencent's WeChat case study, 28 Feb 2014 (Chinese), https://tech.163.com/14/0228/14/9M67OQ9100094ODU.html . Secondary (company case study with Zhang quotes). Read in full.
3. Dao De Jing ch. 11, Wikisource (Wang Bi text, https://zh.wikisource.org/wiki/%E9%81%93%E5%BE%B7%E7%B6%93_(%E7%8E%8B%E5%BC%BC%E6%9C%AC)) and an English translation (https://en.wikisource.org/wiki/Translation:Tao_Te_Ching). Primary, public domain.
4. W3C, Requirements for Chinese Text Layout (clreq), https://www.w3.org/TR/clreq/ . Primary (standards note). Read in parts.
5. People's China City News, profile of Zhang Xiaolong (Chinese), 2 May 2016, http://paper.people.com.cn/zgcsb/html/2016-05/02/content_1676667.htm . Secondary. Read.
6. English Wikipedia, "Six principles of Chinese painting" and "Negative space". Secondary. Skimmed.
7. English and Chinese Wikipedia, "Allen Zhang" and "WeChat Mini Program". Secondary. Read in part.
8. English Wikipedia, "Source Han Sans". Secondary.
Unverified: "use and leave" (用完即走) as Zhang's phrase; Ma Yuan's one-corner style; that slanting Han text is poor practice; the 8-hour talk detail beyond the news report.
