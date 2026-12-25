# Design languages of the big platforms
Covers:
- material-design.md: strong. Many Google primary pages (the Material 1 spec, M3 motion and colour tokens, the 2025 Expressive research), a Duarte profile, a long Verge piece with his quotes, and his own 2008 essay. Gap: the m3.material.io pages need JavaScript and were not read.
- palm-webos.md: medium. Good journalism on the Pre and its software (the Verge postmortem, the lost-secrets piece, the iPhone X comparison, two 2009 reviews). No Palm design guide or Duarte talk was found. Only one primary text (his essay).
- metro-fluent.md: medium. Fluent is strong: Fluent 2 and Microsoft Learn give numbers and principles. Metro is thin: no Kruzeniski essay, no Windows Phone guide, only Belfiore's talk as reported, Wikipedia and news pieces.
- windows-95-usability.md: thin to medium. The CHI 1996 paper could not be read (ACM blocked). It rests on Raymond Chen's posts (a shell developer), an interview with Daniel Oran, and Wikipedia. The Start-button story is well supported. The paper's method and numbers are not.
- ibm-carbon.md: strong. The IBM Design Language pages and Carbon's guidelines are primary and detailed. Gap: no interviews with IBM's design leaders.
- polaris-atlassian.md: strong on principles, content and numbers (the Polaris source files from GitHub and the Shopify and Atlassian sites). Thin on history and on why choices were made.

## Ideas the field shares
1. A system is a floor, not a ceiling. Teams build on it. (Polaris "floor, not the ceiling"; Atlassian "foundational"; Carbon core with extensions; Fluent 2 reuse of native parts about 80% of the time.)
2. Limits make decisions easy. (Duarte: "Design is all about finding solutions within constraints". IBM's 2x grid. Polaris 4px grid. Atlassian 8px base.)
3. Depth carries one meaning. Higher means closer, more important or in front. (Material elevation and shadow rules. Fluent elevation values. Polaris depth: shadow for state, sparingly.)
4. Type and space come before decoration. (Metro: typography first. IBM: ample negative space, flush left. Fluent 2: space shows relation and importance. Polaris: surface colour instead of lines.)
5. Motion explains. It is short, eased, and tied to the user's action. Typical times: 70 to 400ms. (Material, Carbon, Fluent, Atlassian, Polaris.)
6. Two registers: working and expressive. Ration the second. (IBM productive and expressive motion and type. Material 3 Expressive. Fluent 2 "appealing" motion.)
7. Words are design. Short, plain, verb first, one name for one thing. (Polaris content, Atlassian voice and tone, Material writing, the Windows 95 "Start" label.)
8. Watch what people do. Do not trust what they say. (Chen and Oran on Windows 95. IBM's Loop. Material 3 Expressive eye tracking.)
9. One main action in a container. (Material's single FAB. Polaris: one primary action per card. The Send button study.)
10. The idle screen can carry information. (Metro live tiles. webOS cards. Wear OS tiles. Windows 95 taskbar.)
11. Match the host, and build accessibility into the parts. (Fluent 2 "natural on every platform". Shopify apps match the admin. Material adapts to platform. Polaris, Atlassian, Carbon, Material and Fluent put accessibility in components.)
12. A metaphor needs written limits. (Material "never bends or folds". webOS cards: you throw an app away by flicking it.)

## Main disagreements
- Depth or flat. Material rebuilds depth as physics. Metro flattened it. Fluent brought back light and blur. Polaris uses shadow for state only. IBM uses little.
- Feeling or calm. Material 3 Expressive says "move beyond clean and boring" [material-design.md]. IBM refuses bounce and decoration. Polaris says delight comes from how well a tool works. Google's own text concedes a strong minority prefer calm.
- Personality in words. Atlassian: bold, optimistic, "practical, with a wink". Polaris: business casual, "not too playful". Windows 95: a command label ("click here").
- Real or fictional material. Material's paper is made up. Rams and Ive ask for honest materials (canon). Duarte says "magical" is fine if the rules hold.
- Consistency or native feel. Fluent 2 and Material want one language everywhere. Fluent 2 also says use native fonts and controls. Polaris says explore on blank paper first.
- Test or taste. Windows 95 trusted lab behaviour. Jobs and Rams trusted judgement (canon). Chen's own view: opinions lie, behaviour does not.

## The 10 strongest rules for screen UI
1. One primary action per container, and the biggest, nearest target. Check: count filled buttons per card or screen; it is 1 and it has the largest hit area. (Material, Polaris)
2. Name the start action with a verb, and test it. Check: show a new user the screen with no help; they act within 5 seconds. (Windows 95)
3. Test by watching. Check: every design change has at least five recorded task runs; results list what people did, not what they said. (Windows 95, IBM Loop)
4. Weigh every word. Check: each label could not be an icon or removed; errors give effect plus fix, with no "invalid" or code. (Polaris)
5. Give depth one meaning and use it sparingly. Check: for each overlay, name its layer; shadows appear only on raised or active parts, in one style. (Material, Polaris, Atlassian)
6. Build from a short, generated scale. Check: all spacing is a multiple of 4 (or 8); all type sizes belong to one list; no stray values. (Carbon, Material, Polaris)
7. Keep motion short and explain it. Check: micro 70 to 150ms, medium 150 to 300ms, large at most 400ms; exits are faster than entrances; each animation answers "what changed?" (Carbon, Material, Atlassian)
8. Ration expressive moments. Check: at most one expressive animation or large flourish per screen; everything else uses productive timing. (IBM, Material 3 Expressive)
9. Never use colour alone; use one signal per item. Check: a greyscale screenshot still shows every state, and no row repeats the same status twice. (Material, Polaris)
10. Keep known patterns when you add feeling. Check: every icon-only action is a standard glyph or has a label; lists still look like lists. (Material 3 Expressive study, Polaris familiar)

## Techniques and numbers worth adopting
- Durations (ms): Carbon 70, 110, 150, 240, 400. Material 1: 150 to 200 small, 300 default, 375 full screen, enter 225, exit 195, tablet +30%, watch -30%. Atlassian: interactions 50 to 150, transitions 150 to 400. Windows: 167, 250, 333.
- Easings: Material 1 standard (0.4, 0, 0.2, 1); Material 3 standard (0.2, 0, 0, 1), emphasized decelerate (0.05, 0.7, 0.1, 1); Carbon productive (0.2, 0, 0.38, 0.9); Windows entrance (0, 0, 0, 1); Atlassian ease-out bold (0, 0.4, 0, 1).
- Springs (Material 3): damping 0.9, stiffness 1400 for small components, 700 for partial screens, 300 for full screen.
- Grids: Carbon 8px mini unit, columns 4, 8, 16 (doubling at each breakpoint), padding 16px. Material 8dp, type on 4dp. Polaris and Fluent 4px. Atlassian 8px base.
- Type: Carbon scale from one formula starting at 12px (12, 14, 16, 18, 20, 24, 28, 32, 36, 42, 48). Material 12, 14, 16, 20, 34. Fluent body 14/20, title 28/36.
- Touch targets: Material 48dp (about 9mm) with 8dp gaps. Windows about 7.5mm.
- Contrast: 4.5:1 for small text, 3:1 for large; 7:1 preferred (Material).
- Elevation: Material 1 (dp) card 2, app bar 4, FAB 6, dialog 24. Windows 11 (Fluent) card 8, flyout 32, window 128. Atlassian four levels: sunken, default, raised, overlay.
- Reading level: US grade 7 (Polaris).
- Start-up cue brief: 3.25 seconds (Windows 95, Eno).
- Round and small displays: Wear OS lets buttons stretch to the circle and lists follow the curve; Material scales watch motion 30% shorter. Useful for any round display.

## What is new compared with the canon
- The canon (Rams, Ive, Jobs, the Apple HIG, Swiss style) gives philosophy and craft. This field gives numbers and tests: elevation tables, easing curves, token scales, reading level, touch size. The AI can check a screen against them.
- Content as a design discipline. The canon has little on error messages, voice and tone. Polaris, Atlassian and Material writing fill that gap.
- Process evidence. Windows 95 and Material 3 Expressive show tests that changed a main control. The canon (Nielsen, Krug, Norman) gives the theory.
- Systems at scale. Tokens, themes, productive versus expressive sets, and "floor not ceiling" extend Vignelli and Braun's systems thinking into code.
- Where it disagrees. Material 3 Expressive against Rams's "less but better" calm. Material's made-up paper against "honest materials". Metro's type-only chrome against the HIG's clarity of affordance. Jobs's "people do not know what they want" against Microsoft's lab method (they agree that opinions fail, and disagree on what replaces them).
- IBM links the canon to screens. Rand, Noyes and the Eameses are in its stated lineage. Carbon is a working example of Rand's ideas (consistency, aesthetic as function) turned into tokens.

## Best sources to go deeper
- Verge, "Material world" (2014). https://www.theverge.com/2014/6/27/5849272/material-world-how-google-discovered-what-software-is-made-of
- Material 1 archive spec, motion and elevation pages. https://material.io/archive/guidelines/motion/duration-easing.html
- Google Design, M3 Expressive research. https://design.google/library/expressive-material-design-google-research
- IBM Design Language, philosophy and animation. https://www.ibm.com/design/language/philosophy/pov/
- Carbon, 2x Grid, type and motion. https://carbondesignsystem.com/elements/motion/overview/
- Fluent 2, principles and motion. https://fluent2.microsoft.design/design-principles
- Polaris repository content (experience values, content fundamentals, error messages). https://github.com/Shopify/polaris/tree/main/polaris.shopify.com/content
- Raymond Chen on the Start button and usability tests. https://devblogs.microsoft.com/oldnewthing/20030722-00/?p=43083
- Verge, "The inside story of Palm and webOS" (2012). https://www.theverge.com/2012/6/5/3062611/palm-webos-hp-inside-story-pre-postmortem
- To close gaps: the Sullivan CHI '96 paper (DOI 10.1145/238386.238611), Mike Kruzeniski's Metro essays, and the m3.material.io pages in a real browser.
