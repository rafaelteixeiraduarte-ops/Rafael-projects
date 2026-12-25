from som_palavra import *
# sol menor solitário, grilos; o sol nasce em sol maior subindo devagar.
pad(0,4.8,[43,50,55,58]); pad(3.4,5.0,[39,51,55,58]); pad(7.4,4.4,[41,53,57,60]); pad(11.0,4.6,[43,55,59,62,66],.055); pad(14.8,5.2,[48,55,60,64,67],.058)
for s,n in[(.4,70),(1.8,67),(3.6,63),(5.0,67),(6.6,65),(8.2,69),(9.6,72)]: nota(s,n)
ruido(3,.012,np.clip((10.5-t)/2,0,1)*(np.sin(2*np.pi*22*t)>.2)*(np.sin(2*np.pi*.9*t)>0),.7)
for i,n in enumerate([55,59,62,67,71,74,79]): nota(11.3+i*.26,n,.15)
for i,n in enumerate([79,83,81,79,74,76,79,81,83,86,83]): nota(13.4+i*.46,n,.14)
for i in range(10): nota(13.4+i*.46,[55,62,59,62,60,67,64,67][i%8],.08,1.2)
for s,n in[(18.5,67),(18.56,71),(18.62,74),(18.68,79)]: nota(s,n,.14,1.3)
salva('palavra-girassol')
