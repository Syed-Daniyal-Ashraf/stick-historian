# x6: Stage B test of the STICK RIG (2026-12-01)

Not an episode. Farrukh compared the Roy Sullivan teaser (stick figures from the don-film skeleton, made outside this engine) with x5 (the same
skeleton driving the toon rig) and rejected the toon look: "like the characters are tied to a rope and someone is operating them by hand".
Causes: the toon rig's rubber-hose limbs bend toward IK targets and swim when 3-D poses are mapped onto them, line boil at 10 fps, and x5's sprint moved
the body at a speed that did not match the stride (sliding feet). `engine/toon/40_stick.js` draws the skeleton directly instead.

| Shot | Time | Shows |
|---|---|---|
| 1 | 0-8.1 | the teaser's opening: run (planted), strike, zap flicker, stiff, smoke, turn to camera, deadpan blink, on the gouache plate with a halo |
| 2 | 8.1-15 | all nine expressions, front, close (clipped cells) |
| 3 | 15-21.4 | punch exchange in profile from two `SKEL.seq` lists, camera push on the hit |
| 4 | 21.4-28.9 | one figure turning through every view (top hat, bow tie) |
| 5 | 28.9-35.2 | identity by props, all walking with planted feet (beard + glasses, bowler + moustache, bun + skirt) |
| 6 | 35.2-39.2 | planted sprint, leap, land with dust |
| 7 | 39.2-47.3 | two-shot in three-quarter views on the plate |
| 8 | 47.3-53.1 | ink burst out |

Checks (2026-12-01): `verify.js x6` determinism PASS, paint PASS on one page and across two browsers; subtitles/cadence fail by design (no captions,
no CUT_EP). mo and x4 still render pixel-identical with the new kit (compare.js 24/24). Strides measured from the skeleton's planted ankle:
walk 1.07 m, run 2.49 m per stride (`STICK.walkX/runX`). Sound: `cd x6 && python3 vo/demo_sound.py` (synth effects only; not listened to).

Known limits: no hands or fingers (fists are a dot); clothing is props, not cloth; the faces are drawn on a disc, so a head turned past ~110 degrees
shows a plain ball (by design: back of the head). The zap flicker in shot 1 swaps ink/paper on one figure, not the full frame, so it is not a flash.
