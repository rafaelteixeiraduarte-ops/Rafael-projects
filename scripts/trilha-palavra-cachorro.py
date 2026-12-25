from som_palavra import *
# chuvinha só dele até 11 s; patinhas correndo (6,5 a 8,3 s); quicadas da bola; melodia saltitante em sol maior.
ruido(3,.05,np.clip((11.3-t)/2.3,0,1)*.9,.4)
pad(0,4.6,[40,52,55,59]); pad(3.3,5.0,[36,52,55,59]); pad(7.4,4.2,[38,50,54,57]); pad(11.0,4.6,[43,55,59,62,67],.055); pad(15.0,5.0,[36,52,55,60,67],.055)
for s,n in[(.8,64),(2.3,62),(3.8,59),(5.2,60)]: nota(s,n)
for s in np.arange(6.55,8.3,.115): clique(s,420,.13,.03,.75-(s-6.55)*.12)
for i,s in enumerate([9.4,9.85,10.2,10.45]): clique(s,300+i*40,.22-.04*i,.06,.6)
for i,n in enumerate([67,71,74,71,76,74,71,79]): nota(8.4+i*.32,n,.13,1.1)
for i,n in enumerate([74,79,83,79,84,83,79,76,79,83,86,83,81,79,83,86]): nota(11.5+i*.4,n,.13,1.3)
for s,n in[(18.5,67),(18.56,71),(18.62,74),(18.68,79)]: nota(s,n,.14,1.3)
salva('palavra-cachorro')
