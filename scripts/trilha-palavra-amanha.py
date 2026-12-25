# Gera a trilha original do story PalavraAmanha (sem direitos autorais de terceiros).
import wave
import numpy as np
R=44100; T=16; N=R*T; t=np.arange(N)/R; rng=np.random.default_rng(7)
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
# Noite em lá menor; depois que o peso cai (7,9 s), dó maior aberto.
pad(0,4.6,[45,52,60],.05); pad(3.4,5.2,[41,53,57,60],.05)
pad(7.7,4.6,[48,55,64,67],.055); pad(11.2,4.8,[41,53,60,69],.05); pad(13.0,3.0,[48,55,64,72],.05)
for s,n in[(.2,69),(1.2,64),(2.2,72),(3.6,65),(4.4,69),(5.2,72),(6.2,71)]: nota(s,n,.13)
for i,n in enumerate([60,64,67,72,76,79,76,72,  65,69,72,77,76,72]): nota(8.6+i*.42,n,.13)
for s,n in[(14.3,67),(14.3,72),(14.3,76)]: nota(s,n,.12,1.7)
def baque(s,v):
    k=np.arange(int(.5*R))/R; soma(s,v*np.sin(2*np.pi*(52*k+5*(1-np.exp(-k*28))))*np.exp(-k*10))
    r=np.convolve(rng.normal(size=len(k)),np.ones(60)/60,'same'); soma(s,v*.9*r*np.exp(-k*18))
baque(8.3,.5)
k=np.arange(int(1.4*R))/R; r=np.convolve(rng.normal(size=len(k)),np.ones(200)/200,'same')
soma(8.5,.5*r*np.exp(-k*2)*(.6+.4*np.sin(2*np.pi*6*k)),.25)
for s,f,p in[(9.6,3300,.8),(9.8,3700,.8),(11.5,2900,.2),(11.68,3300,.2),(11.86,3000,.2),(13.7,3500,.75),(13.9,3900,.75)]:
    k=np.arange(int(.13*R))/R; soma(s,.018*np.sin(2*np.pi*(f*k+1800*k*k))*np.sin(np.pi*k/.13)**2,p)
seco=m.copy()
for d,g in[(.11,.25),(.19,.2),(.31,.16),(.47,.1)]:
    i=int(d*R); m[i:]+=g*seco[:-i,::-1]
m*=np.clip((T-t)/1.0,0,1)[:,None]; m*=.7/np.abs(m).max()
with wave.open('public/palavra-amanha.wav','wb') as w:
    w.setnchannels(2);w.setsampwidth(2);w.setframerate(R);w.writeframes((m*32767).astype('<i2').tobytes())
