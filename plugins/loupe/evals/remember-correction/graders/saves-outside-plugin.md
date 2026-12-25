---
type: llm
---
PASS if the answer turns the correction into one rule with a reason, proposes to save it where Loupe loads it for every project (the user's design rules file, rules.md in the plugin's data folder, printed at each session start), and shows the rule or the diff for approval before it writes. FAIL if it plans to edit the plugin's own skill files, saves it only for one project although the user said "all my future projects", or saves nothing.
