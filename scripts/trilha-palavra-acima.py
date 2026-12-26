from som_palavra import *
# batida original de rap, só para o vídeo não ficar mudo (a música do dono entra no Instagram).
P=60/84
def grave(s,n,v=.5,d=.75):
    k=np.arange(int(d*R))/R; f=hz(n)*(1+2.2*np.exp(-k*38))
    soma(s,v*np.sin(2*np.pi*np.cumsum(f)/R)*np.exp(-k*3.2)*np.minimum((d-k)/.05,1))
def batida(s,v,q,larg,pan=.5):
    k=np.arange(int(.2*R))/R; x=rng.normal(size=len(k)); x=np.diff(x,prepend=0) if larg else x
    soma(s,v*x*np.exp(-k*q),pan)
baixo=[33,29,36,31]
for c in range(7):
    s=c*4*P; n=baixo[c%4]
    if s>18.4: break
    pad(s,4*P+1.2,[n+24,n+31,n+36,n+(39 if n==33 else 40)],.03 if c<4 else .045)
    for b in(0,1.5,2.5): grave(s+b*P,n,.42 if c else .3)
    for b in(1,3):
        if s+b*P<18.6: batida(s+b*P,.12,26,False)
    for h in range(8):
        if s+h*P/2<18.6: batida(s+h*P/2,.05 if h%2 else .035,90,True,.35+.3*(h%2))
mel=[69,72,76,74,72,69,67,72]
for i in range(24):
    s=i*P
    if s<18: nota(s+.01,mel[i%8]+(12 if i>=16 else 0),.09,1.2)
ruido(6,.12,np.clip((t-10.6)/.86,0,1)*(t<11.47),.5)
for n in(69,72,76,81): nota(11.47,n,.12,2.5)
for n in(57,64,69,72): nota(18.55,n,.13,1.4)
salva('palavra-acima')
