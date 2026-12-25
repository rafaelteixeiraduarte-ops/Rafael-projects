# Trilha original do story PalavraSemente.
import os, subprocess, wave
import numpy as np
R=48000; T=20; N=R*T; t=np.arange(N)/R; rng=np.random.default_rng(3); P=40/30
m=np.zeros((N,2)); hz=lambda n:440*2**((n-69)/12)
def soma(s,x,pan=.5):
    i=int(s*R); x=x[:N-i]; m[i:i+len(x),0]+=x*np.cos(pan*np.pi/2); m[i:i+len(x),1]+=x*np.sin(pan*np.pi/2)
def kalimba(s,n,v,d=3.0):
    k=np.arange(int(d*R))/R; f=hz(n)
    x=np.sin(2*np.pi*f*k)*np.exp(-k*1.7)+.28*np.sin(2*np.pi*2*f*k)*np.exp(-k*4)+.12*np.sin(2*np.pi*5.4*f*k)*np.exp(-k*16)
    soma(s,v*x*np.minimum(k/.004,1)*np.minimum((d-k)/.1,1),.36+(n%7)*.045)
def pad(s,d,ns,v):
    k=np.arange(int(d*R))/R; e=np.clip(k/1.4,0,1)*np.clip((d-k)/1.4,0,1)
    for n in ns:
        for q in(-.05,.05): soma(s,v*e*(np.sin(2*np.pi*hz(n+q)*k)+.2*np.sin(4*np.pi*hz(n+q)*k)),.5+q*6)
# mi menor na espera; sol maior quando a árvore sobe (16,2 s).
pad(0,4.8,[40,52,55,59],.045); pad(3.4,5.0,[48,55,60,64],.045); pad(7.2,5.0,[43,55,59,62],.045)
pad(11.0,5.6,[50,54,57,62],.045); pad(15.8,4.2,[43,55,59,62,67],.055)
# raiz crescendo: notas graves, devagar
for i,n in enumerate([52,55,59,57,60,64,62,59,55,59,62,66]): kalimba(.3+i*1.3,n,.2)
for i,n in enumerate([71,76,74,79,78,74,71,74,78]): kalimba(4.1+i*1.3,n,.07)
# a árvore sobe: arpejo rápido
for i,n in enumerate([55,59,62,67,71,74,79,83]): kalimba(16.15+i*.11,n,.17)
for s,n in[(17.4,79),(17.7,78),(18.0,74),(18.5,79),(18.5,71),(18.5,67)]: kalimba(s,n,.13,1.5)
# água do regador
r=np.convolve(rng.normal(size=N),np.ones(5)/5,'same')
e=sum(np.clip((t-a)/.4,0,1)*np.clip((b-t)/.4,0,1) for a,b in[(3.8,6.5),(8.3,11.3)])
soma(0,.022*r*e,.6)
seco=m.copy()
for d,g in[(.13,.26),(.23,.21),(.37,.16),(.55,.11)]:
    i=int(d*R); m[i:]+=g*seco[:-i,::-1]
m*=np.clip((T-t)/.9,0,1)[:,None]; m*=.7/np.abs(m).max()
b='public/tmp-s.wav'
with wave.open(b,'wb') as w:
    w.setnchannels(2);w.setsampwidth(2);w.setframerate(R);w.writeframes((m*32767).astype('<i2').tobytes())
# master: cerca de -14 LUFS, pico até -1 dB
med=subprocess.run(['ffmpeg','-i',b,'-af','ebur128=framelog=quiet','-f','null','-'],capture_output=True,text=True).stderr
i=float([l for l in med.splitlines() if ' I:' in l][-1].split()[1])
subprocess.run(['ffmpeg','-v','error','-y','-i',b,'-af',f'volume={-13.8-i}dB,aresample=192000,alimiter=limit=0.82:level=0,aresample=48000','-c:a','pcm_s16le','public/palavra-semente.wav'],check=True)
os.remove(b)
