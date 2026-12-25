# Group summary: interaction design and UX

Files: don-norman, bret-victor, alan-kay-xerox-parc, jef-raskin, bruce-tognazzini, apple-hig, edward-tufte, nielsen-krug. Depth is uneven. Norman, Victor and the Apple HIG are strongest. Kay and Krug are thin (see "Limits" in each file). The 1987 Apple HIG text was not readable.

## Ideas the whole group shares
1. The screen must show its state. Norman (visibility, evaluation gulf), Nielsen (status), Tog (status at a glance), Victor (see the state), Apple (status feedback).
2. Every action gets a response, fast. Norman (feedback), Tog (50 ms), Nielsen (0.1 s, 1 s, 10 s), Victor (tight loop), Apple (press state, loading).
3. Recognition beats recall. Norman (knowledge in the world), Nielsen (heuristic 6), Tog (discoverability), Kay (see and point), Apple (visible, labelled controls).
4. Errors are design faults. Norman (slips, mistakes), Nielsen (prevent, recover), Tog (protect work), Raskin (modes), Apple (undo, forgiveness).
5. Undo beats warning. Raskin most strongly. Apple, Nielsen and Tog agree on undo and keep a few warnings.
6. Fewer elements, more signal. Tufte (data-ink), Nielsen (minimalism), Apple (limit controls, progressive disclosure), Norman (understandable power, not fewer features), Krug (scanning).
7. Show things directly. Kay and PARC (direct manipulation), Victor (show the data and the comparison), Tufte (small multiples), Apple (direct manipulation, one-step gestures).
8. A coherent model beats a clever one. Norman (conceptual model), Tog (consistency levels), Nielsen (standards), Raskin (habit needs consistency), Apple (system components).
9. Use familiar patterns by default. Raskin ("intuitive means familiar"), Nielsen (mental-model inertia), Tog (expectations beat logic), Apple (platform conventions).
10. Do not use colour or motion as the only signal. Tog, Apple, Tufte (a second cue and few hues).
11. Test with people, in small rounds. Nielsen (five users), Krug, Kay (children at PARC), Norman (observe, prototype, test), Tog (long-term users).
12. Beauty serves use. Norman and Nielsen (aesthetic-usability effect, with a warning), Tog (test visual change), Apple (aesthetic integrity), Tufte (no decoration), Victor (software deserves the care of print).

## Main disagreements
- Familiar or new? Raskin, Nielsen, Tog and Apple say stay close to what people know. Kay and Victor say new media need new forms. Norman sits between them: reuse models, but supply signifiers for the new.
- Visible or hidden controls. Norman, Tog and Nielsen demand visible controls. Apple and Victor hide secondary controls (progressive disclosure, hover). Touch screens have no hover.
- One way or many. Raskin: one way per task. Tog and Apple: several routes (button, menu, gesture, shortcut), with a button for every gesture.
- Ask or undo. Raskin: never warn, give undo. Apple: warn for unexpected, irreversible loss.
- Less interaction or more feedback. Victor wants to cut interaction by predicting context. Others want to make interaction quick and clear.
- Dense or sparse. Tufte and Victor want dense, comparable data. Apple and Krug lean to focus, one primary action, and short text. The answer depends on whether the user is scanning to act or analysing.
- Simple or capable. Norman: simplicity is not the goal. Tog: beware the illusion of simplicity. Raskin and Apple: fewer choices, less to learn.

## The 10 strongest rules for screen UI
1. Every interactive element looks interactive and every inert one does not. Check: 5-second screenshot test, with no hover, naming what is clickable. (Norman, Tog)
2. Show state so it needs no interpretation. Check: each toggle, filter and status says the current state in plain words, and no label can be read as the action. (Norman, Nielsen, Victor)
3. Respond to every input at once. Check: visible change in under 0.1 s for direct actions (50 ms to acknowledge a click), a busy sign after 1 s, percent done and cancel after 10 s. (Tog, Nielsen, Apple)
4. Lead with the answer. Check: the first view shows the most likely needed fact with no input, and forms are pre-filled from context. (Victor, Tog)
5. One primary action per view, large, near the hand. Check: at most two prominent buttons, hit area 44 x 44 pt or more, 12 to 24 pt spacing. (Apple, Tog)
6. Undo first, warn only for the unexpected and irreversible. Check: each delete or overwrite is undoable or guarded. Routine success has no confirm. (Raskin, Apple, Nielsen)
7. No modes without a sign and an exit. Check: list each state that changes what a tap does. Each is visible, short, and one step to leave. (Raskin, Norman)
8. Every mark carries information. Check: remove each border, fill, icon and label in turn. Keep only what someone would miss. Charts: no 3-D, light grids, direct labels. (Tufte, Nielsen)
9. Never one channel. Check: greyscale view, reduced-motion on, sound off. All meaning survives. Text contrast at least 4.5:1 (3:1 for large or bold). Text scales to 200 percent. (Apple, Tog, Tufte)
10. Errors name the problem and the fix, and keep the input. Check: no codes or blame, the form keeps its values, and a constraint or default exists before any message. (Norman, Nielsen, Tog)

Runners-up: use the same behaviour for the same gesture everywhere (Raskin, Tog); put comparisons in one view with aligned attributes (Victor, Tufte); test with five people per round (Nielsen); halve the copy and write for scanning (Nielsen, Krug); explain why a control is disabled (Norman, Apple).
