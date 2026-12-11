// Checks that two versions of index.html draw the same picture: the same heavy scene (everything shown, all trails, Saturn held still)
// at a fixed date, with time paused, then again after the date moves by less than one trail step, so that only each trail's last
// point moves (the case the partial GPU upload handles). See README.md in this folder.
//
// usage: node same.js <a.html> <b.html> [--url URL] [--headed] [--swiftshader] [--three FILE] [--out DIR]
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');

const args = process.argv.slice(2), opt = {}, files = [];
for (let i = 0; i < args.length; i++) {
  const a = args[i];
  if (a.startsWith('--')) { const k = a.slice(2); opt[k] = ['headed', 'swiftshader'].includes(k) ? true : args[++i]; } else files.push(a);
}
if (files.length !== 2) { console.log('usage: node same.js <a.html> <b.html> [--url URL] [--headed] [--swiftshader] [--three FILE] [--out DIR]'); process.exit(1); }
const URL_ = opt.url || 'http://localhost:8765/', OUT = path.resolve(opt.out || 'same-out');
const HOOK = `window.__B={};for(const [k,f] of [['bulk',()=>bulk],['syncTrails',()=>syncTrails]])try{window.__B[k]=f()}catch(e){}`;
const JD = 2461000.5, NUDGE = 0.0004;   // 2025-11-21 00:00 UTC, and a nudge far shorter than any trail step drawn here

async function shots(browser, file, tag) {
  let html = fs.readFileSync(file, 'utf8');
  const m = html.match(/window\.__sse=\{[^\n]*?\};/);
  if (!m) throw new Error('window.__sse=...; not found in ' + file);
  html = html.replace(m[0], m[0] + HOOK);
  const page = await browser.newPage({ viewport: { width: 1000, height: 700 } });
  // an empty saved-settings entry: the app opens on its built-in settings, not on the Standard View a first start gets, as in earlier versions
  await page.addInitScript(() => { try { if (!localStorage.getItem('sse-prefs-v2')) localStorage.setItem('sse-prefs-v2', '{}'); } catch (e) {} });
  if (opt.three) await page.route('**/three.min.js', r => r.fulfill({ path: path.resolve(opt.three), contentType: 'application/javascript' }));
  await page.route(u => { const x = new URL(u); return x.href.startsWith(URL_) && (x.pathname === new URL(URL_).pathname || x.pathname.endsWith('/index.html')); },
    r => r.fulfill({ body: html, contentType: 'text/html' }));
  page.on('pageerror', e => console.log(tag, 'page error:', String(e).slice(0, 300)));
  await page.goto(URL_, { waitUntil: 'load', timeout: 180000 });
  await page.waitForFunction(() => window.__sse && window.__B && window.__B.bulk, null, { timeout: 180000 });
  await page.waitForTimeout(5000);
  await page.evaluate(jd => {
    const X = window.__sse, S = X.S;
    S.playing = false; S.jd = jd; S.labels = false;
    window.__B.bulk('everything');
    for (const k in S.tl) S.tl[k] = (k === 's' || k === 'm') ? 365.25 : 10957.5;
    X.setCenter('saturn'); window.__B.syncTrails(true);
  }, JD);
  await page.waitForTimeout(6000);
  const a = path.join(OUT, tag + '-paused.png'); await page.screenshot({ path: a });
  await page.evaluate(jd => { window.__sse.S.jd = jd; }, JD + NUDGE);
  await page.waitForTimeout(3000);
  const b = path.join(OUT, tag + '-nudged.png'); await page.screenshot({ path: b });
  await page.close();
  return [a, b];
}

// counts pixels that differ by more than 8/255 in any channel, by decoding both PNGs in the browser
async function diff(browser, f1, f2) {
  const page = await browser.newPage();
  const n = await page.evaluate(async ([a, b]) => {
    const load = async src => { const im = new Image(); im.src = 'data:image/png;base64,' + src; await im.decode(); const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const g = c.getContext('2d'); g.drawImage(im, 0, 0); return g.getImageData(0, 0, c.width, c.height).data; };
    const A = await load(a), B = await load(b); if (A.length !== B.length) return -1;
    let n = 0; for (let i = 0; i < A.length; i += 4) if (Math.abs(A[i] - B[i]) > 8 || Math.abs(A[i + 1] - B[i + 1]) > 8 || Math.abs(A[i + 2] - B[i + 2]) > 8) n++;
    return n;
  }, [fs.readFileSync(f1).toString('base64'), fs.readFileSync(f2).toString('base64')]);
  await page.close();
  return n;
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const launchArgs = opt.swiftshader ? ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] : [];
  const browser = await chromium.launch({ headless: !opt.headed, args: launchArgs });
  const A = await shots(browser, path.resolve(files[0]), 'a'), B = await shots(browser, path.resolve(files[1]), 'b');
  let ok = true;
  for (const i of [0, 1]) {
    const n = await diff(browser, A[i], B[i]);
    console.log(['paused', 'nudged'][i].padEnd(7), n === 0 ? 'identical' : n < 0 ? 'different sizes' : n + ' pixels differ', ' ', path.relative(process.cwd(), A[i]), 'vs', path.relative(process.cwd(), B[i]));
    if (n !== 0) ok = false;
  }
  await browser.close();
  process.exit(ok ? 0 : 2);
})().catch(e => { console.error(e); process.exit(1); });
