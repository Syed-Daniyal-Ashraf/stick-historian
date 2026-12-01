"""x5 demo soundtrack: synth effects only (engine/sfx via engine/tools/synth_sfx.py), placed on the x5 shot times.
Shows the pattern for an episode's vo/sound.py: render with S(), place so the effect's sync point lands on the moment.
cd x5 && python3 vo/demo_sound.py  ->  out/demo_fx.wav (48 kHz stereo, whole film length)"""
import sys, json, os, numpy as np, soundfile as sf
sys.path.insert(0, '../engine/tools'); from synth_sfx import S, prefetch
SR = 48000; T = json.load(open('vo/timing.json')); ST = [s['start'] for s in T['shots']]; TOTAL = T['total']
OUT = np.zeros((int(SR * (TOTAL + 2)), 2), np.float32)
def put(name, t, db=0., pan=0., bed=False, **o):
    x, sync = S(name, stereo=True, **o); x = x * 10 ** (db / 20); a = int(round((t - (0 if bed else sync)) * SR))
    if bed: f = np.minimum(1, np.minimum(np.arange(len(x)), len(x) - np.arange(len(x))) / (.4 * SR))[:, None]; x = x * f
    x = x * np.array([1 - max(0, pan), 1 + min(0, pan)], np.float32)
    a0 = max(0, a); OUT[a0:a + len(x)] += x[a0 - a:a0 - a + len(OUT) - a0][:len(OUT[a0:a + len(x)])]
s4, s5, s6, s7, s8 = ST[3], ST[4], ST[5], ST[6], ST[7]
C = [('wind', s4, -8, dict(v=1, dur=7.5), True), ('step_dirt', s4 + .15, -6, {}, False), ('step_dirt', s4 + .7, -6, dict(seed=2), False),
     ('bolt', s4 + 1.3, 0, dict(seed=1), False), ('thunder', s4 + 1.45, -3, dict(v=1, seed=3), False), ('fizzle', s4 + 1.6, -8, {}, False),
     ('bolt', s4 + 4.0, 1, dict(seed=2, v=1), False), ('thunder', s4 + 4.15, -2, dict(v=1, seed=5), False), ('poof', s4 + 4.4, -6, {}, False),
     ('ink_slam', s5 + .8, -1, {}, False), ('paper_hush', s5 + 1.2, -10, dict(dur=1.4), True), ('card', s5 + 2.6, -3, {}, False),
     ('arm_smear', s6 + .6, -6, {}, False), ('gust', s6 + .8, -8, {}, False), ('foot_plant', s6 + 1.3, -2, {}, False), ('poof', s6 + 1.32, -4, dict(seed=3), False),
     ('wind', s7, -12, dict(v=0, dur=8.0), True), ('forest', s7, -16, dict(dur=8.0), True),
     ('wind', s8, -9, dict(v=1, dur=5.8), True), ('step_fast', s8 + .1, -6, {}, False), ('step_fast', s8 + .6, -6, dict(seed=2), False), ('step_fast', s8 + 1.1, -6, dict(seed=3), False),
     ('bolt', s8 + 1.6, 1, dict(seed=4, v=1), False), ('thunder', s8 + 1.75, -1, dict(v=1, seed=7), False), ('fall', s8 + 1.9, -10, {}, False), ('ink_slam', s8 + 4.45, 0, dict(seed=2), False)]
prefetch([(n, o) for n, t, d, o, b in C])
for n, t, d, o, b in C: put(n, t, d, bed=b, **o)
OUT = OUT[:int(TOTAL * SR)]; OUT *= .7 / max(1e-9, np.abs(OUT).max())
os.makedirs('out', exist_ok=True); sf.write('out/demo_fx.wav', OUT, SR); print('out/demo_fx.wav', round(len(OUT) / SR, 2), 's')
