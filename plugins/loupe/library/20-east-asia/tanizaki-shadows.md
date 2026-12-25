Contents: Life and influences, What they believed, How they worked, What they refused, Decisions to study, Techniques and numbers, Rules for screen UI, Tensions, Go deeper, Sources.
# Junichiro Tanizaki: In Praise of Shadows (In'ei raisan, 1933)
Who: Junichiro Tanizaki (1886 to 1965), novelist; the essay is his short, famous text on light, dark and Japanese taste. Where: Japan (Tokyo, then Kansai). Why it matters for screen UI: it is the best written case against too much light, too much gloss and too much speed, and it asks what a technology looks like when it is built for your own culture and senses.

## Life and influences
- Tanizaki was born in Tokyo in 1886 and moved to the Kansai region after the 1923 earthquake (unverified, general knowledge). The essay comes from that period.
- He wrote In'ei raisan in 1933. It has 16 short sections [2]. The text I read is the Japanese Chuko Bunko edition on Aozora Bunko, free since the author's copyright ended [1].
- He was building a house and fighting with electric fixtures, gas and plumbing. The first section is a builder's complaint, not a theory [1].
- English versions: Harper and Seidensticker 1977 (Leete's Island Books), Starr 2017, Cronin 2026 [2]. All wording below is my paraphrase of the Japanese.
- Readers who took it on: the architect Charles Moore wrote the 1977 foreword [2]. Noguchi referred to the essay when he spoke of his Akari lamps (see isamu-noguchi.md). Kenya Hara's work on emptiness is in the same line (see the canon).

## What they believed
- Modern comfort (electric light, heating, bathrooms) arrived with Western form. A Japanese house must hide or soften it, but over-hiding turns fussy. Sometimes a bare bulb in an old milky shade is more honest [1].
- Beauty is not a thing in the room. It is the gradation of shadow. The Japanese room is like an ink painting: the shoji is the palest wash, the alcove (tokonoma) the darkest. Take the shadows out, and the alcove is just a blank [1].
- Beauty grows from practical need. People forced to live in dim rooms found beauty in dimness, then used shadow on purpose [1].
- Westerners see the plain room as bare. They do not read the riddle of shadows [1].
- Dull, deep surfaces beat shiny ones. Washi paper takes in light like fresh snow. Western paper throws it back. A silver pot should darken with use; a maid who polishes it bright gets scolded [1].
- Lacquer, gold leaf and food colours only show their depth in dim, moving light. By candlelight, lacquer looks "deep as a pond". Miso soup, yokan sweets and white rice in a black tub look best in the dark [1].
- Gold in a dark room does not flicker. It shines slowly, after a long wait, "like a giant changing his face" [1].
- Technology carries the culture of its makers. Films from the US, France and Germany differ in shadow and tone on the same machine. A phonograph or radio kills the "ma" (pause) that Japanese speech and music need, so artists bend their art to the machine. If the East had built its own science, the tools would be different [1].
- The West chases a better state: candle, lamp, gas, electric. The East accepts its situation and sinks into it, and finds beauty there. West: bright white walls and lawns. East: deep eaves and dense planting [1].
- Culture should not only serve the young and fast. Tanizaki notes traffic signals hung where an older person cannot find them, and calls this a sign of an unkind age [1].

## How they worked
- He builds the argument from small things he has seen and touched: a toilet at Kyoto temples, a restaurant that swapped candles for lamps, a bowl's faint hum, a screen at the far end of a dark hall. Each is a test case for the rule [1].
- He compares two cultures side by side on the same object (paper, pot, wall, roof, ghost) and finds the same difference each time [1].
- He doubts himself in the text. He admits a "novelist's daydream" about an alternative science, and that old people always think the past was better [1].

## What they refused
- Glitter. "We are not at rest when we see shiny things" (my words, from [1]).
- Cold, clinical clean. The ideal toilet is dim, spotless and quiet, all three at once [1].
- Hard, flat light everywhere. He mocks Japan and America for wasteful electric light, and a temple that added loudspeakers and lamps to a moon-viewing night [1].
- Added noise and show. The Ishiyama temple planned loudspeakers with Moonlight Sonata for its moon-viewing guests, so he cancelled his trip [1].
- Fixtures that do not fit the room: a Western stove and toilet in a Japanese house [1].

## Decisions to study
- The Waranjiya restaurant: guests asked for lamps because candles were too dark, but he asked to go back to candles, and saw lacquer come alive [1]. Lesson: the "better" light (brighter) can destroy what a thing is for.
- The tokonoma: plain wood, plain wall, one recess, no ornament. All depth comes from the angle of soft light. Lesson: a single plain surface plus controlled light can look rich.
- Shoji as filter: sun that has passed the eaves and the corridor reaches the paper as bright but never dazzling, and hardly changes by hour or season in a big hall [1]. Lesson: ambient light can be "bright without glare" and steady.
- The old milky lamp shade: he finds the plain bulb with an old shallow shade natural, not the designed fixture [1]. Lesson: sometimes show the plain control.
- The hearth heater: he fitted electric coals inside the old hearth, so the new mechanism sits in the old form [1]. Lesson: update the mechanism, keep the shape people know.
- The traffic light that blinks in an unexpected side of the sky [1]. Lesson: put signals where the eye already is.

## Techniques and numbers
- No numbers in the essay. The usable method is a comparison table: for each material or effect, ask "does it absorb or reflect?", "what happens in dim light?", "how does it age?" [1].
- Three conditions for a restful space (the toilet passage): some dimness, thorough cleanliness, a quiet where small sounds can be heard [1].
- Shoji tone logic: the lightest surface is a filter, the darkest is an alcove, everything else is a step between [1].
- Gold's rule: a rare, slow gleam beats a constant twinkle [1].
- Ask of a technology: whose senses was it built for? [1]

## Rules for screen UI (Loupe's reading)
1. Prefer soft, filtered light to bright, direct light. Check: no large pure-white (#FFFFFF) or full-brightness area on a night or ambient-dark screen. Use off-white or dark grey, and an automatic brightness curve.
2. Build depth from a few steps of tone, not from borders and boxes. Check: surfaces use at most 3 tone steps, and a group has at most one border.
3. Choose matte over gloss. Check: no glossy highlights, bevels or glass shine unless the job needs them (my rule).
4. Let age show with grace. Check: used items and history look slightly worn or set back, not new each time. For example, read items fade a little.
5. Make attention slow and rare. Check: no looping flash or blink faster than about once per second (my number), and at most one glowing item on screen. Alerts that must be urgent are an exception and are named in the spec.
6. Hide the wires but never hide the control you need. Check: no core action needs a hidden gesture or a long-press without a visible fallback.
7. Design the pause. For voice and sound, "ma" is part of the interface. Check: the spec lists a pause length in milliseconds for each turn type, and a reply is not "as fast as possible" by default.
8. Make rest a mode. Check: a night or "rest" mode is dim, silent by default, free of motion, and has almost no text.
9. Put signals where the eye already is. Check: a critical alert appears in the zone of focus, not at the edge. Test with a person aged 60 or more.
10. Ask whose senses the tech suits. Check: for each non-Latin or voice feature, a native speaker has reviewed the rhythm, pace and shape.
11. Avoid excess light and noise as "energy". Check: any badge, dot or sound has a written reason and a way to turn it off.

## Tensions
- Contrast and legibility. Tanizaki loves low light and low contrast; WCAG asks for at least 4.5 to 1 for body text. Sun on an outdoor display breaks the dark mood. Use his logic for ambient screens and indoor night, not for outdoor glare.
- He says hide the machine. Rams and Norman say show affordances. Resolve by hiding clutter, not controls.
- He is nostalgic and sometimes cruel. The essay has passages on skin colour and on women in the dark that are dated and prejudiced. Take the optics, not the ideology.
- Slow, rare gleam conflicts with safety flashes and with modern notification culture.
- A culture of acceptance ("we accept the dark") is poor guidance for a product team: users complain, and should be heard.

## Go deeper
- The text, free in Japanese: https://www.aozora.gr.jp/cards/001383/card56642.html .
- English: the 1977 Harper and Seidensticker translation (Leete's Island). Start with the sections on the toilet, paper, and the enigma of shadows.
- Noguchi's Akari lamps as an answer to the essay: see isamu-noguchi.md in this folder.
- Kenya Hara and ma: see the canon's Japanese aesthetics file.

## Sources
1. Tanizaki, "In'ei raisan", Aozora Bunko card 56642, https://www.aozora.gr.jp/cards/001383/files/56642_59575.html . Primary. Japanese, about 31,000 characters. I read the first 1,800 characters of every section and more of seven sections (candlelight, food, tokonoma, gold, why the East, light waste, old age). Not every sentence read.
2. English Wikipedia, "In Praise of Shadows", https://en.wikipedia.org/wiki/In_Praise_of_Shadows . Secondary. Dates, editions, section titles.
Claims marked "unverified": Tanizaki's move to Kansai in 1923, and other bio details from general knowledge. WCAG 4.5 to 1 is general knowledge.
