// pbt.mjs: a small property-based testing helper for node:test. Seeded, with shrinking, no dependencies.
// A generator is { gen(rand) -> value, shrink(value) -> simpler values }.
// forAll(gen, prop) runs prop on many values. prop fails when it throws or returns false. On a failure
// the value is shrunk to a small one that still fails, and the error gives the seed to repeat the run.
// PBT_SEED=<n> repeats a run. PBT_RUNS=<n> sets the number of values.

export function rng(seed) { // mulberry32
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), a | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const int = (lo, hi) => ({
  gen: (r) => lo + Math.floor(r() * (hi - lo + 1)),
  *shrink(v) { const to = lo <= 0 && hi >= 0 ? 0 : lo; for (let d = v - to; d !== 0; d = Math.trunc(d / 2)) yield v - d; },
});

export const pick = (items) => ({
  gen: (r) => items[Math.floor(r() * items.length)],
  *shrink(v) { const i = items.indexOf(v); for (let j = 0; j < Math.min(i, 16); j++) yield items[j]; },
});

export const array = (g, min = 0, max = 8) => ({
  gen: (r) => Array.from({ length: min + Math.floor(r() * (max - min + 1)) }, () => g.gen(r)),
  *shrink(a) {
    if (a.length > min) { yield a.slice(0, min); for (let i = 0; i < a.length; i++) yield [...a.slice(0, i), ...a.slice(i + 1)]; }
    for (let i = 0; i < a.length; i++) for (const s of g.shrink(a[i])) yield [...a.slice(0, i), s, ...a.slice(i + 1)];
  },
});

// to: value from the inner generator's value. from: the way back, so the mapped value can shrink.
export const map = (g, to, from) => ({ gen: (r) => to(g.gen(r)), *shrink(v) { if (from) for (const s of g.shrink(from(v))) yield to(s); } });

export const string = (alphabet, min = 0, max = 12) => map(array(pick([...alphabet]), min, max), (a) => a.join(''), (s) => [...s]);

export const tuple = (...gs) => ({
  gen: (r) => gs.map((g) => g.gen(r)),
  *shrink(t) { for (let i = 0; i < gs.length; i++) for (const s of gs[i].shrink(t[i])) yield t.map((x, j) => (j === i ? s : x)); },
});

// One of several generators. A value shrinks with the generator that made it, when that is known.
export const oneOf = (...gs) => {
  const from = new WeakMap(), prim = new Map();
  const tag = (v, g) => { if (v && typeof v === 'object') from.set(v, g); else prim.set(v, g); return v; };
  return {
    gen: (r) => { const g = gs[Math.floor(r() * gs.length)]; return tag(g.gen(r), g); },
    *shrink(v) { const g = (v && typeof v === 'object' ? from.get(v) : prim.get(v)); if (g) for (const s of g.shrink(v)) yield tag(s, g); },
  };
};

const failure = (prop, v) => {
  try { return prop(v) === false ? 'the property returned false' : null; } catch (e) { return (e && e.message) || String(e); }
};

export function forAll(g, prop, { runs = Number(process.env.PBT_RUNS) || 200, seed = Number(process.env.PBT_SEED) || 20261225 } = {}) {
  const r = rng(seed);
  for (let k = 1; k <= runs; k++) {
    let v = g.gen(r);
    let why = failure(prop, v);
    if (!why) continue;
    for (let n = 0, smaller = true; smaller && n < 500; n++) {
      smaller = false;
      for (const s of g.shrink(v)) { const w = failure(prop, s); if (w) { v = s; why = w; smaller = true; break; } }
    }
    throw new Error(`property failed on value ${k} of ${runs} (PBT_SEED=${seed}). Smallest failing value: ${JSON.stringify(v)}\n${why}`);
  }
}
