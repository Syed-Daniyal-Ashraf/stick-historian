# kb: The Kellogg Brothers (1894-1943) - production brief

Stage A done 2026-11-30 (Opus 5.5). Next: **Stage C build** (section 11 handoff). First episode built in the POLISHED LOOK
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
Caption (superseded by kb/caption.md): "Two brothers invented corn flakes together. Then they took each other to court over their own last name, and the loser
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

## 12. Stage C result (2026-11-30)
Built: all 8 shots, 28 cuts (`CUT_EP` in kb/src/shots.js), POLISH_EP look, `setLight()` per shot, `act()` on the tug crack, the recoil, the flop and the drawer.
Gates: `verify.js` PASS (determinism, reach, subtitles in the safe area, cadence longest gap 3.02 s). Draft export + `motion.js` PASS (one 1.2 s still WARN at 46.7 s, the magnifier hold; the 18.6 s pop is the "1894" tag).
Audio: `sound.py` (one grid, BPM 104; bright / tense for 5 / gavel gate in 6a / hush for 7-8) and `bed.py` run; voice -22.5 LUFS, music set to -28.5 before ducking. Not heard by anyone.
Deviations from section 5: 2c/2d merged into 2c/2d/2e by the measured words; shot 4 has 5 sub-shots, shot 6 has 4, shot 7 has 3, shot 8 has 2 (to keep gaps under 3.4 s). The box has no logo, rooster or real Kellogg's design. The patent shows only "J. H. KELLOGG"; the number 558,393 and every on-screen date still need the Stage D fact review.
Rig change: beard follows the ageing hair colour. `toonC()` added for reach clamping.
Not done / not checked: no final export, mix, cover or hear.py on the final mix (Stage D). Playwright's bundled Chromium is blocked by the proxy, so system Chrome was used (`CHROMIUM_PATH=/usr/bin/google-chrome`). I did not review frames at full size; the SAFE=1 sheets were checked at 0.25-0.3 scale only. Known soft spots to look at: John is small in 1a, the tug letters are the only text in the first frame besides the tag, and 7a's chair/desk overlap is rough.

## 13. Stage D result (2026-11-30)
Deliverables (repo root, not committed): `Kellogg-Brothers.mp4` (1080x1920, 30 fps, 60.0 s, -14.0 LUFS, peak -0.6 dBFS, MBLUR=auto) and `Kellogg-Brothers-Cover-4K.png` (2160x3840). Caption and pinned comment: `kb/caption.md`.
Narration changed after the independent fact review (a fresh agent, frames + script only; the changes were checked against Bentley, the 1920 decision and the patent): "invented" -> "made" corn flakes (the 1894 flakes were wheat; who did what is disputed); "got" -> "was allowed" three-quarters of an inch (he also lost "Kellogg's" on food); "In his nineties" -> "Near the end of his life" (letter written 1941, John was 89, died 1943); "reportedly" on the secretary line; "Will read it only after John had died" -> "Will only heard it years after John had died" (delivered 1948, a nurse read it to the blind Will). The section 2 table above is the old text. Voice regenerated with the same Kokoro af_heart, re-aligned (pocketsphinx), score rerun; total 58.85 -> 60.0 s, shot starts unchanged except shot 8 (55.96 s).
Visual fixes: 1a/1b figures pulled in so no face is cropped (1b camera push cut to 1.04, leans halved), 1c camera no longer exposes a dark left strip, 2a patients moved off John's path, grocery floor filled, 7a letter off John's body, mirrored sack text in 4b, 6c box no longer clipped at the top.
Gates: verify PASS (longest cut gap 3.34 s), draft motion PASS (one 1.2 s still WARN at 46.7 s: the magnifier hold), final mix loudness per section -14.1 / -13.7 / -13.9 / -14.1 / -14.1 / -14.0 / -14.4 LUFS.
Ears: `hear.py` FAIL on one line, voice track and final mix alike: "Will only heard it years after John had died" is heard as "hurt" (homophone, listen to it). The only other DIFF (the word "patent" heard as "pat" in the mix) was fixed by turning the stamp thunk down; the voice track was always clean.
Listening list for Farrukh: (1) the last line, "heard" and the stress on "after"; (2) "Kellogg's" in shot 5 and "Kellogg" in the hook; (3) "nineteen-oh-six" and "eighteen ninety-four"; (4) "three-quarters of an inch" twice (about 6 s and 46 s); (5) the gavel gap in the music at 40.3 s; (6) the slam under "The patent named only John" at 23.6 s; (7) that the music thins for 7-8 and stops at about 57.6 s.
Not checked: audio by ear; the reviewer could not open the NPR page and could not retrieve the exact decision date. Pose details left as is: the magnifier hand and the letter in 8a do not visibly grip. System Chrome was used (Playwright's Chromium is blocked). Models for hear.py, TTS and pocketsphinx were installed with scripts/setup.sh's own sources (GitHub releases, PyPI).

## 14. Ending rework (2026-12-01, after Farrukh's feedback)
- Feedback: 7a (about 50 s) had the pencil hand behind John's back while the paper was in front. Fixed: hand targets and paper position now on the same side (toonC, dir=-1).
- Feedback: endings feel rushed. Cause: music stopped (57.56 s) before the last word ended, no closing beat, 1.2 s tail, flat final fact.
- Fix: new closing line "Two brothers. One name. One letter, too late." (no new facts; "too late" is covered by the Bentley note). TAIL[8]=2.1. Shot 8 is 4 sub-shots (died / name / too), last hold about 3.2 s with slow pull-back and one light dim. Music runs to the end, final chord on "late", 2.2 s fade.
- Total now 64.6 s (over the 45-60 s target, a deliberate trade for the ending). Gates: verify PASS, motion PASS, -14.0 LUFS.
- hear.py DIFFs for the listening list: "heard" -> "hurt" at 56.1 s, "sued" -> "suit" at 36.4 s. Also listen to the closing line delivery and the music resolve.
- Other episodes (lb, mo, yo, tn, ic) have the same pattern (tails 1.3-2.5 s, no resolve). Not changed yet; each needs its own closing line.
