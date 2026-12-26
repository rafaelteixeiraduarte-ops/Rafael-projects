import os; os.environ['TEMPO']='30'
from som_palavra import *
# trilha original (não é a música do Panda): chuva, caminhonete, e depois do abraço (17,7 s) violão e baixo em ré maior.
def viola(s,n,v=.12,d=1.6,pan=.45):
    k=np.arange(int(d*R))/R; f=hz(n); x=sum(np.sin(2*np.pi*f*h*k*(1+.0004*h*h))*np.exp(-k*(2.2+1.5*h))/h for h in range(1,8))
    soma(s,v*x*np.minimum(k/.002,1),pan)
ch=np.clip((18.4-t)/2.2,0,1)
ruido(3,.045,ch); ruido(38,.14,ch*(.7+.3*np.sin(2*np.pi*.21*t)))
k=np.clip((t-4.6)/2.6,0,1)*np.clip((9.7-t)/.5,0,1)
m[:,0]+=.06*k*np.sin(2*np.pi*46*t+1.5*np.sin(2*np.pi*11*t)); m[:,1]+=.05*k*np.sin(2*np.pi*46*t+1.5*np.sin(2*np.pi*11*t))
clique(9.75,120,.4,.14,.3); clique(9.8,75,.4,.18,.3)
for i in range(9): clique(10.3+i*.43,170,.13,.06,.35+.03*i)
P=2/3
lento=[(0,[50,57,62,65]),(4,[46,53,58,62]),(8,[43,50,58,62]),(12,[45,52,57,61])]
for s,a in lento:
    pad(s,5,a,.028)
    for i,n in enumerate([a[0],a[2],a[3],a[1]+12,a[3],a[2]]): viola(s+.25+i*P,n+ (12 if i else 0),.13)
ac=[[50,57,62,66],[47,54,59,62],[43,50,59,62],[45,52,57,61]]
for c in range(4):
    s=17.72+c*4*P; a=ac[c%4]; pad(s,4*P+1.2,a,.036)
    for b in range(4):
        x=s+b*P; viola(x,a[0] if b%2==0 else a[0]+7,.24,1.2,.5)
        for q,n in enumerate(a[1:]): viola(x+P/2+q*.012,n+12,.085,1,.58)
        clique(x+P/2,240,.09,.08,.5)
for i,n in enumerate([78,81,86,85,83,78,81,83,79,83,86,83,81,85,88]): viola(17.72+i*P,n,.15,2,.4)
for q,n in enumerate([50,57,62,66,74]): viola(28.45+q*.04,n,.18,1.5)
salva('musica-seguro')
