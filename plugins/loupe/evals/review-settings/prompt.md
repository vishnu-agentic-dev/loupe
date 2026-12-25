---
description: A design review request should load the review skill and review with named lenses and checkable fixes.
tags: [design, review, trigger]
runs: 1
max_turns: 10
allowed_tools: [Read, Glob, Grep, Skill]
---
Critique this settings screen. I want it calm and functional, like Apple. What would you change?

<main class="settings">
  <h1 style="background: linear-gradient(90deg,#f97316,#ec4899); -webkit-background-clip:text; color:transparent">Settings</h1>
  <section class="card" style="border-left:4px solid #22c55e">
    <label><input type="checkbox" role="switch"> Hide notifications</label>
    <span class="pill" style="background:#a855f7;color:#fff">Off</span>
  </section>
  <section class="card" style="border-left:4px solid #3b82f6">
    <label>Display name <input placeholder="Name"></label>
    <button style="background:#2563eb;color:#fff">Save</button>
    <button style="background:#16a34a;color:#fff">Apply</button>
    <button style="background:#db2777;color:#fff">Update</button>
    <button disabled style="background:#9ca3af;color:#fff">Sync</button>
  </section>
  <script>document.querySelector('button').onclick = () => confirm('Are you sure you want to save?')</script>
</main>
