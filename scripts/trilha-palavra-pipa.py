from som_palavra import *
# notas embaralhadas do novelo; viram uma linha subindo quando a pipa solta (12,4 s).
pad(0,4.8,[40,52,55,59]); pad(3.4,5.0,[45,52,57,60]); pad(7.4,5.0,[43,50,55,59]); pad(12.0,4.4,[48,55,60,64],.055); pad(15.4,4.6,[43,55,59,62,67],.055)
for i in range(22): nota(.15+i*.3,[64,67,63,71,66,64,70,62,67,65][i%10],.09*np.exp(-i*.04),1.2)
for s,n in[(3.7,64),(4.8,67),(5.9,71),(7.0,69),(8.1,67),(9.2,64),(10.2,62)]: nota(s,n)
for i,n in enumerate([60,62,64,67,69,72,74,76,79]): nota(12.4+i*.16,n,.15)
for i,n in enumerate([84,79,76,79,83,79,74,71,74,79]): nota(14.2+i*.42,n,.12)
ruido(60,.12,np.clip((t-12.4)/1.5,0,1)*(.6+.4*np.sin(2*np.pi*.33*t)))
for s,n in[(18.6,67),(18.66,71),(18.72,74)]: nota(s,n,.14,1.2)
salva('palavra-pipa')
