# x4: Stage B benchmark, acting + light + motion blur (2026-11-30)

**Question:** do overlapping action, springs, squash, rim light and motion blur make a visible jump on one real shot, at what cost?
**Shot:** ic shot 3 (15.0-21.35 s: "Packed with no gaps, they acted like one giant block. Less surface... slower melting."), rebuilt in
this copy of ic; `ic` itself is unchanged (verify: 0 frames changed).

**Built**
- `engine/toon/22_acting.js` (shared, inert unless called): `act()` overlapping action (body leads, head +0.05 s, arms +0.07-0.1 s
  and looser, each on a damped spring, anticipation before the move), `spring()`, `wobble()`, `squash()`, `reachW()` (world point ->
  hand target), `lit()` (rim light on the light side + soft core shadow, SVG filter).
- `engine/tools/export.js`: `MBLUR=n` motion blur, n renders over a 180-degree shutter averaged by ffmpeg (tmix), samples clamped
  to the current shot so nothing blends across a cut. `SHUTTER` changes the shutter (default 0.5 frame).
- x4 shot 3: 3a restaged (block 0 in place; blocks 1 and 2 lowered on a rope, land with a squash, the worker grabs, winds up and
  shoves; a big shove then a small nudge for rhythm; camera kick on each slam; foley re-timed: soft landing + slam per block).
  3b: blocks close on a spring and bump, the stack squashes once, worker's awe on act(). 3c: shock recoil and smug lean on act().
  Rim light on every figure.

**Measured:** `verify.js x4` PASS (deterministic, 0 reach misses; paint p95 37 ms). Motion blur x6: 192 frames in 273 s on 2 workers =
**2.84 s/frame/worker, 7.2x** the normal 0.396. A whole 53 s episode with blur everywhere would take ~37 min.
**Deliverables (not in git):** `TEST-acting-before-after.mp4` (side by side, 6.4 s), `TEST-acting-shot3-full.mp4` (after, full size).

**Judgement (Claude):** a real improvement in weight and timing (the shove reads as effort, blocks land with weight, reactions settle
instead of stopping dead, blur sells speed), but not yet a "woah": the characters' drawing is unchanged (uniform lines, simple
silhouettes) and the sets are still flat boxes. Captions blur for a frame when they pop in.
**Next, in order:** 1) adaptive blur (only frames whose draft motion is high; captions drawn unblurred), 2) brush-line limbs
(tapered strokes) in the rig, 3) stronger staging (closer camera, depth layers) for hero shots, 4) a pose editor page.

## Round 2 (2026-11-30): adaptive blur + brush lines
- **Adaptive blur** (`MBLUR=auto`): `motion.js` now writes `out/motion_map.json` (per-frame motion from the draft); export.js gives a
  frame 1, 3 or 6 samples (thresholds `MB_LO` 30 / `MB_HI` 70; frames at a cut get none). Captions and overlays are drawn at the frame
  time (`renderAt(t,tCap)`), so text never smears. Shot 3: 376 renders for 192 frames = **1.96 per frame** (3a 2.88, 3c 1.04);
  wall 136 s vs 273 s for uniform x6. Expect roughly 1.3-2x normal render time on a full episode, depending on how much moves.
- **Brush lines** (`BRUSH_EP=1` in meta.js, opt-in): `hoseBrush()` in 20_rig.js draws every limb's ink as a filled stroke, heavier on the
  side away from the light (`BRUSH_LIGHT_EP`), lighter on the lit side, swelling mid-limb. `lit(...,{ink:3.5})` adds a weighted
  silhouette (ink offset to the shadow side). Together with the rim light the figures read as inked, not vector.
- Gates: `verify.js x4` PASS (deterministic, 0 reach misses), `motion.js x4` PASS. `ic` and `mo` rebuilt: VERIFY PASS, ic 0 frames
  changed (all new features are opt-in).
- Deliverables (not in git): `TEST-polish-before-after.mp4`, `TEST-polish-shot3-full.mp4`.
- Still to do for "polished": torso/clothes outlines are uniform inside the silhouette (only the outer edge is weighted); heads keep
  the 5.5 px ring; sets (blocks, hold) have no brush or light treatment yet.

## Round 3 (2026-11-30): the world gets the same treatment, one switch
- **`POLISH_EP=1`** (meta.js) replaces BRUSH_EP: every `toon()` figure automatically goes through `polish()` (22_acting.js): rim light,
  core shadow, weighted silhouette, **weighted interior lines** (every dark line is copied 1.6 px x scale toward the shadow side, on
  top, so seams, faces, caps and props thicken on one side like a brush) and a soft **wall shadow**. Props: `polish(svg,'prop')`.
  The shot sets the light once with `setLight({lx,ly,rim,wall:[dist,blur,opacity]|null})`; `finish()` resets it each frame.
  `toon(...,{flat:1})` opts a figure out (e.g. tiny crowd figures).
- **Painted depth** (x4 `holdDepth`, `fgPost`): a light pool under the lantern, a visible lantern beam, a dark soft-focus post in
  front of the camera at the frame edge. To move into the kit once a second set (deck, office) needs the same.
- Gates: x4 verify PASS (reach 0, paint p95 31.7 ms) + motion PASS; ic VERIFY PASS with 0 frames changed; mo VERIFY PASS.
- Cost: the filters add ~16% (158 s vs 136 s for shot 3 with adaptive blur). Shot 3 at final quality: ~1.65 s/frame/worker = ~4x a
  plain export. Most of that is the blur pipeline sending repeated JPEGs to ffmpeg; averaging the samples before encoding would cut it.
  Estimated full 53 s episode: ~20 min on 2 workers.
- Deliverables (not in git): `TEST-polish2-before-after.mp4`, `TEST-polish2-shot3-full.mp4`.

