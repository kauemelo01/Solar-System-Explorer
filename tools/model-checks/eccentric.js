// Eccentric trails (e >= 0.3: comets, eccentric moons and asteroids) are sampled evenly in u = warpU(t), a mix of time and of eccentric
// anomaly between the body's perihelia. For each eccentric body, at full and lowest detail, both trail-sampling speeds, a 30-year and a
// 250-year trail, and three dates (start, now, end of the app's range), as syncTrail sets them up, u is finite and increasing over the
// time the trail's samples reach back, and forward by 3 orbits (found in the app's order: the date, then back over the trail, then forward).
// (Turning u back into time, invU, is checked by rebuild.js, from neighbouring samples as the app does.)
// Prints one line per problem; exit code 1 if there is any.
// node eccentric.js [from to]   (a slice of the eccentric bodies, to run in parallel; default: all)
const T = require('./app.js'), lo = T.JD_MIN - 91312.5 - 400, list = T.eccentric;
const [i0 = 0, i1 = list.length] = process.argv.slice(2).map(Number);
let bad = 0; const say = m => { bad++; console.log(m); };
for (const o of list.slice(i0, i1)) {
  const cap = o.major ? 6000 : 2000;
  for (const U0 of [240, 60]) for (const f of [1, .125]) for (const L of [10957.5, 91312.5]) for (const start of [T.JD_MIN, Date.now() / 864e5 + 2440587.5, T.JD_MAX]) {
    // the trail's parameters, as syncTrail computes them (step from the body's own period)
    const orbits = Math.floor(L / o.P) + 2; let U = Math.max(24, Math.min(U0, Math.floor(cap * .6 / orbits))); U = Math.max(6, Math.round(U * f));
    const step = Math.min(3, o.P / (180 * f), L / (240 * f)), capF = Math.max(32, Math.round(cap * f)), dt0 = Math.max(step, L / Math.max(1, capF - orbits * U));
    const N = Math.min(capF, orbits * U + Math.ceil(L / dt0) + 2), span = Math.min(L, N / (1 / dt0 + U / o.P));
    o.pw = null;   // a new trail: no perihelia found yet
    const a0 = Math.max(lo, start - span - 3 * o.P), b0 = Math.min(T.JD_MAX, start + 3 * o.P), tag = `${o.id} U=${U} L=${L} from ${T.yr(start)}`;
    let prev = null, nonfin = 0, dec = 0;
    for (let i = 0; i <= 400; i++) { const u = T.warpU(o, start - (start - a0) * i / 400, dt0, U); if (!Number.isFinite(u)) { nonfin++; prev = null; continue; } if (prev !== null && u >= prev) dec++; prev = u; }
    prev = T.warpU(o, start, dt0, U);
    if (b0 > start) for (let i = 1; i <= 200; i++) { const u = T.warpU(o, start + (b0 - start) * i / 200, dt0, U); if (!Number.isFinite(u)) { nonfin++; prev = null; continue; } if (prev !== null && u <= prev) dec++; prev = u; }
    if (nonfin) say(`${tag}: u not finite at ${nonfin} times`);
    if (dec) say(`${tag}: u not increasing at ${dec} steps`);
  }
}
console.log(`eccentric trails: bodies ${i0}-${Math.min(i1, list.length)} of ${list.length} checked, ${bad} problems`);
process.exitCode = bad ? 1 : 0;
