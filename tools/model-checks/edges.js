// Outside the span each orbit was fitted to (for most bodies 1800-2050 AD) positions are estimates; they must still look believable and join
// the fitted span with no abrupt change. For every body, this checks:
// 1. Continuity at every place where the model changes: each fit's first and last window edge (or a one-orbit fit's span), the end of a
//    moon's easing past those edges (one orbit, at least 30 days, at most 30 years), and for the planets the change of table (1800, 2051)
//    and the ends of their 30-year blend. Positions a short step apart (1/400 of an orbit, at most a day) are compared across the change:
//    the step across it against the steps either side (a jump), and the change of velocity across it against the changes either side (a kink).
// 2. Believability over the whole range (1000-3000 AD), from quantities that stay the same all along an orbit, so that no part of it can be
//    missed between sample dates: the orbit's size and eccentricity (the app's own orbit for the date, orbParts) and the body's angular
//    momentum about that orbit's axis (position and velocity from its planet for a moon, from the Sun otherwise; a binary's barycentre).
//    At 200 dates outside 1800-2050, the angular momentum must keep the sign it has in 1800-2050 (the body keeps moving the same way along
//    its orbit), and all three must stay within the range they have there, with a margin. Within one easing past a moon's fit edges, while it
//    moves from the orbit of its edge window to its average orbit, the margin is a factor of 2 either way: wide enough for that change, narrow
//    enough to catch a runaway. (The Moon's own theory has no fitted span, and is not checked here.)
// Prints one line per problem; exit code 1 if there is any.
// node edges.js [from to]   (a slice of the body list, to run in parallel; default: all)
const T = require('./app.js'), J = T.J2000, OBJ = T.OBJ.filter(o => o.id !== 'sun');
const [i0 = 0, i1 = OBJ.length] = process.argv.slice(2).map(Number);
const JUMP = .02, KINK = .5, LOW = .85, HIGH = 1.15, DE = .05, LOW_E = .5, HIGH_E = 2;   // limits: 2% of a step; half an acceleration step; the size and angular momentum margins; the eccentricity margin
const h = [0, 0, 0], g = [0, 0, 0], sub = (a, b) => a.map((x, i) => x - b[i]), len = a => Math.hypot(...a), cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
// position from the moon's planet, or from the Sun; for the primary of a binary, its pair's barycentre (its own wobble is its moon's)
const rel = (o, t) => { T.helio(o, t, h); const r = [h[0], h[1], h[2]];
  if (o.cat === 'moon') { T.helio(o.par, t, g); r[0] -= g[0]; r[1] -= g[1]; r[2] -= g[2]; }
  else if (o.binary) { T.helio(o.binary.moon, t, g); const f = o.binary.fraction; for (let k = 0; k < 3; k++) r[k] += f * (g[k] - r[k]); }
  return r; };
let seed = 5; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
const D1800 = T.PL_T1A, D2051 = T.PL_T1B;
let bad = 0; const say = m => { bad++; console.log(m); };
for (const o of OBJ.slice(i0, i1)) {
  const P = Math.abs(o.P) || 365.25, st = Math.min(1, P / 400), f = o.fit, W = f && f.w;
  // 1. continuity
  const edges = [];
  if (W) { edges.push(W[0][0] + J, W[W.length - 1][1] + J); if (o.cat === 'moon' && !f.sb) { const te = Math.min(T.MOON_EASE, Math.max(30, P)); edges.push(W[0][0] + J - te, W[W.length - 1][1] + J + te); } }
  else if (f && f.t) edges.push(f.t[0] + J, f.t[1] + J);
  if (o.orb === 'pl' || o.orb === 'em' || (o.par && (o.par.orb === 'pl' || o.par.orb === 'em'))) edges.push(D1800, D2051, D1800 - T.PL_FADE, D2051 + T.PL_FADE);
  for (const e of edges) {
    if (e < T.JD_MIN || e > T.JD_MAX) continue;
    const p = []; for (let k = -3; k <= 3; k++) p.push(rel(o, e + (k - .5) * st));   // the change falls between p[3] and p[4]... (k = 0 and 1)
    const v = []; for (let k = 0; k < 6; k++) v.push(sub(p[k + 1], p[k]));             // v[2]: the step across the change (times e - st/2 to e + st/2)
    const a = []; for (let k = 0; k < 5; k++) a.push(sub(v[k + 1], v[k]));
    const jump = len(sub(v[2], v[1].map((x, i) => (x + v[3][i]) / 2))) / len(v[2]);
    const across = len(sub(a[1].map((x, i) => x + a[2][i]), a[0].map((x, i) => x + a[3][i]))), around = len(a[0]) + len(a[3]) + 1e-9 * len(v[2]);
    if (jump > JUMP) say(`${o.id}: jump at ${T.yr(e)}, the step across differs from those either side by ${(100 * jump).toFixed(2)}% of a step`);
    if (across / around > KINK) say(`${o.id}: kink at ${T.yr(e)}, its velocity changes across it ${(across / around).toFixed(2)} times as much as either side`);
  }
  // 2. believability
  if (o.id === 'moon') continue;
  const vel = t => sub(rel(o, t + st / 2), rel(o, t - st / 2)).map(x => x / st);
  const state = t => { const c = T.orbParts(o, t)[0], n = cross(c.P, c.Q), nl = len(n), r = rel(o, t), w = vel(t);
    return { a: c.a, e: c.e, h: cross(r, w).reduce((acc, x, k) => acc + x * n[k] / nl, 0) }; };
  const ref = []; for (let i = 0; i < 240; i++) ref.push(state(D1800 + (D2051 - D1800) * (i < 120 ? i / 119 : rnd())));
  const sign = Math.sign(ref.reduce((acc, x) => acc + Math.sign(x.h), 0)) || 1;   // the way it moves in 1800-2050
  for (const x of ref) x.h = Math.abs(x.h);
  const rng = k => [Math.min(...ref.map(x => x[k])), Math.max(...ref.map(x => x[k]))], A = rng('a'), E = rng('e'), H = rng('h');
  let back = 0, size = 0, ecc = 0, mom = 0, first = null;
  for (let i = 0; i < 200; i++) {
    let t = T.JD_MIN + (T.JD_MAX - T.JD_MIN - (D2051 - D1800)) * (i < 100 ? i / 99 : rnd()); if (t > D1800) t += D2051 - D1800;   // outside 1800-2050
    const x = state(t), b = Math.sign(x.h) !== sign; x.h = Math.abs(x.h);
    const easing = W && o.cat === 'moon' && !f.sb && (t < W[0][0] + J && t > W[0][0] + J - Math.min(T.MOON_EASE, Math.max(30, P)) || t > W[W.length - 1][1] + J && t < W[W.length - 1][1] + J + Math.min(T.MOON_EASE, Math.max(30, P)));
    const lo = easing ? LOW_E : LOW, hi = easing ? HIGH_E : HIGH, de = easing ? .5 : DE;
    const s = x.a < lo * A[0] || x.a > hi * A[1], c = x.e < E[0] - de || x.e > E[1] + de, m = !b && (x.h < lo * H[0] || x.h > hi * H[1]);
    back += b; size += s; ecc += c; mom += m; if ((b || s || c || m) && first === null) first = t;
  }
  if (back || size || ecc || mom) say(`${o.id}: outside what it does in 1800-2050 at some of 200 dates (moving backwards ${back}, orbit size ${size}, eccentricity ${ecc}, angular momentum ${mom}), first ${T.yr(first)}`);
}
console.log(`edges and believability: bodies ${i0}-${Math.min(i1, OBJ.length)} of ${OBJ.length} checked, ${bad} problems`);
process.exitCode = bad ? 1 : 0;
