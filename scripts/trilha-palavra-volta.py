from som_palavra import *
# caminhada cansada; o pai corre (7,5 a 11 s, passos rápidos); o abraço cai num acorde cheio em mi maior.
pad(0,4.8,[37,44,49,52],.05); pad(3.6,4.6,[33,45,49,52]); pad(7.4,4.0,[35,47,51,54]); pad(11.1,4.6,[40,52,56,59,64],.06); pad(15.0,5.0,[33,52,57,61,64],.06)
for i in range(13): clique(.3+i*.54,120,.13,.07,.4)
for i in range(17): clique(7.6+i*.21,150,.1+.006*i,.06,.85-.022*i)
for s,n in[(.8,68),(2.3,64),(3.9,66),(5.4,64),(6.6,61)]: nota(s,n)
for i,n in enumerate([59,63,66,71,75,78,83]): nota(7.6+i*.48,n,.1+.012*i)
for i,n in enumerate([80,76,71,76,78,80,83,81,80,76,78,76]): nota(11.2+i*.58,n,.15,2.5)
for i in range(6): clique(15.4+i*.5,2300,.04,.09,.3+.08*i)
for s,n in[(18.4,52),(18.48,59),(18.56,64),(18.64,68)]: nota(s,n,.13,1.3)
salva('palavra-volta')
