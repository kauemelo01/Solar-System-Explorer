[← Documentation index](../README.md) · [The interface](../interface.md) · [Open the app](https://kauemelo01.github.io/Solar-System-Explorer/)

# Preset examples

Ten ready-made views for [View/Edit YAML](../interface.md#viewedit-yaml), one file each. To use one, open its file below and copy all of its text, open **View/Edit YAML** in the app (menu → View), select all the text there and paste the preset over it, then select **Apply**.

The YAML is absolute: anything a preset leaves out is off (or 0°), or, for a value that has no off, takes its value on first opening (the date now, the speed 1 month / s, `direction` forward, and so on). Each preset sets the whole screen as shown, whatever was on before.

Every preset below has the labels on, the sky shown (Milky Way, deep-sky objects, stars and exoplanet hosts) with the constellations off, realistic textures and the sky map size Auto, and time running forward; the notes don't repeat these. Each note gives, in this order: the bodies, the camera, the time, what is shown, the trails, what the file leaves out (so off), and what to watch for.

| Preset | Held still | Selected | Date (UTC) | Speed |
|---|---|---|---|---|
| [Standard View](standard-view.yml) | Sun | Sun | 1 Dec 2026 | 1 month / s |
| [Pluto and its moons](pluto-and-moons.yml) | Sun | Pluto | 4 Apr 2027 | 1 week / s |
| [Apophis flyby from Earth](apophis-flyby-from-earth.yml) | Earth | Apophis | 13 Apr 2029 | 1 hour / s |
| [Apophis flyby from Apophis](apophis-flyby-from-apophis.yml) | Apophis | Apophis | 1 Apr 2029 | 1 week / s |
| [Haumea by 90 degrees](haumea-by-90-degrees.yml) | Sun | Haumea | 1 Jan 2029 | 1 week / s |
| [Mars loop from Earth](mars-loop-from-earth.yml) | Earth | Mars | 1 Oct 2026 | 1 month / s |
| [Jupiter and the Galilean moons](jupiter-galilean-moons.yml) | Jupiter | Jupiter | 1 Jan 2027 | 1 day / s |
| [Saturn and its moons](saturn-system.yml) | Saturn | Saturn | 1 Jan 2020 | 1 month / s |
| [Halley's comet in 1986](halley-1986.yml) | Sun | 1P/Halley | 1 Nov 1985 | 1 week / s |
| [The Oort cloud](oort-cloud.yml) | Sun | Sun | 1 Dec 2026 | 1 month / s |

## Standard View

[`standard-view.yml`](standard-view.yml): the whole solar system, with everything on.

- **Bodies:** the Sun held still and selected.
- **Camera:** aimed at the Sun from 5.09 AU, 30° above the ecliptic, longitude 0°, no roll.
- **Time:** 1 December 2026, running at 1 month / s.
- **Shown:** every small-body group, moon group and belt, and every orbit outline; distance rings off.
- **Trails:** 3 months for every kind of body.
- **Left out:** the focused view, and the whole `screen` section: not in fullscreen, the menu open, no phone panel.
- **Watch for:** the inner planets circling the Sun, the Earth once every 12 seconds, inside the main belt and the Trojans.

## Pluto and its moons

[`pluto-and-moons.yml`](pluto-and-moons.yml): Pluto, Charon and the four small moons, circling their common centre.

- **Bodies:** the Sun held still, Pluto selected.
- **Camera:** aimed at the Pluto–Charon barycentre (**Bary**), 183,865 km from Pluto, 36.3° below the ecliptic, longitude +32.2°, no roll.
- **Time:** 4 April 2027, running at 1 week / s.
- **Shown:** every small-body group, moon group and belt, and every orbit outline; distance rings off.
- **Trails:** 5 years for every kind of body.
- **Left out:** nothing.
- **Watch for:** Pluto itself swinging round the barycentre with Charon, once a second (6.4 days); Styx, Nix, Kerberos and Hydra take 3 to 6 seconds.

## Apophis flyby from Earth

[`apophis-flyby-from-earth.yml`](apophis-flyby-from-earth.yml): Apophis passing the Earth on 13 April 2029, seen from above the Earth.

- **Bodies:** the Earth held still, Apophis selected, the focused view on, so only the Earth (with the Moon) and Apophis are shown.
- **Camera:** aimed at the Earth itself (`mode: body`), 0.0008 AU (about 119,700 km) from it, 62° above the ecliptic, longitude −35°, upside down (roll 180°).
- **Time:** 13 April 2029, 21:46 UTC, close to the closest approach, running at 1 hour / s.
- **Shown:** the asteroids, with the Moon's and the asteroids' orbit outlines; distance rings on.
- **Trails:** 1 week for asteroids, 1 year for major moons, 30 years for planets, dwarf planets, candidates and comets.
- **Left out:** this file is short. Off: the minor moons' trails, every moon group (the Moon is always shown), the outlines of the planets, dwarf planets, candidates and comets, the dwarf planets, candidates and comets themselves, every belt, the constellation boundaries, fullscreen and the phone panel. Most of these don't show in the focused view anyway.
- **Watch for:** Apophis's path bending as it passes the Earth, inside the Moon's orbit.

## Apophis flyby from Apophis

[`apophis-flyby-from-apophis.yml`](apophis-flyby-from-apophis.yml): the same flyby, seen from beside Apophis.

- **Bodies:** Apophis held still and selected.
- **Camera:** aimed at Apophis from 2.9 km, 2.0° below the ecliptic, longitude +120.9°, no roll.
- **Time:** 1 April 2029, 20:50 UTC, running at 1 week / s.
- **Shown:** every small-body group, moon group and belt, and every orbit outline; distance rings on.
- **Trails:** none.
- **Left out:** the whole `trails` section, so every trail is off.
- **Watch for:** the Earth sweeping past about two seconds after **Apply** (13 April, 21:46 UTC).

## Haumea by 90 degrees

[`haumea-by-90-degrees.yml`](haumea-by-90-degrees.yml): Haumea and its moons Hiʻiaka and Namaka, with the view turned on its side.

- **Bodies:** the Sun held still, Haumea selected.
- **Camera:** aimed at the barycentre of Haumea and its moons (**Bary**), 18,838 km from Haumea, 13.5° above the ecliptic, longitude +123.0°, turned 90° clockwise (roll +90°).
- **Time:** 1 January 2029, running at 1 week / s.
- **Shown:** every small-body group, moon group and belt, and every orbit outline; distance rings on.
- **Trails:** none.
- **Left out:** the whole `trails` section, so every trail is off.
- **Watch for:** Haumea moving around the barycentre as Namaka (about 2.6 seconds an orbit) and Hiʻiaka (about 7) go round.

## Mars loop from Earth

[`mars-loop-from-earth.yml`](mars-loop-from-earth.yml): Mars's backward (retrograde) loop, as seen from the Earth.

- **Bodies:** the Earth held still, Mars selected, the focused view on, so only the Earth and Mars are shown.
- **Camera:** aimed at the Earth from 6 AU, 75° above the ecliptic, longitude 0°, no roll.
- **Time:** 1 October 2026, running at 1 month / s.
- **Shown:** no small bodies, moon groups, belts or orbit outlines; distance rings off.
- **Trails:** 5 years for planets; every other trail off.
- **Left out:** nothing.
- **Watch for:** Mars's trail drawing a loop at each opposition, the first (February 2027) about 4½ seconds after **Apply**, then one every 26 months.

## Jupiter and the Galilean moons

[`jupiter-galilean-moons.yml`](jupiter-galilean-moons.yml): Io, Europa, Ganymede and Callisto around Jupiter.

- **Bodies:** Jupiter held still and selected.
- **Camera:** aimed at Jupiter from 5 Gm, 20° above the ecliptic, longitude 0°, no roll.
- **Time:** 1 January 2027, running at 1 day / s.
- **Shown:** the major moons (`moon_groups: major moons`), so of Jupiter's only the Galilean ones, with the moons' orbit outlines; no small bodies or belts; distance rings off.
- **Trails:** 1 week for major moons; every other trail off.
- **Left out:** nothing.
- **Watch for:** Io going round in under 2 seconds and Callisto in about 17, with Io, Europa and Ganymede keeping their 1 : 2 : 4 rhythm.

## Saturn and its moons

[`saturn-system.yml`](saturn-system.yml): Saturn's whole moon system, out to its farthest irregular moons.

- **Bodies:** Saturn held still and selected.
- **Camera:** aimed at Saturn from 59.5 Gm (about 0.4 AU), in the ecliptic plane (latitude 0°), longitude +30°, no roll.
- **Time:** 1 January 2020, running at 1 month / s.
- **Shown:** every moon group, with the moons' orbit outlines; the dwarf planets, candidates and asteroids (without outlines); no comets or belts; distance rings off.
- **Trails:** 1 month for major and minor moons; every other trail off.
- **Left out:** nothing.
- **Watch for:** the inner moons blurring into rings of trail, Iapetus going round in under 3 seconds, and Phoebe, retrograde, in about 18; the Inuit, Gallic and Norse groups far beyond.

## Halley's comet in 1986

[`halley-1986.yml`](halley-1986.yml): 1P/Halley's last return, followed past the Sun.

- **Bodies:** the Sun held still, 1P/Halley selected.
- **Camera:** aimed at the comet from 0.5 AU, 30° above the ecliptic, longitude 0°, no roll, following it.
- **Time:** 1 November 1985, running at 1 week / s.
- **Shown:** the comets, with the planets' and comets' orbit outlines; no other small bodies, moon groups or belts; distance rings on.
- **Trails:** 1 year for planets and comets; every other trail off.
- **Left out:** nothing.
- **Watch for:** the comet passing perihelion (9 February 1986) about 14 seconds after **Apply**.

## The Oort cloud

[`oort-cloud.yml`](oort-cloud.yml): the solar system from far outside, wrapped in the Oort cloud.

- **Bodies:** the Sun held still and selected.
- **Camera:** aimed at the Sun from 150,000 AU, 30° above the ecliptic, longitude 0°, no roll.
- **Time:** 1 December 2026, paused (1 month / s once **Play** is pressed).
- **Shown:** every small-body group and belt; no moon groups or orbit outlines; distance rings off.
- **Trails:** none.
- **Left out:** nothing.
- **Watch for:** the Oort cloud, drawn from about 2,000 to 100,000 AU, around everything else, which is too small to see from here; zoom in to the Kuiper belt and the planets.
