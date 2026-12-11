// Outside the span each orbit was fitted to (for most bodies 1800-2050 AD) positions are estimates; they must still look believable and join
// the fitted span with no abrupt change. For every body, this checks:
// 1. Continuity at every place where the model changes: each fit's first and last window edge (or a one-orbit fit's span), the end of a
//    moon's easing past those edges (one orbit, at least 30 days, at most 30 years), and for the planets the change of table (1800, 2051)
//    and the ends of their 30-year blend. Positions a short step apart (1/400 of an orbit, at most a day) are compared across the change:
//    the step across it against the steps either side (a jump), and the change of velocity across it against the changes either side (a kink).
//    The orbit outline (orbParts) must not jump there either: across 2 seconds, no point of it may move by more than 0.1% of its size.
// 2. Believability over the whole range (1000-3000 AD), from quantities that stay the same all along an orbit, so that no part of it can be
//    missed between sample dates: the orbit's size and eccentricity (the app's own orbit for the date, orbParts) and the body's angular
//    momentum about that orbit's axis (position and velocity from its planet for a moon, from the Sun otherwise; a binary's barycentre).
//    At 200 dates outside 1800-2050, and 60 more across each moon's easing and as long again after it, the angular momentum must keep the
//    sign it has in 1800-2050 (the body keeps moving the same way along its orbit), and all three must stay within the range they have
//    there, with a margin. Within a moon's easing, while it moves from the orbit it has at the edge to its average orbit, the range also
//    takes in the orbit it starts from, with a margin of a factor of 2 either way, and the direction of motion is judged about its usual
//    orbit's axis (the orbit it is easing between changes too fast to be a reference). At every one of those dates, too, the body must be
//    no more than 15% farther from its planet (or the Sun) than the farthest point of its orbits in 1800-2050 (their apocentres): this is
//    what catches a moon carried far out.
//    For a moon fitted in 3 windows or more, "in 1800-2050" leaves out its first and last windows: a short edge window can hold an orbit far
//    from the moon's usual one, which must not count as usual. A window elsewhere can too (S/2023 S 44's for 2040-2042 reads 244 million km
//    and e 0.95); the app leaves such windows out of a moon's average orbit and draws their orbit with its average size (fitHalves, ellC), so
//    through orbParts they do not widen the range. (The Moon's own theory has no fitted span, and is not checked here.)
// Prints one line per problem; exit code 1 if there is any.
// node edges.js [from to]   (a slice of the body list, to run in parallel; default: all)
const T = require('./app.js'), J = T.J2000, OBJ = T.OBJ.filter(o => o.id !== 'sun');
const [i0 = 0, i1 = OBJ.length] = process.argv.slice(2).map(Number);
const OUTLINE = .001, OUT_N = 360, SEC = 1 / 86400;   // the outline: largest move across an edge, as a fraction of its size; its points; half the time across
const JUMP = .02, KINK = .5, LOW = .85, HIGH = 1.15, DE = .05, LOW_E = .5, HIGH_E = 2;   // limits: 2% of a step; half an acceleration step; the size and angular momentum margins; the eccentricity margin
const h = [0, 0, 0], g = [0, 0, 0], sub = (a, b) => a.map((x, i) => x - b[i]), len = a => Math.hypot(...a), cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
// position from the moon's planet, or from the Sun; for the primary of a binary, its pair's barycentre (its own wobble is its moon's)
const rel = (o, t) => { T.helio(o, t, h); const r = [h[0], h[1], h[2]];
  if (o.cat === 'moon') { T.helio(o.par, t, g); r[0] -= g[0]; r[1] -= g[1]; r[2] -= g[2]; }
  else if (o.binary) { const p0 = r.slice(); for (const [m, f] of o.binary.moons) { T.helio(m, t, g); for (let k = 0; k < 3; k++) r[k] += f * (g[k] - p0[k]); } }
  return r; };
// the outline's points (orbPt, around the Sun or the planet), and how far the outline moves across time e: the largest distance from a point
// of the later one to the earlier one, as a closed line through its points (so that points merely sliding along the curve, as on a nearly
// circular orbit whose pericentre is ill-defined, do not count)
const outPts = (o, t) => { const C = T.orbParts(o, t), q = [0, 0, 0], a = []; for (let i = 0; i < OUT_N; i++) { T.orbPt(C, 2 * Math.PI * i / OUT_N, q); a.push([q[0], q[1], q[2]]); } return a; };
const segDist = (p, a, b) => { const ab = sub(b, a), ap = sub(p, a), l2 = ab[0] * ab[0] + ab[1] * ab[1] + ab[2] * ab[2], u = l2 ? Math.max(0, Math.min(1, (ap[0] * ab[0] + ap[1] * ab[1] + ap[2] * ab[2]) / l2)) : 0;
  return len([ap[0] - u * ab[0], ap[1] - u * ab[1], ap[2] - u * ab[2]]); };
const outMove = (o, e) => { const A = outPts(o, e - SEC), B = outPts(o, e + SEC); let m = 0, size = 0;
  for (let j = 0; j < OUT_N; j += 2) { const p = B[j]; size = Math.max(size, len(p)); let d = Infinity; for (let i = 0; i < OUT_N; i++) d = Math.min(d, segDist(p, A[i], A[(i + 1) % OUT_N])); m = Math.max(m, d); }
  return m / size; };
let seed = 5; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
const D1800 = T.PL_T1A, D2051 = T.PL_T1B;
let bad = 0; const say = m => { bad++; console.log(m); };
for (const o of OBJ.slice(i0, i1)) {
  const P = Math.abs(o.P) || 365.25, st = Math.min(1, P / 400), f = o.fit, W = f && f.w;
  // 1. continuity
  const edges = [];
  // a moon's easing past its first and last windows, as moonOrbit times it (none for small bodies, which keep their edge orbit)
  const moonW = W && o.cat === 'moon' && !f.sb;
  const e0 = moonW ? Math.min(T.MOON_EASE, Math.max(30, P)) : 0, e1 = e0;   // as moonOrbit
  if (W) { edges.push(W[0][0] + J, W[W.length - 1][1] + J); if (moonW) edges.push(W[0][0] + J - e0, W[W.length - 1][1] + J + e1); }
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
    if (o.id !== 'moon') { const m = outMove(o, e); if (m > OUTLINE) say(`${o.id}: its outline jumps at ${T.yr(e)}, by ${(100 * m).toFixed(2)}% of its size`); }
  }
  // 2. believability
  if (o.id === 'moon') continue;
  const vel = t => sub(rel(o, t + st / 2), rel(o, t - st / 2)).map(x => x / st);
  const state = (t, axis) => { const c = T.orbParts(o, t)[0], n = axis || cross(c.P, c.Q), nl = len(n), r = rel(o, t), w = vel(t);
    return { a: c.a, e: c.e, apo: c.a * (1 + c.e), r: len(r), n: cross(c.P, c.Q).map(x => x / len(cross(c.P, c.Q))), h: cross(r, w).reduce((acc, x, k) => acc + x * n[k] / nl, 0) }; };
  const r0 = moonW && W.length >= 3 ? W[0][1] + J : D1800, r1 = moonW && W.length >= 3 ? W[W.length - 1][0] + J : D2051;   // the usual: without edge windows
  const ref = []; for (let i = 0; i < 240; i++) ref.push(state(r0 + (r1 - r0) * (i < 120 ? i / 119 : rnd())));
  const sign = Math.sign(ref.reduce((acc, x) => acc + Math.sign(x.h), 0)) || 1;   // the way it moves in 1800-2050
  for (const x of ref) x.h = Math.abs(x.h);
  const rng = k => [Math.min(...ref.map(x => x[k])), Math.max(...ref.map(x => x[k]))], A = rng('a'), E = rng('e'), H = rng('h'), FAR = Math.max(...ref.map(x => x.apo));
  const AXIS = ref.reduce((acc, x) => acc.map((y, k) => y + x.n[k]), [0, 0, 0]);   // its usual orbit's axis
  // the orbits a moon's easing starts from (just outside each edge)
  const edgeState = moonW ? [state(W[0][0] + J - .5, AXIS), state(W[W.length - 1][1] + J + .5, AXIS)] : null;
  if (edgeState) for (const x of edgeState) x.h *= sign;
  // test dates: 200 across the range outside 1800-2050, and 60 across each easing and as long again after it
  const dates = [];
  for (let i = 0; i < 200; i++) { let t = T.JD_MIN + (T.JD_MAX - T.JD_MIN - (D2051 - D1800)) * (i < 100 ? i / 99 : rnd()); if (t > D1800) t += D2051 - D1800; dates.push(t); }
  if (moonW) for (let i = 1; i <= 60; i++) dates.push(W[0][0] + J - 2 * e0 * i / 60, W[W.length - 1][1] + J + 2 * e1 * i / 60);
  let back = 0, size = 0, ecc = 0, mom = 0, far = 0, first = null;
  for (const t of dates) {
    if (t < T.JD_MIN || t > T.JD_MAX) continue;
    const side = moonW ? (t < W[0][0] + J && t > W[0][0] + J - e0 ? 0 : t > W[W.length - 1][1] + J && t < W[W.length - 1][1] + J + e1 ? 1 : -1) : -1, easing = side >= 0;
    const x = state(t, easing ? AXIS : null), b = Math.sign(x.h) !== sign; x.h = Math.abs(x.h);
    // the range: in 1800-2050; while easing, also the orbit the easing starts from, with a wider margin
    const g0 = easing ? edgeState[side] : null, span = (lo2, hi2, k) => easing ? [Math.min(lo2, g0[k]), Math.max(hi2, g0[k])] : [lo2, hi2];
    const As = span(A[0], A[1], 'a'), Es = span(E[0], E[1], 'e'), Hs = span(H[0], H[1], 'h'), lo = easing ? LOW_E : LOW, hi = easing ? HIGH_E : HIGH;
    const s = x.a < lo * As[0] || x.a > hi * As[1], c = x.e < Es[0] - DE || x.e > Es[1] + DE, m = !b && (x.h < lo * Hs[0] || x.h > hi * Hs[1]), d = x.r > HIGH * FAR;
    back += b; size += s; ecc += c; mom += m; far += d; if ((b || s || c || m || d) && first === null) first = t;
  }
  if (back || size || ecc || mom || far) say(`${o.id}: outside what it does in 1800-2050 at some dates (moving backwards ${back}, orbit size ${size}, eccentricity ${ecc}, angular momentum ${mom}, too far out ${far}), first ${T.yr(first)}`);
}
console.log(`edges and believability: bodies ${i0}-${Math.min(i1, OBJ.length)} of ${OBJ.length} checked, ${bad} problems`);
process.exitCode = bad ? 1 : 0;
