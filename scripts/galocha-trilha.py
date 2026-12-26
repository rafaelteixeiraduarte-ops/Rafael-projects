"""Trilha original da Galocha, feita por síntese. 120 bpm. Uso: python3 scripts/galocha-trilha.py"""
import numpy as np, wave
SR=48000; T=11.5; N=int(SR*T); out=np.zeros(N); rng=np.random.default_rng(4)
def add(t,s,g=1):
    i=int(t*SR); s=s[:max(0,N-i)]; out[i:i+len(s)]+=s*g
def tt(d): return np.arange(int(SR*d))/SR
hz=lambda m:440*2**((m-69)/12)
def marimba(m,d=.5):
    t=tt(d);f=hz(m);return (np.sin(2*np.pi*f*t)*np.exp(-t*7)+.35*np.sin(2*np.pi*4*f*t)*np.exp(-t*22))*np.minimum(1,t*600)
def pluck(m,d=.35):
    t=tt(d);f=hz(m);return sum(np.sin(2*np.pi*f*k*t)*np.exp(-t*(6+4*k))/k for k in range(1,6))*np.minimum(1,t*500)
def bass(m):
    t=tt(.4);f=hz(m);return (np.sin(2*np.pi*f*t)+.3*np.sin(4*np.pi*f*t))*np.exp(-t*6)*np.minimum(1,t*200)
def noise(d,lo,hi,dec):
    n=int(SR*d);F=np.fft.rfft(rng.standard_normal(n));q=np.fft.rfftfreq(n,1/SR);F[(q<lo)|(q>hi)]=0
    x=np.fft.irfft(F,n);return x/np.abs(x).max()*np.exp(-tt(d)[:n]*dec)
def kick():
    t=tt(.25);return np.sin(2*np.pi*(48*t+9*(1-np.exp(-t*28))/2))*np.exp(-t*14)
def drop(f0,f1,d):
    t=tt(d);f=f0+(f1-f0)*t/d;return np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*t/d)
B=.5
chords=[(48,[64,67,72]),(53,[65,69,72]),(48,[64,67,72]),(55,[62,67,71])]
for b in range(16):
    r,c=chords[(b//4)%4]
    add(b*B,kick() if b%2==0 else noise(.15,900,5000,28),.5 if b%2==0 else .3)
    add(b*B,bass(r-12 if b%2==0 else r-5),.4)
    for m in c: add(b*B+B/2,pluck(m),.085)
    for k in range(2): add(b*B+k*B/2,noise(.06,6000,14000,60),.09)
# melodia (batida, nota)
mel=[(0,67),(1,69),(2,72),(3,76),(3.5,74),(4,72),(5,69),(5.5,72),(6,77),(7,76),(7.5,74),
     (8,76),(8.5,76),(9,79),(10,76),(10.5,74),(11,72),(12,74),(12.5,76),(13,74),(14,71),(14.5,74),(15,79)]
for b,m in mel: add(b*B,marimba(m),.3); add(b*B,marimba(m+12,.3),.06)
for i in range(8): add(8+i*.0625,noise(.08,900,5000,35),.08+.03*i)   # rufo
add(8.5,drop(260,900,.45),.2)                                          # salto
for m in (48,64,67,72,76): add(9.5,marimba(m,1.6),.24); add(10.5,marimba(m,.9),.0)
for i,m in enumerate((72,76,79,84)): add(9.75+i*.125,marimba(m,.9),.26)
for f,g in ((45,.16),(60,.26),(195,.24),(210,.24),(225,.24),(240,.24),(285,.6)):
    big=f==285
    add(f/30,noise(.9 if big else .35,400,7000,5 if big else 13),g)
    add(f/30+.05,drop(420,1100,.09),g*.5)
out=np.tanh(out*1.15); out*=.8/np.abs(out).max(); n=int(.5*SR); out[-n:]*=np.linspace(1,0,n)
with wave.open("public/galocha-trilha.wav","wb") as w:
    w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((out*32767).astype("<i2").tobytes())
