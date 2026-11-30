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
