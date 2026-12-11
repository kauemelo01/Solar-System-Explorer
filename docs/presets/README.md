[← Documentation index](../README.md) · [The interface](../interface.md) · [Open the app](https://kauemelo01.github.io/Solar-System-Explorer/)

# Preset examples

Twelve ready-made views for [View/Edit YAML](../interface.md#viewedit-yaml), one file each. To use one, open its file below and copy all of its text, open **View/Edit YAML** in the app (menu → View), select all the text there and paste the preset over it, then select **Apply**.

The YAML is absolute: anything a preset leaves out is off (or 0°), or, for a value that has no off, takes a default (the date now, the speed 1 month / s, `direction` forward, and so on). Each preset sets the whole screen as shown, whatever was on before.

## Standard View

[`standard-view.yml`](standard-view.yml): start here, with the whole solar system laid out in front of you. This is also the view the app opens with the first time (with nothing saved), and the one it restores when you select **Reset view** (menu → View) or use the [`reset` address flag](../interface.md#address-flags). From 5 AU, 30° above the ecliptic (longitude 0°), you look down on the Sun, held still and selected, with every small-body group, moon group, belt and orbit outline switched on, the distance rings off and the menu collapsed. From the current date and time (`date: now`), time runs at 1 week / s and every body leaves a 3-month trail, so the inner planets chase each other round the Sun (the Earth once every 52 seconds) inside the main belt and the Trojans. The file leaves out the focused view, and gives the `screen` section only the collapsed menu, so the rest is off: not in fullscreen, no phone panel.

## Planet trails over 30 years

[`planet-trails-30-years.yml`](planet-trails-30-years.yml): the loops the planets make in our sky, drawn out. The Earth is held still and selected, and the camera looks down from 5 AU straight above it (latitude +90°, where the longitude, +60°, only turns the picture), aimed at the Earth–Moon barycentre (**Bary**). The Sun then circles the Earth once a year — the Earth's own orbit, seen from the Earth — while each planet's 30-year trail winds into a rosette of loops: every loop is one retrograde turn, where a planet seems to stop against the stars, go backwards and set off again. From the current date and time (`date: now`) at 1 month / s the Sun goes round once every 12 seconds, Venus draws a loop every 19 months and Mars one every 26. Only the Sun, the eight planets and the Moon are shown — no small bodies, no moon groups, no belts, and of the orbit outlines only the moons' — with the distance rings on, the 1 and 2 AU circles in view; the major moons' trails are 1 year and the minor moons' are off.

## Pluto and its moons

[`pluto-and-moons.yml`](pluto-and-moons.yml): Pluto doesn't sit still at the centre of its system: it swings round a point in space shared with Charon. The camera is aimed at that point, the Pluto–Charon barycentre (**Bary**), from 183,865 km away and 36.3° below the ecliptic (longitude +32.2°), with the Sun held still and Pluto selected. From 4 April 2027, at 1 week / s, Pluto and Charon circle each other about once a second, while Styx, Nix, Kerberos and Hydra take 3 to 6 seconds each. Everything is shown, with every orbit outline and a 5-year trail for every kind of body; the distance rings are off.

## Apophis flyby from Earth

[`apophis-flyby-from-earth.yml`](apophis-flyby-from-earth.yml): on 13 April 2029 the asteroid Apophis passes closer to the Earth than the geostationary satellites, and here you watch it happen. With the Earth held still, Apophis selected and the focused view on, only the Earth, the Moon and Apophis are shown. The camera hangs 0.0008 AU (about 119,700 km) from the Earth, aimed at the Earth itself (`mode: body`), 62° above the ecliptic (longitude −35°) and turned upside down (roll 180°). The clock starts at 21:46 UTC, close to the closest approach, and runs at 1 hour / s, so you see Apophis's path bend as it swings past, inside the Moon's orbit. The asteroids and the outlines of the moons and asteroids are on, with the distance rings and the trails.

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

## Encke and SOHO passby

[`encke-and-soho-passby.yml`](encke-and-soho-passby.yml): two comets on their way round the Sun line up with it, seen from the Earth, within days of each other in February 2027. The Sun is held still and the Earth selected, and the camera is aimed at the Earth–Moon barycentre (**Bary**), 74,432 km from the Earth and 11.9° below the ecliptic (longitude +80.1°), so you look past the Earth towards the Sun. From 17 January 2027 at 20:22 UTC, at 1 day / s, 2P/Encke's tail sweeps behind the Earth in the first ten seconds, and the Sun then comes into view beside it with both comets closing in. 342P/SOHO, a sungrazer, reaches perihelion on 5 February, about 19 seconds after **Apply**, just 0.05 AU (7.7 million km) from the Sun, and passes within about a degree of it as seen from the Earth. Encke passes about 2° from the Sun on 6 February and reaches perihelion, 0.34 AU out, on 10 February. Neither comes near the Earth itself: Encke's closest is about 0.62 AU (3 February), 342P/SOHO's about 0.93 AU. Meanwhile the Moon goes round the Earth once in about 27 seconds. Everything is switched on, including every orbit outline, and the menu is collapsed. The distance rings are off, and the file has no `trails` section, so every trail is off.

## The Oort cloud

[`oort-cloud.yml`](oort-cloud.yml): step outside the solar system altogether. From 150,000 AU, 30° above the ecliptic (longitude 0°), with the Sun held still and selected and time paused on 1 December 2026, the Oort cloud (drawn from about 2,000 to 100,000 AU) surrounds everything else, which is far too small to see from here.
