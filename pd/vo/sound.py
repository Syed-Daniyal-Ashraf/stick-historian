"""Soundtrack for Play-Doh (wallpaper cleaner): ONE beat grid (108 BPM, every shot starts on a beat: 0, 6, 17, 27, 33, 53, 67, 82 beats),
score and foley are all made by code (numpy + engine/sfx), no samples. Run from pd/: python3 vo/sound.py -> vo/music_raw.wav + out/fx_real.wav.
bed.py then ducks the score under the voice. Arrangement (brief section 6):
 1-3 bouncy 1930s jaunt (pizzicato bass, clarinet-like lead, brushes), silence on "any" (8.6 s), back in on "Their recipe" (9.44);
 4 thinned out, trombone fall on "plummeted" (17.41); 5 glockenspiel + sleighbells; 6 jaunt + a mock-grand brass phrase under "Rainbow Modeling Compound"
 that sputters, silence on "Catchy." (33.83), one glock note on "Play-Doh" (36.22); 7 upbeat 1950s jingle, cash ting on "dollars" (44.49);
 8 warm and quiet pad, one glock note under the last shelf. Not listened to by Claude (it cannot hear)."""
import sys, os, json, numpy as np, soundfile as sf
sys.path.insert(0, '../engine/tools'); from synth_sfx import S, prefetch
from scipy.signal import butter, lfilter
SR = 48000; rng = np.random.default_rng(21)
T = json.load(open('vo/timing.json')); TOTAL = T['total']; BPM = T['bpm']; B = 60 / BPM; N = int(SR * TOTAL)
NSH = len(T['shots']); ST = [s['start'] for s in T['shots']] + [TOTAL]      # ST[i-1]..ST[i] is shot i
W = {}                                                   # first start time of each (normalised) word, for cues that must land on the voice
for s in T['shots']:
    for l in s['lines']:
        for w in l['words']:
            W.setdefault(''.join(c for c in w['w'].lower() if c.isalpha()), w['t'])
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
def brass(f, d, f2=None, wob=.004):
    t = tt(d); fr = f * np.ones_like(t) if f2 is None else f * (f2 / f) ** (t / d)
    ph = 2 * np.pi * np.cumsum(fr * (1 + wob * np.sin(2 * np.pi * 4.6 * t)) / SR)
    x = sum(np.sin(k * ph) / k for k in range(1, 9)); e = np.minimum(1, t / .12) * np.minimum(1, (d - t) / .15)
    return lp(x * e, 1400) * .3
def pad(f, d):
    t = tt(d); x = sum(np.sin(2 * np.pi * f * m * t + k) for k, m in enumerate([1, 1.004, .5])) / 3; e = np.minimum(1, t / .5) * np.minimum(1, (d - t) / .6); return lp(x * e, 900) * .5
def glock(f, d=1.0):
    t = tt(d); return (np.sin(2 * np.pi * f * t) + .35 * np.sin(2 * np.pi * f * 2.76 * t) + .15 * np.sin(2 * np.pi * f * 5.4 * t)) * np.exp(-t / .3) * .3
def sleigh(d=.22):
    t = tt(d); x = sum(np.sin(2 * np.pi * f * t + rng.uniform(0, 6)) for f in (4200, 5600, 7300, 8800)) * hp(rng.standard_normal(len(t)), 5000)
    return x * (np.exp(-t / .07) + .5 * np.exp(-((t - .09) / .03) ** 2)) * .12
n2f = lambda n: 440 * 2 ** ((n - 69) / 12)
MAJ = [(48, 55, 64), (53, 60, 69), (55, 62, 67), (48, 55, 64)]             # per bar: bass root, fifth, a chord tone to sing on (C F G C)
def shot_of(t): return max(i for i in range(NSH) if ST[i] <= t + 1e-6) + 1
SIL = [(8.6, 9.40), (33.5, 34.95)]                                         # "any" and "Catchy.": the music drops out completely (Stage D: back on the 35.0 beat, after "Kay", which the 34.44 beat masked)
silent = lambda t: any(a <= t < b for a, b in SIL)
nb = int(TOTAL / B) + 1
LEAD = [[0, 4, 7, 4], [5, 9, 7, 4], [7, 11, 9, 7], [4, 7, 4, 0]]            # clarinet phrase offsets from the chord tone, per bar
for k in range(nb):
    t = k * B; sh = shot_of(t)
    if silent(t): continue
    bar = (k // 4) % 4; beat = k % 4; root, fifth, top = MAJ[bar]
    if sh in (1, 2, 3, 6):                                                    # the 1930s jaunt: bass on 1 and 3, brush on 2 and 4, clarinet on top
        add(MUS, pluck(n2f(root if beat != 2 else fifth)), t, -6)
        if beat in (1, 3): add(MUS, brush(), t, -9, .1)
        add(MUS, brush(.05, 5500), t + B / 2, -17, -.1)
        if sh != 6 or t < ST[5] + 2.4 or t > 36.0: add(MUS, clar(n2f(top + LEAD[bar][beat]), B * .85), t, -11, -.15)
    if sh == 4:                                                               # thinned: bass on 1 only, one soft tick, no lead
        if beat in (0, 2): add(MUS, pluck(n2f(root - 12 + (0 if beat == 0 else 7)), .6), t, -9)
        if beat == 1: add(MUS, wood(900, .06), t, -17, .2)
    if sh == 5:                                                               # snow and a classroom: glock on top, sleighbells on the off-beat, soft bass
        if beat in (0, 2): add(MUS, pluck(n2f(root), .5), t, -12)
        add(MUS, glock(n2f(top + 12 + LEAD[bar][beat])), t, -10, .2)
        add(MUS, sleigh(), t + (B / 2 if beat % 2 else 0), -9, -.25)
    if sh == 6 and 31.9 <= t < 33.5:                                          # mock-grand brass under "Rainbow Modeling Compound": proud, then it sputters
        i = int((t - 31.9) / B); n = [60, 64, 67][min(i, 2)]
        add(MUS, brass(n2f(n), B * (.95 if i < 2 else .5), None if i < 2 else n2f(n) * .94, .006), t, -8)
    if sh == 7:                                                               # 1950s jingle: walking bass, brush swing, bright lead, bell on 2 and 4
        walk = [root, root + 4, fifth, root + 7][beat]; add(MUS, pluck(n2f(walk)), t, -6)
        add(MUS, brush(.1, 4000), t, -9, .1); add(MUS, brush(.05, 5500), t + B * .66, -14, -.1)
        add(MUS, clar(n2f(top + 12 + LEAD[bar][beat]), B * .5), t, -10, -.1)
        if beat in (1, 3): add(MUS, glock(n2f(top + 24), .5), t, -17, .25)
    if sh == 8:                                                               # warm and quiet
        if beat == 0: add(MUS, pad(n2f(root + 12), B * 4), t, -8); add(MUS, pad(n2f(top), B * 4), t, -12)
        if beat == 2: add(MUS, pluck(n2f(root), .8), t, -14)
add(MUS, brass(n2f(60), 1.05, n2f(36), .02), W['plummeted'] - .08, -3)        # trombone fall on "plummeted"
add(MUS, glock(n2f(88), 1.4), 36.22, -5, .1)         # one bright note on "Play-Doh" (36.22)
add(MUS, glock(n2f(84), 1.6), 52.78, -6)                                        # one note under the last shelf
# section levelling: every section is brought to the same average level (quiet gaps ignored), then offset by its place in the story
OFF = {1: 0, 2: 0, 3: 0, 4: -4, 5: -3, 6: 0, 7: 1, 8: -5}
blk = int(.05 * SR); LV = {}
for i in range(1, NSH + 1):
    a = int(ST[i - 1] * SR); e = int(ST[i] * SR); seg_ = MUS[a:e]
    r = np.array([np.sqrt(np.mean(seg_[j:j + blk] ** 2)) for j in range(0, len(seg_) - blk, blk)]); r = r[r > .003]
    cur = 20 * np.log10(np.mean(r) + 1e-9) if len(r) else -40; gdb = -26 + OFF[i] - cur; LV[i] = round(gdb, 1)
    MUS[a:e] *= 10 ** (gdb / 20)
print('section gains (dB):', LV)
MUS *= np.minimum(1, np.minimum(np.arange(N), N - np.arange(N))[:, None] / (.5 * SR))
MUS *= .85 / np.abs(MUS).max()
# ----------------------------------------------------------------- foley (cued to the picture; timings from timing.json, brief section 5, CUT_EP)
prefetch([(n, {}) for n in ['cloth', 'rush', 'paper_rip', 'step_wood', 'grip', 'brush', 'gulp', 'ting', 'boing', 'poof', 'bead', 'splash', 'drip', 'rubber_wet', 'knock',
    'clang', 'slide_down', 'snow_hush', 'page', 'twinkle', 'servo', 'ink_slam', 'bangle', 'mug', 'cork', 'sniff', 'glint', 'camera_push']])
s1, s2, s3, s4, s5, s6, s7, s8 = ST[:8]
fx('cloth', .45, -16); fx('cloth', 1.0, -16); fx('rubber_wet', 1.6, -20)                    # 1a wipe the soot
fx('rush', 2.1, -22); fx('cloth', 2.2, -14); fx('paper_rip', 2.6, -18)                      # 1b the swath, the peel, the turn to camera
for i in range(5): fx('step_wood', 3.55 + i * .36, -22, pan=-.2 + i * .1, seed=i)           # 2a the man walks to the factory
fx('grip', 5.6 + 1.2, -14); fx('brush', 5.6 + .7, -14); fx('brush', 5.6 + .95, -15, seed=2)   # 2b pen scratch, handshake
fx('knock', 5.6 + 1.5, -18)
fx('gulp', 8.3, -12); fx('ting', 8.55, -16)                                                 # 2c the shock, the sweat drop
fx('poof', W['flour'], -9); fx('bead', W['salt'] + .05, -17); fx('bead', W['salt'] + .2, -18, seed=2); fx('bead', W['salt'] + .32, -18, seed=3)
fx('splash', W['water'], -14); fx('drip', W['water'] + .35, -17)                            # 3a/3b flour, salt, water
fx('rubber_wet', W['rolled'], -12); fx('rubber_wet', W['rolled'] + .25, -14, seed=2)          # the dough
for i, t in enumerate([13.25, 13.75, 14.25]): fx('cloth', t, -14, seed=i)                    # 3c wiping, three strokes
fx('clang', 15.6, -16); fx('ting', 16.45, -15)                                              # 4a stove out, radiator in
fx('slide_down', 17.1, -16); fx('knock', 17.35, -15); fx('cloth', 17.5, -16)                # 4b the chart, the slump
fx('snow_hush', 18.5, -26, dur=10.5)                                                        # 5 snow outside the window
fx('brush', 18.8, -20); fx('brush', 19.1, -21, seed=2)                                      # 5a chalk
fx('page', 21.3, -14); fx('twinkle', 22.45, -17)                                            # 5b newspaper, thought cloud
for i in range(4): fx('knock', 24.15 + i * .31, -21, pan=-.2 + i * .15, seed=i)             # 5c cookie cutters
for i in range(7): fx('step_wood', 25.35 + i * .27, -19, pan=.1, seed=i)                    # 5d Kay marches
fx('knock', 27.45, -12); fx('knock', 27.65, -13, seed=2)                                    # 5e door
fx('servo', 29.5, -26, dur=2.5); fx('paper_rip', 30.1, -14)                                 # 6a belt, label peel
fx('cloth', 32.0, -16); fx('cloth', 32.6, -17, seed=2); fx('ting', W['compound'] + .1, -17)   # 6b ribbon
fx('twinkle', 33.65, -18)                                                                   # 6c the star
for i, t in enumerate([35.05, 35.45]): fx('brush', t, -17, seed=i)                         # 6d pen scratching (after "Kay", Stage D)
fx('paper_rip', 35.95, -9); fx('ink_slam', 36.2, -9)                                        # the label rips, PLAY-DOH slams on
fx('ting', 38.0, -17); fx('knock', 38.95, -18)                                              # 7a can, 7b TV
for i in range(9): fx('page', 41.0 + i * .14, -22, pan=(i % 3 - 1) * .2, seed=i)           # 7c the calendar leaves
fx('knock', 43.65, -15); fx('ting', W['dollars'], -9); fx('bangle', W['dollars'] + .05, -14)   # 7d can slides over, cash ting
for i in range(8): fx('mug', 45.75 + i * .15, -21, pan=-.2 + i * .05, seed=i)               # 8a can tower clinks
fx('cork', 48.15, -14); fx('sniff', 48.6, -12)                                              # 8b lid, sniff
fx('ink_slam', 51.5, -8)                                                                    # 8c ® stamp on "trademark"
fx('poof', 52.7, -18)                                                                       # 8d the dough on the shelf
FX *= np.minimum(1, np.minimum(np.arange(N), N - np.arange(N))[:, None] / (.1 * SR))
pk = np.abs(FX).max()
if pk > .95: FX *= .95 / pk
os.makedirs('out', exist_ok=True); sf.write('vo/music_raw.wav', MUS, SR); sf.write('out/fx_real.wav', FX, SR)
print('music_raw', round(len(MUS) / SR, 2), 's; fx_real peak', round(float(np.abs(FX).max()), 2))
