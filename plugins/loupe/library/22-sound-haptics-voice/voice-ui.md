# Voice user interfaces
What it is: the design of products you talk to and that talk back. This file covers Cathy Pearl's Designing Voice User Interfaces, Google's conversation design guide (with James Giangola's six principles), the Alexa design guide, Apple's Siri guidance, and the NN/g user studies. Where: United States, 2000s to now. Why it matters for screen UI: voice is a linear, time-bound channel. Its rules (brief, relevant, one question at a time, confirm by risk) show what to cut in any interface, and voice often sits beside a screen.

Contents: History, What they believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.

## History
- Phone IVR menus ("press 1 for sales") came first. Designers later called teaching users commands a "vestige of touchtone" [8].
- James Giangola and others at Google and earlier firms built a conversation-first approach with linguistics (Grice, End-Focus). Giangola co-wrote Voice User Interface Design (Cohen, Giangola, Balogh) [8].
- Cathy Pearl has designed VUIs for over 20 years: NASA helicopter-pilot simulators, a virtual nurse at Sensely, five years on Google Assistant, two on Bard and Gemini, and now Apple. Her O'Reilly book appeared in December 2016 [9][10].
- Alexa and the Echo (2014) made the home voice device mainstream. Pearl argues the Echo was better than Siri because voice was its sole purpose [9] (the Echo date is from memory, unverified).
- Google's "Conversational Actions" were shut down on 13 June 2023, but the conversation design pages remain online under CC BY 4.0 [1].
- NN/g tested Alexa, Google Assistant and Siri in 2018 with 17 frequent users and found usability "grossly inferior" to the promise [11].

## What they believed
- Conversation is the oldest interface we know. The more a UI leans on it, the less users must be taught [1].
- Do not port a GUI to voice. Start from the flow of the conversation. "The logic that works for a graphical interface is almost never going to work as-is" [1].
- Both sides cooperate (Grice's maxims: quality, quantity, relevance, manner). Users often give more than asked. Design for that, not against it [2][8].
- Speech is linear and fleeting. Irrelevant words cost the listener's short-term memory, and no one can skim [8].
- Every voice has a persona, planned or not. Plain, unplanned voices score "boring" [8].
- Never leave a voice persona to chance. Without one, each writer follows a personal style and the product sounds disjointed [1].
- Voice is "voice-first, but not voice-only". A screen should help and never become the app [7].
- Confirm in proportion to risk. Spoken actions vanish and are hard to undo [4][7].
- Voice is best when hands or eyes are busy, tasks repeat, and answers are brief. It is poor for dense choice or private data [5][7][11].

## How they worked
- They write sample dialogs first, as plain talk, before any flow chart or code. Role-play them aloud [2][6]. Hear every prompt in text-to-speech, because writing slips into essay style [6].
- They begin with a screenless version so the conversation holds, and only later move parts to cards, chips and visuals [6].
- They test with Wizard of Oz: a friend plays the user and the designer plays the system, using recorded audio. Do it before writing code [6].
- Their two deliverables are a set of sample dialogs and a conversation flow diagram [6].
- They use the 80/20 rule. 80 percent of users take 20 percent of paths, so polish those first [6].
- Pearl's craft is slot filling and dialog management. A pizza app accepts "a large pepperoni, please" and asks only for what is missing. It also handles "I wanna order some pizzas" step by step [9].
- Alexa's team checks each prompt against a five-principle checklist (natural, brief, contextual, multimodal, trustworthy) [7].
- They tune word choice with data: Google Trends and Google Books Ngram for which term people use [2].

## What they refused
- "To check your balance, say 'balance'". They call it touchtone thinking, and they say "if you have to explain a command, something's wrong" [7][8].
- Long, repeated prompts. A reprompt must not be the same words again [3].
- Assuming the user is wrong. "No Match" means the system did not understand, not that the user erred [3].
- Technical words such as "invalid", "transaction", "matching events". If you would not say it, the persona should not [2].
- Naming the user's emotion ("You're feeling sad"). Pearl says to steer the dialog quietly instead [9].
- Silently guessing when the request is ambiguous. In Pearl's test, all seven assistants picked a Springfield without asking, and they chose different places (one was in Australia) [9].
- Reading dense data aloud. Send phone numbers and similar items to a card [7].
- Pushing ads, upsells or marketing into Siri responses [12].

## Decisions to study
- Springfield test (Pearl). Seven assistants, none asked, and the places ranged from Oregon to Missouri to Australia (one never said which state). A short "Springfield... in which state?" would have fixed all of them [9]. Lesson: disambiguate when guessing is costly.
- "Both." A user answers "both" when asked "map or phone number?". The better reply is "OK, I'll give you a map first and then the phone number" [9]. Lesson: take the user's lead, and adapt the flow.
- Rapid reprompt (Google). First failure: apology plus a short question. Second failure: examples, because they give a model of what to say. Last: end gracefully [3]. Lesson: escalate in small steps.
- MyCapital skill (Alexa). The first visit explains and links an account. Later visits skip it and go straight to the balance. A zero balance gets "Congratulations! Want to check your credit score?" [7]. Lesson: taper messages with experience.
- Seattle trivia (Alexa). A 3-turn start was cut to 2 by dropping a "Ready to start?" turn [7]. Lesson: cut turns, not just words.
- Siri versus Echo timers (via NN/g and Pearl). Alexa sets a second timer. Siri asks to change the first [9]. Lesson: a narrow device can fit its task better than a general one.
- Cut off by pauses (NN/g). Assistants cut users off when they paused to find a word. People called the assistant "rude" [11]. Lesson: end-of-turn detection is a UX problem, not just an audio one.

## Techniques and numbers
- Human turn gap: about 200 ms between turns. A turn lasts about 2 s. Retrieving words takes about 600 ms, so people plan their reply before the other finishes [2]. Stivers et al. (2009) found this holds across 10 languages, within about 250 ms of the mean [13].
- Giangola's six principles: give the VUI a personality, move the conversation forward, be brief and relevant, leverage context, direct focus by word order and stress (old information first, new information last), and do not teach commands [8].
- End-focus: put the known item first and the new item last and stressed ("June has 30 days" fits the new fact at the end) [8].
- Alexa checklist for brief: one or two breaths per response, active voice, one to a few options, send hard-to-remember data to a card [7].
- Alexa checklist for natural: ask one leading question, never several, do not tell the user what to say, do not explain "help", "repeat" or "exit" [7].
- Google confirmation types: implicit confirmation of parameters (most common), implicit confirmation of actions, none for global commands such as "stop", explicit only when an action is hard to undo or the cost of error is high (delete, pay, send a message) [4].
- One-step correction: expect "No, 7 AM" in reply to a wrong guess [4].
- Variety: randomise frequent prompts. Do it first for those users hear most [2].
- Errors: three types: no input, no match, system error. Level 1 reprompt is short; level 2 adds options or examples; do not condescend [3].
- Fit test for voice (Google): users already talk about the task, short back-and-forth, many taps otherwise, hands or eyes busy, comfortable speaking about the topic [5]. Alexa adds: low information density, repeated task, simple or known choices [7].
- Dictation was the one voice job NN/g users loved. They avoided it for rare terms and disliked punctuation handling [11].
- Siri guidance: keep it brief, omit humour, offer a spoken and a visual response that can each stand alone, and use "Who should I send it to?" not "his or her name" [12].

## Rules for screen UI (Loupe's reading)
1. Decide first if voice fits. Check: the task is short, repeated, hands or eyes are busy, and choices are few. If not, the screen is the main path.
2. Write the dialog first and read it aloud. Check: a 60-second sample dialog exists, and a person has played it with you before any code.
3. One question per turn, and it ends in a question. Check: scan every prompt. Each ends in one question and has no list of more than three options.
4. Keep spoken output to one or two breaths. Check: read it aloud in under about 6 seconds (my rule of thumb, from "one or two breaths" [7]). Longer content goes to the screen.
5. Do not teach commands. Check: no prompt contains "say X to Y". Remove it and test again.
6. Fill slots from what the user gave. Check: if the user says size and topping together, the app does not ask again.
7. Confirm by risk. Check: low risk has implicit confirmation, and delete, pay or send has an explicit check with the exact content.
8. Disambiguate rather than guess. Check: for ambiguous input, the app asks a short question. A test with "Springfield"-type input never silently picks.
9. Escalate errors. Check: reprompt 1 is short (about 6 words or fewer, my number) with an apology. Reprompt 2 adds an example. Reprompt 3 ends or hands off.
10. Make every voice target also a screen target. Check: each voice command has a button or tap, and each important button has a spoken name.
11. Let the screen carry detail. Check: with a screen, the voice response can be shorter. Without one, it must stand alone.
12. Give the voice one persona. Check: a short written persona (3 to 5 adjectives) exists, and all prompts pass a "would this person say it" check.
13. Protect shared spaces. Check: sensitive data is never read aloud without confirming who is present or a PIN.

## Tensions
- Confirmation: Google says confirm implicitly and rarely. Alexa says confirm high-consequence actions explicitly. NN/g watched a mortgage skill recite every detail back, and users could not hold it in memory [7][11]. Resolve it by risk, and keep the read-back short.
- Giangola's "personality" rule conflicts with Apple's "avoid humour" and with the minimal, tool-like voice the user may want. For a calm product, a thin, neutral persona is a valid choice.
- Pearl's and Google's advice is for talk. A handlebar display used with a helmet needs very short phrases, and wind noise breaks recognition. This is my inference.
- NN/g (2018) says voice output has "inherently limited usability, except for simple information" [11]. Newer LLM assistants may change that, but my sources are older (unverified).
- Google's pages are from the Assistant era (shut down 2023). The linguistics holds, but the product facts may not.
- Voice-first (Alexa) versus screen-first (Siri) is a real split. NN/g argues for voice plus screen designed together [11].

## Go deeper
- Google Conversation Design guide, especially Learn about conversation, Errors, Confirmations. https://developers.google.com/assistant/conversation-design/welcome
- James Giangola, "Conversation Design: Speaking the Same Language". https://design.google/library/conversation-design-speaking-same-language
- Alexa Design Guide, Design principles. https://developer.amazon.com/en-US/alexa/alexa-haus/design-principles
- Pearl, Chapter 5 excerpt (UXmatters). https://www.uxmatters.com/mt/archives/2018/01/designing-voice-user-interfaces.php
- NN/g, Intelligent Assistants Have Poor Usability. https://www.nngroup.com/articles/intelligent-assistant-usability/
- Pearl's book itself (O'Reilly, 2016). It was not readable here (the O'Reilly pages were blocked), so read it through a library.

## Sources
1. Google, Conversation design: What is conversation design? https://developers.google.com/assistant/conversation-design/what-is-conversation-design. Official.
2. Google, Learn about conversation. https://developers.google.com/assistant/conversation-design/learn-about-conversation. Official.
3. Google, Errors. https://developers.google.com/assistant/conversation-design/errors. Official.
4. Google, Confirmations. https://developers.google.com/assistant/conversation-design/confirmations. Official.
5. Google, Is conversation the right fit? https://developers.google.com/assistant/conversation-design/is-conversation-the-right-fit. Official.
6. Google, Write sample dialogs; Test and iterate; Endings; Design for the long tail; Earcons. https://developers.google.com/assistant/conversation-design/write-sample-dialogs (and sibling pages). Official.
7. Amazon, Alexa Design Guide: design principles, Be brief, Be natural, Be contextual, Be multimodal, Be trustworthy. https://developer.amazon.com/en-US/alexa/alexa-haus/design-principles. Official.
8. James Giangola, "Conversation Design: Speaking the Same Language", Google Design. https://design.google/library/conversation-design-speaking-same-language. Primary (practitioner essay).
9. Cathy Pearl, Designing Voice User Interfaces, Chapter 5 excerpt, UXmatters, 8 Jan 2018. https://www.uxmatters.com/mt/archives/2018/01/designing-voice-user-interfaces.php. Primary (her words).
10. cathypearl.com (bio and book page); HBR, "Using Voice Interfaces to Make Products More Inclusive" (16 May 2019, abstract and bio only readable). https://www.cathypearl.com/ and https://hbr.org/2019/05/using-voice-interfaces-to-make-products-more-inclusive. Primary for the bio, thin for ideas.
11. Nielsen Norman Group, "Intelligent Assistants Have Poor Usability" (2018) and "Voice First: The Future of Interaction?". https://www.nngroup.com/articles/intelligent-assistant-usability/ and https://www.nngroup.com/articles/voice-first/. Secondary research reports.
12. Apple HIG, Siri. https://developer.apple.com/design/human-interface-guidelines/siri. Official.
13. Stivers et al., "Universals and cultural variation in turn-taking in conversation", PNAS 2009. https://www.ncbi.nlm.nih.gov/pmc/articles/PMC2705608/. Primary paper (abstract and intro read).
Unverified from general knowledge: the 2014 Echo date. The Giangola page only lists the book "Voice User Interface Design" (Cohen, Giangola, Balogh) and I did not read it.
