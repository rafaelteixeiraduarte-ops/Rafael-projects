# Trilha original do story PalavraGratidao.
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
# ré menor contido no começo; fá maior quente quando a casa ganha cor.
pad(0,4.8,[50,57,62,65],.045); pad(3.4,5.0,[46,53,58,62],.045); pad(7.4,5.2,[53,57,60,65],.045)
pad(11.6,4.6,[48,55,60,64],.045); pad(15.4,4.6,[53,57,60,65,69],.055)
for s,n in[(.2,69),(1.4,65),(2.6,62),(3.8,65),(4.7,70),(5.6,69),(6.6,65),(7.7,72),(8.7,69),(9.7,74),(10.7,72)]: kalimba(s,n,.2)
for i in range(9): kalimba(7.9+i*.5,[65,69,72,77][i%4]+(0 if i<5 else 0),.06)
# uma nota para cada bênção percebida: pão, teto, gente
for a,ns in[(12.95,[65,69]),(13.65,[69,72]),(14.35,[72,77,81])]:
    for j,n in enumerate(ns): kalimba(a+j*.07,n,.2)
for i,n in enumerate([65,69,72,77,76,72,69,72]): kalimba(16.2+i*.28,n,.15)
for s,n in[(18.5,65),(18.56,72),(18.62,77)]: kalimba(s,n,.14,1.4)
# chuva na janela, que vai parando
r=np.convolve(rng.normal(size=N),np.ones(4)/4,'same')
soma(0,.03*r*np.clip((8.5-t)/4,0,1),.3)
seco=m.copy()
for d,g in[(.13,.26),(.23,.21),(.37,.16),(.55,.11)]:
    i=int(d*R); m[i:]+=g*seco[:-i,::-1]
m*=np.clip((T-t)/.9,0,1)[:,None]; m*=.7/np.abs(m).max()
b='public/tmp-g.wav'
with wave.open(b,'wb') as w:
    w.setnchannels(2);w.setsampwidth(2);w.setframerate(R);w.writeframes((m*32767).astype('<i2').tobytes())
# master: cerca de -14 LUFS, pico até -1 dB
med=subprocess.run(['ffmpeg','-i',b,'-af','ebur128=framelog=quiet','-f','null','-'],capture_output=True,text=True).stderr
i=float([l for l in med.splitlines() if ' I:' in l][-1].split()[1])
subprocess.run(['ffmpeg','-v','error','-y','-i',b,'-af',f'volume={-13.8-i}dB,aresample=192000,alimiter=limit=0.82:level=0,aresample=48000','-c:a','pcm_s16le','public/palavra-gratidao.wav'],check=True)
os.remove(b)
