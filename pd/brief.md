# pd: Play-Doh Started Out as Wallpaper Cleaner (1933-2018) - production brief

Stage A done 2026-12-10 (Opus 5.5, high effort): research, narration, voice (measured), storyboard, sources. Next: Stage C build (section 11).
Nothing built yet in `src/`; only `vo/gen.py`, `vo/timeline.py`, `vo/timing.json` (aligned), `vo/voice.mp3` and `episode.json` exist.

## 0. Share line
**Play-Doh started out as a cleaner for scrubbing coal soot off wallpaper, and it only became a toy because a nursery school teacher used it for her class's holiday decorations, then talked the family out of calling it "Rainbow Modeling Compound".**
Payoff (6c-6d, 33.6-37.2 s): the long "RAINBOW MODELING COMPOUND" label, Kay's deadpan "Catchy." face, and the short PLAY-DOH label slapped over it.
Button (8): in 2018 even its smell became a registered trademark; last frame puts the kid's dough ball next to the 1930s cleaner tin from shot 1.
Audience: USA, India, Philippines. Play-Doh is known everywhere; the wallpaper origin is the surprise. Kroger and "children's TV" are US-specific, so tags explain them ("KROGER (GROCERY CHAIN)").

Why this version (script audit): the hook is the counter-intuitive fact in six words; the Kroger bluff ("It had never made any") is the first laugh at ~8.5 s;
the doom ("sales plummeted", 17.4 s) and the turn ("Until a nursery school teacher...", 18.5 s) land before the ~20 s average watch time;
names (Kay, Joe) arrive only once the viewer wants the company saved. Years were moved from narration to tags: Kokoro pauses ~1.5 s after every spoken year,
which pushed the turn to 22 s in the first draft (the one year left, "2018", sits in the button where the pause costs nothing). "He turned it into a toy" was changed
to "He remade it for kids": Whisper heard "toy" as "tie". Five wordings were softened after the independent review (section 12), including the hook:
"was invented to clean wallpaper" -> "started out as wallpaper cleaner" (the toy was a reformulation, so "invented to" overstated it).

## 1. Global rules
- 1080x1920, 30 fps, big-caption mode (`CAP_MODE_EP='big'`, 1-2 words, baseline 1166, faces/labels in y 290-1040). `WALK_RAMP_EP=.14`.
- Runtime **53.33 s** (voice measured: `align.py` placed 136/136 words). BPM **108**, every shot starts on a beat.
- New shot every 2-3 s (`CUT_EP`), no still over 2 s except the last 1.2 s.
- **Look: same as `ml/`.** Stick rig only (`stick()`, 40_stick.js; no `toon()`), `finish(...,{boil:0,paper:.16,vig:.7})` (ml's `fin()`), warm paper `#f3ede0`,
  ink `#141016`, flat warm sets with ink outlines (ml's `rr`/`circ`/`ln` helpers), Anton labels via `lab()` and `tag()`, `gc(x,z)` camera with ground line GY 1110.
  Copy ml's helpers into `pd/src/props.js` (copy, don't import), not its gallery set. MBLUR=auto at the final export (Stage D).
- History only. No receipts segment, no mascot beat, no sources on screen. One narrator (Kokoro `af_heart`).
- **Trademarks:** "PLAY-DOH", "KROGER", "GENERAL MILLS", "KUTOL" appear only as plain text in our own fonts. Never the Hasbro logo, the modern can design
  (yellow lid, white-on-red logo), Play-Doh Pete, the Kroger or General Mills logos, or a likeness of Bob Keeshan / Captain Kangaroo. Cans are our own design:
  a plain cardboard cylinder with a metal lid, label in Anton.

## 2. Narration (locked; `vo/gen.py`; `[TAG]` = dry tag, a joke reacting to a fact; dramatisation, not a claim)
| # | Shot | Line | Measured |
|---|---|---|---|
| 1 | 1 | Play-Doh started out as *wallpaper* cleaner. | 0.15-2.5 |
| 2 | 2 | A Cincinnati soap company agreed to make wallpaper cleaner for Kroger. It had never made *any.* | 3.48-8.9 |
| 3 | 3 | Their recipe: mostly flour, salt and water, rolled down the wall to lift coal *soot.* | 9.60-14.6 |
| 4 | 4 | Then homes stopped burning coal, and sales *plummeted.* | 15.15-17.9 |
| 5 | 5 | Until a nursery school teacher, Kay Zufall, read about making holiday decorations with *it.* | 18.49-23.9 |
| 6 | 5 | Her class *loved* it. So she told the man running the company: her brother-in-law, Joe *McVicker.* | 24.02-29.2 |
| 7 | 6 | He remade it for kids, and wanted to call it Rainbow Modeling *Compound.* | 29.60-33.5 |
| 8 | 6 | *Catchy.* **[TAG]** | 33.83-34.4 |
| 9 | 6 | Kay and her husband suggested *Play-Doh.* | 34.55-36.8 |
| 10 | 7 | It went on sale, children's TV showed it off, and sales *soared.* | 37.37-40.9 |
| 11 | 7 | Nine years later, the business sold for a reported three million *dollars.* | 41.03-45.0 |
| 12 | 8 | It has sold over three billion *cans.* | 45.71-47.6 |
| 13 | 8 | And in 2018 even its *smell* became a registered trademark. | 47.85-52.1 |

Phoneme override: Zufall -> `zˈuːfɔːl` (ZOO-fall; Kokoro said "zyoo-fall"). McVicker, Kroger, Cincinnati use Kokoro's defaults.
`hear.py --voice`: 9/13 lines exact. DIFFs are listening items, not wrong words: "Play-Doh started" heard "Playdough start" (check the -ed is audible), "Kay Zufall" heard "Keizufal",
"McVicker" heard "McVicar", "three million dollars" written "$3 million" by the recogniser. Re-run `timeline.py` then `align.py` after any text change.

## 3. Cast (all `stick()`; silhouettes must differ at phone size)
- **Housewife (1930s):** long apron (use `smock()` from ml in a pale blue `#cfe0ea`), `bun:1`, no hat. Shots 1, 3c, 4a. She is the "customer".
- **Cleo McVicker:** young, slim, `bowtie` red, slicked hair (no hat), sleeves rolled. Shot 2 only (he died in 1949; not shown or mentioned).
- **Noah McVicker:** older, `glasses:1`, `mus`, white lab smock (ml `smock()`), the product man. 2c, 3a, 6a-6b.
- **Kroger buyer:** `bowler`, ledger under arm, `tie` dark green. 2b only.
- **Joe McVicker:** young man in a suit, `tie` navy, a briefcase with "KUTOL" on it, no hat. 4b, 5d-5e, 6a-6b, 7d.
- **Kay Zufall:** `skirt` red `#c8372d`, `scarf` teal `#2a7f78`, `bun:1`, cardigan feel via scarf; the warmest colours in the film, so the eye follows her. 5a-5e, 6c-6d.
- **Bob Zufall:** `glasses:1`, `tie` maroon, a doctor's bag beside his chair (he was a doctor). 6d only.
- **Kids (3):** scale s ~.55 of the adults, no hats, one with `bun:1`, one with `scarf` yellow; stand a head-width apart (CLAUDE.md "no clumps"). 5c-5e.
- **TV host:** inside a 1950s TV screen, `cap`, generic, labelled "KIDS' TV" (no Captain Kangaroo likeness). 7b.
- **1965 buyer:** `top` hat, grey; label "GENERAL MILLS". 7d.
- **Modern kid:** `cap` worn backwards (yaw the hat), bright t-shirt colour via `scarf`? no: plain; scale .6. 8b-8d.
- Continuity: the **dough** is off-white `#efe6cf` until 7c (colours appear only after "1957"); soot-black `#2b2622` on the cleaning ball. The **1930s tin** (shot 1) is the same prop
  in 2c (empty shelf), 6a (relabelled) and 8d (on the shelf). Joe's briefcase appears every time he does.

## 4. Setting and negatives
1933 Cincinnati: a small brick soap factory with a chimney; a 1930s parlour with floral wallpaper (roses, cream ground), a coal stove with a pipe, a coal scuttle.
1950s: the same parlour with a gas radiator; the Kutol office with a wall chart; a New Jersey nursery classroom in winter (snow at the window, a small tree, low tables, cookie cutters);
the Zufalls' kitchen table; a department-store counter; a 1950s TV set; a boardroom. 2018/today: a plain modern living room with a shelf.
**Never:** plastic tubs or bright colours before 1957 (the first Play-Doh was off-white, in cardboard cans); any real logo (section 1); a telephone call between Kay and Joe (undocumented:
the Strong says he visited her school); Joe's cancer, Cleo's plane crash, Joe "dying broke", or anything about Kay being unpaid (single or weak sources, section 8);
Kay shown mixing or inventing the dough (Noah made the compound; she found the use and the name); a patent document (not narrated, and it names only Noah and Joe, which would read as an accusation).

## 5. Timeline (measured word times, absolute seconds; sub-shot cuts are proposals for `CUT_EP`, a word plus an offset)
Shot starts: 0 / 3.333 / 9.444 / 15.000 / 18.333 / 29.444 / 37.222 / 45.556, total 53.333 s.

**Shot 1 HOOK (0-3.33)**
- 1a 0-1.9, FIRST FRAME (must read without sound): medium, a soot-grey parlour wall. The housewife drags a fist-sized ball of off-white dough down the wall;
  at t=0 a clean stripe of rose wallpaper is already half drawn, so the premise is on frame 0. The ball's contact side is black. A plain tin on the floor: "WALLPAPER CLEANER".
  Tag top (y ~330): "BEFORE IT WAS PLAY-DOH". Caption "PLAY-DOH". Slow push-in. Sfx: dough squelch + long paper swish.
- 1b 1.9-3.33 ('wallpaper' 1.53, 'cleaner' 2.02): close-up insert (cut, >=1.4x): the ball rolls in a sweeping arc, roses appear under it; she peels it off, looks at the black side, then at the camera, deadpan (`expr:'smug'`).
  **Cover candidate: COVER_T ~1.2** (wall + stripe + tin + tag, no caption).

**Shot 2 THE BLUFF (3.33-9.44)**
- 2a 3.33-5.6 ('Cincinnati' 3.52): exterior wide: small brick factory, chimney smoke (FX.smoke), sign "KUTOL SOAP". Tag "CINCINNATI, 1933". Camera drifts right toward a window.
- 2b 5.6-7.85 ('Kroger' 6.88): office, medium: Cleo across a desk from the Kroger buyer; the buyer slides a contract ("15,000 CASES" big on it, Tier B: shown, not narrated);
  Cleo signs with a flourish and shakes hands (act() with overlap). Tag "KROGER (GROCERY CHAIN)".
- 2c 7.85-9.44 ('never made any' 8.06-8.61): hard cut, the back room: Cleo turns to Noah at an empty workbench; an empty shelf labelled "WALLPAPER CLEANER" with a cobweb.
  Cleo's grin freezes (`expr` happy -> shock via tween), sweat drop; Noah slowly shrugs. Music drops to silence on "any". Caption "NEVER MADE ANY".

**Shot 3 THE RECIPE (9.44-15.0)**
- 3a 9.44-11.9 ('mostly' 10.62, 'flour' 11.01, 'salt' 11.61): top-down bowl insert (`bigArm`-style ink arms): a sack pours a white puff (FX.puff) on 'flour', a shaker taps on 'salt'; labels pop beside each.
- 3b 11.9-13.1 ('water' 12.14): a jug pours; Noah's arms knead; the dough rises into a smooth ball; tag "FLOUR + SALT + WATER".
- 3c 13.1-15.0 ('wall' 13.27, 'soot' 14.32): parlour wide (the shot-1 set): coal stove puffing; the housewife rolls the ball down a grey wall in long strokes; three clean stripes; she holds up the black ball proudly. Tag "COAL SOOT" with an arrow at the wall.

**Shot 4 THE CRASH (15.0-18.33)**
- 4a 15.0-16.75 ('stopped burning coal' 15.62-16.22): same parlour, same framing as 3c: the coal stove slides out of frame and a gas radiator slides in (whoomp off, ting on);
  the wall stays clean; the housewife stands with the ball, nothing to clean; she slowly lowers it. Tag "OIL & GAS HEAT".
- 4b 16.75-18.33 ('plummeted' 17.41): Kutol office: a wall chart, the sales line drops off the bottom of the board and the board tilts; Joe (first appearance, no tag yet) slumps; the factory chimney outside the window stops smoking. Tag "1950s". Trombone fall.

**Shot 5 THE TEACHER (18.33-29.44)** (re-hook: "Until", 18.49)
- 5a 18.33-21.2 ('nursery school teacher' 18.86-19.65, 'Kay Zufall' 20.51): snow at the window of a small classroom; Kay turns from the blackboard to camera; tags "KAY ZUFALL" then "NURSERY SCHOOL TEACHER, NEW JERSEY".
- 5b 21.2-23.95 ('holiday decorations' 22.30-22.84): she reads a newspaper at her desk; above her a thought cloud: a tin of wallpaper cleaner, an arrow, a star ornament (ml's `cloud()`); her brows go up.
  No invented headline on screen; the cloud carries it, and it shows an ornament, not the word "Christmas" (the sources say "holiday" or "Christmas").
- 5c 23.95-25.25 ('loved' 24.56): three kids at a low table press cookie cutters into off-white dough; stars and bells; one licks a finger and grimaces (salty: dramatisation); the small tree gets dough ornaments.
- 5d 25.25-27.35 ('told the man running the company' 25.62-26.58): Kay marches toward the door holding a dough star; whip pan to the doorway.
- 5e 27.35-29.44 ('brother-in-law' 27.55, 'Joe McVicker' 28.34): Joe in the doorway with the KUTOL briefcase, looking from the star to the kids' tree; brows up, slow grin (act()).
  Tags "JOE McVICKER" and "HER BROTHER-IN-LAW, RAN KUTOL". (Strong: he visited her school and liked what he saw.)

**Shot 6 THE NAME (29.44-37.22)** (payoff)
- 6a 29.44-31.15 ('remade it for kids' 29.71-30.33): factory: the same vat and machine; Noah and Joe watch a 1930s tin slide along a belt, the "WALLPAPER CLEANER" label is peeled off.
- 6b 31.15-33.6 ('Rainbow Modeling Compound' 31.95-32.91): Joe unrolls a label for the new can: "KUTOL'S RAINBOW MODELING COMPOUND", so long it wraps around the can twice and trails on the floor; Noah nods proudly. Brass fanfare that sputters.
- 6c 33.6-34.45 ('Catchy.' 33.83): reaction close-up: Kay, one eyebrow up, holding a cookie cutter. Music silent. (Visual half of the dry tag.)
- 6d 34.45-37.22 ('Kay and her husband' 34.55-35.01, 'Play-Doh' 36.22): the Zufalls' kitchen table, night: crumpled paper balls, Bob scribbling; on 'Play-Doh' Kay rips the long label off the can and slaps on a short one: **PLAY-DOH**. Ink stamp slam + glock sting. Tag "KAY & BOB ZUFALL".

**Shot 7 TAKE-OFF (37.22-45.56)**
- 7a 37.22-38.85 ('went on sale' 37.60-37.76): department-store counter, a pyramid of off-white PLAY-DOH cans; a shopper picks one. Tag "1956".
- 7b 38.85-40.85 ('TV' 38.95, 'soared' 40.49): a 1950s TV: the host squeezes dough on screen; two kids on the rug point at it; at ~40.15 cut to Joe's office chart: the sales line shoots up and out of the top of the frame (mirror of 4b). Tag "KIDS' TV".
- 7c 40.85-42.85 ('Nine years later' 41.03-41.61): `calendar()` pages fly 1956 -> 1965; red, yellow and blue cans join the white one on a shelf as the years pass (colours by 1957).
- 7d 42.85-45.56 ('reported three million dollars' 43.32-44.49): boardroom: Joe slides the can across the table; the top-hat buyer slides back a briefcase that pops open with cash; tags "GENERAL MILLS, 1965" and big "$3,000,000".

**Shot 8 PAYOFF / BUTTON (45.56-53.33)**
- 8a 45.56-47.7 ('three billion cans' 46.35-47.15): cans stack into a tower; camera tilts up as it rises out of frame (no ceiling); tag "3,000,000,000+ CANS".
- 8b 47.7-49.85 ('2018' 48.09): a modern living room; tag "2018"; the modern kid pops a can, sniffs, eyes close blissfully; scent wisps curl up. (Kokoro pauses 1.5 s after "2018": the sniff fills it.)
- 8c 49.85-52.1 ('smell' 50.07, 'trademark' 51.49): a big "®" stamp slams onto the wisps on 'trademark'; tag "REGISTERED TRADEMARK".
- 8d 52.1-53.33: the kid rolls the dough into a ball and sets it on a shelf next to the old 1930s "WALLPAPER CLEANER" tin from shot 1; slow push; hold. No title card.

## 6. Audio map (Stage C writes `vo/sound.py` and `vo/bed.py`; one tempo, BPM 108)
- 1-3: bouncy 1930s domestic jaunt (pizzicato bass, clarinet, brushed snare). Drop to silence on "any" (8.6 s), back in on "Their recipe".
- 4: the arrangement thins; trombone fall on "plummeted" (17.41; VSCO `Brass/OldTrombone/Fall` is in setup.sh).
- 5: glockenspiel + sleighbells, light (snow, classroom); `Percussion/Glock` and `Sleighbells_Hit` are in setup.sh.
- 6: a mock-grand brass phrase under "Rainbow Modeling Compound" that sputters out; silence on "Catchy." (33.83); one bright glock note on "Play-Doh" (36.22).
- 7: upbeat 1950s jingle feel on the same grid; a cash-register `ting` on "dollars" (44.49).
- 8: warm and quiet; one glock note under the final shelf.
- Foley (synth `engine/sfx` or Kenney): dough squelch and wallpaper swish (1, 3c), handshake and pen scratch (2b), `gulp` (2c), flour `poof` (11.01), salt shake (11.61), water pour (12.14),
  stove clunk out / radiator `ting` in (4a), `slide_down` (4b), cookie-cutter clicks (5c), door knock (5e), `paper_rip` (36.0), `ink_slam` (36.2 and 51.5), cash `ting`, can clinks (8a), sniff (48.6).
- Listen for (Farrukh): "Zufall" (ZOO-fall), "McVicker", "Kroger", the beat before "Catchy.", and that the music never fights the voice.

## 7. Continuity
Off-white dough until 7c; the soot ball is black only on its contact side. The 1930s tin: shots 1, 2c, 6a, 8d. Kay's red skirt and teal scarf in every shot she appears; Joe always carries the briefcase.
The parlour in 1, 3c and 4a is one set with the same wallpaper and camera, so the stove -> radiator swap reads as change, not a new place.

## 8. Sources and fact tiers
**Tier A (several independent sources; narrated):**
- Kutol, a Cincinnati soap company, made a soft compound to remove coal soot from wallpaper; in 1933 Cleo McVicker contracted with Kroger to make ready-made wallpaper cleaner;
  Kutol had never made wallpaper cleaner before; Noah McVicker's formula was flour, salt and water (The Strong; Reminisce 2020; Today I Found Out; Smithsonian).
- Sales fell from the early 1950s as homes moved from coal to oil and gas (The Strong; Smithsonian; HuffPost).
- Kay Zufall, a nursery school teacher and Joe McVicker's sister-in-law, read about using wallpaper cleaner for holiday/Christmas decorations; her pupils loved it (Smithsonian; NJ.com via Wikipedia; TIFO; HuffPost "ornaments").
- Joe McVicker ran Kutol after his father Cleo died in 1949 (The Strong). The McVickers wanted "Rainbow Modeling Compound"; Kay and her husband Robert (Bob) suggested "Play-Doh"
  (Smithsonian; NJ.com/Hatala 2014; Zufall Health obituary of Robert Zufall; TIFO).
- On sale 1956 (Rainbow Crafts); ads/appearances on Captain Kangaroo, Ding Dong School and Romper Room; sales soared (The Strong; Smithsonian; Walsh, *Timeless Toys*, 2005).
- General Mills bought Rainbow Crafts in 1965 (The Strong; Smithsonian) for $3 million (Walsh; Ohio History Central; TIFO).
- More than 3 billion cans sold (Fortune via Smithsonian, 2019). Scent registered as a US trademark in May 2018 (Smithsonian; Washington Post; CNET).
**Tier B (show, don't narrate):** 15,000 cases on the Kroger order (TIFO; The Artful Parent and Glimpses of Canadian History citing Kutol's own "Kutol's Story"); "KUTOL'S" in the first name (TIFO; Cincinnati.com via Geeks Who Drink);
off-white first, red/yellow/blue by 1957 (The Strong; Reminisce); Joe visiting the class (The Strong; Reminisce); "Christmas" specifically (TIFO, pgpedia, Artful Parent; Smithsonian says "holiday"); New Jersey (NJ.com; Princeton obituary of Robert Zufall: Dover, N.J.).
**Tier C (contested; kept out):** 1954 vs 1955 for Kay's discovery; whether Kroger asked or Cleo pitched (narration says only "agreed"); the $5,000 penalty (not shown either); who founded Rainbow Crafts (Joe; Joe and Noah; plus Bill Rhodenbaugh);
whether Kay got money or credit (one source says neither); Joe's cancer at 25 and dying broke (one source); detergent removed / almond scent (one source); "invented" vs "first sold" year (1912 founding vs 1933 cleaner).
**Not a conflict:** "more than 2 billion cans" (The Strong, older page) vs "more than 3 billion" (Fortune via Smithsonian, 2019): the count grew; narration uses the newer figure. The 1958 sales of nearly $3 million (Walsh) are a different number from the 1965 sale price; don't mix them on screen.

Key sources: The Strong National Museum of Play, "The History of Play-Doh: Good Clean Fun" (museumofplay.org); Smithsonian Magazine, "The Accidental Invention of Play-Doh" (2019);
Wikipedia "Play-Doh" (citations: Walsh 2005, NJ.com 2014, Ohio History Central, US Patent 3,167,440); Today I Found Out, "Play-Doh was Originally Wallpaper Cleaner"; HuffPost UK (2018); Reminisce (July 2020) via PressReader;
Zufall Health, "Remembering Dr. Bob"; Princeton Alumni Weekly memorial, Robert B. Zufall '45.

## 9. Caption and pinned comment (draft; Stage D finalises)
Caption: "Play-Doh started out as a cleaner for scrubbing coal soot off wallpaper. A nursery school teacher turned it into a toy, and saved it from being called Rainbow Modeling Compound. 🎨 What did you make with it first? #history #playdoh #toys #animation #didyouknow"
Pinned: key sources in plain words, plus: "Accounts differ on some details: whether Kay found it in 1954 or 1955; whether Kroger asked Kutol for a cleaner or Cleo McVicker offered one;
who founded Rainbow Crafts (Joe McVicker, his uncle Noah, and Bill Rhodenbaugh are all named); and whether she read about Christmas ornaments or holiday decorations in general.
The $3 million sale was to General Mills in 1965. The scent trademark was registered in May 2018."

## 10. Risks
- **Biggest build cost:** the top-down bowl insert (3a-3b), the TV-in-a-room shot (7b), the can tower (8a). Reuse ml's `cloud()`, `envelope`-style props, `calendar()` from 30_world.js.
- **Middle sag:** shot 7 is the most explanatory (launch, TV, sale). Keep it gag-driven: the chart line shooting out of the frame, the cash briefcase popping. If the draft feels slow, cut 7c to a 1.2 s calendar whip.
- **Faces at phone size:** the kids (s ~.55) need a head-width each; the "Catchy." close-up (6c) must be big enough that one eyebrow reads.
- **Hook frame:** the soot vs clean-stripe contrast must survive the paper grade; check a greyscale contact sheet.
- **Ears:** Claude cannot hear. Names (Zufall, McVicker), the "Catchy." beat and the music balance go on Farrukh's listening list.
- **One-source temptations:** Joe's cancer, Kay never being paid, Joe dying broke. Compelling, but single-sourced; kept out on purpose.

## 11. Handoff (paste into a new chat)
Repo Syed-Daniyal-Ashraf/stick-historian (push access), branch `don-port`, episode `pd` (Play-Doh started out as wallpaper cleaner). **Stage C: build.** Model: Sonnet 5.5, medium effort.
Read CLAUDE.md, ENGINE.md (the STICK RIG, "Acting helpers and motion blur"), `ml/brief.md` sections 1, 3 and 13-14 (the look and the stick-rig lessons), then `pd/brief.md` (all of it).
Locked: narration and voice (`pd/vo/timing.json`, aligned 136/136 words, 53.33 s, BPM 108), shot structure and sub-shots (section 5), cast and continuity (3, 7), sources (8), trademark rules (1).
Open: all visuals: `src/meta.js` (copy ml's), `src/props.js` (copy ml's helpers, new sets), `src/shots.js`, `src/defs.html`, `CUT_EP`, `COVER_T`; `vo/sound.py` and `vo/bed.py` (audio map, section 6).
Stick rig only. Poses never snap (`SKEL.mix`/`seq`, `act()`). Hook frame must read with no sound at t=0.
Missing locally: assets (`bash scripts/setup.sh`) and Python voice tools. Do not regenerate the voice; if you must, run `timeline.py` then `align.py` and check `verify.js` `under025`.
Done = `verify.js pd` PASS, `motion.js pd` PASS on the draft, SAFE=1 contact sheets checked (greyscale for the hook), brief updated (section 13), committed and pushed. No final export (Stage D does it, on Opus, medium).
Known problems: none yet. Expect the top-down insert (3a) and the TV shot (7b) to be the hard ones; log issues in section 13.

## 12. Independent fact review (2026-12-10, fresh Sonnet agent, script + planned on-screen text, no conclusions given, own searches)
Every narrated line came back SUPPORTED or SUPPORTED WITH CAVEAT; none unsupported. Applied (voice regenerated, `timeline.py` + `align.py` rerun, `hear.py --voice` same name flags):
1. Hook "Play-Doh was invented to clean wallpaper" -> "Play-Doh started out as wallpaper cleaner" (the toy was a reformulation; detergent out, colour and scent in).
2. "Their recipe: flour, salt and water" -> "mostly flour, salt and water" (some accounts add other ingredients).
3. "Christmas decorations" -> "holiday decorations" (Smithsonian says holiday; Christmas is secondary). The ornament and snow visuals stay.
4. "the company sold for three million dollars" -> "the business sold for a reported three million dollars" (the $3M is in Walsh, Ohio History Central and others, not in the Strong or Smithsonian; what sold was Rainbow Crafts, not Kutol).
5. "And today, even its smell is a registered trademark" -> "And in 2018 even its smell became a registered trademark" (USPTO reg. 5,467,089, 15 May 2018; current status after the maintenance deadline not confirmed).
Kept, with the reviewer's caveat noted: "15,000 CASES" on the contract (secondary sources only; shown, not narrated); "NEW JERSEY" in Kay's tag (NJ.com, nj1015, and the Princeton memorial of Robert Zufall: practised in Dover, N.J.);
"KUTOL'S RAINBOW MODELING COMPOUND" on the long label (the name is consistent across Wikipedia/NJ.com, TIFO and Cincinnati.com, though the Strong and Smithsonian don't mention it); "over three billion cans" (see section 8).
Stage D runs the review again on the finished frames (CLAUDE.md quality gate).

## 13. Stage C results
(empty)
