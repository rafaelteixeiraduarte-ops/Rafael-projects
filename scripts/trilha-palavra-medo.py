from som_palavra import *
# lá menor misterioso; dó maior quando a luz acende (11,7 s).
pad(0,4.8,[45,52,57,60]); pad(3.4,5.0,[41,48,53,57]); pad(7.4,4.8,[48,55,60,64],.04)
pad(11.6,4.6,[48,55,60,64,67],.05); pad(15.4,4.6,[53,57,60,65,72],.05)
for s,n in[(.2,57),(1.0,60),(1.8,59),(2.6,56),(3.6,60),(4.6,64),(5.6,65),(6.6,64),(7.7,67),(8.7,72),(9.7,71),(10.6,67)]: nota(s,n)
clique(11.66,1500,.35); clique(11.7,900,.3)
for i,n in enumerate([72,76,79,84,79,76,79,72,77,81,84,81,79,76]): nota(11.9+i*.42,n,.14)
# miado: um deslize curtinho
k=np.arange(int(.42*R))/R; f=620+420*np.sin(np.pi*k/.42)
fase=2*np.pi*np.cumsum(f)/R; soma(13.0,.07*(np.sin(fase)+.5*np.sin(2*fase)+.25*np.sin(3*fase))*np.sin(np.pi*k/.42)**1.5,.7)
for s,n in[(18.4,72),(18.46,76),(18.52,79)]: nota(s,n,.14,1.4)
salva('palavra-medo')
