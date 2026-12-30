"""Trilha e efeitos do vídeo SrCargoAnoNovo (43 s, 120 bpm), tudo sintetizado.
Melodia final: "Auld Lang Syne" (Valsa da Despedida), tradicional, domínio público."""
import numpy as np, wave
SR=44100; DUR=43; OFF=0; N=SR*DUR; rng=np.random.default_rng(27)
mix=np.zeros((N,2)); rev=np.zeros((N,2))
def put(s,t,g=1.,pan=0.,r=.15):
    i=int((t+OFF)*SR)
    if i<0: s=s[-i:]; i=0
    s=s[:max(0,N-i)]
    a=np.stack([s*np.sqrt((1-pan)/2),s*np.sqrt((1+pan)/2)],1)*g*1.414
    mix[i:i+len(s)]+=a; rev[i:i+len(s)]+=a*r
def tt(d): return np.arange(int(d*SR))/SR
def hz(n): return 440*2**((n-69)/12)
def filt(x,lo=0,hi=20000):
    X=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/SR)
    X*=1/(1+(f/hi)**6)*(1-1/(1+(f/max(lo,1))**6) if lo else 1); return np.fft.irfft(X,len(x))
def noise(d): return rng.uniform(-1,1,int(d*SR))
def saw(f,d,parts=14,bright=1.2,det=.003):
    x=tt(d); s=0
    for q in (-det,0,det):
        for k in range(1,parts):
            if f*k<9000: s=s+np.sin(2*np.pi*f*(1+q)*k*x+k*q*900)/k**bright
    return s/3
def env(n,a,r):
    e=np.ones(n); a=max(1,int(a*SR)); r=max(1,int(r*SR)); a=min(a,n); r=min(r,n)
    e[:a]*=np.linspace(0,1,a); e[-r:]*=np.linspace(1,0,r)**1.5; return e
def pad(n,d,g,t,pan=0,b=1.6):
    s=saw(hz(n),d,9,b); put(s*env(len(s),.12,.3),t,g,pan,.5)
def metal(n,d,g,t,pan=0):
    s=saw(hz(n),d,16,1.05,.004); x=tt(d); s*=np.minimum(1,x*40)*(.55+.45*np.exp(-x*5)); put(s*env(len(s),.01,.09),t,g,pan,.4)
def sino(n,g,t,pan=0,d=1.4):
    x=tt(d); f=hz(n); s=sum(a*np.sin(2*np.pi*f*m*x)*np.exp(-x*k) for m,a,k in((1,1,3),(2,.5,5),(3.01,.25,8),(4.2,.12,12))); put(s*np.minimum(1,x*500),t,g,pan,.6)
def baixo(n,d,g,t):
    s=saw(hz(n),d,7,1.5,.001)+.8*np.sin(2*np.pi*hz(n)*tt(d)); put(s*env(len(s),.005,.05)*np.exp(-tt(d)*2.2),t,g,0,0)
def bumbo(t,g=1.):
    x=tt(.35); put(np.sin(2*np.pi*(46*x+5.2*(1-np.exp(-26*x))))*np.exp(-9*x)+.15*filt(noise(.35),2000)*np.exp(-200*x),t,g,0,.03)
def caixa(t,g=1.):
    x=tt(.28); put((filt(noise(.28),900,9000)*np.exp(-17*x)+.5*np.sin(2*np.pi*190*x)*np.exp(-26*x)),t,g,.05,.35)
def chimb(t,g=1.,d=.06): put(filt(noise(d),6500)*np.exp(-tt(d)*(4/d)),t,g,.3,.05)
def prato(t,g=1.): x=tt(2.6); put(filt(noise(2.6),3500)*np.exp(-1.9*x),t,g,0,.4)
def impacto(t,g=1.):
    x=tt(2.2); put((np.sin(2*np.pi*(34*x+4*(1-np.exp(-12*x))))*np.exp(-2.2*x)+.5*filt(noise(2.2),0,700)*np.exp(-4*x)),t,g,0,.5)
def sobe(t,d,g=1.):
    x=tt(d); n=noise(d); y=filt(n,300,2500)*(1-x/d)+filt(n,2500,11000)*(x/d); put(y*(x/d)**2.4,t,g,0,.25)
def vento(t,d,g,pan=0): x=tt(d); put(filt(noise(d),250,3200)*np.sin(np.pi*x/d)**2,t,g,pan,.2)

# ---- 0-10 s: pedido chega, motor liga, "deixa com a gente" ----
for k,n in enumerate((79,84)): sino(n,.30,.06+k*.13,0,.8)
for i,t in enumerate((.03,1.4,2.9)):
    put(filt(noise(.03),2500)*np.exp(-tt(.03)*160),t,.35)
    if i: sino((79,84)[i-1],.16,t,0,.7)
x=tt(1.0); put(filt(noise(1.),80,900)*(.5+.5*np.sign(np.sin(2*np.pi*11*x)))*env(len(x),.02,.2),2.9,.35)  # arranque
for k,n in enumerate((72,76,79)): sino(n,.22,6.5+k*.05,0,.9)
def motor(t,d,f0,f1,g):
    x=tt(d); f=np.linspace(f0,f1,len(x)); ph=2*np.pi*np.cumsum(f)/SR
    s=sum(np.sin(ph*k+k)/k**.8 for k in(1,2,3,4,6,8)); s*=.75+.25*np.sin(ph/2); put(filt(s+.6*filt(noise(d),60,300),40,420)*env(len(x),.3,.5),t,g,0,.05)
motor(3.7,9.5,27,31,.13)
for c,ac in enumerate(((45,52,57,60),(41,53,57,60),(48,52,55,64),(43,50,55,59),(45,52,57,64))):
    for n,p in zip(ac,(-.4,.4,-.2,.2)): pad(n,2.2,.07,c*2,p)
for b in range(12): baixo((36,31,33)[b//4],.3,.13,4+b*.5); chimb(4+b*.5,.05)
OFF=7  # daqui em diante os tempos são os do roteiro (tempo.ts)
motor(5.85,17.4,38,64,.12)
# ---- 3-6 s: um número por batida, porta bate ----
for i in range(4):
    t=3.45+i*.5; vento(t-.42,.45,.5,(-.6,.6)[i%2]); bumbo(t,.8); impacto(t,.22); sino([69,72,76,81][i],.34,t,(-.3,.3)[i%2])
for i in range(12): baixo(33,.22,.16,3+i*.25)
impacto(5.58,.55); put(filt(noise(.2),500,4000)*np.exp(-tt(.2)*30),5.58,.8,0,.5); vento(5.6,.6,.5)
# ---- 6-14 s: estrada (lá menor -> dó) ----
AC=[(33,(57,60,64)),(29,(57,60,65)),(36,(55,60,64)),(31,(55,59,62))]
arp=[0,1,2,1,2,1,0,2]
for c in range(6):
    t0=6+c*2; r,ac=AC[(0,1,2,3,1,3)[c]]; g=.75+.05*c
    for n in ac: pad(n,2.1,.085,t0,(n%5-2)/3)
    pad(r+12,2.1,.08,t0)
    for k in range(8): baixo(r+(12 if k%4==3 else 0),.23,.25*g,t0+k*.25)
    for k in range(16):
        n=ac[arp[k%8]]+12+(12 if k%8>5 else 0); s=saw(hz(n),.2,8,1.3)*np.exp(-tt(.2)*16); put(s,t0+k*.125,.16*g,(-.5,.5)[k%2],.35)
        chimb(t0+k*.125,.13 if k%4==2 else .06)
    for b in range(4):
        bumbo(t0+b*.5,.8); 
        if b%2: caixa(t0+b*.5,.42)
    if c<4: vento(5.7+c*3,.7,.35,(-.5,.5)[c%2])
mel1=[(76,0,1.),(74,1,.5),(72,1.5,.5),(69,2,1.5),(72,3.5,.5),(79,4,1.),(76,5,.5),(74,5.5,.5),(74,6,1.),(79,7,.9),(77,8,1.),(76,9,.5),(74,9.5,.5),(74,10,1.),(79,11,.9)]
for n,t,d in mel1: metal(n-12,d,.13,6+t); sino(n,.13,6+t)
OFF=11  # a estrada ganhou mais 4 s
# ---- 14-19 s: contagem ----
for s_ in range(5):
    t=14+s_; bumbo(t,1.); impacto(t,.4); sino(81,.25,t); sino(88,.12,t); vento(t+.72,.5,.75,(-.4,.4)[s_%2])
    r=[33,33,29,29,31][s_]
    for k in range(4): baixo(r,.22,.28,t+k*.25)
    div=[4,4,8,8,16][s_]
    for k in range(div): caixa(t+k/div,(.10+.05*s_)*(.6+.4*k/div))
    for n in [(57,60,64),(57,60,64),(57,60,65),(60,65,69),(59,62,67)][s_]: pad(n+(12 if s_>2 else 0),1.05,.10+.012*s_,t,(n%5-2)/3,1.35)
sobe(15,3.85,.75)
mix[int(29.88*SR):int(30*SR)]*=.08   # um respiro antes da meia-noite
# ---- 19 s: meia-noite ----
impacto(19,1.); prato(19,.55); bumbo(19,1.)
CH={'C':(36,(60,64,67)),'G':(31,(59,62,67)),'F':(29,(60,65,69)),'Am':(33,(60,64,69))}
seq=['C','G','C','F','C','G','Am','F','C','F','G','C']
# melodia (tempo dentro do compasso de 1 s, 12 compassos, anacruse em 18.75+)
ALS=[(67,-.25,.25),(72,0,.375),(71,.375,.125),(72,.5,.25),(76,.75,.25),(74,1,.375),(72,1.375,.125),(74,1.5,.25),(76,1.75,.25),
(72,2,.375),(72,2.375,.125),(76,2.5,.25),(79,2.75,.25),(81,3,.75),(81,3.75,.25),(79,4,.375),(76,4.375,.125),(76,4.5,.25),(72,4.75,.25),
(74,5,.375),(72,5.375,.125),(74,5.5,.25),(76,5.75,.25),(72,6,.375),(69,6.375,.125),(69,6.5,.25),(67,6.75,.25),(72,7,.75),
(81,7.75,.25),(79,8,.375),(76,8.375,.125),(76,8.5,.25),(72,8.75,.25),(74,9,.5),(72,9.5,.25),(74,9.75,.25),(76,10,.5),(74,10.5,.5),(72,11,1.6)]
for n,t,d in ALS:
    if t<0: continue
    metal(n-12,d*.97,.20,19+t,-.12); metal(n,d*.97,.13,19+t,.15); sino(n+12,.13,19+t,.3)
for c,a in enumerate(seq):
    t=19+c; r,ac=CH[a]; d=1.03 if c<11 else 1.9
    for n in ac: pad(n,d,.10,t,(n%5-2)/3,1.35); pad(n+12,d,.045,t,-(n%5-2)/3,1.4)
    if c<11:
        for k in range(4): baixo(r+(12 if k%2 else 0),.23,.30,t+k*.25)
        bumbo(t,.95); bumbo(t+.5,.85); caixa(t+.5,.5)
        for k in range(8): chimb(t+k*.125,.14 if k%2 else .07)
prato(27,.35); impacto(30,.7); prato(30,.45); bumbo(30,1.); baixo(36,1.6,.35,30)
# fogos (mesmos quadros do mundo 3D)
fg=[16,24,34,48,60,72,84,98,108,120,134,146,158,170]+[186+i*13 for i in range(15)]
for i,q in enumerate(fg):
    t=19+q/30; p=rng.uniform(-.7,.7); g=.42 if q<186 else .2
    x=tt(1.3); put(filt(noise(1.3),30,420)*np.exp(-5.5*x),t+.03,g*1.5,p,.6)
    c=filt(noise(1.2),2500,9000)*(rng.random(int(1.2*SR))>.985)*3; put(c*np.exp(-3*tt(1.2)[:len(c)]),t+.3,g*.8,p,.3)
    x=tt(.6); 
    if i%2==0 and q<186: put(np.sin(2*np.pi*(900*x+900*x*x))*env(len(x),.05,.2)*.5,t-.62,.05,p,.4)
# carimbo "entregue" em 25 s, logo em 27,4 s
sino(84,.3,25.05); sino(88,.3,25.2); sino(91,.3,25.35); vento(27.1,.6,.5)
# reverberação curta
L=int(1.8*SR); ir=np.stack([rng.normal(size=L),rng.normal(size=L)],1)*np.exp(-np.arange(L)/SR*4.2)[:,None]
for c in(0,1): ir[:,c]=filt(ir[:,c],180,6500)
ir/=np.sqrt((ir**2).sum(0)); M=1<<int(np.ceil(np.log2(N+L)))
for c in(0,1): mix[:,c]+=.8*np.fft.irfft(np.fft.rfft(rev[:,c],M)*np.fft.rfft(ir[:,c],M),M)[:N]
mix[int(29.9*SR):int(29.99*SR)]*=.35
mix[-int(.9*SR):]*=np.linspace(1,0,int(.9*SR))[:,None]
mix=np.tanh(mix/np.percentile(np.abs(mix),99.6)*.9); mix*=.88/np.abs(mix).max()
w=wave.open('public/srcargo-ano-novo.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix*32767).astype('<i2').tobytes()); w.close()
