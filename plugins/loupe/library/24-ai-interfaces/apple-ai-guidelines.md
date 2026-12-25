# Apple HIG: machine learning and generative AI
Contents: What it is, History, What it believed, How the pages are built, What it refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.

What it is: two pages in Apple's Human Interface Guidelines. "Machine learning" covers features that learn from data: suggestions, recognition, personalised feeds. "Generative AI" covers features that create or change text, images and other content [1][2]. Where: Apple, Cupertino, USA. The ML page is older (exact date unverified). The generative page is recent: it names the Foundation Models framework, Apple Intelligence, Genmoji and Image Playground [2]. Why it matters for screen UI: this is the house style of the platform the user designs for. It is calm, plain and strict about control.

## History
- The ML page grew around Apple features that already learned from people: QuickType suggestions, Siri Suggestions, Face ID, Photos auto-crop and People, News topics, Apple Maps routes [1].
- It already treats "mistakes" as a design area with five tools: limitations, corrections, attribution, confidence, feedback [1].
- The generative page points back to the ML page for shared patterns (limitations, multiple options). It adds responsible design, transparency, privacy, hallucinations and latency [2].
- Apple's wider design lineage (Rams, Ive, Jobs, the HIG itself) is covered in the canon. Here the new part is how that taste is applied to uncertain output.

## What it believed
- Design the experience by teaching the app to interpret data. You cannot script a reaction for every static case [1].
- Five axes describe any ML feature: critical or complementary, private or public, proactive or reactive, visible or invisible, dynamic or static. Each changes how much accuracy people expect [1].
- The more central or sensitive the feature, the more reliability matters. A wrong health suggestion causes anxiety; a wrong music suggestion is minor [1].
- Proactive features get less patience, because people did not ask for them [1].
- People stay in control. Honor in-scope requests, let people dismiss, revert or retry, and say clearly when AI is used [2].
- Never trick someone into thinking AI content is human [2].
- Ask permission before using personal data. Prefer on-device models for privacy and speed. Minimise what goes to a server [2].
- Offer a non-AI fallback. Genmoji sits beside normal emoji; notification summaries sit beside the raw notifications [2].

## How the pages are built
- Plain bold-lead sentences, each one a rule. Short examples come from Apple's own apps. There are no numbers apart from a few concrete examples [1][2].
- Patterns are named so they can be reused in reviews: Explicit feedback, Implicit feedback, Calibration, Mistakes, Corrections, Multiple options, Confidence, Attribution, Limitations [1].

## What it refused
- Imprecise feedback labels like "dislike". They do not say what happens next [1].
- Asking for explicit feedback when implicit signals suffice [1].
- Repeating calibration. Ask once, early, and then learn from use [1].
- Using corrections as an excuse for poor results. "Never rely on corrections to make up for low-quality results" [1].
- Proactive suggestions below a confidence threshold. Better to show nothing than a poor guess [1].
- Statistical jargon in attributions, except where the topic is itself numeric (weather, sports, polls) [1].
- Emotional attributions. Say "Because you've read nonfiction", not "Because you love nonfiction" [1].
- Irreversible or destructive actions without confirmation, such as deleting photos or buying on someone's behalf [2].

## Decisions to study
- Feedback options named by consequence: "Suggest less pop music", "Suggest more thrillers", "Mute politics for a week" [1]. Each label states the effect and the scope.
- Photos auto-crop highlights the same controls the user would use by hand, so a correction uses familiar tools [1].
- Photos face grouping: high confidence shows results; lower confidence asks the user to confirm first [1]. Confidence changes the UI, not a number on screen.
- Apple Maps shows more than one route (no tolls, scenic, highways). Diverse options beat one "best" answer [1].
- Memoji tells people it works badly in the dark and suggests moving closer or adding light [1]. A limit becomes coaching.
- Image Playground answers a blocked request with "Unable to use that description" and then helps rewrite it [2]. Calm refusal plus a next step.
- Progress text during generation: not "Processing...", but "Finding substitutions for ingredients" or "Summarizing key themes from your notes" [2].

## Techniques and numbers
- Multiple options: prefer diverse ones; avoid too many (each costs thought); list the most likely first and select it by default; put them on one screen without scrolling; describe how they differ [1].
- Implicit feedback: use several signals, not one. View, share and add to album together do not prove "liked". Prioritise recent signals. Match the update cadence to the user's mental model (typing suggestions update live; songs should not churn) [1].
- Confidence: first check that values track real quality. Translate into familiar ideas ("Because you listen to pop"). If shown directly, use categories like "high chance" or "low chance", or advice such as "Consider waiting for a better price" [1].
- Calibration: ask for few things, infer the rest, show a goal and progress, help at once when stalled without blame, confirm success, allow cancel at any time, let people edit later [1].
- Limitations: tell people before use if rare but serious; show how to get good results with placeholder text; explain poor results; tell people when a limit is fixed [1].
- Guided corrections (pick from alternatives) take less effort than freeform ones (adjust yourself). Offer both where it makes sense [1].
- Generative inputs: show diverse example prompts. Scope what you ask a model to generate. Avoid asking for facts you cannot check [2].
- Generative outputs: place Edit, Undo, Retry, Adjust near the content. Acknowledge when a correction took effect. Offer alternate versions [2].
- Feedback on outputs: voluntary, in a clear spot that does not interrupt, thumbs up and down are enough [2].
- Design the model to be swappable behind the UI [2].

## Rules for screen UI (Loupe's reading)
1. Label the AI feature as AI, and never pass it as human. Check: every AI output has a visible source cue (badge, label or caption).
2. Place Edit, Undo and Retry beside every generated item. Check: from any result the user reaches undo in one tap.
3. Name every feedback option by its effect. Check: no label uses "like", "dislike" or "bad".
4. Apply a confidence floor to proactive output. Check: there is a defined threshold below which nothing shows.
5. Change presentation with confidence. Check: low confidence asks or offers options; high confidence just shows.
6. Offer 2 to 4 diverse options, most likely first. Check: all options fit on one screen without scroll, and each differs visibly from the others.
7. Keep attributions factual and short. Check: attribution text names an action ("Because you read X"), never a feeling or a percent.
8. Show a specific progress message. Check: no "Processing" or "Loading" without a noun and verb that say what is happening.
9. Confirm before destructive or costly actions. Check: delete, send, buy and share need a confirm or have a clear undo.
10. Ship a working non-AI path. Check: with AI off, the primary task still works.
11. Ask permission in context, and keep calibration to one pass. Check: the permission request sits next to the feature, names the benefit, and offers "not now".
12. Prefer on-device where speed and privacy matter. Check: for a glanceable or offline device, every core function works without a network call.

## Tensions
- Apple asks for specific progress text, labels and attributions. A small round display cannot hold much text. Compress to icons plus one word, and keep the full phrase in a phone companion.
- Apple's "avoid showing results when confidence is low" suits a calm UI. HAX G10 wants options when unsure. The two agree: show less, not wrong.
- Apple's pages leave out agents that act for minutes. The Shape of AI patterns cover plans, verification and streams [see shape-of-ai.md].
- PAIR encourages explanations; Apple warns that a wrong attribution magnifies the original mistake [1]. Use short, optional, factual lines.
- Wattenberger and Litt argue for direct manipulation and "HUD" views [see wattenberger-appleton.md, litt-lee-inkandswitch.md]. Apple's Photos auto-crop (reuse of familiar controls) is an example that fits both.

## Go deeper
- Machine learning page: https://developer.apple.com/design/human-interface-guidelines/machine-learning.
- Generative AI page: https://developer.apple.com/design/human-interface-guidelines/generative-ai.
- Related HIG pages: privacy and loading. These were linked from the pages but not read.
- Apple developer docs on Foundation Models for on-device model constraints (not read).

## Sources
1. Apple HIG, Machine learning, https://developer.apple.com/design/human-interface-guidelines/machine-learning (read via the site's JSON feed at developer.apple.com/tutorials/data/design/human-interface-guidelines/machine-learning.json). Primary.
2. Apple HIG, Generative AI, https://developer.apple.com/design/human-interface-guidelines/generative-ai (same JSON feed pattern). Primary.
