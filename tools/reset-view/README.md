# Reset view

`build.js` sets the view the **Reset view** button (menu → View) and the [`reset` address flag](../../docs/interface.md#address-flags) restore, which is also the view the app opens with the first time (with nothing saved), from any preset in [`docs/presets/`](../../docs/presets/).

The app does not read the preset files: they are documentation, and the app has to work offline. The reset is kept in `index.html` as `S_STD()`, the same screen written as the settings `yamlApply` takes — the date as a Julian day, the speed and trails as numbers, the camera as a distance and two angles. This script writes that block, so the two never have to be kept in step by hand.

## What it reads

- **The preset**, read by the app's own YAML reader: `build.js` lifts `yStrip` … `yamlParse` out of `index.html` and runs them, so a preset is read exactly as **View/Edit YAML** reads it, and the two cannot drift apart.
- **The name tables** of the same file (`SPEEDS`, `TLEN`, `CP_UNIT`, `Y_OUT`, `Y_OBJ`, `Y_BELT`, `Y_SKY`, `Y_TRAIL`), so speed and trail names, units and group keys come from the app as well.
- **`data/catalogue.js`**, to check that `bodies.reference` and `bodies.selected` are ids the app knows. Use ids, as the catalogue pages give them (`sun`, `67p`), not names.

Everything the YAML format can say is carried over, except two settings the reset decides for itself: `screen.phone_panel`, since the reset closes the phone panels (the script stops if a preset asks for one), and the Catalogue Menu and YAML page, which it closes. A preset with `time.date: now`, or no date, gives `jd:nowJD()`, so the reset, and a first start, begin at the current date and time.

## Usage

- Node 14 or later, no packages. Run it from the repository root.

```bash
node tools/reset-view/build.js docs/presets/standard-view.yml
```

It prints the block it wrote and a reminder to update the documentation. Run it with no arguments to list the presets.

```bash
node tools/reset-view/build.js --check docs/presets/standard-view.yml
```

`--check` writes nothing and exits 1 if `index.html` no longer matches that preset — run it after editing the preset file. `--html FILE` works on another copy of the page.

## After running it

1. Open the app and select **Reset view**, or load `?reset`, and see that the view is the one you meant.
2. The reset is described in two places: the menu's **View** section and the `reset` row in [`docs/interface.md`](../../docs/interface.md#address-flags), and the preset's own entry in [`docs/presets/README.md`](../../docs/presets/README.md). Both name what the reset restores.
3. Update `lastmod` in `sitemap.xml` for the pages you changed.

A preset whose `camera.mode` is `fixed` or `geo` puts the camera in an orbit of the body. If its distance is outside the range that mode allows, the app applies everything else and leaves the camera where it is, so prefer `bary` or `body` for the reset.
