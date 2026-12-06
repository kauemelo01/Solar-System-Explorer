# Interface (work in progress)

This branch keeps only the files needed to bring this work into the project: it doesn't hold the rest of the app, so it won't run on its own. The work changes three files, `index.html`, `mobile.css` and `docs/interface.md`, starting from the default branch `wip-release-4.3` at commit `f4247c5`.

## What's in this branch

| File | What it is | Copy it into the project? |
|---|---|---|
| `index.html` | The app, with all the changes below | Yes |
| `mobile.css` | The phone layout's styles, with the changes below | Yes |
| `docs/interface.md` | The interface documentation, describing all the changes below | Yes |
| `interface.patch` | The same changes as a patch against `f4247c5`, for when the default branch has moved on | No: it's used to apply them |
| `readme.md` | This file | No |
| `LICENSE` | The project's licence, unchanged | No: it's already there |

## What changes

- **Camera position card** (bottom right):
  - **Galactic lon.** replaces *Galactic lat.*: the camera's longitude along the ecliptic, from −180° to +180°, with 0° where the camera looks towards the centre of the Milky Way past the selected object. With the ecliptic latitude it works like latitude and longitude on a globe.
  - **Ecliptic lat.** is measured from the ecliptic plane through the selected object (before: the camera's height above the ecliptic through the body held still, over the distance, which read ±90° in close views of bodies far from that plane, such as Jupiter with the Sun held still).
  - **Roll**, a fourth value: the turn of the view about its centre, from −180° to +180°, positive clockwise.
  - **Editable in place**: select a value, type, then `Enter`; `Esc` cancels; `↑` `↓` change an angle by 1°. A value the camera can't reach is refused, with the reason on the card.
  - The card is 344 px wide (284 px before), and shows in windows at least 840 px wide (780 px before).
- **Tilting the view**: `Shift` + drag turns the view about its centre; a plain drag then follows the tilted view; `Esc` straightens it.
- **Camera keys**: `W` `S` move the camera 1° in ecliptic latitude (over the poles too), `A` `D` 1° in galactic longitude, `Q` `E` roll the view 1°, the same steps as `↑` `↓` on the card.
- **Over the poles**: dragging, or `↑` `↓` on the card's latitude, no longer stops at ±90°: the camera goes over the pole and down the far side, with the longitude moved by 180° and the view turned 180°.
- **Object card**:
  - **Camera** buttons replace the *Aim at …* switch: **Bary** or the body's name choose where the camera aims; **Fixed** and **Geo** are orbit modes, in which the camera is in an equatorial orbit of the object, with the object below it. In Fixed it keeps still against the stars; in Geo it turns with the object.
  - The **JPL** link is now **JPL Horizons**.
  - The Camera buttons and the **Hold … still** button are 36 px tall (44 px before), like the sidebar's header buttons.
  - The object card and the sky-object card are 344 px wide, and their link buttons are centred.
- **Focused view** (menu → Show, while the selected object is not the body held still): shows only the selected object and the body held still, with the camera on the body held still.
- **View as YAML** (menu → View, or `?yaml` / `#yaml` in the address): a page with the whole screen written out as YAML, colour-coded, with a **Wrap text** switch (on by default). **Apply** sets the screen from YAML edited or pasted there; the YAML is absolute, so anything left out is false (off, or 0°), and values with no false take their first-opening value.
- **Address flags** `perf`, `fullres`, `yaml` and the new `reset` (clears the saved settings and returns to the opening view): after `?` they work on loading as before; after `#` they also work in the app already open, without reloading.
- **Menu hint** (bottom of the menu): lists Shift + drag and the new camera keys.
- **Menu → View buttons**: **Inner planets**, **Whole system** and **View as YAML** (and on phones **Fullscreen** and **Coordinates**) have icons and are 36 px tall (44 px before); on phones **View as YAML** comes after Fullscreen and Coordinates.
- **Phone layout** up to 760 px wide (680 px before), and on phones:
  - The camera position card is no longer a row of the object card. **Coordinates**, beside **Fullscreen** in the menu's View section, closes the menu and opens it above the dock, across the full width, with a × to close it.
  - The object button on the dock is at most 344 px wide, next to **Controls**, and the object card (or sky card) is at most 344 px wide, lined up with the button's right edge.

## How to merge it into the default branch

1. Check out the default branch and see whether it has moved since this work started:

   ```
   git checkout wip-release-4.3
   git log --oneline f4247c5..HEAD -- index.html mobile.css docs/interface.md
   ```

2. Bring the changes in:
   - **If that printed nothing** (none of the three files has changed since `f4247c5`), copy the three files from this branch:

     ```
     git checkout origin/wip-interface -- index.html mobile.css docs/interface.md
     ```

   - **If it printed commits**, don't copy the files: that would undo those commits. Apply the patch with a three-way merge instead, which keeps both sides:

     ```
     git show origin/wip-interface:interface.patch > /tmp/interface.patch
     git apply --3way /tmp/interface.patch
     ```

     If Git reports conflicts, they are marked in the files as usual: resolve them, then `git add` the files.

3. Update the date of the interface page in `sitemap.xml` to the day of the merge (the entry for `docs/interface.html`). The sources and catalogue pages don't change.
4. Add an entry to the release notes in `README.md`, in the section of the release that will ship it. A possible text:

   > **Camera controls.** The camera position card can be edited in place and shows the galactic longitude (0° towards the galactic centre) and the view's roll; `Shift` + drag tilts the view. The object card's new Camera buttons put the camera in a fixed or geostationary orbit, and Show → Focused view keeps only the selected object and the body held still. View as YAML (menu → View) writes the whole screen out as YAML and sets it from YAML pasted there.

5. Open the app and check these by hand:
   - **Camera position card:** edit each value; `↑` `↓` on an angle.
   - **Tilting:** `Shift` + drag, then `Esc`.
   - **Camera keys:** `W` `S` `A` `D` `Q` `E`, with the card visible; `W` past a pole.
   - **Over the poles:** drag up past +90°, then hold `↑` on the card's latitude past ±90°; the longitude moves by 180° and the view turns over.
   - **Camera buttons:** Bary, the body's name, Fixed and Geo, on the Earth and on Jupiter.
   - **Focused view:** turn it on, select another object with trails on, then turn it off.
   - **View as YAML:** open it, change a value, **Apply**; open `#yaml` and `#reset` on the open app (no reload).
   - **Layout:** a window narrower than 760 px shows the phone layout; there, **Coordinates** in the menu opens the camera position card, and the object card lines up with the object button.

6. Commit, and push.
