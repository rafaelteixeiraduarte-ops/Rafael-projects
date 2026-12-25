from som_palavra import *
# tambores graves do gigante; a funda gira, pancada (12,2 s), queda (13,5 s) e dó maior aberto.
pad(0,4.8,[36,43,48,51],.05); pad(3.4,5.0,[32,44,48,51]); pad(7.4,5.2,[43,50,55,59]); pad(13.2,3.4,[48,55,60,64,67],.055); pad(15.9,4.2,[41,53,60,65,69],.055)
for s in np.arange(.2,9.6,1.2): clique(s,62,.42,.13,.7); clique(s+.3,58,.22,.12,.7)
for s,n in[(.8,60),(2.4,55),(3.9,56),(5.3,60),(6.7,63),(8.1,62)]: nota(s,n)
ruido(16,.16,np.clip((t-9.5)/2.2,0,1)*(t<11.8)*(.5+.5*np.sin(2*np.pi*3*t)),.3)
clique(12.2,900,.4,.06,.6); ruido(30,.35,(t>13.45)*np.exp(-np.maximum(t-13.45,0)*4),.7); clique(13.47,48,.7,.3,.7)
for i,n in enumerate([72,76,79,84,83,79,76,77,81,84,79]): nota(14.1+i*.42,n,.15)
for s,n in[(18.5,60),(18.56,64),(18.62,67),(18.68,72)]: nota(s,n,.14,1.3)
salva('palavra-gigante')
