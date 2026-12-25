from som_palavra import *
# neblina suspensa; uma nota e um pingo d'água para cada pedra pisada.
pad(0,4.8,[42,49,54,57]); pad(3.4,5.0,[38,50,54,57]); pad(7.4,4.8,[47,54,57,62]); pad(11.4,5.0,[45,57,61,64],.052); pad(15.6,4.4,[50,57,62,66,69],.058)
for s,n in[(.4,61),(2.0,57),(3.9,62),(5.2,66),(6.6,64),(8.0,61),(9.4,64)]: nota(s,n)
ruido(90,.14,np.clip((14-t)/3,0,1)*(.7+.3*np.sin(2*np.pi*.17*t)))
for i,n in enumerate([62,66,69,74,78]):
    s=(344+(i+.86)*31)/30; nota(s,n,.24); nota(s+.06,n+12,.08,1.6); clique(s,700,.14,.07,.3+.12*i)
for i,n in enumerate([81,78,74,76,78,74]): nota(16.4+i*.38,n,.13)
for s,n in[(18.7,62),(18.76,66),(18.82,69)]: nota(s,n,.14,1.1)
salva('palavra-passo')
