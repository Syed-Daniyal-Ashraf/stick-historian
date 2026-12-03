"""Stage D (2026-12-02): word-time overrides applied AFTER engine/tools/align.py.
align.py could not place 'Peruggia' (twice), 'Apollinaire' and 'queued'; it then put the following measured words
too early (e.g. 'who' 0.7 s before the comma pause), so captions flashed for 0.04 s and ran ahead of the voice.
Each value below was read off the voice track's own pauses (runs under -38 dB in vo/voice.wav) or is the original
estimate where the pauses confirm it. Run after every align.py:  python3 vo/fix_align.py"""
import json
FIX={(2,0,'who'):5.58,(2,0,'once'):5.76,
     (5,0,'and',0):28.82,(5,0,'Peruggia'):30.89,(5,0,'too,'):31.37,(5,0,'and',1):31.77,(5,0,'let'):31.92,(5,0,'him'):32.04,(5,0,'go.'):32.18,
     (5,1,'to'):34.62}
T=json.load(open('vo/timing.json')); n=0
for (key,val) in FIX.items():
    shot,line,word=key[:3]; nth=key[3] if len(key)>3 else 0
    hits=[w for w in T['shots'][shot-1]['lines'][line]['words'] if w['w']==word]
    w=hits[nth]; w['t']=val; w['src']='x'; n+=1
for s in T['shots']:
    for L in s['lines']:
        ts=[w['t'] for w in L['words']]; assert ts==sorted(ts), ('order',[w['w'] for w in L['words']])
json.dump(T,open('vo/timing.json','w')); print('fix_align: set',n,'word times')
