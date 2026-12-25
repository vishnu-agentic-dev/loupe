# The prototype

A clickable sketch of the main journey, in one HTML file, where a Look panel switches every option live. It is not the app. Its job is to let the user feel the options before they pick.

## Rules

- **One file that opens with a double-click.** Inline CSS and JS. No build, no install, no CDN, no network calls. Fonts sit in a `fonts/` folder beside the file and load by relative path. Icons are an inline SVG sprite.
- **Real screens, real content.** Use the main journey's screens and realistic data (names, numbers, long words, each language the product ships). No lorem ipsum.
- **Every option switches live.** One `data-*` attribute on `<html>` per choice row. The CSS reads the attributes and sets custom properties.
- **Neutral start.** It opens on a neutral combination and says, in the panel, that this is not a pick.
- **Shareable.** The current combination is in the URL hash, so the user can send "this one".
- **Remembered.** The panel saves the choice in localStorage.
- **Motion included.** Hovers, presses, page transitions and signature moments all run, and reduced motion is respected.
- **Phone and laptop.** It works at 390 px and 1280 px. A phone screen can show as a centred column on a laptop.

## Skeleton

```html
<!doctype html>
<html lang="en" data-dir="A" data-type="T1" data-shape="S2" data-finish="F1" data-hover="H1">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Prototype: not the app</title>
<style>
  @font-face { font-family: "T1"; src: url("fonts/t1.woff2") format("woff2"); font-display: swap; }
  :root { --ease-out: cubic-bezier(0.23, 1, 0.32, 1); }
  /* Placeholder greys: replace them with the directions from your research. */
  [data-dir="A"] { --base: #fff; --ink: #111; --action: #333; --accent: #777; }
  [data-dir="B"] { --base: #f4f4f4; --ink: #000; --action: #000; --accent: #555; }
  [data-type="T1"] { --font: "T1", system-ui, sans-serif; }
  [data-shape="S1"] { --r-button: calc(0.5em + 0.5lh); }
  [data-shape="S2"] { --r-button: 12px; }
  body { margin: 0; background: var(--base); color: var(--ink); font-family: var(--font); }
  .screen:not(.is-on) { display: none; }
</style>
</head>
<body>
  <main>
    <section class="screen is-on" id="home">...</section>
    <section class="screen" id="detail">...</section>
  </main>
  <dialog id="look">
    <p>The Look panel. The first combination is not a pick.</p>
    <fieldset><legend>Direction</legend>
      <label><input type="radio" name="dir" value="A" checked> A</label>
      <label><input type="radio" name="dir" value="B"> B</label>
    </fieldset>
  </dialog>
  <button id="look-open" type="button">Look</button>
<script>
  const root = document.documentElement;
  const rows = ["dir", "type", "shape", "finish", "hover"];
  const read = () => Object.fromEntries(rows.map((r) => [r, root.dataset[r]]));
  const apply = (picks) => {
    for (const [row, code] of Object.entries(picks)) if (code) root.dataset[row] = code;
    location.hash = rows.map((r) => root.dataset[r]).join("-");
    localStorage.setItem("look", JSON.stringify(read()));
  };
  const saved = location.hash.slice(1).split("-");
  if (saved.length === rows.length) apply(Object.fromEntries(rows.map((r, i) => [r, saved[i]])));
  else apply(JSON.parse(localStorage.getItem("look") || "{}"));
  document.getElementById("look-open").onclick = () => document.getElementById("look").showModal();
  document.getElementById("look").addEventListener("change", (e) => apply({ [e.target.name]: e.target.value }));
</script>
</body>
</html>
```

## Check

1. Open it from the file system with no network. Every screen, font and icon loads.
2. Switch every option and look at the result at 390 px and 1280 px, in each language.
3. Run `node "${CLAUDE_PLUGIN_ROOT}/skills/check/scripts/pages.mjs" --serve <prototype folder>` and fix overflow, broken words and contrast.
4. Look at the screenshots yourself before you hand it over. Without Node or Playwright, install nothing: check the markup for fixed widths and long words, and ask the user to open the file and send screenshots.
