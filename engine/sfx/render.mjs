// Batch renderer for the synth effects library (ported from github.com/ChetasLua/don-film, used with the author's permission).
//   node engine/sfx/render.mjs list                       -> every effect name + description
//   node engine/sfx/render.mjs batch jobs.json            jobs = [{name, opts, out}] -> writes each WAV (48 kHz, 24-bit stereo)
//                                                         and prints [{out, sync, secs}] as JSON (sync = seconds from file start to the hit)
// Deterministic: same name + opts -> same samples. Level: about -18 LUFS in the loudest 100 ms, peak <= -1.5 dBFS.
import fs from 'node:fs';
import { SFX, render } from './sfx_lib.mjs';
import { SR, writeWav } from './sfx_dsp.mjs';
const [cmd, arg] = process.argv.slice(2);
if (cmd === 'list') { for (const m of Object.values(SFX)) console.log(m.name.padEnd(16), m.d); }
else if (cmd === 'batch') {
  const jobs = JSON.parse(fs.readFileSync(arg, 'utf8')), res = [];
  for (const j of jobs) { const s = render(j.name, j.opts || {}); writeWav(j.out, s.l, s.r, 24); res.push({ out: j.out, sync: +(s.sync ?? 0), secs: s.n / SR }); }
  console.log(JSON.stringify(res));
} else { console.error('usage: node engine/sfx/render.mjs list | batch jobs.json'); process.exit(2); }
