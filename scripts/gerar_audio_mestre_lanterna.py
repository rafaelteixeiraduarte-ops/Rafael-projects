"""Trilha e efeitos do vídeo MestreLanterna (20 s). Tudo sintetizado, sem direitos de terceiros."""
import numpy as np, wave
SR=44100; N=SR*20; t=np.arange(N)/SR; mix=np.zeros(N); rng=np.random.default_rng(7)
def put(s,at,g=1.):
    i=int(at*SR); s=s[:max(0,N-i)]; mix[i:i+len(s)]+=s*g
def tom(f,d,dec=6,h=(1,.3,.12)):
    x=np.arange(int(d*SR))/SR; return sum(a*np.sin(2*np.pi*f*(k+1)*x) for k,a in enumerate(h))*np.exp(-dec*x)*np.minimum(1,x*200)
def midi(n): return 440*2**((n-69)/12)
def ruido(d): return rng.uniform(-1,1,int(d*SR))
def abafa(s,k): return np.convolve(s,np.ones(k)/k,'same')
def bumbo():
    x=np.arange(int(.22*SR))/SR; return np.sin(2*np.pi*(50*x+18*(1-np.exp(-28*x))/2))*np.exp(-14*x)
def palma():
    x=np.arange(int(.14*SR))/SR; n=ruido(.14)[:len(x)]; return (n-abafa(n,9))*np.exp(-28*x)
def chimbal():
    n=ruido(.05); return (n-abafa(n,4))*np.exp(-90*np.arange(len(n))/SR)
# 1) som abafado saindo da TV (0 a 3,5 s)
mel=[72,76,79,76,81,79,76,72,74,77,81,77,79,76]
tv=np.zeros(int(3.5*SR))
for i,n in enumerate(mel):
    s=tom(midi(n),.4,7); a=int(i*.25*SR); s=s[:len(tv)-a]; tv[a:a+len(s)]+=s
    if i%2==0: b=bumbo(); b=b[:len(tv)-a]; tv[a:a+len(b)]+=b*.8
put(abafa(tv,24),0,.5)
# 2) base: discreta no teste, cheia no fim
acordes=[(48,[60,64,67]),(45,[57,60,64]),(41,[57,60,65]),(43,[59,62,67])]
for b in range(7,40):
    at=b*.5; forte=at>=12; g=1 if forte else .55
    baixo,ac=acordes[((b-8)//4)%4]
    put(bumbo(),at,.75*g) if (forte or b%2==0) else None
    if b%2==1: put(palma(),at,.32*g)
    put(chimbal(),at+.25,.12*g)
    put(tom(midi(baixo),.42,5,(1,.5,.2)),at,.34*g); put(tom(midi(baixo+12),.2,9),at+.25,.16*g)
    for n in ac: put(tom(midi(n),.25,11),at+.25,.10*g)
    if forte:
        for k,n in enumerate([ac[0]+12,ac[2]+12]): put(tom(midi(n),.35,9,(1,0,.25)),at+k*.25,.17)
# 3) efeitos
for at in (3.5,12,16): 
    n=ruido(.2); put(n*np.linspace(1,.3,len(n)),at-.07,.2)          # chiado da troca de canal
def clique(at,g=.6): put(tom(2100,.04,120)+ruido(.04)[:int(.04*SR)]*.3,at,g)
clique(4.3); clique(6.6)
for k,n in enumerate([76,81,88]): put(tom(midi(n),.7,5),8.9+k*.09,.26)   # apareceu a imagem
for k in range(4): put(tom(midi(72+[0,4,7,12][k]),.5,6),14+k*.1,.24)       # luz acende
x=np.arange(int(.35*SR))/SR; put(np.sin(2*np.pi*(300*x+1400*x*x))*np.exp(-5*x),16.05,.22)
for k,n in enumerate([72,76,79,84]): put(tom(midi(n),1.1,3),19+k*.02,.13)
mix[-int(.4*SR):]*=np.linspace(1,0,int(.4*SR))
mix=np.tanh(mix*1.15); mix*=.85/np.abs(mix).max()
w=wave.open('public/mestre/lanterna.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix*32767).astype('<i2').tobytes()); w.close()
