# Trilha original do story PalavraLampada: uma nota a cada pisada (40 quadros).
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
# si menor no começo; ré maior aberto quando a luz cresce e no final.
pad(0,4.6,[47,54,62],.045); pad(3.2,5.2,[43,50,59,62],.045); pad(7.0,5.4,[50,57,62,66],.045)
pad(11.0,5.4,[45,52,57,61],.045); pad(15.0,5.0,[50,57,62,66,69],.05)
for i,n in enumerate([62,66,64,67,71,69,74,73,71,69,73,76,74,78]): kalimba((i+1)*P-.03,n,.2)
for i,n in enumerate([74,71,79,74,78,81,78,74,73,76,81,78,81]): kalimba((i+1.5)*P,n,.07)
kalimba(18.72,74,.14,1.2); kalimba(18.78,78,.1,1.2); kalimba(18.84,81,.1,1.2)
# água bem suave
r=np.convolve(rng.normal(size=N),np.ones(40)/40,'same')
soma(0,.05*r*(.6+.4*np.sin(2*np.pi*.23*t)),.5)
seco=m.copy()
for d,g in[(.13,.26),(.23,.21),(.37,.16),(.55,.11)]:
    i=int(d*R); m[i:]+=g*seco[:-i,::-1]
m*=np.clip((T-t)/.9,0,1)[:,None]; m*=.7/np.abs(m).max()
b='public/tmp-l.wav'
with wave.open(b,'wb') as w:
    w.setnchannels(2);w.setsampwidth(2);w.setframerate(R);w.writeframes((m*32767).astype('<i2').tobytes())
# master: cerca de -14 LUFS, pico até -1 dB
med=subprocess.run(['ffmpeg','-i',b,'-af','ebur128=framelog=quiet','-f','null','-'],capture_output=True,text=True).stderr
i=float([l for l in med.splitlines() if ' I:' in l][-1].split()[1])
subprocess.run(['ffmpeg','-v','error','-y','-i',b,'-af',f'volume={-13.8-i}dB,aresample=192000,alimiter=limit=0.82:level=0,aresample=48000','-c:a','pcm_s16le','public/palavra-lampada.wav'],check=True)
os.remove(b)
