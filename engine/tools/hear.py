#!/usr/bin/env python3
"""Ears gate: transcribe the narration with an offline speech recogniser and compare it with the script.

usage (from the project root):
    python3 engine/tools/hear.py EP            # voice track (vo/voice.wav) and, if it exists, the final <file>.mp4
    python3 engine/tools/hear.py EP --voice    # voice track only (before the final mix)

Claude cannot hear audio. This is the closest substitute: each narrated line is cut out of the audio (using the
line times in vo/timing.json) and transcribed with Whisper small.en (sherpa-onnx, int8, offline, free).
  - On the voice track it checks that every word is intelligible (names, unusual words, numbers).
  - On the final mix it checks that music and foley never mask a word or add a speech-like sound.
Prints per line SCRIPT / HEARD and the differing words, then 'HEAR: PASS' or 'HEAR: FAIL' (exit 1).

What it cannot judge: naturalness, emphasis, wrong stress (the recogniser guesses from context, so "cal-CUT-ta"
can still come back as Calcutta), and whether the music is pleasant. A human still listens, but only to the lines
this tool flags plus the music.

Numbers are compared as words ("1833" -> "eighteen thirty three", "2-foot" -> "two foot"); its/it's and similar
homophones count as equal. Needs: pip install sherpa-onnx (requirements.txt) and the model in assets/asr
(scripts/setup.sh downloads it; ASR_DIR overrides the folder).
"""
import json, os, re, subprocess, sys, difflib
from pathlib import Path
import numpy as np, soundfile as sf

ROOT = Path(__file__).resolve().parents[2]
MODEL = Path(os.environ.get('ASR_DIR', ROOT / 'assets' / 'asr')) / 'sherpa-onnx-whisper-small.en'

ONES = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split()
TENS = "_ _ twenty thirty forty fifty sixty seventy eighty ninety".split()
SAME = {"it's": "its", "there": "their", "they're": "their", "you're": "your", "too": "to", "two": "to",
        "ok": "okay", "mr": "mister", "dr": "doctor", "st": "saint"}

def say(n):
    if n < 20: return ONES[n]
    if n < 100: return TENS[n // 10] + ('' if n % 10 == 0 else ' ' + ONES[n % 10])
    if n < 1000: return ONES[n // 100] + ' hundred' + ('' if n % 100 == 0 else ' ' + say(n % 100))
    if 1100 <= n < 2000 and n % 100:                       # years: 1833 -> eighteen thirty three
        return say(n // 100) + ' ' + (say(n % 100) if n % 100 >= 10 else 'oh ' + ONES[n % 10])
    return say(n // 1000) + ' thousand' + ('' if n % 1000 == 0 else ' ' + say(n % 1000))

def norm(text):
    t = text.lower().replace('’', "'").replace('…', ' ')
    t = re.sub(r'\*', '', t)
    t = re.sub(r'(\d),(\d{3})', r'\1\2', t)
    t = re.sub(r"(\d+)'?s\b", lambda m: ' ' + (lambda w: w[:-1] + 'ies' if w.endswith('y') else w + 's')(say(int(m.group(1)))) + ' ', t)   # 1890s, 90s -> nineties
    t = re.sub(r'\d+', lambda m: ' ' + say(int(m.group())) + ' ', t)
    t = re.sub(r"[^a-z' ]+", ' ', t.replace('-', ' '))
    out = []
    for w in t.split():
        w = w.strip("'")
        if w: out.append(SAME.get(w, w))
    return out

def recogniser():
    try:
        import sherpa_onnx
    except ImportError:
        sys.exit('hear.py: pip install sherpa-onnx (see requirements.txt)')
    if not (MODEL / 'small.en-encoder.int8.onnx').exists():
        sys.exit(f'hear.py: model missing in {MODEL} - run scripts/setup.sh')
    return sherpa_onnx.OfflineRecognizer.from_whisper(
        encoder=str(MODEL / 'small.en-encoder.int8.onnx'), decoder=str(MODEL / 'small.en-decoder.int8.onnx'),
        tokens=str(MODEL / 'small.en-tokens.txt'), language='en', task='transcribe', num_threads=os.cpu_count() or 2)

def load(path):
    if str(path).endswith('.wav'):
        a, sr = sf.read(str(path), dtype='float32')
        if sr != 16000:                                      # resample here (quietly) instead of inside sherpa-onnx
            from scipy.signal import resample_poly
            from math import gcd
            g = gcd(sr, 16000); a = resample_poly(a, 16000 // g, sr // g, axis=0).astype(np.float32); sr = 16000
    else:                                                   # mp4: decode the audio with ffmpeg
        raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(path), '-vn', '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'],
                             capture_output=True, check=True).stdout
        a, sr = np.frombuffer(raw, np.float32), 16000
    return (a.mean(1) if a.ndim > 1 else a), sr

def check(rec, lines, path, label):
    a, sr = load(path)
    bad = 0
    print(f'== {label}: {path.relative_to(ROOT) if path.is_relative_to(ROOT) else path}')
    for k, (v0, vd, text) in enumerate(lines):
        nxt = lines[k + 1][0] if k + 1 < len(lines) else v0 + vd + 1
        s, e = int(v0 * sr), int(min(v0 + vd + .15, nxt - .02) * sr)   # exactly this line: lines can be 50 ms apart
        st = rec.create_stream(); st.accept_waveform(sr, a[s:e]); rec.decode_stream(st)
        heard = st.result.text.strip()
        A, B = norm(text), norm(heard)
        diff = [(op, ' '.join(A[i1:i2]), ' '.join(B[j1:j2])) for op, i1, i2, j1, j2 in
                difflib.SequenceMatcher(a=A, b=B, autojunk=False).get_opcodes() if op != 'equal']
        diff = [d for d in diff if d[1].replace(' ', '') != d[2].replace(' ', '')]   # "corn flakes" = "cornflakes"
        mark = 'ok  ' if not diff else 'DIFF'
        bad += bool(diff)
        print(f'{mark} {v0:6.2f}s  SCRIPT: {text}')
        if diff:
            print(f'              HEARD:  {heard}')
            for op, x, y in diff:
                print(f'              {op}: script "{x}" -> heard "{y}"')
    return bad

def main():
    args = [x for x in sys.argv[1:] if not x.startswith('--')]
    if not args: sys.exit(__doc__)
    ep = ROOT / args[0]
    t = json.loads((ep / 'vo' / 'timing.json').read_text())
    lines = [(L['v0'], L['vd'], ' '.join(w['w'] for w in L['words'])) for sh in t['shots'] for L in sh['lines']]
    rec = recogniser()
    bad = check(rec, lines, ep / 'vo' / 'voice.wav', 'voice track')
    meta = json.loads((ep / 'episode.json').read_text())
    mp4 = ROOT / (meta.get('file', '') + '.mp4')
    if '--voice' not in sys.argv:
        if mp4.exists(): bad += check(rec, lines, mp4, 'final mix')
        else: print(f'(no final mix at {mp4.name}; voice track only)')
    print(f'{len(lines)} lines checked. ' + ('HEAR: PASS' if not bad else f'HEAR: FAIL ({bad} line(s) differ; listen to those)'))
    print('Still needs a human ear: naturalness, stress on names, music taste.')
    sys.exit(1 if bad else 0)

if __name__ == '__main__':
    main()
