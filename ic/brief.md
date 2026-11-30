# ic/ - Ice to Calcutta (Tuscany, 1833) (brief)

Stage A done 2026-11-13 (Opus 5.5). Episode 2 of the format test; built **after** `tn/` (build order agreed with Farrukh).
Read `CLAUDE.md` and `ENGINE.md` first, then `tn/brief.md` section 8 (big captions and cut cadence, shared by both episodes).
This brief adds what is specific to this episode, including the painted-layer engine upgrade (section 9).

## 0. Format test (agreed with Farrukh, 2026-11-13; same as `tn/`)
- **Mechanism hook:** "how did this work?", not a biography. The answer comes as three or four concrete steps the viewer can repeat to a friend.
- **New shot every 2-3 s** (cuts inside the narrated shots; engine change B2 in `tn/brief.md`).
- **Big centred 1-2 word captions** (engine change B1 in `tn/brief.md`).
- **Pacing reference only:** youtube.com/@RicksClips3000. Not watched in Stage A (the page could not be opened from here). Copy nothing: no characters, no scripts.
- **Look: rich.** The stick rig over backgrounds **painted in code** (canvas layer under the SVG). No AI images, no image files, nothing paid. Section 9.
- Goes to **Reels and Shorts**. Farrukh posts; never publish.
- What the test compares (Stage D and the 72 h / 7-day review): `tn` (current look) against `ic` (rich look), both in the new format, against the
  results log in `CLAUDE.md`. Two videos are two data points, not a verdict: different stories also differ in pull. Record it that way.

## 1. The story in one line
In 1833 a Boston ship carried 180 tons of pond ice to Calcutta, four months under sail and across the equator twice, and more than half arrived as ice.
The trick was cheap and clever: machine-cut blocks packed into one solid mass, wrapped in a foot of tannery waste bark and hay.
Then the twist: the ice lost more per day in a week on the river and the docks than in four months at sea. So Calcutta built it a house.

Why it fits the channel: it is a "how is that even possible" story with a satisfying physical answer, a reversal at the end, and a direct
Boston-to-India link for the India audience.

## 2. Hook audit
| Option | Line | Verdict |
|---|---|---|
| **A (chosen)** | "In 1833, a Boston ship carried 180 tons of ice to India. Four months at sea. Across the equator. Twice." | Picture + numbers state the impossibility; the "how?" is obvious without asking it. First frame: ice on a deck under a tropical sun. |
| B | "How do you ship ice to India with no refrigerator?" | A question opener is weaker than a fact, and "no refrigerator" is the second line anyway. |
| C | "Calcutta's first ice came from a pond near Boston." | Charming, but it gives away the place twist and states no problem to solve. |

**First frame (reads without sound, everything in y 290-1040):** a ship's deck at noon in the tropics, white-hot painted sky, glittering sea.
A big translucent block of ice sits on the deck with cold mist rolling off it; a sweating sailor hugs it. Small tag top-left in the safe area: **1833**.
No other text. The premise: ice + equator.

## 3. Narration (paste into `ic/vo/gen.py` SCRIPT; copy `yo/vo/` as the template)
143 words, counting every spoken number word. Estimated 54-57 s at the `yo` pace (~0.4 s per word). Inside the 45-60 s target; cuts in section 10 if the voice runs long.
```python
SCRIPT=[
 (1,'N',"In eighteen thirty-three, a Boston ship carried *one hundred eighty tons* of ice to *India.*",1.0,.0),
 (1,'N',"Four months at sea. Across the *equator.* Twice.",1.0,.1),
 (2,'N',"No refrigeration. So how did it *survive?*",1.0,.05),
 (2,'N',"Step one: a machine cut the ice into square, *two-foot* blocks.",1.02,.05),   # Stage D: was "identical" (thickness varied 1-1.5 ft)
 (3,'N',"Packed with *no gaps,* they acted like one *giant* block.",1.02,.0),
 (3,'N',"Less surface… *slower* melting.",.98,.05),
 (4,'N',"Step two: they *buried* it.",1.0,.0),
 (4,'N',"A foot of leftover *tannery bark* on every side. A foot of *hay* on top.",1.0,.05),
 (5,'N',"It worked: a thermometer on the packing read the *same* as one in the cabin.",1.0,.0),   # Stage D: replaces the "ten days" line (section 12)
 (6,'N',"In *September,* the ship reached Calcutta… with more than *half* still ice.",1.0,.0),
 (7,'N',"Then the *real* melting started.",1.0,.0),
 (7,'N',"Four months at sea had cost about *fifty-five* tons.",1.0,.05),
 (7,'N',"Days on the river and the docks: almost *thirty* more.",1.0,.05),
 (8,'N',"So its new customers paid for something obvious.",.98,.0),
 (8,'N',"The ice got its own *house.*",.94,.25),
]
```
- `MERGE_EP`: "eighteen thirty-three" → 1833, "one hundred eighty" → 180, "fifty-five" → 55. Captions show figures.
- Pronunciation to check in `vo/raw*.wav`: "Calcutta", "equator", "two-foot" (not "two foot" run together). Don't speed lines up to hit timing.
- The ship is not named in the narration (one fewer name before the viewer cares); it is named in the caption and on the hull (TUSCANY) in shots 1 and 7.
- "almost thirty": 6-8 tons lost on the river + "probably about twenty" in landing = 26-28 (section 6). "Days", not "a few days": from Diamond Harbour (early September) to the last unloading (16 Sept) was up to ~10 days.

## 4. Timed storyboard (estimates; real times come from `vo/timing.json`)
~22 cuts in ~56 s. **P** = painted layer (canvas), **S** = SVG (rig, props, labels). Every cut changes set, subject or framing (rule in `tn/brief.md` B2).
Poses change only with `tween(full(A),full(B))`. Faces and labels above y ~1040 (big-caption letters sit in y ~1050-1175, as built in Stage B; see `tn/brief.md` section 11).

| Shot / cut | ~Time | Picture | Cue |
|---|---|---|---|
| **1a** hook | 0-2.6 | First frame above. **P:** tropical noon sky (white-hot near the sun, deep blue at top), glittering sea, deck planks in hard sunlight with sharp shadows. **S:** ice block (translucent: two gradients + highlight edge), sailor hugging it, mist curls. On "ice" frost crackles across the block edge. | ice |
| 1b | 2.6-4.4 | **P:** a painted globe (shaded sphere, ocean texture, soft terminator), turning. **S:** a gold dotted route draws from BOSTON down the Atlantic, round Africa, up to CALCUTTA (the only two labels). | india |
| 1c | 4.4-6.4 | **P:** open ocean, low angle. **S:** the ship crosses a painted dashed line on the water labelled EQUATOR; a sailor jumps it. On "twice" a hard cut to the same line from the other side, the sailor jumps back, a "×2" tally scratched on the mast. | equator, twice |
| **2a** | 6.4-8.6 | **P:** deck, sun high, heat shimmer band above the planks (cheap: shifted strips). **S:** close on the block; the sailor fans it with his hat, one drop falls. He looks at camera: worried. | survive |
| 2b | 8.6-10.6 | **P:** New England winter pond at dusk: pale sky, snow banks, ice sheet with reflections. **S:** a horse-drawn ice cutter (simple SVG horse, new prop) plows straight grooves; two workers in winter coats. | machine |
| 2c | 10.6-12.4 | **S:** top-down on the pond: the grid snaps, identical blocks pop up one after another; a worker holds a ruler to one: **2 FT**. **P:** ice texture under them. | two |
| **3a** | 12.4-14.6 | **P:** cutaway of the hold, wood grain, lantern glow. **S:** blocks slide in and lock together with no gaps (satisfying, a soft thunk each). | gaps |
| 3b | 14.6-16.4 | **S:** the stack's outline merges into ONE giant block (outline pulse). **P:** the hold's light warms around it. | giant |
| 3c | 16.4-18.6 | **S:** demonstration with people, not a diagram: two sailors in the sun. One holds a single small cube: it melts in his hand to a puddle. The other sits on a big block, arms crossed, smug; it barely shrinks. | less, slower |
| **4a** | 18.6-20.2 | **S:** cutaway again; a worker drops into the gap between the inner planking and the hull with a shovel. Hard cut, wide. | buried |
| 4b | 20.2-22.2 | **P:** a tannery yard (vats, hides as shapes, warm grey light). **S:** a tanner shrugs and hands over a sack of spent bark for nothing; the ship's worker can't believe his luck. | tannery |
| 4c | 22.2-24.0 | **S:** back in the hold: bark shovelled into the walls; tag **1 FT BARK** (one label). **P:** dusty light through the open hatch (`P.shafts` with motes). | side |
| 4d | 24.0-25.8 | **S:** hay forked on top; a worker stomps it flat; planks hammered over; close on the hammer on the last nail. | hay |
| **5a** | 25.8-28.0 | **S:** split vertically: above deck a sailor melting in the sun; below, in the hold, a sailor in a scarf shivering, breath visible. **P:** two lights, hot white vs blue-cold lantern. | tropics |
| 5b | 28.0-30.2 | **P:** doldrums: glassy sea, the sun crossing the sky fast; ten day/night cycles (sky gradient cycles, stars at night). **S:** tally marks appear on the mast, one per day. | ten |
| 5c | 30.2-32.4 | **S:** the hold: the shivering sailor at tally 10 finally pulls off his scarf. Small gag: he puts it back on, briefly. | warm |
| **6a** | 32.4-34.8 | **P:** the Hooghly at morning: golden haze, layered riverbank silhouettes fading with depth (`P.haze`), small boats. **S:** the ship (TUSCANY on the bow) glides in; people line the bank. | september |
| 6b | 34.8-37.2 | **P:** the hatch opens: light shafts fall into the hold, dust motes. **S:** the ice gleams; the stack is visibly smaller than in 3b (about half). People peer over the hatch rim. | half |
| **7a** | 37.2-39.2 | **P:** the docks at midday, heat haze. **S:** blocks swung out on a rope, dripping hard. Hard cut. | real |
| 7b | 39.2-41.8 | **S:** the ship's mate chalks on a slate: **4 MONTHS −55 T**. | four |
| 7c | 41.8-45.2 | **S:** a buyer in a white suit carries his block home in the sun; it shrinks every few steps; he arrives holding an ice cube. A second slate on the dock wall: **DAYS ≈ −30 T**. | thirty |
| **8a** | 45.2-48.2 | **S:** buyers in a huddle; a hat goes round and fills with coins (they paid; no figure). | customers |
| 8b | 48.2-51.0 | **P:** a stately ice house (thick walls, small dome, cool shade around it), wide. **S:** the last block is wheeled in through the door. | obvious |
| 8c | 51.0-55.4 | Close on the heavy door: it shuts; a frosty puff out of the keyhole. Hold 1.5 s. No follow plug. (Final hold allowed in `CUT_HOLD_EP=[8]`.) | house |

Cover: `COVER_T` ≈ 1.2 s (the first frame).

**Accuracy notes for the art:** the ship type is uncertain in sources ("ship" in Tudor's diary; one retelling says brig). Draw a generic square-rigger and
don't make the number of masts a feature. The ice house is an illustration, not a reconstruction (its exact design and date aren't researched here);
don't label it with a year. The Calcutta crowd is mixed (boatmen, porters, British buyers); the ice's buyers were mostly Europeans, so the shrinking-block gag is on the white-suited buyer.

## 5. Sound
- One tempo for the whole film (staging rule); 100-108 bpm. Harp and pizzicato for the ice (glassy), cello and bassoon for the sea and the hold.
- Sections: 1 `bright` (hook) → 2 `soft` (question) → `pizz` steps (2b-4d, a pluck per block landing) → 5 `tense` (days ticking) →
  6 `roll` (arrival) → 7 `pizz` with a falling trombone (`TBF`) on "thirty" → 8 `hush` → `out`. Names are suggestions; reuse `yo/vo/sound.py` modes where they fit.
- Foley (CC0 only, listed in `episode.json` → `foot`): ice block thunk, ice crackle, saw/plow scrape, hay rustle, hammer, coins in a hat, heavy door. Sea and wood creak only if CC0 versions exist in Kenney/VSCO or another CC0 library; otherwise none. **No vocal foley.**

## 6. Facts and source tiers
**Established (contemporary or primary):**
- Loaded 6-7 May 1833; discharged in Calcutta 13-16 September 1833; voyage "four months and seven days". About 180 tons stowed.
  (*Journal of the Asiatic Society of Bengal*, Sept 1834, details from J. J. Dixwell, agent for the proprietors; reprinted *Mechanics' Magazine* 9 Apr 1836, vol. 25 no. 661 pp. 10-12, transcribed at todayinsci.com)
- Tudor's diary, 12 May 1833: "Sailed this day the ship Tuscany Capt. Littlefield for Calcutta with 180 tons of ice". (Baker Library, Harvard; quoted in Susan S. Bean, "Cold Mine", *American Heritage*, Jul/Aug 1991)
- The hold: a floor of one-inch deal planks, then **a foot of tan** ("the refuse bark from the tanners' pits"); the four sides built the same way; pump, well and mainmast boxed the same way; **a foot of hay** pressed down on top, then planks with the gap stuffed with tan. (Asiatic Society 1834)
- The blocks: cut by "a peculiar machine" in blocks two feet square, one foot to eighteen inches thick, and packed "so close as to leave no space between them", making one solid mass. (Asiatic Society 1834)
- The route crossed "the line" twice. The hold took "more than ten days in the tropics" to heat to the tropical standard. (Asiatic Society 1834)
- Losses (Dixwell's estimate): 55 tons by arrival at Diamond Harbour; 6-8 more on the way up the river; "probably about twenty" in landing. (Asiatic Society 1834)
- Lord William Bentinck, Governor-General, presented Rogers with a silver cup inscribed for "the first attempt to import a cargo of American ice into Calcutta", dated 22 Nov 1833. (Bean 1991, which describes the cup; Tudor's diary) Not used in the narration.

**Reported / one good secondary source:**
- Calcutta's British residents raised money ("within three days") to commission an icehouse (Bean 1991; also varnam.org: a subscription, land given by the Governor-General, weak). In the meantime the ice was stored in a lower room at Brightman's Ghaut (Asiatic Society 1834). The narration says only "its new customers paid for... its own house"; no date, no amount.
- Sale was slow at first: "four annas per seer", about 10 maunds a day; the 1834 writer says the public must be taught to value ice (Asiatic Society 1834). Not used; it would need a line of its own.
- "Everybody invited everybody to dinner" to taste drinks cooled by the ice (a resident's recollection quoted by Bean; original not identified). Not used.
- Arrival date: 6 September (several retellings), 10 September (Captain Littlefield's 1834 list, quoted by Bean); discharge 13-16 September (Asiatic Society). **Say "September" only** (Farrukh's flag).
- Quantity arriving: "one hundred tons" (Littlefield), "two-thirds of its cargo intact" (Tudor's later diary, per Bean = ~120 t). The Asiatic Society losses add up to ~100 t landed. **"More than half"** is true for every figure.
- "Machine" = Nathaniel Wyeth's "simple and highly effective two-bladed horse-drawn ice cutter" (Bean 1991, Tudor's supplier; Wyeth's cutter dates from the late 1820s). The 1834 text says only "a peculiar machine": the narration says "a machine"; the horse in 2b follows Bean.
- Tudor's own fitting-out note (Bean 1991) specifies boards one inch from the hull and "six inches straw" on the bottom, with space for cordwood-scale insulation. It differs in detail from the 1834 account (a foot of tan); the 1834 account was written after the voyage from the shippers' agent, so the narration follows it and says only "bark" and "hay". The 1834 account also notes the ice melted between the blocks, not only from outside, and that the hold had a float gauge to track the melt.
- "Less surface, slower melting" is general physics (a big mass has less surface per ton), not a historical claim. No source discusses it for this voyage; the narration states it as the reason, which is safe physics.

**Deliberately left out:**
- **Sawdust.** Most retellings say the ice was packed in sawdust. The only contemporary description of this voyage says tan bark and hay; sawdust became standard later.
  The narration says bark and hay. The pinned comment explains the difference (people will ask).
- Who organised it (Tudor, Samuel Austin, William Rogers): three names for one voyage costs time and adds nothing to the mechanism. In the caption.
- The servant anecdote ("burruf", "all make melt"): an unnamed British recollection that turns on mocking an Indian servant's English. Wrong tone for this channel and its India audience.
- Profit figures ($220,000 over 20 years appears in Indian press without a primary source).
- "First ice ever to cross the equator" (the captain's own claim; unverifiable).
- Local Indian ice ("Hooghly slush", made in shallow pits on winter nights) is a good story for a later episode; not here.

**Open (not blocking):** the icehouse's completion date and design (illustrate, don't label); the ship's rig ("ship" in Tudor's diary, "brig" in two weak sources).

## 7. Production plan
**Reuse:** toon kit rig and costumes (sailors from `px`/`mo` palettes recoloured; `TC.judge`-style coat for the white-suited buyer), `stage()`, `under()`,
`panelBox()` (split in 5a), `tag`, `ttl`, `stampMark` (slates can be `tag` on a dark board), `burst`, `dust`, `wob`, `shakeV`.

**New, episode-level (`ic/src/props.js`):** `iceBlock(x,y,w,h,{melt,frost,mist})` (SVG: two gradients, a bright top edge, drips; `melt` 0-1 shrinks it and grows
a puddle), `ship(x,y,s,{hatch})`, `holdCutaway(...)`, `cutter()` + simple `horse()` (side view only), `slate(text)`, `iceHouse()`.
Painters (with the section 9 API): `skyNoon`, `skyDusk`, `skyMorningHaze`, `sea(t)`, `pond`, `holdWood`, `tanneryYard`, `riverbank`, `docks`, `globe`.

**Engine:** B1 + B2 (`tn/brief.md` section 8) and the painted layer (section 9 here). No other engine change.

**Files Stage C creates:** `ic/episode.json`, `ic/src/{meta,props,shots,defs,cos,cover,sfx}`, `ic/vo/*`.
Suggested `episode.json`: title "Boston Shipped Ice to India in 1833. Here's How It Survived.", out `ice-calcutta`, file `Ice-To-Calcutta-1833`.
Sub "THE STICK HISTORIAN". `foot` must say the backgrounds are drawn in code and list every CC0 sample.

## 8. Caption and pinned comment (final, Stage D 2026-11-23)
Caption (opens with the share line; one question; no follow plug):
> In 1833 a Boston ship carried 180 tons of pond ice to Calcutta. Four months under sail, across the equator twice, and more than half arrived as ice. 🧊🚢
> The trick was a foot of tanners' bark and hay. The twist: the ice lost far more per day in its last days, on the river and the docks, than in four months at sea.
> Would you have trusted bark and hay?
>
> #history #india #kolkata #boston #animation

Pinned comment (sources and disagreements):
> Sources:
> - "The Ice Trade between America and India", Journal of the Asiatic Society of Bengal (Sept 1834), from J. J. Dixwell, agent for the shippers; reprinted in Mechanics' Magazine, 9 Apr 1836 (transcript: todayinsci.com/T/Tudor_Frederic/IceTradeAmericaToIndia.htm)
> - Susan S. Bean, "Cold Mine", American Heritage (1991), from Frederic Tudor's diaries and Capt. Littlefield's notes: americanheritage.com/cold-mine
>
> Notes:
> - Sawdust? Most retellings say so. The 1834 account of this voyage says a foot of "tan" (spent bark from tanners' pits) under and around the ice, with inch-thick planking, and a foot of hay on top. Tudor's own fitting-out notes (Bean) mention straw and other fillers, so details differ by source.
> - The blocks were two feet square and one foot to eighteen inches thick, packed with no space between them.
> - The thermometer: "So effectual was the non-conducting power of the ice-house on board, that a thermometer placed on it did not differ perceptibly from one in the cabin." (1834 account)
> - How much survived: the shippers' agent counts about 100 of 180 tons landed; Capt. Littlefield says 100 tons; Tudor's later diary says two-thirds. All are more than half.
> - "Almost thirty more" = 6-8 tons lost on the way up the river plus "probably about twenty" in landing (the agent's own estimate).
> - Dates: loaded 6-7 May, sailed 12 May (Tudor's diary); arrival is given as 6, 10 or 13 September and unloading ran to 16 September, so the video just says September.
> - The ice house: Calcutta's British residents raised money to build one (Bean). It took time; the first cargo was stored in a lower room of a house at Brightman's Ghaut. The building in the video is an illustration, not a reconstruction.
> - The voyage was organised by Frederic Tudor with Samuel Austin and William C. Rogers; the ship was the Tuscany, Capt. Littlefield.

## 9. Engine change for Stage B, part 2: the painted layer
Farrukh chose backgrounds painted in code over generated stills (2026-11-13). Rules that are not up for debate in Stage B:
no AI images, no image files, no external assets, nothing paid, no new npm dependency. Everything is drawn by code at render time
or baked by code at page start.

### What it is
A `<canvas id="paint">` **under** the SVG, the same 1080x1920 frame. The SVG keeps drawing the stick rig, props, labels and captions on top;
the canvas draws what SVG does badly: soft sky gradients, textured water, wood grain, light shafts, glow, depth haze.
Shots that don't paint leave it transparent, so `mo`, `lb`, `yo` and `tn` are unchanged (prove it with `compare.js`, 0 frames different).

### Design (in `engine/template.html` + a new kit file `engine/toon/15_paint.js`)
1. **Element.** `<canvas id="paint">` as the first child of `.stage`, absolutely positioned, CSS 100% x 100%; `#sv` above it, transparent.
   Backing size = 1080x1920 x `min(devicePixelRatio,2)`, so the 4K cover (`cover.js`, scale 2) is sharp and contact sheets (scale .5) are cheap.
   Painters always work in 1080x1920 units (`ctx.setTransform(dpr,...)` once per frame).
2. **One camera for both layers.** Add `camM(c,oy)` that returns the 2D matrix `cam()` already uses; `cam()` builds its SVG transform from it
   and `camCtx(ctx,c,oy)` applies the same matrix to the canvas. A shot that paints must call both with the **same** camera object.
3. **Painting from inside the shot function.** Shot functions keep returning SVG. To paint, a shot calls `paint((ctx)=>{...})`, which only queues
   the painter. `renderAt(t)` clears the queue, runs `composeAt(t)` (which runs the shot functions), then clears the canvas and runs the queue.
   This keeps one function per shot and needs no change to existing episodes.
4. **Transitions.** `whipPair`, `pushPair` and the dissolve wrap each shot they call in a paint state `{dx, alpha, blur}` that queued painters inherit:
   push/whip = horizontal translate; dissolve = `globalAlpha`; whip blur = 5 copies offset horizontally at falling alpha (canvas has no
   one-axis blur), measured for cost. Hard cuts need nothing.
5. **Texture library (`15_paint.js`), all seeded.** `rng(seed)` (mulberry32), `vnoise(x,y)` value noise with fbm. Baked once at page start into
   offscreen canvases, tileable, 512x512: `TEX.wood` (planks + grain + knots, two tones), `TEX.water` (ripple field, 2 octaves), `TEX.cloud`, `TEX.grain`.
   Painters: `P.sky(ctx,{top,mid,bot,sun:[x,y,r,col]})`, `P.clouds(ctx,cam,t,{alt,drift,alpha})`, `P.sea(ctx,cam,t,{horizon,deep,shallow,glint,swell})`
   (water drawn as ~120 horizontal strips with perspective scale and two scrolling copies of `TEX.water`), `P.wood(ctx,rect,{tone,light})`,
   `P.shafts(ctx,{x,y,angle,spread,n,alpha,motes,t})` (additive light through a hatch or window, with seeded dust motes),
   `P.glow(ctx,x,y,r,col,a)`, `P.haze(ctx,y0,y1,col,a)` (depth haze per plane), `P.vignette(ctx,a)`.
   Boot finishes baking **before** `window.film` is published, so no screenshot can catch a half-baked texture.
6. **Determinism rules.** No `Math.random`, no `Date`, no `performance.now` in painters; everything is a function of `t` and fixed seeds.
   A cache is allowed only if its key is the full input (e.g. a static plane keyed by shot + quantised camera), never "last frame".
7. **Grade, paper and vignette.** `finish()` draws them as SVG rects with `mix-blend-mode: multiply`. First test in Stage B: does that blend with
   the canvas underneath in headless Chromium (screenshot a flat red canvas under a grey multiply rect and read the pixel)? If yes, nothing to do.
   If not, painted shots pass `{paper:0,grade:null}` to `finish()` and `P.post(ctx,...)` applies them in the canvas, and the paper grain on figures
   comes from a second canvas above the SVG with CSS `mix-blend-mode:multiply`. Decide from the measured pixel, not from documentation.
8. **Not in scope:** WebGL. Canvas 2D is software-rendered and identical across export workers. Only if the measured paint time misses the
   budget below after the optimisations listed there, prototype one WebGL painter (with `preserveDrawingBuffer:true`) and measure again before adopting it.

### Measurement (render time), new and permanent
- `verify.js` adds `paintMs` next to `renderMs`: 120 frames spread over the film, timing the paint pass alone, with a 1x1 `getImageData`
  read to force the canvas to finish. Report median and p95.
- `export.js` writes `EP/out/render_time.json`: frames, workers, wall seconds, seconds per frame per worker (renderAt + screenshot + encode), and
  the slowest 10 frames with their times. Print one summary line.
- **Baseline first:** before changing anything, run a final export of `yo` and keep its `render_time.json` numbers in this brief.
- **Budget for `ic` (to revise only with measurements):** paint pass median <= 30 ms and p95 <= 60 ms at 1080x1920; full export of `ic` <= 1.5x
  `yo`'s seconds per frame. Boot-time texture baking <= 3 s.
- **If over budget, in this order:** bake static planes (sky, far shore, hull wood) once per shot into a keyed cache; paint soft layers (sky,
  haze, clouds) at half resolution and scale up; fewer water strips; only then consider WebGL.

### Determinism check in verify.js, new and permanent
1. **Same page, any order** (extends the current check): for the 60 sample times, hash the canvas pixels (FNV-1a over `getImageData`) together
   with the SVG markup; render in a scrambled order; every hash must match.
2. **Two pages** (this is the one that protects the export, which renders with 2 parallel browsers): open a second page, render the same 60 times,
   compare hashes with page 1. Any difference = FAIL (it means boot or texture baking isn't seeded).
3. **Across runs:** write the hashes to `EP/out/paint_hashes.json`; on the next run, report (not fail) how many changed, so an unintended
   visual change to the painted layer is visible.
4. Episodes with no painters skip 1-3 for the canvas (empty canvas hash) at no cost.
Report: `paint: {pages:2, checked:60, mismatchesSamePage:[], mismatchesAcrossPages:[], changedSinceLastRun:n, paintMs:{median,p95}, bakeMs}`.

### Acceptance for Stage B part 2
- `compare.js` 0 frames different on `mo`, `lb`, `yo`, `tn`.
- A test shot in `ic/` (the doldrums day-cycle, section 4 cut 5b) painted with sky + sea + wood + haze, the stick rig on top, `verify.js` PASS
  including the two-page check, numbers above recorded here, and a contact sheet sent to Farrukh for a yes/no on the look before Stage C builds the rest.
- `ENGINE.md` updated in the same commit (the painter API, the measurements and the new verify fields).

### Results (Stage B part 2, 2026-11-23, Opus 5.5; container with 2 CPUs)
- **Baseline `yo`** (final export, before any change): 1,567 frames, 2 workers, 384.5 s wall, **0.491 s/frame/worker**, capture median 377 ms, p95 737 ms.
- **Blend test:** a grey `mix-blend-mode:multiply` SVG rect over a red canvas reads **(128,0,0)** in headless Chromium: `finish()` paper and grade
  blend with the painted layer. No `P.post` and no second canvas needed.
- **Paint pass (`verify.js`, test shot 5b):** median **25-28 ms**, p95 **35-39 ms** (budget 30/60). Texture baking ~300 ms total (budget 3 s).
  Got there by: sea drawn with pattern fills and cropped to where the set covers it, sky filled only to the horizon, the deck's plank layer cached.
- **Export:** a 20 s run of the shot: **0.73 s/frame/worker = 1.49x yo** (budget 1.5x). Capture is the same as yo (median 388 ms); the extra is x264
  encoding the textured picture. For the full episode, measure again; if it goes over, try `-preset medium` before cutting painters.
- **Determinism:** 60 frames, scrambled order and a second browser: 0 mismatches; repeated runs: 0 frames changed.
- **Regression:** `compare.js` 0 frames different on mo, lb, yo, tn. `verify.js` PASS on mo, yo, tn, ic.
- **Deviations from the design above:** the painter namespace is `PNT`, not `P` (shots use `P=part(n,u)` locally, which would hide it);
  textures bake on first use instead of at boot (episodes that never paint pay nothing; a frame is still never captured half-baked, because
  baking is synchronous inside `renderAt`); added `PNT.deck` (receding planks), `PNT.stars`, `PNT.shimmer`, `PNT.grain`.
- **Storyboard problem found, 5b (Stage C must decide):** ten full day/night cycles in ~2.2 s is a full-screen light/dark swing 4.5 times a second.
  Built that way, every frame of the draft changed the whole picture (`motion.js` flagged each one) and it breaks WCAG 2.3.1 (no more than 3 flashes
  a second). The test shot runs one smooth day per second with night kept deep blue, not black, and everything the sun casts (glow, glint,
  shadows) fading with it. Options for Stage C: (a) 5b shows 3-4 smooth days (~3.5 s) and the tally jumps to 10 in 5c; (b) keep the sky mostly
  in daylight and show the days only with the tally and a fast sun arc; (c) one day/night, then a "×10" tally card. My pick: (a).
- **Look test:** contact sheet and a 4 s clip of the shot went to Farrukh on 2026-11-23. **Approved (Farrukh, 2026-11-23): yes.**
- **5b decision (Farrukh, 2026-11-23): option (a).** 5b shows 3-4 smooth day/night cycles (~3.5 s, at most ~1 day a second, night deep blue,
  sun-cast light fading with the sun as in the test shot); the tally reaches 3-4 there and jumps to 10 in 5c. Narration unchanged
  ("more than ten days"): 5c's tally of 10 carries the number. Run motion.js on the draft to confirm no full-frame strobe.

## 10. Risks and fallbacks
- **Too long (est. 54-57 s).** Cut in this order: "Less surface… slower melting." (-2 s, keep the 3c gag silent); then "No refrigeration." from line 3 (-1 s); then shorten the tropics shot to two cuts (drop 5c).
- **The best material arrives at ~37-45 s** (the melting reversal). The hook and the step-by-step mechanism carry the first 20 s; that is the bet of the mechanism format.
  If Stage D finds 18-30 s slow, the cut is the tropics day-count (5b/5c → one 2.5 s cut).
- **The painted layer is new engine work.** If it misses the render-time budget or the look test, the fallback is this storyboard in the current look
  (the `tn` look). Then the test no longer separates look from story; say so in the results log.
- **Painted vs flat mismatch:** stick figures over rich paintings can look pasted on. Mitigations, in Stage C: SVG contact shadows under feet, a light
  colour grade per shot so figures pick up the scene's light (the `finish()` grade), and haze on far planes only.
- **Comments will say "sawdust".** The pinned comment answers it with the 1834 source.
- **Colonial framing:** it is a luxury for British Calcutta. Keep it dry and factual: no celebration of the Raj, no servant jokes; the gag is on the buyer.

## 11. Stage C results (2026-11-23, Sonnet 5.5, medium)
Built the full episode from sections 3-5. `ic/src/shots.js` and `ic/vo/timing.json` of the Stage B test are replaced; `props.js` keeps `skyAt`, `paintSeaDeck`, `tallies` and adds `iceCube`, `iceStack`, `coldMist`, `shipSvg`, `horseSvg`, `paintHold`, `paintGlobe`, `paintPond`, `paintRiver`, `paintDocks`, `baked()` (cached half-resolution static layers) and 10 costumes. No engine change; `ENGINE.md` untouched.
- **Voice:** 53.1 s (15 lines, Kokoro `af_heart`), `gen.py` -> `timeline.py` (BPM 104, MIN per shot) -> `align.py` (all words measured except "tannery", estimate kept). Shot starts (s): 0, 8.08, 15.00, 21.35, 28.85, 35.19, 39.23, 47.31.
- **Cuts (`CUT_EP`, 26 sub-shots):** the cut points are tied to words, so they differ a little from the section 4 estimates because the real voice timing differs. Main changes from the storyboard: 3a/3b are shorter (blocks lock 0-1.3 s, merge pulse on "giant"); 5a is 1.3 s, 5b runs 2.7 s at 1.1 s per day (**3 days**, tally 3), 5c starts at 4.0 s with the tally jumping to 10 (option a, section 9); 7 has four sub-shots (7c walk, 7d cube + second slate).
- **Gates:** `verify.js` PASS (paint: 0 mismatches on one page and across two browsers; paintMs median 15 ms, p95 33 ms, so inside the 30/60 budget); `motion.js` PASS on `ic/out/draft.mp4` (0 pops, no 2 s still; only the final 1.3 s door hold, which the tool allows). Draft render 0.335 s/frame/worker at 540 px. **The full-resolution export time was not measured** (Stage D: compare against `yo` 0.491 s/frame/worker, budget 1.5x; try `-preset medium` if over).
- **What it took to get there:** `PNT.shimmer` copies the canvas onto itself and cost ~80 ms a frame on the docks, so it is not used (2a and 5a use `PNT.haze`, docks none). Hold, river, docks and the 8c wall are baked once per page at half resolution. The pattern fills in `paintPond` and 2c reset their pattern matrix before use (otherwise `verify.js` found order-dependent pixels).
- **Sound:** `vo/sound.py` (VSCO + Kenney CC0 only): harp/pizzicato "bright" hook, piano "soft", "pizz" steps, "tense" days with a clave tick, "roll" arrival, "hush" ice house, silence after "house". Foley on word cues: ice thunk x4 on 3a, crackle, drawKnife plow, shovel, hay rustle, hammer (`chop`), coins, door + latch. Section levels are printed by `sound.py`; `bed.py` ran. **I cannot hear it.** Stage D must measure it and Farrukh must listen.

### Fix list for Stage D (known problems, none blocking)
1. **2b (pond):** the worker at the far left is partly cropped by the frame edge; horse and workers are small. Zoom and recentre.
2. **1c / 1c-flip (equator):** the dashed line is clear only in the lower half of the frame (the ship hides the rest) and the geometry is a cartoon: a vertical dashed line on the water, with the sailor hopping on deck. Check on the phone whether it reads; if not, draw a horizontal line across the deck.
3. **3a:** the pushing worker is small and the sliding blocks thunk is only in the sound; consider a tighter crop.
4. **1a:** "TUSCANY" on the bulwark is mostly hidden by the block and the sailor (the brief wanted it readable in 1a). Move it or drop it; it is on the ship in 1c and 6a.
5. **2c:** the `bigArm` holding the ruler is crude.
6. **No independent fact/frame review has been run** (CLAUDE.md quality gate): spawn a fresh agent with frames + script. Things it should check: "four months at sea" vs "Four months and seven days"; "ten days" (tally of 10) vs the source's "more than ten days"; ice house is an illustration, no year; no sawdust.
7. Pronunciation (Kokoro): "tannery", "equator", "two-foot", "Calcutta" by ear.
8. The first-frame hook needs a no-sound review on the phone; check the cover (`COVER_T` 1.2 s = frame at 1.2 s: sailor hugging the block, tag 1833).
9. Not done yet: final export, `mix.sh` loudness, `cover.js`, caption/pinned-comment finalisation (section 8 drafts stand).

### Handoff for the Stage D chat (paste this)
```
Stick Historian, repo Syed-Daniyal-Ashraf/stick-historian (attach with push access). Episode: ic (Ice to Calcutta).
Stage D: rough cut, revisions, final QC, export. Start the chat on Opus 5.5, medium effort.
Read CLAUDE.md, ENGINE.md, then ic/brief.md section 11 (Stage C results + fix list) and sections 3-8.
Locked: narration (ic/vo/gen.py SCRIPT, 53.1 s), cut words (CUT_EP), sources (section 6), painted look (approved 2026-11-23).
Built: all 8 shots, music and foley, draft passes verify.js and motion.js. Nothing final exported.
Open: the fix list in section 11, an independent fact/frame review (CLAUDE.md "Facts" gate), listening check by Farrukh,
final export + mix.sh (-14 LUFS) + cover.js, caption and pinned comment.
Pipeline: engine/make.sh ic; node engine/tools/verify.js ic; DRAFT=1 node engine/tools/export.js ic; node engine/tools/motion.js ic;
python3 engine/tools/align.py ic after any timeline.py run. Needs CHROMIUM_PATH if the Playwright download is blocked.
Do not publish anything. Heavy rework goes back to a Stage C chat on Sonnet.
```

## 12. Stage D report (2026-11-23, Opus 5.5, built on 9bf2605)
**Delivered (project root, not in git):** `Ice-To-Calcutta-1833.mp4` (1080x1920, 30 fps, 53.07 s, -14.1 LUFS, true peak -1.5 dBFS) and
`Ice-To-Calcutta-1833-Cover-4K.png` (2160x3840, frame at `COVER_T` 1.2 s). Caption and pinned comment: section 8. Nothing published.

**Independent review** (fresh agent, frames every 0.5 s + cut pairs + script + source list, no production notes). Findings and what was done:
- **"Even in the tropics, the hold took more than ten days just to warm up" misread the 1834 source** (checked myself): the hold was *not* cold;
  "the temperature of the hold was not sensibly affected by the ice", and the ten days was the hold warming back up "after being several weeks
  in high latitudes". The scarf/breath/day-tally pictures showed the opposite. **Farrukh chose the replacement (2026-11-23):** "It worked: a
  thermometer on the packing read the same as one in the cabin." (source: "So effectual was the non-conducting power of the ice-house on board,
  that a thermometer placed on it did not differ perceptibly from one in the cabin.") Shot 5 rebuilt: 5a a sailor sets a thermometer on the
  planked-over packing; 5b HOLD and CABIN thermometers side by side settle on the same mark (gold line + "="); 5c his reaction. The 5b
  day/night sky shot and the tally are gone (functions `skyAt`, `tallies` stay in props.js). Music section `tense` removed (pizz runs on).
- **"identical" → "square"** (Farrukh, 2026-11-23): the source gives two feet square, one foot to eighteen inches thick.
- **Hook without sound:** tag "1833" → "ICE FOR INDIA · 1833", frost on the block from frame 1, hug pose (leaning in, eyes shut). Kept the
  deck-and-sun first frame (brief section 2); did not move the globe to the front.
- **Costumes:** Boston packers (`sailor2`) read as Indian dress → dark flat cap, shirt + waistcoat, dark trousers. Buyers lost the white `topi`;
  `buyer3` (dark suit) replaces lb's `lekh` in 8a (the subscribers were British residents, Bean 1991).
- **Globe:** India drawn as a peninsula, route goes round its tip and up the Bay of Bengal to Calcutta, gold dashed equator the route crosses twice.
- **6b:** 5 of the 9 blocks left (was 3), so the picture says "more than half" (~100 of 180 t).
- **Slates:** "4 MONTHS" writes on in 0.22 s (it read "41" mid-write); "DAYS ≈ −30 T" → "RIVER + DOCKS / ≈ −30 T".
- **Fix list (section 11):** 1a TUSCANY dropped (hidden; it is on the hull in 1c/6a). 1c equator: gold receding dashed line weighted into
  y 736-1040 with an ink edge, label above the sails with a leader to the horizon (it hid behind the sails). 2b: workers walk with the cutter,
  group zoomed 1.38x and centred (no crop). 2c: bigArm removed; the ruler drops onto the grid with a shadow. 3a: 3 bigger blocks, worker at
  1.45x (foley now 3 thunks on the landing frames). 3c: the smug sailor stood *inside* the transparent block; he now sits on its top face.
  4a: worker starts below the Reels band. 4d: starts pulled back (z .74) so the man on the hay stays below y 290, then pushes in to the hammer.
- **Not changed (judgement):** the ship's rig (brief: generic square-rigger, mast count not a feature); the ice-house design (illustration,
  noted in the pinned comment); the protagonist's flat cap (reviewer: reads modern); stack size between 3b (2x3) and 4 (3x3) (packing
  abstraction); the TUSCANY hull text at 6a is small and partly behind the crowd; block side views are square, not 2:1.5 slabs.

**Gates:** `verify.js` PASS (0 reach misses; paint 0 mismatches on one page and across two browsers; paintMs median 12.7, p95 30.8).
`motion.js` PASS on the new draft (0 pops, no 2 s still, only the 1.3 s end hold). Cadence: gaps over 3 s at 18.05-21.35 (3.3 s, 3c) and
25.73-28.85 (3.12 s, 4d), both under the 3.4 s limit.
**Final export:** 1,592 frames, 2 workers, 316 s wall, **0.396 s/frame/worker** (yo baseline 0.491; budget 1.5x). No `-preset` change needed.
**Loudness (final MP4, ebur128 per section):** hook -13.9, question -14.0, packing -14.2, bark/hay -14.0, thermometer -14.9 (LRA 4.8: 2 s of
score after the line), arrival -13.7, melting -13.5, ice house -13.9, tail after "house" -25.9. Score alone before ducking: hook -14.6 (loudest),
others -17 to -21. **Not heard by anyone yet.** Listen for: "tannery" (the one word align.py could not measure), "equator", "two-foot",
"Calcutta", "thermometer"; whether the bright hook music competes with the first two lines; the thunks in 3a; that the music never restarts.

**Open:** Farrukh's listening check on a phone; posting (his). Then the 72 h / 7-day numbers into CLAUDE.md "Results so far",
compared with `tn` (section 0: two data points, not a verdict).


**Ears gate (hear.py, 2026-11-30):** voice track 15/15 lines word-perfect ("tannery", "equator", "two-foot", "Calcutta", "thermometer" all
recognised). Final mix: 14/15; an extra "In" before "Step one" at 10.87 s, caused by the bed (voice + ducked music), most likely the first
pizz note 0.1 s before the word. Listen to 10.7-11.0 s; if it sounds like a syllable, start the pizz section on 'step' instead of 'step'-.1
in vo/sound.py, then sound.py, bed.py, mix.sh (no re-render needed).
