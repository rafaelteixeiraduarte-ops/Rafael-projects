# Gera a trilha original do story PalavraAmanha (sem direitos autorais de terceiros).
import wave
import numpy as np
R=48000; T=20; N=R*T; t=np.arange(N)/R; rng=np.random.default_rng(7)
m=np.zeros((N,2)); hz=lambda n:440*2**((n-69)/12)
def soma(s,x,pan=0.5):
    i=int(s*R); x=x[:N-i]; m[i:i+len(x),0]+=x*np.cos(pan*np.pi/2); m[i:i+len(x),1]+=x*np.sin(pan*np.pi/2)
def nota(s,n,v,d=3.5):
    k=np.arange(int(d*R))/R; x=sum(np.sin(2*np.pi*hz(n)*h*k)*np.exp(-k*(1.1+h*.9))/h**1.7 for h in range(1,6))
    soma(s,v*x*np.minimum(k/.008,1)*np.minimum((d-k)/.1,1),.35+(n%5)*.075)
def pad(s,d,ns,v):
    k=np.arange(int(d*R))/R; e=np.clip(k/1.2,0,1)*np.clip((d-k)/1.2,0,1)
    for j,n in enumerate(ns):
        for q in(-.04,.04): soma(s,v*e*(np.sin(2*np.pi*hz(n+q)*k)+.25*np.sin(4*np.pi*hz(n+q)*k)),.5+q*6)
# Noite em lá menor; depois que o peso cai (11,9 s), dó maior aberto.
pad(0,4.4,[45,52,60],.05); pad(3.2,5.0,[41,53,57,60],.05); pad(7.2,5.0,[43,55,59,62],.045)
pad(11.7,4.6,[48,55,64,67],.055); pad(15.2,4.8,[41,53,60,69],.05); pad(17.0,3.0,[48,55,64,72],.05)
for s,n in[(.2,69),(1.2,64),(2.2,72),(3.6,65),(4.6,69),(5.9,72),(7.5,67),(8.5,71),(9.6,74),(10.8,71)]: nota(s,n,.13)
for i,n in enumerate([60,64,67,72,76,79,76,72,  65,69,72,77,76,72]): nota(12.6+i*.42,n,.13)
for s,n in[(18.3,67),(18.3,72),(18.3,76)]: nota(s,n,.12,1.7)
def baque(s,v):
    k=np.arange(int(.5*R))/R; soma(s,v*np.sin(2*np.pi*(52*k+5*(1-np.exp(-k*28))))*np.exp(-k*10))
    r=np.convolve(rng.normal(size=len(k)),np.ones(60)/60,'same'); soma(s,v*.9*r*np.exp(-k*18))
baque(12.3,.5)
k=np.arange(int(1.4*R))/R; r=np.convolve(rng.normal(size=len(k)),np.ones(200)/200,'same')
soma(12.5,.5*r*np.exp(-k*2)*(.6+.4*np.sin(2*np.pi*6*k)),.25)
for s,f,p in[(13.6,3300,.8),(13.8,3700,.8),(15.5,2900,.2),(15.68,3300,.2),(15.86,3000,.2),(17.7,3500,.75),(17.9,3900,.75)]:
    k=np.arange(int(.13*R))/R; soma(s,.018*np.sin(2*np.pi*(f*k+1800*k*k))*np.sin(np.pi*k/.13)**2,p)
seco=m.copy()
for d,g in[(.11,.25),(.19,.2),(.31,.16),(.47,.1)]:
    i=int(d*R); m[i:]+=g*seco[:-i,::-1]
m*=np.clip((T-t)/1.0,0,1)[:,None]; m*=.7/np.abs(m).max()
with wave.open('public/palavra-amanha.wav','wb') as w:
    w.setnchannels(2);w.setsampwidth(2);w.setframerate(R);w.writeframes((m*32767).astype('<i2').tobytes())
# Master para redes sociais: cerca de -14 LUFS, pico até -1 dB.
import os, subprocess
subprocess.run(['ffmpeg','-v','error','-y','-i','public/palavra-amanha.wav','-af','volume=2dB,aresample=192000,alimiter=limit=0.82:level=0,aresample=48000','-c:a','pcm_s16le','public/tmp.wav'],check=True)
os.replace('public/tmp.wav','public/palavra-amanha.wav')
