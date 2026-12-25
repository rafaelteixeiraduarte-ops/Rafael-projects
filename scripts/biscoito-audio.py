"""Gera public/biscoito/trilha.wav (música e efeitos originais, sem direitos de terceiros).
Os tempos seguem as cenas de BiscoitoMaizena.tsx (30 quadros/s, 120 bpm)."""
import numpy as np, wave
SR=44100; D=37.0; N=int(SR*D); rng=np.random.default_rng(7)
mus=np.zeros(N+SR*3); fx=np.zeros(N+SR*3)
def add(b,t,s,g=1.0):
    i=int(t*SR); s=s[:max(0,len(b)-i)]; b[i:i+len(s)]+=s*g
def env(n,a,d): t=np.arange(n)/SR; return np.minimum(t/a,1)*np.exp(-t/d)
cache={}
def pluck(m,dur=1.1):
    if m in cache: return cache[m]
    f=440*2**((m-69)/12); p=int(SR/f); n=int(SR*dur)
    x=rng.uniform(-1,1,p); x=(x+np.roll(x,1)+np.roll(x,2))/3; o=np.zeros(n)
    for i in range(0,n,p):
        k=min(p,n-i); o[i:i+k]=x[:k]; x=.5*(x+np.roll(x,1))*.992
    o*=np.minimum(np.arange(n)[::-1]/2000,1); cache[m]=o; return o
def tone(f,dur,d,a=.004):
    n=int(SR*dur); t=np.arange(n)/SR; return np.sin(2*np.pi*f*t)*env(n,a,d)
def sweep(f0,f1,dur,d):
    n=int(SR*dur); f=np.linspace(f0,f1,n); return np.sin(2*np.pi*np.cumsum(f)/SR)*env(n,.003,d)
def noise(dur,d,w=1,a=.002):
    n=int(SR*dur); x=np.convolve(rng.normal(0,1,n),np.ones(w)/w,'same'); return x*env(n,a,d)
# música: C Am F G, um compasso (2 s) por acorde
ch=[[60,64,67,72],[57,64,69,72],[57,60,65,69],[59,62,67,74]]; bass=[36,33,41,43]
mel=[76,None,79,76,None,74,72,None, 72,None,76,72,None,71,69,None, 69,None,72,77,None,76,74,None, 74,None,71,74,None,79,77,None]
for b in range(18):
    c=ch[b%4]; t0=b*2.0
    for s,g in [(0,.8),(1.5,.5),(2,.7),(3,.6),(3.5,.4)]:
        for j,m in enumerate(c): add(mus,t0+s*.5+j*.012,pluck(m),.16*g)
    for s in (0,2): add(mus,t0+s*.5,tone(440*2**((bass[b%4]+12-69)/12),.6,.25),.3)
    if b>=1:
        for e in range(4): add(mus,t0+e*.5+.25,noise(.08,.02),.035)
        for s in (1,3): add(mus,t0+s*.5,noise(.15,.035,3),.09)
        for i in range(8):
            m=mel[(b%4)*8+i]
            if m: add(mus,t0+i*.25,tone(440*2**((m-69)/12),.5,.16)+.3*tone(880*2**((m-69)/12),.5,.06),.13)
for m in ch[0]+[84]: add(mus,36.0,pluck(m),.2)
f=lambda n:n/30
# mordida
for k in range(6): add(fx,f(36)+k*.022+rng.uniform(0,.01),noise(.07,.015,2),.5)
for i in range(6): add(fx,f(90+i*22+4),sweep(380+i*50,760+i*90,.16,.05),.32)
def plop(n,g=.35): add(fx,f(n),sweep(520,150,.2,.06),g)
def stir(a,b):
    for n in range(a,b,15): add(fx,f(n),noise(.35,.12,14,.1),.5)
plop(278);plop(284);plop(290);add(fx,f(298),noise(.5,.2,2,.05),.09);stir(315,378)
plop(404,.5);plop(422,.25);add(fx,f(434),noise(.25,.1,1,.03),.06);stir(446,500)
for n in (518,538,558): add(fx,f(n),noise(.4,.12,20,.02),.7)
stir(525,590);plop(606,.5)
for i in range(12): add(fx,f(646+i*4),sweep(420+i*25,700+i*30,.1,.03),.22)
for i in range(4): add(fx,f(708+i*15),sweep(200,90,.18,.06),.5)
add(fx,f(780),noise(.7,.25,30,.15),.6)
for i in range(10): add(fx,f(795+i*7.5),noise(.03,.006),.12)
for h,g in ((1,.4),(2.76,.18),(5.4,.07)): add(fx,f(876),tone(1568*h,1.6,.5/h**.5),g)
add(fx,f(921),noise(.4,.12,20,.1),.5)
for i in range(7): add(fx,f(1024+i*4),sweep(300+i*40,560+i*50,.12,.04),.22)
x=mus[:N]*.8+fx[:N]; x[-int(.6*SR):]*=np.linspace(1,0,int(.6*SR))
x=np.tanh(x/np.abs(x).max()*1.6)*.8
w=wave.open('public/biscoito/trilha.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
w.writeframes((x*32767).astype('<i2').tobytes()); w.close()
