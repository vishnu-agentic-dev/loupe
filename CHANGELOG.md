# Changelog

Each release lists what changed. Versions follow [semantic versioning](https://semver.org).

## 1.0.0 (2026-12-25)

The first public release.

### Added
- Seven skills: `review`, `check`, `ask`, `perspectives`, `direction`, `remember` and `principles`.
- Two agents: `reviewer` (Opus) judges screenshots with fresh eyes. `researcher` (Sonnet) writes a sourced brief from the library.
- The design library: 222 research files, 32 field summaries, 5 cross-field syntheses, a numbers sheet and a topic map.
- 27 profiles of the canon's designers for Perspectives, built from their own words first. A second agent checked each one against its sources. `tools/verify-quotes.mjs` (`npm run quotes`) checks every quote, word for word, against the page it cites.
- The check: 58 code-scan rules and 21 browser rules, and the same scan as Grep patterns for machines without Node.js.
- The session note: the design creed and the rules for how Loupe answers.
- Tests: property tests, a recall test on 36 real questions, checks of the plugin structure, and checks of the profiles (shape, source markers, honest depth labels). Evals for the skills.
