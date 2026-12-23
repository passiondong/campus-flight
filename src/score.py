"""Original instrumental cue, 32 bars in 4/4, 96 BPM. No external audio."""
from pathlib import Path
import sys,wave
sys.path.insert(0,'libs')
import numpy as np
rate=48000
beat=60/96
dur=80
N=int(rate*dur)
rng=np.random.default_rng(427)
music=np.zeros((N,2),dtype=np.float32)
def tone(when,length,pitch,gain,pan,part):
 i=int(round(when*rate));end=min(N,i+int(length*rate));t=np.arange(end-i)/rate
 if not t.size:return
 hz=440*2**((pitch-69)/12);angle=2*np.pi*hz*t
 def wavelet(multiple=1,phi=0):return np.sin(multiple*angle+phi)
 endfade=np.clip((length-t)/(min(.78,length*.48)),0,1)**1.4
 if part=='felt':
  a=np.sin(angle*(1+.00006*np.sin(2*np.pi*t*4.3)))+.38*wavelet(2.001,.12)*np.exp(-1.27*t)+.14*wavelet(3.004,.19)*np.exp(-2.3*t)+.093*wavelet(4.009,.3)*np.exp(-4.67*t)
  a+=.45*wavelet(1.0022,.11)
  a*=np.minimum(1,t/.009)**.92*(.68*np.exp(-5.6*t)+.32*np.exp(-1.17*t))
 elif part=='cloud':
  a=(.72*wavelet(.998,-.36)+.93*wavelet(1.0021)+.24*wavelet(2.002))*(.89+.11*np.cos(4*t+pitch*1.94))
  a*=np.sin(np.pi*t/length)**1.5
 elif part=='low':
  a=(wavelet()+.23*wavelet(1.998)+.09*wavelet(2.999))*(1-np.exp(-t*16))*np.exp(-t*.705)
 else:
  a=(wavelet()+.11*wavelet(2.026)*np.exp(-1.8*t)+.15*wavelet(3.983)*np.exp(-4.2*t))
  a*=np.minimum(1,t/.005)*np.exp(-3.35*t)
 a*=gain*endfade
 music[i:end,0]+=a*np.sqrt(1-pan)
 music[i:end,1]+=a*np.sqrt(1+pan)
# D major / B minor. Each five-second shot gets two bars.
phrases=[(38,[54,57,61,64]),(33,[52,57,59,61]),(35,[54,57,59,62]),(31,[50,55,59,62]),
 (38,[54,57,61,64]),(42,[54,57,59,64]),(31,[55,59,62,66]),(33,[52,57,62,64]),
 (35,[50,54,57,61]),(31,[50,55,59,62]),(38,[54,57,62,64]),(33,[52,57,59,61]),
 (31,[50,55,59,62]),(35,[54,57,61,62]),(33,[52,57,59,64]),(38,[54,57,62,64])]
melody=[
 [(0,69),(1.5,73),(2,74),(3,76),(5.5,78),(6,76)],
 [(.5,73),(2,71),(4,69),(5.5,64),(6,66)],
 [(0,71),(2,73),(3.5,74),(5.5,69),(6,66)],
 [(0,67),(2.5,69),(3,71),(5,62),(6,66)],
 [(0,69),(2,73),(3,74),(4.5,78),(5,81),(6.5,78)],
 [(.5,76),(1.5,73),(3,69),(5,71),(6,73)],
 [(0,74),(1.5,78),(2,76),(4,71),(6,69)],
 [(0,71),(2,69),(3,64),(4,66),(6.5,69)],
 [(0,74),(2,73),(4.5,71),(6,66)],
 [(0,67),(1.5,69),(3,71),(5,74),(6,71)],
 [(0,69),(2,66),(3,64),(5.5,66),(6,69)],
 [(0,71),(2,73),(4,76),(6,64)],
 [(0,71),(1.5,74),(2.5,76),(4,78),(6.5,74)],
 [(0,73),(1.5,71),(2,69),(3,66),(5,62),(6,66)],
 [(0,69),(2,76),(3,73),(4.5,71),(5,69),(7,64)],
 [(0,66),(2,69),(3,73),(4,74)]]
for n,(base,chord) in enumerate(phrases):
 origin=5*n
 for j,p in enumerate(chord):
  tone(max(0,origin-.73+j*.08),6.7,p,.037+(.006 if j==0 else 0),[-.45,.3,-.24,.49][j],'cloud')
 for j in range(2 if n!=15 else 1):
  tone(origin+2.5*j,3.9,base,.141 if j==0 else .088,0,'low')
  for u,m in enumerate([0,2,1,3,2,0]):
   if n in (0,7,9,15) and u%2:continue
   tick=[0,.75,1.5,2,2.5,3.5][u]
   vol=[.097,.039,.061,.071,.043,.046][u]*rng.uniform(.85,1.06)
   tone(origin+2.5*j+beat*tick+rng.uniform(0,.012),2.47,chord[m],vol,rng.uniform(-.33,.12),'felt')
 for j,(tick,p) in enumerate(melody[n]):
  for delay,gain,part,offset in [(0,.126,'felt',0),(.008,.025,'bell',12),(beat*.75,.018,'felt',0)]:
   tone(origin+tick*beat+delay,3.85,p+offset,gain*(1 if j%2==0 else .79),.12 if not delay else -.34,part)
# Stereo early reflections and a diffuse tail.
out=music.copy()
for i,d in enumerate([.043,.069,.114,.191,.292,.411,.631,.801,1.08,1.43,1.96]):
 sample=int((d+rng.uniform(-.005,.005))*rate)
 out[sample:]+=music[:-sample,::(-1 if i%2 else 1)]*(.084*np.exp(-d*1.21))
t=np.arange(N)/rate
out*=((np.minimum(1,t/.8)**.82)*(np.clip((dur-t)/3.2,0,1)**1.65))[:,None]
out=np.tanh(out*2.24)
out*=.81/np.max(np.abs(out))
print('peak',np.max(np.abs(out)),'RMS',np.sqrt(np.mean(out*out)))
p=Path('qa/reel');p.mkdir(exist_ok=True,parents=True)
with wave.open(str(p/'score.wav'),'wb') as f:
 f.setnchannels(2);f.setsampwidth(2);f.setframerate(rate)
 f.writeframes(np.rint(out*32767).astype('<i2').tobytes())
