from som_palavra import *
# mi menor seco e espaçado; sol maior cheio de notas quando o ipê floresce (11 s).
pad(0,4.8,[40,52,55,59]); pad(3.4,5.0,[36,48,55,60]); pad(7.4,4.6,[45,52,57,60]); pad(11.0,4.8,[43,55,59,62,67],.055); pad(15.0,5.0,[48,55,60,64,71],.055)
for s,n in[(.4,59),(2.0,55),(3.7,60),(5.2,64),(6.6,62),(8.0,67),(9.3,71)]: nota(s,n)
ruido(70,.12,np.clip((11-t)/2,0,1)*(.6+.4*np.sin(2*np.pi*.21*t)))
ordem=[67,71,74,79,76,72,83,78,74,86,79,71]
for i in range(24): nota(11.1+i*.13,ordem[i%12],.075,1.6)
for i,n in enumerate([79,78,74,71,74,76,79,83,79]): nota(14.4+i*.44,n,.13)
for s,n in[(18.5,67),(18.56,71),(18.62,74),(18.68,79)]: nota(s,n,.14,1.3)
salva('palavra-ipe')
