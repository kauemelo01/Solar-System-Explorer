// Checks the app's resolution steps on slow frames (adaptRes in index.html, between 'const RES=[1,' and '// A paused date can still')
// with made-up frame times, in Node, without a browser. Each case prints the steps taken; exit code 1 if one does not behave as described
// in docs/interface.md (Resolution on slow frames).
// node resolution.js [index.html]
const fs = require('fs'), path = require('path');
const s = fs.readFileSync(process.argv[2] || path.join(__dirname, '..', '..', 'index.html'), 'utf8');
const i = s.indexOf('const RES=[1,'), j = s.indexOf('// A paused date can still', i);
if (i < 0 || j < 0) throw new Error('resolution code not found in index.html');
// what the code needs from the app: a renderer, the dot materials, the stars' size factor, start-up done, the address
const PR = 2, STAR_PXS = { value: 1 }, ratios = []; let SPLASH_OFF = true;
const renderer = { setPixelRatio: p => ratios.push(p) }, mat = () => ({ size: 3 }), MK = [{ pts: { material: mat() } }], skyMk = { material: mat() }, FIELDS = { belt: { pts: { material: mat() } } };
const routeHas = () => false;   // the address has no flags, so fullres is off
eval(s.slice(i, j).replace(/(^|\n)const /g, '$1var ').replace(/(^|\n)let /g, '$1var ') + ';globalThis.R={adaptRes,get step(){return resI},PT_MATS,RES}');
let now = 0, failed = 0;
const run = (ms, frame) => { const end = now + ms; while (now < end) { now += frame(now); R.adaptRes(now); } };
const pct = () => Math.round(R.RES[R.step] * 100) + '%';
const check = (name, ok, detail) => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}: ${detail}`); if (!ok) failed++; };
// 1. slow frames (30 ms): down to the lowest step, dots and stars scaled with it
run(10000, () => 30);
check('slow frames', R.step === R.RES.length - 1 && Math.abs(R.PT_MATS[0].m.size - 3 * R.RES[R.step]) < 1e-9 && STAR_PXS.value === R.RES[R.step],
  `${pct()} after 10 s; pixel ratios set ${ratios.join(', ')}; dot size ${R.PT_MATS[0].m.size.toFixed(2)} (3 at full)`);
// 2. fast frames (16.7 ms): back to full resolution, one step at a time, at least 4 s apart
ratios.length = 0; const t2 = now; let firstUp = null; run(20000, () => { if (firstUp === null && ratios.length) firstUp = now - t2; return 16.7; });
check('fast frames', R.step === 0 && ratios.length === R.RES.length - 1, `${pct()} after 20 s; pixel ratios set ${ratios.join(', ')}`);
// 3. fast only below full resolution: steps up keep failing, so the waits grow (30 s, then 1, 2, 4, 5 minutes)
ratios.length = 0; run(600000, () => (R.step === 0 ? 30 : 16.7));
check('fast only below full', ratios.length <= 20, `${ratios.length} changes in 10 minutes, now ${pct()}`);
// 4. a covered window (a frame a second): gaps over 250 ms are not counted
ratios.length = 0; run(60000, () => 1000);
check('covered window', ratios.length === 0, `${ratios.length} changes in 60 s`);
process.exitCode = failed ? 1 : 0;
