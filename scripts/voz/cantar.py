"""Transforma a fala (falas.wav) no canto da Galocha: encaixa cada vogal na batida e afina na melodia.
Precisa de: pip install pyworld scipy numpy "setuptools<81""""
import os, re, sys, wave
import numpy as np, pyworld as pw
from scipy.signal import butter, sosfiltfilt, resample_poly
sys.path.insert(0, os.path.dirname(__file__))
from tempos import LINHAS
AQUI=os.path.dirname(os.path.abspath(__file__)); FS=44100; HOP=.005
VOG="aeiouáéíóúãõâêô"
so=lambda s:re.sub(r"[^a-zà-ú]","",s.lower())

def ler():
    with wave.open(f"{AQUI}/falas.wav") as w: return np.frombuffer(w.readframes(w.getnframes()),"<i2")/32768
X=ler()
env=lambda x,n:np.sqrt(np.convolve(x**2,np.hanning(n)/np.hanning(n).sum(),"same"))
E=env(X,int(.02*FS)); V=env(sosfiltfilt(butter(4,[250,3000],"band",fs=FS,output="sos"),X),int(.03*FS))
at=lambda e,t:e[np.clip((np.asarray(t)*FS).astype(int),0,len(e)-1)]

# início e fim reais de cada frase, medidos pelos silêncios (ffmpeg silencedetect)
FRASES=[(.318,1.769),(2.093,3.319),(3.684,5.064),(5.351,6.436),(6.954,8.602),(8.928,10.607),(11.118,12.341),(12.627,13.828),
        (14.149,15.58),(16.271,17.599),(17.834,19.593),(19.979,21.028),(21.45,22.636),(23.044,24.27),(24.654,25.753),(26.042,27.357),(27.679,29.22)]

# acertos manuais (frase, sílaba): início da vogal, onde o pico de energia engana
ACERTO={(5,0):9.04,(5,2):9.70,(16,2):28.58,(16,3):28.76}

def nucleos(k,silabas):
    """tempo de início da vogal de cada sílaba, casado com os picos de energia"""
    ini,fim=FRASES[k]; L=LINHAS[k]; t0,t1=L[0][1],L[-1][2]
    m=lambda t:ini+(t-t0)/(t1-t0)*(fim-ini)
    # posição esperada pela letra, dentro da palavra
    letras=[(c,a+(b-a)*(i+.5)/len(so(w))) for w,a,b in L for i,c in enumerate(so(w))]
    esp=[];p=0
    for s in silabas:
        n=len(so(s)); bl=letras[p:p+n]; p+=n
        assert "".join(c for c,_ in bl)==so(s),(s,bl)
        vs=[t for c,t in bl if c in VOG]; esp.append(m(vs[0] if len(vs)<2 or bl[0][0] not in "qg" else vs[-1]))
    assert p==len(letras)
    g=np.arange(ini,fim,.005); e=np.log(at(V,g)+1e-3); e-=e.max()
    # DP: um pico por sílaba, forte, perto do esperado e com pelo menos 70 ms entre eles
    esp=np.array(esp); N=len(g); C=-np.inf*np.ones((len(esp),N)); B=np.zeros((len(esp),N),int); gap=14
    for i,x in enumerate(esp):
        s=e*.9-((g-x)/.07)**2*.5
        if i==0: C[0]=s; continue
        best=-np.inf;bj=0
        for j in range(gap,N):
            if C[i-1,j-gap]>best: best=C[i-1,j-gap];bj=j-gap
            C[i,j]=best+s[j];B[i,j]=bj
    j=int(np.argmax(C[-1])); pk=[j]
    for i in range(len(esp)-1,0,-1): j=B[i,j];pk.append(j)
    pk=pk[::-1]; ev=at(V,g); on=[]; con=[]
    for i,j in enumerate(pk):
        lo=pk[i-1] if i else 0; v=lo+int(np.argmin(ev[lo:j+1])); lim=ev[v]+.55*(ev[j]-ev[v])
        q=j
        while q>max(v,j-24) and ev[q]>lim: q-=1
        on.append(ACERTO.get((k,i),g[q])); con.append(min(g[v],on[-1]-.02) if i else ini)
    return ini,fim,con,on

F0,TT=pw.harvest(X,FS,f0_floor=110,f0_ceil=600,frame_period=HOP*1000)
F0=pw.stonemask(X,F0,TT,FS); SP=pw.cheaptrick(X,F0,TT,FS); AP=pw.d4c(X,F0,TT,FS)
NB=SP.shape[1]

def quadro(M,p):
    i=np.clip(p.astype(int),0,len(M)-2); a=(p-i)[:,None]
    return M[i]*(1-a)+M[i+1]*a

def cantar(linhas,B,transp,formante=1.12,oitava=0,total=60.):
    """linhas: [{syl:[{t,b,m}]}]. Devolve a voz cantada (44,1 kHz) e as notas pedidas para conferência."""
    chaves=["".join(so(w) for w,_,_ in l) for l in LINHAS]; out=np.zeros(int(total*FS)+FS); alvo=[]
    todas=sorted(s["b"] for l in linhas for s in l["syl"])
    for l in linhas:
        k=chaves.index("".join(so(s["t"]) for s in l["syl"]))
        ini,fim,con,on=nucleos(k,[s["t"] for s in l["syl"]]); T=[s["b"]*B for s in l["syl"]]
        src=[ini];tgt=[T[0]-min(.16,on[0]-ini)-1e-3]
        for i in range(len(T)):
            src.append(on[i]);tgt.append(T[i])
            if i+1<len(T):
                gapo=T[i+1]-T[i]; dur=con[i+1]-on[i]; c=min(max(.03,on[i+1]-con[i+1]),.14,.45*gapo)
                fimv=T[i+1]-c
                if gapo>.6 and fimv-T[i]>max(.3,dur*2.2):       # nota curta seguida de respiro
                    fimv=T[i]+max(.3,dur*2.2)
                    src.append(con[i+1]);tgt.append(fimv); src.append(con[i+1]+1e-3);tgt.append(T[i+1]-c); continue
                src.append(con[i+1]+1e-3);tgt.append(fimv)
        prox=min([x*B for x in todas if x*B>T[-1]+1e-6] or [T[-1]+1.2])
        src.append(fim);tgt.append(min(T[-1]+max(.34,min(.8,(fim-on[-1])*1.7)),prox-.06))
        src=np.array(src);tgt=np.maximum.accumulate(np.array(tgt)+np.arange(len(tgt))*1e-6)
        t=np.arange(tgt[0],tgt[-1],HOP); p=np.interp(t,tgt,src)/HOP
        voz=F0[np.clip(np.round(p).astype(int),0,len(F0)-1)]; vv=voz>0
        nota=np.array([s["m"] if s["m"] else np.nan for s in l["syl"]],float)
        idx=np.clip(np.searchsorted(np.array(T)-.03,t,"right")-1,0,len(T)-1)
        if np.isnan(nota[0]): f=voz*1.3*2**(oitava)
        else:
            n=nota[idx]+transp+12*oitava; z=np.exp(-HOP/.018); s=n.copy(); s[0]-=1
            for i in range(1,len(s)): s[i]=s[i-1]*z+n[i]*(1-z)
            d=t-np.array(T)[idx]; s=s+np.sin(2*np.pi*5.6*t)*.28*np.clip((d-.2)/.15,0,1)
            f=440*2**((s-69)/12)
        f=np.where(vv,f,0.)
        ax=np.clip(np.arange(NB)/formante,0,NB-1)
        def forma(M):
            Q=quadro(M,p); i=ax.astype(int); a=ax-i; return Q[:,i]*(1-a)+Q[:,np.minimum(i+1,NB-1)]*a
        y=pw.synthesize(f.copy(),np.ascontiguousarray(np.exp(forma(np.log(SP+1e-16)))),np.ascontiguousarray(np.clip(forma(AP),0,1)),FS,HOP*1000)
        r=np.sqrt(np.mean(y[np.abs(y)>.01]**2)) if (np.abs(y)>.01).any() else 1
        y*=.16/r; n=int(.008*FS); y[:n]*=np.linspace(0,1,n); y[-3*n:]*=np.linspace(1,0,3*n)
        i=int(t[0]*FS)
        if i<0: y=y[-i:];i=0
        out[i:i+len(y)]+=y[:len(out)-i]
        if not np.isnan(nota[0]): alvo+=[(T[i],nota[i]+transp+12*oitava,(T[i+1] if i+1<len(T) else tgt[-1])) for i in range(len(T))]
    y=sosfiltfilt(butter(2,130 if oitava==0 else 80,"high",fs=FS,output="sos"),out[:int(total*FS)])
    return y,alvo

def para48(y): return resample_poly(y,160,147)
