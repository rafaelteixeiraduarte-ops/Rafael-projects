"""Trilha própria do Reels do aplicativo: 120 batidas por minuto, com sons de toque nas trocas."""
import numpy as np, wave, os
sr=44100;B=.5;T=1305/30;n=int(sr*T);x=np.zeros(n);rng=np.random.default_rng(7)
def poe(t,s,g=1):
    i=int(t*sr);s=s[:max(0,n-i)];x[i:i+len(s)]+=s*g
tt=lambda d:np.arange(int(sr*d))/sr
def bumbo():t=tt(.28);return np.sin(2*np.pi*(48*t+9*(1-np.exp(-t*28))))*np.exp(-t*11)
def chimbal(d=.05):t=tt(d);s=rng.standard_normal(len(t));return np.diff(s,prepend=0)*np.exp(-t*75)
def palma():t=tt(.18);s=np.diff(rng.standard_normal(len(t)),prepend=0);return s*np.exp(-t*24)
def corda(f,d=.5):t=tt(d);return sum(np.sin(2*np.pi*f*k*t)/k**1.6 for k in(1,2,3,4))*np.exp(-t*7)
def baixo(f,d=.4):t=tt(d);return np.tanh(1.6*np.sin(2*np.pi*f*t))*np.minimum(1,t*200)*np.exp(-t*4)
AC=[(57,[57,60,64,69]),(53,[53,57,60,65]),(48,[55,60,64,67]),(55,[55,59,62,67])];hz=lambda m:440*2**((m-69)/12)
fim=38.0
for b in range(int(fim/B)):
    t=b*B;r,ac=AC[(b//4)%4]
    if b>=1:poe(t,bumbo(),.55)
    if b%2:poe(t,palma(),.10)
    for k in(0,.5):poe(t+k*B,chimbal(),.045 if k else .025)
    poe(t,baixo(hz(r-12)),.22)
    if b%4==3:poe(t+B/2,baixo(hz(r-5)),.16)
    for k,i in enumerate([0,2,1,3]):poe(t+k*B/4,corda(hz(ac[i]+12)),.07 if b>=7 else .05)
for m in[57,60,64,69]:poe(fim,corda(hz(m+12),1.4),.12)
poe(fim,bumbo(),.5)
def toque():t=tt(.09);return np.sin(2*np.pi*(1300-2500*t)*t)*np.exp(-t*50)
def nota(f):t=tt(.35);return(np.sin(2*np.pi*f*t)+.4*np.sin(4*np.pi*f*t))*np.exp(-t*9)
for q in(520,646,943,962,980):poe(q/30,toque(),.4)
poe(660/30,nota(233),.22);poe(660/30+.11,nota(196),.22)
for i,m in enumerate((72,76,79,84)):poe(126/30+i*.07,nota(hz(m)),.13)
for i in range(8):poe((18+i*10)/30,toque(),.16)
x/=np.max(np.abs(x));x=np.tanh(x*1.7);x*=.9/np.max(np.abs(x));x[-int(.25*sr):]*=np.linspace(1,0,int(.25*sr))
p=os.path.join(os.path.dirname(__file__),'../public/vespera/app-trilha.wav')
w=wave.open(p,'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(sr);w.writeframes((x*32767).astype('<i2').tobytes())
