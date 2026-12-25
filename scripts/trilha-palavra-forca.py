from som_palavra import *
# lento e baixo no cansaço; sobe a escala inteira quando ele decola (14,6 s).
pad(0,4.8,[43,50,55,58]); pad(3.4,5.0,[39,51,55,58]); pad(7.4,4.8,[46,53,58,62]); pad(11.4,4.2,[41,53,57,60],.05); pad(14.5,5.5,[46,53,58,65,70],.06)
for s,n in[(.3,58),(1.7,55),(3.1,53),(4.4,58),(5.6,62),(6.7,65),(7.8,63),(8.9,62),(10.0,65)]: nota(s,n)
for i in range(6): clique(13.4+i*.2,160,.2,.09)
for i,n in enumerate([58,60,62,65,67,70,72,74,77]): nota(13.4+i*.14,n,.15)
for i,n in enumerate([82,77,74,77,79,77,74,70]): nota(15.0+i*.44,n,.12)
ruido(40,.1,np.clip((t-14)/1.5,0,1)*(.6+.4*np.sin(2*np.pi*.4*t)))
for s,n in[(18.5,58),(18.56,62),(18.62,65),(18.68,70)]: nota(s,n,.14,1.3)
salva('palavra-forca')
