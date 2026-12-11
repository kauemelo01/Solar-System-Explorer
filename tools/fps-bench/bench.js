// FPS benchmark for Sol In Motion: loads the app in Chromium, sets up a scene, and reports frame time, the app's own JS/GL timings,
// draw calls, triangles, line points and how many bytes are uploaded to the GPU per frame. See README.md in this folder.
//
// usage: node bench.js <scenario> [--html FILE] [--url URL] [--speed N] [--headed] [--swiftshader] [--three FILE] [--profile] [--frames N]
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');

const SCENARIOS = {
  'default':       'Built-in settings: the Sun held still, the default groups shown',
  'everything':    '"Show everything": all moons, small bodies and belts',
  'all-trails':    'Everything, with every trail group on (major and minor moons 1 year, the rest 30 years)',
  'earth-trails':  'All trails, the Earth held still (trails loop, so they need more points)',
  'saturn-center': 'All trails, Saturn held still: about 300 moon trails at once (the heaviest scene)',
  'saturn-paused': 'As saturn-center, then time paused: nothing moves, so ideally almost nothing is uploaded',
};

const args = process.argv.slice(2), opt = {};
for (let i = 0; i < args.length; i++) {
  const a = args[i];
  if (a.startsWith('--')) { const k = a.slice(2); opt[k] = ['headed', 'swiftshader', 'profile'].includes(k) ? true : args[++i]; }
  else opt.scenario = a;
}
if (!SCENARIOS[opt.scenario]) {
  console.log('usage: node bench.js <scenario> [options]\n\nscenarios:');
  for (const k in SCENARIOS) console.log('  ' + k.padEnd(14) + SCENARIOS[k]);
  console.log(`
options:
  --html FILE      the index.html to test (default: the repository's own, ../../index.html)
  --url URL        where the repository is served (default: http://localhost:8765/)
  --speed N        index into the app's SPEEDS list (default 5 = "1 month / s"; 4 = "1 week / s")
  --headed         open a visible window, which uses your real GPU (recommended on a desktop)
  --swiftshader    software WebGL, for machines or containers without a GPU (frame rates are then meaningless)
  --three FILE     serve three.js r128 from this local file instead of the CDN
  --profile        also record an 8 s CPU profile and print the time spent in the app's main functions
  --frames N       frames to measure (default 120)`);
  process.exit(1);
}
const URL_ = opt.url || 'http://localhost:8765/';
const HTML = path.resolve(opt.html || path.join(__dirname, '..', '..', 'index.html'));
const FRAMES = +(opt.frames || 120);

// Exposes a few of the app's internals next to window.__sse (which the app already sets): the "Show" presets, the trail rebuild and the renderer.
const HOOK = `window.__B={};for(const [k,f] of [['bulk',()=>bulk],['syncTrails',()=>syncTrails],['renderer',()=>renderer],['SPEEDS',()=>SPEEDS],['POOL',()=>POOL]])try{window.__B[k]=f()}catch(e){console.log('bench hook: '+k+' not found')}`;

(async () => {
  let html = fs.readFileSync(HTML, 'utf8');
  const m = html.match(/window\.__sse=\{[^\n]*?\};/);
  if (!m) throw new Error('window.__sse=...; not found in ' + HTML);
  html = html.replace(m[0], m[0] + HOOK);

  const launchArgs = ['--disable-gpu-vsync', '--disable-frame-rate-limit'];   // so frame times show the headroom above 60 fps
  if (opt.swiftshader) launchArgs.push('--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader');
  const browser = await chromium.launch({ headless: !opt.headed, args: launchArgs });
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 } });
  const page = await ctx.newPage();
  // an empty saved-settings entry: the app opens on its built-in settings, not on the Standard View a first start gets, as in earlier versions
  await page.addInitScript(() => { try { if (!localStorage.getItem('sse-prefs-v2')) localStorage.setItem('sse-prefs-v2', '{}'); } catch (e) {} });

  // Counts the bytes sent to GPU buffers (bufferSubData and bufferData) and the number of such calls.
  await page.addInitScript(() => {
    window.__UP = { bytes: 0, calls: 0 };
    for (const C of [window.WebGLRenderingContext, window.WebGL2RenderingContext]) {
      if (!C) continue;
      const P = C.prototype, sub = P.bufferSubData, data = P.bufferData;
      P.bufferSubData = function (target, offset, src, srcOffset, length) {
        window.__UP.calls++;
        const el = (src && src.BYTES_PER_ELEMENT) || 1;
        window.__UP.bytes += length ? length * el : (src ? src.byteLength - (srcOffset || 0) * el : 0);
        return sub.apply(this, arguments);
      };
      P.bufferData = function (target, d) { if (d && d.byteLength) { window.__UP.calls++; window.__UP.bytes += d.byteLength; } return data.apply(this, arguments); };
    }
  });
  if (opt.three) await page.route('**/three.min.js', r => r.fulfill({ path: path.resolve(opt.three), contentType: 'application/javascript' }));
  await page.route(u => { const x = new URL(u); return x.href.startsWith(URL_) && (x.pathname === new URL(URL_).pathname || x.pathname.endsWith('/index.html')); },
    r => r.fulfill({ body: html, contentType: 'text/html' }));
  page.on('pageerror', e => console.log('page error:', String(e).slice(0, 300)));
  page.on('console', msg => { if (msg.text().startsWith('bench hook')) console.log(msg.text()); });

  await page.goto(URL_, { waitUntil: 'load', timeout: 180000 });
  await page.waitForFunction(() => window.__sse && window.__B && window.__B.renderer, null, { timeout: 180000 });
  await page.waitForTimeout(6000);   // start-up: textures, sky, catalogue previews

  const setup = await page.evaluate(([scen, speed]) => {
    const X = window.__sse, B = window.__B, S = X.S;
    S.playing = true; S.speed = speed;
    const allTrails = () => { for (const k in S.tl) S.tl[k] = (k === 's' || k === 'm') ? 365.25 : 10957.5; };
    if (scen !== 'default') B.bulk('everything');
    if (scen === 'all-trails') { allTrails(); B.syncTrails(true); }
    if (scen === 'earth-trails') { allTrails(); X.setCenter('earth'); B.syncTrails(true); }
    if (scen === 'saturn-center' || scen === 'saturn-paused') { allTrails(); X.setCenter('saturn'); B.syncTrails(true); }
    if (scen === 'saturn-paused') setTimeout(() => { S.playing = false; }, 4000);
    return { speed: B.SPEEDS[S.speed][0], center: S.center };
  }, [opt.scenario, opt.speed !== undefined ? +opt.speed : 5]);
  await page.waitForTimeout(6000);   // let trails fill and the camera settle

  const r = await page.evaluate(async (frames) => {
    const X = window.__sse, B = window.__B, R = B.renderer;
    const u0 = { ...window.__UP }, ts = [];
    await new Promise(res => { const f = t => { ts.push(t); if (ts.length < frames) requestAnimationFrame(f); else res(); }; requestAnimationFrame(f); });
    const u1 = window.__UP, n = ts.length - 1, dts = ts.slice(1).map((t, i) => t - ts[i]).sort((a, b) => a - b);
    let lines = 0, linePoints = 0, points = 0;
    X.OBJ[0].g.parent.traverseVisible(o => {
      const g = o.geometry; if (!g || !g.attributes || !g.attributes.position) return;
      const c = Math.min(g.drawRange.count, g.attributes.position.count);
      if (o.isLine) { lines++; linePoints += c; } else if (o.isPoints) points += c;
    });
    return {
      fps: +(1000 / dts[n >> 1]).toFixed(1), medianFrameMs: +dts[n >> 1].toFixed(2), p95FrameMs: +dts[Math.floor(n * .95)].toFixed(2),
      appJsMs: +X.PERF.js.toFixed(2), appGlSubmitMs: +X.PERF.gl.toFixed(2),
      gpuUploadMBperFrame: +((u1.bytes - u0.bytes) / n / 1e6).toFixed(3), gpuUploadCallsPerFrame: Math.round((u1.calls - u0.calls) / n),
      drawCalls: R.info.render.calls, triangles: R.info.render.triangles, linesDrawn: lines, linePoints, points,
    };
  }, FRAMES);
  console.log(JSON.stringify({ scenario: opt.scenario, html: path.relative(process.cwd(), HTML), ...setup, ...r }, null, 1));

  if (opt.profile) {
    const cdp = await ctx.newCDPSession(page);
    await cdp.send('Profiler.enable'); await cdp.send('Profiler.setSamplingInterval', { interval: 200 }); await cdp.send('Profiler.start');
    await page.waitForTimeout(8000);
    const { profile } = await cdp.send('Profiler.stop');
    const node = {}, parent = {}, dt = {};
    for (const nd of profile.nodes) { node[nd.id] = nd; for (const c of (nd.children || [])) parent[c] = nd.id; }
    profile.samples.forEach((id, i) => { dt[id] = (dt[id] || 0) + (profile.timeDeltas[i] || 0); });
    const inc = {}; let js = 0;
    for (const id in dt) {
      if (['(program)', '(idle)', '(garbage collector)'].includes(node[id].callFrame.functionName)) continue;
      js += dt[id]; const seen = new Set();
      for (let x = +id; x !== undefined; x = parent[x]) { const f = node[x].callFrame.functionName || '(anonymous)'; if (!seen.has(f)) { seen.add(f); inc[f] = (inc[f] || 0) + dt[id]; } }
    }
    const SHOW = ['frame', 'render', 'updateTrail', 'updateWarped', 'updateSmallMoons', 'sample', 'trailDraw', 'updateField', 'updOrbits', 'updateMarkers',
      'placeLabels', 'placeSkyLabels', 'project', 'renderInfo', 'drawTails', 'bufferSubData'];
    console.log(`\nCPU profile, 8 s: JS ${(js / 1000).toFixed(0)} ms. Time inside each function, including what it calls, as a share of JS time:`);
    SHOW.filter(f => inc[f]).sort((a, b) => inc[b] - inc[a]).forEach(f => console.log((inc[f] / js * 100).toFixed(1).padStart(6) + '%  ' + f));
  }
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
