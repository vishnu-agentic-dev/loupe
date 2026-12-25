# Design from other regions (21-world)

Covers:
- india-design.md: Eames India Report (1958), NID, Indian vernacular design, design for Bharat (text-free UI, UPI, frugal innovation). Depth: strong. The Eames report was read in full as a primary source. The digital-product side rests on secondary pages.
- scandinavian-design.md: Kaare Klint (human proportions), Alvar Aalto, Arne Jacobsen, IKEA Democratic Design. Depth: medium. Secondary sources, museum pages and a thesis site. The designers' own long texts were not reachable.
- dutch-design.md: Total Design and Wim Crouwel, Droog, Dutch design thinking (Bruna, Studio Dumbar, Jongerius). Depth: medium to thin. Museum and encyclopedia pages only. No long text by the designers.
- latin-american-design.md: Lina Bo Bardi, Aloisio Magalhaes, Lance Wyman (Mexico 68 and the Metro pictograms), plus Gui Bonsiepe and Cybersyn (added). Depth: medium. The Wyman material is strong (spoken account in a transcript). Bo Bardi and Magalhaes are secondary only.
- rtl-and-arabic-interfaces.md: RTL layout rules, Arabic in UI, Islamic geometric pattern as a system. Depth: strong for the RTL rules (Apple HIG, W3C, MDN, a practitioner checklist). Medium for geometric pattern (encyclopedia pages only). Not a person-based file.
- african-design.md: Saki Mafundikwa, adinkra and other symbol systems, Design Indaba, mobile-first products (M-Pesa, USSD, Opera Mini). Depth: medium. The Mafundikwa talk was read in full. The product-design side is thin.
- eastern-european-design.md: Polish School of Posters, Russian constructivism (Rodchenko, El Lissitzky). Depth: medium. Quote collections and encyclopedia pages. Lissitzky's own typography essay was not read.

## Ideas the field shares
1. Start from the real person in the real place, before any style. Eames (India Report: the Lota pot, a user-centred object), Klint (the human body as the unit), Wyman (watching people in Mexico City), Mafundikwa (African forms start with context).
2. The thing is a whole system. Jacobsen's "total design" (building, furniture, cutlery), Total Design's identity programmes (Crouwel, Schiphol), Wyman's identity system, the Eames "first things" approach, IKEA's range as brand.
3. Use few elements and use them well. Polish "pictorial economy" and the succinct metaphor, Bruna's small palette (the palette size is unverified), Klint's one-form chair, Lissitzky's red wedge.
4. Meaning without words. Wyman's Metro pictograms for a city where many could not read, text-free UI in India, adinkra and Nsibidi symbol systems, Polish metaphor posters.
5. A grid and a rule set make a place legible. Crouwel's grid (Schiphol signage, the Netherlands as a rule-driven culture), Constructivist geometry, Islamic pattern built from a few construction rules.
6. Design for scarcity, and make that a strength. Bo Bardi's "poor architecture", frugal innovation and jugaad, M-Pesa and USSD on basic phones, IKEA's flat-pack and low price (Kamprad's Democratic Design).
7. Craft meets industry. Aalto's bent plywood and Paimio, Klint's re-design of old forms, Droog's re-use, Rodchenko's engineering of the poster.
8. The design school as a lever. NID (born from the Eames report), Vkhutemas, Warsaw Academy poster department, Design Indaba as a gathering for African creators.
9. Design serves a social aim: public health (Paimio), public transport (Metro), public money (UPI), mass education (Lissitzky's "book goes to the people"), democracy (IKEA). Often the aim comes from the state.
10. Local script and local symbols are core, not a late add-on. Arabic and RTL rules, Devanagari and Tamil in India, Ge'ez, N'Ko, Bamum (Mafundikwa and Wikipedia pages), Polish hand lettering.
11. Humour and irony as a tool. Droog (dry wit), Polish posters (Polish Wikipedia: "telling irony"), Dutch plain tone.
12. Test with the real use and change the plan. Eames's field notes in India, Wyman's city walks, Opera Mini and M-Pesa agents (pilot, then change).

## Main disagreements
- Neutral or loud? Crouwel and Müller-Brockmann style grid neutrality versus the Constructivist wish for a message with force (Lissitzky, Rodchenko). Polish posters sit in between: strong personal wit inside a restrained form.
- Whose voice? Constructivism wanted to abolish "artistic work" as a personal act (Lissitzky, 1920). Polish poster artists were strong authors. Droog is both: anonymous objects with a clear wit.
- Global standard or local form? Apple and W3C RTL guidance aims for one mirrored layout system. Bo Bardi, Magalhaes and Mafundikwa argue for forms that come out of the place. Total Design and IKEA scale a neutral look worldwide.
- Mirror or not? RTL guidance mirrors order but not objects. Some local designers in the sources (Shadeed's checklist) show cases where blind mirroring breaks meaning (numbers, media controls, logos).
- Frugal as a virtue or as a limit? Bo Bardi and jugaad treat scarcity as a source of invention. The India sources also note jugaad can stop at the quick fix and not reach quality.
- State and design. Pressa, the Red Wedge and censored Polish posters show strong craft inside state aims. Total Design and Aalto's Paimio worked with public clients too. The sources do not agree that good form is neutral to its aim.
- Experiment or legibility? Crouwel's New Alphabet (made for the screen's low resolution) versus the call for readable display type. The sources also record this debate, but the Crouwel and van Toorn 1972 exchange was not read.

## The 10 strongest rules for screen UI
1. Mirror order, not objects, and build with logical properties. Check: search the CSS for left, right, margin-left, padding-right and float. Back, next, progress and sliders flip. Logos, checkmarks, photos and clocks do not. (Apple HIG, W3C)
2. Isolate mixed-direction text and keep digit order in numbers. Check: put a Latin name in an Arabic sentence and an Arabic name in an English sentence. A phone number, price and date read the same in both. (W3C, Unicode bidi)
3. Make the main task work with no reading. Check: hide all text labels. A tester still finishes the main task using icon, sound or haptic. (Eames, Wyman, text-free UI)
4. List the first things and run the Lota test before any mock-up. Check: the notes list the three jobs without which the user fails, and at least 15 human and physical factors. (Eames India Report)
5. Design for the weakest device and network. Check: switch off the network and slow the connection to 3G. The main task works or fails with a clear next step. (M-Pesa, USSD, Opera Mini, frugal design)
6. Build every layout on one named grid, and give each signal colour one job. Check: sample ten screens. Every edge lands on a grid line or spacing token, and the alert colour appears only in alerts. (Crouwel, Schiphol)
7. Give each stop or item its own symbol with a reason, and test with labels covered. Check: a new user tells any two apart and says why the icon fits. (Wyman, adinkra)
8. Reduce each screen to one idea: one image or sign, one short line, one dominant axis. Check: show the screen for three seconds and ask what it is for. (Polish School, Constructivism)
9. Design all touchpoints as one system. Check: list eight touchpoints (app, receipt, error, email, support text, icons, packaging, signs). They share tokens, tone and layout rules. (Jacobsen, IKEA, Eames)
10. Test local script from day one. Check: render long strings in every text slot in Arabic, Devanagari or Tamil, and Ge'ez, with no clipped marks, no tofu boxes, a fitting line height, and letter-spacing at 0 for Arabic. (alreq, India, Africa)

## Techniques and numbers worth adopting
- Lota test: list at least 15 human and physical factors for one control before design (Eames India Report).
- Numbers from the field: IKEA's five Democratic Design dimensions (form, function, quality, sustainability, low price). USSD screens at about 182 characters. Pressa photofresco 23.5 m by 3.8 m with a 38-person team and 227 exhibits. The first Mexico City Metro line had 16 stations over 12.7 km, now 12 lines and 195 stations.
- One pictogram per station, tied to the place name, plus colour per line and a diagonal-stripe transfer mark (Wyman, Mexico City Metro).
- Several-views rule: three or more views of one subject (Rodchenko).
- Logical CSS properties (margin-inline-start and similar), dir on the root, and bidi isolation (W3C, MDN).
- One numeral family per screen, and raise Arabic size by about 2 points beside uppercase Latin (Shadeed, as cited in the file).
- A named grid for signage and layout (Crouwel). A tiny palette (De Stijl; Bruna's palette size is unverified).
- Pattern built from a circle or grid with written construction rules, with two scales: a big calm shape and fine detail at close range (girih and Islamic geometric pattern).
- Ask users to propose the fix (Eames in India, design for Bharat).
- Short handles instead of long identifiers (UPI virtual payment address).
- Symbol library that is small and fixed, with story for each (adinkra, Sankofa).
- Budget in the brief (price, weight, time), then design inside it (IKEA).

## What is new compared with the canon
Adds to the canon:
- Rams, Braun and Ulm assume a literate, wired, urban user with a stable setting. This field designs for people who cannot read the label, cannot afford the device, or have a thin network (Eames India, Medhi on text-free UI, M-Pesa). That adds "accessible by default" as a hard constraint, not a bonus.
- Eames: the India Report is the Eameses at their most direct. It adds the method of "the first things" and the Lota (a plain pot is a high-quality design). It also warns that a system must serve the people who must live with it, which is close to Norman and to design for Bharat.
- Hara and the Japanese aesthetics stress emptiness and restraint by choice. Bo Bardi's "poor architecture" and frugal design show restraint by necessity, with warmth added from use.
- Vignelli and Müller-Brockmann give the grid as a tool of order. Crouwel gives the grid as a public sign system. Wyman gives the sign system as a story for the street.
- Apple HIG is the only canon text in this set that covers RTL, and only in one page. The W3C and practitioner sources give the missing details (bidi, digits, Arabic line height, letter-spacing).
- Alexander's pattern language meets Islamic pattern: a few construction rules make a huge range of forms, and two scales of reading (far and near).
- Tufte and Maeda: Polish posters are a lesson in simplicity with wit, which Maeda's "reduce" law needs as a balance.
- Jobs and Ive made a single global product. This field asks what a design owes to each place.
Disagrees with or limits the canon:
- Total control by one author (Jacobsen total design, Rams, Jobs) clashes with the community and agent-network design of M-Pesa and UPI, where the system is shared.
- Rand and Vignelli claim a timeless, universal form. Mafundikwa, Bo Bardi and Magalhaes say form should come from the place and its signs.
- Norman's affordance and "visibility" assume the user can read the signs. Text-free design adds that the sign may need a story (adinkra).
- Constructivism shows that a strong poster idea can be wrong for a form: shock and ambiguity belong to posters, not to controls.

## Best sources to go deeper
- Eames India Report (NID, PDF): https://www.nid.edu/Userfiles/Eames_India_Report_NID.pdf (primary, short, worth a full read).
- Saki Mafundikwa, TED 2013 talk on African alphabets (transcript used): https://www.ted.com/talks/saki_mafundikwa_ingenuity_and_elegance_in_ancient_african_alphabets
- Apple HIG, Right to left: https://developer.apple.com/design/human-interface-guidelines/right-to-left
- W3C Arabic layout requirements (alreq): https://www.w3.org/TR/alreq/
- Ahmad Shadeed, RTL Styling 101: https://rtlstyling.com
- 99% Invisible, "Mexico 68" episode (transcript used): https://99percentinvisible.org
- Design Museum, Wim Crouwel profile; Droog: https://droog.com
- IKEA Museum, Democratic Design pages: https://ikeamuseum.com
- Tate, "Constructivism": https://www.tate.org.uk/art/art-terms/c/constructivism
- Poster Museum at Wilanow: https://postermuseum.pl/en
- Not read and worth reading: Lissitzky, "Topography of Typography" (1923); Lu and Steinhardt, "Decagonal and quasi-crystalline tilings in medieval Islamic architecture" (Science, 2007); Medhi, Sagar and Toyama on text-free UI (2006); Bonsiepe, "Design and Democracy" and Cybersyn accounts; Klint's and Aalto's own essays; Wyman's own writing on the Mexico 68 and Metro work; Bo Bardi's own texts.
