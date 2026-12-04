[← Documentation index](README.md) · [Project README](https://github.com/kauemelo01/Solar-System-Explorer#readme)

# Sources, methodology and accuracy

## What's included

**The rule, for every object in the solar system.** An object is in the app when it belongs to one of the groups below *and* its orbit is published by a recognised institution: JPL (the Small-Body Database, JPL Horizons or the satellite tables), the IAU or its Minor Planet Center, or a mission team, or, for a few moons, a peer-reviewed paper. Its size comes from the best published source; where none is published, the app uses a placeholder size, marked *est.*, until one is ([Moon sizes](#moon-sizes), [catalogue notes](catalogue/small-bodies.md#notes-on-sizes-and-rotation)). Objects that meet a group but still lack something are on the [Watchlist](#watchlist).

| Group | What is included | How the group is defined |
|---|---|---|
| The Sun, the planets and the Moon | All of them | — |
| Moons of the planets and Pluto (459) | **Every moon in JPL's *Planetary Satellite Mean Elements* table** <https://ssd.jpl.nasa.gov/sats/elem/>, as of November 2026 | Complete: a moon is added when JPL lists it. 9 have no published size (placeholders). S/2025 U 1 is in that table but not yet in JPL Horizons, so it keeps JPL's mean elements ([Moon orbits](#moon-orbits)) |
| Moons of dwarf planets and asteroids (10) | Dysnomia, Hiʻiaka, Namaka, Weywot, Vanth, Xiangliu, Dimorphos, Skamandrios (Hektor), Queta (Eurybates) and Menoetius (Patroclus) | Complete: every moon of a body in the app with a published orbit (JPL Horizons or a peer-reviewed paper). Xiangliu has no published size (placeholder) |
| Dwarf planets and candidates (5 + 4) | All five IAU dwarf planets (Ceres, Pluto, Eris, Haumea, Makemake), and the four largest candidates by measured diameter (Gonggong, Quaoar, Sedna, Orcus) | The four largest candidates, not every proposed one. A candidate is added when a measured diameter puts it among the four largest |
| Spacecraft targets (asteroids, centaurs, Kuiper belt objects and comets) | Every body visited, or targeted by a mission already launched: Gaspra, Ida, Mathilde, Eros, Braille, Annefrank, Itokawa, Šteins, Lutetia, Vesta, Ceres, Toutatis, Bennu, Ryugu, Psyche, Didymos, Dinkinesh, Donaldjohanson, Eurybates, Polymele, Leucus, Orus, Patroclus, Apophis (OSIRIS-APEX), 1998 KY26 and Torifune (Hayabusa2), Kamoʻoalewa and 311P/PANSTARRS (Tianwen-2), Arrokoth; and the comets 1P/Halley, 9P/Tempel 1, 19P/Borrelly, 21P/Giacobini-Zinner, 26P/Grigg-Skjellerup, 67P/Churyumov-Gerasimenko, 81P/Wild 2 and 103P/Hartley 2 | Complete. "Visited" means a spacecraft was sent past it, into orbit around it or onto it ([What's not included](#whats-not-included)) |
| Parents of major meteor showers | A shower counts as major when it is established by the IAU and has a peak rate (ZHR) of at least 10 in the International Meteor Organization's [*Meteor Shower Calendar 2026*](https://www.imo.net/files/meteor-shower/cal2026.pdf) (Table 5). Its parent is the body the [IAU Meteor Data Center](https://www.ta3.sk/IAUC22DB/MDC2022/) names: Geminids – Phaethon; Perseids – 109P/Swift-Tuttle; Quadrantids – 2003 EH1; η-Aquariids and Orionids – 1P/Halley; Daytime Arietids – P/1999 J6 (SOHO); Southern δ-Aquariids – 342P/SOHO and P/2008 Y12 (SOHO); April Lyrids – C/1861 G1 (Thatcher); Leonids – 55P/Tempel-Tuttle; Ursids – 8P/Tuttle | Complete for the ten major showers. Also shown: **96P/Machholz 1**, the large comet of the Machholz complex to which the Quadrantids and δ-Aquariids belong (an association, not a named parent), and **2P/Encke**, parent of the Taurids (peak rate below 10) and one of the shortest periods known (3.3 years) |
| Great comets since 1990 | C/1996 B2 (Hyakutake), C/1995 O1 (Hale-Bopp) and C/2020 F3 (NEOWISE) | Complete for those on closed orbits: McNaught and Tsuchinshan-ATLAS are on open orbits, which the app cannot compute yet ([Watchlist](#watchlist)) |
| Largest and notable bodies | Pallas, Juno and Vesta (the first asteroids found after Ceres), Hygiea (one of the four largest asteroids), Hektor (the largest Jupiter trojan), Chiron (the first centaur found) and Chariklo (the first small body found with rings) | A selection |
| Ring systems (7) | Jupiter, Saturn, Uranus, Neptune, Haumea, Quaoar and Chariklo | Confirmed rings with measured radii ([Ring systems](catalogue/rings.md)) |
| Belts | The main asteroid belt, the Hilda asteroids, the Jupiter trojans, the Neptune trojans and the Kuiper belt | Statistical clouds, not catalogued objects ([Belts](#belts)) |

Outside the solar system the groups are selections or catalogues:

| Group | What is included | How the group is defined |
|---|---|---|
| Stars | All 9,096 stars of the *Yale Bright Star Catalogue* with a position and magnitude: essentially every star brighter than magnitude 6.5, about the naked-eye limit | Complete for that catalogue |
| Milky Way and faint stars | NASA's all-sky star map, built from over 100 million stars | Complete as a background image |
| Named bright stars (30) | The 21 brightest stars in the sky, down to Regulus (magnitude 1.35), plus well-known stars of familiar patterns (Castor, Polaris, Bellatrix, Orion's Belt, Mizar, Dubhe, Alcyone in the Pleiades) | A selection |
| Stars with known planets (5) | Proxima Centauri (the nearest), TRAPPIST-1 (seven planets), 51 Pegasi (first planet found around a Sun-like star), Kepler-186 and Kepler-452 (planets near Earth's size in the habitable zone) | A selection |
| Nebulae, clusters, galaxies and deep fields (29) | Well-known showpieces and famous NASA, Hubble and Webb images, such as the Pleiades, the Orion Nebula, Andromeda, the Pillars of Creation and the deep fields | A selection ([The sky beyond the solar system](catalogue/sky.md)) |
| Constellations | All 88 IAU constellations | Complete |
| Surface maps | Bodies with a map made from spacecraft images: the Sun, the planets, the Moon, Saturn's rings, Ceres, Vesta and 18 major moons | Real images only ([Surface maps](#surface-maps)) |

## What's not included

Everything that does not fit the rule above, and why:

- **Objects with no published orbit,** such as Makemake's moon (S/2015 (136472) 1, "MK2", whose orbit is only bounded), Ida's moon Dactyl, Polymele's moon Shaun and Dinkinesh's moon Selam (only its distance and period are published, not its plane or position along the orbit; Levison et al. 2024) ([Watchlist](#watchlist)).
- **Objects on open (hyperbolic) orbits:** the great comets C/2006 P1 (McNaught) and C/2023 A3 (Tsuchinshan-ATLAS), and the interstellar objects 1I/ʻOumuamua, 2I/Borisov and 3I/ATLAS. Their orbits are published, but the app computes only closed orbits (`solveE()` in `index.html`). The two great comets meet a group and are on the [Watchlist](#watchlist); interstellar objects belong to no group.
- **Small bodies that belong to no group.** More than a million asteroids and thousands of comets are known, most of them very small. They are not drawn one by one but treated as statistics: the belts show where they are ([Belts](#belts)). This includes other large asteroids (for example Interamnia, Davida and 52 Europa) and other near-Earth asteroids.
- **Moons of small bodies that are not in the app.** Many asteroids and Kuiper belt objects have moons; only those of bodies in the app are shown.
- **Candidates beyond the four largest.** Other large trans-Neptunian objects, such as Salacia, 2002 MS4, Varda, Ixion and Varuna, have measured diameters smaller than Orcus (910 km), the smallest of the four candidates shown. A candidate without a measured diameter, such as (2026 ED138), waits on the [Watchlist](#watchlist).
- **Bodies linked to a meteor shower but not named its parent** by the IAU Meteor Data Center, and parents of minor showers (peak rate below 10), such as 169P/NEAT (α-Capricornids) and 26P/Grigg-Skjellerup's π-Puppids (26P is in the app as a spacecraft target). 96P/Machholz 1 and 2P/Encke are exceptions, shown for the reasons in the table above.
- **Distant views from passing spacecraft.** A body counts as visited only when a spacecraft was sent past it, into orbit around it or onto it. Bodies photographed from far away on the way somewhere else, such as Masursky (Cassini, 1.6 million km, 2000) and 2002 JF56, now 132524 APL (New Horizons, 2006), are not included.
- **Targets of missions not yet launched,** such as the seven asteroids of the Emirates Mission to the Asteroid Belt. They are added when the mission launches ([Watchlist](#watchlist)).
- **Comets that no longer exist,** such as C/2011 W3 (Lovejoy), which broke up after its 2011 perihelion, and D/1993 F2 (Shoemaker-Levy 9), which hit Jupiter in 1994. They have no nucleus left to draw and no current orbit.
- **Unconfirmed rings,** such as the material seen around the centaur Chiron in stellar occultations (Sickafoose et al. 2023, *Planetary Science Journal* 4:221, [doi:10.3847/PSJ/ad0632](https://doi.org/10.3847/PSJ/ad0632)). Whether it is a stable ring, and what its radius is, are still debated, so Chiron is drawn without rings.
- **Spacecraft.** No spacecraft are drawn, such as the Voyagers, New Horizons or the James Webb Space Telescope, although many of the bodies they visited are in the app.
- **Planets of other stars.** Their host stars are labelled, but the planets themselves are not drawn.
- **Names for most stars.** All 9,096 catalogue stars are drawn, but only 30 have a name label; other bright stars, such as Adhara (ε Canis Majoris), are drawn without one.
- **Fainter stars as individual objects.** Stars fainter than about magnitude 6.5 appear only in the Milky Way background image.
- **Reference images in the sky.** The NASA images of nebulae, clusters and galaxies are linked from their cards and the catalogue, not drawn in the sky. The in-app [Catalogue Menu](interface.md#catalogue-menu) shows their thumbnails, loaded from NASA.

## Watchlist

Objects that meet a group but are missing a piece of data the app needs, and objects in the app whose placeholder size is waiting for a published one. Each is added, or updated, when the data is published. Checked against the JPL Small-Body Database in November 2026.

| Object | Group it meets | Waiting for |
|---|---|---|
| C/2006 P1 (McNaught) and C/2023 A3 (Tsuchinshan-ATLAS) | Great comets since 1990 | An orbit solver for open (hyperbolic) orbits in the app |
| Makemake's moon (S/2015 (136472) 1), Ida's moon Dactyl | Moons of bodies in the app | A published orbit |
| Selam, Dinkinesh's moon | Moon of a body in the app | A published orbit plane and phase (its distance, 3.1 km, and period, 52.7 h, are published) |
| Shaun, Polymele's moon | Moon of a body in the app | A published orbit, expected from Lucy's 2027 flyby |
| (2026 ED138) | Dwarf planet candidates | A measured diameter. Its brightness (H = 2.85) suggests it could be among the four largest candidates |
| Material around Chiron | Ring systems | Confirmation that it is a ring, with a measured radius |
| The seven Emirates Mission to the Asteroid Belt targets (Westerwald, Chimaera, Rockox, Ghaf, Ousha, Moza and Justitia; SBDB 10253, 623, 13294, 88055, 23871, 59980 and 269) | Spacecraft targets | The mission's launch, planned for 2028 |
| In the app with a placeholder size: Kamoʻoalewa, C/1861 G1 (Thatcher), 342P/SOHO, P/2008 Y12 (SOHO), P/1999 J6 (SOHO), Xiangliu and 9 moons of the planets (Saturn's S/2009 S 2, S/2020 S 49 and S/2023 S 58 to S/2023 S 63, and Uranus's Cupid) | — | A published size, to replace the placeholder (marked *est.*). Kamoʻoalewa: a size from a peer-reviewed paper or the Tianwen-2 mission; a JWST preprint (Sharkey et al. 2026) gives 18 ± 2 m across, and Tianwen-2's first images agree |

## Naming convention

Object names follow **NASA/JPL**: the JPL Horizons record for planets and moons, and the JPL Small-Body Database plus NASA Science for small bodies. Comets therefore carry their full IAU designation (*1P/Halley*, *2P/Encke*, *67P/Churyumov-Gerasimenko*, *C/1995 O1 (Hale-Bopp)*). Numbered asteroids and dwarf planets appear by name only (*Ceres* for SBDB `1 Ceres`); their number and provisional designation are in the catalogue's *Designation (JPL)* column. Provisional moon designations use the IAU form *S/2023 S 1*, which Horizons stores as `S2023_S01`.

## Reference frame

All positions are computed in the **heliocentric ecliptic J2000** frame, the standard NASA/JPL frame for solar-system work. When you hold another body still, the app subtracts that body's position from every other position at each instant. That is a pure change of origin: the physics is unchanged, and only the point of view moves. This is the whole idea behind the project. A frame centred on the Sun, the Earth or Io describes the same motions.

## Scale

Distances and body sizes are always drawn to true scale. Bodies are therefore tiny compared with their orbits, as they really are, and you zoom in (or click a name to fly to it) to see them.

**To scale:** every position (computed in kilometres from the orbital elements), every body's radius, Saturn's rings (74,658–136,780 km), the orbit trails, the orbit outlines and the distance rings in AU.

**Not to scale:** a few visual aids drawn on top of the model, such as the dots and labels that mark each body, the Sun's glow and comet tails ([What is not to scale](interface.md#what-is-not-to-scale)).

## Planets

- **Elements:** E. M. Standish and J. G. Williams's Keplerian elements for the planets, published by JPL SSD (from Standish and Williams 1992, *Orbital Ephemerides of the Sun, Moon, and Planets*), with linear rates per Julian century. <https://ssd.jpl.nasa.gov/planets/approx_pos.html>
  - **1800–2050 AD:** Table 1, fitted by Standish and Williams to that span. The app uses it unchanged there, so the small-body fits near the planets, which follow JPL relative to the app's planets, need no change ([Small-body orbits](#small-body-orbits)).
  - **Outside 1800–2050 AD:** Table 2a, fitted to 3000 BC – 3000 AD, with Table 2b's extra terms in the mean anomaly for Jupiter to Pluto (*b*T² + *c* cos *f*T + *s* sin *f*T). Over the 30 years beyond each end (1770–1800 and 2051–2081) the app blends the two tables' positions with a smooth step, so there is no jump.
  - **Checked** with the app's own code against JPL Horizons ([`tools/planet-checks/`](../tools/planet-checks/README.md)), seen from the Sun. From 1800 to 2050 AD: within 12.3′ (Saturn; Jupiter 8.6′, Uranus 2.0′, Mars 1.7′; Mercury, Venus, the Earth–Moon barycentre, Neptune and Pluto within 1′). From 1000 to 1800 and 2051 to 3000 AD: within 26′ (Saturn; Uranus 21′, Jupiter 13′, Pluto 12′, Neptune 8.8′, Mercury 7.0′, Mars 3.1′, Venus 2.1′, the Earth–Moon barycentre 1.6′). Seen from the Earth, every planet is within 29′ (0.5°) from 1000 to 3000 AD. Table 1 alone would be up to 5.5° off there (Saturn; Pluto 2.6°, Jupiter 2.0°, Uranus 1.2°).
  - Table 2 is less close than Table 1 in the century or two next to 1800–2050 for some planets: Neptune 5.2′ against 1.6′ in 2051–2100, Uranus 20′ against 6.6′ in 1700–1800. Further out it is far closer, and every planet stays within the 1° [accuracy target](#accuracy-targets) from 1000 to 3000 AD.
  - Before 1600, Mercury's error (7′) is mostly the app's use of Universal Time where the elements use Terrestrial Time (about 26 minutes apart in 1000 AD); with that difference applied it would be within 1.3′.
- The Earth and the Moon are placed around the **Earth–Moon barycentre** (EMB) using the Moon's fraction of the pair's total mass (μ = 0.0121505). The barycentre follows the orbit; the Earth swings around it by up to 4,900 km each month, so up close the Earth's yearly trail loops lie a few thousand km apart ([Loops that do not line up](interface.md#trails)).
- **Pluto** uses the Pluto rows of the original versions of Standish and Williams's Tables 1, 2a and 2b (Web Archive copies of JPL's text files: [Table 1](https://web.archive.org/web/2020/https://ssd.jpl.nasa.gov/txt/p_elem_t1.txt), [Tables 2a and 2b](https://web.archive.org/web/2020/https://ssd.jpl.nasa.gov/txt/p_elem_t2.txt)), which JPL has since removed from its web page (the page now notes that "the former planet Pluto has also been removed"). Checked against JPL Horizons, it places Pluto within 0.02° (58″) of its true direction from 1800 to 2050 AD and within 0.04° from 2051 to 2100 AD (about 0.03 AU at most from its true position over 1900–2100), much closer than a single osculating orbit from the SBDB would (up to 0.45 AU). Pluto is a dwarf planet and is listed and shown with the dwarf planets.
- **Physical data:** JPL *Planetary Physical Parameters* <https://ssd.jpl.nasa.gov/planets/phys_par.html>; NASA NSSDCA *Planetary Fact Sheets* <https://nssdc.gsfc.nasa.gov/planetary/planetfact.html>.
- **Spin poles and rotation periods:** B. A. Archinal et al. (2018), *Report of the IAU Working Group on Cartographic Coordinates and Rotational Elements: 2015*, Celestial Mechanics and Dynamical Astronomy 130:22. <https://doi.org/10.1007/s10569-017-9805-5>. Machine-readable form: NAIF PCK `pck00011.tpc` <https://naif.jpl.nasa.gov/pub/naif/generic_kernels/pck/pck00011.tpc>.

### Binary system barycentres

Pluto–Charon, Orcus–Vanth, Eris–Dysnomia and Patroclus–Menoetius use the same two body calculation as Earth–Moon. Let `B` be the barycentre's position around the Sun, `r` the existing vector from the primary to the moon, and `f` the moon's fraction of the pair's total mass. The app places the primary at `B − f r` and the moon at `B + (1 − f) r`. This keeps the published relative orbit's separation and phase. Orcus and Eris use their existing heliocentric solutions as approximations to their barycentres' paths. Where the app draws an outline around the Sun, it follows the barycentre. The local moon outline is drawn relative to the primary.

| Pair | Moon's share of the pair's mass | Primary's typical distance from the barycentre | Moon's typical distance from the barycentre |
|---|---:|---:|---:|
| Pluto–Charon | 106.1 / (869.3 + 106.1) ≈ 10.88% | 2,130 km | 17,470 km |
| Orcus–Vanth | 13.7% | 1,230 km | 7,750 km |
| Eris–Dysnomia | 0.0050 / (1 + 0.0050) ≈ 0.50% (estimate) | 185 km | 37,090 km |
| Patroclus–Menoetius | 22% (assumed) | 152 km | 540 km |

- **Pluto–Charon** uses gravitational parameters (GM in km³/s²) from the PLU060 solution. [JPL Planetary Satellite Physical Parameters](https://ssd.jpl.nasa.gov/sats/phys_par/) · [Brozović & Jacobson (2024), *AJ* 167:256](https://doi.org/10.3847/1538-3881/ad39f0)
- **Orcus–Vanth and Eris–Dysnomia** use Vanth's measured system mass share of 13.7% ± 1.3 percentage points and Dysnomia's nominal mass ratio to Eris of 0.0050 ± 0.0035 (Table 2). The Eris wobble was weakly detected, so the authors report a 1σ upper limit of about 0.0085 on that ratio. [Brown & Butler (2023), *PSJ* 4:193, ADS 2023PSJ.....4..193B](https://doi.org/10.3847/PSJ/ace52a)
- **Patroclus–Menoetius** uses the assumed 22% mass fraction in the published mutual orbit solution. The app's orbit around the Sun is fitted to the system barycentre in JPL Horizons (SPK ID 20000617). [Brozović et al. (2024), *AJ* 167:104](https://doi.org/10.3847/1538-3881/ad1f6e) · [JPL Horizons system barycentre](https://ssd-api.jpl.nasa.gov/doc/horizons_lookup.html)

## The Moon

Placed relative to the Earth by the lunar theory of J. Meeus, *Astronomical Algorithms* (2nd ed., Willmann-Bell, 1998), chapter 47, which keeps the 60 largest periodic terms of ELP-2000/82 for each of longitude, distance and latitude (tables 47.A and 47.B). It gives the Moon's position against the ecliptic of each date, which the app turns to the J2000 ecliptic with the precession formulas of chapter 21. Checked with the app's own code against JPL Horizons every 3 days from 1800 to 2050 AD: within 0.016° (59″) of the true direction, typically 42 km and at most 103 km from the true position, and at most 2 minutes early or late. Most of what remains is the difference between Universal Time and the Terrestrial Time the theory uses (about a minute today), which the app, like all its other orbit models, does not apply. The Moon's orbit outline is its actual path over one month around the date shown. (Before Release 4 the Moon used fixed average orbital elements, up to 5°, or 8 hours, off.) Physical data: NASA NSSDCA *Moon Fact Sheet* <https://nssdc.gsfc.nasa.gov/planetary/factsheet/moonfact.html>.

## Natural satellites of the planets and Pluto (459)

- **Elements:** JPL SSD, *Planetary Satellite Mean Elements*. <https://ssd.jpl.nasa.gov/sats/elem/>. Regular moons use elements referred to their local Laplace plane (pole RA/Dec given in the table). Distant irregular moons use elements referred to the ecliptic.
- **Sizes:** from JPL first, then from NASA, published papers and S. S. Sheppard's moon tables; 9 moons with no published radius use a placeholder. See [Moon sizes](#moon-sizes) below.
- **Identifiers:** NAIF integer IDs, cross-checked in JPL Horizons. <https://ssd.jpl.nasa.gov/horizons/>
- **Discoveries and families:** JPL *Satellite Discovery Circumstances* <https://ssd.jpl.nasa.gov/sats/discovery.html>; S. S. Sheppard (Carnegie Science) moon pages <https://sites.google.com/carnegiescience.edu/sheppard/moons>; IAU Minor Planet Center electronic circulars <https://minorplanetcenter.net/mpec/RecentMPECs.html>.
- **Count:** 459 moons as of November 2026 (Mars 2, Jupiter 115, Saturn 292, Uranus 29, Neptune 16, Pluto 5). Earth's Moon is counted with the planets. With the 10 moons of other dwarf planets, candidates and asteroids below, the app has 469 moons.
- **Naming differences:** *S/2009 S 2* (NAIF 65304) follows JPL Horizons. *Megaclite* and *Philophrosyne* follow JPL Horizons; the JPL mean-elements table spells them `Magaclite` and `Philophrosyn`.
- **Pluto's moons** use JPL's mean equatorial elements, referred to Pluto's equator with the IAU 2015 pole (RA 132.993°, Dec −6.163°), and are fitted to Horizons like the other moons: Charon to 0.06°, the four small moons to 1.4–2.8°.
- **Positions:** fitted to JPL Horizons over 1800–2050 AD; see [Moon orbits](#moon-orbits) below. The fits replace the mean elements' epochs (JPL gives most for 2000-01-01, some groups for 2009, 2020 or 2025), which the app used to treat as 2000.

### Moon sizes

Each moon's radius comes from the first of these sources that gives one, checked in November 2026:

1. **JPL SSD, *Planetary Satellite Physical Parameters*** <https://ssd.jpl.nasa.gov/sats/phys_par/>: 45 moons (46 with Earth's Moon), with measured mean radii.
2. **The moon's JPL Horizons record** <https://ssd.jpl.nasa.gov/horizons/>: 27 more. Where Horizons gives three axes (for example Pan, 17.2 × 15.4 × 10.4 km), the app uses the radius of a sphere of the same volume, as JPL's table does.
3. **Published elsewhere**: 378 more, all small irregular or inner moons. Most of these sizes are estimated from the moon's brightness, assuming a dark surface (geometric albedo 0.04 to 0.06); Grav et al. measured theirs from the moons' heat, and Mab's assumes an icy surface like Miranda's. In this order:
   - NASA Science moon pages: Ymir, Paaliaq, Tarvos, Ijiraq, Kiviuq, Albiorix, Skathi, Siarnaq and 20 more of Saturn's (Hyrrokkin, for example: 1.9 miles, 3 km, in radius), Perdita (Uranus) and Hippocamp (Neptune); and NASA's [announcement of S/2025 U 1](https://science.nasa.gov/blogs/webb/2025/08/19/new-moon-discovered-orbiting-uranus-using-nasas-webb-telescope/) (10 km across);
   - Sheppard, Jewitt & Kleyna (2005), *AJ* 129, 518, Table 3 ([arXiv:astro-ph/0410059](https://arxiv.org/abs/astro-ph/0410059)): Uranus's Prospero, Setebos, Stephano, Trinculo, Francisco, Ferdinand and Margaret;
   - Sheppard, Jewitt & Kleyna (2006), *AJ* 132, 171, Table 3 ([arXiv:astro-ph/0604552](https://arxiv.org/abs/astro-ph/0604552)): Neptune's Halimede, Sao, Laomedeia, Psamathe and Neso;
   - Grav et al. (2015), *ApJ* 809:3, thermal diameters from NEOWISE ([arXiv:1505.07820](https://arxiv.org/abs/1505.07820)): Jupiter's Callirrhoe, Kalyke and Praxidike;
   - Jewitt, Sheppard & Porco (2004), *Jupiter's Outer Satellites and Trojans*, Table 12.1 ([PDF](https://faculty.epss.ucla.edu/~jewitt/papers/2004/JSP2004.pdf)): Jupiter's Themisto and 41 more of its outer moons (half the listed diameter, for an albedo of 0.04);
   - Sheppard et al. (2024), *AJ* 168, 258 ([arXiv:2410.00108](https://arxiv.org/abs/2410.00108)): S/2023 U 1 (Uranus), S/2002 N 5 and S/2021 N 1 (Neptune);
   - Molter et al. (2023), *Icarus* 405:115697 ([arXiv:2307.13773](https://arxiv.org/abs/2307.13773)): Mab, about 6 km in radius. Its brightness allows 6 km with an icy surface like Miranda's or 12 km with a dark one like Puck's; its infrared colour favours the first;
   - S. S. Sheppard's moon tables at Carnegie Science ([Jupiter](https://sites.google.com/carnegiescience.edu/sheppard/moons/jupitermoons), [Saturn](https://sites.google.com/carnegiescience.edu/sheppard/moons/saturnmoons)): the other 286, all small outer moons of Jupiter and Saturn (half the listed diameter). These tables are web pages, not a journal paper; Sheppard, who discovered many of these moons, keeps them as a reference for the outer moons' characteristics, and his 2023 research note on the new moons of Jupiter and Saturn (*RNAAS* 7, 100, [doi:10.3847/2515-5172/acd766](https://doi.org/10.3847/2515-5172/acd766)) points readers to them. For 140 of the 144 moons that also have a size from the sources above, his agrees within a factor of 1.6.
4. **None of these**: the other 9 moons, Saturn's S/2009 S 2, S/2020 S 49 and S/2023 S 58 to S/2023 S 63, and Uranus's Cupid, have no published radius, so the app gives them a small placeholder size for display, marked *est.* in the app and the catalogue ([What is not to scale](interface.md#what-is-not-to-scale)). Cupid's discovery paper gives a size, but in supplementary material that is not openly available to check.

Each moon page in the catalogue lists which source each radius comes from. Earlier versions used radii from compilations whose sources were not documented; 35 of them differed from JPL's current values (for example Leda 10.8 km, now 5; Sycorax 78.5 km, now 60; Nix 25 km, now 18).

### Moon orbits

The app places every planetary moon with an orbit fitted to its **JPL Horizons ephemeris** <https://ssd.jpl.nasa.gov/horizons/>, from 4 January 1800 to 1 January 2051 AD, or the part of that range Horizons covers. The fits are in `data/moon-orbits.js` and are built by the scripts in [`tools/moon-orbit-fits/`](../tools/moon-orbit-fits/) (how to rerun them: its README). Each moon has one of two kinds of fit:

- **One orbit for the whole range (113 moons, most regular moons).** JPL's orbit shape, with its phase, mean motion, apsidal and nodal precession, a slow drift and up to two periodic terms fitted to Horizons. For the four moons in co-orbital resonances (Janus and Epimetheus, which swap orbits every four years, and Dione's companions Helene and Polydeuces) a table of along-track corrections every 5 or 10 days, taken from Horizons, is added.
- **Time windows (345 moons, mostly irregular).** The Sun disturbs these orbits too much for one ellipse, so each moon has consecutive windows of 10 years, split down to 2.5 years where needed, each with its own fitted ellipse; the last window runs from 5 January to 9 November 2050, the last date fitted, so it covers about 10 months. Each window is fitted to both the direction and the distance of the Horizons positions, and the app blends neighbouring windows across each boundary (over 120 days either side, or 10% of the shorter window if that is less: 91 days between two 2.5-year windows; over 15% of the orbital period instead where that is longer, for slow moons such as Neso; never over more than half the shorter window; and over twice the usual time at the one boundary where S/2023 S 18's windows (2007) and S/2020 S 38's (2027) disagree most), so a moon never jumps from one window's orbit to the next, and its path (and its trail) bends smoothly there. Two moons keep a visible bend there, and four very elongated orbits turn sharply at their closest approach to the planet, as the moons really do; see [Limitations of the model](#limitations-of-the-model).

The fits use Horizons positions every 60 days, plus a dense stretch near 2000 for the fast inner moons, so that their speed is not mistaken for another one that fits the same 60-day samples. S/2009 S 2 is fitted in Saturn's equatorial plane, which the JPL table does not give.

**Checked independently.** Every fit is compared with Horizons positions on dates it was not fitted to (every 211 days), computed with the app's own code. Typical errors (median over the moons of each planet; for each moon, the root-mean-square error over 1800–2050 AD):

| Moons of | Moons | Typical error | Least accurate |
|---|---|---|---|
| Mars | 2 | 1.0° | Phobos, 1.9° |
| Jupiter | 115 | 1.5° | Carpo, 3.6° |
| Saturn | 292 | 1.5° | Methone, 3.4° |
| Uranus | 28 | 0.8° | Desdemona, 2.9° |
| Neptune | 16 | 0.3° | Naiad, 3.4° |
| Pluto | 5 | 1.7° | Styx, 2.8° |

Over all 458 fitted moons the typical error is 1.5°, and 90% of moons are within 2.4°; no moon's typical error is above 3.6°. The major moons are within a fraction of a degree (Io 0.03°, Titan 0.03°, Triton 0.29°, Charon 0.06°), except Phobos (1.9°) and Mimas, in resonance with Tethys (2.8°). Before these fits, with JPL's mean elements alone, the same check gave a typical error of 92°. The largest single errors come from eccentric irregular orbits near their closest approach to the planet: S/2023 S 5 up to 24°, S/2023 S 38 and Pasiphae up to 21°.

**Distances** are checked the same way: the distance from the planet is typically within 1.6% of Horizons, and every moon is within 5% on average (root-mean-square over 1800–2050 AD).

**Where Horizons covers less than 1800–2050 AD**, the moon's card says *Estimated position* outside its own range, with the first and last years of its fit: Uranus's 13 inner moons from Cordelia to Cupid (Horizons from 1900 AD; fitted from 4 January 1900 to 1 January 2051, so the card says 1900–2051), Saturn's Janus, Epimetheus, Atlas, Prometheus, Pandora, Pan, Pallene, Anthe and Aegaeon (29 December 1949 to 7 January 2050; the card says 1949–2050) and S/2009 S 2 (4 January 1950 to 29 December 2049; 1950–2049), and Daphnis (17 June 1990 to 15 January 2018; 1990–2018). The other moons' fits start on 4 January 1800 (Pluto's on 5 January), so on the first days of 1800 their cards show the note too, with 1800–2051. **S/2025 U 1** is not yet in Horizons: it keeps JPL's mean elements, at their 2025 epoch, and its card says so.

**Outside 1800–2050 AD** the fits are extended, and the time bar shows *Estimated positions*. One-orbit moons keep their orbit, with its precession and periodic terms, and carry on at the speed they have at the edge of their fit (also within 1800–2050 AD, for the moons that Horizons covers for less). Their fitted slow drift in speed is not carried on. Over the fitted span it mostly stands for long-period effects, such as resonances, which do not go on growing. Carried on as a parabola over the centuries, it put Saturn's resonant inner moons hundreds of orbits off (Epimetheus about 660 by 1000 AD). Phobos keeps its drift, because it is real: tides are pulling Phobos inward, so it speeds up, and its fitted drift matches its published tidal acceleration. A test of the same method, with the drift carried on, kept one-orbit moons within about 0.5° 150 years beyond its fitted range (Io 0.06°, Titan 0.16°, Iapetus 0.38°). Without the drift, Io and Titan move by less than 0.01° there, Iapetus by up to 0.4°, and some small outer moons by up to 5°. Their errors grow slowly beyond that. Windowed moons carry on from where their first or last window leaves them (the last ends on 9 November 2050, so this applies to the rest of 2050 too, although the time bar shows *Estimated positions* only from 2051), on the orbit that their position and velocity there define, with no jump in position or speed, and then, within one orbit (at least 30 days, at most 30 years), ease to their average orbit over the half of their fit nearest that end: its size, shape, inclination, speed and precession. A window's slow change of speed holds only over the few years it was fitted to, and a window fitted to a few months of a distant moon's motion, which the Sun pulls on hard, can match its positions with numbers far from the orbit it is actually on, so neither is carried further. Their orbits stay believable, but within a few decades their position along them is no longer meaningful.

Orbit outlines follow the fits, so they turn as the orbits precess. Each is the orbit the moon follows on the date shown, with the two windows blended near a window's edge as its position is, so the moon sits on its outline; close up it is redrawn every frame, so it does not lag behind the moon as the orbit precesses.

## Moons of dwarf planets and asteroids (10)

- **Fitted to JPL Horizons:** Dysnomia (Eris), Weywot (Quaoar) and Vanth (Orcus), over 2000–2029 (to 30 December 2029), and Dimorphos (Didymos), over 2001–2027 as two orbits, before and after NASA's DART impact of 26 September 2022 (period 11.92 h, then 11.36 h). Fitted like the planets' moons, in the same window format; checked on other dates within 0.004° (Dimorphos typically 1.1°).
- **Fitted to Proudfoot et al. 2024** (*Planetary Science Journal* 5:69, [doi:10.3847/PSJ/ad26e9](https://doi.org/10.3847/PSJ/ad26e9)): Hiʻiaka and Namaka (Haumea), to the authors' 2005–2035 ephemeris from a decade of Hubble and Keck observations; Namaka in 3-year windows, as its orbit precesses about 6° a year. Checked on other dates: typically 0.6° and 1.5°. IMCCE's Miriade service agrees with this ephemeris within 0.3° and 0.9°.
- **Published orbits:**
  - Menoetius (Patroclus): elements computed from the Horizons satellite solution's position and velocity relative to Patroclus on 2025-Jan-1, with the measured period of 4.282753 days (Brozović et al. 2024, *AJ* 167:104, [doi:10.3847/1538-3881/ad1f6e](https://doi.org/10.3847/1538-3881/ad1f6e)); within 2.3° of Horizons over 2000–2051.
  - Xiangliu (Gonggong): Kiss et al. 2019, *Icarus*, [arXiv:1903.05439](https://arxiv.org/abs/1903.05439); prograde solution, orientation uncertain ([limitation of the model](#limitations-of-the-model)).
  - Skamandrios (Hektor): Marchis et al. 2014, *ApJ* 783:L37, [arXiv:1402.7336](https://arxiv.org/abs/1402.7336); elements in the J2000 equatorial frame, Table 2.
  - Queta (Eurybates): Brown et al. 2021, *Planetary Science Journal* 2:170, [doi:10.3847/PSJ/ac07b0](https://doi.org/10.3847/PSJ/ac07b0); J2000 ecliptic elements, Table 1.
  - No independent ephemeris is available to check these four against (Horizons has none; IMCCE's Miriade gives orbits for Queta and Skamandrios that contradict these peer-reviewed solutions), so their accuracy is set by their published uncertainties ([catalogue notes](catalogue/moons-small-bodies.md#notes)).
- **Left out:** moons without a verifiable published orbit, such as Makemake's moon (orbit only bounded), Ida's moon Dactyl, Polymele's moon Shaun and Dinkinesh's moon Selam (distance and period only) (a [limitation of the model](#limitations-of-the-model); see [What's not included](#whats-not-included)).
- **In the app:** listed in the moons menu under *Dwarf planets & candidates* or *Asteroids* ([the menu](interface.md#the-menu)).
- Each moon's orbit, size and references: [Moons of dwarf planets and asteroids](catalogue/moons-small-bodies.md) in the catalogue.

## Ring systems (7)

- **Jupiter, Uranus, Neptune, Saturn:** NASA NSSDCA ring fact sheets. Saturn's rings also use an image strip from Solar System Scope when realistic textures are on (see [Surface maps](#surface-maps)).
- **Haumea:** Ortiz et al. 2017, *Nature*, [arXiv:2006.03113](https://arxiv.org/abs/2006.03113).
- **Quaoar:** Morgado et al. 2023, *Nature*; Pereira et al. 2023, *A&A*, [arXiv:2304.09237](https://arxiv.org/abs/2304.09237).
- **Chariklo:** Braga-Ribas et al. 2014, *Nature*, [arXiv:1409.7259](https://arxiv.org/abs/1409.7259).
- Rings are drawn in the body's equatorial plane at true radii; opacity is exaggerated. Each ring's radii and sources: [Ring systems](catalogue/rings.md) in the catalogue.

## Dwarf planets, candidates, asteroids, centaurs and comets (64, plus Pluto)

Pluto is grouped with the dwarf planets in the app and the catalogue, but its orbit comes from the planetary table above, so it is not counted in this section's data. In the app, the five IAU dwarf planets (Ceres, Pluto, Eris, Haumea, Makemake) are under the *Dwarf planets* switch and the four candidates (Gonggong, Quaoar, Sedna, Orcus) under *Candidates*.

- **Elements:** JPL Small-Body Database (osculating heliocentric elements; epoch JD 2461200.5 = 2026-Jun-09 TDB for most objects, and the most recent perihelion solution for comets). <https://ssd.jpl.nasa.gov/tools/sbdb_lookup.html>, API: <https://ssd-api.jpl.nasa.gov/doc/sbdb.html>. The object's card and the catalogue show these.
- **Positions:** orbits fitted to JPL Horizons over 1800–2050 AD ([Small-body orbits](#small-body-orbits) below).
- **Sizes and rotation periods:** the most recent published measurement: the SBDB diameter and rotation period, unless a newer source exists or the SBDB lists none. Every value from another source is cited in [the catalogue's notes](catalogue/small-bodies.md#notes-on-sizes-and-rotation) and linked from the object's card (*source*). Fourteen bodies with no published rotation period we could verify spin at an illustrative 12 hours.
- **Designations:** IAU Minor Planet Center. <https://www.minorplanetcenter.net/>
- **Spin poles** of small bodies are not modelled from data. They are randomised for display only (a [limitation of the model](#limitations-of-the-model)), except thirty taken from published data: Ceres and Vesta (IAU 2015, Archinal et al. 2018, so that their surface maps sit north-up); Pallas, Lutetia, Eros, Itokawa, Gaspra, Šteins, 9P/Tempel 1, 19P/Borrelly and 67P/Churyumov-Gerasimenko (IAU 2015, as given in NAIF's [`pck00011.tpc`](https://naif.jpl.nasa.gov/pub/naif/generic_kernels/pck/pck00011.tpc)); Bennu (OSIRIS-REx, [`bennu_v17.tpc`](https://naif.jpl.nasa.gov/pub/naif/ORX/kernels/pck/bennu_v17.tpc)); Ryugu (Hayabusa2, [`ryugu_v10.tpc`](https://naif.jpl.nasa.gov/pub/naif/pds/pds4/hyb2/hyb2_spice/spice_kernels/pck/ryugu_v10.tpc)); Psyche (Shepard et al. 2021, *Planetary Science Journal* 2:125, [doi:10.3847/PSJ/abfdba](https://doi.org/10.3847/PSJ/abfdba)); Haumea (Hiʻiaka's orbit pole, which its ring shares, from Proudfoot et al. 2024: RA 282.96°, Dec −10.23°), Quaoar (ring pole), Chariklo (ring pole) and Ida (NAIF `pck00011`); Didymos (DART, [`didymos_system_15.tpc`](https://naif.jpl.nasa.gov/pub/naif/pds/pds4/dart/dart_spice/spice_kernels/pck/didymos_system_15.tpc)); Donaldjohanson and Eurybates (Lucy, [`donaldjohanson_v12.tpc`](https://naif.jpl.nasa.gov/pub/naif/LUCY/kernels/pck/donaldjohanson_v12.tpc) from Lucy's 2025 flyby images, and [`eurybates_v11.tpc`](https://naif.jpl.nasa.gov/pub/naif/LUCY/kernels/pck/eurybates_v11.tpc) from Mottola et al. 2023, *Planetary Science Journal* 4:18); Arrokoth (New Horizons, [`nh_arrokoth_002.tpc`](https://naif.jpl.nasa.gov/pub/naif/pds/data/nh-j_p_ss-spice-6-v1.0/nhsp_1000/data/pck/nh_arrokoth_002.tpc), Porter 2024 shape model); Polymele (Lucy, [`polymele_v11.tpc`](https://naif.jpl.nasa.gov/pub/naif/LUCY/kernels/pck/polymele_v11.tpc)); Leucus (Mottola et al. 2020, *Planetary Science Journal* 1:73, [arXiv:2009.08951](https://arxiv.org/abs/2009.08951)); Orus (Mottola et al. 2023, *Planetary Science Journal* 4:18, Table 3, [doi:10.3847/PSJ/acaf79](https://doi.org/10.3847/PSJ/acaf79)); Patroclus (the orbit pole of its moon Menoetius, which it turns in step with; Brozović et al. 2024); and Juno, Hygiea, Hektor and Phaethon from the [DAMIT](https://damit.cuni.cz/projects/damit/) database of asteroid models (Viikinkoski et al. 2015, *A&A* 581, L3; Vernazza et al. 2020, *Nature Astronomy* 4; Hanuš et al. 2015, *Icarus* 256; Hanuš et al. 2018, *A&A* 620), whose ecliptic poles (λ, β) are converted to RA and Dec. The other thirty-four have no published pole the app can use: Eris, Makemake, Gonggong, Sedna, Orcus, Chiron, Mathilde, Annefrank, 1998 KY26, 2003 EH1, Dinkinesh (Lucy's kernel uses a placeholder pole), Apophis, Toutatis, 1P/Halley and 103P/Hartley 2 (these four tumble, with no single spin axis), 81P/Wild 2 (Stardust's kernel gives a pole but not which way the comet turns), 2P/Encke, C/1995 O1 (Hale-Bopp), C/1996 B2 (Hyakutake), 109P/Swift-Tuttle, 55P/Tempel-Tuttle, 8P/Tuttle, 21P/Giacobini-Zinner, 26P/Grigg-Skjellerup, C/2020 F3 (NEOWISE), Braille, Torifune, Kamoʻoalewa, 96P/Machholz 1, 311P/PANSTARRS, C/1861 G1 (Thatcher), 342P/SOHO, P/2008 Y12 (SOHO) and P/1999 J6 (SOHO).

### Small-body orbits

The app places 56 of the 64 small bodies with orbits fitted to JPL Horizons over 1800–2050 AD, the way it places the planets' moons ([Moon orbits](#moon-orbits)). The other eight (Eris, Haumea, Makemake, Gonggong, Sedna, C/2020 F3 (NEOWISE), C/1996 B2 (Hyakutake) and C/1861 G1 (Thatcher)) are far from the Sun and the planets for most of the period, and already meet the [accuracy targets](#accuracy-targets) with their single SBDB orbit, which they keep.

- **Why:** a single two-body orbit leaves out the planets' pulls, so it drifts away from its epoch, and an encounter that changes an orbit, such as Apophis's 2029 Earth flyby or 81P/Wild 2's 1974 pass by Jupiter, does not happen. Before Release 4, when every small body had one orbit, most were within 1° only for some years around 2026, and only 2 of the 82 close encounters then measured came within 3 hours.
- **How:** each orbit is a series of time windows, each with its own ellipse, in the moons' window format (mean anomaly with mean motion and a slow drift; perihelion and node with slow drifts; size, shape and tilt), fitted to JPL Horizons positions. A window is halved until every position in it is within 0.25° of JPL's, as seen from the Sun, or within 0.2 days of it along the path. The positions are densest where the body moves fastest: near perihelion and near the planets. The app blends neighbouring windows over 10% of the shorter one, so a body never jumps (its speed changes by at most 3% across a boundary). There are 2,722 windows in all, from 13 for a quiet body (Halley, Vesta) to 318 for 26P/Grigg-Skjellerup, with its repeated passes by Jupiter.
- **Flybys:** within 0.08 AU of Venus, the Earth or Mars, or 0.8 AU of Jupiter, the fit follows JPL's position *relative to the planet*, attached to the app's own planet, and is stricter there: within 0.05° as seen from the planet (0.01° for 21P/Giacobini-Zinner and 0.005° for 26P/Grigg-Skjellerup, whose distant passes by Jupiter have very flat closest points). The app's planets come from simple Keplerian elements, Jupiter up to 0.14° (2 million km) off, so without this a body could be exactly where JPL puts it and still pass the app's Jupiter at the wrong distance or time.
- **Checked** with the app's own code against JPL Horizons, on 39,630 dates not used in the fits (for each body, 300 at random and 300 between its fitted positions, which puts many near perihelia and flybys): every body is within 1° of JPL, or within 1 day of it along its path, on every date. The largest angle is 0.29° (Apophis), except near Phaethon's perihelion, 0.14 AU from the Sun, where it moves so fast that 3.8° is less than 0.2 days. All 105 close encounters from 1800 to 2050 AD (within 0.05 AU of Venus, the Earth, the Moon or Mars, or inside Jupiter's Hill sphere) happen in the app, with the closest point within 2.6 hours of JPL's (within 36 minutes for the Earth and the Moon) and its distance within 0.18%.
- **Data:** `data/sb-orbits.js` (388 KB, with the fitted moons of dwarf planets and asteroids), built and checked by [`tools/small-body-orbit-fits/`](../tools/small-body-orbit-fits/README.md).
- **Outside 1800–2050 AD**, and for Bennu before 1901 (JPL's solution starts there), the nearest window is extended, with the orbit and speed it had at its edge: the body's latest real orbit (after a planetary encounter, the new one). The last windows end on 26 December 2050 (Bennu's on 25 December). Positions there are estimates. Small bodies' cards have no *Estimated position* note, so Bennu's card does not mark its positions before 1901 as estimates.

## Orbit outlines

Every moon has an orbit outline (**Show → Orbit outlines → Moons**). Of the bodies that orbit the Sun, an outline is drawn only for those whose orbit stays the same for decades, so that it means something: an outline is one orbit, and a body whose orbit the planets reshape within a few years or decades would leave it far behind. Those keep their trail, which shows the path they really took ([Trails](interface.md#trails)).

**The rule.** A body has an outline if the orbit the app uses for it on a date, held fixed, stays within **0.3°** of the body (seen from the Sun) for the next **30 years**, from every start date 1800, 1820, … 2020 AD. Long-period comets (periods over 200 years) are left out whatever they measure: their orbit is known for one pass near the Sun only. The orbit and the body's positions both come from the app's own code; [`tools/orbit-outlines/drift.js`](../tools/orbit-outlines/drift.js) measures every body and checks the list in `index.html` (`OUTLINED`) against the rule.

**With an outline (35):**

| Group (menu switch) | Bodies, and their largest drift in 30 years |
|---|---|
| Planets | Mercury 0.011°, Venus 0.005°, the Earth (its outline is the Earth–Moon barycentre's, 0.004°), Mars 0.013°, Jupiter 0.004°, Saturn 0.013°, Uranus 0.008°, Neptune 0.001° |
| Dwarf planets | Pluto 0.004°, Ceres 0.25°, Eris, Haumea, Makemake |
| Candidates | Gonggong, Sedna, Quaoar 0.021°, Orcus 0.022° |
| Asteroids & centaurs | Annefrank 0.017°, Arrokoth 0.023°, Dinkinesh 0.026°, Gaspra 0.034°, Eros 0.040°, Torifune 0.055°, Chariklo 0.073°, Vesta 0.10°, Šteins 0.11°, Didymos 0.15°, Lutetia 0.19°, Itokawa 0.23°, Donaldjohanson 0.25°, Ida 0.26°, Ryugu 0.28°, Phaethon 0.29° |
| Comets | 311P/PANSTARRS 0.026° (a comet in the main asteroid belt), 1P/Halley 0.26° |

Eris, Haumea, Makemake, Gonggong and Sedna keep one SBDB orbit in the app, so they pass the rule by construction; that one orbit stays within 1° of JPL Horizons from 1800 to 2050 AD ([Small-body orbits](#small-body-orbits)), and their real orbits change very little in decades.

**Without an outline (38),** nearest the limit first:

| Why | Bodies, and their largest drift in 30 years |
|---|---|
| Just over the limit | Juno 0.32°, Psyche 0.38°, Mathilde 0.42°, Patroclus 0.43°, Pallas 0.46°, Braille 0.51° |
| Close passes by the Earth, the Moon or Mars reshape the orbit | Bennu 0.71°, 1998 KY26 1.1°, Toutatis 3.4°, Apophis 17° (its 2029 Earth flyby) |
| Crosses the giant planets' orbits | Chiron 0.77° |
| Jupiter's pull | Hygiea 1.5°, 2003 EH1 7.2° (passes of Jupiter in 1842 and 1973) |
| Jupiter trojans, circling Jupiter's L4 and L5 points | Eurybates 1.4°, Orus 1.5°, Hektor 1.6°, Polymele 1.6°, Leucus 2.3° |
| The Earth's quasi-satellite, its orbit tied to the Earth's | Kamoʻoalewa 1.4° |
| Periodic comets | 55P/Tempel-Tuttle 0.77°, 8P/Tuttle 1.0°, 109P/Swift-Tuttle 1.1°, 2P/Encke 1.7°, 96P/Machholz 1 8.2°, the SOHO comets P/2008 Y12 7.2°, P/1999 J6 8.5° and 342P 9.9°; and the Jupiter-family comets, thrown around by Jupiter: 19P/Borrelly 6.0°, 26P/Grigg-Skjellerup 11°, 9P/Tempel 1 21°, 21P/Giacobini-Zinner 27°, 103P/Hartley 2 48°, 67P/Churyumov-Gerasimenko 70°, 81P/Wild 2 (its orbit changed completely in 1974) |
| Long-period comets (one pass) | C/1995 O1 (Hale-Bopp) 0.54°, C/1996 B2 (Hyakutake), C/2020 F3 (NEOWISE), C/1861 G1 (Thatcher) |

**How they are drawn.** Each outline is the orbit on the date shown: a planet's from its elements (blending its two tables between 1770 and 1800 and between 2051 and 2081, as its position does; [Planets](#planets)), a fitted body's from its current time window (blending two windows near a window's edge, as its position does). So the body always sits exactly on its outline. Far from the camera an outline has 128 points; near the camera it gets more, so it stays a smooth curve ([Show](interface.md#the-menu)).

## Belts

The main asteroid belt, the Hilda asteroids, the Jupiter and Neptune trojans and the Kuiper belt are **statistical point clouds** drawn from typical orbital distributions (semi-major axis, eccentricity, inclination ranges). They show where those populations are, not individual catalogued objects. Overview: NASA Science <https://science.nasa.gov/solar-system/asteroids/>, <https://science.nasa.gov/solar-system/kuiper-belt/>. This is a [limitation of the model](#limitations-of-the-model).

- **Jupiter trojans (1,600 points):** around Jupiter's L4 and L5 points, 60° ahead of and behind Jupiter, moving with it.
- **Hilda asteroids (1,200 points):** asteroids in the 3:2 resonance with Jupiter (three orbits for every two of Jupiter's). The resonant angle 3λ<sub>J</sub> − 2λ − ϖ stays near 0°, so each Hilda reaches aphelion near Jupiter's L3, L4 or L5 point, and together they form a triangle that turns with Jupiter. The proper semi-major axis, eccentricity and inclination are drawn from the bias-corrected model of the background population in Vokrouhlický et al. 2025, *Astronomical Journal* 169:242 ([doi:10.3847/1538-3881/adbe7b](https://doi.org/10.3847/1538-3881/adbe7b), Table 3); each eccentricity adds the forced term, 1.47 times Jupiter's eccentricity along Jupiter's perihelion, as in that paper. Simplifications: every Hilda moves exactly 1.5 times as fast as Jupiter, so the triangle never smears; the libration amplitude is derived from the proper semi-major axis with a pendulum approximation (not part of the published model), and stays fixed rather than librating over its 250–350-year period; the inclinations, which the paper refers to the invariable plane, are applied to the ecliptic (1.6° apart).
- **Neptune trojans (800 points):** around Neptune's L4 and L5 points, with a libration amplitude (Rayleigh, width 15°), eccentricity (Rayleigh, width 0.045) and inclination (sin i times a Gaussian, width 14°) from the debiased distributions of Lin et al. 2021, *Icarus* 361, 114391 ([arXiv:2006.10674](https://arxiv.org/abs/2006.10674)), the OSSOS survey. That study covers L4; the app assumes the same distribution at L5.

## The sky beyond the solar system

- **Stars:** *Yale Bright Star Catalogue*, 5th revised ed. (D. Hoffleit & W. H. Warren Jr., 1991; CDS V/50), via the NASA HEASARC table `bsc5p` <https://heasarc.gsfc.nasa.gov/W3Browse/star-catalog/bsc5p.html>. All 9,096 entries with a position and V magnitude are drawn; colour comes from B−V.
- **Milky Way and faint stars:** NASA/Goddard Space Flight Center Scientific Visualization Studio, *Deep Star Maps* (2009) <https://svs.gsfc.nasa.gov/3895>. Plate carrée map in J2000 right ascension and declination, built from over 100 million stars in the Bright Star, Tycho-2 and UCAC3 catalogues. The app ships two sizes; see [Sky map loading](interface.md#sky-map-loading).
- **Deep-sky positions:** CDS SIMBAD and the Sesame name resolver (J2000).
- **Deep-sky reference images:** NASA Image and Video Library <https://images.nasa.gov/>, linked from each object's card and catalogue entry, and shown as a thumbnail (loaded from NASA, not copied) in the [Catalogue Menu](interface.md#catalogue-menu); not drawn in the sky (see [What's not included](#whats-not-included)). Credits are listed with each object in [the sky catalogue](catalogue/sky.md).
- **Planet-hosting stars:** NASA Exoplanet Archive, `pscomppars` table <https://exoplanetarchive.ipac.caltech.edu/>.
- **Star names:** IAU Working Group on Star Names.
- **Constellations:** boundaries from Delporte (1930) via Roman (1987, CDS VI/42) and Davenhall & Leggett (1989, CDS VI/49), precessed from B1875 to J2000 (IAU 1976 model). Stick figures from NASA/Goddard SVS *Deep Star Maps* (figures after Sky & Telescope for the IAU). Off by default. How they were built and checked: [The 88 constellations](catalogue/constellations.md).
- **Frame:** J2000 equatorial positions are rotated into the ecliptic J2000 frame used for the planets. The sky sphere is centred on the camera, so it behaves as infinitely far away. That is a very good approximation: from Neptune, even Proxima Centauri shifts by less than 25″.
- **Not modelled:** proper motion (the catalogue is J2000; Barnard's Star, the fastest, moves about 10″ per year) and precession (a [limitation of the model](#limitations-of-the-model)).

## Surface maps

Bodies with a surface map in `textures/` are drawn with it. All others keep a simple texture painted in code (`texFor()` in `index.html`). **Not every map is complete.** Some are partial and some have gaps filled in by their makers. Each map is listed below with what its publisher says about it; how they were prepared and how the app loads them is under [Surface map processing](interface.md#surface-map-processing) and [How surface maps load](interface.md#how-surface-maps-load). Each object's card in the app also carries a one-line note saying what its surface image is (see [Card notes](interface.md#card-notes)). The remaining gaps, where no better published map exists, are [limitations of the model](#limitations-of-the-model).

### Sources

- **Solar System Scope**, *Solar Textures* <https://www.solarsystemscope.com/textures/>, CC BY 4.0. The publisher says the maps are "based on NASA elevation and imagery data", with colours tuned to true-colour photos from MESSENGER, Viking and Cassini and made "slightly more saturated". Gaps in the data "are filled with fictional terrain that corresponds with the rest of the landscape". The publisher does not say which parts are filled (a [limitation of the model](#limitations-of-the-model)).
- **NASA Earth Observatory**, *The Blue Marble* (2002; image Reto Stöckli, rendering Robert Simmon; land, ocean colour, sea ice and clouds from Terra MODIS) <https://science.nasa.gov/earth/earth-observatory/the-blue-marble-true-color-global-imagery-at-1km-resolution/>, public domain: the Earth's day map. NASA publishes it at 2048 × 1024; the 8192 × 4096 version is the Wikimedia Commons copy of NASA's Visible Earth original <https://commons.wikimedia.org/wiki/File:Land_ocean_ice_cloud_hires.jpg> (scaled down, it matches NASA's 2048 version).
- **NASA**, *Earth at Night 2012* (city lights from the Suomi NPP satellite's VIIRS day-night band, over a night-like Blue Marble; NASA Earth Observatory and NOAA) <https://svs.gsfc.nasa.gov/30028>: the Earth's night side, from the 13500 × 6750 version <https://assets.science.nasa.gov/content/dam/science/esd/eo/images/imagerecords/79000/79765/dnb_land_ocean_ice.2012.13500x6750.jpg>.
- **NASA 3D Resources** <https://github.com/nasa/NASA-3D-Resources>, free to use under NASA's media guidelines. These maps come from the JPL/Caltech planetary map database and are mostly old Voyager and Viking mosaics, from before Galileo and Cassini. The descriptions below are quoted from each map's page at <https://science.nasa.gov/3d-resources/>.
- **NASA/JPL Photojournal**, PIA18668 *Map of Triton* <https://www.jpl.nasa.gov/images/pia18668-map-of-triton/> (Paul Schenk, Lunar and Planetary Institute, 2014), from Voyager 2 images. Public domain.
- **NASA/JPL Photojournal**, PIA18434–PIA18439 *Color Maps of* Dione, Enceladus, Iapetus, Mimas, Rhea and Tethys (Paul Schenk, Lunar and Planetary Institute, 2014), global maps from Cassini images: <https://photojournal.jpl.nasa.gov/catalog/PIA18437> (Mimas; the others are PIA18434 Dione, PIA18435 Enceladus, PIA18436 Iapetus, PIA18438 Rhea, PIA18439 Tethys). Credit: NASA/JPL-Caltech/Space Science Institute/Lunar and Planetary Institute. Their colours are enhanced beyond human vision (into the ultraviolet and infrared), so the app uses them in black-and-white.
- **USGS Astrogeology**, *Callisto Voyager/Galileo SSI global mosaic*, 1 km per pixel <https://planetarymaps.usgs.gov/mosaic/Callisto_Voyager_GalileoSSI_global_mosaic_1km.tif>. Public domain.
- **DLR Dawn mosaics** <https://dawngis.dlr.de/>: global clear-filter mosaics from Dawn's framing camera, made by the German Aerospace Center (DLR). Credit: NASA/JPL-Caltech/UCLA/MPS/DLR/IDA.

### Every map, with its coverage

| Body | Source | Size | What it shows | Notes |
|---|---|---|---|---|
| Sun | Solar System Scope | 2048 × 1024; 4096 × 2048 | A representative image of the photosphere | The Sun's surface changes constantly; no real map exists |
| Mercury | Solar System Scope | 2048 × 1024; 8192 × 4096 | Global map, MESSENGER-era | Any gaps were filled by the publisher |
| Venus | Solar System Scope | 2048 × 1024; 4096 × 2048 | Cloud tops (what Venus looks like), not the radar-mapped surface | Clouds change constantly; representative only |
| Earth | NASA Blue Marble 2002 (day side); NASA Earth at Night 2012 (night side) | 2048 × 1024; 8192 × 4096 (each) | Land, ocean, sea ice and real clouds from Terra MODIS (2001); city lights from Suomi NPP (2012) over a night-like Blue Marble | The clouds are a fixed 2001 composite. The city lights, shown on the night side from 1950, are those of 2012 for every date, and before 1950 there are none. A random cloud pattern dims them at night ([Earth's night side](interface.md#earths-night-side)) |
| The Moon | Solar System Scope | 2048 × 1024; 8192 × 4096 | Global map | Any gaps were filled by the publisher |
| Mars | Solar System Scope | 2048 × 1024; 8192 × 4096 | Global map, Viking-era colour | Any gaps were filled by the publisher |
| Jupiter, Saturn | Solar System Scope | 2048 × 1024; 4096 × 2048 | Cloud bands, Cassini-era colour | Clouds change constantly; representative only |
| Uranus | Solar System Scope | 2048 × 1024 | Nearly featureless cloud tops | Representative only |
| Neptune | Solar System Scope | 2048 × 1024 | Cloud tops including the Great Dark Spot | The Great Dark Spot seen by Voyager 2 in 1989 had gone by 1994 |
| Saturn's rings | Solar System Scope | 2048 and 8192 px strip | Radial brightness and transparency | The strip's scale was fitted by the C-ring inner edge and Cassini Division (about ±1%) |
| Ceres | DLR, *Ceres HAMO mosaic* (Dawn) | 2048 × 1024 | Global map from Dawn's high-altitude mapping orbit | Black-and-white; thin strips at the poles |
| Vesta | DLR, *Vesta HAMO mosaic* (Dawn) | 2048 × 1024 | Global map from Dawn's high-altitude mapping orbit | Black-and-white. The far north is dark: it was in winter shadow when Dawn photographed it. The app's Vesta is a generic lumpy shape, so the map is only approximately placed |
| Phobos | NASA 3D Resources | 1440 × 720 | Viking images, processed by USGS | Few visible gaps |
| Deimos | NASA 3D Resources | 1440 × 720 | Viking images, processed by USGS | Roughly a third of the map (one side) is smeared filler, and no better global map is published (a [limitation of the model](#limitations-of-the-model)) |
| Io | NASA 3D Resources | 1440 × 720 | USGS mosaic of Voyager images; "data gaps near the poles" | The polar gaps (black in the original) are filled in the app with the painted texture (a [limitation of the model](#limitations-of-the-model)) |
| Europa, Ganymede | NASA 3D Resources | 1440 × 720 | USGS mosaic with Voyager images | Black-and-white; some smeared filler near the poles |
| Callisto | USGS Astrogeology | 2048 × 1024 | Global mosaic of Voyager and Galileo images | About 3% has no images (a wedge near the south pole and a corner of the north): the app fills it with the painted texture |
| Mimas, Enceladus, Tethys, Dione, Rhea, Iapetus | NASA/JPL PIA18434–PIA18439 (Cassini) | 2048 × 1024 | Global maps from Cassini images, shown in black-and-white | Complete; the published colours are enhanced, so the app uses brightness only |
| Miranda, Ariel, Umbriel, Titania, Oberon | NASA 3D Resources | 1440 × 720 | USGS (Tammy Becker) mosaic of Voyager 2 images | Black-and-white. Voyager 2 saw only the southern hemispheres; the app fills the north (about 60% of each map) with the painted texture (a [limitation of the model](#limitations-of-the-model)) |
| Triton | NASA/JPL PIA18668 (Paul Schenk, 2014) | 2048 × 1024 | Voyager 2 images, enhanced colour | About half of Triton, mostly the southern hemisphere; the north was in polar night during the 1989 flyby. The app fills the unseen part with the painted texture, so a seam is visible (a [limitation of the model](#limitations-of-the-model)) |

Bodies with no map keep the painted texture (a [limitation of the model](#limitations-of-the-model); see [What's not included](#whats-not-included)): Hyperion, all dwarf planets and candidates except Ceres, the asteroids except Vesta, and the comets.

### Orientation

- **North is up on every map, and for 40 bodies longitude is aligned too**, so the side facing you is the real one: see [Which side faces you](#which-side-faces-you) below.
- **Some maps are turned 180°: those of bodies that rotate backwards.** The IAU defines a planet's or moon's *north* pole as the one on the north side of the solar system's main plane (the invariable plane), whichever way the body turns. Seen from that pole, most bodies turn counter-clockwise (*prograde*). Venus, Uranus, Uranus's five major moons (Miranda, Ariel, Umbriel, Titania, Oberon) and Neptune's moon Triton turn clockwise (*retrograde*): their IAU 2015 spin rates are negative. Triton turns once per orbit, and its orbit is retrograde.
  - The app always turns a body counter-clockwise about the pole it is given. To make these eight bodies turn the right way, it gives them the pole opposite the IAU north pole: for Venus (92.76°, −67.16°) instead of (272.76°, +67.16°), for Uranus and its moons (77.31°, +15.18°) instead of (257.31°, −15.18°), and for Triton (118.45°, −20.30°) instead of (298.45°, +20.30°). Both are the IAU 2015 values ([Archinal et al. 2018](https://doi.org/10.1007/s10569-017-9805-5)), only reversed.
  - Surface maps are drawn with IAU north at the top. Placed with their top at the app's pole, these eight maps would be upside down, so the app turns them 180°. This is a rotation, not a mirror image: north ends up at the IAU north pole, east and west keep their real layout, and the body still spins the right way.
  - Example: Voyager 2 photographed only the southern hemispheres of Uranus's moons. After the turn, the mapped half sits around each moon's IAU south pole, as it should.
  - Prograde bodies use the IAU north pole directly, and their maps are not turned: the Sun, Mercury, Earth, the Moon, Mars, Jupiter, Saturn, Neptune, Ceres, Vesta, and the moons of Mars, Jupiter and Saturn that have maps.
  - One approximation: the app gives Uranus's five moons Uranus's own pole. The IAU's poles for these moons differ from it by about 0.1° (for example Ariel at 257.43°, −15.10°), which is not visible. This is a [limitation of the model](#limitations-of-the-model).
  - Triton's IAU pole moves: it circles Neptune's pole about every 690 years, following Triton's orbit. The app uses its value at J2000, computed from the IAU 2015 series as given in NAIF's [`pck00011.tpc`](https://naif.jpl.nasa.gov/pub/naif/generic_kernels/pck/pck00011.tpc). It lies within about 0.5° of the axis of the app's Triton orbit at J2000. Holding the pole fixed is a [limitation of the model](#limitations-of-the-model).
  - **Iapetus** uses its IAU spin pole (318.16°, 75.03°), not the pole of its orbit plane from JPL's table (288.7°, 78.9°), which is about 8° away. Its IAU pole drifts slowly; the app uses the J2000 value (a [limitation of the model](#limitations-of-the-model)).

The logic is in `index.html`, next to the comment `surface maps`.

### Which side faces you

The app turns **40 bodies** so that their prime meridian (longitude 0°) points where the IAU says it does at that moment: the Sun, the eight planets, the Moon, Pluto and Charon, 19 moons of the planets (Mars's two, Jupiter's four large moons, Saturn's seven main moons, Uranus's five major moons and Triton), and Ceres, Pallas, Gaspra, Lutetia, Šteins, Eros, Itokawa, 9P/Tempel 1 and 19P/Borrelly. The small moons are drawn as plain shapes that do not turn, so their IAU rotational elements, where the IAU gives them (Phoebe, and the small inner moons of Jupiter, Saturn, Uranus and Neptune), are not used. 67P/Churyumov-Gerasimenko has IAU rotational elements too, but the app spins it at its more recent measured period (12.055 h, 2016) instead of the IAU rate (12.4043 h), so its prime meridian is not aligned.

- **Source:** IAU 2015 rotational elements ([Archinal et al. 2018](https://doi.org/10.1007/s10569-017-9805-5)) as given in NAIF's [`pck00011.tpc`](https://naif.jpl.nasa.gov/pub/naif/generic_kernels/pck/pck00011.tpc): W = W₀ + Ẇ·d (+ Ẅ·d²), plus the periodic terms that the IAU gives for many bodies, such as the Moon's libration terms. d is days from J2000. 9P/Tempel 1 is the one exception in the kernel: its W₀ (69.2°) is given at the Stardust-NExT flyby (JD 2455607.69466, 15 February 2011), so the app converts it to J2000 (W₀ = 219.33749°). Release 3 used 69.2° as if it were a J2000 value, so 9P's prime meridian was misplaced.
- **Maps:** to place the prime meridian, the app needs each map's longitude layout. Every map has 0° at its centre and east to the right, checked against landmarks at known longitudes: Greenwich (Earth), Mare Crisium (the Moon), Olympus Mons and Syrtis Major (Mars), the Caloris basin and Kuiper crater (Mercury), Valhalla (Callisto), Cassini Regio (Iapetus), Herschel crater (Mimas), Pele and Loki (Io). The exceptions have 180° at their centre: **Ceres**'s Dawn mosaic (checked with Occator crater at 239°E), the Cassini maps of Saturn's icy moons (Herschel on Mimas, Odysseus on Tethys, Cassini Regio on Iapetus, the bright wisps on Dione and Rhea) and the USGS Callisto mosaic (Valhalla).
- **Checked** with the app's own code: on 21 June 2026 at 12:00 UTC the Sun is overhead at 0.6°E on Earth (expected about 0.4°E); the Moon faces Earth within 8°, its real libration; the other tidally locked moons face their planet within 1–7°, including the backward-spinning ones (Uranus's moons within 2°, Triton within 6°). Mimas is off by up to about 20°: the IAU's model for it has a 45° libration term, from its resonance with Tethys, that is not quite in step with the app's fitted orbit.
- **Not aligned** (a [limitation of the model](#limitations-of-the-model)): Vesta, whose Dawn mosaic does not say which of Vesta's two longitude systems it uses (the Dawn team's or the IAU's), and every body without IAU rotational elements (most small moons and small bodies). These spin at their true rate from an arbitrary starting angle. On the giant planets, Venus and the Sun the surfaces are clouds or gas that move, so the map shows a representative view.

## Accuracy

| Object type | Model | Typical accuracy |
|---|---|---|
| Planets | Standish and Williams's Keplerian elements (JPL SSD): Table 1 over 1800–2050 AD, Table 2 outside ([Planets](#planets)) | within 12.3′ seen from the Sun, 1800–2050 AD; within 0.5° from 1000 to 3000 AD |
| The Moon | Lunar theory of Meeus, ch. 47 (main ELP-2000/82 terms) | within 0.02° (2 minutes), 1800–2050 AD |
| Regular moons | One orbit fitted to JPL Horizons over 1800–2050 AD, or the part of it Horizons covers ([Moon orbits](#moon-orbits)) | Major moons within a fraction of a degree, except Phobos (1.9°) and Mimas (2.8°); small inner moons typically 1–3° |
| Irregular moons | Orbits fitted to JPL Horizons in windows of 2.5–10 years (the last, in 2050, about 10 months) | Typically 1–2.5°, at most 3.6°; distance typically within 2% |
| Dwarf planets, asteroids, centaurs and comets | Orbits fitted to JPL Horizons in time windows, 1800–2050 AD ([Small-body orbits](#small-body-orbits)); eight distant bodies keep one SBDB orbit | Within 1° or 1 day of JPL Horizons on every date (typically within 0.25°); close encounters within 3 hours |
| Moons of dwarf planets and asteroids | Fitted to JPL Horizons or to Proudfoot et al. 2024 (six moons); published orbits (four) ([Moons of dwarf planets and asteroids](#moons-of-dwarf-planets-and-asteroids-10)) | Fitted: within 0.004–1.5° typically; published: set by their uncertainties (Queta about ±8° and Skamandrios about ±90° by 2026); Xiangliu's orientation uncertain (a [limitation of the model](#limitations-of-the-model)) |

### Accuracy targets

What counts as a position the app gets right. Every orbit is measured against these with the app's own code, against JPL Horizons, from 1800 to 2050 AD ([Error and drift over time](#error-and-drift-over-time)), over the part of that range it is fitted to. A few stretches inside 1800–2050 AD lie outside a fit, so they are estimates and are not measured: the planets' moons on 1–3 January 1800 (their fits start on 4 January; Pluto's on 5 January); the 24 planetary moons that Horizons covers for less, outside their own range ([Moon orbits](#moon-orbits)); the moons fitted in time windows from 9 November 2050, where their last window ends; the small bodies after 26 December 2050, where their last windows end (Bennu's on 25 December), and Bennu before 1901, where JPL's solution starts ([Small-body orbits](#small-body-orbits)); and the moons of dwarf planets and asteroids outside the spans their sources cover: 2000–2029 (Dimorphos 2001–2027, Haumea's moons 2005–2035).

- **Planets, Pluto, the Moon, dwarf planets, asteroids and comets:** at every date, the body is within **1°** of its true direction (seen from the Sun; the Moon seen from the Earth), **or within 1 day** of its true position along its path (where JPL has it 1 day earlier or later). Both are needed: a slow body, such as Neptune or a comet far from the Sun, covers 1° in months or years, so for it a day is far too strict; a body passing close to the Sun or to a planet can cover several degrees in a day, so for it 1° is too strict.
- **Close planetary encounters,** within 0.05 AU (7.5 million km) of the Earth, the Moon, Venus or Mars, or inside Jupiter's Hill sphere (about 0.35 AU): the encounter must happen in the app, and its closest point must come **within 3 hours** of JPL's time. Distant passes are covered by the first rule. The distance at the closest point is not a target: Apophis's 2029 Earth flyby, for example, counts as met.
- **The planets' moons, and the moons of dwarf planets and asteroids:** their typical (root-mean-square) error stays within **1% of their orbital period** along the orbit (3.6°). Short peaks above that are accepted: where two fitted windows meet, and near the closest approach of very elongated orbits, where a moon sweeps round its planet fastest, so a small error in its timing becomes a large angle (the largest: S/2023 S 5 up to 24°, S/2023 S 38 and Pasiphae up to 21°; [Moon orbits](#moon-orbits)).

Status in November 2026: everything measured meets them, over the span each orbit is fitted to: the planets, Pluto, the Moon, the planets' fitted moons, all 64 small bodies (56 of them with [fitted orbits](#small-body-orbits)) and all 105 close encounters. Of the moons of dwarf planets and asteroids, the six fitted ones and Menoetius meet the targets; Xiangliu, Skamandrios and Queta, and S/2025 U 1 (not in Horizons), have no independent ephemeris to measure them against ([Moons of dwarf planets and asteroids](#moons-of-dwarf-planets-and-asteroids-10)).

### Error and drift over time

Each orbit model is accurate in its best period and drifts away from it. Measured in November 2026 with the app's own code, against JPL Horizons positions from 1800 to 2050 AD, on the dates each section describes, and the JPL [Small-Body Database close-approach data](https://ssd-api.jpl.nasa.gov/doc/cad.html); where a figure is taken from a source rather than measured, the table says so.

Small bodies were measured as described under [Small-body orbits](#small-body-orbits).

| Objects | Model | Best period | Error there | Away from it |
|---|---|---|---|---|
| Planets and Pluto | Standish and Williams's Keplerian elements (JPL SSD), Table 1 | 1800–2050 AD | within 12.3′ seen from the Sun (Saturn; Uranus 2.0′, Neptune and Pluto 1′) | Table 2 outside: within 26′ from 1000 to 3000 AD (Saturn), instead of up to 5.5° with Table 1 alone |
| The Moon | Lunar theory of Meeus, ch. 47 | 1800–2050 AD | within 0.016° (at most 103 km, 2 minutes) | slowly grows; not measured outside this range |
| Planets' moons, one orbit (113) | Fitted to JPL Horizons ([Moon orbits](#moon-orbits)) | 1800–2050 AD | typically 1.5° (all fitted moons), distance 1.6% | carried on at the speed they have at the edge (Phobos goes on speeding up, as tides make it); a test 150 years beyond, with the fitted drift in speed carried on, gave about 0.5° (Io 0.06°, Titan 0.16°) |
| Planets' moons, time windows (345) | Fitted to JPL Horizons | 1800–2050 AD | as above | orbit size, shape and direction stay right; the position along the orbit is meaningless within a few decades |
| S/2025 U 1 | JPL mean elements, 2025 epoch | near 2025 | not measured | drifts |
| Moons of dwarf planets and asteroids, fitted (6) | Fitted to JPL Horizons or Proudfoot et al. 2024 | 2000–2029 (Haumea's: 2005–2035; Dimorphos: 2001–2027) | typically 0.004–1.5° | carried on from their position and velocity at the edge, easing within one orbit to the average of the half of the span nearest that end (Dimorphos: its orbit before or after the DART impact); the card says *Estimated position* |
| Moons of dwarf planets and asteroids, published orbits (4) | Two-body orbit from the paper (Menoetius: from Horizons) | near the paper's epoch | Menoetius within 2.3° of Horizons; the others not measurable | phases drift with the published period's uncertainty |
| Dwarf planets, asteroids, centaurs and comets (56) | Fitted to JPL Horizons in time windows ([Small-body orbits](#small-body-orbits)) | 1800–2050 AD | within 1° or 1 day on every date; typically within 0.25°; close encounters within 3 hours | the nearest window is extended (not measured) |
| Eris, Haumea, Makemake, Gonggong, Sedna and three long-period comets | One two-body orbit from the SBDB | 1800–2050 AD | within 1° (Haumea at most 0.97°) | slow drift |

**Encounters that change an orbit, 1800–2050 AD** (JPL's figures). Found from each small body's orbit history in JPL Horizons (a sudden change in its orbit, with a planet nearby), so they are ranked by their effect, not only by distance. A planet's *Hill sphere* is the region where its gravity outweighs the Sun's.

| Kind | Encounters |
|---|---|
| Strong flybys, well inside a planet's Hill sphere | **81P/Wild 2** passed Jupiter at 989,000 km on 10 Sep 1974 (period 49 → 6.1 yr, perihelion 4.96 → 1.47 AU); **67P/Churyumov-Gerasimenko** passed Jupiter at 7.7 million km on 4 Feb 1959 (period 9.0 → 6.5 yr, perihelion 2.74 → 1.28 AU, inclination 23° → 7°); **Apophis** passes Earth at 38,000 km on 13 Apr 2029 (period 0.886 → 1.159 yr) and the Moon at 96,000 km the next day; **103P/Hartley 2** passed Jupiter at 12.9 million km on 28 Apr 1971 (period 7.9 → 6.1 yr, perihelion 1.60 → 0.90 AU, inclination 17° → 8°), after a pass at 24 million km on 27 Aug 1947 (period 9.9 → 7.9 yr); **1998 KY26** passed Earth at 0.8–1.3 million km in 1904, 1959 and 1998 (each changes its period by 0.7–2%) |
| Distant passes by Jupiter that still change the orbit | **Hale-Bopp** at 0.77 AU on 5 Apr 1996 (period about 4,260 → 2,400 yr); **9P/Tempel 1** at 0.36–0.91 AU in 1870, 1881, 1941, 1953, 2024 and 2036 (each shifts its period by 0.3–0.7 yr; after 1881 it was lost until 1967); **67P** at 0.37–0.93 AU in 1840, 1876, 1923 and 2018; **26P/Grigg-Skjellerup** at 0.17–0.33 AU in 1905, 1964 and 2047 (inclination 8° → 18° in 1905; period 4.9 → 5.1 yr in 1964 and 5.3 → 5.6 yr in 2047); **21P/Giacobini-Zinner** in 1898 (period 6.9 → 6.5 yr), 1969 and 2029 (0.36 AU, period 6.5 → 6.7 yr); **2003 EH1** at 0.28 AU in 1972 (period 5.48 → 5.63 yr, perihelion 1.11 → 1.24 AU) and 0.52 AU in 1901; **19P/Borrelly** at 0.44–0.61 AU in 1936, 1972 and 2019; **8P/Tuttle** at about 0.8 AU in 1901 and 1995 (period changes of about 0.15 yr) |
| Passes through the planetary region (the sum of many planets' pulls) | **NEOWISE** in 2020 (period 4,480 → 6,800 yr); **1P/Halley** in 1835, 1910 and 1986 (period 76.7 → 74.5 → 75.9 → 75.5 yr); **109P/Swift-Tuttle** in 1862 and 1992 (125 → 130 → 134 yr); **55P/Tempel-Tuttle** (about 0.4 yr per pass) |
| Weak passes by Earth (1–3 Hill radii; each changes the orbit by less than 1%) | Apophis 1823, 1866, 1907, 1998; Itokawa 1858, 1905, 2004; Bennu 1911, 1970, 1999; Toutatis 2004 (1.56 million km; period 3.98 → 4.01 yr) and 1992; and Chiron passed Saturn at 1.9 AU in 1899 (about 1%) |
| None that matter | between two small bodies (the closest pair, Bennu and Itokawa, pass about 1.75 million km apart; even Vesta changes 67P's speed by only about 1 mm/s); the main-belt asteroids, Jupiter trojans, Kuiper belt objects, Sedna and Chariklo; and between planets or moons. A small body's pull on a planet is always negligible |

**How the app shows them** (closest distance from the planet's centre, and its time). Every one of the 105 close encounters happens in the app; a selection:

| Encounter | JPL | App |
|---|---|---|
| Apophis – Earth, 13 Apr 2029 | 38,011 km | 38,026 km, 2 min late |
| Apophis – Moon, 14 Apr 2029 | 95,969 km | 95,914 km, same minute |
| 81P/Wild 2 – Jupiter, 10 Sep 1974 | 989,358 km | 989,001 km, 31 min early |
| 67P/Churyumov-Gerasimenko – Jupiter, 4 Feb 1959 | 7.71 million km | 7.70 million km, 34 min early |
| 103P/Hartley 2 – Jupiter, 28 Apr 1971 | 12.80 million km | 12.80 million km, 31 min early |
| 1998 KY26 – Earth, 8 Jun 1998 | 806,146 km | 806,351 km, 1 min early |
| Toutatis – Earth, 29 Sep 2004 | 1.55 million km | 1.55 million km, same minute |
| Bennu – Earth, 22 Sep 1999 | 2.20 million km | 2.19 million km, 3 min late |
| P/1999 J6 (SOHO) – Earth, 12 Jun 1999 | 1.79 million km | 1.79 million km, same minute |
| Itokawa – Mars, 24 May 1906 | 2.94 million km | 2.94 million km, same minute |
| 26P/Grigg-Skjellerup – Jupiter, 17 Mar 1964 | 49.08 million km | 49.08 million km, 60 min late |

Before Release 4 most of these did not happen in the app, or came months or years off: Apophis passed the Earth at 194,000 km, 81P/Wild 2 never came within 36 million km of Jupiter. The measurements of those single orbits are in the documentation of Release 3 (tag `v3`).

**Date range.** The app covers 1000 to 3000 AD ([the time bar](interface.md#the-time-bar)). **Outside 1800–2050 AD, positions are estimates:** that is the range the fits to JPL Horizons cover for most bodies, and the range of the planets' Table 1. A few fits cover less, and their positions are estimates outside their own range too ([Accuracy targets](#accuracy-targets)). Outside 1800–2050 AD the planets switch to Standish and Williams's Table 2 (blended in over the first 30 years), within 0.5° up to 1000 and 3000 AD ([Planets](#planets)); the moons fitted with one orbit keep it, at the speed they have at the edge of their fit, the small bodies keep the orbit of their nearest window, and the moons fitted in windows carry on from their motion at the edge and ease to an average orbit ([Moon orbits](#moon-orbits)). Their errors grow further from the range, and the time bar then shows *Estimated positions*. The limits are `JD_MIN` and `JD_MAX` in `index.html`. Estimated positions outside 1800–2050 AD are a [limitation of the model](#limitations-of-the-model).

## Known issues

Things that are wrong compared with official NASA, JPL or IAU data. Every issue found in the November 2026 check of every value has been fixed, each checked against JPL Horizons, the IAU or the mission's own data before it replaced the old value. Deliberate simplifications and gaps in the published data are listed under [Limitations of the model](#limitations-of-the-model). Found since: none at the moment.

## Limitations of the model

Simplifications kept on purpose. They are listed so you know what the app does and does not show.

- **Visual aids not to scale:** the fixed-size dots and labels, the Sun's glow, comet tails, exaggerated ring opacity and computer-generated lumpy shapes. Each is described in [What is not to scale](interface.md#what-is-not-to-scale).
- **Placeholders:** bodies with no published radius get a placeholder size, marked *est.*; fourteen small bodies with no published rotation period we could verify spin at an illustrative 12 hours ([notes on sizes and rotation](catalogue/small-bodies.md#notes-on-sizes-and-rotation)).
- **Orbit models are simple, so precision depends on the date and the body** (see [Accuracy](#accuracy)):
  - planets and Pluto use Standish and Williams's Keplerian elements: Table 1 over 1800–2050 AD and Table 2 outside, within 0.5° of JPL Horizons from 1000 to 3000 AD; outside 1800–2050 AD the time bar shows *Estimated positions*;
  - the Moon uses a shortened lunar theory (Meeus, ch. 47), within 0.02° from 1800 to 2050 AD;
  - small bodies follow orbits fitted to JPL Horizons in time windows over 1800–2050 AD ([Small-body orbits](#small-body-orbits)), within 1° or 1 day of JPL on every date; outside that range, and Bennu before 1901, their positions are estimates. Eight distant bodies keep one SBDB orbit, which stays within 1° over the range. Within a few hours of a close flyby a body's path is drawn as a series of short orbits around the Sun, within 0.05° of its true direction as seen from the planet;
  - planetary moons are fitted to JPL Horizons over 1800–2050 AD; outside that range, and outside the shorter range Horizons covers for 24 of them, their positions are estimates, and S/2025 U 1, not yet in Horizons, uses JPL's mean elements ([Moon orbits](#moon-orbits));
  - two irregular moons keep a visible bend in their path, and so in their trail, where two of their fitted time windows meet ([Moon orbits](#moon-orbits)). Neighbouring windows are blended, which removes the jumps and the sharp turns elsewhere (S/2023 S 18's in 2007 and S/2020 S 38's in 2027 with a longer blend), but these two moons' windows disagree too much on the direction of motion for the blend to hide it. A 250-year trail held on the parent planet shows: S/2023 S 38 (Saturn) about 24° in 1825; Neso (Neptune) about 8° in 2050, where its last window covers only 2050 (merging that window into the one before would remove the bend, but would put Neso's estimated positions after 2050 much further off). Where windows meet, no other moon turns by more than about 4.5°. The positions themselves stay within these moons' usual accuracy;
  - four irregular moons on very elongated orbits turn sharply at each closest approach to their planet, as the real moons do; this is not a fault of the model: S/2023 S 38 (Saturn, eccentricity about 0.9) up to about 57°, Margaret (Uranus) about 22° in 2032, Psamathe (Neptune) about 9° in 1814 and S/2023 S 33 (Saturn) about 6° in 1999;
  - six moons of dwarf planets and asteroids are fitted to JPL Horizons or to Proudfoot et al. 2024, which cover only about 2000–2035, so outside that range their positions are estimates; the other four follow their published orbits, and Xiangliu's orientation is uncertain. Skamandrios's period is known to ±0.0003 days, so its phase may be about 90° off by 2026, and Queta's about 8°.
- **Pluto's four smaller moons** (Styx, Nix, Kerberos and Hydra) are placed relative to Pluto's moving centre in the app. In reality, they orbit the Pluto–Charon barycentre. [NASA New Horizons](https://science.nasa.gov/blogs/new-horizons/2015/10/05/plutos-small-moons-nix-and-hydra/)
- **Objects left out:** moons without a verifiable published orbit, such as Makemake's moon, Ida's moon Dactyl and Polymele's moon Shaun, and others listed in [What's not included](#whats-not-included). The main asteroid belt, Hildas, Jupiter and Neptune trojans and Kuiper belt are statistical clouds, not catalogued objects ([Belts](#belts)).
- **Surfaces:** bodies with no spacecraft map get a painted texture. The Earth's clouds are a fixed 2001 snapshot, its city lights are those of 2012 for every date from 1950, and a random cloud pattern dims them at night ([Earth's night side](interface.md#earths-night-side)). Some maps have gaps or filler from their sources: Solar System Scope fills gaps with invented terrain; Voyager 2 saw only part of Uranus's moons and Triton, and the app paints the rest (and Callisto's small unmapped area); about a third of Deimos's map and parts of Europa's and Ganymede's are filler from their map makers; cloud maps (Venus, the giant planets) are snapshots, and Neptune's shows a dark spot that is now gone. See [Surface maps](#surface-maps).
- **One fixed rotation period per body:** comets' spins change at each pass near the Sun. 67P/Churyumov-Gerasimenko spins at its most recent measured period, 12.055 h (2016), which has probably changed since its 2021 perihelion, so its spin is only approximate at most dates ([notes on sizes and rotation](catalogue/small-bodies.md#notes-on-sizes-and-rotation)).
- **Random spin axes for thirty-four small bodies:** those with no published pole the app can use, listed under [Dwarf planets, candidates, asteroids, centaurs and comets](#dwarf-planets-candidates-asteroids-centaurs-and-comets-64-plus-pluto). Their spin axes are random, for display only.
- **Which side faces you is not set for every body:** Vesta, 67P/Churyumov-Gerasimenko and bodies without IAU rotational elements spin from an arbitrary starting angle, the small moons are plain shapes that do not turn, and tidally locked moons face their planet within a few degrees (Mimas within about 20°); see [Which side faces you](#which-side-faces-you).
- **One shared pole:** Uranus's five moons use Uranus's pole; their own IAU poles differ by about 0.1°.
- **Fixed spin poles for Triton and Iapetus:** both use their IAU 2015 pole at J2000, although the real poles move. Triton's circles Neptune's pole about every 690 years, so the app's axis is about 5° off in 2026 and up to about 46° off at the ends of the time bar (1000 and 3000). Iapetus's drifts more slowly: about 0.4° off in 2026, 12° in 1000 and 17° in 3000. See [Orientation](#orientation).
- **The sky:** star proper motion and precession are not modelled, and the sky is drawn as a backdrop at infinite distance, so its directions are true but distances are not shown ([The sky](#the-sky-beyond-the-solar-system)).

This is an educational model. For precise ephemerides, query [JPL Horizons](https://ssd.jpl.nasa.gov/horizons/), which uses full numerical integrations (DE440 and satellite ephemerides).

## Further reading on reference frames

- Galileo Galilei (1632), *Dialogue Concerning the Two Chief World Systems*, Second Day (the ship thought experiment, the origin of Galilean relativity).
- NASA Science, *Solar System overview*: <https://science.nasa.gov/solar-system/>
- JPL, *Basics of Space Flight*, Chapter 2 "Reference Systems": <https://science.nasa.gov/learn/basics-of-space-flight/chapter2-1/>
