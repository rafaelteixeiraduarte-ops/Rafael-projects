# Trilha original do story PalavraPerdao.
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
# dó menor no começo; mi bemol maior quando a ponte se forma.
pad(0,4.8,[48,55,60,63],.045); pad(3.4,5.0,[44,51,56,60],.045); pad(7.2,4.6,[51,55,58,63],.045)
pad(10.4,4.6,[46,53,58,62],.045); pad(14.0,6.0,[51,58,63,67,70],.055)
for s,n in[(.2,67),(1.4,63),(2.6,60),(3.7,63),(4.7,68),(5.7,67),(6.8,70),(7.9,67),(8.9,63),(9.8,65)]: kalimba(s,n,.2)
# uma nota para cada pedra que encaixa na ponte
for i,n in enumerate([51,55,58,63,67,70,75]): kalimba((342+i*9+24)/30,n,.21)
for i,n in enumerate([70,67,72,70,75,74,70,75]): kalimba(14.4+i*.42,n,.14)
for s,n in[(18.2,63),(18.26,67),(18.32,70),(18.38,75)]: kalimba(s,n,.14,1.6)
# vento no abismo, que se acalma
r=np.convolve(rng.normal(size=N),np.ones(90)/90,'same')
soma(0,.16*r*(.6+.4*np.sin(2*np.pi*.17*t))*np.clip((13-t)/5,0,1),.5)
seco=m.copy()
for d,g in[(.13,.26),(.23,.21),(.37,.16),(.55,.11)]:
    i=int(d*R); m[i:]+=g*seco[:-i,::-1]
m*=np.clip((T-t)/.9,0,1)[:,None]; m*=.7/np.abs(m).max()
b='public/tmp-p.wav'
with wave.open(b,'wb') as w:
    w.setnchannels(2);w.setsampwidth(2);w.setframerate(R);w.writeframes((m*32767).astype('<i2').tobytes())
# master: cerca de -14 LUFS, pico até -1 dB
med=subprocess.run(['ffmpeg','-i',b,'-af','ebur128=framelog=quiet','-f','null','-'],capture_output=True,text=True).stderr
i=float([l for l in med.splitlines() if ' I:' in l][-1].split()[1])
subprocess.run(['ffmpeg','-v','error','-y','-i',b,'-af',f'volume={-13.8-i}dB,aresample=192000,alimiter=limit=0.82:level=0,aresample=48000','-c:a','pcm_s16le','public/palavra-perdao.wav'],check=True)
os.remove(b)
