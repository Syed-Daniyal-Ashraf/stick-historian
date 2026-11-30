# engine/vendor: third-party files, loaded only by episodes that opt in

An episode lists what it needs in `episode.json`, e.g. `"vendor": ["three", "ne110"]`; `engine/make.sh` prepends the files to that
episode's `scenes.js`. Episodes without the key build exactly as before.

| key | file | what | licence |
|---|---|---|---|
| `three` | `three.min.js` | three.js r159 (UMD build, global `THREE`), used by `engine/toon/16_globe3d.js` | MIT, (c) 2010-2023 three.js authors |
| `ne110` | `ne110_land.js` | Natural Earth 1:110m land outlines (outer rings, 0.1 deg), as `NE110_LAND` | Public domain (naturalearthdata.com) |
