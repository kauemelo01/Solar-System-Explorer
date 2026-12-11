// Sets the view the Reset view button and the #reset address flag restore, from a preset in docs/presets/.
// It writes the S_STD() block in index.html: the preset's screen as the settings yamlApply takes. See README.md in this folder.
//
// usage: node tools/reset-view/build.js <preset.yml> [--check] [--html FILE]
//   --check   print the block and compare it with index.html; exit 1 if they differ, without writing
//   --html    an index.html other than the one in the working directory
//
// Node 14 or later, no packages. Run it from the repository root.
const fs = require('fs'), path = require('path');

const args = process.argv.slice(2), opt = { html: 'index.html' };
let preset = '';
for (let i = 0; i < args.length; i++) {
  const a = args[i];
  if (a === '--check') opt.check = true;
  else if (a === '--html') opt.html = args[++i];
  else if (a.startsWith('--')) die('unknown option: ' + a);
  else if (preset) die('give one preset file');
  else preset = a;
}
if (!preset) {
  console.log('usage: node tools/reset-view/build.js <preset.yml> [--check] [--html FILE]\n');
  console.log('presets:');
  const dir = 'docs/presets';
  if (fs.existsSync(dir)) for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.yml')).sort()) console.log('  ' + path.join(dir, f));
  process.exit(2);
}
function die(msg) { console.error('error: ' + msg); process.exit(1); }

/* ---------- what the app itself says ---------- */
// The YAML reader and the name tables are taken from index.html, so this tool reads a preset exactly as the app does.
const html = fs.readFileSync(opt.html, 'utf8');
const reader = (html.match(/function yStrip\(s\)\{[\s\S]*?\nfunction yamlParse\(src\)\{[\s\S]*?\n return root\}/) || [])[0];
if (!reader) die(opt.html + ': the YAML reader (yStrip … yamlParse) was not found');
const table = (name, re) => { const m = html.match(re); if (!m) die(opt.html + ': ' + name + ' was not found'); return m[1]; };
const consts = [
  'const AU=' + table('AU', /^const AU=([\d.]+),/m) + ',KM=' + table('KM', /[,;]KM=([^,;]+)[,;]/) + ';',
  'const SPEEDS=' + table('SPEEDS', /^const SPEEDS=(\[[\s\S]*?\]);$/m) + ';',
  'const TLEN=' + table('TLEN', /^const TLEN=(\[[\s\S]*?\]);$/m) + ';',
  'const CP_UNIT=' + table('CP_UNIT', /^const CP_UNIT=(\{[^}]*\})/m) + ';',
  ...['Y_OUT', 'Y_OBJ', 'Y_BELT', 'Y_SKY', 'Y_TRAIL'].map(n =>
    'const ' + n + '=' + table(n, new RegExp('^const ' + n + '=(\\[[\\s\\S]*?\\]);$', 'm')) + ';'),
];
const app = new Function(consts.join('\n') + '\n' + reader +
  '\nreturn {AU,KM,SPEEDS,TLEN,CP_UNIT,Y_OUT,Y_OBJ,Y_BELT,Y_SKY,Y_TRAIL,yamlParse};')();
const Y_FORMAT = (html.match(/const Y_FORMAT='([^']+)'/) || [, 'sol-in-motion-view/2'])[1];

// the body ids the app knows, from the Catalogue Menu
const CAT = fs.existsSync('data/catalogue.js') ? fs.readFileSync('data/catalogue.js', 'utf8') : '';
const IDS = new Set([...CAT.matchAll(/"items":\[([^\]]*)\]/g)].flatMap(m => m[1].split(',').map(s => s.replace(/^"|"$/g, ''))));

/* ---------- the preset, read as the app reads it ---------- */
let doc;
try { doc = app.yamlParse(fs.readFileSync(preset, 'utf8')); }
catch (e) { die(preset + ': ' + e); }

const E = [], isMap = v => v && typeof v === 'object' && !Array.isArray(v);
const map = (v, p) => { if (v == null) return {}; if (!isMap(v)) { E.push(p + ': expected settings under it'); return {}; } return v; };
const keys = (o, ok, p) => { for (const k in o) if (!ok.includes(k)) E.push((p ? p + '.' : '') + k + ': not a setting of this format'); };
const bool = (v, p) => { if (v == null) return false; const s = String(v).toLowerCase();
  if (['true', 'yes', 'on'].includes(s)) return true; if (['false', 'no', 'off'].includes(s)) return false; E.push(p + ': expected true or false'); return false; };
const num = (v, p, lo, hi) => { if (v == null) return null; const s = String(v).replace(/[−–]/g, '-').replace(/°$/, '');
  if (!/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(s)) { E.push(p + ': expected a number'); return null; }
  const x = +s; if (x < lo || x > hi) { E.push(p + ': ' + lo + ' to ' + hi); return null; } return x; };
const pick = (v, p, opts) => { if (v == null) return null; const s = String(v).toLowerCase().replace(/\s+/g, ' ').trim();
  const i = opts.findIndex(o => o.toLowerCase() === s); if (i < 0) { E.push(p + ': one of ' + opts.join(', ')); return null; } return i; };
const body = (v, p) => { if (v == null) return null; const s = String(v).trim().toLowerCase();
  if (IDS.size && !IDS.has(s)) { E.push(p + ': "' + v + '" is not a body id; the ids are the anchors of the catalogue pages'); return null; } return s; };

keys(doc, ['format', 'time', 'bodies', 'focused_view', 'camera', 'screen', 'show', 'trails'], '');
if (doc.format != null && doc.format !== Y_FORMAT) E.push('format: the app reads ' + Y_FORMAT);

const t = map(doc.time, 'time'); keys(t, ['date', 'playing', 'direction', 'speed'], 'time');
let date = null;
if (t.date != null) { const s = String(t.date).trim();   // now (or no date): the current date and time when the view is applied, nowJD()
  if (/^now$/i.test(s)) date = null;
  else if (isNaN(Date.parse(s)) || s.includes("'")) E.push('time.date: expected now, or a UTC date and time such as 2029-04-13T21:46:00Z'); else date = s; }
const playing = bool(t.playing, 'time.playing');
const dir = pick(t.direction, 'time.direction', ['forward', 'backward']) ? -1 : 1;
const speed = pick(t.speed, 'time.speed', app.SPEEDS.map(s => s[0])) ?? 5;

const bd = map(doc.bodies, 'bodies'); keys(bd, ['reference', 'selected'], 'bodies');
const center = body(bd.reference, 'bodies.reference') || 'sun';
const focus = body(bd.selected, 'bodies.selected') || center;
const pair = bool(doc.focused_view, 'focused_view') && focus !== center;

const c = map(doc.camera, 'camera'); keys(c, ['mode', 'from', 'distance', 'lat', 'lon', 'roll'], 'camera');
const mi = pick(c.mode, 'camera.mode', ['bary', 'body', 'fixed', 'geo']);
const mode = mi == null ? null : ['bary', 'body', 'fixed', 'geo'][mi];
if (c.from != null) { const f = body(c.from, 'camera.from'); if (f && f !== (pair ? center : focus)) E.push('camera.from: the camera measures from ' + (pair ? center : focus)); }
let dist = null;
if (c.distance != null) { const d = isMap(c.distance) ? c.distance : {}; keys(d, ['value', 'unit'], 'camera.distance');
  const u = d.unit == null ? 'AU' : Object.keys(app.CP_UNIT).find(k => k.toLowerCase() === String(d.unit).toLowerCase());
  const v = num(d.value, 'camera.distance.value', 0, 1e12);
  if (!isMap(c.distance) || d.value == null) E.push('camera.distance: expected { value: …, unit: … }');
  else if (!u) E.push('camera.distance.unit: ' + Object.keys(app.CP_UNIT).join(', '));
  else if (v != null) { if (!(v > 0)) E.push('camera.distance: must be above 0'); else dist = { v, u }; } }
const lat = num(c.lat, 'camera.lat', -90, 90) ?? 0, lon = num(c.lon, 'camera.lon', -180, 180) ?? 0, roll = num(c.roll, 'camera.roll', -180, 180) ?? 0;

const sc = map(doc.screen, 'screen'); keys(sc, ['fullscreen', 'menu_collapsed', 'phone_panel'], 'screen');
const fs_ = bool(sc.fullscreen, 'screen.fullscreen'), pmin = bool(sc.menu_collapsed, 'screen.menu_collapsed');
if (sc.phone_panel != null && String(sc.phone_panel).trim().toLowerCase() !== 'none') E.push('screen.phone_panel: the reset closes the phone panels, so it can only be none');

const sh = map(doc.show, 'show');
keys(sh, ['labels', 'distance_rings', 'outlines', 'objects', 'moon_groups', 'belts', 'sky', 'realistic_textures', 'sky_resolution'], 'show');
const labels = bool(sh.labels, 'show.labels'), rings = bool(sh.distance_rings, 'show.distance_rings'), realTex = bool(sh.realistic_textures, 'show.realistic_textures');
const grp = (v, p, list, into, short) => { const w = short && typeof v === 'string' ? v.trim().toLowerCase() : '';
  if (w === 'all' || w === 'none') { for (const [, k] of list) into(k, w === 'all'); return; }
  if (w) { E.push(p + ': all, none, or each one on its own line'); return; }
  const o = map(v, p); keys(o, list.map(x => x[0]), p); for (const [n, k] of list) into(k, bool(o[n], p + '.' + n)); };
const ol = {}, cat = {}, skyp = {}; let orbits = false;
grp(sh.outlines, 'show.outlines', app.Y_OUT, (k, v) => k ? ol[k] = v : orbits = v);
grp(sh.objects, 'show.objects', app.Y_OBJ, (k, v) => cat[k] = v, 1);
grp(sh.belts, 'show.belts', app.Y_BELT, (k, v) => cat[k] = v, 1);
const sky = map(sh.sky, 'show.sky'); keys(sky, [...app.Y_SKY.map(x => x[0]), 'constellations'], 'show.sky');
for (const [n, k] of app.Y_SKY) skyp[k] = bool(sky[n], 'show.sky.' + n);
const cn = map(sky.constellations, 'show.sky.constellations'); keys(cn, ['on', 'set', 'figures', 'boundaries'], 'show.sky.constellations');
skyp.con = bool(cn.on, 'show.sky.constellations.on');
skyp.conMode = pick(cn.set, 'show.sky.constellations.set', ['all', 'zodiac']) ? 'zod' : 'all';
skyp.conFig = bool(cn.figures, 'show.sky.constellations.figures');
skyp.conBnd = bool(cn.boundaries, 'show.sky.constellations.boundaries');
const skyRes = ['auto', '4k', '8k'][pick(sh.sky_resolution, 'show.sky_resolution', ['auto', '4k', '8k']) ?? 0];

const MW = { 'all moons': 'all', all: 'all', 'major moons': 'major', 'no moons': 'none', none: 'none' };
let moons = 'none', moonList = [];
{ const v = sh.moon_groups;
  if (v == null) moons = 'none';
  else if (!Array.isArray(v) && MW[String(v).trim().toLowerCase().replace(/\s+/g, ' ')]) moons = MW[String(v).trim().toLowerCase().replace(/\s+/g, ' ')];
  else if (Array.isArray(v) && !v.some(g => MW[String(g).trim().toLowerCase().replace(/\s+/g, ' ')])) { moons = 'list'; moonList = v.map(g => String(g).trim().toLowerCase()); }
  else E.push('show.moon_groups: all moons, major moons, no moons, or a list of groups such as [jupiter:galilean]'); }

const tr = map(doc.trails, 'trails'); keys(tr, app.Y_TRAIL.map(x => x[0]), 'trails');
const tl = {};
for (const [n, k] of app.Y_TRAIL) { const i = pick(tr[n] == null ? 'off' : String(tr[n]) === 'false' ? 'off' : tr[n], 'trails.' + n, app.TLEN.map(x => x[1])); tl[k] = i == null ? 0 : app.TLEN[i][0]; }

if (E.length) die(preset + ':\n  ' + E.join('\n  '));

/* ---------- the block ---------- */
const b = v => v ? 'true' : 'false';
const obj = (o, q) => '{' + Object.entries(o).map(([k, v]) => k + ':' + (typeof v === 'boolean' ? b(v) : q ? "'" + v + "'" : v)).join(',') + '}';
const UNIT = { AU: '*AU', km: '*KM', Mm: '*KM*1e3', Gm: '*KM*1e6', m: '*KM/1000' };
let title = (fs.readFileSync(preset, 'utf8').match(/^#\s*(?:Sol In Motion\s*[—-]\s*)?(.+)$/m) || [, ''])[1].trim();
// a file still carrying the heading the app writes out has no title of its own: use its name
if (!title || /^view description$/i.test(title)) title = path.basename(preset, '.yml');
const name = o => o.replace(/^./, s => s.toUpperCase());
const tlSame = Object.values(tl).every(v => v === tl.p);
const tlName = v => app.TLEN[app.TLEN.findIndex(x => x[0] === v)][1].toLowerCase();
const mgSrc = { all: 'allMoonKeys()', major: 'yMajor()', none: '[]', list: '[' + moonList.map(g => "'" + g + "'").join(',') + ']' }[moons];
const mgNote = { all: 'every moon group', major: 'the major moons', none: 'no moon group', list: moonList.length + ' moon group' + (moonList.length === 1 ? '' : 's') }[moons];

const shown = path.relative(process.cwd(), preset).replace(/\\/g, '/');   // the path as it reads from the repository root
const block =
`// Reset view, #reset and a first start: ${title} (${shown}), written by tools/reset-view/build.js — run it again after changing that file
const S_STD=()=>({jd:${date ? `Date.parse('${date}')/864e5+2440587.5` : 'nowJD()'},playing:${b(playing)},dir:${dir},speed:${speed},   // ${date ? date.replace('T00:00:00Z', '') : 'the current date and time'}, ${app.SPEEDS[speed][0]}${dir < 0 ? ', backwards' : ''}${playing ? '' : ', paused'}
 labels:${b(labels)},rings:${b(rings)},orbits:${b(orbits)},ol:${obj(ol)},   // labels, the distance rings, the moons' outlines, then each group's
 cat:${obj(cat)},   // the small-body groups and the belts
 skyp:${obj(skyp, 0).replace(/conMode:(\w+)/, "conMode:'$1'")},realTex:${b(realTex)},skyRes:'${skyRes}',
 mg:${mgSrc},tl:${obj(tl)},   // ${mgNote}; ${tlSame ? 'every trail ' + tlName(tl.p) : app.Y_TRAIL.map(([n, k]) => n.replace(/_/g, ' ') + ' ' + tlName(tl[k])).join(', ')}
 center:'${center}',focus:'${focus}',pair:${b(pair)},mode:${mode ? `'${mode}'` : 'null'},fs:${b(fs_)},pmin:${b(pmin)},${dist ? `r:${dist.v}${UNIT[dist.u]},` : ''}lat:${lat},lon:${lon},roll:${roll}});   // ${name(center)} held still${focus !== center ? ', ' + name(focus) + ' selected' : ''}${dist ? ', the camera ' + dist.v + ' ' + dist.u + ' away' : ''}${lat ? ', ' + Math.abs(lat) + ' degrees ' + (lat > 0 ? 'above' : 'below') + ' the ecliptic' : ''}${pmin ? ', the menu collapsed' : ''}
`;

const RE = /(?:\/\/[^\n]*\n)?const S_STD=\(\)=>\(\{[\s\S]*?\}\);[^\n]*\n/;
const found = html.match(RE);
if (!found) die(opt.html + ': the S_STD() block was not found');

if (opt.check) {
  const same = found[0] === block;
  console.log(block.trimEnd());
  console.log(same ? '\n' + opt.html + ' matches ' + preset + '.' : '\n' + opt.html + ' does NOT match ' + preset + '. Run without --check to write it.');
  process.exit(same ? 0 : 1);
}
if (found[0] === block) { console.log(opt.html + ' already has this view; nothing written.'); process.exit(0); }
fs.writeFileSync(opt.html, html.replace(RE, block));
console.log(block.trimEnd());
console.log('\nWritten to ' + opt.html + '. Reset view and #reset now restore ' + title + ', and a first start opens on it.');
console.log('Check the description of the reset in docs/interface.md (the menu, the reset address flag, and the date and trails on a first start)');
console.log('and in docs/presets/README.md, and update the sitemap dates of the pages you change.');
