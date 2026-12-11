# Sol In Motion tools

These scripts rebuild the catalogue, orbit data, textures and app icons, and check the orbit model. The app loads the committed outputs directly. Each tool's guide lists its dependencies and how to run it.

| Tool | When to use it |
|---|---|
| [Catalogue Menu](catalogue-menu/README.md) | Rebuild `data/catalogue.js` after adding, removing or regrouping objects in the Markdown catalogue. |
| [FPS benchmark](fps-bench/README.md) | Measure how much work busy scenes take to draw (frame time, draw calls, triangles, GPU uploads), check that a change to `index.html` leaves the picture unchanged, and check the resolution steps on slow frames. |
| [Model checks](model-checks/README.md) | Check that the app's orbit code stays well behaved from 1000 to 3000 AD: finite positions and outlines, eccentric trails sampled in order, and orbits that join their fitted span smoothly and stay believable beyond it. |
| [Moon orbit fits](moon-orbit-fits/README.md) | Fit and validate the orbits in `data/moon-orbits.js` against JPL Horizons. |
| [Small-body orbit fits](small-body-orbit-fits/README.md) | Rebuild the small-body and satellite fits in `data/sb-orbits.js` and check close encounters and transitions between fitted windows. |
| [Planet checks](planet-checks/README.md) | Compare the planetary orbit model with JPL Horizons and check transitions between the two sets of orbital elements. |
| [Reset view](reset-view/README.md) | Set the view the **Reset view** button and the `reset` address flag restore, and the app opens with the first time, from a preset in `docs/presets/`. |
| [Orbit outlines](orbit-outlines/README.md) | Check which bodies qualify for an orbit outline after their modelled orbits change. |
| [Textures](textures/README.md) | Rebuild the surface maps and Saturn ring textures from their original sources. |
| [Installed-app icons](pwa-icons/README.md) | Rebuild the PNG icons in `icons/` used by the installed app (PWA) after changing `icons/icon.svg`. |
