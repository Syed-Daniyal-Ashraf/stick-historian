"""x6 demo soundtrack: synth effects only (engine/sfx via engine/tools/synth_sfx.py), placed on the x6 shot times.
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
s1, s3, s5, s6, s7, s8 = ST[0], ST[2], ST[4], ST[5], ST[6], ST[7]
C = [('wind', s1, -8, dict(v=1, dur=8.0), True)] + [('step_fast', s1 + .05 + .18 * i, -7, dict(seed=i), False) for i in range(3)] + [
     ('bolt', s1 + .6, 1, dict(seed=1, v=1), False), ('thunder', s1 + .72, -2, dict(v=1, seed=3), False), ('fizzle', s1 + 1.0, -8, {}, False), ('lid', s1 + 3.2, -10, {}, False)]
for k in range(2):
    b = s3 + 3.2 * k; C += [('arm_smear', b + .62, -6, dict(seed=k), False), ('hit', b + .76, -2, dict(seed=k), False), ('foot_plant', b + 1.6, -10, dict(seed=k), False)]
C += [('step_dirt', s5 + .1 + .555 * i, -9, dict(seed=i % 5), False) for i in range(11)]
C += [('step_fast', s6 + .05 + .2 * i, -6, dict(seed=i), False) for i in range(5)] + [('gust', s6 + .9, -8, {}, False), ('foot_plant', s6 + 1.35, -1, {}, False), ('poof', s6 + 1.36, -3, {}, False)]
C += [('wind', s7, -12, dict(v=0, dur=8.0), True), ('forest', s7, -16, dict(dur=8.0), True), ('wind', s8, -12, dict(v=0, dur=5.8), True), ('ink_slam', s8 + 1.2, 0, dict(seed=2), False)]
prefetch([(n, o) for n, t, d, o, b in C])
for n, t, d, o, b in C: put(n, t, d, bed=b, **o)
OUT = OUT[:int(TOTAL * SR)]; OUT *= .7 / max(1e-9, np.abs(OUT).max())
os.makedirs('out', exist_ok=True); sf.write('out/demo_fx.wav', OUT, SR); print('out/demo_fx.wav', round(len(OUT) / SR, 2), 's')
