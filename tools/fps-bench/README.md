# FPS benchmark

These scripts measure how much work busy scenes (every moon, every trail) take to draw, and check that a change leaves the picture as it was:

- **`bench.js`** measures one scene: frame time, draw calls, triangles, line points and bytes uploaded to the GPU per frame.
- **`same.js`** checks that two versions of `index.html` draw the same picture.

They came with Release 4.1's drawing improvements, phase 1 of the FPS plan below, in three parts:

1. **Orbit trails send the GPU only the points that changed**, instead of their whole buffer every frame.
2. **Small moons use a low-poly mesh** while they are small on screen.
3. **An on-screen `?perf` readout** of frame time, draw calls, triangles and GPU uploads ([Performance readout](../../docs/interface.md#performance-readout)).

> [!NOTE]
> The work per frame (draw calls, triangles, bytes uploaded) has been measured on one real GPU (Intel Iris Xe, in Chrome). Frame rates have not yet been measured on a real GPU: the steps below show how.

## What changed in `index.html`

### 1. Trails upload only what changed

Only `trailDraw()` changed (search for `// straight lines. Only what changed goes to the GPU`).

Before, every trail set `needsUpdate` on its whole position buffer every frame, even with time paused and the camera still. In a scene with all moons and all trails, that meant about **8.6 MB sent to the GPU per frame while nothing moved**.

Now each trail sends:
- **its whole buffer** only when it was rewritten (a new trail, a resize, a jump in date) or shifted by new samples;
- **only its last point** (the body itself, 3 values in each of the two precision buffers) when only the body moved;
- **nothing** when nothing moved.

The near-camera curve mode, which rebuilds the trail every frame, is unchanged. So are the colour buffer and the other lines (orbit outlines, belts, markers).

**Assumption to keep in mind:** `updateTrail()` runs only for trails drawn in the same frame, so each upload requested is made before the next request can overwrite it. That holds today, because small-moon trails are updated only when shown, and major-body trails only when the body is visible. A future change that updates hidden trails would need a "whole upload pending" flag.

### 2. A low-poly mesh for small moons

Search for `SMALL_HI_PX`. The small moons (every moon drawn as a plain lumpy shape) were one instanced mesh of 1,512 triangles each, so about 300 of them around Saturn made most of the scene's triangles, nearly all of them on moons far smaller than a pixel. They are now two instanced meshes of the same shape:

- the full 1,512-triangle version for a moon whose radius on screen is over 8 pixels (`SMALL_HI_PX`);
- a 100-triangle version of the same lumpy surface (the same `potato()` with 10 segments instead of 36) for the rest. Below 8 pixels its outline stays within half a pixel of the full one.

Each moon's size on screen is worked out every frame from the camera's distance. A moon switches back to the low-poly version only below 85% of the threshold, so one at the threshold doesn't flicker between the two. As before, a mesh's instance data goes to the GPU only when a moon moves or a slot changes.

### 3. The `?perf` readout

Add `?perf` to the address (<http://localhost:8765/?perf>). A small panel at the top of the screen then shows, updated four times a second:

- the frame rate and frame time (median and 95th percentile of the last 120 frames);
- the app's own JS and GL-submit times (`__sse.PERF`);
- per frame: draw calls, triangles, and the bytes and calls sent to GPU buffers.

The counts cover both render passes (the sky, then the solar system). Without `?perf` nothing changes: no panel, and three.js counts as before. Search for `PERF_HUD`.

## Results so far

### Real GPU: Intel Iris Xe, Chrome on Windows (work per frame)

Measured on 4 December 2026 with the heavy scene: **Show everything**, every trail group on (minor moons 1 year, the rest 30 years), Saturn held still, at "1 day / s" and then paused. Before is commit `b4b2898`, the last one without these changes; after is the version with them. Both were counted the same way: a counter injected into each page wrapped the WebGL draw and buffer-upload calls, over 10 frames.

| Per frame | Before, running | After, running | Before, paused | After, paused |
|---|---:|---:|---:|---:|
| GPU upload | 10.35 MB in 793 calls | **2.77 MB** in 778 calls | 9.74 MB in 750 calls | **0.014 MB** in 14 calls |
| Triangles | 578 k | **175 k** | 578 k | **175 k** |
| Draw calls | 466 | 456 | 464 | 456 |
| Line points | 377 k | 375 k | 377 k | 375 k |

- **Frame rates were not measured:** the Chrome window was not in front, so Chrome drew only about 1.5 frames a second. The app's JS and GL times are not comparable at that rate either. Open the two versions yourself, with the window in front, to compare frame rates (see *Compare with the version before the change* below, and `?perf`).
- **The picture:** the paused scene looked the same in both versions. Up close, a small moon switches to the full mesh: flying to Ymir and zooming to 150 km added exactly 1,412 triangles, the difference between the two meshes, and it looked smooth.
- **`?perf` checked:** in the paused scene its readout (480 draw calls, 213.1 k triangles, 0.016 MB in 16 calls) matched the injected counter exactly.

### Software GPU (headless Chromium, part 1 only)

These numbers come from a headless Chromium with SwiftShader at 1280×720. The "1 week / s" speed makes each slow software frame advance about as far as a 60 fps frame at the default "1 month / s".

| Scene (`bench.js` scenario) | GPU upload per frame, before → after | App GL submit time, before → after |
|---|---|---|
| `saturn-paused`: everything shown, all trails, Saturn held still, time paused | **8.64 MB → 0.02 MB** | 5.2 → 1.7 ms |
| `saturn-center`, the same with time running, `--speed 4` | 11.6 MB → 6.8 MB | 7.0 → 4.7 ms |
| `everything`, `--speed 4` | 5.9 MB → 2.3 MB | 2.7 → 1.8 ms |

- **Pixels:** the pixel check found 0 differing pixels between the two versions, both paused and after a nudge of the date.
- **From an early prototype:** these figures come from a first version of part 1. The released code also fixes an edge case in it (a full rewrite in the same frame as a shift would have shifted the trail twice). The real-GPU figures above are from the released code.
- **Remaining uploads** while time runs come from trails that gain new samples and shift. The plan's phase 2 (ring-buffer trails) removes those.
- **Not changed yet:** JS time per frame stays about the same, around 15 ms in the heaviest scene on that machine. Most of it goes on computing trail positions and on the roughly 430 draw calls.

## 1. Run the app

You need Python 3 (or any static file server) and a browser. You don't need Node. From the repository root:

```bash
python3 -m http.server 8765
```

Open <http://localhost:8765/>, or <http://localhost:8765/?perf> for the on-screen readout. The app has to be served over HTTP; opening `index.html` as a file won't load its data.

For the before-and-after comparisons below, keep a copy of `index.html` from before these changes:

```bash
git show b4b2898:index.html > /tmp/index-before.html
```

### Try the heavy scene by hand

1. **Show** → **Show everything**.
2. **Trails** → set **Minor moons** to **1 year**. The other rows keep their defaults.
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

### Compare with the version before the change

Check out the version before these changes into a second folder:

```bash
git worktree add --detach ../sse-before b4b2898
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

To run the version before the change, point `--html` at the copy saved in step 1. The server keeps serving the same data and textures, which these changes don't touch.

```bash
node bench.js saturn-center --headed --html /tmp/index-before.html
```

### Scenarios

Run `node bench.js` with no arguments for this list.

| Scenario | Scene |
|---|---|
| `default` | App start: the Sun held still, the default groups |
| `everything` | **Show everything**: all moons, small bodies and belts |
| `all-trails` | Everything, with every trail group on (minor moons 1 year, the rest 30 years) |
| `earth-trails` | All trails, the Earth held still; trails loop, so they need more points |
| `saturn-center` | All trails, Saturn held still: about 300 moon trails at once, the heaviest scene |
| `saturn-paused` | As `saturn-center`, then time paused. Before the change it still uploads ~8.6 MB a frame; after, almost nothing |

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
| `gpuUploadMBperFrame`, `gpuUploadCallsPerFrame` | Bytes and calls sent to GPU buffers each frame. **This is what the change reduces.** |
| `drawCalls`, `triangles` | three.js counts for the main scene (the star background is a separate pass). |
| `linesDrawn`, `linePoints`, `points` | Visible trails and outlines and their points; belt and marker dots. |

### A suggested comparison

For each of `saturn-paused`, `saturn-center` and `everything`, run before and after, with `--headed` and the same speed. Run each pair twice, because frame times vary between runs.

Expect `gpuUploadMBperFrame` to drop roughly as in the table above. On a real GPU, `fps` should rise most in `saturn-paused` and `saturn-center`. If it doesn't, the bottleneck on that machine is elsewhere, and `--profile` shows where.

## 3. Check the picture is unchanged with `same.js`

`same.js` draws the heavy scene (everything shown, all trails, Saturn held still) with each version at a fixed date (21 Nov 2025):
- once with time paused;
- once after moving the date by 0.0004 days, so only each trail's last point moves, which is the case the change handles.

It then compares the screenshots. Run it from `tools/fps-bench`, with the server running:

```bash
node same.js /tmp/index-before.html ../../index.html --headed
```

You want `identical` on both lines. Exit code 0 means identical, and 2 means some pixels differ. The screenshots are written to `tools/fps-bench/same-out/`.

Against a version before part 2, expect a few pixels to differ at the edges of small moons under 8 pixels in radius, where the low-poly outline differs from the full one by less than half a pixel. Look at the screenshots: anything beyond that is a real difference.

## Next steps (the rest of the plan)

**Phase 2**
- **Ring-buffer trails**, so shifting no longer re-sends whole buffers.
- **Belt dots solved in the shader.**
- **Fewer trail points** for orbits that are small on screen.

**Phase 3**
- **Lower resolution automatically** on slow frames.
- **No re-drawing while paused** with the camera still.
