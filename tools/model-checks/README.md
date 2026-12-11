# Model checks

These scripts run the app's own orbit code from `index.html` in Node, without a browser, and check that it stays well behaved over the whole date range (1000–3000 AD, and the 250 years before it that the longest trails reach back to). They look for the kind of fault that only shows on some bodies at some dates: a value that is not a number, a trail sample in the wrong place, or an orbit whose speed runs away far from the span it was fitted to.

| Script | What it checks |
|---|---|
| `positions.js` | Every body's position is a finite number at 301 dates, from 250 years before the range (its longest trail) to its end, and every orbit outline at 61 dates across the range. |
| `eccentric.js` | For every eccentric trail (comets, eccentric moons and asteroids, e ≥ 0.3), the sample spacing is finite and increases with time over everything the trail reaches. At full and lowest detail, both trail-sampling speeds, a 30-year and a 250-year trail, and three dates. |
| `rebuild.js` | The app's own rebuild of every eccentric trail (after a jump in date, or a new trail), at the default trail lengths, at "1 day / s" and "1 year / s", on four dates: every sample's time, turned back from its spacing (`invU`), is finite, in order and in its place. |
| `edges.js` | Outside the span each orbit was fitted to, positions are estimates, but they must look believable and join the fitted span smoothly. It checks every body for a jump or a sudden change of velocity wherever the model changes (each fit's edges, the end of a moon's easing past them, the planets' change of table and the ends of its blend), and for a jump of its orbit's outline there, and, at dates outside 1800–2050 (more closely across each moon's easing), that the body keeps moving the same way along its orbit, that its orbit's size, eccentricity and angular momentum stay within what it shows in 1800–2050, and that it goes no more than 15% farther from its planet (or the Sun) than its orbits reach there. For a moon fitted in 3 windows or more, its first and last windows are left out of what counts as usual, as they can hold orbits far from its usual one. A window elsewhere that holds such an orbit is drawn by the app with the moon's average size ([Moon orbits](../../docs/sources.md#moon-orbits)), so it does not count either. |

`app.js` loads the app's code for the others. It takes parts of the script in `index.html` between fixed markers, listed at its top. If that code is reorganised, keep the markers or update the list.

## When to run them

After changing how positions are computed (`helio`, `ell`, `moonOrbit`, `fitHalves`, the planets' tables), how orbits are extended beyond their fits, how trails are sampled (`warpU`, `invU`, `periCover`, `syncTrail`), how orbit outlines are computed (`orbParts`, `orbPt`), or the orbit data in `data/`.

## How to run them

You need Node.js 18 or later; nothing to install. Run them from this folder:

```bash
cd tools/model-checks
```

```bash
node positions.js
```

```bash
node edges.js
```

`eccentric.js` and `rebuild.js` take longer: a few minutes each, run 8 at a time on 8 cores (they search far back and forward for each body's perihelia). Each takes an optional slice of the list of eccentric bodies, `from to`, so they can run in parallel. For example, on 8 cores:

```bash
for i in 0 1 2 3 4 5 6 7; do echo "$((i*24)) $(((i+1)*24))"; done | xargs -P 8 -L 1 node eccentric.js
```

```bash
for i in 0 1 2 3 4 5 6 7; do echo "$((i*24)) $(((i+1)*24))"; done | xargs -P 8 -L 1 node rebuild.js
```

`positions.js` and `edges.js` take the same kind of slice of the list of all bodies.

To check another copy of the repository, set `SSE_REPO` to its folder:

```bash
SSE_REPO=/path/to/other/checkout node positions.js
```

## Reading the output

Each script prints one line per problem it finds (the body, the setting and the date) and a summary line at the end. Its exit code is 0 when there is nothing to report and 1 otherwise, so the scripts can be chained or used in a script.
