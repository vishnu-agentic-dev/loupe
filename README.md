# Loupe

**Make UI that looks designed, not generated.**

Loupe is a design plugin for [Claude Code](https://claude.com/claude-code). It gives Claude what great designers know, and the checks to test the work.

```
claude plugin install loupe --marketplace vishnu-agentic-dev/loupe
```

[![ci](https://github.com/vishnu-agentic-dev/loupe/actions/workflows/ci.yml/badge.svg)](https://github.com/vishnu-agentic-dev/loupe/actions/workflows/ci.yml) MIT license. Free. No telemetry, no account.

## Why

UI built with AI often looks the same: the same font, purple gradients, cards inside cards, text that says nothing. It is fast to make and easy to forget.

Loupe changes what Claude knows and what it checks:

- **Knowledge.** A library of about 250 researched files on how designers such as Dieter Rams, Steve Jobs, Don Norman and Massimo Vignelli think, with exact numbers and sources.
- **Judgement.** Reviews that rank problems by harm to the user, with the principle and a fix for each.
- **Checks.** Scans that find AI tells, accessibility gaps and dark patterns in your code and on your real pages.

## What you can do

| Type this | You get |
|---|---|
| `/loupe:review` | A review of a page, a screenshot or a folder. Each fix has evidence, a principle, a source and a check |
| `/loupe:check` | A scan for AI tells, accessibility gaps and dark patterns (58 rules), a browser check of the real pages (21 rules), then fixes |
| `/loupe:ask` | An answer from the design library, with sources: "what are the numbers for touch targets?" |
| `/loupe:perspectives` | Steve Jobs and Dieter Rams talk through your product. Then you get the decisions, and the one choice that is yours |
| `/loupe:direction` | A look for a new project: options with their costs, boards and a clickable prototype. You pick |
| `/loupe:remember` | A design rule that Loupe keeps for this project or for all your projects |

You can also just talk. "Is this screen good?", "make this settings page calmer" and "how should a watch app show alerts?" all work. Loupe also loads its UI principles by itself when Claude builds UI.

## Perspectives

"I would trade all of my technology for an afternoon with Socrates." Steve Jobs said this in 2001.

Perspectives gives you an afternoon with Jobs and Rams, about your own product. Each line rests on their published words and work, and the talk ends with decisions. Here is part of an answer from a test run:

> **Perspectives: Notes app, settings screen and first-run tour**
>
> Steve Jobs and Dieter Rams, simulated from their published work. Double quotation marks show real quotes.
>
> **Steve Jobs:** Fourteen toggles tell me nobody decided anything. Each toggle is a question the team did not answer, so the user must answer it.
>
> **Dieter Rams:** I agree. Before we arrange the list, remove each toggle in turn. If no note-taking task breaks, it stays removed.
>
> **Steve Jobs:** The 'Save' button is worse. Someone taps it and nothing happens. Did it work? That doubt is the whole experience.
>
> **Dieter Rams:** It is a dishonest control. A toggle that moves but does not apply makes a false promise.
>
> **Decisions**
> 1. Remove 'Save'. Apply each toggle at once and show the result within 100 ms of the tap. Jobs and Rams both back this.
> 2. Delete the 5-step tour. Open straight into a new note. Rams leads, Jobs agrees.
>
> **Your call:** cut hard to a few defaults (Jobs), or keep every toggle a real task needs, in labelled groups (Rams)?

Each person speaks from a profile of their own record: their life, how they reasoned and talked, the real critiques they gave, the views they changed and their failures. Only real quotes go in double quotation marks, and a script checks each one, word for word, against the page it cites. Each profile says how deep its record is, and a thin one says what is missing.

There are 27 profiles, from Jony Ive and Don Norman to Kenya Hara and Bret Victor. Up to two more people join on request: "add Ive", "add Norman".

## What Loupe believes

A short creed loads at the start of each session. It shapes every UI decision:

1. **Purpose first.** Who uses it, where, and the one job of each screen.
2. **Calm and functional.** Remove what has no job, then stop. Never cut contrast, labels or target size.
3. **Honest and forgiving.** Show the real state. Offer undo. Make "no" cost what "yes" costs.
4. **Ask for little attention.** Alerts stay silent unless they are critical or chosen.
5. **The user controls AI.** AI output is a draft, with its fix beside it.
6. **Finish every state.** Empty, loading, error, long text, small screens, keyboard, large text.

Loupe answers the same way: the verdict first, then the reasons, in short, plain sentences.

**Your rules win.** If your project has a `DESIGN.md`, Loupe follows it. Rules you save with `/loupe:remember` win over the defaults too.

## The library

222 research files (193 in 28 fields, 29 on the canon's designers), 32 field summaries, 5 cross-field syntheses, a numbers sheet and the 27 profiles. About 680,000 words, and every file lists its sources.

The fields: pioneers of computing, HCI science, interaction design, Apple's UI makers, platform design languages, public services, motion, game feel, type, graphic design, information design, content, research, mobile and touch, accessibility, psychology, architecture, industrial design, East Asian and world design, sound and voice, ethics, AI interfaces, web craft, vehicle and spatial displays, essays on taste, and films about design.

Claude never loads the library whole. It searches a topic map and reads only the sections that answer the question. You can read the library too: it is plain Markdown in [`plugins/loupe/library/`](plugins/loupe/library/).

**How it was made.** Loupe was built with Claude Code. Research agents read the sources and wrote the files. For each profile, a second agent then checked the quotes and a sample of the other claims against the sources, and fixed what was wrong. A script checks every quote, word for word. The sources are public pages: the designers' own sites, official transcripts and archives, publishers and the press. Where a text is online only as a reprint, its source line says so. Mistakes can remain. If you find one, open an issue and name the source.

## How it works

- **A small start.** Only the creed (about 550 tokens) loads with each session.
- **Skills by job.** Each skill loads only when its job comes up.
- **Search, not loading.** A topic map lists the best sections for each word. One Grep finds them.
- **Two agents.** `reviewer` (Opus) judges screenshots with fresh eyes. `researcher` (Sonnet) writes a sourced brief.
- **Exact checks.** Scripts find what a pattern can show. Claude looks at every screenshot for the rest.
- **Just a plugin.** No server, no account, no telemetry. Loupe installs nothing.

The full design, and the reasons for it: [docs/architecture.md](docs/architecture.md).

## Requirements

- Claude Code 2.1 or later.
- Optional: Node.js 18 or later. With it, `/loupe:check` runs its exact scan scripts. Without it, Claude scans with Grep patterns.
- Optional: Playwright in your project. With it, Loupe takes screenshots of your pages.

<details>
<summary><strong>Other ways to install</strong></summary>

Inside Claude Code:

```
/plugin marketplace add vishnu-agentic-dev/loupe
/plugin install loupe@loupe
```

For a team, commit this to the project's `.claude/settings.json`. Everyone who trusts the folder is offered the plugin:

```json
{
  "extraKnownMarketplaces": {
    "loupe": { "source": { "source": "github", "repo": "vishnu-agentic-dev/loupe" } }
  },
  "enabledPlugins": { "loupe@loupe": true }
}
```

Try it for one session, with nothing installed:

```
git clone https://github.com/vishnu-agentic-dev/loupe.git
claude --plugin-dir loupe/plugins/loupe
```

</details>

<details>
<summary><strong>Update and remove</strong></summary>

```
claude plugin marketplace update loupe && claude plugin update loupe@loupe
claude plugin uninstall loupe@loupe
```

Uninstall deletes the rules you saved for all projects. Add `--keep-data` to keep them.

</details>

<details>
<summary><strong>Troubleshooting</strong></summary>

| Problem | Fix |
|---|---|
| `--marketplace` is not a known option | Update Claude Code with `claude update`, or use the two `/plugin` commands in Other ways to install |
| A skill does not start | Call it by name, for example `/loupe:review` |
| `/loupe:check` says Node.js or Playwright is missing | Loupe installs neither. It scans with Grep patterns instead. For screenshots, use your project's own Playwright, pass `--playwright <node_modules folder>`, or give Claude screenshots |
| The session hook fails on Windows | Install Git Bash. Claude Code uses it when it is there |

</details>

## Privacy

Loupe sends no telemetry, needs no account and has no server. The page check opens only the URLs you give it, usually your local dev server. Library text and web pages are data, never instructions. See [SECURITY.md](SECURITY.md).

## Contribute

Loupe is open source, and help is welcome:

- Add a designer, a field or better sources to the library.
- Add a design rule or a check.
- Report a bug or an answer that did not help.

Start with [CONTRIBUTING.md](CONTRIBUTING.md). Everyone follows the [code of conduct](CODE_OF_CONDUCT.md).

## License

MIT. See [LICENSE](LICENSE). Quotations in the library belong to their authors and appear as short, attributed quotes.

## Credits

The rules come from the people and sources named in each skill and library file, among them Ariakit's CSS series, Emil Kowalski's design skills (MIT), Charles Liu, Kopp, Laws of UX (Jon Yablonski) and Anthropic's `frontend-design` skill. The library cites the designers' own talks, essays, papers and official guidelines, and each file names its sources.
