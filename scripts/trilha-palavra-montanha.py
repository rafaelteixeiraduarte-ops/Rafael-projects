from som_palavra import *
# vento frio, passos na pedra, escorregão (7,9 s) e subida em ré maior até a bandeira (15 s).
ruido(20,.05,(t<13)*(.55+.45*np.sin(2*np.pi*.21*t)),.4)
pad(0,4.6,[38,50,53,57]); pad(3.3,5.0,[34,50,53,58]); pad(7.6,4.2,[36,52,55,60]); pad(11.0,4.4,[38,50,57,62,66],.055); pad(14.8,5.2,[43,55,62,66,71],.055)
for s in list(np.arange(4.3,7.7,.31))+list(np.arange(9.5,14.6,.31)): clique(s,170,.18,.05,.5)
ruido(8,.2,(t>7.85)*np.exp(-np.maximum(t-7.85,0)*6),.5); clique(8.25,95,.35,.2,.6)
for s,n in[(.8,62),(2.4,57),(3.8,65),(5.0,62),(6.3,65),(8.5,60),(9.4,64)]: nota(s,n)
for i,n in enumerate([62,66,69,74,71,74,78,76,78,81]): nota(10.4+i*.42,n,.14)
for i,n in enumerate([86,85,81,78,79,83,81]): nota(14.9+i*.46,n,.14)
for s,n in[(18.5,62),(18.56,66),(18.62,69),(18.68,74)]: nota(s,n,.14,1.3)
salva('palavra-montanha')
