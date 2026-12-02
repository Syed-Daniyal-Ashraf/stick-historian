"""Soundtrack for The Theft of the Mona Lisa: ONE beat grid (104 BPM, every shot starts on a beat), score and foley are all made by code
(numpy + engine/sfx), no samples. Run from ml/: python3 vo/sound.py -> vo/music_raw.wav (score) + out/fx_real.wav (foley). bed.py then ducks the score under the voice.
Arrangement by shot: 1-3 sneaking (pizzicato bass + brush ticks), 4-5 + clarinet-like lead and woodblock, 6 tense tick, 7 mock-solemn brass, 8 warm and quiet. Not listened to by Claude."""
import sys, os, json, numpy as np, soundfile as sf
sys.path.insert(0, '../engine/tools'); from synth_sfx import S, prefetch
from scipy.signal import butter, lfilter
SR = 48000; rng = np.random.default_rng(11)
T = json.load(open('vo/timing.json')); TOTAL = T['total']; BPM = T['bpm']; B = 60 / BPM; N = int(SR * TOTAL)
ST = [0] + [s['start'] for s in T['shots']]; NSH = len(T['shots'])
MUS = np.zeros((N, 2), np.float32); FX = np.zeros((N, 2), np.float32)
def lp(x, f, o=2): b, a = butter(o, f / (SR / 2)); return lfilter(b, a, x)
def hp(x, f, o=2): b, a = butter(o, f / (SR / 2), 'high'); return lfilter(b, a, x)
def add(buf, x, t, db=0., pan=0.):
    x = np.asarray(x, np.float32) * 10 ** (db / 20)
    if x.ndim == 1: x = np.stack([x * (1 - max(0, pan)), x * (1 + min(0, pan))], 1)
    a = int(round(t * SR)); a0 = max(0, a); e = min(N, a + len(x))
    if e > a0: buf[a0:e] += x[a0 - a:e - a]
def fx(name, t, db=0., pan=0., **o):
    try: x, sync = S(name, stereo=True, **o)
    except Exception as e: print('sfx fail', name, e); return
    add(FX, x, t - sync, db, pan)
tt = lambda d: np.arange(int(d * SR)) / SR
def pluck(f, d=.45):
    t = tt(d); x = sum(a * np.sin(2 * np.pi * f * k * t) for k, a in [(1, 1), (2, .45), (3, .2)]) * np.exp(-t / .13); return lp(x, 1200) * .6
def brush(d=.12, f=3500):
    t = tt(d); return hp(rng.standard_normal(len(t)), f) * np.exp(-t / .035) * .3
def wood(f=880, d=.12):
    t = tt(d); return np.sin(2 * np.pi * f * t) * np.exp(-t / .03) * .5 + hp(rng.standard_normal(len(t)), 2500) * np.exp(-t / .008) * .15
def clar(f, d, vib=.006):
    t = tt(d); ph = 2 * np.pi * np.cumsum(f * (1 + vib * np.sin(2 * np.pi * 5.2 * t) * np.minimum(1, t / .25)) / SR)
    x = sum(a * np.sin(k * ph) for k, a in [(1, 1), (3, .35), (5, .15), (7, .05)]); e = np.minimum(1, t / .04) * np.exp(-np.maximum(0, t - (d - .08)) / .03) * np.exp(-t / 1.2)
    return lp(x * e, 3000) * .35
def brass(f, d):
    t = tt(d); ph = 2 * np.pi * np.cumsum(f * (1 + .004 * np.sin(2 * np.pi * 4.6 * t)) / SR)
    x = sum(np.sin(k * ph) / k for k in range(1, 9)); e = np.minimum(1, t / .12) * np.minimum(1, (d - t) / .15)
    return lp(x * e, 1400) * .3
def pad(f, d):
    t = tt(d); x = sum(np.sin(2 * np.pi * f * m * t + k) for k, m in enumerate([1, 1.004, .5])) / 3; e = np.minimum(1, t / .5) * np.minimum(1, (d - t) / .6); return lp(x * e, 900) * .5
def bell(f, d=.9):
    t = tt(d); return (np.sin(2 * np.pi * f * t) + .4 * np.sin(2 * np.pi * f * 2.76 * t)) * np.exp(-t / .25) * .25
n2f = lambda n: 440 * 2 ** ((n - 69) / 12)
MIN = [(45, 52), (50, 57), (52, 59), (45, 52)]; MAJ = [(48, 55), (43, 50), (41, 48), (48, 55)]     # (bass root, fifth) per bar
def shot_of(t): return max(i for i in range(NSH) if ST[i] <= t + 1e-6) + 1
nb = int(TOTAL / B) + 1
for k in range(nb):
    t = k * B; sh = shot_of(t); bar = (k // 4) % 4; beat = k % 4; prog = MAJ if sh == 8 else MIN; root, fifth = prog[bar]
    g = {1: .8, 2: .85, 3: .9, 4: 1, 5: 1, 6: .75, 7: .9, 8: .8}[sh]
    if sh != 7:                                  # pizzicato bass: root on 1, fifth on 3, walk on 4
        n = [root, root + 12 if sh in (4, 5) else root, fifth, fifth - 2 if bar % 2 else fifth][beat]
        if beat in (0, 2, 3) or sh in (4, 5): add(MUS, pluck(n2f(n)), t, -6 + 20 * np.log10(g))
    if sh in (1, 2, 3, 4, 5, 8) and beat in (1, 3): add(MUS, brush(), t, -9 + 20 * np.log10(g), .1)
    if sh in (1, 2, 3): add(MUS, brush(.05, 5500), t + B / 2, -17, -.1)
    if sh in (4, 5) and beat in (1, 3): add(MUS, wood(980), t + B / 2, -10, .25)
    if sh in (4, 5):                              # clarinet-like lead, a bar-long phrase from A minor pentatonic
        ph = [[0, 3, 5, 3], [7, 5, 3, 0], [3, 5, 7, 5], [10, 7, 5, 3]][bar]; add(MUS, clar(n2f(69 + ph[beat]), B * .9), t, -10, -.15)
    if sh == 6:                                   # tense tick
        for h in range(2): add(MUS, wood(1500, .05), t + h * B / 2, -13 + (3 if h == 0 else 0), .1)
        if beat == 0: add(MUS, pluck(n2f(root - 12), 1.2), t, -9)
    if sh == 7 and beat == 0:                     # mock-solemn brass, a bit too proud
        r, f5 = prog[bar]; d = B * 4
        for n in (r + 12, f5 + 12, r + 19): add(MUS, brass(n2f(n), d), t, -10)
        add(MUS, wood(120, .25), t, -6)
    if sh == 8:
        if beat == 0:
            r, f5 = prog[bar]; add(MUS, pad(n2f(r + 12), B * 4), t, -8); add(MUS, pad(n2f(f5 + 16), B * 4), t, -12)
        if beat in (0, 2) and ST[7] + 1.2 < t < TOTAL - 1.0: add(MUS, bell(n2f(76 + [0, 4, 7, 4][bar]), .9), t, -13, .2)
# section levelling (bed.py reports the result) and a closing fade
for i, gdb in {1: -4, 2: 0, 3: -1, 4: -4.7, 5: -4.8, 6: -1.2, 7: -9.4, 8: -4.6}.items():
    a = int(ST[i - 1] * SR); e = int((ST[i] if i < NSH else TOTAL) * SR); MUS[a:e] *= 10 ** (gdb / 20)
MUS *= np.minimum(1, np.minimum(np.arange(N), N - np.arange(N))[:, None] / (.5 * SR))
MUS *= .85 / np.abs(MUS).max()
# ----------------------------------------------------------------- foley (cued to the picture; timings from timing.json / brief section 5)
prefetch([(n, {}) for n in ['bead', 'rush', 'glint', 'ting', 'cloth', 'step_wood', 'page', 'knock', 'door_creak', 'hat_tick', 'camera_push', 'sniff', 'gulp', 'crowd', 'crowd_cheer', 'tiny_cheer', 'brush', 'step_fast', 'ink_slam', 'paper_rip', 'twinkle', 'poof', 'boop', 'twinkle']])
s1, s2, s3, s4, s5, s6, s7, s8 = ST[:8]
for i in range(8): fx('bead', 2.0 + i * .25, -22 + (i % 2) * 2, seed=i)           # 1b clock ticking through the day
fx('rush', 2.1, -22)
fx('glint', 5.9, -14); fx('ting', 5.95, -18)                                      # 2a glass flash
fx('cloth', 7.7, -8); fx('knock', 8.0, -20)                                        # 2b smock over the head, sign swings
for i in range(8): fx('step_wood', 8.4 + i * .27, -20, pan=-.2 + i * .05, seed=i)
fx('page', 10.4, -14); fx('ting', 10.95, -17)                                      # 2c newspaper, dry tag
fx('cloth', 13.9, -18); fx('page', 14.4, -16); fx('ting', 15.5, -18)               # 3a lift off the pegs, sweat
for i in range(7): fx('step_wood', 15.0 + i * .3, -14, pan=.1, seed=i)             # 3b stairs
for i in range(5): fx('knock', 17.0 + i * .08, -13, seed=i)                        # rattle
fx('knock', 18.2, -12); fx('door_creak', 19.0, -12); fx('hat_tick', 19.45, -12)    # 3c plumber, door, cap
for i in range(4): fx('step_wood', 20.3 + i * .4, -18, seed=i)
fx('knock', 21.1, -14); fx('camera_push', 22.8, -20)                               # 4a easel, push on the pegs
fx('glint', 24.0, -15); fx('knock', 25.05, -14); fx('cloth', 25.3, -16)            # 4b camera, shrug
for i in range(5): fx('step_wood', 26.8 + i * .4, -17, seed=i)                    # 5a
fx('sniff', 29.3, -16); fx('gulp', 29.95, -18)                                     # 5b
fx('door_creak', 31.6, -17); fx('glint', 31.9, -16); fx('knock', 32.45, -11)       # 5c trunk lid, door shut off screen (Stage D: was 33.0, inside 5d)
fx('crowd', 32.9, -20)
for i in range(10): fx('step_wood', 33.0 + i * .36, -22, pan=(i % 3 - 1) * .3, seed=i)    # 5d queue
fx('brush', 37.5, -17); fx('brush', 38.1, -15, seed=2); fx('brush', 38.7, -16, seed=3)    # 6a pen, crossing out
fx('rush', 39.2, -16); fx('page', 40.9, -16)                                       # 6b envelope
for i in range(6): fx('step_fast', 42.0 + i * .17, -13, seed=i)                    # 6c
fx('cloth', 44.0, -13); fx('knock', 44.35, -6); fx('poof', 44.4, -14)              # 6d silk, door bang
fx('knock', 46.45, -7); fx('knock', 46.62, -8, seed=2)                             # 7a gavel
fx('ink_slam', 50.45, -9)                                                          # 7b WRONG stamp
for i in range(7): fx('paper_rip', 51.45 + i * .11, -15, pan=-.3, seed=i)          # 8a calendar
fx('crowd_cheer', 53.4, -15); fx('tiny_cheer', 54.3, -14); fx('boop', 54.7, -18)
fx('knock', 55.8, -13); fx('twinkle', 56.3, -17)
for i, t in enumerate([56.8, 57.9, 58.3, 59.0]): fx('twinkle', t, -19 + i, pan=(i % 3 - 1) * .4, seed=i)
fx('ting', 59.3, -20)
FX *= np.minimum(1, np.minimum(np.arange(N), N - np.arange(N))[:, None] / (.1 * SR))
pk = np.abs(FX).max()
if pk > .95: FX *= .95 / pk
os.makedirs('out', exist_ok=True); sf.write('vo/music_raw.wav', MUS, SR); sf.write('out/fx_real.wav', FX, SR)
print('music_raw', round(len(MUS) / SR, 2), 's; fx_real peak', round(float(np.abs(FX).max()), 2))
