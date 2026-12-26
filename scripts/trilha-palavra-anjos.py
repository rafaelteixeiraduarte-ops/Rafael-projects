import os; os.environ['TEMPO']='30'
from som_palavra import *
# passos na rua vazia; o poste liga (8,8 s); os anjos acendem (14 s) e entra um balanço de reggae em sol.
for s in np.arange(.2,8.5,.56): clique(s,140,.22,.06,.5)
ruido(24,.03,(t<9)*(.6+.4*np.sin(2*np.pi*.2*t)),.5)
pad(0,5,[43,50,55,58]); pad(4.3,5.2,[39,51,55,58]); pad(8.8,3.6,[36,48,55,60]); pad(11.6,3.4,[38,50,54,57]); clique(8.8,2100,.16,.1,.6); clique(8.95,1700,.1,.1,.6)
for s,n in[(.9,70),(2.6,67),(4.5,63),(6.3,65),(9.4,67),(10.3,70),(11.2,72),(12.2,69)]: nota(s,n)
P=60/76
ac=[[55,59,62,67],[52,55,59,64],[48,55,60,64],[50,54,57,62]]
for c in range(5):
    s=14+c*4*P; a=ac[c%4]
    pad(s,4*P+1,a,.04)
    for b in range(4):
        x=s+b*P
        if x<28.2:
            for n in a[1:]: nota(x+P/2,n+12,.06,.28)
            clique(x,70 if b%2==0 else 190,.42 if b%2==0 else .16,.14,.5); nota(x,a[0]-12,.2,.7)
for i,n in enumerate([74,79,83,81,79,76,79,81,83,86,84,83,79,81,83,79]): nota(14.1+i*P,n,.13,2)
for n in(55,62,67,71,79): nota(28.3,n,.13,1.6)
salva('palavra-anjos')
