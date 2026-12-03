// Seeded random numbers (mulberry32), so a match and every screenshot scene is
// reproducible from its seed. No Math.random anywhere in the game logic.
export function makeRng(seed) {
  let state = seed >>> 0;
  return function next() {
    state = (state + 0x6d2b79f5) >>> 0;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

/** An integer in [0, count) from the seeded rng. */
export function pickIndex(rng, count) {
  return Math.floor(rng() * count);
}

/** A new array with the items shuffled by the seeded rng (Fisher-Yates). */
export function shuffle(rng, items) {
  const out = items.slice();
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = pickIndex(rng, i + 1);
    const tmp = out[i];
    out[i] = out[j];
    out[j] = tmp;
  }
  return out;
}
