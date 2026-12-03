# ENGINE.md: one-page reference

Update this file in the same change as any engine change. Rules and history are in `CLAUDE.md`.

## Commands (run from the project root; EP = episode folder, e.g. `mo`)
| Step | Command | Output |
|---|---|---|
| Voice | `cd EP && python3 vo/gen.py && python3 vo/timeline.py` | `vo/lines.json`, `vo/timing.json`, `vo/voice.wav` |
| Word times | `python3 engine/tools/align.py EP` (`--check` = report only) | measured word times in `vo/timing.json`; the estimate is kept in `vo/timing_est.json` |
| Build | `engine/make.sh EP` | `<out>.html` (preview with voice + music) |
| Contact sheet | `SAFE=1 SCALE=.3 COLS=8 node engine/tools/shots.js EP sheet.png t1 t2 ...` | tiled frames; `SAFE=1` shades the area the Reels interface covers |
| Gates | `node engine/tools/verify.js EP` | `VERIFY: PASS` or `FAIL` plus a JSON report |
| Sound | `cd EP && python3 vo/sound.py && python3 vo/bed.py` | `vo/music_raw.wav`, `out/fx_real.wav`, `vo/bed.wav`, `vo/bed.mp3` |
| Draft | `DRAFT=1 node engine/tools/export.js EP` | `EP/out/draft.mp4` (540 px, 15 fps), `EP/out/render_time_draft.json` |
| Motion gate | `node engine/tools/motion.js EP [video]` | `MOTION: PASS` or `FAIL`: still stretches, pops, hard cuts missing from `film.CUTS` |
| Ears gate | `python3 engine/tools/hear.py EP` (`--voice` = voice track only) | `HEAR: PASS` or `FAIL`: each line transcribed offline (Whisper small.en) from `vo/voice.wav` and the final `<file>.mp4`, compared with the script |
| Final | `node engine/tools/export.js EP && bash engine/tools/mix.sh EP` | `<file>.mp4` in the root, 1080x1920, 30 fps, -14 LUFS; `EP/out/render_time.json` |
| Cover | `node engine/tools/cover.js EP` | `<file>-Cover-4K.png` (frame at `COVER_T`) |
| Regression | `node engine/compare.js old.html new.html` | pixel-compares 24 frames of two builds |
| Still | `node engine/tools/still.js EP t out.png` | one clean 1080x1920 frame (no labels), e.g. a guide for a plate |
| Plate | `python3 engine/tools/gouache.py guide.png EP/plates/NAME.jpg [--regions 9] [--flow auto\|0.2] [--sizes 28,13,6]` | gouache repaint of the guide; embedded by `make.sh`, drawn with `PNT.plate(ctx,'NAME')` |
| Synth SFX | `python3 engine/tools/synth_sfx.py list` / `one NAME out.wav '{"seed":2}'` | the ~215 code-made effects; in `sound.py` use `S(name,**opts)` (below) |

Environment: `TTS_DIR`, `ASSETS_DIR` (default `assets/`), `CHROMIUM_PATH`, `WORKERS` (export browsers, default 2), `FPS`, `W`.

`verify.js` checks: (1) determinism, any frame renders the same whatever was drawn before; (2) reach, no hand or foot
target more than 6 units beyond the limb (toon() figures only; stick() figures are counted as `stickFigures` but their reach is NOT checked, so use contact sheets); (3) subtitles inside x 65-1015 / y 270-1250 and every narrated word covered;
(4) `captions` (big mode only): FAIL on a chunk that breaks the rules (`ruleBreaks`) or can't fit at 104 px (`tooWide`), WARN `under025`;
(5) `cadence`: the gaps between `film.CUTS`. Enforced only when the episode declares `CUT_EP`: FAIL on a gap over 3.4 s (4.5 s in
`CUT_HOLD_EP` shots), WARN `gapsOver3` / `gapsUnder1`. Without `CUT_EP` it is printed for information. Also prints `renderMs` (building the frame's SVG; the paint pass is `paint.paintMs`).
(6) **paint**: 60 frames hashed (canvas pixels + SVG markup, FNV-1a) must match in a scrambled order on the same page and on a
second, freshly started browser (the export uses parallel browsers; a cleared canvas hashes like an unallocated one, 2026-12-01); hashes go to `EP/out/paint_hashes.json` and the next run
reports `changedSinceLastRun` (not a failure). Episodes that paint also get `paintMs {median,p95}` (paint pass alone, 120 frames)
and `bakeMs` (texture baking). Episodes that don't paint skip the canvas part at no cost.
It does not check labels, faces or props against the safe area: look at a `SAFE=1` sheet for those.

`motion.js` reads the rendered draft (or final) video at 15 fps, 180x320 grey, ignores the caption band (y 970-1270) and
measures motion as the change in the 10 most-changed 10x10 blocks, so paper grain and line boil don't count as movement.
(1) **still**: 1 s or more with motion under 6 is a WARN; 2 s (`STILL_MAX`) is a FAIL unless it is the last 1.5 s or inside
`HOLD_OK_EP` (`const HOLD_OK_EP=[[t0,t1,'why']];` in `shots.js`, absolute seconds). (2) **pop**: one frame where part of the
picture jumps far more than its neighbours, away from a cut (WARN: a snapped pose or an inset with no entrance; shakes and
stamp slams also show up, so look). (3) **uncut**: a whole-frame change that is not in `film.CUTS`; add it to `CUT_EP` so
`verify.js` cadence sees it. It prints a `shots.js` command for every flagged time. Tuned on the yo/tn/mo drafts:
mo and tn pass, yo fails on two holds of 2.1 and 2.5 s.

`align.py` aligns each narrated line on its own (pocketsphinx, offline) and replaces the estimated word times; line starts
(`v0`) are kept, so shot lengths and the score don't move. Words it can't place keep the estimate shifted by their nearest
measured neighbour, and each word gets `src` `m` (measured) or `e`. Re-running it re-measures from `timing_est.json`,
so it's repeatable; running `timeline.py` again starts a fresh estimate.
Known failure (ml, 2026-12-02): after a word it can't place (foreign names), the NEXT measured words can land far too early ("who" 0.7 s
before the comma pause), so a caption card flashes for 0.04 s. Check `verify.js` `under025` for names; ml fixes it per word in `ml/vo/fix_align.py` (read off the pauses). On yo the estimate was off by a median 82 ms,
up to 334 ms; against silence-gap onsets the measured times were within a median 3 ms (estimate 4 ms) and a mean 14 ms
(estimate 35 ms). English only.
It also does not judge whether a cut changes the picture: put frames 0.1 s before and after every cut on a contact sheet.

## Frame and timing (engine/template.html)
- Frame is 1080x1920. `renderAt(t)` draws any time from scratch. `S(n)` / `SE(n)` = start / end of shot n.
- `cu(n,'word')` = seconds after shot n starts at which that narrated word begins.
- `keys(u,[[t,value,ease],...])`, `seg(u,a,b,ease)`, `lerp`, `mix(a,b,k)` (numbers, arrays, objects), easings `E.io E.o E.i E.lin E.back`.
- `SEQ` lists the shots; each shot function `shN(t)` returns SVG for the whole frame. `overlays(t)` draws titles + subtitles.

## Painted layer (engine/template.html + engine/toon/15_paint.js; first used by ic/)
A `<canvas id="paint">` sits under the SVG, same 1080x1920 frame. The SVG still draws the rig, props, labels and captions; the canvas
draws soft skies, water, wood, light and haze. A shot paints by calling `paint(ctx=>{...})` while it builds its SVG (it only queues);
`renderAt` runs the queue after the shot functions. Painters work in 1080x1920 units at any pixel density (backing = 1080x1920 x
`min(devicePixelRatio,2)`, so the 4K cover is sharp). A shot that never calls `paint()` leaves the canvas empty and unallocated:
mo, lb, yo and tn render pixel-identical (compare.js, 24 frames each, 2026-11-23).
- **Camera:** `camCtx(ctx,c,oy)` applies the same matrix as `cam(c,svg,oy)` (`camM(c,oy)` returns it, same rounding). Pass both the
  same camera object. Screen-space painters (sky, sea, haze) take the camera only for parallax. Shakes applied with `jolt()` are SVG-only:
  apply the same offset in the painter if the background must shake too.
- **Transitions:** whip/push move queued painters with the SVG; dissolves fade them; whips blur them (5 offset copies). A dissolve
  between a painted shot and an unpainted shot with an opaque SVG background hides the painted one until the cut: use a hard cut or whip there.
- **Blending:** `finish()`'s paper and grade rects (`mix-blend-mode:multiply`) DO blend with the canvas underneath in headless Chromium
  (measured: red canvas under a grey multiply rect reads (128,0,0)), so painted shots use `finish()` as usual. Inside a whip the world
  is wrapped in a filter group, which isolates the blend for those 0.2 s.
- **Determinism:** painters may use only `t`, the camera, their options and fixed seeds (no `Math.random`, `Date`, `performance.now`).
  Caches are keyed by the full input (`cached(key,make)` in 15_paint.js), never by "last frame". `verify.js` checks it across two browsers.
- **15_paint.js** (global name `PNT`, not `P`: shots use `P=part(n,u)` locally): seeded `rng(seed)`, `hash2`, `vnoise` (tileable),
  `fbm`, `smoothstep`. Textures are baked on first use (~300 ms total; episodes that never paint pay nothing): `tex('wood')` planks,
  `tex('water')` ripples, `tex('glint')` sun sparkle, `tex('cloud')` cumulus band, `tex('grain')`.
  Painters: `PNT.sky(ctx,{top,mid,bot,midAt,y1,sun:[x,y,r,col],halo})` (fills only to y1+100), `PNT.stars(ctx,{n,alpha,y1,t,seed})`,
  `PNT.clouds(ctx,cam,t,{alt,h,drift,alpha,scale,par,seed,tint:[col,a]})`, `PNT.sea(ctx,cam,t,{horizon,bottom,deep,shallow,haze,glint:[x,a],swell,speed,strips})`
  (set `bottom` to where the set covers it: water strips are the costliest thing here), `PNT.wood(ctx,[x,y,w,h],{tone,light,scale,rot})`
  (rot 90 = a mast), `PNT.deck(ctx,y0,y1,{tone,rows,grow,light,shade,x0,x1})` (planks receding; the plank layer is cached),
  `PNT.shafts(ctx,{x,y,angle,spread,n,len,width,alpha,col,motes,t,seed})`, `PNT.glow(ctx,x,y,r,col,a)`, `PNT.haze(ctx,y0,y1,col,a)`,
  `PNT.shimmer(ctx,y0,y1,t,amp)` (screen space only), `PNT.vignette(ctx,a)` (finish() already vignettes both layers), `PNT.grain(ctx,a,t)`.
- **Cost (ic test shot 5b, 2026-11-23, 2 CPUs):** paint pass median 25-28 ms, p95 35-39 ms (budget 30/60). Per painter: sea ~9,
  deck ~7, sky ~4.5, wood ~4.5 (3 rects), clouds ~2, glow ~1 ms. Export of a 20 s run of the shot: 0.73 s/frame/worker against yo's
  0.491 (1.49x, budget 1.5x). Frame capture is about the same as yo (median 388 vs 377 ms); the extra time is x264 encoding the
  textured picture at `-preset slow -crf 14`. If a full painted episode goes over budget, try `-preset medium` for it before cutting painters.

## Ported from don-film (2026-12-01, Stage B; github.com/ChetasLua/don-film, author's permission, THIRD_PARTY.md)
All opt-in: nothing changes for an episode that doesn't call them (mo and x4 render pixel-identical, compare.js 24/24, 2026-12-01). Test reel: `x5/`.

**40_stick.js: the STICK RIG (DECIDED 2026-12-01, Farrukh: new episodes use this, not the toon rig).** Ink stick figures drawn straight from the
24_skel.js skeleton: brush-tapered limbs that keep their length, a solid ink head (default proportion `heads:5.2`) with a face that acts, no line boil.
`stick(pose,{x,y,s,dir,expr,look,blink,hat,acc,ink,paper,w,halo,heads,z})` -> SVG; pose = any SKEL pose (`SKEL.walk(u)`, `SKEL.seq(...)`, a library name).
- `x,y` ground point under the pelvis; `s` px per metre (240 = ~420 px tall incl. head); `z` lift in metres (jumps).
- `dir` 'right' 'left' 'front' 'back' 'qr' 'ql' or any yaw (radians): the figure is 3-D, so turns, three-quarter and back views all work; parts are drawn far to near.
- `expr` neutral happy shock angry sad smug tired determined scream (eyes, brows and mouth in paper colour on the ink head); `look [x,y]`, `blink 0..1`.
  Features show by their own surface normal, so a profile keeps its near eye, brow and mouth.
- `hat` campaign top bowler boater crown cap (or `{kind,col,band}`); `acc` {tie, bowtie, skirt, scarf: colours; glasses:1, bun:1; beard, mus: colours}.
- `halo:{col,a,r}` back-light rim (SVG filter) so a dark figure reads on a dark painted plate; `w` line weight multiplier.
- Planted feet: `x = x0 + dirSign*STICK.walkX(u)*s` with `SKEL.walk(u)`, `STICK.runX(u)*s` with `SKEL.sprint(u)` (strides measured: walk 1.07 m, run 2.49 m).
  Real sprint speed crosses the frame in under a second at s=240: use ~1.2-1.4 strides/s for a readable run.
- Use `finish(g,t,{boil:0,...})` in stick shots: line boil makes the figures shimmer. Test reel: `x6/` (x6/brief.md).

**24_skel.js: 3-D skeleton driving the toon rig.** `skelToon(pose,extra)` -> a `full()` pose for `toon()` (lean, tilt, hx, hy, hF, hB, fF, fB,
handF, handB; `extra` adds expr, look, cos...). `pose` = a library name or a skeleton pose:
- Library (`SKEL.names()`): stand contra pockets headhands guard guard_high punch_wind punch_hit punch_follow uppercut backfist palm kick_wind kick
  dive_punch block_back duck lunge_low leap land slide kneel knees sit stagger thrown cast float hammer_up clap hulk vault push_off, run_* walk_*.
- `SKEL.sprint(u)` / `SKEL.walk(u)`: cycles, u in strides (1 = two steps); sprint has a real flight phase. Move x yourself (about 620 units/s at u*1.55 for scale 1).
- `SKEL.seq(u,[[t,pose,ease],...])`: held / eased keys; ease is how a key is LEFT: `hold lin io out snap in`. `SKEL.idle(pose,t,amt,seed)`: breath and weight.
- `SKEL.P('kneel',{hed:[30,0,0]})` variant; `SKEL.mix(a,b,k)`, `SKEL.add(p,{root:[0,0,.05]})`, `SKEL.mirror(p)`.
- Pose fields (degrees / metres / fractions of height): `root` pelvis offset (right, fwd, up), `pel wst cst nck hed` (pitch fwd+, roll, yaw),
  `hL hR` hand target from the shoulder in arm lengths (out, fwd, up), `fL fR` ankle (out, fwd, up), `eL eR kL kR` elbow / knee poles, `gL gR` grip.
- The rig is seen from its right side when it faces +x, so the skeleton's RIGHT limbs become the rig's front (F) limbs. Limb lengths are rescaled to
  the rig's (arms x205, legs x140 units per metre); feet never go below the ground line. Wrap with `act()`/`tween()` as usual; reach is checked by verify.js.
- One view only (the rig's three-quarter side); yaw in the skeleton changes the reach, not the drawing.

**35_fx.js: drawn effects (SVG).** `FX.strike(x,y,age,{seed,w,from})` lightning to a point (grows in 2 frames, burns ~0.28 s, breaks into shards);
`FX.flash(age,{a})` the sky lighting up, ONE per strike, strikes >= 0.4 s apart (WCAG rule in CLAUDE.md); `FX.bolt(p0,p1,{t,frag,kids,rim,core})`
the drawing; `FX.inkBurst(x,y,r,t,{seed,col})` thrown ink, r ~1550 at t ~.7 covers the frame (transition); `FX.smoke(x,y,age,size,{seed,life,rise,drift,pal})`
one drawn billow, `pal` = `FX.SMOKE | FX.DUST | FX.LIGHT`; `FX.puff(x,y,r,seed,rot)` one scalloped lobe (points). Cost: a strike ~1 ms, a billow ~1 ms.

**Painted plates.** `engine/tools/gouache.py` repaints a guide picture with real gouache strokes (numba brush, ~4 s per 1080x1920, ~20 s the first
time while numba compiles). Workflow: draw the background in flat colours (a GUIDE() shot, see x5/src/shots.js), `still.js` it, run gouache.py into
`EP/plates/NAME.jpg` (commit the JPEG), rebuild. `build_episode.py` embeds every `EP/plates/*.jpg` as `PLATE_SRC`; plates decode before any tool
screenshots (they join `window.__fontsReady`). Draw with `paint(ctx=>PNT.plate(ctx,'NAME',{c,par:.35}))` (screen space, cover-fit, parallax against
camera c) or `camCtx(ctx,c); PNT.plate(ctx,'NAME',{x,y,w,h})` (world units). `--regions N` keeps strokes inside N colour regions so ridgelines and
roofs stay crisp; `--flow 0.2` lays strokes at one angle (skies), `auto` follows the picture. ~235 KB per plate in the page.

**Synth sound effects (engine/sfx/, Node, no samples).** ~215 effects made by code: weather (`thunder` `bolt` `rain` `wind` `gust`), sea and ship,
fire (`whoomp` `ember` `fizzle`), crowds (`crowd` `crowd_cheer` `tavern` `babble`), foley (`step_*` `door_creak` `page` `book_shut` `cloth` `knock`),
cartoon (`boing` `slide_down` `slide_up` `poof` `boop` `eye_pop` `jaw` `steam` `ting` `gulp` `squeak` `twinkle` `slap`), paper and ink (`brush`
`brush_dot` `ink_slam` `paper_rip` `card` `paper_hush`). `synth_sfx.py list` prints all with a one-line description; some names are don-film's own
(`don`, `rubber_*`, `hat_*`, `roar_dragon`) and are just sounds. In `vo/sound.py`:
```python
import sys; sys.path.insert(0, '../engine/tools'); from synth_sfx import S, prefetch
x, sync = S('bolt', seed=2); fx(x, W(3, 'struck') - sync, .5)      # mono 48 kHz; `sync` puts the hit on the word
```
Options: `seed` (variation), `size`, `v` (variant: e.g. thunder 0 far / 1 near, rain 0 sea / 1 wood / 2 heavy), `dur` (beds); `stereo=True` for (n,2).
Each effect is levelled to about -18 LUFS (loudest 100 ms), peak <= -1.5 dBFS. Renders are cached in `assets/sfx_cache/` (gitignored); `prefetch([...])`
renders a whole cue list in one Node run (~0.1-0.5 s per effect).
Use them to FILL GAPS, not to replace recordings: CLAUDE.md's results log credits lb's first shares partly to "real CC0 audio replaced
synthesized sound". Kenney / VSCO recordings stay first choice; reach for a synth effect where they have nothing (thunder, lightning, rain,
wind, sea, fire, crowds, cartoon accents, ink and paper) and listen to it in the mix before keeping it. Not listened to by Claude.

## Toon kit (engine/toon)
**15_paint.js**: see "Painted layer" above.

**10_base.js**
- `finish(svg,t,{boil,paper,grade,vig})` wraps a shot: line boil (10 fps), paper grain, colour grade, vignette.
- `cam({x,y,z,oy},svg,oy)` world point (x,y) lands at screen (540, oy); oy defaults to 960.
- `ttl(text,x,y,size,fill,{k,rot})` title type; `tag(text,x,y,size,bg,fg,{k,rot})` label; `stampMark(x,y,[lines],col,k,rot,size)`.
- `wob(u,t0,amp,f,d)` damped wobble; `shakeV(u,t0,amp,dur)` + `jolt(v,svg)` impact shake.
- Subtitles `mySubs(t)`: one line, word pop, y from `SHOT_META[n].subY`, width limit `SUB_MAXW_EP`, number words merged by `MERGE_EP`.
- **Big captions** (`CAP_MODE_EP='big'` in `meta.js`; `mySubs` then draws `bigSubs`): 1-2 words, Baloo 800 at 150 px (shrinks to fit 900 px,
  never below 104), centred at x 540, baseline `SHOT_META[n].capY` (default **1166**; the old `subY` is ignored in this mode). The text box is
  y ~1004-1245 at full size; the letters sit in ~1050-1175, so faces and labels stay above ~1040. Highlights (`*word*`) in gold.
  Chunk rules (see the comment in `10_base.js`): a highlighted word stands alone (short words may lead it); words pair up; punctuation ends a chunk;
  short words (`CAP_SHORT`) never stand alone, they take the next word (3 words max, first two short); a pair is <= 12 characters and a
  short-led chunk <= 14; a chunk under 0.25 s merges forward (if the previous ends a phrase) or backward when the result still fits.
  Pop: scale .7 -> 1 over 0.12 s, no overshoot. Chunks are on `film.CAPS.chunks`.
- **In-shot cuts** (`CUT_EP` in `shots.js`): `const CUT_EP={3:['nineteen',['own',-.1],2.4]}` per narrated shot: word prefix (`cu`), `[word, offset]`
  or seconds into the shot. In the shot: `const P=part(3,u)` gives `{i, pu, p0, p1}` (sub-shot index, time into it, its bounds in shot seconds);
  switch the set/framing on `P.i`. `film.CUTS` = every `SEQ` start + every cut point (absolute s). `CUT_HOLD_EP=[n]` allows the final hold up to 4.5 s.
  A cut must change the set, the subject, or the framing (>= 1.4x zoom or a reversed angle); a slow push is not a cut.

**20_rig.js**
- `toon(who,x,y,scale,dir,pose,t,seed)`; feet at (x,y), figure ~340 units tall, `dir` 1 faces right, -1 left.
- Pose fields: `lean tilt hy hx shrug` (numbers), `hF hB` hand targets and `fF fB` foot targets (local `[x,y]`, y up is negative),
  `handF handB` (`open fist point flat hold`), `expr` (keys of `EX`), `look [x,y]`, `holdF holdB {svg,rot,over}`, `sq` squash, `cos {...}` costume override.
- `full(pose)` fills every animated field; `tween(u,t0,A,B,d,ease)` goes A to B from t0 over d seconds with anticipation and overshoot.
- Costumes `TC.<name>`: `skin hair top topDk pants shoe headS build` plus flags `suit dress sari khaki dhoti vest updo bun bald young beard glasses fem grey cap capC mus`.
  `cap` is `flat`, `topi` or `pillbox` (bellboy hat: `capC` colour, `band` gold by default).
  `suit`, `dress` or `shoes` gives closed shoes; otherwise sandals. Episode costumes are added in the episode's `props.js`.
- `LIFE_EP=1` (in `meta.js`) adds a slow idle sway of spine and head.
- Limits: arm reach ~114 units from the shoulder, leg ~128 from the hip. One fixed three-quarter view; no front or back view.

**30_world.js**: `st(fill,w)`, `desk`, `deskTop`, `paper`, `bigArm(shoulder,hand,skin,sleeve,hand,propSvg,w)` for top-down inserts,
`strut(u,x0,x1,u0,u1,s,step,swing)` walk (speed ramps up and down when the episode sets `WALK_RAMP_EP=.14` in `meta.js`; without it, constant speed as before. Feet stay planted either way. Best for walks that start and stop on screen; a walk that enters from off screen spends its slow start out of view), `burst`, `dust`, `web`, and the Indian village / office / police sets from Lal Bihari.
`courtroom(u,t,slam)` and `TC.judge` (shared by mo/ and yo/).

**yo/src/props.js** (copy, don't import, if another episode needs them): `yoyo(hx,hy,u,mode,o)` string prop, modes `drop sleep return bob walk`;
`handPt(x,y,s,dir,pose)` converts a world point to an `hF` local; `bigWord(x,y,size,{reg,crack,...})` 3D word with a crackable (R).

`engine/tools/shots.js` also takes `CLIP=x,y,w,h` to crop dense strips (e.g. `CLIP=200,300,600,600`).

## Episode files
- `episode.json`: `title sub aria foot out file`.
- `src/meta.js`: `SKIP_SUBS`, `SPEAKERS`, `SHOT_META` (subtitle y per shot), `MERGE_EP`, optional `LIFE_EP`, `SUB_MAXW_EP`, `WALK_RAMP_EP` (new episodes: `.14`).
- `src/props.js`: episode sets, props, costumes. `src/shots.js`: `COVER_T`, shots, `SEQ`, `overlays`.
- `mo/src/shots.js` helpers worth copying: `stage(x,z,g)` (ground line fixed at screen y 1115), `under(colour)`, `panelBox(...)`.

## Audio (EP/vo)
- `gen.py`: Kokoro `af_heart`. `SCRIPT` rows `(shot,'N',text,speed,gap)`. `PH` replaces phonemes, `REPL` replaces spellings.
- `timeline.py`: `BPM`, `MIN`, `LEAD`, `TAIL`; every shot length is rounded up to whole beats. Writes `bpm` into `timing.json`.
- `sound.py`: one beat grid from `timing.json`; `SECT` = (start, mode, level dB). Modes in `mo`: `rag soft pizz sad roll tense hush out`.
  Sections are levelled to their targets (printed). Stingers and foley are placed on word times with `W(shot,'word')`.
- `bed.py`: music 6 LU under the voice, ducked 7 dB more under speech. `mix.sh`: adds foley, two-pass loudnorm to -14 LUFS, then a limiter (ceiling -2 dBFS).

## Ears gate (hear.py, added 2026-11-30)
Claude cannot hear audio. `hear.py` cuts each narrated line out of the audio (line times from `vo/timing.json`, each clip
ends before the next line starts) and transcribes it with Whisper small.en (sherpa-onnx int8, offline, model in `assets/asr`
from `scripts/setup.sh`). On `vo/voice.wav` it proves every word is intelligible; on the final mix it proves music and foley
never mask a word or add a speech-like sound. Numbers compare as words (1833 = "eighteen thirty three"), its/it's are equal.
A FAIL is a pointer for a human listen, not proof of a fault. It cannot judge naturalness, stress on names ("cal-CUT-ta"
still transcribes as Calcutta) or the music. Run after `mix.sh`; `--voice` right after `align.py`. ~1 min for a 53 s episode on 2 CPUs.
First result (ic, 2026-11-30): voice 15/15; the mix adds an "In" before "Step one" (10.87 s), from the bed (voice + ducked
music), not foley alone; most likely the first pizz note of the new section 0.1 s before the word.

## 3D globe (engine/toon/16_globe3d.js; adopted 2026-11-30 for all future map shots)
Opt-in: `"vendor": ["three","ne110"]` in `episode.json` makes `engine/make.sh` prepend `engine/vendor/three.min.js` (three.js r159, MIT)
and `engine/vendor/ne110_land.js` (Natural Earth 1:110m land, public domain). `globe3d(ctx,{cx,cy,r,lon,lat})` inside `paint()` draws
the sphere (lon/lat = the point facing the viewer); `globe3dAt(o,lon,lat)` returns `[x,y,front]` for SVG labels and markers. Without the
vendor files `globe3d()` returns null. Deterministic in headless Chromium (llvmpipe); ~60-90 ms per globe frame. Test: `x3/brief.md`.

## Acting helpers and motion blur (Stage B benchmark 2026-11-30, x4/brief.md)
`engine/toon/22_acting.js` (inert unless called): `act(u,t0,A,B)` = tween with overlapping action (body leads, head and arms follow on
damped springs, anticipation first); `spring(tau,z,f)`, `wobble(tau,a,f,d)` for impacts and settles; `squash(svg,x,y,a)` around a foot
point; `reachW(x,y,s,dir,[wx,wy])` turns a world point into a hand target; `lit(svg,{lx,ly,rim,w,a})` rim light + core shadow.
Motion blur: `MBLUR=auto node engine/tools/export.js EP` after the draft + `motion.js` (which writes `out/motion_map.json`): 1/3/6 samples
per frame by measured motion (`MB_LO`/`MB_HI`), none at cuts, captions always sharp (`renderAt(t,tCap)`). ~2 renders per frame on
an action shot. `MBLUR=6` blurs every frame (~7x render time).
**Polished look (one switch):** `const POLISH_EP=1, BRUSH_LIGHT_EP=[-1,-1.2];` in `meta.js`: brush limbs + every figure lit, line-weighted
and wall-shadowed automatically; shots call `setLight({lx,ly,rim,wall})` first and wrap props in `polish(svg,'prop')`; `{flat:1}` in a
pose opts a figure out. Brush lines alone: `const BRUSH_EP=1, BRUSH_LIGHT_EP=[-1,-1.2];` in `meta.js` makes `hose()` draw limb ink as a weighted brush stroke
(`hoseBrush()`); `lit(svg,{...,ink:3.5})` weights the silhouette on the shadow side. Both opt-in; old episodes render unchanged.

