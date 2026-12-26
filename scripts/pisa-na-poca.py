"""Música original "Pisa na Poça" (letra, melodia e arranjo feitos para a Galocha).
120 bpm, 30 compassos = 60 s. Gera a trilha e o tempo de cada sílaba.
Precisa de: pip install numpy scipy pyworld "setuptools<81"
Uso: python3 scripts/pisa-na-poca.py"""
import json, os, sys, wave
import numpy as np
sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),"voz"))
from cantar import cantar, para48
TOM=3  # sobe a música para uma região confortável da voz
SR=48000; B=.5; N=SR*60; out=np.zeros((N,2)); rng=np.random.default_rng(7)

# Letra: "-" separa sílabas, "_" junta duas palavras na mesma sílaba. Tempos em batidas dentro do compasso.
P6=[-.5,0,.5,1,1.5,2]; P7=P6+[2.5]; P5=[0,.5,1,1.5,2]
REF=[("Pi-sa, pi-sa, Ga-lo-cha!",[0,.5,1,1.5,2.5,3,3.5],[67,67,72,72,74,76,72]),
     ("Tchi-bum, tchi-bum, tchá!",[.5,1,1.5,2,3],[69,77,69,77,81]),
     ("Mo-lha_o pé da gen-te,",[0,.5,1,1.5,2,2.5],[79,79,76,76,74,72]),
     ("mais um pu-lo já!",P5,[74,74,76,74,72])]
FIM=REF[:3]+[("Tchau, tchau, a-té já!",[0,.75,1.25,1.5,2],[74,76,74,71,72])]
SEC=[ # (compasso inicial, nome, linhas)
 (2,"verso1",[("Cho-veu no meu quin-tal,",P6,[67,72,72,71,69,67]),("o chão vi-rou um mar!",P6,[65,69,69,72,71,69]),
              ("Cal-cei a mi-nha bo-ta",P7,[69,74,74,72,71,69,65]),("e vim a-qui pu-lar!",P6,[67,71,71,72,74,79])]),
 (6,"refrao",REF),
 (10,"verso2",[("O sa-po quer dan-çar,",P6,[67,72,72,71,69,67]),("o pa-to vem tam-bém!",P6,[65,69,69,72,71,69]),
              ("A po-ça_é bem gran-do-na,",P7,[69,74,74,72,71,69,65]),("ca-be mais al-guém!",P5,[71,71,72,74,79])]),
 (14,"refrao",REF),
 (18,"ponte",[("Ba-te_a mão as-sim:",P5,[72,72,76,74,72]),("plá, plá, plá!",[0,1,2],[None]*3),
              ("Ba-te_o pé as-sim:",P5,[69,69,72,71,69]),("tum, tum, tum!",[0,1,2],[None]*3)]),
 (22,"refrao",REF),(26,"final",FIM)]
CH={"C":(48,[64,67,72]),"F":(41,[65,69,72]),"Dm":(50,[65,69,74]),"G":(43,[62,67,71])}
HARM={"verso1":["C","F","Dm","G"],"verso2":["C","F","Dm","G"],"refrao":["C","F","C","G"],"final":["C","F","C","G"],"ponte":["C","C","F","G"]}

lines=[]
for bar,name,ls in SEC:
    for i,(txt,tm,notes) in enumerate(ls):
        syl=[]
        for w in txt.split(" "):
            ps=w.split("-")
            for j,p in enumerate(ps): syl.append(p.replace("_"," ")+(" " if j==len(ps)-1 else ""))
        assert len(syl)==len(tm)==len(notes),(txt,len(syl),len(tm),len(notes))
        lines.append({"sec":name,"syl":[{"t":s,"b":(bar+i)*4+b,"m":m} for s,b,m in zip(syl,tm,notes)]})
def add(beat,s,g=1,pan=0):
    i=int(beat*B*SR); s=s[:max(0,N-i)]
    out[i:i+len(s),0]+=s*g*(1-max(0,pan)); out[i:i+len(s),1]+=s*g*(1+min(0,pan))
tt=lambda d:np.arange(int(SR*d))/SR
hz=lambda m:440*2**((m+TOM-69)/12)
def marimba(m,d=.6):
    t=tt(d);f=hz(m);return (np.sin(2*np.pi*f*t)*np.exp(-t*6)+.3*np.sin(8*np.pi*f*t)*np.exp(-t*22))*np.minimum(1,t*500)
def flauta(m,d):
    t=tt(d);f=hz(m);v=.006*np.sin(2*np.pi*5.5*t)*np.minimum(1,t*4)
    ph=2*np.pi*f*np.cumsum(1+v)/SR
    return (np.sin(ph)+.28*np.sin(2*ph)+.1*np.sin(3*ph))*np.minimum(1,t/.025)*np.minimum(1,(d-t)/.05)
def pluck(m,d=.4):
    t=tt(d);f=hz(m);return sum(np.sin(2*np.pi*f*k*t)*np.exp(-t*(6+4*k))/k for k in range(1,6))*np.minimum(1,t*500)
def bass(m,d=.45):
    t=tt(d);f=hz(m);return (np.sin(2*np.pi*f*t)+.4*np.sin(4*np.pi*f*t)+.15*np.sin(6*np.pi*f*t))*np.exp(-t*5)*np.minimum(1,t*200)*np.minimum(1,(d-t)/.03)
def noise(d,lo,hi,dec):
    n=int(SR*d);F=np.fft.rfft(rng.standard_normal(n));q=np.fft.rfftfreq(n,1/SR);F[(q<lo)|(q>hi)]=0
    x=np.fft.irfft(F,n);return x/np.abs(x).max()*np.exp(-np.arange(n)/SR*dec)
def kick(): t=tt(.25);return np.sin(2*np.pi*(48*t+4.5*(1-np.exp(-t*28))))*np.exp(-t*14)
def drop(a,b,d): t=tt(d);return np.sin(2*np.pi*np.cumsum(a+(b-a)*t/d)/SR)*np.sin(np.pi*t/d)
def palma():
    s=noise(.18,900,5500,30); e=noise(.18,900,5500,30); k=int(.012*SR); s[k:]+=e[:-k]*.7; return s*.7
def splash(beat,g):
    add(beat,noise(.4+g,400,7000,12-8*min(1,g)),g*.55); add(beat+.1,drop(420,1100,.09),g*.3,.4)

# base por compasso
bars=[("intro","C"),("intro","G")]
for bar,name,_ in SEC: bars+=[(name,c) for c in HARM[name]]
for b,(name,c) in enumerate(bars):
    if b==29: break
    r,ch=CH[c]; full=name in("refrao","final"); k=b*4
    if name=="ponte":
        for q in range(4): add(k+q,bass(r) if q%2==0 else palma()*0,.3)
        for q in range(8): add(k+q/2,noise(.05,6000,14000,70),.07,.3)
        if b%2==0:
            for q in range(4):
                for m in ch: add(k+q+.5,pluck(m),.07,-.25)
        continue
    for q in range(4):
        add(k+q,bass(r if q%2==0 else (r+7 if r<48 else r-5)),.42)
        for m in ch: add(k+q+.5,pluck(m),.085 if not full else .1,-.3)
        if name!="intro": add(k+q,kick() if q%2==0 else palma(),(.5 if q%2==0 else .26) if full else (.32 if q%2==0 else .13))
    for q in range(8): add(k+q/2,noise(.05,6000,14000,70),(.11 if q%2 else .06) if name!="intro" else .05,.35)
    if full:
        for q,m in enumerate([ch[0],ch[1],ch[2],ch[1]]*2): add(k+q/2,marimba(m+12,.3),.055,.5)
# introdução
for b,m in [(0,72),(.5,76),(1,79),(2,77),(2.5,76),(3,74),(4,71),(4.5,74),(5,79),(6,77),(6.5,74),(7,71)]: add(b,marimba(m),.26)
# melodia cantável: flauta + marimba, uma nota por sílaba
allb=sorted(s["b"] for l in lines for s in l["syl"])
for n,l in enumerate(lines):
    for i,s in enumerate(l["syl"]):
        if s["m"] is None: continue
        nx=min([x for x in allb if x>s["b"]] or [s["b"]+2]); d=min(1.0,nx-s["b"])*B*.93
        if s["b"]==118: continue
        add(s["b"],flauta(s["m"],d),.04); add(s["b"],marimba(s["m"]),.1)
        if l["sec"]in("refrao","final"):
            c=bars[int(s["b"]//4)][1]; low=[x+o for x in CH[c][1] for o in(-12,0,12) if x+o<=s["m"]-3]
            add(s["b"],flauta(max(low),d),.05,.4)
# ponte: a criança imita
for q in (0,1,2):
    add(19*4+q,palma(),.6); add(21*4+q,kick(),.8); splash(21*4+q,.35)
for q in np.arange(3,4,.125): add(21*4+q,noise(.07,900,5000,40),.08+.2*(q-3))
for bar in (6,14,22,26):
    add(bar*4,noise(1.3,5000,15000,4),.2)
    for q in (0,1): splash(bar*4+q,.22)
    for q in (5,6,7): splash(bar*4+q,.4 if q==7 else .26)
    splash(bar*4+14,.45)
# final
for m in (36,48,60,64,67,72,76): add(118,marimba(m,1.0),.2)
add(118,kick(),.7); add(118,noise(1,5000,15000,4),.2)
for i,m in enumerate((79,84,88)): add(118.5+i*.25,marimba(m,.6),.2)
# chuva da introdução e primeiro verso
n=12*SR; r=noise(12,1500,9000,0); env=np.interp(np.arange(n)/SR,[0,.3,9.5,12],[0,1,1,0])
out[:n]+=(r*env*.05)[:,None]
# vozes: Galocha na frente; sapo (grave) e pato (agudo) entram nos refrões depois que chegam
voz,alvo=cantar(lines,B,TOM-12)
coro=[l for l in lines if l["sec"] in("refrao","final") and l["syl"][0]["b"]>=56]
sapo,_=cantar(coro,B,TOM-12,formante=.86,oitava=-1); pato,_=cantar(coro,B,TOM-12,formante=1.32)
np.save("/tmp/galocha-voz.npy",voz) if os.environ.get("CONFERIR") else None
json.dump([[float(x) for x in a] for a in alvo],open("/tmp/galocha-alvo.json","w")) if os.environ.get("CONFERIR") else None
voz,sapo,pato=[para48(v)[:N] for v in (voz,sapo,pato)]
def eco(v,ms): d=int(ms*SR/1000); y=np.zeros(N); y[d:]=v[:-d]; return y
rms=np.sqrt(np.convolve(voz**2,np.ones(2400)/2400,"same")); duck=1-.38*np.clip(rms/.12,0,1)
k=np.ones(4800)/4800; duck=np.convolve(duck,k,"same")
mus=np.tanh(out*.9)*.78*duck[:,None]
out=mus+(voz*1.0)[:,None]
out[:,0]+=eco(voz,31)*.1+eco(voz,83)*.06+sapo*.34+pato*.1; out[:,1]+=eco(voz,43)*.1+eco(voz,97)*.06+pato*.3+sapo*.12
# abertura da boca, quadro a quadro, medida na própria voz
q=np.sqrt(np.mean(np.pad(voz,(0,1600))[:1800*1600].reshape(1800,1600)**2,1)); q=np.clip(q/np.percentile(q[q>.02],85),0,1)
json.dump({"lines":[{"sec":l["sec"],"syl":[{"t":s["t"],"b":s["b"]} for s in l["syl"]]} for l in lines],
           "boca":[round(float(x),2) for x in q]},
          open("src/compositions/galocha/musica.json","w"),ensure_ascii=False)

print("voz/música dB",20*np.log10(np.sqrt((voz[rms>.05]**2).mean())/np.sqrt((mus[rms>.05]**2).mean())))
out=np.tanh(out*1.3); out*=.8/np.abs(out).max(); out[-int(.15*SR):]*=np.linspace(1,0,int(.15*SR))[:,None]
with wave.open("public/pisa-na-poca.wav","wb") as w:
    w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((out*32767).astype("<i2").tobytes())
