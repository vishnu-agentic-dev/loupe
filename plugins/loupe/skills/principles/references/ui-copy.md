# UI copy

Words are part of the interface. Write them for a busy reader who may read the product in a second language.

## Rules

- Name things in the user's terms, never in the system's ("Payment failed", not "Error 402: transaction declined by gateway").
- Use one word for one thing everywhere. If a button says "Remove", the toast does not say "Deleted".
- Use sentence case for headings, buttons, labels and menu items.
- Put the words that tell items apart first, so people can scan ("Invoices, March" before "March invoices" in a list of months).
- Keep it short, but never vague. Cut "please", "simply", "just" and "easily".
- No em dashes, no buzzwords (seamless, powerful, effortless, unlock, elevate), no exclamation marks in system messages.
- Every number has its context and its unit ("3 of 5 steps", "12 MB of 50 MB").

## Shapes that work

| Text | Shape |
|---|---|
| Button | A verb and an object that says what happens: "Save changes", "Send invoice". Never "OK", "Submit" or "Click here" |
| Toast | Repeats the button's verb: "Saved", "Invoice sent". A few words, about 1.5 s. Anything to read or act on goes in the page or a dialog, not a toast |
| Error message | What happened, why, and the fix, in the user's words. No "please", "sorry" or "oops", and never only "invalid". It stays until the user acts. Put it next to the field, and add an error summary at the top of a long form |
| Empty state | What will appear here, and the one action that fills it ("Your invoices will appear here. Create your first invoice.") |
| Confirmation | Only before a permanent loss that the user may not expect. Name the thing and the loss: "Delete 'Q3 report'? You cannot undo this." The buttons repeat the verb: "Delete report" and "Keep it". Prefer undo |
| Progress | A noun and a verb ("Summarising 3 pages", "Uploading 2 of 7 photos"), never only "Loading..." or "Thinking..." |
| Disabled control | Says why, and what will enable it ("Add a title to publish") |
| Assistant copy (AI) | Plain and direct. No "I'd love to help!", no "As an AI", no promotion. Say what it did and what the user can change. Feedback buttons say what changes ("Show fewer like this") |
| Placeholder | An example of a good answer, never the label. The label stays visible above the field |
| Link | Makes sense out of context: "Read the pricing guide", not "here" or "learn more" |
| Page title | 40 to 60 characters, the distinctive word first, the product name last |

## Check

- Read each screen's words alone, without the visuals. The task still makes sense.
- Every button, toast and error for one action uses the same verb.
- The loupe:check scan finds no copy tells: `node "${CLAUDE_PLUGIN_ROOT}/skills/check/scripts/scan.mjs" <folder> --only C1,C2,C3,C4,C5,C11,C12,C13,C14`. Without Node, Grep with the C rows of `${CLAUDE_PLUGIN_ROOT}/skills/check/references/grep.md`.

## Sources

GOV.UK and the content style guides (`library/06-public-service/`, `library/13-ia-content/`), screen reader practice (`library/16-accessibility/`), WeChat and Toss on toasts (`library/20-east-asia/`), and the human-AI guidelines (`library/24-ai-interfaces/`). Paths are under the plugin root.
