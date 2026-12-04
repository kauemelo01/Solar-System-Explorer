// Every fitted orbit (moons and small bodies, in time windows or as one orbit) is extended beyond the span it was fitted to. This
// compares the body's speed along its orbit at the start and end of the app's date range with its speed at the edge of its fitted span,
// and lists those more than LIMIT (default 1%) apart, or turned negative. The speed is the rate of the mean longitude, the mean anomaly
// (from the app's moonOrbit) plus the drifts of the pericentre and the node: on a nearly circular orbit a fit can move motion between them.
// Exit code 1 if any windowed fit is listed (a one-orbit fit's slow change of speed is part of its fitted model, and is only listed).
// node motion.js [limit]
const T = require('./app.js'), J = T.J2000, LIMIT = +(process.argv[2] || .01);
const winOf = (W, t) => { let k = 0; while (k < W.length - 1 && t > W[k][1]) k++; return k; };   // as the app's winOf
const n = (o, jd) => {   // degrees per day
  const W = o.fit.w, q = W ? W[winOf(W, jd - J)].slice(2) : o.fit.g;
  return T.moonOrbit(o, jd + 1).M - T.moonOrbit(o, jd).M + q[3] + q[5]; };
let listed = 0, windowed = 0, fitted = 0;
for (const o of T.OBJ) {
  if (!o.fit) continue; fitted++;
  const W = o.fit.w, kind = W ? (o.fit.sb ? 'small body, windows' : 'moon, windows') : 'one orbit';
  const lo = W ? W[0][0] + J : (o.fit.t ? o.fit.t[0] + J : J - 73048.5), hi = W ? W[W.length - 1][1] + J : (o.fit.t ? o.fit.t[1] + J : J + 18627.5);
  const r0 = n(o, T.JD_MIN) / n(o, lo + 1), r1 = n(o, T.JD_MAX - 1) / n(o, hi - 2);
  if (Math.abs(r0 - 1) > LIMIT || Math.abs(r1 - 1) > LIMIT) {
    listed++; if (W) windowed++;
    console.log(`${o.id.padEnd(18)} ${kind.padEnd(20)} speed at ${T.yr(T.JD_MIN)} x${r0.toFixed(4)}, at ${T.yr(T.JD_MAX)} x${r1.toFixed(4)} its value at the edge of the fit${r0 < 0 || r1 < 0 ? '  (turned backwards)' : ''}`);
  }
}
console.log(`fitted orbits: ${fitted} checked, ${listed} more than ${LIMIT * 100}% from the edge of their fit (${windowed} windowed)`);
process.exitCode = windowed ? 1 : 0;
