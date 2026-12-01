# Third-party code

## don-film (github.com/ChetasLua/don-film)
Ported 2026-12-01 into this engine:

| Here | From don-film | What |
|---|---|---|
| `engine/toon/24_skel.js` | `op/fig_pose.py` (JavaScript port) | 3-D skeleton, two-bone IK, key poses, walk/sprint cycles, seq, idle |
| `engine/toon/35_fx.js` | `op/bolt.py`, `op/fx_ink.py`, `op/fx_break.py` (JavaScript ports, SVG output) | lightning, ink burst, smoke billows |
| `engine/tools/gouache_paint.py` | `op/paint.py` (copied, frame size made local) | gouache brush-stroke painter |
| `engine/sfx/sfx_*.mjs` | `audio/sfx_*.mjs` (copied unchanged) | synthesised sound-effects library |

Licence: the don-film repository has no licence file. Its author, ChetasLua, gave Farrukh permission to use this code
(reported by Farrukh, 2026-12-01). To keep that permission on record, ask the author to add a licence file (for example MIT)
to his repository or to confirm in a GitHub issue, and update this section with the link.

Not ported: the One Piece characters and shots (third-party characters), the singing voice and the synthesised band.

## stickman-skill (github.com/krishnagoswami52/stickman-skill, MIT)
Ideas behind `engine/tools/align.py`, `engine/tools/motion.js` and the walk ramp (2026-11-23). No code copied.
