// Loads the app's orbit code and data from index.html into Node, for the checks in this folder.
// It takes the parts of the app's script between these markers (keep them if that code is reorganised):
//   'const MOONS=' (one line) · 'const AU=' to 'const MOONCOUNT' · 'function rng(' (one line) ·
//   'const _pa=[0,0,0],_pb' to '// after the samples shift' · 'const OUTLINED=' to '// a closed curve F(E)'
// SSE_REPO: the repository folder (default: two folders up from this one).
const fs = require('fs'), path = require('path');
const REPO = process.env.SSE_REPO || path.join(__dirname, '..', '..'), s = fs.readFileSync(path.join(REPO, 'index.html'), 'utf8');
const window = {};
for (const f of ['data/moon-orbits.js', 'data/sb-orbits.js', 'data/catalogue.js']) { const p = path.join(REPO, f); if (fs.existsSync(p)) eval(fs.readFileSync(p, 'utf8')); }
const cut = (a, b) => { const i = s.indexOf(a), j = s.indexOf(b, i); if (i < 0 || j < 0) throw new Error('not found in index.html: ' + a); return s.slice(i, j); };
let code = cut('const MOONS=', '\n') + '\n' + cut('const AU=', 'const MOONCOUNT') + '\n' + cut('function rng(', '\n') + '\n' +
  cut('const _pa=[0,0,0],_pb', '// after the samples shift') + '\n' + cut('const OUTLINED=', '// a closed curve F(E)');
code = code.replace(/(^|\n)const /g, '$1var ').replace(/(^|\n)let /g, '$1var ');
// the little the orbit code needs from a browser
const document = { createElement: () => ({ getContext: () => ({}) }) }, localStorage = { getItem: () => null },
  matchMedia = () => ({ matches: false, addEventListener() {} }), navigator = { userAgent: '' };
// display-only helpers the slices refer to are replaced by stubs, found one by one
const stubs = [];
for (let k = 0; k < 30; k++) {
  try { eval(stubs.map(n => 'var ' + n + '=()=>"#888";').join('') + code + ';globalThis.SSE={OBJ,byId,helio,periScan,periCover,warpU,invU,moonOrbit,orbParts,orbPt,OUTLINED,J2000,AU,KM,PL_T1A,PL_T1B,PL_FADE,MOON_EASE}'); break; }
  catch (e) { const m = /^(\w+) is not defined/.exec(e.message); if (!(e instanceof ReferenceError) || !m) throw e; stubs.push(m[1]); }
}
// the app's date range, from its date picker
const jd = d => Date.parse(d) / 864e5 + 2440587.5, dp = s.match(/id="jump"[^>]*min="([^"]+)"[^>]*max="([^"]+)"/);
globalThis.SSE.JD_MIN = jd(dp[1]); globalThis.SSE.JD_MAX = jd(dp[2]);
globalThis.SSE.yr = t => (2000 + (t - globalThis.SSE.J2000) / 365.25).toFixed(1);
globalThis.SSE.eccentric = globalThis.SSE.OBJ.filter(o => o.e >= .3 && o.P > 0 && o.a > 0 && (o.orb === 'sb' || o.orb === 'sat'));
module.exports = globalThis.SSE;
