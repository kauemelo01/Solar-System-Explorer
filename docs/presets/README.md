[← Documentation index](../README.md) · [The interface](../interface.md) · [Open the app](https://kauemelo01.github.io/Solar-System-Explorer/)

# Preset examples

Five ready-made views for [View/Edit YAML](../interface.md#viewedit-yaml), one file each. To use one, open its file below and copy all of its text, open **View/Edit YAML** in the app (menu → View), select all the text there and paste the preset over it, then select **Apply**.

The YAML is absolute: anything a preset leaves out is off (or 0°), or, for a value that has no off, takes its value on first opening (the date now, the speed 1 month / s, `direction` forward, and so on). Each preset sets the whole screen as shown, whatever was on before; the notes below say what each leaves out.

| Preset | Held still | Selected | Date (UTC) | Speed |
|---|---|---|---|---|
| [Standard View](standard-view.yml) | Sun | Sun | 1 Dec 2026 | 1 month / s |
| [Pluto and Moons](pluto-and-moons.yml) | Sun | Pluto | 4 Apr 2027 | 1 week / s |
| [Apophis flyby from Earth](apophis-flyby-from-earth.yml) | Earth | Apophis | 13 Apr 2029 | 1 hour / s |
| [Apophis flyby from Apophis](apophis-flyby-from-apophis.yml) | Apophis | Apophis | 1 Apr 2029 | 1 week / s |
| [Haumea by 90 degrees](haumea-by-90-degrees.yml) | Sun | Haumea | 1 Jan 2029 | 1 week / s |

## Standard View

[`standard-view.yml`](standard-view.yml): the whole solar system from 5.09 AU, 30° above the ecliptic, with the Sun held still and selected. Every small-body group, belt, moon group and orbit outline is on, the distance rings are off, and every trail is 3 months long. Left out, so off: the focused view and the `screen` settings (not in fullscreen, the menu open, no phone panel).

## Pluto and Moons

[`pluto-and-moons.yml`](pluto-and-moons.yml): Pluto with Charon and its four small moons, seen from 183,865 km and 36° below the ecliptic. The camera aims at the Pluto–Charon barycentre (**Bary**), so Pluto is seen circling it. Every group is on, and every trail is 5 years long.

## Apophis flyby from Earth

[`apophis-flyby-from-earth.yml`](apophis-flyby-from-earth.yml): Apophis's close approach to the Earth on 13 April 2029, with the Earth held still and the focused view on, so only the Earth and Apophis are shown. The camera is 0.0008 AU (about 119,700 km) from the Earth, aimed at the Earth itself (`mode: body`), 62° above the ecliptic, with the view upside down (roll 180°). Time runs at 1 hour / s. This preset is short: left out, so off, are the minor moons' trails, every moon group (the Moon is always shown), the outlines of the planets, dwarf planets, candidates and comets, the dwarf planets, candidates and comets themselves, every belt, the constellation boundaries, fullscreen and the phone panels. Most of these don't show in the focused view anyway.

## Apophis flyby from Apophis

[`apophis-flyby-from-apophis.yml`](apophis-flyby-from-apophis.yml): the same flyby seen from Apophis, which is held still and selected, with the camera 2.9 km from it, close to the ecliptic plane. At 1 week / s from 1 April 2029, the Earth's closest approach on 13 April comes about two seconds after **Apply**. Left out, so off: every trail (the preset has no `trails` section).

## Haumea by 90 degrees

[`haumea-by-90-degrees.yml`](haumea-by-90-degrees.yml): Haumea with its moons Hiʻiaka and Namaka, seen from 18,838 km. The camera aims at their barycentre (**Bary**), so Haumea is seen moving around it, and the view is turned 90° clockwise (roll +90°). Left out, so off: every trail (the preset has no `trails` section).
