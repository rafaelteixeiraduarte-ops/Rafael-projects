from som_palavra import *
# chuva e madeira rangendo; a chuva cessa (9 s), bater de asas e arpejo subindo com o arco-íris em mi bemol maior.
cai=np.clip((9-t)/1.8,0,1)
pad(0,4.8,[36,48,51,55],.05); pad(3.6,4.6,[32,48,51,56]); pad(7.4,4.0,[34,50,53,58]); pad(10.8,4.6,[39,51,55,58,63],.055); pad(14.8,5.2,[44,51,56,60,63],.055)
ruido(3,.05,cai); ruido(40,.2,cai*(.6+.4*np.sin(2*np.pi*.3*t)))
for i in range(40): clique(float(rng.uniform(0,7.8)),float(rng.uniform(1500,3200)),.05,.03,float(rng.uniform(.1,.9)))
for s in(1.1,3.9,6.4): clique(s,120,.2,.2,.4)
for s,n in[(.7,67),(2.2,63),(3.8,68),(5.3,67),(6.7,65)]: nota(s,n)
for i in range(18): soma(9.6+i*.2,.05*rng.normal(size=int(.06*R))*np.hanning(int(.06*R)),.8-.03*i)
for i,n in enumerate([63,67,70,75,79,82,87]): nota(10.9+i*.45,n,.14)
for i,n in enumerate([82,79,75,79,84,82,79,75]): nota(14.2+i*.52,n,.14,2.3)
for s,n in[(18.4,51),(18.48,58),(18.56,63),(18.64,67)]: nota(s,n,.13,1.3)
salva('palavra-arca')
