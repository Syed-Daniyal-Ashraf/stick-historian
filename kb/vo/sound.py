"""Soundtrack for The Kellogg Brothers (adapted from x4/vo/sound.py). Original docstring: Soundtrack for Ice to Calcutta (adapted from tn/vo/sound.py). Original docstring: Soundtrack for The Day of Two Noons (adapted from yo/vo/sound.py): the clock is the metronome: one tick grid for the whole film, ragtime score on top, a dropout while the pendulum is stopped, foley.
Samples: VSCO 2 Community Edition (CC0) and Kenney audio packs (CC0).
The score runs on ONE beat grid for the whole film (BPM from vo/timing.json; timeline.py starts every shot on a beat),
so the pulse and the chord progression carry across cuts. Shots change the arrangement (who plays, major/minor, how loud),
never the tempo. Writes vo/music_raw.wav (score) and out/fx_real.wav (foley); bed.py then ducks the score under the voice."""
import json, re, glob, os, sys, numpy as np, soundfile as sf
sys.path.insert(0,'../engine/tools'); from synth_sfx import S as SYN, prefetch
SR=48000; rng=np.random.default_rng(5)
D=os.environ.get('ASSETS_DIR',os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','assets'))+'/'
V=D+'VSCO-2-CE/'; K=D+'kenney-audio-assets/Audio (295 files)/'
T=json.load(open('vo/timing.json')); TOTAL=T['total']; S=[0]+[s['start'] for s in T['shots']]
NS=len(T['shots']); SE=lambda n: S[n+1] if n<NS else TOTAL
normW=lambda w: re.sub(r"[^a-z0-9']",'',w.lower())
def W(n,p,nth=0):
    ws=[w for l in T['shots'][n-1]['lines'] for w in l['words'] if normW(w['w']).startswith(normW(p))]
    return ws[nth]['t']
# ------------------------------------------------------------------ loading / resampling
_c={}
def load(path):
    if path in _c: return _c[path]
    x,sr=sf.read(path,dtype='float32'); x=x.mean(1) if x.ndim>1 else x
    if sr!=SR: x=np.interp(np.arange(0,len(x)*SR/sr)*sr/SR,np.arange(len(x)),x).astype(np.float32)
    _c[path]=x; return x
def shift(x,semi):
    if abs(semi)<1e-3: return x
    r=2**(semi/12); idx=np.arange(0,len(x)-1,r); return np.interp(idx,np.arange(len(x)),x).astype(np.float32)
NOTE={'C':0,'C#':1,'D':2,'D#':3,'E':4,'F':5,'F#':6,'G':7,'G#':8,'A':9,'A#':10,'B':11}
class Inst:
    def __init__(s,pattern,off=0,pick=None):
        s.m={}
        for f in sorted(glob.glob(pattern)):
            m=re.search(r'_([A-G]#?)(-?\d)[_.]',os.path.basename(f))
            if not m: continue
            if pick and not re.search(pick,os.path.basename(f)): continue
            midi=(int(m.group(2))+1)*12+NOTE[m.group(1)]+off; s.m.setdefault(midi,f)
        assert s.m, pattern
    def note(s,midi,dur=None,rel=.08):
        k=min(s.m,key=lambda q:abs(q-midi)); x=shift(load(s.m[k]),midi-k)
        if dur is not None:
            n=int(dur*SR); x=x[:n+int(rel*SR)].copy(); r=int(rel*SR)
            if len(x)>n: x[n:]*=np.linspace(1,0,len(x)-n)
        return x
PIZZ=Inst(V+'Strings/Violin Section/Pizz/*.wav',12)
CPIZZ=Inst(V+'Strings/Cello Section/pizzT/*.wav',12,pick='v2_RR1')
BSN=Inst(V+'Woodwinds/Bassoon/stac/*.wav',12,pick='v2_rr1')
BSNS=Inst(V+'Woodwinds/Bassoon/sus/*.wav',12,pick='v2_1')
HARP=Inst(V+'Strings/Harp/*.wav',0)
GLOCK=Inst(V+'Percussion/Glock/*.wav',-12)
TBF=Inst(V+'Brass/OldTrombone/Fall/*.wav',12,pick='_1')
TUBA=Inst(V+'Brass/Tuba/stac/*.wav',12,pick='v2_rr4')

class Piano:
    def __init__(s,dyn=2):
        s.m={}
        for f in sorted(glob.glob(V+f'Keys/Upright Piano/Player_dyn{dyn}_rr1_*.wav')):
            n=int(re.search(r'_(\d+)\.wav',f).group(1)); s.m[21+2*n]=f
    def note(s,midi,dur=None,rel=.15):
        k=min(s.m,key=lambda q:abs(q-midi)); x=shift(load(s.m[k]),midi-k)
        if dur is not None:
            n=int(dur*SR); x=x[:n+int(rel*SR)].copy()
            if len(x)>n: x[n:]*=np.linspace(1,0,len(x)-n)
        return x
PNO=Piano(2); PNOs=Piano(1)
SNT=[load(f) for f in sorted(glob.glob(V+'Percussion/Snare2-taps_v*_rr1_Sum.wav'))[:3]]
P=lambda f: load(V+'Percussion/'+f)
TUMBA=P('Tumba-HitN_v2_rr1_Sum.wav'); QUINTO=P('Quinto-HitN_v2_rr1_Sum.wav'); CONGA=P('Conga-HitN_v2_rr1_Sum.wav'); TAP=P('Quinto-Tap1_v1_rr1_Sum.wav')
TIMP=[P(f'Timpani/Timpani{i}_Hit_v3_rr1_Sum.wav') for i in (1,2,3)]; CRASH=load(glob.glob(V+'Percussion/cymbal-crashshort*')[0])
CLAVE=P('Claves1_Hit_v2_rr1_Sum.wav'); SLEIGH=load(glob.glob(V+'Percussion/Sleighbells_Hit*')[0]); TAMB=P('Tamb1-Shake_v1_rr1_Sum.wav'); CLAVE=P('Claves1_Hit_v2_rr1_Sum.wav'); BD=P('BDrumNewhit_v5_rr1_Sum.wav')
ROLL=load(sorted(glob.glob(V+'Percussion/Timpani/Rolls/*'))[0]); GONG=P('gongHit_f.wav')
k=lambda f: load(K+f)
# ------------------------------------------------------------------ synths
def noise(dur,lo=200,hi=4000,col=0):
    n=int(dur*SR); x=rng.normal(0,1,n); X=np.fft.rfft(x); fr=np.fft.rfftfreq(n,1/SR)
    X*=((fr>lo)&(fr<hi))/(np.maximum(fr,1)**(col/2)); y=np.fft.irfft(X,n); return (y/np.abs(y).max()).astype(np.float32)
def chirp(f0,f1,dur):
    t=np.arange(int(dur*SR))/SR; ph=2*np.pi*np.cumsum(np.linspace(f0,f1,len(t)))/SR; return (np.sin(ph)*np.sin(np.pi*t/dur)).astype(np.float32)
mid=lambda m:440*2**((m-69)/12)
# ------------------------------------------------------------------ busses
n=int(SR*(TOTAL+3)); MUS=np.zeros((n,2),np.float32); FX=np.zeros((n,2),np.float32)
def put(bus,x,t0,g=1.0,pan=0.0):
    i=int(t0*SR)
    if i<0: x=x[-i:]; i=0
    if i>=n or len(x)==0: return
    m=min(len(x),n-i); bus[i:i+m,0]+=x[:m]*g*(1-pan)*.9; bus[i:i+m,1]+=x[:m]*g*(1+pan)*.9
mus=lambda x,t0,g=1,pan=0: put(MUS,x,t0,g,pan)
def gate(a,b,f=.03):
    i0,i1,fl=int(a*SR),int(b*SR),int(f*SR); MUS[i0-fl:i0]*=np.linspace(1,0,fl)[:,None]; MUS[i0:i1]=0; MUS[i1:i1+fl]*=np.linspace(0,1,fl)[:,None]
fx=lambda x,t0,g=1,pan=0: put(FX,x,t0,g,pan)

# ================================================================== the score: one grid, sections change the arrangement
BPM=T.get('bpm',104); Q=60/BPM; NB=int(round(TOTAL/Q))
beat=lambda t: int(round(t/Q))
def chord_notes(root,kind='maj'): return [root,root+(4 if kind=='maj' else 3),root+7]
PROG_MAJ=[(48,'maj'),(48,'maj'),(53,'maj'),(48,'maj'),(43,'maj'),(43,'maj'),(48,'maj'),(43,'maj')]
PROG_MIN=[(48,'min'),(48,'min'),(44,'maj'),(44,'maj'),(41,'min'),(41,'min'),(43,'maj'),(43,'maj')]
BED=np.zeros((n,2),np.float32); bed=lambda x,t0,g=1,pan=0: put(BED,x,t0,g,pan)
TGAV=W(6,'won')-.1                                    # the gavel (shots.js sh6a: tb = cu('won') - .1)
KEND=S[8]+2.6                                         # music out, the last shot is quiet
# bright = pizzicato + harp (the playful fight), tense = the court (tuba + clave), hush = the letter, out = silence
SECT=[(0,'bright',0),(S[5],'tense',-1),(TGAV+.7,'bright',-2),(S[7],'hush',-6),(KEND,'out',-99)]
SECT=[(beat(t)*Q,m,l) for t,m,l in SECT]
def mode_at(t):
    cur=SECT[0]
    for s_ in SECT:
        if t>=s_[0]-1e-6: cur=s_
    return cur
for i in range(NB):
    t=i*Q; _,mode,_lv=mode_at(t); bar=(i//2)%8; down=i%2==0
    root,kind=(PROG_MIN if mode in('tense',) else PROG_MAJ)[bar]
    if mode=='out': continue
    if mode=='bright':
        if down:
            bed(CPIZZ.note(root),t,.5,-.2)
            for j,m in enumerate(chord_notes(root+24,kind)+[root+36]): bed(HARP.note(m),t+j*Q/4,.30,.15)
        else: bed(PIZZ.note(chord_notes(root+24,kind)[2]),t,.3,.2); bed(GLOCK.note(root+48),t,.12,.3)
    elif mode=='tense':
        if down: bed(TUBA.note(36 if (i//4)%2==0 else 39),t,.7,-.15)
        else: bed(CPIZZ.note(48),t,.4,.1)
        bed(shift(CLAVE,3 if down else 0),t,.2,.1)
        if i%2==1: bed(PIZZ.note(chord_notes(root+24,kind)[0]),t+Q/2,.18,.2)
    elif mode=='hush':
        if down: bed(HARP.note(root+12),t,.28,-.1); bed(CPIZZ.note(root),t,.3,-.2)
        elif i%4==3: bed(GLOCK.note(root+48),t,.12,.2)
def rms_db(x): return 20*np.log10(np.sqrt(np.mean(x**2))+1e-9)
edges=[s_[0] for s_ in SECT]+[TOTAL]; gain=np.ones(n,np.float32); ref=None; report=[]
for si,(t0,m,lv) in enumerate(SECT):
    a,b=int(t0*SR),int(edges[si+1]*SR)
    if m=='out' or b-a<SR*.3: continue
    r=float(rms_db(BED[a:b]))
    if ref is None: ref=r-lv
    g=float(np.clip(ref+lv-r,-12,12)); gain[a:b]=10**(g/20); report.append((round(t0,2),m,lv,round(r-ref,1),round(g,1)))
fl=int(SR*.06); ker=np.ones(fl,np.float32)/fl; gain=np.convolve(gain,ker,'same')
BED*=gain[:,None]
# the gavel: a hit, then the score stops for half a second and comes back in on the next beat
g0,g1=int(TGAV*SR),int((TGAV+.55)*SR); fl2=int(.03*SR); BED[g0-fl2:g0]*=np.linspace(1,0,fl2)[:,None]; BED[g0:g1]=0; BED[g1:g1+fl2]*=np.linspace(0,1,fl2)[:,None]
MUS+=BED
print('sections (start, mode, target dB, measured before, gain applied):'); [print(' ',r_) for r_ in report]
# stingers on word cues
mus(TIMP[1],S[1]+.02,.4); mus(GLOCK.note(84),W(1,'sued'),.3); mus(TIMP[0],W(1,'name')-.02,.5)
mus(GLOCK.note(79),W(1,'three'),.28); mus(TIMP[0],TGAV-.01,.6); mus(GLOCK.note(88),W(6,'taller'),.3)
mus(TBF.note(50),W(3,'john')+.05,.3)

# ================================================================== foley (CC0 Kenney + VSCO; synth_sfx only where the recordings lack the sound; nothing vocal)
chip=lambda i: k(f'Casino sounds (50 sounds)/chipsCollide{1+i%4}.ogg'); chipH=lambda i: k(f'Casino sounds (50 sounds)/chipsHandle{1+i%6}.ogg'); stack=lambda i: k(f'Casino sounds (50 sounds)/chipsStack{1+i%6}.ogg')
rpg=lambda f: k(f'RPG sounds (50 sounds)/{f}.ogg'); step=lambda i: rpg(f'footstep0{i%10}'); slide=lambda i: k(f'Casino sounds (50 sounds)/cardSlide{1+i%8}.ogg')
def room(t0,t1,g=.1,lo=100,hi=1500): d=t1-t0; x=noise(d,lo,hi,1); fade=np.minimum(1,np.minimum(np.arange(len(x)),len(x)-np.arange(len(x)))/(SR*.15)).astype(np.float32); fx(x*fade,t0,g)
def thunk(t0,g=.7): fx(shift(TIMP[2],-7)[:int(.35*SR)],t0,.45*g); fx(chip(int(t0*7)),t0,.6*g); fx(rpg('dropLeather'),t0+.01,.35*g)
def syn(name,t,db=0,**o): x,sy=SYN(name,**o); fx(x*10**(db/20),t-sy,1.0)
prefetch([('poof',{'seed':1}),('poof',{'seed':2}),('ink_slam',{'seed':1}),('page',{'seed':1}),('page',{'seed':2}),('paper_hush',{'seed':1}),('brush',{'seed':1}),('brush',{'seed':2}),('brush',{'seed':3})])
bell=lambda t,g=.5: fx(shift(SLEIGH,10)[:int(.7*SR)],t,g,.4)
# 1: tug of war: creaking wood, skidding dust, the crack on 'name', the ruler clack on 'three'
room(0,S[2],.05,150,1800); fx(rpg('creak1'),.15,.45); fx(rpg('creak2'),1.5,.4); fx(rpg('creak3'),3.4,.4)
syn('poof',.5,-12,seed=1); syn('poof',1.1,-14,seed=2)
tc=W(1,'name'); fx(rpg('chop'),tc-.02,.6); fx(chip(2),tc,.6); fx(rpg('metalClick'),tc+.03,.25)
fx(rpg('dropLeather'),W(1,'loser')+.05,.35); fx(rpg('metalClick'),W(1,'three')-.3,.5)
# 2: lawn footsteps, Will's armful (a thump per item), the bicycle (bell, paper flutter, sprint steps), the bench
for i in range(9): fx(step(i),S[2]+.25+i*.34,.22)
p2b=W(2,'his')-.05
for i,a in enumerate([.35,.8,1.25,1.7]): fx(rpg('bookPlace%d'%(1+i%3)),p2b+a,.5); fx(rpg('dropLeather'),p2b+a,.18)
p2c=W(2,'sometimes')-.1; p2e=W(2,'cardio')-.1
for i in range(int((p2e-p2c)/.21)): fx(step(i+2),p2c+i*.21,.2,-.2)
for i in range(int((p2e-p2c)/.35)): fx(rpg('cloth%d'%(1+i%4))[:int(.14*SR)],p2c+.1+i*.35,.13,.2)
for i in range(7): fx(rpg('drawKnife3')[:int(.12*SR)],W(2,'taking')+i*.17,.12,.3)          # the pencil racing
bell(p2c+.8,.25); fx(rpg('dropLeather'),p2e+.9,.6); syn('poof',p2e+.9,-10,seed=2); bell(p2e+1.5,.55); bell(p2e+1.7,.45)
# 3: the clock ticks over the night kitchen, roller hum, the flakes, the patent slam
for i in range(int((W(3,'rollers')-S[3])/.5)): fx(shift(CLAVE,-4),S[3]+.1+i*.5,.12,.4)
rh=W(3,'rollers')-.35; room(rh,W(3,'patent'),.07,60,320); fx(rpg('creak2'),rh+.1,.3)
for i in range(6): fx(rpg('metalClick'),rh+.2+i*.3,.1)
tf=W(3,'flakes')-.12; syn('poof',tf,-8,seed=1)
for i in range(14): fx(chipH(i)[:int(.08*SR)],tf+.02+i*.045,.2,(i%3-1)*.4)
tp=W(3,'patent')-.1+.22; syn('ink_slam',tp,-3,seed=1); thunk(tp,.75)
# 4: cobs tumble, flakes, the sack (hoist, pour), John's recoil (cloth only), the conveyor, the pen, the stack
p4a=S[4]
for i in range(8): fx(stack(i)[:int(.2*SR)],p4a+.2+i*.27,.2)
fx(rpg('cloth2'),p4a+.4,.3); fx(rpg('creak1'),p4a+.9,.3); fx(noise(.5,2000,7000,0)*np.hanning(int(.5*SR)).astype(np.float32),p4a+1.5,.2)
p4b=W(4,'john')-.1; fx(rpg('cloth3'),p4b+.05,.5); fx(rpg('dropLeather'),p4b+.15,.35); fx(rpg('clothBelt'),p4b+.1,.3)
p4c=W(4,'so')-.06; room(p4c,W(4,'signed')-.1,.06,80,500)
for i in range(int((W(4,'signed')-.1-p4c)/.22)): fx(chipH(i)[:int(.05*SR)],p4c+i*.22,.1)
p4d=W(4,'signed')-.1
for i,s_ in enumerate((1,2,3)): syn('brush',p4d+.1+i*.3,-14,seed=s_)
for i in range(7): fx(stack(i+2)[:int(.12*SR)],p4d+.15+i*.17,.3)
# 5: shop murmur and a puzzled beat, then the courtroom: papers fly, a chair creaks
for i in range(4): fx(noise(.7,250,900,1)*np.hanning(int(.7*SR)).astype(np.float32),S[5]+i*.65,.07)
fx(rpg('cloth1'),S[5]+.8,.25)
p5b=W(5,'brother')-.1; room(p5b,S[6],.05,200,1800)
for i in range(10): fx(rpg('cloth%d'%(1+i%4))[:int(.12*SR)],p5b+.1+i*.22,.16,(i%3-1)*.5); fx(k('Casino sounds (50 sounds)/cardSlide%d.ogg'%(1+i%8))[:int(.15*SR)],p5b+.15+i*.22,.12)
fx(rpg('creak3'),W(5,'supreme'),.35)
# 6: the gavel (bang, thunk), the letters scrape over, John's box slides in, the ruler lands, the magnifier
fx(rpg('chop'),TGAV,.8); fx(rpg('metalClick'),TGAV,.4); thunk(TGAV+.01,.9)
fx(rpg('drawKnife1'),TGAV+.2,.4); fx(rpg('creak2'),TGAV+.35,.35)
p6b=W(6,'john')-.1; fx(slide(2),p6b+.1,.5); fx(rpg('bookPlace2'),p6b+.55,.6)
tl=W(6,'taller')+.0; fx(rpg('drawKnife2')[:int(.2*SR)],tl-.5,.3); fx(rpg('metalClick'),tl,.7); fx(chip(1),tl,.45); fx(rpg('metalClick'),tl+.12,.3)
p6d=W(6,'three')-.1; fx(rpg('cloth2'),p6d+.15,.3); fx(GLOCK.note(96)[:int(.6*SR)],p6d+1.1,.12,.3)
# 7: the pen scratches by lamplight, the secretary reads, folds, the drawer (slide, soft thunk)
for i in range(5): syn('brush',S[7]+.4+i*.62,-17,seed=1+i%3)
syn('paper_hush',S[7]+.1,-14,seed=1)
t7=W(7,'secretary')-.4
syn('page',t7+.2,-10,seed=1); syn('page',t7+1.5,-8,seed=2); fx(rpg('cloth3'),t7+1.7,.3)
fx(rpg('creak1')[:int(.5*SR)],t7+2.0,.4); fx(rpg('drawKnife3')[:int(.3*SR)],t7+2.05,.2); fx(rpg('dropLeather'),t7+2.75,.55); fx(rpg('metalClick'),t7+2.77,.12)
# 8: nearly silent: a chair, the letter unfolding
syn('page',S[8]+.4,-12,seed=1); syn('paper_hush',S[8]+1.4,-14,seed=1); fx(rpg('cloth4'),S[8]+.15,.2)
# ------------------------------------------------------------------ write
from numpy.fft import rfft, irfft
ir=(rng.normal(0,1,int(SR*.7))*np.exp(-np.arange(int(SR*.7))/SR*7)).astype(np.float32); ir[0]=0; ir/=np.abs(ir).sum()/2.2
def conv(x,h): m=len(x)+len(h)-1; nf=1<<(m-1).bit_length(); return irfft(rfft(x,nf)*rfft(h,nf),nf)[:len(x)]
for c in range(2): MUS[:,c]=MUS[:,c]*.88+conv(MUS[:,c],ir)*.22
MUS=MUS[:int(TOTAL*SR)]; FX=FX[:int(TOTAL*SR)]
MUS/=np.abs(MUS).max()*1.05; FX/=np.abs(FX).max()*1.4
sf.write('vo/music_raw.wav',MUS,SR); os.makedirs('out',exist_ok=True); sf.write("out/fx_real.wav",FX,SR)
print('ok total',TOTAL)
