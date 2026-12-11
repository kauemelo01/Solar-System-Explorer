// Every body's position is finite at 301 dates from the start of the app's range minus its longest trail (250 years) to its end, and
// every orbit outline at 61 dates across the range (8 points each). Prints one line per problem; exit code 1 if there is any.
// node positions.js [from to]   (a slice of the body list, to run in parallel; default: all)
const T = require('./app.js'), { OBJ, helio } = T, lo = T.JD_MIN - 91312.5 - 400, fin = a => a.every(Number.isFinite);
const [i0 = 0, i1 = OBJ.length] = process.argv.slice(2).map(Number);
let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
const dates = []; for (let i = 0; i <= 150; i++) dates.push(lo + (T.JD_MAX - lo) * i / 150); for (let i = 0; i < 150; i++) dates.push(lo + (T.JD_MAX - lo) * rnd());
const h = [0, 0, 0], q = [0, 0, 0]; let bad = 0;
for (const o of OBJ.slice(i0, i1)) {
  let n = 0, first = null;
  for (const d of dates) { helio(o, d, h); if (!fin(h)) { n++; if (first === null) first = d; } }
  if (n) { bad++; console.log(`${o.id}: position not finite at ${n} of ${dates.length} dates, first ${T.yr(first)}`); }
  if (T.OUTLINED.includes(o.id) || o.orb === 'sat') {
    let m = 0; for (let i = 0; i <= 60; i++) { const parts = T.orbParts(o, T.JD_MIN + (T.JD_MAX - T.JD_MIN) * i / 60); for (let k = 0; k < 8; k++) { T.orbPt(parts, k * Math.PI / 4, q); if (!fin(q)) m++; } }
    if (m) { bad++; console.log(`${o.id}: ${m} outline points not finite`); }
  }
}
console.log(`positions and outlines: bodies ${i0}-${Math.min(i1, OBJ.length)} checked, ${bad} with problems`);
process.exitCode = bad ? 1 : 0;
