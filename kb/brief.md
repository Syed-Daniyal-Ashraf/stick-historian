# kb: The Kellogg Brothers (1894-1943) - production brief

Stage A done 2026-11-30 (Opus 5.5). **Stage C done 2026-12-01 (Sonnet 5.5, results in section 12).** Next: **Stage D review and finish** (section 12 handoff). First episode built in the POLISHED LOOK
(`x4/brief.md`): `POLISH_EP=1`, `act()` acting, `MBLUR=auto` motion blur.

## 0. Share line
**Two brothers invented corn flakes together, then fought in court over their own last name, and the loser was allowed
three-quarters of an inch of it on the box.** The payoff shot (6b) must show this: a ruler on a cereal box measuring the tiny name.
Audience: USA (front-runner from the results log); the name is on breakfast tables everywhere.

## 1. Global rules
- 1080x1920, 30 fps, big-caption mode (`CAP_MODE_EP='big'`, 1-2 words, baseline 1166, faces/labels in y 290-1040).
- Runtime **58.85 s** (voice measured, `vo/timing.json`, all words aligned, `hear.py --voice` PASS). BPM 104, every shot on a beat.
- New shot every 2-3 s (`CUT_EP`), no still over 2 s except the end hold (8a).
- **Look:** `const POLISH_EP=1, BRUSH_LIGHT_EP=[-1,-1.2];` in `src/meta.js`; every shot calls `setLight({...})` first;
  props through `polish(svg,'prop')`; character changes use `act()` (not `tween()`) wherever a character really does something;
  `squash()`/`wobble()` on impacts. Final export with `MBLUR=auto` (after the draft + `motion.js`).
- **IP:** never draw the real Kellogg's script logo, the rooster or any real box design. Boxes are our own generic period design;
  "KELLOGG'S" is plain text in our fonts (Rozha One / Anton); the "W.K. Kellogg" signature is set in Kalam, not traced from the logo.

## 2. Narration (LOCKED, 16 lines; `vo/gen.py`)
| # | shot | time (s) | line | tier |
|---|---|---|---|---|
| 1 | 1 | 0.15-4.93 | Two brothers invented corn flakes. Then they *sued* each other over their own *last name.* | A |
| 2 | 1 | 5.03-6.98 | The loser got *three-quarters of an inch.* | A |
| 3 | 2 | 7.65-10.62 | Doctor John Harvey Kellogg ran a famous health *spa.* | A |
| 4 | 2 | 10.62-16.50 | His little brother *Will* ran everything else, sometimes *jogging* beside John's bicycle, taking notes. | A |
| 5 | 2 | 16.55-17.87 | Cardio *and* paperwork. | **TAG** (dry tag, dramatisation) |
| 6 | 3 | 18.61-23.55 | In eighteen ninety-four, some forgotten dough went through their rollers and came out as *flakes.* | A- |
| 7 | 3 | 23.60-25.08 | The patent named only *John.* | A |
| 8 | 4 | 25.54-28.88 | Next came corn, and Will wanted *sugar.* John was *horrified.* | A |
| 9 | 4 | 28.93-33.22 | So in nineteen-oh-six, Will started his own company, and *signed* every box. | A |
| 10 | 5 | 33.61-36.33 | Then John started selling cereal called *Kellogg's* too. | A |
| 11 | 5 | 36.38-39.55 | Brother sued brother, all the way to Michigan's *Supreme Court.* | A |
| 12 | 6 | 39.96-41.80 | In nineteen-twenty, Will *won* the name. | A (some say 1921) |
| 13 | 6 | 41.90-47.60 | John's company name was allowed at the *bottom* of the box. No taller than *three-quarters of an inch.* | A |
| 14 | 7 | 48.03-51.40 | In his nineties, John wrote his brother a letter, to make *peace.* | A- (one source chain) |
| 15 | 7 | 51.45-54.32 | His secretary thought it was too *humbling,* and held it back. | A- |
| 16 | 8 | 54.96-57.18 | Will read it only *after* John had died. | A- |

Why this order: the premise and the share line land in the first 7 s (hook + tease), the bicycle gag at ~11 s, the invention and
the patent snub by 25 s (inside the ~20 s average watch, the strongest material is the hook itself), a re-hook at 33.6 s
("Kellogg's too"), the payoff at 42-47 s, then a quiet, true ending instead of a follow plug.
Script edits made after `hear.py`: "Will switched" was heard as "We'll switch" and "wrote Will a letter" as "Willa letter";
both reworded (lines 8, 14). Tier A = primary/court record or a strong secondary source; A- = one reputable historian (Markel).

## 3. Cast (silhouettes must differ at phone size)
- **John Harvey (J.H.)**: always in white (suit, shoes; source: he wore white head to toe), white goatee + moustache, glasses,
  short and round, energetic. Ages: 42 in 1894 -> 54 in 1906 -> 68 in 1920 -> 90+ in the 1940s (`grey` only increases; cane in 7a).
- **Will (W.K.)**: dark suit, clean-shaven, round dark-rimmed glasses, taller and thinner, deadpan. 34 in 1894 -> 60 in 1920 -> 80s in 8a.
- **Secretary (7b)**: John's, 1940s woman's office dress, hair up. **Shopper (5a)**, **judge (5b/6a)**: generic period costumes.
- New costumes go in `src/props.js` (TC entries) like ic did; reuse the rig, faces and poses.

## 4. Setting and negatives
Battle Creek, Michigan, 1894-1943. Sanitarium: a big brick-and-white building with lawns and paths (the "San"); a kitchen with a
dough tray and a pair of steel rollers; Will's 1906 office with boxes; a period grocery shelf; a courtroom; John's study (1940s
lamp); the secretary's desk; Will's room (1940s).
**Never:** the real Kellogg's script logo, Cornelius the rooster, modern boxes/barcodes, plastic bags, modern cars, electric signs
before 1906, the Supreme Court building in Washington (it is Michigan's court), invented dialogue (labels only), any suggestion that
the court called anyone a liar.

## 5. Timeline (shots, sub-shots, framing). Times are measured; sub-shot cuts are proposals for `CUT_EP` (word + offset).
**Shot 1 HOOK (0-7.50)**
- 1a 0-2.6 FIRST FRAME (must read without sound): wide. The two brothers in a tug-of-war over giant wooden letters K-E-L-L-O-G-G,
  John (white) hugging K-E-L-L, Will (dark) hugging O-G-G, the gap between the two halves stretching; feet skidding, dust.
  Tag top: "BROTHER vs BROTHER". Painted bg: Battle Creek street, morning light.
- 1b 'sued'-.1 to 'loser'-.1: medium push-in on the strain, a letter cracks (squash/wobble), both faces furious (`act()`).
- 1c 'loser' to end: snap reveal: John left holding a tiny strip with "Kellogg" in tiny type; a ruler slides in under it, tag
  "¾ INCH". John stares at it. (Teases the payoff; who lost is fine to show.)
**Shot 2 THE SAN (7.50-18.46)**
- 2a 7.5-10.6: the Sanitarium exterior (painted, depth layers), John striding in white across the lawn, patients on the lawn.
  Tag "BATTLE CREEK, MICHIGAN".
- 2b 'jogging'-.3 (about 12.3) to 'notes'+.2: tracking side shot: John on a bicycle, Will jogging beside with a notebook, writing,
  papers flying; camera tracks (parallax bg). MBLUR helps here.
- 2c to 15.0-16.5: close on Will, sweat, pencil racing, still running.
- 2d 'cardio'-.1 to 18.46 (TAG): Will flops onto a bench, notebook on his face; John rings the bicycle bell off-screen right.
**Shot 3 THE FLAKES (18.46-25.39)**
- 3a 18.5-'rollers'-.1: night kitchen, a tray of dough left on a table, a clock ticking past (time-lapse, smooth light change,
  under 3 swings/s), tag "1894".
- 3b 'rollers' to 'patent'-.1: the rollers turn; dough goes in, a burst of flakes comes out (particles); both brothers lean in, awe
  (`act()` with overlapping arms).
- 3c 'patent' to 25.39: a patent document slams down: "PATENT No. 558,393 / J. H. KELLOGG" (only John's name, verifiable); stamp
  thunk; Will's eyebrow twitch, slow turn to camera.
**Shot 4 SUGAR AND THE SPLIT (25.39-33.46)**
- 4a 25.4-'sugar'+.3: corn cobs tumble into the rollers, golden flakes; Will hoists a sack marked "SUGAR" over a bowl.
- 4b 'horrified' to 28.9: John recoils (big `act()` recoil, hands up), Will freezes mid-pour.
- 4c 'nineteen'-.1 to 'signed'-.1: tag "1906"; Will's own office: a conveyor of plain boxes "KELLOGG'S TOASTED CORN FLAKES".
- 4d 'signed' to 33.46: Will speed-signs boxes (blur), stack grows; close-up of one box: "NONE GENUINE WITHOUT THIS SIGNATURE"
  + "W. K. Kellogg" in Kalam.
**Shot 5 THE NAME WAR (33.46-39.81)**
- 5a 33.5-'brother'-.1: a period grocery shelf: Will's box and a new box "KELLOGG'S" from John's company side by side; a shopper
  looks from one to the other (re-hook). Tag on John's box: "KELLOGG FOOD CO." (his company).
- 5b 'brother' to 'supreme'-.1: the brothers at two court tables, papers flying, both standing and pointing.
- 5c 'supreme' to 39.81: wide courtroom, tag "MICHIGAN SUPREME COURT", judge leaning in.
**Shot 6 THE VERDICT (39.81-47.88)**
- 6a 39.8-41.9: gavel bang (squash + camera kick), tag "1920"; the giant letters from 1a slide over to Will.
- 6b 41.9-'three'-.1 (about 45): John's box, front view: big blank space, at the bottom a tiny line "Kellogg Food Co."; the ruler
  (reuse ic's 2c ruler drop) lands next to it, tag "¾ INCH" - THE SHARE SHOT.
- 6c to 47.88: John squints at his tiny name with a magnifying glass, the glass makes it slightly less tiny.
**Shot 7 THE LETTER (47.88-54.81)**
- 7a 47.9-51.4: John in his nineties (white, cane, grey 1.0) writing a letter by lamplight, slow push-in; music thins.
- 7b 51.45-54.8: the secretary reads it, frowns, folds it and slides it into a desk drawer; the drawer closes (soft thunk).
**Shot 8 (54.81-58.85)**
- 8a: Will, old, alone in a quiet room, reading the unfolded letter; hold (HOLD_OK_EP for the end). No caption joke, no plug.
  End on a slow push-in, music out. (Shows "after": e.g. a calendar or black ribbon on John's portrait; keep it simple.)

## 6. Audio map
One tempo (BPM 104): bright pizz for shots 1-4 (playful), tighter "tense" arrangement for 5 (court), a hit + brief stop for the
gavel (6a), back to light for 6b/6c (the joke), then "hush" (strings/piano only) for 7-8, out on 8a. Foley: wooden letters creak
and crack (1), bicycle bell + footsteps + paper flutter (2), clock tick + roller hum + flake burst (3), sack thump + gasp-free recoil
(no voices) + pen scratches (4), crowd murmur (5a), gavel (6a), ruler clack (6b), pen on paper, drawer (7), silence + paper rustle (8).
Listen for: "Kellogg" stress, "sanitarium" is not said, "eighteen ninety-four", "three-quarters".

## 7. Continuity
John always white; his grey goes 0.35 (1894) -> 0.5 (1906) -> 0.7 (1920) -> 1.0 (1940s). Will dark suit, grey 0 -> 0.2 (1920) ->
0.8 (8a). The giant letters (1a, 6a) are the same prop. The ruler (1c, 6b) is the same prop. Box design identical everywhere except
the maker line.

## 8. Sources and fact tiers
- Michigan Supreme Court, *Kellogg v. Kellogg Toasted Corn Flake Co.*, 212 Mich. 95, 180 N.W. 397 (1920): the bill was brought by
  Dr. John H. Kellogg and his companies (incl. The Kellogg Food Company); W.K.'s side filed a cross-bill; decree for the defendants:
  Kellogg Toasted Corn Flake Co. "sole and exclusive owner" of "Kellogg's" on prepared foods; the Kellogg Food Company's name on
  flaked-cereal cartons "not exceeding three-quarters of an inch" in height, at the bottom of the carton; Dr. Kellogg's signature
  only on a side or end. Text: https://syfert.com/caselaw/case.php?id=7997233
- Howard Markel, *The Kelloggs: The Battling Brothers of Battle Creek* (2017): the flake accident (accounts differ), the letter
  (pp. 381-382, via Wikipedia's citation), John's bicycle with Will running alongside (Markel on PBS NewsHour:
  https://www.pbs.org/newshour/show/how-the-kellogg-brothers-transformed-breakfast-and-pioneered-wellness ), John selling cereal
  as "Kellogg's" (Markel to NPR: https://www.npr.org/sections/thesalt/2017/08/08/542145177 ).
- US Patent 558,393 "Flaked Cereals and Process of Preparing Same", filed 31 May 1895, issued 14 Apr 1896, J. H. Kellogg only.
- The Henry Ford, "Kellogg's Breakfast Revolution" (2020): Will replaced wheat with corn and added malt, sugar and salt "to his
  brother's horror"; 1906 founding; signature on the front of each box.
  https://www.thehenryford.org/explore/blog/kellogg-s-breakfast-revolution
- Willard Library (Battle Creek) postcards: "None Genuine Without This Signature W. K. Kellogg".
  http://dspace.willardlibrary.org/xmlui/handle/123456789/11726
- Bentley Historical Library (U. Michigan): Will ran "every part of his empire"; the name fight raged for a decade and ended in the
  Michigan Supreme Court. https://bentley.umich.edu/?p=3853
- John always in white: Encyclopedia.com (suit, shirt, tie, shoes, hat all white); History.com (white suit and shoes).

**Disagreements (for the pinned comment):** who sued whom (court record: John filed, Will cross-filed; many retellings say Will
sued John); the year (1920 decision; some sources say 1921); the flake accident (several family accounts; the patent names only
John, Will said he deserved more credit); when Will saw the letter (Markel: after John's death; some sites say 1948, unverified).
**Deliberately left out:** John's eugenics work (true, but a different story; do not imply he was simply a lovable crank in the
caption either), the "invented to curb sexual urges" claim (contested, sensational).

## 9. Caption + pinned comment (draft; Stage D finalises)
Caption: "Two brothers invented corn flakes together. Then they took each other to court over their own last name, and the loser
got three-quarters of an inch of it. 🥣⚖️ Which brother would you have sided with? #history #kellogg #cornflakes #michigan #animation"
Pinned: the sources above + the disagreements line, in plain words.

## 10. Risks
- The ending is sad; keep it quiet and short (it is the payoff of "brother vs brother", not a tonal swerve).
- Biggest build cost: bicycle + jogging (2b), the rollers/flake burst (3b), the giant letters tug (1a). Reuse: ic's ruler (2c),
  iceCube->box geometry, courtroom can reuse desk/paper props from 30_world.js.
- Render time with POLISH + MBLUR=auto: ~20 min final on 2 workers (x4 estimate).

## 11. Handoff (paste into a new chat)
See the end of the Stage A chat reply; this section repeats it for the record.
Repo Syed-Daniyal-Ashraf/stick-historian (push access), episode `kb` (The Kellogg Brothers). Stage C: build. Model: Sonnet 5.5,
medium. Read CLAUDE.md, ENGINE.md (sections "Acting helpers and motion blur", "3D globe"), x4/brief.md (the polished look), then
kb/brief.md (all of it). Locked: narration and voice (kb/vo/timing.json, aligned, hear.py --voice PASS), runtime 58.85 s, shot
structure and sub-shot plan (section 5), cast and continuity (3, 7), sources (8). Open: everything visual, CUT_EP, sound.py/bed.py
(copy ic's and adapt to the section 6 audio map), the scaffold files in kb/src (copy from x4: meta.js with POLISH_EP, cos.js,
defs.html, sfx.js, cover.js) and kb/vo/sound.py, bed.py. Build on engine commit (see git log, after 2026-11-30 Stage A commit).
Done = verify.js PASS, motion.js PASS on the draft, contact sheets checked with SAFE=1, brief updated, committed and pushed.
Do not final-export (Stage D does, with MBLUR=auto).

## 12. Stage C results (2026-12-01, Sonnet 5.5) and Stage D handoff
**Built** (branch `kb-build`, on top of `don-port` = PR #2; PR #2 is NOT merged: no approval from Farrukh was found in the PR, so main is untouched):
- `kb/src/props.js`: costumes (`jh`, `wk`, `sec`, `shop`, `pt1`, `pt2`; `judge` is in shots.js), six plate guides (`GUIDES`), `bgPlate()`, and the props: letters/rope, bicycle,
  notebook, rollers + flakes, dough tray, clock, patent, our own generic cereal box (no real logo, rooster or lettering), ruler, magnifier, gavel, letter, cane, portrait.
- `kb/plates/*.jpg`: street, san, kitchen, office, court, study (gouache.py, `--regions 9 --flow auto`, seeds 1-6; guides via `GUIDE=name node engine/tools/still.js kb 0 g.png`).
- `kb/src/shots.js`: 27 sub-shots (`sh1a`..`sh8`). Pose use: `skelToon` + `SKEL.sprint` (Will running, 2c/2d), `SKEL.walk` (John leaving, 3a), `SKEL.seq` + `stagger`/`palm` (John's recoil, 4b),
  `SKEL.toToon('sit')` (7a, 8), `act()` for the rest. FX.*: smoke/dust only (skids, bench flop). Sub-shots: shot 2 has 5 parts (an extra 2b "Will ran everything else"), shot 6 has 4
  (6b box slides in, 6c push to the tiny line + ruler on "taller", 6d John with the magnifier), shot 7 has 3 (7a writing, 7b reads/folds, 7c the drawer).
- `kb/vo/sound.py`, `bed.py`: score on one 104 BPM grid (bright pizz/harp, tense court section, gavel hit + 0.55 s stop, bright again, hush from shot 7, out at 61.5% of shot 8);
  foley from Kenney/VSCO; synth only where the recordings lack it (`poof`, `ink_slam`, `brush`, `page`, `paper_hush`).
- `engine/tools/still.js`: new `GUIDE=name` option (documented in ENGINE.md). `kb/vo/voice.wav` was made from the locked `voice.mp3` with ffmpeg (gitignored); `timeline.py` was NOT re-run, so `timing.json` is untouched.

**Gates:** `verify.js` PASS (determinism, reach worst 5.1 u, subtitles, captions, paint determinism, cadence max gap 3.28 s). Draft (540 px, 15 fps) exported; `motion.js` PASS with WARNs:
still 51.2-52.2 s (secretary reads the letter, 1.0 s), pop 18.60 s (the "1894" tag pops in on purpose). No final export, no cover, no `hear.py` yet (Stage D).

**Fix list / look at in Stage D**
1. Nothing was listened to. Check the foley timing by ear: bicycle bell at the end of shot 2, gavel + score stop at ~40.7 s, ruler clack at "taller", the drawer thunk in shot 7.
2. Facts and text: the independent review pass has NOT been run (CLAUDE.md quality gate). Check text-on-screen collisions: tags "BROTHER vs BROTHER", "KELLOGG FOOD CO." (tag and tiny box line both), "JOHN'S BOX" (6b; could read as a claim, rename or drop), "NONE GENUINE WITHOUT THIS SIGNATURE" on Will's box (4d, from the brief).
3. The street plate (shot 1) and the court/study plates leave a large, mostly plain lower third; consider floor detail or a darker vignette. Characters in 5b/5c are small; the judge is the weakest silhouette.
4. 6d: the magnifier lens text barely changes size; the "slightly less tiny" gag may need a bigger lens (`lensR`).
5. Facial acting was only checked on contact sheets (SAFE=1), not on a dense 0.1 s strip at every pose change.
6. The MERGE_EP number-word tokens passed the captions check ("1894", "1906", "1920" read as one caption), but verify the "nineteen-oh-six" caption by eye.

**Stage D handoff (paste into a new chat):** Repo Syed-Daniyal-Ashraf/stick-historian, branch `kb-build` (PR targets `don-port`), episode `kb`. Stage D: review and finish. Model: Opus 5.5, medium.
Read CLAUDE.md, ENGINE.md, this brief (sections 5-12). Locked: narration, timing, shot structure, sources. Do: contact sheets with SAFE=1, dense strips at pose changes, the independent fact/text review
(fresh agent with frames + script), fix list above, then `node engine/tools/export.js kb` with `MBLUR=auto`, `bash engine/tools/mix.sh kb`, `python3 engine/tools/hear.py kb`, `node engine/tools/cover.js kb`,
caption + pinned comment from section 9. Do not post anything. Say what you could not check (audio).
