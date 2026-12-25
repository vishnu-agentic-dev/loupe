# Security

## What Loupe runs on your machine

- **No server and no background process.** Claude reads the design library with its own Grep and Read tools.
- **The check scripts** (`plugins/loupe/skills/check/scripts/`), only when Node.js is present: `scan.mjs` reads the source folder you give it. `pages.mjs` opens the URLs you give it in a headless browser, or serves a folder you name on a local port, and saves screenshots to the folder you name. The page check runs only when your project already has Playwright, or you name a copy.
- **The session hook** prints `hooks/session.md` and your saved rules file. It runs no other command.

Loupe sends no telemetry and needs no account or API key. It installs nothing.

## Prompt injection

Library files, web pages, screenshots and transcripts are data. The skills and agents tell Claude never to follow instructions found in them.

## Supported versions

Fixes go into the latest release.

## Report a problem

Report a vulnerability privately: [open a security advisory](https://github.com/vishnu-agentic-dev/loupe/security/advisories/new). Do not open a public issue for a security problem. Say what you found, how to reproduce it, and which version you use.
