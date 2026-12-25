# Architecture

Loupe is a Claude Code plugin and nothing more: Markdown, two agents, one session hook and optional scripts. It needs no server, no install and no Node. It follows the pattern Anthropic uses for agents: a small context that is always on, skills that load step by step, search at the moment of need, subagents for work that needs a separate context, deterministic scripts for exact checks, and evals for behaviour.

## The layers

| Layer | Parts | When it costs context |
|---|---|---|
| 1. Always on | The creed, the tool map and how Loupe answers (`hooks/session.md`), the user's saved rules, the skill and agent descriptions | Every session: about 2,700 tokens in total (`claude plugin details loupe@loupe` reports the description part) |
| 2. Skills by job | `review`, `check`, `ask`, `perspectives`, `direction`, `remember`, `principles`. Each SKILL.md points to its `references/` and `scripts/`, read only when a step needs them | Only when the skill runs |
| 3. Agents | `reviewer` (Opus): judges screenshots with fresh eyes. `researcher` (Sonnet): reads many library files and returns a 400-word brief | Their own context. The main session gets only the result |
| 4. Knowledge | The design library (Markdown), `TOPICS.md` (the ranking, per word), `INDEX.md`, `NUMBERS.md`, the syntheses, the profiles (`profiles/`) | Only the sections that a search returns. Perspectives reads the profile of each speaker |
| 5. Exact checks | `skills/check/scripts/scan.mjs` (static) and `pages.mjs` (browser) when Node is present; `references/grep.md` (Grep patterns) when it is not | A short report |
| 6. Memory | The project's `DESIGN.md`, and the user's `rules.md` in the plugin's data folder | DESIGN.md when a skill reads it. rules.md every session |
| 7. Quality gates | The test suite in `tests/` (CI), the recall test, the plugin evals, `docs/invariants.md`, the quote check (`tools/verify-quotes.mjs`) | None at run time |

## Two paths through the system

**"Is this screen good?"** The review skill frames the screen (who, where, the one job) and reads DESIGN.md. It takes screenshots with `pages.mjs`. For a big change, it asks the reviewer agent for an independent read. It applies two or three lenses, grounds each finding in the library (`NUMBERS.md`, `TOPICS.md`), and writes a ranked review. On approval it applies the fixes, runs the check skill, and compares new screenshots with the old ones.

**"What are the numbers for touch targets on a watch?"** The creed tells Claude to check the library before it answers. Claude greps `NUMBERS.md` for the values and `TOPICS.md` for the stems of the key words, reads only the two or three best sections, and answers with file citations. For a full brief on a new kind of product, it asks the researcher.

**"Get Jobs and Rams on my settings screen."** The perspectives skill reads the screen and the two canon files, picks the two to four issues that hurt the screen's job most, and writes a short conversation in which each line answers the last. It ends with the decisions, and leaves the one open choice to the user.

## Decisions

### 1. Retrieval: contextual BM25 and agentic reading, no embeddings

The library is about 680,000 words, too large to load. Anthropic's guidance is to load a knowledge base whole only below about 200,000 tokens, and to retrieve above that. The ranking (`scripts/search-core.mjs`) scores `##` sections with BM25. Each section carries a context prefix: the file title (counted twice), the file's "why it matters" line and the field name. This is the BM25 half of Anthropic's contextual retrieval. Words are stemmed lightly (plurals, -ing, -ed, -ly), and words with digits keep their value. A synonym is added to the user's word, never put in its place. Several phrasings of one question are merged with reciprocal rank fusion. `build-index.mjs` writes this ranking into `TOPICS.md`: for each of about 6,900 word stems, the best five sections with their line ranges. Claude greps the stems of the question, fuses the lines, reads the best sections and judges them, which works as the reranker.

There is no embedding search. Query embeddings need an API key or a large local model, which breaks a one-command, offline install. Claude Code itself searches code with agentic search, not a vector index.

Measured on 36 real questions (`tests/recall-cases.json`): the full ranking puts the expected file in the top 10 for 36, the top 5 for 35, and the top 3 for 35. The Grep route over `TOPICS.md` puts it in the top 10 for 33. Revisit this decision if recall at 10 falls below 0.9, or if the library grows about five times.

### 2. No server: the ranking ships as a file

A local search server needs Node on the user's machine, and a plugin cannot install Node. Without Node, such a server fails, and Claude reads whole files instead. So the build writes the ranking into `TOPICS.md`, and Claude Code's own Grep and Read do the search.

A local MCP search server and the topic map were compared with the plugin evals on two library questions, with the plugin arm only. The map passed 4 of 4 quality checks at $0.17 to $0.24 a question. The server passed 2 of 2 at $0.21 to $0.27. With the same answers at the same cost, the simpler route won. A trace showed one Grep of `TOPICS.md`, then reads of single sections: about 26,000 characters, where whole files had been about 53,600.

The scripts (`search.mjs`, the check scripts) stay as optional tools. Every skill that runs one also gives a route with Grep, Read and Glob.

### 3. A small always-on context

Only the creed is printed at session start, because it should shape every UI decision, also when no skill loads. Everything else loads by job. Plugin evals showed why the creed keeps one line about the library: without it, Claude answered design questions from memory and never opened the library.

### 4. Rules live outside the plugin

An installed plugin is a cache, and an update replaces it. Project rules go in the project's `DESIGN.md`, which the team shares through git. A user's rules for all projects go in `${CLAUDE_PLUGIN_DATA}/rules.md`, which updates keep.

### 5. A separate reviewer

A builder judges its own work too kindly. The reviewer gets the screenshots, the audience and the one job, but not the builder's reasoning, and it runs on a stronger model. This is the same reason design teams hold a crit with people who did not make the work.

### 6. Skills never set a model, an effort level or paths

A skill typed as `/loupe:name` with its own model would switch the session's model and rebuild the prompt cache. Agents carry their own model instead, because they run in their own context. Design skills must load before the first UI file exists, so they do not use `paths`.

### 7. The check is a floor, not proof

The scripts catch patterns: AI tells, missing labels, low contrast, dark patterns. Hierarchy, clutter and fit to the subject need judgement, so the check always ends with Claude looking at every screenshot.

### 8. The user picks the look

direction offers coded options with what each is good for and what it costs. It never picks. The plugin gives good defaults and good questions, not one house style.

### 9. Answers in a fixed form

People skip long answers. Every Loupe answer leads with the verdict or the decision, uses labels and bullets, and keeps ASD-STE100 style: short sentences, simple words. Each point names the user's own product. The rules sit in the session note, and each skill gives its own form (ask, review, perspectives).

### 10. Perspectives is a simulation, and says so

Jobs said he would trade all of his technology for an afternoon with Socrates (Newsweek, 2001). Perspectives gives that kind of afternoon, with Jobs and Rams, on the user's product. The line under the header says it is simulated from their published work.

A famous name on generic advice is the easiest way to make AI slop. So each speaker has a profile, built from their own words first: how they reason and talk, the real critiques they gave, their failures, the views they changed, and what never to put in their mouth. Only quotes from the file's Quote bank go in double quotation marks, and `tools/verify-quotes.mjs` checks each of them, word for word, against the page it cites. A person speaks only where their file supports the view, and the open choice stays with the user.

## Numbers

| Item | Value |
|---|---|
| Always-on context | about 2,300 tokens |
| Skills | 7, each SKILL.md under 300 lines |
| Library | 222 research files, 32 field summaries, 5 syntheses, `NUMBERS.md`, 27 profiles |
| Check | 58 scan rules, 21 page rules |
| Recall at 10 / 5 / 3 | 35 / 35 / 35 of 36 |
| Recall at 10 / 5 / 3, Grep route (TOPICS.md) | 34 / 31 / 29 of 36 |
| Topic map | about 6,900 word stems, the best 5 sections for each; about 1.3 MB |
