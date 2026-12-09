/* Service worker for the installed app (Sol In Motion as a PWA).
   - At install it caches the core app: the page, three.js, the orbit and sky data, the 4K sky map and the
     2K surface maps (about 18 MB), so the installed app starts and runs offline.
   - The large maps (textures/*_hi.*, the 8K sky map and the 8K constellation figures) are cached the first time
     the app loads them, so they work offline once they have been seen.
   - The page, scripts and styles are fetched from the network first, so a published change shows on the
     next start; the cached copy is used only when the network fails. Images are served from the cache and
     refreshed in the background.
   Change VERSION when the file list below changes; old caches are then deleted. */
const VERSION = 'v4';
const CACHE = 'sol-in-motion-' + VERSION;
const THREE_URL = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
const CORE = [
  './', 'css/app.css', 'css/mobile.css', 'manifest.webmanifest', 'sitemap.xml',
  'icons/icon.svg', 'icons/favicon-32.png', 'icons/apple-touch-icon.png', 'icons/icon-192.png', 'icons/icon-512.png',
  'data/catalogue.js', 'data/moon-orbits.js', 'data/sb-orbits.js',
  'sky/stars.js', 'sky/objects.js', 'sky/constellations.js', 'sky/constellation_ids.js',
  'sky/starmap_4k.jpg', 'sky/constellation_figures_1k.jpg',
  ...['sun', 'mercury', 'venus', 'earth', 'earth_night', 'moon', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune']
    .map(n => 'textures/' + n + '_2k.jpg'),
  'textures/saturn_ring_2k.png', 'textures/ceres.jpg', 'textures/vesta.jpg',
  ...['phobos', 'deimos', 'europa', 'ganymede', 'mimas', 'enceladus', 'tethys', 'dione', 'rhea', 'iapetus']
    .map(n => 'textures/m-' + n + '.jpg'),
  ...['io', 'callisto', 'miranda', 'ariel', 'umbriel', 'titania', 'oberon', 'triton']
    .map(n => 'textures/m-' + n + '.webp'),
  THREE_URL,
];
const FONT_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('sol-in-motion-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

const scopeURL = () => new URL('./', self.registration.scope).href;

function put(key, res) {
  if (res && (res.ok || res.type === 'opaque')) {
    const copy = res.clone();
    caches.open(CACHE).then(c => c.put(key, copy)).catch(() => {});
  }
  return res;
}

// Network first; offline, the cached copy (a URL with ?flags or a new ?v= tag falls back to the plain file).
async function networkFirst(req, key) {
  try {
    return put(key, await fetch(req));
  } catch (err) {
    const c = await caches.open(CACHE);
    const hit = await c.match(key) || await c.match(key, { ignoreSearch: true });
    if (hit) return hit;
    throw err;
  }
}

// Cache first, refreshed in the background.
async function staleWhileRevalidate(req) {
  const c = await caches.open(CACHE);
  const hit = await c.match(req);
  const net = fetch(req).then(res => put(req, res));
  if (hit) { net.catch(() => {}); return hit; }
  return net;
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || req.headers.has('range')) return;
  const url = new URL(req.url);

  if (url.origin === self.location.origin) {
    if (!url.href.startsWith(self.registration.scope)) return;
    // Every load of the app (with or without ?perf, #yaml and the like) is the same index.html.
    // Other pages under the site (the docs rendered by GitHub Pages) are cached under their own address.
    const app = url.pathname === new URL(scopeURL()).pathname || url.href.split(/[?#]/)[0] === scopeURL() + 'index.html';
    if (req.mode === 'navigate') { e.respondWith(networkFirst(req, app ? scopeURL() : req)); return; }
    if (/\.(jpe?g|png|webp|svg)$/i.test(url.pathname)) { e.respondWith(staleWhileRevalidate(req)); return; }
    e.respondWith(networkFirst(req, req));
    return;
  }
  if (url.href === THREE_URL) {  // a fixed version, never changes
    e.respondWith(caches.match(THREE_URL).then(hit => hit || fetch(req).then(res => put(THREE_URL, res))));
    return;
  }
  if (FONT_HOSTS.includes(url.hostname)) { e.respondWith(staleWhileRevalidate(req)); return; }
  // Anything else (NASA image thumbnails in the catalogue, links) goes to the network as usual.
});
