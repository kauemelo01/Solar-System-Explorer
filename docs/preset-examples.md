[← Documentation index](README.md) · [The interface](interface.md) · [Open the app](https://kauemelo01.github.io/Solar-System-Explorer/)

# Preset examples

Five ready-made views for [View/Edit YAML](interface.md#the-view-as-yaml). To use one, open **View/Edit YAML** (menu → View), select all the text there and paste the preset over it, then select **Apply**. The YAML is absolute: anything a preset leaves out is off (or 0°), so each one sets the whole screen as shown, whatever was on before. Each note below says what that means for the preset.

| Preset | Held still | Selected | Date (UTC) | Speed |
|---|---|---|---|---|
| [Standard View](#standard-view) | Sun | Sun | 1 Dec 2026 | 1 month / s |
| [Pluto and Moons](#pluto-and-moons) | Sun | Pluto | 4 Apr 2027 | 1 week / s |
| [Apophis flyby from Earth](#apophis-flyby-from-earth) | Earth | Apophis | 13 Apr 2029 | 1 hour / s |
| [Apophis flyby from Apophis](#apophis-flyby-from-apophis) | Apophis | Apophis | 1 Apr 2029 | 1 week / s |
| [Haumea by 90 degrees](#haumea-by-90-degrees) | Sun | Haumea | 1 Jan 2029 | 1 week / s |

## Standard View

The whole solar system from 5.09 AU, 30° above the ecliptic, with the Sun held still and selected. Every small-body group, belt, moon group and orbit outline is on, the distance rings are off, and every trail is 3 months long.

Left out, so off: the focused view and the `screen` settings (not in fullscreen, the menu open, no phone panel).

```yaml
# Sol In Motion — Standard View
format: sol-in-motion-view/2

time:
  date: 2026-12-01T00:00:00Z   # UTC
  playing: true
  direction: forward   # forward | backward
  speed: 1 month / s   # Real time | 1 hour / s | 6 hours / s | 1 day / s | 1 week / s | 1 month / s | 3 months / s | 1 year / s | 5 years / s | 20 years / s | 100 years / s

bodies:
  reference: sun   # held still
  selected: sun

camera:
  mode: body   # bary | body | fixed | geo
  from: sun   # what the distance and angles are measured from
  distance: { value: 5.093204, unit: AU }   # m | km | Mm | Gm | AU
  lat: +30.000   # ecliptic latitude, -90 to +90
  lon: +0.000   # galactic longitude, -180 to +180; 0 towards the galactic centre
  roll: +0.000   # -180 to +180, positive clockwise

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
  objects:
    dwarf_planets: true
    candidates: true
    asteroids: true
    comets: true
  moon_groups: [earth:main, mars:main, jupiter:galilean, jupiter:inner, jupiter:himalia, jupiter:prograde, jupiter:ananke, jupiter:carme, jupiter:pasiphae, saturn:main, saturn:ring, saturn:alkyonides, saturn:trojans, saturn:inuit, saturn:gallic, saturn:norse, uranus:main, uranus:inner, uranus:irregular, neptune:triton, neptune:inner, neptune:irregular, pluto:charon, pluto:small, eris:dmoon, haumea:hiiaka, haumea:namaka, quaoar:dmoon, orcus:dmoon, gonggong:dmoon, didymos:amoon, hektor:amoon, eurybates:amoon, patroclus:amoon]   # e.g. jupiter:galilean; the Moon is always shown
  belts:
    main_belt: true
    hildas: true
    jupiter_trojans: true
    neptune_trojans: true
    kuiper_belt: true
    oort_cloud: true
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

## Pluto and Moons

Pluto with Charon and its four small moons, seen from 183,865 km and 36° below the ecliptic. The camera aims at the Pluto–Charon barycentre (**Bary**), so Pluto is seen circling it. Every group is on, and every trail is 5 years long.

```yaml
# Sol In Motion — Pluto and Moons
format: sol-in-motion-view/2

time:
  date: 2027-04-04T13:52:51Z   # UTC
  playing: true
  direction: forward   # forward | backward
  speed: 1 week / s   # Real time | 1 hour / s | 6 hours / s | 1 day / s | 1 week / s | 1 month / s | 3 months / s | 1 year / s | 5 years / s | 20 years / s | 100 years / s

bodies:
  reference: sun   # held still
  selected: pluto

focused_view: false   # only the selected object and the reference

camera:
  mode: bary   # bary | body | fixed | geo
  from: pluto   # what the distance and angles are measured from
  distance: { value: 183.8648, unit: Mm }   # m | km | Mm | Gm | AU
  lat: -36.286   # ecliptic latitude, -90 to +90
  lon: +32.245   # galactic longitude, -180 to +180; 0 towards the galactic centre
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
  objects:
    dwarf_planets: true
    candidates: true
    asteroids: true
    comets: true
  moon_groups: [earth:main, mars:main, jupiter:galilean, jupiter:inner, jupiter:himalia, jupiter:prograde, jupiter:ananke, jupiter:carme, jupiter:pasiphae, saturn:main, saturn:ring, saturn:alkyonides, saturn:trojans, saturn:inuit, saturn:gallic, saturn:norse, uranus:main, uranus:inner, uranus:irregular, neptune:triton, neptune:inner, neptune:irregular, pluto:charon, pluto:small, eris:dmoon, haumea:hiiaka, haumea:namaka, quaoar:dmoon, orcus:dmoon, gonggong:dmoon, didymos:amoon, hektor:amoon, eurybates:amoon, patroclus:amoon]   # e.g. jupiter:galilean; the Moon is always shown
  belts:
    main_belt: true
    hildas: true
    jupiter_trojans: true
    neptune_trojans: true
    kuiper_belt: true
    oort_cloud: true
  sky:
    milky_way: true
    deep_sky: true
    stars: true
    exoplanet_hosts: true
    constellations: { on: false, set: all, figures: true, boundaries: false }
  realistic_textures: true
  sky_resolution: auto   # auto | 4k | 8k

trails:   # off | 1 week | 1 month | 3 months | 1 year | 5 years | 12 years | 30 years | 100 years | 250 years
  planets: 5 years
  major_moons: 5 years
  minor_moons: 5 years
  dwarf_planets: 5 years
  candidates: 5 years
  asteroids: 5 years
  comets: 5 years
```

## Apophis flyby from Earth

Apophis's close approach to the Earth on 13 April 2029, with the Earth held still and the [focused view](interface.md#the-menu) on, so only the Earth and Apophis are shown. The camera is 0.0008 AU (about 119,700 km) from the Earth, aimed at the Earth itself (`mode: body`), 62° above the ecliptic, with the view upside down (roll 180°). Time runs at 1 hour / s.

This preset is written by hand and short. Left out, so off: the minor moons' trails, every moon group (the Moon is always shown), the outlines of the planets, dwarf planets, candidates and comets, the dwarf planets, candidates and comets themselves, every belt, the constellation boundaries, fullscreen and the phone panels. Most of these don't show in the focused view anyway.

```yaml
# Sol In Motion — Apophis flyby from Earth
format: sol-in-motion-view/2

time:
  date: 2029-04-13T21:46:00Z
  playing: true
  direction: forward
  speed: 1 hour / s

bodies:
  reference: earth
  selected: apophis

focused_view: true

camera:
  mode: body
  from: earth
  distance: { value: 0.0008, unit: AU }
  lat: +62.0
  lon: -35.0
  roll: 180.0

screen:
  menu_collapsed: false

show:
  labels: true
  distance_rings: true
  outlines:
    moons: true
    asteroids: true
  objects:
    asteroids: true
  sky:
    milky_way: true
    deep_sky: true
    stars: true
    exoplanet_hosts: true
    constellations: { on: false, set: all, figures: true }
  realistic_textures: true
  sky_resolution: auto

trails:
  planets: 30 years
  major_moons: 1 year
  dwarf_planets: 30 years
  candidates: 30 years
  asteroids: 1 week
  comets: 30 years
```

## Apophis flyby from Apophis

The same flyby seen from Apophis: Apophis is held still and selected, and the camera is 2.9 km from it, close to the ecliptic plane. At 1 week / s from 1 April 2029, the Earth's closest approach on 13 April comes about two seconds after **Apply**.

Left out, so off: every trail (the preset has no `trails` section).

```yaml
# Sol In Motion — Apophis flyby from Apophis
format: sol-in-motion-view/2

time:
  date: 2029-04-01T20:50:59Z   # UTC
  playing: true
  direction: forward   # forward | backward
  speed: 1 week / s    # Real time | 1 hour / s | 6 hours / s | 1 day / s | 1 week / s | 1 month / s | 3 months / s | 1 year / s | 5 years / s | 20 years / s | 100 years / s

bodies:
  reference: apophis   # held still
  selected: apophis

focused_view: false   # only the selected object and the reference

camera:
  mode: body   # bary | body | fixed | geo
  from: apophis   # what the distance and angles are measured from
  distance: { value: 2.907603, unit: km }   # m | km | Mm | Gm | AU
  lat: -2.035   # ecliptic latitude, -90 to +90
  lon: +120.936   # galactic longitude, -180 to +180; 0 towards the galactic centre
  roll: +0.000   # -180 to +180, positive clockwise

screen:
  fullscreen: false
  menu_collapsed: false
  phone_panel: none   # phones: none | time | object | controls | coordinates

show:
  labels: true
  distance_rings: true
  outlines:
    moons: true
    planets: true
    dwarf_planets: true
    candidates: true
    asteroids: true
    comets: true
  objects:
    dwarf_planets: true
    candidates: true
    asteroids: true
    comets: true
  moon_groups: [earth:main, mars:main, jupiter:galilean, jupiter:inner, jupiter:himalia, jupiter:prograde, jupiter:ananke, jupiter:carme, jupiter:pasiphae, saturn:main, saturn:ring, saturn:alkyonides, saturn:trojans, saturn:inuit, saturn:gallic, saturn:norse, uranus:main, uranus:inner, uranus:irregular, neptune:triton, neptune:inner, neptune:irregular, pluto:charon, pluto:small, eris:dmoon, haumea:hiiaka, haumea:namaka, quaoar:dmoon, orcus:dmoon, gonggong:dmoon, didymos:amoon, hektor:amoon, eurybates:amoon, patroclus:amoon]   # e.g. jupiter:galilean; the Moon is always shown
  belts:
    main_belt: true
    hildas: true
    jupiter_trojans: true
    neptune_trojans: true
    kuiper_belt: true
    oort_cloud: true
  sky:
    milky_way: true
    deep_sky: true
    stars: true
    exoplanet_hosts: true
    constellations: { on: false, set: all, figures: true, boundaries: false }
  realistic_textures: true
  sky_resolution: auto   # auto | 4k | 8k
```

## Haumea by 90 degrees

Haumea with its moons Hiʻiaka and Namaka, seen from 18,838 km. The camera aims at their barycentre (**Bary**), so Haumea is seen moving around it, and the view is turned 90° clockwise (roll +90°).

Left out, so off: every trail (the preset has no `trails` section).

```yaml
# Sol In Motion — Haumea by 90 degrees
format: sol-in-motion-view/2

time:
  date: 2029-01-01T00:00:00Z   # UTC
  playing: true
  direction: forward   # forward | backward
  speed: 1 week / s   # Real time | 1 hour / s | 6 hours / s | 1 day / s | 1 week / s | 1 month / s | 3 months / s | 1 year / s | 5 years / s | 20 years / s | 100 years / s

bodies:
  reference: sun   # held still
  selected: haumea

focused_view: false   # only the selected object and the reference

camera:
  mode: bary   # bary | body | fixed | geo
  from: haumea   # what the distance and angles are measured from
  distance: { value: 18.83769, unit: Mm }   # m | km | Mm | Gm | AU
  lat: +13.455   # ecliptic latitude, -90 to +90
  lon: +122.956   # galactic longitude, -180 to +180; 0 towards the galactic centre
  roll: +90.000   # -180 to +180, positive clockwise

screen:
  fullscreen: false
  menu_collapsed: false
  phone_panel: none   # phones: none | time | object | controls | coordinates

show:
  labels: true
  distance_rings: true
  outlines:
    moons: true
    planets: true
    dwarf_planets: true
    candidates: true
    asteroids: true
    comets: true
  objects:
    dwarf_planets: true
    candidates: true
    asteroids: true
    comets: true
  moon_groups: [earth:main, mars:main, jupiter:galilean, jupiter:inner, jupiter:himalia, jupiter:prograde, jupiter:ananke, jupiter:carme, jupiter:pasiphae, saturn:main, saturn:ring, saturn:alkyonides, saturn:trojans, saturn:inuit, saturn:gallic, saturn:norse, uranus:main, uranus:inner, uranus:irregular, neptune:triton, neptune:inner, neptune:irregular, pluto:charon, pluto:small, eris:dmoon, haumea:hiiaka, haumea:namaka, quaoar:dmoon, orcus:dmoon, gonggong:dmoon, didymos:amoon, hektor:amoon, eurybates:amoon, patroclus:amoon]   # e.g. jupiter:galilean; the Moon is always shown
  belts:
    main_belt: true
    hildas: true
    jupiter_trojans: true
    neptune_trojans: true
    kuiper_belt: true
    oort_cloud: true
  sky:
    milky_way: true
    deep_sky: true
    stars: true
    exoplanet_hosts: true
    constellations: { on: false, set: all, figures: true, boundaries: false }
  realistic_textures: true
  sky_resolution: auto   # auto | 4k | 8k
```
