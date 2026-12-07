// Renders the installed-app icons in icons/ from icons/icon.svg (needs Node.js and Playwright).
// Run from the repository root: node tools/pwa-icons/build.js
const fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const root = path.join(__dirname, '..', '..');
const svg = fs.readFileSync(path.join(root, 'icons', 'icon.svg'), 'utf8');
const src = 'data:image/svg+xml;base64,' + Buffer.from(svg).toString('base64');
// "any": the icon as drawn, with its rounded corners. "maskable": the same picture on a full-bleed
// background, shrunk into the central 80% safe zone so Windows and Android can crop it to any shape.
const jobs = [
  ['icon-192.png', 192, false], ['icon-512.png', 512, false],
  ['icon-maskable-192.png', 192, true], ['icon-maskable-512.png', 512, true],
];
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ deviceScaleFactor: 1 });
  for (const [name, size, maskable] of jobs) {
    await page.setViewportSize({ width: size, height: size });
    const inner = maskable ? Math.round(size * 0.8) : size;
    await page.setContent(`<html><body style="margin:0;width:${size}px;height:${size}px;display:grid;place-items:center;background:${maskable ? '#070b16' : 'transparent'}">
      <img src="${src}" width="${inner}" height="${inner}"></body></html>`);
    await page.waitForFunction(() => document.images[0].complete);
    await page.screenshot({ path: path.join(root, 'icons', name), omitBackground: !maskable });
    console.log('icons/' + name);
  }
  await browser.close();
})();
