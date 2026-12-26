# Bases originais e simples para os stories feitos para músicas conhecidas. Servem só para o
# vídeo não ficar mudo: a música de verdade é colocada no Instagram.
from som_palavra import *
def tambor(s,v,f0=62,d=.4):
    k=np.arange(int(d*R))/R; f=f0*(1+1.8*np.exp(-k*32)); soma(s,v*np.sin(2*np.pi*np.cumsum(f)/R)*np.exp(-k*8))
def chiado(s,v,q=60,pan=.6):
    k=np.arange(int(.15*R))/R; soma(s,v*np.diff(rng.normal(size=len(k)),prepend=0)*np.exp(-k*q),pan)
# nome: bpm, acordes, melodia, batida (b grave, x agudo, - nada; colcheias), virada em segundos
M={
'sorte':(96,[[45,52,57,60],[43,50,55,59],[41,48,53,57],[40,47,52,56]],[69,72,71,67,69,64],'b-xbb-x-',11.0),
'pais':(80,[[43,50,55,59],[40,47,55,59],[36,48,55,64],[38,50,54,57]],[67,71,74,72,71,67],'b-x-b-xx',10.6),
'rapaz':(92,[[38,50,57,62],[36,48,55,60],[43,50,55,59],[38,50,54,62]],[74,72,69,67,69,72],'b-xxb-x-',11.3),
'seguro':(74,[[41,48,53,57],[38,50,53,57],[34,46,53,58],[36,48,52,55]],[65,69,72,70,69,65],'b--xb-x-',11.8),
'cadeira':(100,[[45,52,57,61],[42,49,57,61],[38,50,57,62],[40,52,56,59]],[69,73,76,74,73,69],'b-xb-bx-',11.4),
'trem':(88,[[36,48,55,64],[43,50,55,59],[45,52,57,60],[41,48,53,57]],[72,76,79,77,76,72],'b-x-b-x-',11.5),
'saudade':(78,[[45,52,57,60],[41,48,53,57],[36,48,55,64],[43,50,55,59]],[72,71,69,67,72,76],'b--xb--x',11.5),
'paraiso':(86,[[38,45,53,57],[34,46,53,58],[41,48,53,57],[36,48,52,55]],[65,69,67,65,62,65],'b-xbb-x-',11.5),
'sol':(104,[[43,50,55,59],[38,50,54,57],[40,47,55,59],[36,48,55,64]],[74,79,78,74,71,74],'b-xb-bx-',11.3),
'luta':(98,[[40,47,52,55],[36,48,52,55],[43,50,55,59],[38,50,54,57]],[76,79,78,74,76,71],'b-x-bbx-',12.4),
# palavras para o dia a dia
'trabalho':(94,[[41,53,57,60],[36,48,55,64],[38,50,57,62],[34,46,53,58]],[72,69,77,76,72,74],'b-x-b-x-',11.4),
'inveja':(102,[[36,52,55,60],[41,53,57,60],[43,50,55,59],[36,48,55,64]],[79,76,72,74,76,84],'b-xb-xb-',11.8),
'briga':(72,[[40,52,55,59],[36,48,55,64],[43,50,55,59],[38,50,54,57]],[71,67,66,67,71,74],'b---x---',11.7),
'fio':(82,[[45,52,57,60],[40,52,55,59],[41,53,57,60],[43,50,55,59]],[76,72,71,69,71,72],'b--x--x-',11.6),
'transito':(108,[[38,50,54,57],[43,50,55,59],[45,52,57,61],[38,50,57,62]],[78,74,69,71,74,78],'b-x-b-x-',11.6),
'sacolas':(90,[[43,50,55,59],[36,48,55,60],[40,52,55,59],[38,50,54,57]],[74,71,67,69,71,79],'b-x-b-xx',11.6),
}
for nome,(bpm,ac,mel,bat,vira) in M.items():
    m[:]=0; P=60/bpm; n=0
    for c in range(12):
        s=c*4*P
        if s>17.6: break
        a=ac[c%4]; cheio=s>=vira-2*P
        pad(s,4*P+1.1,a[1:],.045 if cheio else .032)
        nota(s,a[0],.2 if cheio else .13,1.6); nota(s+2.5*P,a[0],.12,1.1)
        for e in range(8):
            x=s+e*P/2
            if x>18.5: break
            if cheio or c>0:
                if bat[e]=='b': tambor(x,.4 if cheio else .2)
                if bat[e]=='x': chiado(x,.055 if cheio else .025)
            nota(x,a[1+e%3]+12,.055 if cheio else .035,.8)
        for i,q in enumerate((0,1.5,3)):
            if s+q*P<18.3: nota(s+q*P,mel[(c*3+i)%6]+(12 if s>15 else 0),.12 if cheio else .08,1.6)
    ruido(6,.11,np.clip((t-vira+.8)/.8,0,1)*(t<vira))
    for k in ac[0][1:]: nota(vira,k+12,.12,2.4); nota(18.6,k+12,.12,1.3)
    if nome=='sorte':
        for b in(1.13,4.47,7.93): tambor(b,.9,50,.6); chiado(b,.12,22,.5)
    if nome=='luta':
        for b in(2.2,7.2): tambor(b,.8,55,.5); chiado(b,.1,20,.5)
    if nome=='seguro': chiado(11.4,.22,30,.5); tambor(11.4,.6,90,.3)
    if nome=='paraiso':
        for q in(0,.06,.13,.2): clique(11.47+q,2600+900*q*8,.16,.2,.5)
    if nome=='trem':
        for z in np.arange(0,11.4,.36): tambor(z,.1,80,.12); tambor(z+.1,.07,80,.12)
    if nome=='trabalho':
        for z in np.arange(.3,14,.733): chiado(z,.07,14,.6)
    if nome=='transito':
        for z,k in((.9,65),(1.15,65),(1.8,61),(2.7,65),(4.6,61),(6.4,65),(6.6,65),(8.9,61),(10.6,65)):
            for w in(0,4): pad(z,.34,[k+w],.03); nota(z,k+w,.05,.3)
    if nome=='saudade': ruido(3,.028,np.clip((11.6-t)/.8,0,1))
    salva('palavra-'+nome)
