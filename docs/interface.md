[← Documentation index](README.md) · [Project README](https://github.com/kauemelo01/Solar-System-Explorer#readme) · [Open the app](https://kauemelo01.github.io/Solar-System-Explorer/)

# The interface

How Sol In Motion is laid out and used: the menu, the time bar, the cards, trails, and the settings it remembers. Where every value comes from, and how accurate it is, is in [Sources, methodology and accuracy](sources.md).

## Layout

Sol In Motion is designed primarily for desktop. A mobile version is also available. For the best experience, use the desktop version on a 4K display.

- **The menu** (left): every control, in folding sections ([The menu](#the-menu)).
- **The object card** (top right): the selected body ([The object card](#the-object-card)), or the selected star, nebula, galaxy or constellation.
- **The time bar** (along the bottom): the date and the speed of time ([The time bar](#the-time-bar)).
- **The camera position card** (bottom right on wide desktop screens; on phones, **Coordinates** in the menu's View section): where the camera is ([The camera position card](#the-camera-position-card)).
- **The performance readout** (top centre, only when `?perf` or `#perf` is added to the address): the frame rate and how much drawing each frame takes ([Performance readout](#performance-readout)).
- **Catalogue Menu** (full screen, opened with the book icon): every object with a picture and a short description ([Catalogue Menu](#catalogue-menu)).
- **About** opens a full screen with the project's logo, the date of the last data update (the newest change of a source in [Sources](sources.md) or the [object catalogue](catalogue)), description, an **Install app** button where the browser offers one ([The installed app](#the-installed-app)), the license, a link to [Privacy](privacy.md), and links to the author's GitHub and LinkedIn. On phones, tap the logo to the left of **Find an object**. On desktop, select the logo to the left of **Sol In Motion** at the top of the menu. Use **✕** or `Esc` to return.

On desktop screens at least 1280 px wide, the menu (360 px) runs the full height of the window beside the centred time bar. On narrower desktop screens the menu stops above it, and the time bar shifts left as needed to make room for the camera position card.

**The phone layout** is used in windows up to 760 px wide, in windows up to 960 px wide and 540 px high (phones on their side), and on touch screens without a mouse up to 1,024 px wide; any other window gets the desktop layout. In portrait, the top bar, the dock and the panels span the width of the screen, 10 px in from each edge (more where the screen has rounded corners or a notch); on landscape screens at least 540 px wide, the top bar and dock take a left lane (52% of the width, at most 400 px) and the panels open in the column to their right, at most 390 px wide.

On phones, **Find an object** and **Catalogue** are at the top. The bottom dock has **Play / pause**, the date, the selected object's name and **Controls**. Tap the date, the object name or the controls icon to open a panel. Only one panel opens at a time. It sits above the dock in portrait or to the right on wider landscape screens. **Coordinates**, beside **Fullscreen** in the menu's View section, closes the menu and opens the camera position card there instead, as wide as the other panels (the full width in portrait, the right-hand column on landscape screens); its × closes it. The view shifts into the space above the open panel in portrait; on landscape screens the object card (or the sky card in its place) and Controls shift it into the space beside them, while the time panel and Coordinates open over the scene. You can still drag or pinch on the exposed scene.

**Fullscreen mode** hides the interface. Use **Controls → View → Fullscreen** on a phone, or the corner-arrows button at the top of the desktop menu or `F`. Use **Exit fullscreen** (top left on desktop, where it appears when the pointer moves; top right on phones), `Esc` or `F` to return. On desktop, the card of the selected object (or of the selected star, nebula, galaxy or constellation) stays in its place at the top right, and its **✕** closes it (the sky card's too, which outside fullscreen mode goes back to the selected body instead); selecting an object brings it back. A card closed this way stays closed when you enter or leave fullscreen mode, and an open one stays open. On phones, fullscreen mode hides the cards too.

## Start-up

While the app loads, a splash screen shows its name and what it is doing, such as drawing the first frame, loading the sky map or preparing Catalogue previews. The splash waits for the 3D view and sky map ([sky map loading](#sky-map-loading)) and gives local Catalogue previews up to four seconds from the first frame to finish. Any remaining previews continue in the background. The sky map is optional when the *Milky Way & faint stars* layer is off or the map cannot be downloaded. The splash closes at most 30 seconds after the first frame. The first time (with no [saved settings](#saved-settings)), the app opens on the [Standard View](presets/README.md#standard-view), exactly as **Reset view** leaves it. Every time, its clock waits at the date it opens on until the splash has closed. If the app cannot start, the splash turns into an error message instead of leaving an empty view:

- **When:** before the first frame is drawn, an error stops the app's start-up code; one of its scripts cannot be downloaded (except the Google Analytics script, which ad blockers often stop: the app starts without it, see [Privacy](privacy.md)); the browser or device cannot show 3D graphics (WebGL); or no frame is drawn within 20 seconds (up to 60 seconds while the page is still downloading, as on a slow connection). Problems after the first frame, or a texture or font that fails to download, do not bring it back.
- **What it shows:** a short explanation and the error itself, with **Reload**, **Reset saved settings and reload** (which clears the settings the app remembers on this device, in case one of them stops it from starting after an update) and a link to report the problem on GitHub, with the error and the browser's name filled in for review before sending.
- Without JavaScript, the page shows a short description of the app and a link to this documentation instead.

## Controls

| Action | How |
|---|---|
| Rotate / zoom | Drag to rotate. Dragging past a pole carries the camera over it and down the far side, with the view turned 180° (the card's **Roll**) so the picture moves on smoothly. Scroll, pinch or press `↑` `↓` to zoom. The maximum distance is 250,000 AU, far enough to see the whole Oort cloud. |
| Tilt the view | `Shift` + drag turns the view about its centre, following the pointer like a dial (the card's **Roll**). A plain drag then follows the tilted view. `Esc` straightens it. |
| Fly to an object | Select its name in the scene or in **Find** (`/`). In the **Catalogue Menu**, tap its entry on a phone or double-click it on desktop. |
| Browse every object | Press `C` or select the book icon next to **Fullscreen** on desktop or next to **Find an object** on a phone. [Catalogue Menu](#catalogue-menu) |
| **Make an object the centre** (hold it still) | Double-click it, pick it under *Reference body*, use the **Hold … still** button on its card, or press `Enter` for the selected one |
| Look at a star, nebula, galaxy or constellation | Click its label to open its card, or type its name in **Find** (or double-click it in the **Catalogue Menu**) to turn the view towards it; a constellation has its boundary highlighted, and its figure shown unless *Figures* is off, even with the *Constellations* layer off. The card's **✕** goes back to the selected body |
| Go back to the previously selected object, or forward again | `Backspace` or the card's **←** button (repeat to go further back; bodies and sky objects alike); `Shift` + `Backspace` or the card's **→** button to go forward again |
| Read about an object | Select it. On a phone, tap its name in the dock to open the details. [The object card](#the-object-card) |

**Keyboard shortcuts** are available in the main view when you aren't typing in a field. While the Catalogue Menu, About, View/Edit YAML or the date picker is open, the shortcuts are off and `Esc` closes it.

| Key | Action |
|---|---|
| `/` | Put the cursor in **Find** (it stays visible when the menu is collapsed; fullscreen mode hides it) |
| `C` | Open the Catalogue Menu |
| `Enter` | Hold the selected object still (make it the centre) |
| `Space` | Pause / play |
| `←` `→` | Slower / faster |
| `↑` `↓` | Zoom in / out, as one step of the mouse wheel (hold to keep zooming) |
| `R` | Reverse time |
| `T` | Turn all trails off, and back to their previous lengths |
| `O` | Turn all orbit outlines off or restore the groups that were on |
| `Backspace` | Go back to the previously selected object |
| `Shift` + `Backspace` | Go forward again to the object selected before going back |
| `F` | Fullscreen mode on or off (`Esc` also leaves it) |
| `W` `S` | Move the camera 1° up / down, exactly as dragging does, over the poles too: past a pole the camera carries on down the far side, with the longitude moved by 180° and the view turned 180°. From then on `W` keeps it going the same way round, lowering the latitude, until it goes over a pole again (by these keys, `↑` `↓` on the card, or dragging). `Esc` and selecting another object don't change this; `reset` does ([Address flags](#address-flags)) |
| `A` `D` | Move the camera 1° left / right in galactic longitude (`A` lowers it, `D` raises it; left and right as seen in a level view) |
| `Q` `E` | Roll the view 1° anticlockwise / clockwise |
| `Esc` | Straighten a tilted view, once the Catalogue Menu, About, fullscreen mode or a phone panel is closed |

### Address flags

Four words added to the app's address change what it shows. These are all the flags the app reads; any other word in the address is ignored.

| Flag | What it does |
|---|---|
| `perf` | Shows the [performance readout](#performance-readout) at the top centre of the screen. |
| `fullres` | Keeps full resolution, even on slow frames ([Resolution on slow frames](#resolution-on-slow-frames)). |
| `yaml` | Opens the [View/Edit YAML](#viewedit-yaml) page. Closing the page removes the flag from the address. |
| `reset` | Clears the [saved settings](#saved-settings) and applies the [Standard View](presets/README.md#standard-view), as the **Reset view** button does ([the menu](#the-menu)): the Sun held still and selected, the camera 5 AU away and 30° above the ecliptic (roll 0°, no orbit mode, no focused view), everything shown with its orbit outlines, 3-month trails, the distance rings off, the menu collapsed, and the clock running from the current date and time at 1 week / s. It also closes the Catalogue Menu, YAML page and phone panels, leaves fullscreen, folds the menu's sections as when it opens, empties the history of selections (`Backspace` and the cards' **←** and **→** buttons), forgets what `T` and `O` restore, and makes `W` and `↑` move the latitude up again. It then removes itself from the address, so it acts once. |

- **After `?`** (as in `…/?perf`): the browser loads the app again, with the flag on from the start. `perf` and `fullres` after `?` stay on until they are removed from the address, which loads the app again; `yaml` and `reset` remove themselves without reloading.
- **After `#`** (as in `…/#perf`): the flag also works in the app already open, without loading it again, and removing it from the address turns it off (`perf`, `fullres`) or closes the page (`yaml`).
- Several can be combined with `&`, as in `#perf&yaml`. A flag can carry a value (`#perf=1`); the value is ignored.

## The menu

Each section folds and unfolds when you select its heading. On desktop, the arrow button at the top collapses the menu and leaves **Find and fly to** visible. On a phone, tap **Controls** in the dock to open or close the panel. The search field stays in the top bar.

- **Find and fly to…**: type any object's name to point the camera at it (the camera only: the body held still does not change). Stars, nebulae, galaxies and constellations can be found too.
- **Reference body**: choose the body held still at the centre of the frame. Select the Sun, a planet or the Moon, or type a name in **Hold any body still...**, next to Neptune.
- **Show**:
  - quick views: **Show everything** or **Planets only**;
  - **Moons**: **Major moons**, **All moons** or **No moons**, or open a planet, *Dwarf planets & candidates* or *Asteroids* and switch moon groups on one at a time (**All** / **None** per group). Switching on a moon of a dwarf planet or asteroid also shows its parent. A planet's moons appear only as you zoom towards it ([When moons appear](#when-moons-appear));
  - **Focused view** (shown only while the selected object is not the body held still): **Only … and …**, for example *Only Mars and Sun*, hides every other body of the solar system, with its label, trail and orbit outline, and the belts; the sky beyond the solar system stays. The camera turns to the body held still and moves out to frame the selected object too, about 2.6 times the distance between them; the selected object keeps its card. Selecting another object keeps the view on the body held still and shows the new pair. Turning it off brings back what the **Show** settings had, unchanged, and the camera returns to the selected object at the distance a double-click on its label gives. It is not saved: it stays until it is turned off, the page is reloaded, `reset` is used or YAML without `focused_view: true` is applied. In the focused view the card's **Bary** and body buttons still belong to the selected object, so they don't move the camera, which aims at the body held still; choosing **Fixed** or **Geo** leaves the focused view first. The orbit modes and the focused view exclude each other: choosing **Fixed** or **Geo** turns the focused view off, and turning it on ends an orbit;
  - **Small bodies**: **Dwarf planets**, **Candidates**, **Asteroids & centaurs**, **Comets**, or **All** / **None**;
  - **Belts**: **Main asteroid belt**, **Hilda asteroids**, **Jupiter trojans**, **Neptune trojans**, **Kuiper belt**, **Oort cloud** (statistical clouds, not catalogued objects; [Belts](sources.md#belts)), or **All** / **None**. When the camera is more than 10 AU from the Sun, the app draws fewer points to keep the view clear, whichever object is selected: the belts are all centred on the Sun, so they look the same from a given distance whether the camera is looking at the Sun or at Pluto. The wider Neptune trojan and Kuiper belt clouds thin more gradually. The Oort cloud does the opposite: it surrounds the whole solar system, so it appears only as the camera moves out beyond about 300 AU from the Sun, and is complete beyond 3,000 AU; from inside, its points lie all around the view. Each point's orbit is sent to the graphics card once, and the graphics card works out every point's position for the date each frame, so a running clock costs the app no work for the belts.
  - **Orbit outlines**: **Moons**, **Planets**, **Dwarf planets**, **Candidates**, **Asteroids & centaurs** and **Comets**, or **All** / **None**. The link beside the heading explains how bodies are selected for outlines. An outline shows the orbit on the date shown and is redrawn as the date moves on. It appears for a body that is shown and is not the one held still, drawn faintly in the body's own colour (the moons' in pale blue).
    - **Which bodies:** every moon, and of the bodies that orbit the Sun only those whose orbit stays the same for decades: the planets and Pluto, all the dwarf planets and candidates, 16 asteroids and 2 comets ([Orbit outlines](sources.md#orbit-outlines), where the rule and the list are). The others, whose orbits planets reshape within a few decades (Apophis, Bennu, the Jupiter trojans, most comets) keep their trail, which shows the path they really took.
    - **Earth, Pluto, Orcus, Eris and Haumea:** these outlines show the paths of the systems' barycentres around the Sun. To see the offset up close, keep the Sun as the reference body, select a primary with **Find and fly to**, and turn on the outline for that group (**Dwarf planets** for Pluto, Eris and Haumea, **Candidates** for Orcus). When the primary of one of these systems is selected (the Earth, Pluto, Orcus, Eris, Haumea or Patroclus), the camera aims at the system's barycentre rather than at the body (unless its card's **Camera** buttons aim at the body), so the body is seen to circle it with its moon on the opposite side: the Earth up to about 4,900 km away (the barycentre is inside the Earth), Pluto about 2,130 km, Orcus 1,230 km, Eris 185 km (inside Eris), Haumea about 150 km (inside Haumea) and Patroclus 152 km. Selecting the moon aims at the moon. The closest zoom keeps the camera outside the body. Patroclus and Menoetius also move around a [shared barycentre](sources.md#binary-system-barycentres). Patroclus's path is shown by its trail since its solar orbit changes too much for an outline.
    - **Moons:** each moon's orbit relative to its primary (the Moon's, its actual path over the month around the date).
    - **Up close**, an outline the camera comes close to is drawn with extra points near the camera, so it stays a smooth curve instead of showing as straight pieces, each piece bowing out from the true orbit by at most half a pixel. The orbits are true ellipses, so the extra points lie exactly on them (for a planet between its two tables of elements, or a moon or small body between two fitted time windows, the two ellipses blended as the body's position is; for a moon near the first or last date of its fit, its window's ellipse turning into the orbit it carries on along beyond it, [Moon orbits](sources.md#moon-orbits)); the Moon's path is drawn as a curve through 257 points of its lunar theory (and one more beyond each end), within about 20 m of it, where straight lines would cut corners by up to 33 km. Outlines are drawn as precisely as trails ([Trails](#trails)).
- **Beyond the solar system**: **Milky Way & faint stars**, **Nebulae, clusters & galaxies**, **Bright star names**, **Stars with known planets**, and **Constellations (IAU)** (off by default) with **All 88** or **Zodiac (13)**, **Figures** and **Boundaries** ([constellations](catalogue/constellations.md)).
- **Trails**: a length slider for each group of bodies ([Trails](#trails)).
- **View**: **Labels**, **Distance rings (AU)** (circles at 1, 2, 5, 10, 20, 30, 50 and 100 AU around the body held still, in the ecliptic plane), and framing buttons: **Inner planets** or **Whole system**. **View/Edit YAML** opens the screen as text ([View/Edit YAML](#viewedit-yaml)). **Reset view** applies the [Standard View](presets/README.md#standard-view) preset, the view the app opens with the first time, and clears the saved settings, just like the [`reset` address flag](#address-flags).

## Catalogue Menu

The book icon opens a full-screen page listing **every object in the app**: 703 entries, with a picture and a short description each. It sits next to **Fullscreen** on desktop and next to **Find an object** on a phone. The menu follows the [object catalogue](catalogue) page by page and section by section, in the same order:

- **Pages:** the Sun, planets and the Moon; dwarf planets, asteroids, centaurs and comets; the moons of each planet, of Pluto, and of dwarf planets and asteroids; the ring systems; the sky (nebulae, clusters and galaxies, stars with known planets and named bright stars); and the 88 constellations (the 13 of the zodiac, then the other 75).
- **Sections** are the catalogue's own groups, such as the moon families (Galilean, Himalia group, Norse group…). Each page and section has a short description and a picture made from a few of its members; a moon page's picture starts with its planet.
- **Contents** on the left jump to any page or section (wide screens only). **Filter by name, group or page** at the top shows only the matching objects: those whose name matches, and every object of a section or page whose title matches. *Galilean* shows Jupiter's four large moons, *Norse* Saturn's Norse group, and *Saturn* the planet, its rings and all its moons (the *Moons of Saturn* page). Where a page's title lists several things, its sections whose title matches win over the whole page: *Comets* shows the comets, not every body of *Dwarf planets, asteroids, centaurs and comets*.
- **Fly to an object:** tap it on a phone, double-click it on desktop (double-tap it on a touch screen), or select it and press `Enter`. The page closes and the camera flies to the object, as **Find** does. A ring system flies to its body. Moons whose group is hidden are switched on first. For a star, nebula, galaxy or constellation the view turns towards it (for a constellation, towards its name label). A constellation has its boundary highlighted, and its figure shown unless *Figures* is off, even with the *Constellations* layer off.
- **Close** with **✕** or `Esc`.

**Descriptions** are written from the values the app uses: for a body its kind, radius (marked when it is an estimate), period and distance (from the Sun, from closest to farthest; for a moon, from its planet); for a ring system its extent; for sky objects the type, constellation, distance and apparent size, or the Bayer designation, magnitude and spectral type, or the number of known planets; for a constellation its area, size rank and, in the zodiac, the dates the Sun passes through it.

**Pictures** are drawn in the browser during startup:

- **Bodies** as a lit globe from the same surface map the app uses on the body: its real map ([Surface maps](sources.md#surface-maps)) or, where it has none or `realistic_textures` is off ([Image settings](#image-settings)), its painted texture; with its rings, at their true radii, if it has any. Bodies drawn as plain shapes in the app (most small moons) get a shaded, irregular shape in their own colour.
- **Comets** illustrated when active, with a glowing coma, a narrow blue ion tail and a broader, curved dust tail.
- **Stars, stars with planets and deep-sky objects** as a cut of NASA's star map centred on their position; a deep-sky object that has a NASA reference image shows that image's thumbnail from the [NASA Image and Video Library](https://images.nasa.gov/) instead.
- **Constellations** as a cut of the star map with NASA's constellation figure drawn over it.

The app prepares cards and section banners in small batches during startup, reusing the surface textures and sky map loaded for the scene. If the menu opens before preparation is finished, entries near the screen are drawn first. NASA image thumbnails load separately and replace the local sky map previews as they arrive. The page's structure is built from the catalogue pages by [`tools/catalogue-menu/`](../tools/catalogue-menu/README.md).

## The time bar

The time bar has play / pause, reverse and a speed slider (real time, then 1 hour, 6 hours, 1 day, 1 week, 1 month, 3 months, 1 year, 5, 20 and 100 years per second). On desktop, select the date to open the date picker. On phones, play / pause and the UTC date and time are on the dock. Tap the date in the dock to open the time panel, then tap its calendar icon.

Choose or type a date and select the checkmark to go to midnight UTC on that day. **Today** in the time bar or panel returns to the current date and time.

- **Range:** 1 January 1000 AD to 1 January 3000 AD (UTC, Gregorian calendar). Playing stops at either end, and a date entered outside the range is moved to the nearest end.
- **Outside 1800–2050 AD** the date turns amber and the time bar or time panel shows *Estimated positions*. [Error and drift over time](sources.md#error-and-drift-over-time)
- The app always opens at the current date and time: the [Standard View](presets/README.md#standard-view), which it opens with the first time and **Reset view** applies, starts now too.

## The object card

Select an object in the scene or with **Find**. On a phone, tap the selected object's name in the dock to see its details.

**Size.** On desktop the card is 344 px wide, 16 px from the top and right edges of the window, and as tall as its contents: it has no fixed height and does not scroll. On phones in portrait it opens above the dock, at most 344 px wide, with its right edge lined up with the right edge of the object button in the dock, and grows to fit its contents: it scrolls only when they are taller than the room between **Find an object** and the dock, on the smallest phones. On landscape phone screens it opens in the right-hand column, at most 344 px wide and as tall as the screen allows, and scrolls when its contents are taller. The card of a star, nebula, galaxy or constellation has the same size. Its link buttons are centred and stay on one row: on phones, a label that does not fit is cut short with an ellipsis, the JPL one first (*JPL Horizons* becomes *JPL…*). The **Hold … still** and **Camera** buttons are 36 px tall.

- at the top right, the **←** and **→** buttons, which go back to the previously selected object and forward again, like `Backspace` and `Shift` + `Backspace` (bodies and sky objects alike; a button is greyed out when there is nowhere to go), then **✕**, which closes the card: on desktop until an object is selected, on a phone it closes the details panel. When a word of the name is too long to fit beside the buttons, they keep the top right corner and the name goes on the line below;
- its name and type, for example *Moon of Saturn · Norse group · retrograde irregular*;
- the [surface note](#card-notes), and an *Estimated position* note for a moon outside its fitted range, or, from 1800 to 2050 AD, for S/2025 U 1, which is not yet in JPL Horizons ([Moon orbits](sources.md#moon-orbits));
- **From** the body held still: the distance, in kilometres below 20 million km and in AU above;
- **Light time:** how long light takes to cover that distance;
- **From the Sun** (not shown while the Sun is held still, when **From** gives the same distance), **Radius** (with ≈ and *est.* for a [placeholder size](#what-is-not-to-scale)), **Rotation** (dwarf planets, asteroids, centaurs and comets: the spin period the app uses, in minutes, hours or days, or *illustrative* where none is published) and **Orbital period** (in hours, days or years; *retrograde* for moons that orbit backwards; for the moons of dwarf planets and asteroids fitted in time windows, the period of the orbit on the date shown: Dimorphos's is 11.9 hours before NASA's DART impact on 26 September 2022 and 11.4 hours after; for asteroids and comets whose orbits planets reshape, the period of the orbit they follow on the date shown, worked out from their position and speed: 81P/Wild 2 reads about 49 years before its 1974 Jupiter flyby and 6.2 years after, Apophis 324 days before its 2029 Earth flyby and 423 days after. Near perihelion it gives the value from the outer part of the orbit, where it is meaningful; during a close pass by a planet it reads *changing*; long-period comets keep their JPL value). Where a radius, rotation period or orbital period does not come from NASA or JPL, a **source** link after the value opens the paper or record it comes from (for example Uranus's irregular moons' radii, the IAU rotation rates of the bodies turned to their prime meridian, and the orbits of Hiʻiaka, Namaka, Xiangliu, Skamandrios, Queta and Menoetius); a placeholder, which has no source, links instead to the note that explains it (**why est.** for a [placeholder size](#what-is-not-to-scale), **why** for an illustrative rotation). Which values: [moon sizes](sources.md#moon-sizes), [small bodies](catalogue/small-bodies.md#notes-on-sizes-and-rotation), [moons of dwarf planets and asteroids](catalogue/moons-small-bodies.md#notes);
- links: **Details** (its catalogue entry), **Rings** (for ringed bodies), **JPL Horizons** (its JPL Horizons record) or **JPL SBDB** (small bodies), and **NASA** (its NASA Science page, for 142 objects);
- a **Hold … still** button, which makes it the reference body;
- **Camera** buttons, for bodies that have a barycentre or that turn ([Camera buttons and orbit modes](#camera-buttons-and-orbit-modes)):
  - **Bary** (the Earth, Pluto, Orcus, Eris, Haumea and Patroclus; the default): the camera aims at the system's barycentre, so the body is seen to circle it;
  - the body's name: the camera aims at the body itself. The camera moves smoothly between the two, and each body keeps its choice until the page is reloaded;
  - **Fixed** and **Geo**: the orbit modes.

Objects in the sky have their own card: deep-sky objects give their distance, constellation and apparent size; named stars their magnitude and spectral type; stars with planets their distance and number of planets; all three their position (RA and Dec). Constellations give their abbreviation, area, size rank and, for the zodiac, the dates the Sun passes through. Links go to the catalogue entry and SIMBAD, plus the NASA image or the NASA Exoplanet Archive where there is one. Use **Return to selected body** on a phone or the card's **✕** on desktop to go back to the selected body. Its **←** and **→** buttons go back and forward through the selections, as on the object card.

### Card notes

Each object's card in the app has a short note under its type saying what its surface image is. Every note fits in two lines on the card, on desktop and phone screens.

| Note | Used for |
|---|---|
| Surface: real spacecraft photos | Ceres, Vesta, Phobos, Mimas, Enceladus, Tethys, Dione, Rhea, Iapetus |
| Surface: based on real spacecraft photos | Mercury, the Moon, Mars (Solar System Scope: colours tuned and any gaps filled by the publisher) |
| Surface: based on real satellite photos | Earth (NASA's Blue Marble, with its real clouds; city lights on the night side from 1950, [Earth's night side](#earths-night-side)) |
| Clouds: based on real photos, but they change constantly | Venus, Jupiter, Saturn, Uranus, Neptune |
| Representative image: the Sun has no fixed surface | The Sun |
| Surface: real photos; gaps filled in by map makers | Deimos, Europa, Ganymede |
| Surface: real photos, partial; the rest is painted | Io, Callisto, Miranda, Ariel, Umbriel, Titania, Oberon, Triton |
| Surface: painted illustration, not a real image | Every other body drawn as a sphere or lumpy shape, including Pluto, Charon and Titan |
| Plain shape; no surface image | The small moons, including the moons of dwarf planets, candidates and asteroids, drawn as plain-coloured shapes |

Some notes add a short detail: Earth "No city lights before 1950", Venus "Surface hidden", Neptune "Dark spot of 1989, now gone", Vesta "Far north in shadow", Io "Small polar gaps", Callisto "Small gap near the south pole", Triton "Voyager 2 saw half", and the five Uranian moons "Only the south was seen". If a body's map fails to load, its note says it is showing the painted texture instead. The notes are defined in `index.html` next to the comment `one-line note on each object's card`.

## The camera position card

On desktop screens at least 840 px wide and 540 px high, a small card at the bottom right, as wide as the object card above it (344 px) and as tall as the time bar, shows where the camera is. On phones it opens from **Coordinates** in the menu's View section, above the dock. In a desktop-layout window 761 to 839 px wide, or less than 540 px high, there is room for neither, and the card is not shown. Its values can be edited on the card itself ([Editing the card](#editing-the-card)).

- **From** the selected object (the one the camera looks at and orbits, named on the card; for the Earth, Pluto, Orcus, Eris, Haumea and Patroclus, the camera looks at the system's barycentre unless its card's **Camera** buttons aim at the body, and the distance is still from the body itself; in the [focused view](#the-menu), the body held still): the camera's distance from it, in metres below 1 km, then in kilometres, megametres (Mm, 1,000 km) and gigametres (Gm, 1 million km) in steps of 1,000, and in AU from 1 AU (149.60 Gm); with two decimals, except for metres.
- **Ecliptic latitude** (−90° to +90°): the camera's angle above or below the ecliptic (the plane of Earth's orbit), as seen from the selected object: from the plane parallel to the ecliptic through that object. At 0° the camera is in that plane; positive values are on the side of the ecliptic north pole. When the selected object is the body held still, that plane is the plane of the distance rings, and at 0° they appear as a single horizontal line.
- **Galactic longitude** (−180° to +180°): the camera's longitude along the ecliptic around the selected object, with 0° where the camera looks towards the centre of the Milky Way (in Sagittarius) past the object. With the ecliptic latitude it works like latitude and longitude on a globe: any latitude goes with any longitude. It is not the galactic longitude of astronomers' galactic coordinates, which is measured along the Milky Way's plane.
- **Roll** (−180° to +180°): the turn of the view about its centre, positive clockwise; 0° is level (ecliptic north up the screen) and ±180° upside down. In an orbit mode it shows the view's actual roll from that level. The roll stays when another object is selected or held still; `Esc`, leaving an orbit mode and `reset` set it back to 0°, and it is not saved. In an orbit mode, `Esc` removes only the tilt added with `Shift` + drag, `Q` `E` or the card, and the card then shows the orbit's own roll, which is not 0°.
- **How:** the camera's position is taken in the app's J2000 ecliptic frame. The direction of the galactic centre comes from the standard rotation between equatorial and galactic coordinates of the Hipparcos catalogue (ESA 1997, vol. 1, §1.5.3), turned into the ecliptic frame: ecliptic longitude 266.84°.

### Editing the card

Select a value, type, then press `Enter` or select elsewhere to apply it; `Esc` cancels. The shortcut keys are off while you type.

- **Distance:** in m, km, Mm, Gm or AU (`0.5 AU`, `38,000 km`); without a unit, the one shown. The camera moves straight towards or away from the selected object, as when zooming.
- **Ecliptic latitude:** the distance and longitude stay. ±90° puts the camera just short of the pole.
- **Galactic longitude:** the distance and latitude stay.
- **Roll:** turns the view.
- `↑` and `↓` change a latitude, longitude or roll by 1° at once. On the latitude they move the camera exactly as dragging does, over the poles too: past a pole it carries on down the far side, with the longitude moved by 180° and the view turned 180°, and after that `↑` keeps it going the same way round, lowering the latitude, until it goes over a pole again. Like a drag, the steps turn the camera around the point it looks at: with **Bary**, the barycentre, whose pole differs from that of the body the card measures from, so there the card's latitude doesn't always turn back exactly where the view turns over. The longitude and roll wrap at ±180°.
- A value the camera can't reach is refused, and the card says why in its label row for six seconds, for example *Latitude: −90° to +90°* or *Too close: the camera stays outside Earth*.

The values update several times a second while the view moves. On phones, open them with **Coordinates** in the menu's View section ([Layout](#layout)).

### Camera buttons and orbit modes

The object card's **Camera** buttons choose where the camera aims (**Bary** or the body itself, [The object card](#the-object-card)) or put it in an orbit mode, for the Sun, the planets, the dwarf planets, asteroids, centaurs and comets, and the moons that turn (the small moons, drawn as plain shapes that do not turn, have none). In an orbit mode the camera is in an equatorial orbit of the object, with the object below it: it looks east along the orbit, with the object's surface at the bottom of the view, the horizon a quarter of the way up, and the object's north to the left.

- **Fixed:** the camera keeps still against the stars, and the object turns beneath it.
- **Geo:** the camera stays above the same spot, turning with the object, which looks still.
- **Entering:** the camera drops to an orbit a quarter of the object's radius above its surface, unless it is already lower, and the roll goes to 0°.
- **While in orbit:** dragging looks around, left and right turns the view, up and down tilts it. Zooming changes the orbit's height, from 2% of the radius above the surface to 4.62 radii from the centre, where the object's centre would come into the bottom of the view. On the camera position card, the distance and roll can be edited; the latitude and longitude follow the orbit, so typing them, `↑` `↓` on them and `W` `A` `S` `D` are refused with *In orbit mode, drag to look around*. `Q` `E` still roll the view.
- **Leaving:** choose **Bary** or the body's name; the camera goes to the distance a double-click on the object's label gives. Selecting or holding still another object, turning on the focused view, `reset`, and YAML with `mode` set to `bary` or `body` (or left out) also end the orbit. Whichever way, the roll resets to 0°.

## View/Edit YAML

**View/Edit YAML** (menu → View) opens a page with the whole screen written out as YAML: the date and speed, the body held still and the selected one, the focused view, the camera, the screen and every **Show** setting and trail length. Adding `?yaml` or `#yaml` to the address opens the same page directly ([Address flags](#address-flags)). The text is colour-coded (setting names, true and false, numbers, dates and comments each in their own colour), and **Wrap text** (on by default) wraps long lines. **Copy** copies the text; **Apply** sets the screen from it, and closes the page; **✕**, `Esc` or the browser's back button closes it without changing anything.

The text can be edited, or another view pasted in. When it is applied:

- **The text is absolute:** it describes the whole screen, and nothing is kept from the one shown before. Anything left out is false: on/off settings are off, trails off, `moon_groups` no moons, `playing` paused, and the camera's `lat`, `lon` and `roll` 0°.
- **Values that are accepted:** `true` / `false`, also `yes` / `no` and `on` / `off`; the same shortcuts as the menu's **Show** buttons: `moon_groups: all moons`, `major moons` or `no moons` (as **All moons**, **Major moons** and **No moons**; `all` and `none` work too), and `objects` and `belts` set to `all` or `none` (as their **All** and **None**), so **Show everything** is all three on and **Planets only** all three off; a shortcut can be mixed with groups in a list, as in `[major moons, jupiter:inner]`, and a list of single groups such as `[jupiter:galilean, saturn:main]` works too. The page writes a shortcut whenever one fits, and the groups one by one otherwise; numbers with or without a `+`, a `−` or a `°`; bodies, speeds and trail lengths in any letter case; `date: now` for the current date and time, as **Today** in the time bar.
- **Values with no false take a default:** the date is now, the speed 1 month / s, `direction` forward, the body held still the Sun, the selected body the one held still, the camera aims at the barycentre (for bodies that have one) from the distance a double-click on its label gives (in the focused view, the distance that frames both bodies, about 2.6 times the distance between them; in Fixed or Geo, a quarter of the radius above the surface), the constellation set all 88, the sky map size Auto, and no phone panel is open.
- **Nothing changes if the text has a mistake:** a misspelt name, a value out of range, a `format` other than `sol-in-motion-view/2` (it can be left out), a camera mode the object doesn't have, `fixed` or `geo` with `focused_view: true`, or a `from` that is not the body the camera measures from. The page lists the problems. The one exception is a camera position the camera cannot reach: the rest is applied, and the camera is not moved (see below).

For example, the Earth held still and selected, seen from 48 Mm (48,000 km) in the ecliptic plane, paused on 1 December 2026, with every group shown and every trail 3 months long:

```yaml
# Sol In Motion — view description
format: sol-in-motion-view/2

time:
  date: 2026-12-01T00:00:00Z   # UTC, or now
  playing: false
  direction: forward   # forward | backward
  speed: 1 hour / s   # Real time | 1 hour / s | 6 hours / s | 1 day / s | 1 week / s | 1 month / s | 3 months / s | 1 year / s | 5 years / s | 20 years / s | 100 years / s

bodies:
  reference: earth   # held still
  selected: earth

focused_view: false   # only the selected object and the reference

camera:
  mode: body   # bary | body | fixed | geo
  from: earth   # what the distance and angles are measured from
  distance: { value: 48, unit: Mm }   # m | km | Mm | Gm | AU
  lat: +0.000   # ecliptic latitude, -90 to +90
  lon: +115.000   # galactic longitude, -180 to +180; 0 towards the galactic centre
  roll: +0.000   # -180 to +180, positive clockwise

screen:
  fullscreen: false
  menu_collapsed: false
  phone_panel: none   # phones: none | time | object | controls | coordinates

show:
  labels: true
  distance_rings: false
  outlines:
    moons: true
    planets: true
    dwarf_planets: true
    candidates: true
    asteroids: true
    comets: true
  objects: all   # all | none, or each one
  moon_groups: all moons   # all moons | major moons | no moons, or a list such as [jupiter:galilean]; the Moon is always shown
  belts: all   # all | none, or each one
  sky:
    milky_way: true
    deep_sky: true
    stars: true
    exoplanet_hosts: true
    constellations: { on: false, set: all, figures: true, boundaries: false }
  realistic_textures: true
  sky_resolution: auto   # auto | 4k | 8k

trails:   # off | 1 week | 1 month | 3 months | 1 year | 5 years | 12 years | 30 years | 100 years | 250 years
  planets: 3 months
  major_moons: 3 months
  minor_moons: 3 months
  dwarf_planets: 3 months
  candidates: 3 months
  asteroids: 3 months
  comets: 3 months
```

This is the text the page shows for that view, in full. Twelve ready-made views, from the whole solar system to the Oort cloud, are in [Preset examples](presets/README.md), one `.yml` file each: paste one over the text and select **Apply**. Bodies can be given by id (as in the [catalogue pages](README.md#object-catalogue-544-solar-system-objects-7-ring-systems--the-sky)) or by name.

**The camera** uses the [camera position card](#the-camera-position-card)'s values, measured from the body in `from`: the selected object, or in the focused view the body held still. A `distance` without a `unit` is in AU. `from` only checks this: any other body is refused, and it can be left out. `mode` sets the [Camera buttons](#camera-buttons-and-orbit-modes) for that body: in the focused view, those of the body held still, which the camera aims at. In **fixed** and **geo** the camera is over the equator, so `lon` places it and `lat` is not used. The camera then looks as on entering the mode from the card: east along the orbit, with the horizon a quarter of the way up the view. `roll` is the view's actual roll, as on the card.

If the camera cannot go where the YAML says (too close to the object, more than 250,000 AU away, or in `fixed` and `geo` outside the orbit's range, from 2% of the radius above the surface to 4.62 radii from the centre), the page applies everything else and says why the camera was not moved; it stays open, and the camera is not put in the orbit either.

### Image settings

Two settings in `show` are set only here, not in the menu:

- **`realistic_textures`** (`true` by default): `false`, every body uses its painted texture, Saturn's rings the painted ring, the Earth shows no city lights, the surface notes on the cards are hidden, and no map files are downloaded; `true` again reuses any maps already downloaded ([Surface maps](sources.md#surface-maps));
- **`sky_resolution`**: `auto` (8K on capable devices, otherwise 4K), `4k` or `8k`. `8k` can be chosen on any device: if the 8K map fails to load, or the device's graphics cannot show textures 8192 pixels wide (it is then not downloaded), the choice goes back to `4k`. Each map is downloaded at most once per visit ([Sky map loading](#sky-map-loading)).

## Trails

A trail is the path a body has followed **as seen from the body held still**. With the Sun held still, planets trace their orbits; with Earth held still, Mars traces its loops in the sky; and a moon's trail combines its orbit with its planet's path.

- **One slider per group** under *Trails*: planets (and the Sun, when another body is held still), major moons, minor moons, dwarf planets, candidates, asteroids & centaurs, and comets. Each runs from off (far left) through 1 week, 1 month, 3 months, 1 year, 5, 12, 30 and 100 years to 250 years. **Everything** sets them all at once, and reads *Mixed* when they differ. A group with nothing on screen says *None shown*; its slider still works.
- **On opening:** the lengths last set ([Saved settings](#saved-settings)); the first time, the [Standard View](presets/README.md#standard-view)'s, 3 months for every group.
- **`T`** turns all trails off, and back to the previous lengths.
- **When a trail is drawn:** only for bodies that are shown. A moon's trail appears only when its planet's moons are visible (see below), and is dropped when time runs so fast that the moon would go round more than 15 times a second.
- **Detail:** a trail is sampled about 180 times per orbit and keeps at most 6,000 points (2,000 for minor moons), so a long trail of a fast moon shows only its most recent part. Older parts fade out.
- **Fewer points when small on screen:** while the radius of a trail's orbit on screen is under 400 pixels, the trail is sampled half as often; under 100 pixels, a quarter as often; under 25, an eighth. The point limit shrinks the same way, so the trail still covers the same stretch of time and fades the same. A polygon with that many sides stays within a quarter of a pixel of the orbit. This applies to moons, and, with the Sun held still, to the bodies around the Sun; other trails keep the full detail. An eccentric orbit is judged at its closest approach, where it bends most, so comets keep their full detail unless they are tiny on screen. Zooming in rebuilds a trail with more points (at most 8 trails a frame), and a trail goes back to fewer points only once it is well under the limit, so one near a limit is not rebuilt back and forth. Up close, the curves described below add points wherever they are needed, whatever the level.
- **Up close:** where the camera is close enough for a trail's straight lines to show, the gaps near it are drawn as curves that follow the body's true direction of motion at both ends (cubic Hermite curves). Extra points are added only near the camera, each piece short enough to bow out from the true path by at most half a pixel at its own distance from the camera, so a few extra points are enough even a few kilometres from a small moon. Mercury's trail, 2° of its orbit per gap, stays on its true path, and its earlier loops meet Mercury, instead of passing beside it as a row of short straight lines up to 14,000 km off. Seen from further away, where curves would not show, a trail stays as straight lines, which draw faster; whether a trail needs curves is checked every 6 frames.
- **Precision:** trails and orbit outlines are sent to the graphics card in two parts per point, a single-precision value and its remainder, with the camera's position subtracted from each on the card. Single precision alone resolves only about 120 km at Saturn's distance from the Sun (and about 500 km at Neptune's), so close to a small moon its trail and orbit outline broke into a fuzzy zigzag; split this way, they stay accurate to well under a metre near the camera. The card is made to subtract the large parts first: some graphics systems (Apple's Metal, used by browsers on Apple devices, for one) otherwise reorder the sums and lose the remainder, and trails then jittered by up to a few hundred km near a small body far from the Sun. Orbit outlines are refined up close the same way as trails ([Show](#the-menu)).
- **What goes to the graphics card:** each trail keeps its points on the graphics card in a ring of slots. A new sample is written in the slot after the newest one (or before the oldest, with time running backwards), so it sends just that one point. The body's own point, at the end of the trail, and the fade along the trail are worked out on the graphics card, so moving the body sends nothing but its position. While nothing moves (time paused and the camera still), a trail sends nothing. The whole trail is sent again only when it is rebuilt (a new trail, a jump in date, a change of detail), or when its points reach the end of the ring, about once every few hundred new samples.
- **Eccentric orbits** (eccentricity 0.3 or more: the comets, Phaethon, and eccentric moons such as Nereid) are sampled evenly along the orbit rather than evenly in time: up to 240 points per orbit (60 when time runs at a year per second or faster) spaced by the eccentric anomaly, between the body's actual closest approaches to the Sun (or to its planet), on top of the even spacing in time. The points crowd together near perihelion, where the body moves fastest and its path bends most, so the trail stays smooth when you zoom in there; before, its points were up to 3 days apart, and a comet passing close to the Sun showed corners.
- **Loops that do not line up:** a body's trail does not retrace exactly the same path every orbit, and up close its loops lie side by side. This is real, not a drawing error.
  - **The Earth swings around the Earth–Moon barycentre.** What follows the smooth orbit around the Sun is the barycentre, the Earth–Moon pair's centre of mass, about 4,700 km from the Earth's centre on the side facing the Moon ([Planets](sources.md#planets)). Each month the Earth swings around it by up to 4,900 km. A year is not a whole number of months (about 13.4 sidereal months), so a year later the Moon is elsewhere and the Earth is swung to a different side. A 5-year trail of the Earth seen up close looks like a slightly frayed rope: one strand per year, up to about 10,000 km apart, crossing each other as the Moon's position shifts. After 3 years, almost exactly 40 sidereal months, the strands nearly meet again (within about 3,900 km).
  - **Orbits slowly turn and tilt.** The other planets' pull turns each orbit and tilts its plane a little every year, which the orbital elements model as steady rates. For the barycentre that alone moves each yearly loop about 440 km from the one before, mostly out of the plane of the orbit.
  - **What the app leaves out:** the short-term tugs of Venus and Jupiter, which make the real Earth's loops differ a little more. The planets' elements do not model them; they are part of those elements' error (JPL gives about 20 seconds of arc for the barycentre, roughly 15,000 km at the Earth's distance; [Accuracy](sources.md#accuracy)).

## When moons appear

A planet's moons (their dots, labels and trails) appear as you zoom toward the planet: once its moon system is a few dozen pixels across on screen. They also appear when the planet or one of its moons is selected or held still.

## Saved settings

The app remembers its settings on the device (in the browser's local storage): the body held still, the speed, trail lengths, labels, distance rings, which orbit outlines are on (per group), which moons, small bodies, belts and sky layers are shown (constellation options included), realistic surface textures, the sky map size and whether the menu is collapsed. The date is not saved: the app opens at the current date and time, with time running forward (a paused or reversed clock is not saved either). With nothing saved, the first time or after **Reset view** or `reset` until a setting is changed, it opens on the [Standard View](presets/README.md#standard-view) instead, exactly as **Reset view** leaves it. Nor are the camera's position and roll, an orbit mode, the focused view, the **Bary** or body choice of each body, or the selected object (the app opens on the body held still). `reset` in the address clears what is saved ([Address flags](#address-flags)). It does not touch the [offline copy](#offline-use) of the app, which is separate from the settings.

## The installed app

Sol In Motion can be installed from the browser as an app (a progressive web app, or PWA) on Windows, macOS, Linux, Android, iPhone and iPad.

### Installing

| System | Browser | How | Where the app appears |
|---|---|---|---|
| Windows | Edge, Chrome | **Install app** on the [About](#layout) screen, or the install icon at the right of the address bar | Start menu and taskbar |
| macOS | Chrome, Edge | **Install app** on the About screen, or the install icon in the address bar | Dock, Launchpad and Spotlight |
| macOS 14 (Sonoma) or later | Safari | *File → Add to Dock* | Dock, Launchpad and Spotlight |
| Linux | Chrome, Chromium, Edge | **Install app** on the About screen, or the install icon in the address bar | The desktop's app launcher (GNOME, KDE and others) |
| Android | Chrome | **Install app** on the About screen, or *⋮ → Install app* | Home screen and app drawer |
| iPhone, iPad | Safari | *Share → Add to Home Screen* | Home screen |

- **The Install app button** appears only in browsers that offer installation to the page (Chrome, Edge and other Chromium-based browsers), and is hidden once the app is installed. Safari installs from its own menus, as in the table, and does not show the button. Firefox's desktop versions do not install web apps.
- **What you get:** the app opens in its own window, without the browser's address bar and tabs, and it works offline ([Offline use](#offline-use)). Opening it again while it is open brings the open window to the front.
- **Updates:** the installed app is the published site, so it updates itself: a change published to the site appears the next time the app starts with a connection.
- **Uninstalling:** in the app window's **…** or **⋮** menu (Chrome and Edge), or as any other app: on Windows, *Settings → Apps*; on macOS, drag it to the Bin from the *Applications* folder in your home folder; on Linux, from the app launcher; on phones, as any other app. The browser can also clear the app's saved data then; otherwise the offline copy stays until the site's data are cleared.
- **Icons:** `icons/`, listed in `manifest.webmanifest` and rebuilt by [`tools/pwa-icons/`](../tools/pwa-icons/README.md).

### Offline use

The first time the published app opens in a browser that supports it, installed or not, a service worker (`sw.js`) saves a copy of the app in the browser, so it starts and runs without a connection:

- **Saved at once** (about 18 MB): the page and its styles, three.js, the orbit, sky and catalogue data, the 4K sky map, the 1K constellation figures, the 2K surface maps of the Sun, the planets and the Moon, the Earth's 2K night map, Saturn's 2K ring strip, and the maps of Ceres, Vesta and the major moons.
- **Saved when first shown:** the large surface maps (`textures/*_hi.*`), the 8K sky map and the 8K constellation figures, which load on capable screens ([How surface maps load](#how-surface-maps-load), [Sky map loading](#sky-map-loading)). They work offline once they have been seen.
- **Not saved:** the NASA pictures of sky objects in the Catalogue Menu, and the Jost font unless it was saved on an earlier visit (the app then uses the system font). Links to JPL, NASA and other sites need a connection.
- **Fresh when online:** the page, scripts and styles are always fetched from the site first, and the saved copy is used only when that fails, so the app never runs an older version while a connection is available. Images are shown from the saved copy and refreshed in the background.
- **In every modern browser:** offline use does not depend on installing, and works in Firefox and Safari too.
- **Not on a local server:** a copy served from `localhost` (see [Running locally](https://github.com/kauemelo01/Solar-System-Explorer#running-locally)) does not register the service worker, so an edited file shows on the next reload.

## How the app loads and draws data

How the app turns its source images into what is on screen: which size of each image it downloads, how the surface maps were prepared, the visual aids drawn on top of the true-scale model, the Earth's night side, when frames are drawn and at what resolution, and the performance readout. Where each image comes from, and what it shows, is under [The sky beyond the solar system](sources.md#the-sky-beyond-the-solar-system) and [Surface maps](sources.md#surface-maps).

### Sky map loading

The star map comes in two sizes, in `sky/`:

| File | Size | Download |
|---|---|---|
| `starmap_4k.jpg` | 4096 × 2048 | 2.2 MB |
| `starmap_8k.jpg` | 8192 × 4096 | 6.9 MB |

1. **Capable devices try the 8K map first.** A device counts as capable when both of these hold:
   - the graphics chip accepts textures at least 8192 pixels wide (`renderer.capabilities.maxTextureSize >= 8192`);
   - the screen's longer side is at least 1600 device pixels (`max(screen.width, screen.height) × devicePixelRatio >= 1600`).
2. **The 4K map is the fallback.** It loads only if the 8K map fails to load, or straight away on devices that are not capable.

In practice:

- **Most desktops and laptops** use 8K; a 1920 × 1080 monitor already qualifies.
- **Recent phones usually use 8K too.** For example, an iPhone screen's long side is 844 × 3 = 2,532 device pixels, and its graphics chip supports 8192.
- **Older or low-end devices** use 4K.

Each device normally downloads only one file: 6.9 MB for 8K or 2.2 MB for 4K. On capable devices the sky appears once the 8K map has arrived, so it takes a little longer to show up than when the 4K map loaded first.

**Choosing the size:** `sky_resolution` in View/Edit YAML ([Image settings](#image-settings)) overrides the rule above. Choosing `8k` goes back to `4k` if the 8K map fails to load, or straight away on devices whose graphics cannot show textures 8192 pixels wide. The logic is in `index.html`, next to the comment `Sky map size`.

### Surface map processing

All of the steps below are done by [`tools/textures/build_textures.py`](../tools/textures/README.md), which downloads every source and rebuilds `textures/` (run `python3 tools/textures/build_textures.py` from the repository root; it needs Pillow and about 400 MB of downloads, cached in `.texture-cache/`). Its output matches the committed files exactly.

- The large Solar System Scope maps are recompressed to JPEG quality 80; the 2K ones are used as published.
- The Earth's day map, NASA's Blue Marble with its real clouds, is used as NASA publishes it at 2048 × 1024, and its 8192 × 4096 version is recompressed to JPEG quality 80. Its night map, NASA's Earth at Night 2012 (13500 pixels wide), is scaled down to 8192 × 4096 and 2048 × 1024 (JPEG quality 80).
- The NASA maps are recompressed to JPEG quality 85.
- For Io, the Uranian moons and Triton, the unmapped area (black in the originals) is made transparent and saved as WebP. In the app it is filled with the painted texture, so a seam is visible where they meet.
- The Ceres and Vesta mosaics (21093 and 26703 pixels wide) and the Triton map (14138 pixels wide) are scaled down to 2048 × 1024.
- The Cassini maps of Saturn's six icy moons (11741 to 15960 pixels wide) are converted to black-and-white and scaled down to 2048 × 1024.
- The USGS Callisto mosaic (15138 pixels wide) is scaled down to 2048 × 1024; its no-data area is made transparent and saved as WebP, so the app fills it with the painted texture.

### How surface maps load

1. **Each body starts in its plain colour** and switches to its map when the file arrives. Maps are downloaded only while realistic textures are on (see below), and then every map is requested as soon as the page opens, not when you fly to a body.
2. **Capable devices try the large map first** (same test as the [sky map](#sky-map-loading)); if it fails they load the 2K map. Other devices load the 2K map directly. The test is made once, when the page opens. Saturn's ring strip follows the same rule (8192 px, then 2048 px).
3. **The painted texture is the fallback**, used only if every file for that body fails to load.
4. **The Earth's night map** loads after its day map, with the same choice of size (`earth_night_hi.jpg` or `earth_night_2k.jpg`). Until it arrives, or if it fails, the night side is dark with no city lights.

There is no manual choice of size for surface maps: `sky_resolution` applies to the sky map only.

**Turning them off:** `realistic_textures: false` in View/Edit YAML ([Image settings](#image-settings)) switches every real map off, and no map files are then downloaded.

**Sphere detail.** Bodies with a map are drawn as smoother spheres (64 × 40 segments, as for the planets) so the map does not look faceted; other moons and small bodies use 32 × 20. Sizes and shapes are unchanged, and Vesta, Phobos and Deimos keep their lumpy shapes.

**Small moons.** The small moons, drawn as plain lumpy shapes, are nearly always far smaller than a pixel on screen. Each is drawn with the full shape (1,512 triangles) only while its radius on screen is more than 8 pixels; below that it uses a 100-triangle version of the same shape, whose outline differs from the full one by less than half a pixel. A moon goes back to the simpler version only below about 7 pixels, so one at the threshold does not flicker between the two.

### Earth's night side

The Earth's day map is NASA's Blue Marble, with its real clouds (a 2001 composite from the Terra satellite), lit by the Sun like every other body ([Surface maps](sources.md#surface-maps)). Its night side is drawn on its own:

- **From 1950 AD** (1 January 1950, UTC), the night side shows NASA's Earth at Night 2012: city lights seen by the Suomi NPP satellite, over a night-time version of the Blue Marble. It glows on the side turned away from the Sun, blended with the day map across a soft band at the terminator, about 13° wide. The land and sea under the lights are darkened to a quarter of the image's brightness, and the city lights are kept at full strength.
- **Before 1950 AD** there are no city lights, since today's lights are only realistic from about then. The night side is the day map, dimmed to 15% of the faint fill light other bodies get on their night side, so the Earth's night side is darker than theirs.
- **Clouds at night:** a pattern of random clouds darkens everything under it, city lights, land and sea, as real clouds would: by 50% under the thinnest cloud and up to 95% under the thickest. It is not drawn itself, because the day map already has its real clouds. There is no weather model: the pattern is fixed noise, the same on every visit, and it turns with the planet. It is stretched east–west, a little denser near the equator and at mid-latitudes, thinner in the subtropics, and covers about four-fifths of the globe: 76–82% of the night side, whatever the time of day or year (real cloud cover is about two-thirds). It is generated a few rows at a time after the Earth map loads, so the page does not stall.
- **With realistic textures off**, the Earth uses its painted texture and shows no city lights; its night side is still the darker one.

The city lights are those of 2012 for every date from 1950, and the clouds of the day map and of the night pattern never change; both are [limitations of the model](sources.md#limitations-of-the-model). The code is in `index.html`, next to the comments `Earth's night side` and `Earth's night clouds`.

### What is not to scale

These are visual aids drawn on top of the true-scale model; each is a [limitation of the model](sources.md#limitations-of-the-model):

| Element | What it really is |
|---|---|
| Coloured dots and labels marking bodies | A fixed 3.5–6 pixels on screen whatever the zoom, so bodies smaller than a pixel can still be found |
| The Sun's glow | A glow 7 times the Sun's radius, plus a halo of fixed screen size. The Sun's sphere itself is true size |
| Comet tails and comas | Drawn only while the comet is within 5 AU of the Sun, and brighter closer to it. Two tails, as real comets show: a narrow blue ion (gas) tail pointing straight away from the Sun, and a broader, yellowish dust tail that curves back along the orbit, behind the comet's motion, with its sharper edge on the leading side. Illustrative lengths: the ion tail is the shorter of 0.6 AU and 0.3 / r² AU, where r is the comet's distance from the Sun in AU, and the dust tail 0.65 of that; widths, curvature and the streaks in the ion tail are illustrative too. The coma is a bright core in a faint green haze, the colour of the C₂ gas seen in real comas. Real tails vary widely and can exceed 1 AU |
| Bodies with no published radius | Placeholder radii, marked *est.* in the app and the catalogue: 2–40 km for moons, and for the five small bodies with no published size: Kamoʻoalewa from its brightness, and 0.5 km for comets with no nucleus measurement (Thatcher and three SOHO comets) ([notes on sizes and rotation](catalogue/small-bodies.md#notes-on-sizes-and-rotation)) |
| Irregular asteroids and small moons | Mean radius is correct; the lumpy shape is computer-generated, not the real shape |
| Main asteroid belt, Hildas, Jupiter and Neptune trojans, Kuiper belt, Oort cloud | Statistical clouds of fixed-size points, not individual catalogued objects (see [Belts](sources.md#belts)) |
| Ring opacity | Radii are true, but rings are drawn more opaque than they are, so that faint and narrow rings (for example Jupiter's, with optical depths around 10⁻⁶) can be seen |
| The sky (stars, Milky Way, deep-sky objects) | Directions are true, but the sky is drawn on a backdrop that moves with the camera, so distances are not represented; the object's card gives its real distance. Star dot size shows brightness, not physical size |

### Drawing only when needed

While time is paused and the camera is still, the app keeps the last frame on screen and does no work: nothing is computed or sent to the graphics card. It starts drawing again as soon as anything can change the picture:

- any input: the mouse or a touch on the view, the scroll wheel, a key, or any control in the menus and cards;
- a map or image arriving, or the window changing size;
- time running, the camera moving, turning or flying to an object, and start-up.

After the last change it goes on drawing for 45 more frames (about three quarters of a second), so that what adjusts over a few frames settles first: trails rebuilt with more or fewer points after a zoom, curves near the camera, orbit outlines and labels.

### Resolution on slow frames

When frames are slow, the app draws fewer pixels and lets the browser scale the picture up to the window: 85%, then 72%, then 60% of the screen's resolution. It goes one step down when the median of the last 30 frames is slower than about 43 frames a second, and one step back up when frames run near 60 a second again, at most every 4 seconds. If a step up makes frames slow again within 3 seconds, it waits 30 seconds before trying again, and twice as long after each further failure, up to 5 minutes, so it does not flicker between two steps. Dots (bodies, stars, belts) keep their size on screen at every step.

Pauses longer than a quarter of a second are not counted: browsers draw a window that is behind others only about once a second, which says nothing about how fast the app can draw. Add `?fullres` or `#fullres` to the address to keep full resolution.

### Performance readout

Add `?perf` or `#perf` to the address (for example `…/Solar-System-Explorer/#perf`) to show a small panel at the top centre of the screen. Updated four times a second, it shows:

- the frame rate and the frame time (the median and 95th percentile of the last 120 frames);
- the app's own time per frame: its JavaScript work, and the time spent handing the drawing to the graphics card;
- per frame: draw calls, triangles, and the bytes and calls sent to the graphics card's buffers;
- the resolution, when it has been lowered ([Resolution on slow frames](#resolution-on-slow-frames)).

While nothing is being drawn ([Drawing only when needed](#drawing-only-when-needed)), it says *Idle*.

The counts cover both passes of each frame: the sky, then the solar system. Without `?perf` the panel is not created and nothing is counted. To measure scenes from a script and compare two versions, see the [FPS benchmark](../tools/fps-bench/README.md).
