# Catalogue Menu

`build.py` writes `data/catalogue.js`, the structure of the app's [Catalogue Menu](../../docs/interface.md#the-catalogue-menu): its pages, sections and objects, in the order of the catalogue pages in [`docs/catalogue/`](../../docs/catalogue/).

## What it reads and writes

- **Pages:** the twelve catalogue pages, in the order set in `PAGES` (planets, small bodies, moons, rings, sky, constellations). Each page's title is its `#` heading.
- **Sections:** each `##` section that lists objects. Sections without objects (notes, sources, how the data were built, reference images, background layers) are left out. A page with a single table, such as *Sun, planets and the Moon*, has one section without a heading.
- **Objects:** every table row with an anchor `<a id="…"></a>`, whose id is the object's id in the app. Ring systems become `ring:<body>`.
- **Constellations:** the zodiac table's 13 constellations make one section and the other 75 another, so none is listed twice.
- **Descriptions:** the short descriptions of pages and sections are written in `build.py` (`INTRO`). It stops with an error if a page or section has none, so a new section needs one there. Each object's own description is written by the app from its data.

The pictures are not stored: the app draws them while you browse.

## Usage

- Python 3.8 or later, no other packages.
- `python3 tools/catalogue-menu/build.py`, from the repository root. It prints the pages, sections and number of objects.

Run it again after adding, removing or regrouping objects in `docs/catalogue/`, and commit `data/catalogue.js` with the change.
