---
description: A "does this look AI" question should load the check, review or principles skill and name the tells.
tags: [design, trigger]
runs: 1
max_turns: 8
allowed_tools: [Read, Glob, Grep, Skill]
---
Does this hero look AI-generated? What would you change?

.hero h1 { background: linear-gradient(90deg, #8b5cf6, #3b82f6); -webkit-background-clip: text; color: transparent; font-family: Inter, sans-serif; }
.hero .eyebrow { text-transform: uppercase; letter-spacing: 0.2em; font-size: 12px; }
.feature-card { backdrop-filter: blur(12px); border-left: 4px solid #8b5cf6; transition: all 0.3s; }
