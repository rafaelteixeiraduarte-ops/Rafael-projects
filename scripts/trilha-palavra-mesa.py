from som_palavra import *
# bipes de celular em cenas frias; cada celular no cesto é um "tum"; si bemol maior de casa cheia.
pad(0,4.8,[43,50,55,58]); pad(3.4,5.0,[39,51,55,58]); pad(7.4,4.4,[41,53,57,60]); pad(11.4,4.6,[46,53,58,62,65],.055); pad(15.2,4.8,[39,51,58,63,67],.055)
for s,p in[(.5,.2),(1.4,.75),(2.5,.4),(3.6,.85),(5.0,.25),(6.7,.6)]:
    clique(s,1760,.05,.05,p); clique(s+.1,2217,.05,.06,p)
for s,n in[(1.0,62),(3.0,58),(4.4,63),(5.9,62),(7.6,60),(9.0,65),(10.2,69)]: nota(s,n)
for q in [340,354,366,378]: clique((q+33)/30,150,.35,.07,.5)
for i,n in enumerate([65,70,74,77]): nota(11.6+i*.28,n,.14)
for i,n in enumerate([77,74,70,72,74,79,77,74,70,74,77,82]): nota(13.2+i*.43,n,.14,2.2)
for s,n in[(18.5,58),(18.56,62),(18.62,65),(18.68,70)]: nota(s,n,.14,1.3)
salva('palavra-mesa')
