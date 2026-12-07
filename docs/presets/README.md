[← Documentation index](../README.md) · [The interface](../interface.md) · [Open the app](https://kauemelo01.github.io/Solar-System-Explorer/)

# Preset examples

Ten ready-made views for [View/Edit YAML](../interface.md#viewedit-yaml), one file each. To use one, open its file below and copy all of its text, open **View/Edit YAML** in the app (menu → View), select all the text there and paste the preset over it, then select **Apply**.

The YAML is absolute: anything a preset leaves out is off (or 0°), or, for a value that has no off, takes its value on first opening (the date now, the speed 1 month / s, `direction` forward, and so on). Each preset sets the whole screen as shown, whatever was on before.

Every preset below has the labels on, the sky shown (Milky Way, deep-sky objects, stars and exoplanet hosts) with the constellations off, realistic textures and the sky map size Auto, and time running forward, except [The Oort cloud](#the-oort-cloud), which opens paused; the notes don't repeat these. The notes below say what else each one sets, and what it leaves out.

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

[`standard-view.yml`](standard-view.yml): start here, with the whole solar system laid out in front of you. From 5.09 AU, 30° above the ecliptic, you look down on the Sun, held still and selected, with every small-body group, moon group, belt and orbit outline switched on and the distance rings off. From 1 December 2026, time runs at 1 month / s and every body leaves a 3-month trail, so the inner planets chase each other round the Sun (the Earth once every 12 seconds) inside the main belt and the Trojans. The file leaves out the focused view and the `screen` section, so they are off: not in fullscreen, the menu open, no phone panel.

## Pluto and its moons

[`pluto-and-moons.yml`](pluto-and-moons.yml): Pluto doesn't sit still at the centre of its system: it swings round a point in space shared with Charon. The camera is aimed at that point, the Pluto–Charon barycentre (**Bary**), from 183,865 km away and 36.3° below the ecliptic (longitude +32.2°), with the Sun held still and Pluto selected. From 4 April 2027, at 1 week / s, Pluto and Charon circle each other about once a second, while Styx, Nix, Kerberos and Hydra take 3 to 6 seconds each. Everything is shown, with every orbit outline and a 5-year trail for every kind of body; the distance rings are off.

## Apophis flyby from Earth

[`apophis-flyby-from-earth.yml`](apophis-flyby-from-earth.yml): on 13 April 2029 the asteroid Apophis passes closer to the Earth than the geostationary satellites, and here you watch it happen. With the Earth held still, Apophis selected and the focused view on, only the Earth, the Moon and Apophis are shown. The camera hangs 0.0008 AU (about 119,700 km) from the Earth, aimed at the Earth itself (`mode: body`), 62° above the ecliptic (longitude −35°) and turned upside down (roll 180°). The clock starts at 21:46 UTC, close to the closest approach, and runs at 1 hour / s, so you see Apophis's path bend as it swings past, inside the Moon's orbit. The asteroids and the outlines of the moons and asteroids are on, with the distance rings, and the trails are 1 week for asteroids, 1 year for major moons and 30 years for everything else. This file is short, so a lot is left out, and therefore off: the minor moons' trails, every moon group (the Moon is always shown), the outlines of the planets, dwarf planets, candidates and comets, the dwarf planets, candidates and comets themselves, every belt, the constellation boundaries, fullscreen and the phone panel. Most of these wouldn't show in the focused view anyway.

## Apophis flyby from Apophis

[`apophis-flyby-from-apophis.yml`](apophis-flyby-from-apophis.yml): now ride along on the same flyby. Apophis is held still and selected, and the camera floats just 2.9 km from it, 2.0° below the ecliptic (longitude +120.9°), with everything switched on: every small-body group, moon group, belt and orbit outline, and the distance rings. The clock starts on 1 April 2029 at 20:50 UTC and runs at 1 week / s, so about two seconds after **Apply** the Earth comes sweeping past (13 April, 21:46 UTC). The file has no `trails` section, so every trail is off.

## Haumea by 90 degrees

[`haumea-by-90-degrees.yml`](haumea-by-90-degrees.yml): Haumea, the fast-spinning, elongated dwarf planet, with its moons Hiʻiaka and Namaka, seen with the view turned on its side (roll +90°, clockwise). The camera is aimed at the barycentre of the three (**Bary**), 18,838 km from Haumea, 13.5° above the ecliptic (longitude +123.0°), with the Sun held still and Haumea selected. From 1 January 2029 at 1 week / s, Namaka goes round in about 2.6 seconds and Hiʻiaka in about 7, and Haumea itself can be seen moving around the barycentre. Everything is switched on, including every orbit outline and the distance rings. The file has no `trails` section, so every trail is off.

## Mars loop from Earth

[`mars-loop-from-earth.yml`](mars-loop-from-earth.yml): seen from the Earth, Mars sometimes stops, goes backwards for a while and then carries on: a retrograde loop. Here the Earth is held still, Mars is selected and the focused view is on, so only the two planets are shown, and the camera looks down from 6 AU, 75° above the ecliptic (longitude 0°). From 1 October 2026 at 1 month / s, with a 5-year trail for the planets, Mars draws its first loop at the opposition of February 2027, about 4½ seconds after **Apply**, and another every 26 months after that. Nothing else is shown: no small bodies, moon groups, belts, orbit outlines, distance rings or other trails.

## Jupiter and the Galilean moons

[`jupiter-galilean-moons.yml`](jupiter-galilean-moons.yml): the four moons Galileo found in 1610, circling Jupiter. Jupiter is held still and selected, and the camera is 5 Gm away, 20° above the ecliptic (longitude 0°). Only the major moons are shown (`moon_groups: major moons`), which for Jupiter means Io, Europa, Ganymede and Callisto, with their orbit outlines and 1-week trails; there are no small bodies, belts, distance rings or other trails. From 1 January 2027 at 1 day / s, Io goes round in under 2 seconds and Callisto in about 17, and you can follow Io, Europa and Ganymede keeping their 1 : 2 : 4 rhythm.

## Saturn and its moons

[`saturn-system.yml`](saturn-system.yml): all of Saturn's moons at once, from the ring moons to the distant irregular ones. Saturn is held still and selected, and the camera stands back 59.5 Gm (about 0.4 AU), in the ecliptic plane (latitude 0°, longitude +30°), far enough to take in the Inuit, Gallic and Norse groups beyond Iapetus. Every moon group is on, with the moons' orbit outlines and a 1-month trail for major and minor moons alike; the dwarf planets, candidates and asteroids are shown without outlines, while the comets, belts, distance rings and other trails are off. From 1 January 2020 at 1 month / s, the inner moons blur into rings of trail, Iapetus goes round in under 3 seconds, and Phoebe, going the other way, in about 18.

## Halley's comet in 1986

[`halley-1986.yml`](halley-1986.yml): follow 1P/Halley on its last return to the inner solar system. The Sun is held still and the comet is selected, with the camera following it from 0.5 AU, 30° above the ecliptic (longitude 0°). From 1 November 1985 at 1 week / s, Halley swings round the Sun and passes perihelion (9 February 1986) about 14 seconds after **Apply**. The comets are shown, with the planets' and comets' orbit outlines, 1-year trails for both and the distance rings; the other small bodies, the moon groups, the belts and the other trails are off.

## The Oort cloud

[`oort-cloud.yml`](oort-cloud.yml): step outside the solar system altogether. From 150,000 AU, 30° above the ecliptic (longitude 0°), with the Sun held still and selected and time paused on 1 December 2026, the Oort cloud (drawn from about 2,000 to 100,000 AU) surrounds everything else, which is far too small to see from here. Every small-body group and belt is on; the moon groups, orbit outlines, distance rings and trails are off. Zoom in from here to find the Kuiper belt and then the planets, or press **Play** to run time at 1 month / s.
