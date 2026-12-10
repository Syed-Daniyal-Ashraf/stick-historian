# voice + music bed with sidechain ducking (music dips under speech), 48 kHz stereo. Prints the level of each music section (LUFS, before and after ducking).
import numpy as np, soundfile as sf, subprocess, re, json, os
SR=48000
if not os.path.exists('vo/voice.wav'):                     # voice.wav is gitignored: decode the committed mp3 (the voice is NOT regenerated)
  subprocess.run(['ffmpeg','-y','-v','error','-i','vo/voice.mp3','vo/voice.wav'],check=True)
subprocess.run(['ffmpeg','-y','-v','error','-i','vo/voice.wav','-ar','48000','vo/voice48.wav'],check=True)
v,_=sf.read('vo/voice48.wav'); m,_=sf.read('vo/music_raw.wav')
if v.ndim>1: v=v.mean(1)
n=min(len(v),len(m)); v=v[:n]; m=m[:n]
def lufs(f):
  o=subprocess.run(['ffmpeg','-hide_banner','-nostats','-i',f,'-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr
  return float(re.findall(r'I:\s+(-?[\d.]+) LUFS',o)[-1])
lv=lufs('vo/voice48.wav'); lm=lufs('vo/music_raw.wav')
m=m*10**((lv-6-lm)/20)                      # music sits 6 LU under the voice...
hop=int(SR*.01); env=np.array([np.sqrt(np.mean(v[i:i+hop]**2)) for i in range(0,n,hop)])
env=(env>np.max(env)*.04).astype(float)
sm=np.zeros_like(env); a,r=.35,.06            # fast attack, slow release
for i in range(len(env)): sm[i]=sm[i-1]+(env[i]-sm[i-1])*(a if env[i]>sm[i-1] else r) if i else env[0]
g=10**(-7*sm/20)                              # ...and ducks a further 7 dB while someone speaks
g=np.repeat(g,hop)[:n]
md=m*g[:,None]
out=np.stack([v,v],1)+md
sf.write('vo/bed.wav',out.astype(np.float32),SR)
subprocess.run(['ffmpeg','-y','-v','error','-i','vo/bed.wav','-b:a','160k','vo/bed.mp3'],check=True)
T=json.load(open('vo/timing.json')); ST=[s['start'] for s in T['shots']]+[T['total']]
print('voice',round(lv,1),'LUFS; music raw',round(lm,1),'-> set to',round(lv-6,1),'LUFS before ducking')
for i in range(1,len(ST)):
  a0=int(ST[i-1]*SR); e0=min(n,int(ST[i]*SR))
  for nm,x in (('music',m[a0:e0]),('ducked',md[a0:e0]),('voice',np.stack([v,v],1)[a0:e0])):
    sf.write('/tmp/_sec.wav',x.astype(np.float32),SR)
    try: val=round(lufs('/tmp/_sec.wav'),1)
    except Exception: val=None
    print(f'  shot {i} {nm}: {val}',end='')
  print()
