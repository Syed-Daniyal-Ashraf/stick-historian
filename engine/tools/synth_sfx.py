"""Synth sound effects for vo/sound.py: about 200 effects made by code (engine/sfx/, ported from github.com/ChetasLua/don-film with the
author's permission). No samples, so nothing to licence or credit beyond the engine itself.

    import sys; sys.path.insert(0, '../engine/tools'); from synth_sfx import S, prefetch, names
    x, sync = S('bolt', seed=2)                 # mono float32 at 48 kHz, and the seconds from the file start to the hit
    fx(x, W(3, 'struck') - sync, .5)            # the hit lands exactly on the word
    st, sync = S('rain', v=2, dur=6, stereo=True)

Options every effect takes: seed (variation), size, v (variant/intensity, effect-specific), dur (beds). `python3 engine/tools/synth_sfx.py list`.
Rendered files are cached in assets/sfx_cache/ (gitignored); call prefetch([...]) once to render a whole cue list in one Node process."""
import os, sys, json, hashlib, subprocess, tempfile
import numpy as np, soundfile as sf

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
CACHE = os.environ.get('SFX_CACHE', os.path.join(os.environ.get('ASSETS_DIR', os.path.join(ROOT, 'assets')), 'sfx_cache'))
JS = os.path.join(ROOT, 'engine', 'sfx', 'render.mjs')
SR = 48000


def _key(name, opts):
    return name + '_' + hashlib.sha1(json.dumps([name, opts], sort_keys=True).encode()).hexdigest()[:12]


def _paths(name, opts):
    k = _key(name, opts); return os.path.join(CACHE, k + '.wav'), os.path.join(CACHE, k + '.json')


def prefetch(cues):
    """cues = [(name, {opts}), ...] or names; renders the ones not cached yet in one Node run"""
    os.makedirs(CACHE, exist_ok=True); jobs = []
    for c in cues:
        name, opts = (c, {}) if isinstance(c, str) else c
        w, j = _paths(name, opts)
        if not (os.path.exists(w) and os.path.exists(j)): jobs.append(dict(name=name, opts=opts, out=w))
    if not jobs: return
    with tempfile.NamedTemporaryFile('w', suffix='.json', delete=False) as f: json.dump(jobs, f); jf = f.name
    try:
        r = subprocess.run(['node', JS, 'batch', jf], capture_output=True, text=True)
        if r.returncode: raise RuntimeError('synth sfx failed: ' + r.stderr[-800:])
        for res in json.loads(r.stdout):
            json.dump(res, open(res['out'][:-4] + '.json', 'w'))
    finally: os.unlink(jf)


def S(name, stereo=False, **opts):
    """-> (samples, sync seconds). Mono (n,) unless stereo=True ((n,2))."""
    w, j = _paths(name, opts)
    if not os.path.exists(w): prefetch([(name, opts)])
    x, sr = sf.read(w, dtype='float32'); assert sr == SR
    return (x if stereo else x.mean(1)), json.load(open(j))['sync']


def names():
    return subprocess.run(['node', JS, 'list'], capture_output=True, text=True, check=True).stdout


if __name__ == '__main__':
    if len(sys.argv) > 1 and sys.argv[1] == 'list': print(names(), end='')
    elif len(sys.argv) > 2 and sys.argv[1] == 'one':      # python3 engine/tools/synth_sfx.py one bolt out.wav '{"seed":2}'
        o = json.loads(sys.argv[4]) if len(sys.argv) > 4 else {}; x, s = S(sys.argv[2], stereo=True, **o); sf.write(sys.argv[3], x, SR); print(sys.argv[2], '%.2fs sync %.3f' % (len(x) / SR, s))
    else: print(__doc__)
