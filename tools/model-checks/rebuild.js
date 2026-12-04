// The app's own rebuild of each eccentric trail (updateWarped, after a jump in date or a new trail: from the newest sample back, each
// sample's time solved from its neighbour's), at the default trail lengths (30 years; 1 year for moons), at "1 day / s" and "1 year / s",
// on four dates. Checks every sample time is finite, in order, and where it belongs (within 1% of a sample spacing).
// Prints one line per trail with problems; exit code 1 if there is any.
// node rebuild.js [from to]   (a slice of the eccentric bodies, to run in parallel; default: all)
const T = require('./app.js'), list = T.eccentric;
const [i0 = 0, i1 = list.length] = process.argv.slice(2).map(Number);
let bad = 0;
for (const o of list.slice(i0, i1)) {
  const cap = o.major ? 6000 : 2000, L = o.cat === 'moon' ? 365.25 : 10957.5;
  for (const [speed, U0] of [[1, 240], [365.25, 60]]) for (const jd of [T.JD_MIN + L, T.J2000, Date.now() / 864e5 + 2440587.5, T.JD_MAX]) {
    // as syncTrail, with the Sun or the moon's planet held still
    const Pe = o.cat === 'moon' ? Math.min(o.P, o.par.P) : o.P; let step = Math.min(Pe / 180, L / 240); if (o.cat === 'comet') step = Math.min(step, 3);
    step = Math.min(Math.max(step, speed / 1200), L / 240);
    const orbits = Math.floor(L / o.P) + 2, U = Math.max(24, Math.min(U0, Math.floor(cap * .6 / orbits))), dt0 = Math.max(step, L / Math.max(1, cap - orbits * U)), N = Math.min(cap, orbits * U + Math.ceil(L / dt0) + 2);
    o.pw = null;
    const K = Math.floor(T.warpU(o, jd, dt0, U)); let g = jd, nan = 0, stray = 0, order = 0, prev = Infinity;
    for (let i = N - 1; i >= 0; i--) {
      g = T.invU(o, K - N + 1 + i, g, dt0, U);
      if (!Number.isFinite(g)) { nan++; continue; }
      if (Math.abs(T.warpU(o, g, dt0, U) - (K - N + 1 + i)) > .01) stray++;
      if (g >= prev) order++; prev = g;
    }
    if (nan || stray || order) { bad++; console.log(`${o.id} ${T.yr(jd)} ${speed === 1 ? '1 day/s' : '1 year/s'}: ${N} samples, not finite ${nan}, out of place ${stray}, out of order ${order}`); }
  }
}
console.log(`trail rebuilds: bodies ${i0}-${Math.min(i1, list.length)} of ${list.length} checked, ${bad} with problems`);
process.exitCode = bad ? 1 : 0;
