# x5: Stage B test of the don-film port (2026-12-01)

Not an episode. Proves the parts ported from github.com/ChetasLua/don-film work inside this engine (ENGINE.md, "Ported from don-film").
The narration files in `vo/` are copied from x4 only so the page builds; nothing here is narrated.

| Shot | Time | Shows |
|---|---|---|
| 1 | 0-8.1 | pose gallery: nine `SKEL` library poses on the toon rig (`skelToon`), with idle breathing |
| 2 | 8.1-15 | `SKEL.sprint` (with a flight phase) and `SKEL.walk` |
| 3 | 15-21.4 | a punch exchange from two `SKEL.seq` key lists |
| 4 | 21.4-28.9 | two `FX.strike` + `FX.flash` (one per strike, 2.7 s apart), `FX.smoke` from the hat, on the gouache plate |
| 5 | 28.9-35.2 | `FX.inkBurst` as a transition into a paper card |
| 6 | 35.2-39.2 | leap and land from `SKEL.seq`, `FX.smoke` with the `DUST` palette thrown both ways |
| 7 | 39.2-47.3 | the plate alone with a slow push (`PNT.plate` with parallax) |
| 8 | 47.3-53.1 | everything: sprint, strike, smoke, dust, ink burst |

Plate: `x5/plates/ridge.jpg` = `gouache.py` repaint of `GUIDE()` (flat colours in `src/shots.js`):
`node engine/tools/still.js x5 40 /tmp/guide.png` (renders GUIDE while no plate exists; move the JPEG away first) then
`python3 engine/tools/gouache.py /tmp/guide.png x5/plates/ridge.jpg --regions 8 --flow .18`.

Sound: `cd x5 && python3 vo/demo_sound.py` writes `out/demo_fx.wav` from the synth library only (no music, no voice).

Checks (2026-12-01):
- mo and x4 rebuilt with the new kit: `compare.js` 24/24 frames identical, data identical. The port is purely additive.
- `verify.js x5`: determinism PASS (60 frames), reach PASS (worst 0 units over 1,972 figures), paint PASS on the same page and across two
  browsers (31 painted frames incl. the plate; paint pass median 0.9 ms, p95 9.9 ms). FAILS by design: subtitles (no captions, borrowed
  narration) and cadence (8 s shots, no `CUT_EP`). Don't "fix" these here; a real episode gets captions and cuts.
- `verify.js` fix found on the way: a canvas cleared by an unpainted shot hashed differently from a never-allocated one, so episodes that
  start unpainted and paint later failed the cross-browser check falsely. Now an all-zero canvas hashes like no canvas.

Known limits:
- `skelToon` reads the skeleton from the side; the rig still has one view. Poses that rely on depth (yaw, a hand reaching across the body)
  flatten. Pick poses by their side silhouette (shot 1 sheet).
- `FX.inkBurst` covers the frame only from about t=.7 with r=1550; cut to the next shot after that, not before.
- Not listened to (Claude cannot hear). The demo mix levels are set by numbers only: listen before using any of these effects at these levels.
