# Interface (work in progress)

This branch is a work in progress. It keeps only the essential files: those that are new or changed in this work on the interface: an editable camera position card, tilting the view, and orbit modes. It doesn't hold the rest of the app, so it won't run on its own.

The files are relative to `wip-release-4.3` at commit `f4247c5`. To try them, copy them over a checkout of that branch, keeping their paths.

- `index.html`: the camera position card.
  - **Galactic lon.** replaces *Galactic lat.*: the camera's longitude along the ecliptic, from −180° to +180°, with 0° where the camera looks towards the centre of the Milky Way (in Sagittarius) past the selected object. With the ecliptic latitude it works like latitude and longitude on a globe: any latitude from −90° to +90° goes with any longitude.
  - **The values can be edited on the card itself**: select one, type, then Enter (or select elsewhere) to apply; Esc cancels. The distance takes m, km, Mm, Gm or AU and moves the camera straight towards or away from the selected object; the latitude keeps the distance and the longitude; the longitude keeps the distance and the latitude. While a latitude or longitude is being edited, ↑ and ↓ change it by 1°. A value the camera can't reach is refused, with the reason in the card's label row.
  - **Roll**, a fourth value: the turn of the view about its centre, from −180° to +180°, positive clockwise; 0° is level and ±180° upside down. It is edited like the others, and Shift + drag changes it.
  - The card is 344 px wide (284 px before), so the four values fit on one row; it shows in windows at least 840 px wide (780 px before) and 540 px high.
- `index.html`: tilting the view.
  - **Shift + drag** turns the view about its centre, following the pointer like a dial.
  - A plain drag follows the tilted view: the scene moves the way the pointer goes on screen.
  - **Esc** straightens the view, after Esc's other uses (closing the Catalogue, leaving fullscreen, closing a panel on a phone).
- `index.html`: the object card.
  - **Camera** buttons replace the *Aim at …* switch: **Bary** or the body's name choose where the camera aims, as the switch did; **Fixed** and **Geo** are orbit modes, for the Sun, the planets and the moons that turn.
  - **Orbit modes:** the camera is in an equatorial orbit of the object, with the object below it and its north up. In Fixed it keeps still against the stars and the object turns beneath it; in Geo it turns with the object, which looks still. Dragging looks around; the orbit goes from 2% of the radius above the surface to 4.62 radii from the centre. Leaving goes to the double-click distance with the roll reset.
  - The object card and the sky-object card are 344 px wide, like the camera position card, and their link buttons are centred.
  - The **JPL** link is now **JPL Horizons**.
- `index.html`: the phone layout applies up to 760 px wide (680 px before).
- `docs/interface.md`: all of the above.
