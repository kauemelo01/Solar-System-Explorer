# FPS benchmark

These scripts measure how much work busy scenes (every moon, every trail) take to draw, and check that a change to `index.html` leaves the picture as it was:

- **`bench.js`** measures one scene: frame time, draw calls, triangles, line points and bytes uploaded to the GPU per frame.
- **`same.js`** checks that two versions of `index.html` draw the same picture.
- **`resolution.js`** checks the app's resolution steps on slow frames, with made-up frame times, without a browser.

The app's own on-screen readout, `?perf` ([Performance readout](../../docs/interface.md#performance-readout)), shows the same kind of figures while you use it.

## 1. Run the app

You need Python 3 (or any static file server) and a browser. You don't need Node. From the repository root:

```bash
python3 -m http.server 8765
```

Open <http://localhost:8765/>, or <http://localhost:8765/?perf> for the on-screen readout. The app has to be served over HTTP; opening `index.html` as a file won't load its data.

To compare with another version, keep a copy of its `index.html`, replacing `<commit>` with that version's commit:

```bash
git show <commit>:index.html > /tmp/index-before.html
```

### Try the heavy scene by hand

1. **Show** → **Show everything**.
2. **Trails** → set **Major moons** and **Minor moons** to **1 year**, and every other row to **30 years** (the trails of `saturn-center`; the app may have opened with others, such as the Standard View's 3 months).
3. **Reference body** → **Saturn**. Saturn's ~300 moon trails appear, because minor-moon trails are drawn for the system held still.
4. Watch it run, then press **Space** to pause.

### Watch the frame rate

In Chrome, use either of these:
- **DevTools → ⋮ → More tools → Rendering → Frame rendering stats.** This puts an FPS meter on the page.
- **DevTools → Performance:** record a few seconds and look at frame times and the GPU track.

The app also keeps its own smoothed timings. In the DevTools console, type:

```js
__sse.PERF
```

`js` is JS time per frame and `gl` is the time spent submitting the draw calls, both in milliseconds. Or open the app with `?perf` (<http://localhost:8765/?perf>) for an on-screen readout of these, the frame rate, draw calls, triangles and GPU uploads. Keep the window in front: Chrome draws a window that is behind others only about once a second, which makes frame rates meaningless.

While time is paused and the camera is still, the app stops drawing ([Drawing only when needed](../../docs/interface.md#drawing-only-when-needed)): the readout says *Idle*, and an FPS meter shows no new frames. To see a step of the lowered resolution ([Resolution on slow frames](../../docs/interface.md#resolution-on-slow-frames)), set it in the console:

```js
__sse.res.set(3)
```

Steps are 0 (full resolution) to 3 (60%), listed in `__sse.res.steps`; `__sse.res.step` is the current one. The app then adjusts it again as frames allow.

### Compare two versions side by side

Check out the other version into a second folder:

```bash
git worktree add --detach ../sse-before <commit>
```

Serve it on another port, in a second terminal:

```bash
cd ../sse-before && python3 -m http.server 8766
```

Open <http://localhost:8766/> next to <http://localhost:8765/> and repeat the same steps. When you're done, remove the extra folder:

```bash
git worktree remove ../sse-before
```

## 2. Measure with `bench.js`

`bench.js` needs Node.js 18 or later and Playwright with its Chromium. Install them once, in this folder:

```bash
cd tools/fps-bench
```

```bash
npm install --no-save playwright
```

```bash
npx playwright install chromium
```

This creates `tools/fps-bench/node_modules/`, which is only needed for these scripts.

Keep the server from step 1 running on port 8765, then run a scenario from `tools/fps-bench`:

```bash
node bench.js saturn-center --headed
```

`--headed` opens a real window, which uses your real GPU, and gives frame rates that mean something. Without it, headless Chromium may fall back to software rendering.

To run another version, point `--html` at the copy saved in step 1. The server keeps serving the current data and textures.

```bash
node bench.js saturn-center --headed --html /tmp/index-before.html
```

### Scenarios

Run `node bench.js` with no arguments for this list. Both `bench.js` and `same.js` (below) open the app with an empty saved-settings entry, so it starts on its built-in settings rather than the [Standard View](../../docs/presets/README.md#standard-view) that a first start gets. Their scenes are then the same as before first starts opened on that view, and versions from before and after that change can be compared.

| Scenario | Scene |
|---|---|
| `default` | The app's built-in settings: the Sun held still, the default groups |
| `everything` | **Show everything**: all moons, small bodies and belts |
| `all-trails` | Everything, with every trail group on (major and minor moons 1 year, the rest 30 years) |
| `earth-trails` | All trails, the Earth held still; trails loop, so they need more points |
| `saturn-center` | All trails, Saturn held still: about 300 moon trails at once, the heaviest scene |
| `saturn-paused` | As `saturn-center`, then time paused: nothing moves, so after a moment the app stops drawing ([Drawing only when needed](../../docs/interface.md#drawing-only-when-needed)) |

### Options

| Option | Effect |
|---|---|
| `--headed` | Visible window, real GPU. Use this on a desktop. |
| `--speed N` | Index into the app's speed list: 3 = 1 day/s, 4 = 1 week/s, 5 = 1 month/s (the default), 6 = 3 months/s. If your frame rate is well below 60, use 4 so each frame advances about as far as a 60 fps frame at 1 month/s. |
| `--profile` | Also records an 8 s CPU profile. It prints the share of JS time spent inside the app's main functions (`updateTrail`, `render`, `updateField`, …). |
| `--frames N` | Frames to measure (default 120). |
| `--url URL` | Where the repository is served (default `http://localhost:8765/`). |
| `--html FILE` | The `index.html` to test (default: the one in the repository root, `../../index.html`). |
| `--swiftshader` | Software WebGL, for machines or containers without a GPU. Frame rates are then meaningless, but bytes, calls and triangles are still right. |
| `--three FILE` | Serve three.js r128 from a local file, if the CDN (cdnjs) can't be reached. |

### Reading the output

Each run takes about 20–30 s and prints one JSON object.

| Field | Meaning |
|---|---|
| `fps`, `medianFrameMs`, `p95FrameMs` | From 120 frames. Vsync and the frame-rate limit are turned off, so values above 60 show headroom. |
| `appJsMs`, `appGlSubmitMs` | The app's own smoothed timings (`__sse.PERF`): JS work per frame, and time spent in `renderer.render`. |
| `gpuUploadMBperFrame`, `gpuUploadCallsPerFrame` | Bytes and calls sent to GPU buffers each frame. |
| `drawCalls`, `triangles` | three.js counts for the main scene (the star background is a separate pass). |
| `linesDrawn`, `linePoints`, `points` | Visible trails and outlines and their points; belt and marker dots. |

### Comparing two versions

The app lowers its resolution on slow frames ([Resolution on slow frames](../../docs/interface.md#resolution-on-slow-frames)), which would change the work per frame in the middle of a comparison. To compare at a fixed resolution, add `?fullres` to the address: `--url http://localhost:8765/?fullres`.

For each of `saturn-paused`, `saturn-center` and `everything`, run both versions with `--headed` and the same speed. Run each pair twice, because frame times vary between runs. If the frame rate doesn't change where you expect it to, the bottleneck on that machine is elsewhere, and `--profile` shows where.

## 3. Check the picture is unchanged with `same.js`

`same.js` draws the heavy scene (everything shown, all trails, Saturn held still) with each version at a fixed date (21 Nov 2025):
- once with time paused;
- once after moving the date by 0.0004 days, so only each trail's last point moves.

It then compares the screenshots. Run it from `tools/fps-bench`, with the server running:

```bash
node same.js /tmp/index-before.html ../../index.html --headed
```

You want `identical` on both lines. Exit code 0 means identical, and 2 means some pixels differ. The screenshots are written to `tools/fps-bench/same-out/`; look at them to see where any difference is.

## 4. Check the resolution steps with `resolution.js`

`resolution.js` runs the app's resolution code from `index.html` in Node, with made-up frame times, and checks that it behaves as described in [Resolution on slow frames](../../docs/interface.md#resolution-on-slow-frames):

- slow frames step the resolution down to its lowest step, with dots and stars scaled to keep their size on screen;
- fast frames step it back up to full resolution, one step at a time;
- when only a lowered resolution is fast enough, the waits between attempts to step up grow;
- a window that is drawn only once a second changes nothing.

It needs Node.js 18 or later and nothing else. From `tools/fps-bench`:

```bash
node resolution.js
```

Each case prints `ok` or `FAIL` with the steps it took. The exit code is 0 when all pass. To check another copy of `index.html`, give its path: `node resolution.js /path/to/index.html`.
