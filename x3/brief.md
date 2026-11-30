# x3: Stage B experiment, 3D globe (2026-11-30)

**Question:** does a real 3D globe (three.js) read better than the painted 2D globe in `ic` shot 1b, at an acceptable cost,
without breaking determinism? Origin: a YouTube tutorial on 3D code-animated Shorts (Three.js + Remotion); only the 3D-for-one-prop
idea was taken (Remotion, the tutorial's plugin and ElevenLabs were rejected: duplicate pipeline, untrusted code, paid voice).

**What was built**
- `engine/vendor/three.min.js` (three.js r159, MIT) and `engine/vendor/ne110_land.js` (Natural Earth 1:110m land, public domain),
  opt-in per episode via `"vendor": ["three","ne110"]` in `episode.json` (`engine/make.sh`). Other episodes build exactly as before.
- `engine/toon/16_globe3d.js`: `globe3d(ctx,{cx,cy,r,lon,lat})` inside `paint()` renders the sphere (toon palette, ink coastlines,
  graticule, gold dashed equator, ink rim) into the painted layer; `globe3dAt(o,lon,lat)` gives the screen point + front/back for SVG
  labels, route dots and markers (pure maths, same projection).
- `x3/` = a copy of `ic` with only `sh1b` replaced: real lon/lat route (Boston, round the Cape, south of Ceylon, up the Bay of Bengal
  to Calcutta), the globe turns from the Atlantic to the Indian Ocean with the ship. Test clip: `TEST-3D-globe-opening.mp4` (0-8.1 s,
  audio from the final `ic` mix), comparison sheet `TEST-3D-globe-compare.png` (top: current painted globe, bottom: 3D).

**Measured**
- `verify.js x3`: PASS; paint deterministic on one page and across two browsers (60 sampled frames), plus 5 globe frames checked
  pixel-identical across two browsers (md5 of the paint canvas). Renderer: WebGL2 on llvmpipe (software) in headless Chromium.
- Cost: `renderAt` 59-87 ms on globe frames (painted globe ~30 ms); paint p95 for the film 65.8 ms (ic: 30.8). The 243-frame opening
  rendered in 79 s with 1 worker. Bundle +725 KB (only in opted-in episodes).

**Judgement (Claude)**
- Better: real coastlines (India, Ceylon, the Cape and the Bay of Bengal are recognisable, which matters for the India audience), the
  route follows real geography, the turning globe adds motion.
- Worse: a sphere shows one hemisphere, and Boston and Calcutta are ~159 deg of longitude apart, so the payoff frame ("to India") can no
  longer show the whole route at once; the painted globe cheats and shows both. Possible fixes: pull back and tilt so the route bends
  over the limb, or end on a flat map (same coastlines, equirectangular) for the full route.
- Not tested: a full-film export with 3D (only the opening), other 3D props (ship, ice block), any GPU other than llvmpipe.

**Decision (Farrukh, 2026-11-30): keep the 3D globe for future map shots.** `ic` itself stays as published (painted globe).
For a route whose ends are more than ~150 deg apart, plan the payoff frame (pull back/tilt, or a flat-map ending) in Stage A.
