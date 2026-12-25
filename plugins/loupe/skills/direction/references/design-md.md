# DESIGN.md template

DESIGN.md is the one design file the build reads. It owns the look. Other files point to it. Write it after the picks and keep it current when the look changes.

```markdown
# Design

The look of <product>. Picked on <date> from design-direction/direction.md. This file owns every design fact; the tokens file holds the values.

## 1. The picks

| Row | Pick |
|---|---|
| Direction | <code and name> |
| Type | <code, family, roles> |
| ... | ... |

## 2. Principles for this product

Three to five lines on what makes this product's look its own, and where its one bold thing is.

## 3. Colour

| Token | Value | Job | Contrast |
|---|---|---|---|
| --base | #... | Page background | |
| --ink | #... | Body text | x:1 on --base |
| --action | #... | Buttons and links | x:1 with white text |
| --accent | #... | <its one job> | |
| --success / --warning / --danger / --info | #... | States | |

Rules: one job per colour; job colours stay distinct from each other and from the brand; no raw colours in components.

## 4. Type

Families, files and licences; the sizes (3–4 per page) with their roles; tracking; line length; scripts and their size factor; mono for <what>.

## 5. Shape and space

Radii (outer and nested rule), spacing scale, borders, shadows (which ones, and their job).

## 6. Components

For each shared part (button, input, chip, card, tabs, menu, toast, dialog): anatomy, variants, states, sizes, and the craft rules it uses.

## 7. Motion

Durations, curves, which micro-interactions and transitions, the signature moments, and the reduced-motion behaviour.

## 8. Icons and images

The icon set, size, weight, filled-state rule. Image rules, or "no photos".

## 9. Words

Voice in one line, sentence case, button verbs, error and empty-state patterns, terms to use and to avoid.

## 10. Do not

The AI tells this product must avoid (link the AI tells list of loupe:check), plus any product-specific don'ts.

## 11. Checks

The commands that keep the look honest: the token scan, loupe:check, the screenshot run.
```
