from som_palavra import *
# dó sustenido menor na tempestade; mi maior quando o céu abre.
pad(0,4.8,[37,49,52,56],.05); pad(3.4,5.0,[45,52,57,61],.05); pad(7.4,4.6,[42,54,57,61],.05); pad(11.4,4.6,[40,52,59,64],.05); pad(15.2,4.8,[45,57,61,64,68],.055)
for s,n in[(.2,61),(1.4,64),(2.6,63),(3.7,61),(4.7,64),(5.8,68),(6.9,66),(8.0,64),(9.2,61)]: nota(s,n)
chuva=np.clip((12.4-t)/1.6,0,1)
ruido(3,.035,chuva,.35); ruido(3,.035,chuva,.65)
ruido(260,.5,np.exp(-np.maximum(t-6.6,0)*1.1)*(t>6.6)*np.minimum((t-6.6)/.05,1))   # trovão
ruido(120,.35,np.clip((t-8.2)/1,0,1)*np.clip((11.6-t)/1.2,0,1),.75)               # a casa cede
for i,n in enumerate([64,68,71,76,75,71,68,71,73,76,80,76]): nota(12.0+i*.5,n,.14)
for s,n in[(18.4,64),(18.46,68),(18.52,71)]: nota(s,n,.14,1.4)
salva('palavra-rocha')
