from som_palavra import *
# vento seco do deserto; a água brota (7,9 s) e corre, com arpejo líquido em fá maior.
pad(0,4.8,[38,45,50,53],.05); pad(3.6,4.6,[34,46,50,53]); pad(7.6,4.2,[36,48,52,55,60],.05); pad(11.0,4.6,[41,53,57,60,65],.055); pad(15.0,5.0,[34,53,58,62,65],.055)
ruido(70,.4,np.clip((8.6-t)/2,0,1)*(.55+.45*np.sin(2*np.pi*.17*t)))
agua=np.clip((t-7.9)/.6,0,1)*(1-.5*np.clip((t-11)/2,0,1)); ruido(7,.075,agua,.65)
for i in range(90): clique(8+i*.125+float(rng.uniform(0,.09)),float(rng.uniform(600,1900)),.045,.05,float(rng.uniform(.4,.9)))
for s,n in[(.7,69),(2.2,65),(3.9,67),(5.4,64),(6.7,62)]: nota(s,n)
for i,n in enumerate([60,65,69,72,77,81,84]): nota(8+i*.32,n,.14)
for i,n in enumerate([77,81,84,81,77,79,82,86,84,81,79,77]): nota(11.4+i*.56,n,.14,2.3)
for s,n in[(18.4,53),(18.48,60),(18.56,65),(18.64,69)]: nota(s,n,.13,1.3)
salva('palavra-fonte')
