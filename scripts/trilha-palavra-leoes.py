from som_palavra import *
# rosnados graves na cova; o anjo desce (7,2 s), os leões se calam e entra uma canção em ré maior.
pad(0,4.6,[38,45,50,53],.05); pad(3.4,4.8,[34,46,50,53]); pad(7.2,4.4,[43,50,55,59,62],.05); pad(11.2,4.6,[38,50,57,62,66],.055); pad(15.0,5.0,[43,50,59,62,66],.055)
for s,p in[(.3,.2),(2.6,.8),(4.6,.25),(6.6,.75)]:
    ruido(130,1.5,(t>s)*np.clip((t-s)/.25,0,1)*np.exp(-np.maximum(t-s,0)*2.1)*(.55+.45*np.sin(2*np.pi*27*t)),p)
for s,n in[(1.3,62),(2.5,65),(3.7,64),(5.2,62),(6.3,57)]: nota(s,n)
for i,n in enumerate([74,78,81,86,90]): nota(7.4+i*.42,n,.15); clique(7.4+i*.42,2500,.05,.1,.4+.05*i)
for i,n in enumerate([69,74,78,81,78,74,76,79,83,81,78,74]): nota(11.5+i*.55,n,.14,2.4)
for s,n in[(18.4,62),(18.48,66),(18.56,69),(18.64,74)]: nota(s,n,.13,1.3)
salva('palavra-leoes')
