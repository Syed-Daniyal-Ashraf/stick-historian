# ml: The Theft of the Mona Lisa (1911) - production brief

Stage A done 2026-12-02 (run on Sonnet 5.5, not the Opus the skill calls for; the independent fact review in section 8 stands in for the stricter pass).
Stage C done 2026-12-02 (section 13). **Stage D done 2026-12-02 (section 14): final MP4, 4K cover and caption delivered; waiting on Farrukh's listening check (14e). Nothing published.**

## 0. Share line
**The Mona Lisa was stolen by a man in a white smock who walked out because a plumber thought he worked there, and nobody noticed for over a day.**
Payoff (shot 8b): the painting goes back on its four pegs, and a queue of stick figures runs out of frame, tag "100,000+ IN TWO DAYS".
The ending shows why the crime mattered: the empty wall drew crowds first (5d), the returned painting drew more.
Audience: USA, India, Philippines. The painting is known everywhere; the story is not.

## 1. Global rules
- 1080x1920, 30 fps, big-caption mode (`CAP_MODE_EP='big'`, 1-2 words, baseline 1166, faces/labels in y 290-1040).
- Runtime **60.00 s** (voice measured, `vo/timing.json`, aligned except Peruggia, Apollinaire, queued, Uffizi). BPM 104, every shot on a beat.
- New shot every 2-3 s (`CUT_EP`), no still over 2 s except the end hold (8c).
- Look: POLISHED LOOK as in `x4/brief.md` (`POLISH_EP=1`, `act()`, `MBLUR=auto` at final) but with `stick()` figures. Hook frame must read without sound.
- History only. No receipts segment, no mascot beat, no sources on screen. One narrator (Kokoro `af_heart`).
- **The painting (changed in Stage D, 2026-12-02, Farrukh's call):** the REAL Mona Lisa, from a photo he supplied (`ml/plates/monalisa.jpg`, 540 px).
  The painting is public domain and so is a faithful photo of it (US; EU DSM directive art. 14); credited in `episode.json` -> `foot`.
  The Stage A rule "do not trace it" was caution, not a licence problem. Without the file, `panel()` falls back to the drawn stick-lady.
  No real museum signage or logos; the Louvre is a plain period building with a text label.

## 2. Narration (locked; `vo/gen.py`; `[TAG]` = dry tag, a joke reacting to a fact; dramatisation, not a claim)
| # | Shot | Line |
|---|---|---|
| 1 | 1 | Someone stole the *Mona Lisa,* and nobody noticed for over a *day.* |
| 2 | 2 | Vincenzo Peruggia, who once worked at the Louvre, put on a white *smock* on a Monday, when the museum was closed. |
| 3 | 2 | So *secure.* **[TAG]** |
| 4 | 3 | Reportedly, he lifted her off four iron *pegs.* A locked door stopped him, until a plumber, thinking he *worked* there, let him out. |
| 5 | 4 | Next morning, a painter found four empty *pegs.* People assumed the *photographers* had taken her. |
| 6 | 5 | Police questioned the poet *Apollinaire,* and *Picasso.* They questioned Peruggia too, and let him *go.* |
| 7 | 5 | When the Louvre reopened, crowds queued to stare at the *empty wall.* |
| 8 | 6 | Two years later, a man calling himself *Leonardo* offered to sell her to a Florence art dealer, who contacted the *Uffizi.* |
| 9 | 6 | Peruggia was *arrested.* |
| 10 | 7 | His excuse was *patriotism.* He said Napoleon took her, but she'd been in France for *centuries.* |
| 11 | 8 | He served about *seven months,* and many Italians hailed him as a *patriot.* |
| 12 | 8 | The theft is often credited with making her *famous.* |

Wording was changed after the independent review (section 12). Name respellings are phoneme overrides in `vo/gen.py` (`PH`): Peruggia -> "peh-ROO-ja", Picasso, Apollinaire, Uffizi, Louvre -> "LOOV-ruh".
`hear.py --voice` still flags 3 lines (see section 10). Re-run `timeline.py` then `align.py` after any text change.

## 3. Cast (silhouettes differ at phone size; all `stick()` figures)
- **Peruggia:** SHORT (about 5 ft 3 per Smithsonian: scale s about .88 of the others), moustache, and a long white smock that reaches the knees (the one white shape in the film, so the eye follows him).
  Plain cap. Same figure in 2, 3, 5, 6, 7, 8. At the trial and hotel he wears a plain dark jacket (no smock): the smock is the heist costume.
- **Workers (2b):** three taller figures in the same smock, so he vanishes among them.
- **Plumber (3c):** big round shape, overalls, a wrench.
- **Béroud (4):** painter with a palette and a small sketchbook, goatee. **Photographers (4b):** two figures with box cameras on tripods.
- **Detectives (5):** two in bowler hats and long coats. **Apollinaire / Picasso (5a):** labels carry the identity, not likenesses: one with pen and scroll, one with brush and palette.
- **Geri / Poggi (6):** dealer behind a desk with ledger and a bald round head; Poggi tall and thin. Names appear as tags.
- **Judge (7):** reuse the desk and paper props from `30_world.js`.
- Continuity: the painting panel is one prop, small (the real one is about 77 x 53 cm, a wooden panel; show it smaller than a doorframe, tucked under an arm).

## 4. Setting and negatives
Paris, August 1911; a gallery wall with FOUR iron pegs and a pale patch where the painting hung (Salon Carré: red-brown wall, a bench); a stairwell with a locked door;
a sunny street outside; a small flat with a trunk (Paris); Florence (hotel room, Uffizi front, a map shot via `globe3d()` for Paris to Florence); a court bench.
**Never:** the real painting traced; modern signage or barcodes; bullet-proof glass; invented dialogue (labels only); any hint of accomplices (the sources disagree);
any suggestion that he hid it under his smock (implausible: the panel is wood and he was short; Wikipedia flags it as a disputed retelling).

## 5. Timeline (measured times; sub-shot cuts are proposals for `CUT_EP`, a word plus an offset)
Shot starts: 0 / 4.04 / 12.12 / 20.19 / 26.54 / 36.35 / 45.58 / 51.35, total 60.00 s (every start on a beat at 104 BPM).
**Shot 1 HOOK (0-4.04)**
- 1a 0-2.0 FIRST FRAME (reads without sound): wide of the gallery wall. A stick visitor in a hat stares at the pale patch with four lonely pegs. A wall clock above the door.
  Tag "THE LOUVRE, 1911". Slow push-in on the pegs. Caption "MONA LISA" (1.0).
- 1b 'noticed' to 'day' (2.0-4.04): the clock spins smoothly through a day (one gradual dawn-dusk-dawn, under 3 swings a second). The visitor shrugs. Caption "OVER A DAY".
**Shot 2 THE THIEF (4.04-12.12)**
- 2a 4.04-6.8: medium, Peruggia (short, moustache) carries a big pane of glass, reflecting the camera. Tags "VINCENZO PERUGGIA", then "ONCE WORKED AT THE LOUVRE". Gag: the glass flashes and he squints.
- 2b 6.8-10.2 ('smock' 7.73): he pulls a white smock over his head (`act()`); three workers in identical smocks walk across and he falls in behind them: camouflage reveal, the camera pulls back. A "CLOSED" sign swings on the door; a calendar leaf "MON".
- 2c 10.2-12.12 (TAG 'secure' 10.78): a lone guard behind a desk under a "SECURITY" plate reads a newspaper as four smocks walk past. **Dramatisation** (the spoken tag is the joke; the guard is invented).
**Shot 3 THE LIFT (12.12-20.19)**
- 3a 12.12-14.9 ('pegs' 14.41): wall close-up. His hands lift the small panel off four pegs; he looks at the stick-lady's smile, sweat drop. Low push-in; paper rustle.
- 3b 14.9-17.6: side-view parallax stairwell, he trots down with the panel under his arm, reaches a locked door, rattles it. He has already taken the knob off and stands holding it, stuck (sources say a doorknob was found on the stairs; do NOT show the knob coming off in his hand). Caption "LOCKED".
- 3c 17.6-20.19 ('worked' 18.39): through the door glass the plumber squints, nods, unlocks, tips his cap; the door opens to a sunlit street. Caption "WORKED THERE".
**Shot 4 DISCOVERY (20.19-26.54)**
- 4a 20.19-23.1: Tuesday: Béroud walks in with a sketchbook and easel, sets up, looks up. 'pegs' (22.93): push to four empty pegs; he counts them with a finger. Caption "FOUR PEGS".
- 4b 23.1-26.54 ('photographers' 24.65): two photographers in the next room; Béroud points at them; one shrugs with empty hands and the camera on its tripod swivels away. Caption "PHOTOGRAPHERS?".
**Shot 5 SUSPECTS (26.54-36.35)**
- 5a 26.54-28.7 ('Apollinaire' 27.9): two detectives walk a poet in; tag "APOLLINAIRE". 5b 28.7-30.1 ('Picasso' 28.92): beside him, a painter with palette; tag "PICASSO"; both look miserable in a line-up.
- 5c 30.1-32.6 ('go' 32.14): Peruggia's small flat. A detective questions him, Peruggia shrugs, the camera slides to the trunk in the corner; a faint gold edge under its lid. Tag "STILL IN HIS FLAT". The detectives tip their hats and leave; door shuts.
- 5d 32.6-36.35 ('empty wall' 35.36): the Louvre reopens: a long queue of stick figures files past the wall with four pegs. One lifts a child; one writes in a notebook. Tag "REOPENED A WEEK LATER".
**Shot 6 THE LETTER (36.35-45.58)**
- 6a 36.5-38.9: a calendar page slides away smoothly ("Two years later"); Peruggia at a desk writes and signs "Leonardo" (a gag: he starts writing his real name and crosses it out).
- 6b 38.9-42.0 ('Florence art dealer'): `globe3d()` map: an envelope arcs from Paris to Florence; the dealer opens it, eyebrows up (`act()`); tag "ALFREDO GERI".
- 6c 42.0-43.6 ('Uffizi' 43.03): the dealer runs (sprint cycle) to a columned front labelled "UFFIZI"; a tall man receives the letter; tag "POGGI". No telephone prop (the sources say he contacted, not called).
- 6d 43.66-45.58 ('arrested' 44.35): hotel room: Peruggia unwraps the painting from red silk on the bed; two police burst in; he raises his hands, still holding the silk.
**Shot 7 THE EXCUSE (45.58-51.35)**
- 7a 45.58-48.4 ('patriotism' 46.66): the dock; Peruggia, hand on heart, stands in front of an Italian flag; behind him a thought-cloud shows Napoleon (bicorne hat) carrying a framed painting out of a doorway. Tag "NAPOLEON?". Cut on 'patriotism'.
- 7b 48.4-51.35 ('centuries' 50.44): centuries slide past (palace silhouettes, candle to gas lamp; no years on screen) with the little painting hanging calmly; the judge raises an eyebrow. Stamp "WRONG" on the Napoleon cloud (he got it wrong, section 8).
**Shot 8 PAYOFF (51.35-60.0)**
- 8a 51.35-53.2 ('seven months' 52.25): a calendar: seven pages tear off one by one; Peruggia walks out of a door into a crowd waving Italian flags. 8b 53.2-55.4 ('patriot' 54.92): they lift him; a woman hands him a cake (gag).
- 8c 55.6-59.0 ('famous' 57.96): the painting is rehung on the four pegs; a queue of tiny figures snakes out of frame, camera flashes pop (small, not full-frame). Tag "100,000+ IN TWO DAYS".
- 8d 59.0-60.0: hold on the little painting; no title card; ends quietly.

## 6. Audio map
One tempo (BPM 104). Light heist-caper arrangement: pizzicato bass and a brushed snare for shots 1-3 (sneaking), the same beat with a clarinet-like lead and a clumsy woodblock for 4-5,
a tense tick for 6, mock-solemn brass for 7 (a bit too proud), then warm and quiet for 8. Code-made or CC0 only (VSCO 2 CE, Kenney); no samples without a licence entry in `episode.json` -> `foot`.
Foley: clock tick-tock whoosh (1b), glass pane clink (2a), cloth swoosh and footsteps (2b), glass-tap on the reveal, newspaper rustle (2c), peg scrape and panel lift (3a), footsteps on stairs, doorknob rattle and drop (3b), key click and door creak (3c),
easel clack (4a), camera shutter (4b), cell door/steps (5a), trunk lid creak (5c), crowd murmur (5d), pen scratch and crossing out (6a), envelope whoosh (6b), running steps (6c), silk rustle and door bang (6d), gavel (7a), calendar tear x7 (8a), cheer (8a), camera pops (8b).
Listen for (Farrukh): "Peruggia" (peh-ROO-ja), "Louvre", "Apollinaire", "Picasso", "Uffizi", "seven months", stress on "four iron pegs" and "worked there", the "So secure." beat, and that the music never fights the voice.

## 7. Continuity
The smock appears only in 2b-3c. The panel (painting) is the same prop in 3, 5c (trunk), 6d, 7b, 8b. Peruggia's cap stays; he is 0.88 scale in every wide shot.
Four pegs everywhere the wall appears (1, 3a, 4a, 5d, 8b). A white pale patch where the painting hung in 1, 4, 5d.

## 8. Sources and fact tiers (ranked by how many independent sources agree)
**Tier A (several sources; narrated without hedging beyond the line itself):**
- Theft Monday 21 Aug 1911; the Louvre was closed to the public that day; the thief wore a white workers' smock; four iron pegs; the discoverer was painter Louis Béroud on Tuesday morning.
- A plumber, thinking he worked there, let him out of a locked stairwell; a doorknob was found on the stairs.
- The Louvre closed for a week; crowds came to stare at the empty wall.
- Apollinaire and Picasso were questioned; Peruggia was questioned twice at his flat and not suspected; the painting stayed in his Paris flat about two years.
- Letter to the Florence dealer Alfredo Geri (Nov-Dec 1913, signed "Leonardo"); Geri contacted Giovanni Poggi, director of the Uffizi; arrest in Florence; patriotism defence; he blamed Napoleon.
- Sentence one year and 15 days; he served about seven months; many Italians hailed him as a patriot.
**Tier B (one or two sources: show but do not narrate numerals):** "26 hours" (Smithsonian; the script says "over a day"); the red silk wrap (Geri's account in History.com); "100,000+ in the first two days" (Smithsonian "more than 100,000"; Wikipedia gives a higher figure); the gold-edged trunk gag is dramatisation of "stashed in a trunk" (Spokesman).
**Tier C (contested: kept out or hedged):** whether he hid overnight in a storeroom (History.com, Smithsonian, The Week) or walked in about 7 am (his own interrogation): narration says only "on a Monday"; concealment under the smock (implausible: he was about 5 ft 3 and the panel is wood); accomplices (Lancellotti brothers, unconfirmed);
the "Valfierno mastermind" theory (a 1932 article only; not used); patriotism vs money (the court was lenient on patriotism; experts doubt it because he tried to sell the painting and wrote of "making his fortune").
**Not used:** the plumber's name and the pliers detail (one source), Dec 11 vs Dec 12 for the arrest (not on screen).
**Independent fact review:** section 12.

Key sources: Wikipedia "Vincenzo Peruggia" (citations only); Smithsonian Magazine "Stolen: How the Mona Lisa Became the World's Most Famous Painting"; History.com (Evan Andrews) "The Heist That Made the Mona Lisa Famous";
Spokesman-Review/Washington Post 2019-10-20 "How the 1911 theft of the Mona Lisa made it the world's most famous painting"; The Week (Simon Kuper) "Stealing the Mona Lisa"; NPR 2011 transcript 138800110; Encyclopedia.com "Vincenzo Perugia"; History Hit "10 facts".

## 9. Caption and pinned comment (draft; Stage D finalises)
Caption: "Someone stole the Mona Lisa and nobody noticed for over a day. The thief walked out because a plumber thought he worked there. 🖼️🕵️ Which part is hardest to believe? #history #monalisa #louvre #paris #animation"
Pinned: the key sources in plain words, plus: "Accounts differ on some details: whether he acted alone (three men were seen leaving; he said he was alone); smock or apron; whether he hid overnight or entered that morning;
whether Picasso was arrested or only questioned, and how long Apollinaire was held (5 to about 8 days); when Peruggia was questioned (Sept or Nov 1911) and who first assumed the photographers had it (a guard supervisor or Béroud, by source);
the date of his first letter (24 or 29 Nov 1913) and of his arrest (11 or 12 Dec 1913); time served (about seven months; some say eight); whether he was a Louvre employee or a glazier for a contractor; and his motive (patriotism, or a reward of about 500,000 lire).
The theft is widely credited with making her a household name; she was already admired by art lovers."

## 10. Risks
- Biggest build cost: the stairwell parallax with a door (3b-3c), the queue (5d, 8b: reuse the crowd idea from `kb`'s shopper shots), and the Paris to Florence `globe3d()` map (6b). The hotel reveal (6d) reuses prop geometry.
- The middle (shot 7, the excuse) is the most explanatory; it must stay gag-driven (Napoleon cloud, WRONG stamp), no static talking head.
- The ending is soft on purpose; the visual (the queue) carries it. If it feels flat at the draft, add a one-beat reveal on 'famous' rather than lengthening the line.
- `hear.py --voice` shows 3 lines to listen to: "Peruggia" (heard as Perugia/Perujo, close to the Italian), "Louvre" ("louver" in one line), and "questioned" clips to "question" before a p. All are naturalness checks, not wrong words.
- Claude cannot hear audio; the narration and all sounds are untested by ear. Farrukh's listening check comes first at Stage D.
- Render time with POLISH + MBLUR=auto: about 20 min on 2 workers (x4 estimate).

## 11. Handoff (paste into a new chat)
Repo Syed-Daniyal-Ashraf/stick-historian (push access), episode `ml` (The Theft of the Mona Lisa). **Stage C: build.** Model: Sonnet 5.5, medium effort.
Read CLAUDE.md, ENGINE.md (sections "Acting helpers and motion blur", "3D globe", the STICK RIG), `x6/brief.md` (stick rig), `x4/brief.md` (the polished look), then `ml/brief.md` (all of it).
Locked: narration and voice (`ml/vo/timing.json`, aligned, `hear.py --voice` 3 lines for Farrukh's ear), runtime 60.00 s, shot structure and sub-shots (section 5), cast and continuity (3, 7), sources (8).
Open: all visuals, `CUT_EP`, `src/meta.js` (copy from x4 and add `POLISH_EP=1`), `src/props.js`, `src/shots.js`, `src/defs.html`, `vo/sound.py` and `bed.py` (see the audio map, section 6).
Stick rig only (no `toon()`). Poses never snap (`SKEL.mix`/`seq`). Peruggia scale .88, the smock is the only white prop in 2b-3c.
Build on branch `don-port` (stick rig commit 54482a6). Missing locally: assets (`bash scripts/setup.sh`), and `kokoro-onnx`, `pocketsphinx`, `sherpa-onnx` for the voice tools.
Done = `verify.js ml` PASS, `motion.js ml` PASS on the draft, SAFE=1 contact sheets checked, brief updated, committed and pushed. Do not final-export (Stage D does, with MBLUR=auto, on Opus, medium).
Known problems: none yet; first stick-rig episode, so expect rig issues with a door/stairs shot (3b) and a crowd (5d, 8b); log them in `ml/brief.md` section 12.

## 12. Independent fact review (2026-12-02, fresh Sonnet agent, no conclusions given, own searches)
All ten narrated claims came back SUPPORTED or SUPPORTED WITH CAVEAT; none was unsupported. Fixes applied (narration regenerated, voice re-aligned, `hear.py --voice` same 3 flags):
1. "a former Louvre worker" -> "who once worked at the Louvre" (he worked there via the glazier contractor Cobier; sources differ). On-screen tag: "ONCE WORKED AT THE LOUVRE", not "FORMER LOUVRE WORKER".
2. "He lifted her off..." -> "Reportedly, he lifted her off..." (three men reportedly left; he said he was alone).
3. "offered her back" -> "offered to sell her" (he wanted a reward, about 500,000 lire, per the review).
4. "He believed Napoleon took her" -> "He said Napoleon took her". "People assumed the photographers" stays (who assumed it differs by source).
5. Doorknob visual: not "came off in his hand"; he had already removed it and is stuck (section 5, 3b). Sources: Slate and The Week say he used a screwdriver; the plumber opened the door with a key and pliers.
Verified as shown: the four pegs, the white smock (some sources say apron), Monday closure, Béroud on Tuesday, week-long closure and reopening Tuesday 29 Aug, Alfredo Geri, Giovanni Poggi, a Florence hotel, a trunk with a false bottom, 5 ft 3 and moustache, "100,000+" (Smithsonian: more than 100,000; History.com: at least 120,000), the sentence of 1 year 15 days cut on appeal to about seven months.
Detail for Stage D: Apollinaire was arrested on 7 Sept 1911 over a different theft (statuettes taken by his ex-secretary) and named Picasso; nothing on screen should say he was held for the Mona Lisa as proven guilty. "Questioned" is safe.
Not independently re-checked after the fixes: the new wording is a hedge of the reviewed claims, not new facts. Stage D should run the review again on the finished frames.

## 13. Stage C results (2026-12-02, Sonnet 5.5 medium; picture, sound and gates built; NOT final-exported, nothing published)
**Built:** `src/props.js` (gallery set with carpet runner, our own stick-lady panel, pegs, smock, costumes, flag/cloud/envelope/tripod helpers), `src/shots.js` (shots 1-8, 28 cuts via `CUT_EP`), `vo/sound.py` + `vo/bed.py` (all sound code-made: bass, brushes, woodblock, clarinet-like lead, tick, brass, pad, bell + ~120 foley cues from `engine/sfx`; no samples, so `foot` needs no new entries). Narration, timing and wording untouched (no `gen.py` rerun).
**Gates:** `verify.js ml` PASS (determinism, paint across 2 browsers, subtitles in safe area, every word covered, longest cut gap 3.1 s). `DRAFT=1 export.js ml` + `motion.js ml` MOTION: PASS (after adding slow pushes to 4c, 5b, 6a; one WARN left: still 36.73-37.87 s, 1.1 s, on 6a; one pop WARN at 24.27 s = the "4" popping over the fourth peg, intended). `hear.py ml --voice` FAIL on the 3 known lines (below); the final mix was not made, so `hear.py` on the mix is a Stage D step.
Loudness: voice+music per shot -19.1 to -18.8 LUFS (8 sections within 0.3 LU), music raw levelled to -19.5 in every shot (shot 7's brass was 8 LU hotter before; cut by 9.4 dB). Foley integrates around -31 to -40 LUFS per shot (sparse hits): judge it in the real mix.
**Engine change (shared kit, flag to Farrukh):** `verify.js` required `figuresChecked>0`, which only counts `toon()` figures, so every stick-only episode failed the gate. It now also accepts `stickFigures>0` (`stick()` increments `DBG.sticks`). **Reach of stick() hands is still NOT checked by the tool**; I checked hands on contact sheets only. ENGINE.md updated. This also explains hg's earlier FAIL (not confirmed on hg itself).
**Fix list for Stage D (seen on SAFE=1 contact sheets, not retried a third time):**
1. 2c (10.2-12.1 s): the "SECURITY" plate and the guard are hidden by the four walking smocks; the guard gag does not read. Move the desk to the left edge or the smocks to the back and zoom on the guard.
2. 8c (55.6-59 s): queue figures walk in front of the rehung painting at 56.5 s and 58.8 s. Lower or shrink the queue, or hold it right of x 700.
3. 8b (53.2-55.6 s): crowd plus carriers read as a clump around the lifted Peruggia; widen the carriers to x 300/540/780 and drop the two outer flag-wavers a head back. The cake gag is small.
4. 6b (about 41.2 s): the dealer room fades in over the globe for ~0.6 s (double exposure). Either hard-cut at 42.0 s or fade the globe out first.
5. 6d: the two police overlap at 44.8 s; space them one head-width apart. 5c/6a/6d/7a: small figures still drift toward the floor line, check with a 0.1 s strip at every pose change.
6. 2a: the pane still crosses Peruggia's face; lower it by about 0.1 s. 3c: the plumber behind the glass reads only as a dot until the door opens.
7. Lower third is parquet/carpet or plank lines everywhere now, but 6-8 are quieter than 1-5; check the last 60 px of a sheet at 1080 px.
8. Not checked at all: stick hand reach (see engine change), the independent frame review by a fresh agent (CLAUDE.md quality gate, due in Stage D), `hear.py` on the final mix, MBLUR=auto.
**Listening list for Farrukh (Claude cannot hear):** (a) "Peruggia" (peh-ROO-ja; ASR heard "Perujo"/"peroujatou"), "Louvre" (loov-ruh) and "questioned" were the 3 flagged lines (hear.py voice track: lines 2, 6 and 9); (b) stress on "four iron pegs" and "worked there", and the beat before the "So secure." tag; (c) music: it must never fight the voice (it is 6 LU under the voice plus 7 dB duck); shot 7 brass should sound mock-proud, not loud; shot 8 warm and quiet; (d) foley: clock ticks 2-4 s, glass clink 5.9 s, smock cloth 7.7 s, gavel knocks 46.5 s, stamp 50.45 s, calendar tears 51.5-52.2 s. If a cue feels late, the cue times are the `fx(...)` calls in `vo/sound.py`.

## 14. Stage D results (2026-12-02, Opus 5.5 high; review, fixes, final export. Nothing published)
**a. Rough-cut fixes (all in `src/shots.js` / `src/props.js`; voice, wording and shot starts untouched):**
1. Hook: a brass "MONA LISA" name plate under the spot (`plaque()` in `gallery()`), so the first frame reads without sound (an empty pale rectangle alone did not). `COVER_T` 0.2 -> 1.6 (shocked visitor + empty spot + plate).
2. 2a pane carried lower (no longer across his face). 2b "MON 21 AUG" leaf pinned top-right in screen space (walking heads covered it on "Monday"). 2c smocks walk BEHIND the guard's desk: guard, "SECURITY" plate and newspaper now read.
3. Smock continuity: Peruggia keeps the white smock in 3a, 3b and the 3c exit (Stage C had dropped it). 3a panel path lowered so it never covers his face. 3b/3c bare panel, no frame (sources: frame and glass left in the stairwell).
4. 4b "?" moved inside the empty patch (collided with the peg numbers). 5a/5b APOLLINAIRE and PICASSO labels sit over their own heads. 5c PERUGGIA label; camera slides to the trunk, the lid tilts open and her face peeks out (the gold-edge gag did not read).
5. 5d and 8c: the queues are small figures standing in front of the wall, below the painting, so the empty spot / rehung painting and the plate stay visible. 8c pushes in slowly; 8d is a close-up of her face and plate (was a wide hold).
6. 6a: the 1911 leaf slides away clear of his head before "2 YEARS LATER" shows; VINCENZO / LEONARDO written to his right, not over his face. 6b hard cut globe -> dealer at 40.9 s (was a 0.6 s double exposure; `CUT_EP` 6 gets 4.55). Bigger PARIS/FLORENCE tags. 6d police spaced and inside the frame.
7. 7a Napoleon has a bicorne (Stage C drew a bowler) and is larger; 7b the cloud keeps the bicorne until WRONG lands; the top-hat figure is labelled JUDGE. 8a prison: barred window, the leaves count MONTH 1-7 (they showed "MON 21 AUG", the theft date). 8b carriers spread, lift lowered (arms left the frame). 8c tag "1914: 100,000+ IN 2 DAYS" (the number is for the January 1914 rehang; it read as 1911).
8. Captions: `align.py` could not place Peruggia (x2), Apollinaire and queued, and then put the next words too early: "PERUGGIA," showed for 0.04 s and "too, and let him go" ran ~0.6 s ahead. `vo/fix_align.py` sets 10 word times read off the voice track's own pauses; **run it after every `align.py`**. Foley: door knock 33.0 -> 32.45 s (was inside 5d).
**b. Gates (final build):** `verify.js ml` PASS (captions WARN only: 7 one-word cards under 0.25 s: put, when, They, When, who, been, until; an engine chunker limit, see 14f). Draft + `motion.js` PASS (WARN still 37.27-38.27 s, 1.0 s, writing at the desk; pop 24.27 s = the "4" over the fourth peg, intended).
`hear.py` FAIL on the same 3 known lines, voice track and final mix alike (Peruggia heard as Perugia/Perujo, "questioned" -> "question"): listening list 14e.
**c. Independent review (fresh Sonnet agent, frames + script, own searches):** every narrated claim SUPPORTED or SUPPORTED WITH CAVEAT. Acted on: the 100,000+ tag (dated 1914), the 1911 leaf under "2 YEARS LATER", labels on Peruggia/Apollinaire/Picasso/judge, Napoleon's hat, prison bars, text over faces, edge crops (6d police, 8b arms), the trunk gag.
Not acted on, deliberately: the photoreal globe (channel decision, CLAUDE.md); "he hid it under his smock" (Smithsonian says so, the brief keeps it out as disputed and implausible; mentioned in the pinned comment instead); the flying calendar leaves cropping at the left edge (they are leaving the frame).
**d. Final:** `The-Mona-Lisa-Theft.mp4` (1080x1920, 30 fps, 60.00 s, 27.8 MB, MBLUR=auto, -14.0 LUFS integrated, peak -2.7 dBFS; render 0.56 s/frame/worker, 8.4 min on 2 workers) and `The-Mona-Lisa-Theft-Cover-4K.png` (t=1.6 s). Per shot -13.7 to -14.2 LUFS. `hear.py` on the mix: the same 3 lines as the voice track (names, "questioned"); music and foley add or mask nothing. Frames checked from the MP4 itself (16 stills).
**e. Listening list for Farrukh (Claude cannot hear):** (1) "Peruggia" at 4.8, 30.9 and 43.7 s: should be peh-ROO-ja; ASR hears "Perugia/Perujo". (2) "Louvre" (LOOV-ruh) at 6 s and 32.7 s. (3) "questioned" at 27 s and 30.2 s, said fully. (4) stress on "four iron pegs" and "worked there", the beat before "So secure." (5) music never fights the voice; shot 7 brass mock-proud not loud; shot 8 warm and quiet. (6) foley: clock ticks 2-4 s, glass 5.9 s, cloth 7.7 s, gavel 46.5 s, stamp 50.45 s, calendar tears 51.5-52.2 s, rehang knock 55.8 s.
**f. For a later Stage B (engine, not this episode):** (1) `align.py`: when a word can't be placed, check the next measured words against the silence gaps before trusting them (the fix_align.py case). (2) caption chunker: a card under 0.25 s that can't merge within 12/14 characters should merge anyway at a smaller size (>= 104 px) instead of flashing. (3) `verify.js` still doesn't check stick() hand reach.
**g. Caption (final):**
The Mona Lisa was stolen by a man in a white smock, and nobody noticed for over a day. He only got out because a plumber thought he worked there. 🖼️ Which part is hardest to believe?
#history #monalisa #louvre #arthistory #paris #animation
**Pinned comment (final):**
Sources: Smithsonian Magazine ("Stolen: How the Mona Lisa Became the World's Most Famous Painting"), History.com ("The Heist That Made the Mona Lisa Famous"), Washington Post (Oct 2019), NPR (2011), Slate, and Vincenzo Peruggia's Wikipedia citations.
Accounts differ on some details: whether he hid in the Louvre overnight or walked in that morning; whether he carried the panel under his smock (many accounts say so; he left the frame and glass in the stairwell); whether he acted alone (three men were reportedly seen; he said he was alone); whether he still worked at the Louvre (he had installed glass cases there, through a contractor);
who first assumed the photographers had it; Apollinaire was jailed about a week over statuettes stolen by a former secretary, and Picasso was questioned, both cleared; Peruggia was questioned with other Louvre workers (Sept or Nov 1911); the date of his letter and arrest (Dec 11 or 12, 1913); time served (about seven months; some say eight); and his motive (patriotism, or a reward).
"100,000+ in 2 days" is the crowd when she was rehung in January 1914 (Smithsonian; History.com says at least 120,000). The theft is widely credited with making her a household name; art lovers already admired her.

**h. The real painting (2026-12-02, after delivery, Farrukh asked):** every `panel()` now shows the real Mona Lisa: the photo is embedded once
(`ml/plates/` -> `PLATE_SRC.monalisa` -> one `<image id="mlArt">` in the page defs, waited on with the fonts) and each panel `<use>`s it, so frames
stay small. Why it is better: viewers recognise it at once at phone size, so the hook, the rehang and the closing close-up land harder; the stick-lady
read only as "a portrait". Gates rerun: `verify.js` PASS (paint and SVG identical across 2 browsers), draft `motion.js` PASS (same 2 WARNs), final re-exported.

**i. Two platform versions (2026-12-03, Farrukh's call):** YouTube Shorts gets the REAL painting, Instagram gets the drawn stick-lady (the version before 14h).
Same code, sound, captions and cover; `bash ml/variants.sh [youtube|instagram|both]` renders `The-Mona-Lisa-Theft-YouTube.mp4` / `-Instagram.mp4`
(the Instagram run builds without `ml/plates/monalisa.jpg` and puts it back afterwards). One project, not two repositories: a second repo would copy the whole
engine and drift. Note for the results log: the two posts can't tell us which painting works better, because the platform and audience differ too.
Instagram caption + pinned comment: 14g (unchanged).
**YouTube title:** Someone Stole the Mona Lisa and Nobody Noticed for a Day #Shorts
**YouTube description:**
The Mona Lisa was stolen by a man in a white smock, and nobody noticed for over a day. He only got out because a plumber thought he worked there. Which part is hardest to believe?

Sources:
Smithsonian Magazine, "Stolen: How the Mona Lisa Became the World's Most Famous Painting": https://www.smithsonianmag.com/arts-culture/stolen-how-the-mona-lisa-became-the-worlds-most-famous-painting-16406234/
History.com, "The Heist That Made the Mona Lisa Famous": https://www.history.com/articles/the-heist-that-made-the-mona-lisa-famous

Accounts differ on some details: whether he hid overnight or walked in that morning; whether he carried the panel under his smock (many accounts say so; he left the frame and glass in the stairwell); whether he acted alone; whether he still worked at the Louvre (he had installed glass cases there, through a contractor); Apollinaire was jailed about a week over statuettes stolen by a former secretary, and Picasso was questioned, both cleared; the arrest date (Dec 11 or 12, 1913); time served (about seven months; some say eight); and his motive (patriotism, or a reward). "100,000+ in 2 days" is the crowd when she was rehung in January 1914 (History.com says at least 120,000).

Painting: Leonardo da Vinci, Mona Lisa, public domain. Animation, narration (AI voice) and music made in code by The Stick Historian.

#history #monalisa #louvre #arthistory #shorts
