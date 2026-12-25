from som_palavra import *
# vento vazio; a cada passarinho que chega, um piado; canto em lá maior no fim.
ruido(18,.03,(t<9)*(.6+.4*np.sin(2*np.pi*.25*t)),.5)
pad(0,4.6,[42,49,54,57]); pad(3.3,5.0,[38,50,54,57]); pad(7.4,4.2,[40,52,56,59]); pad(11.0,4.6,[45,52,57,61,64],.055); pad(15.0,5.0,[38,50,57,62,66],.055)
def pia(s,p=.5,b=0):
    for i,q in enumerate([3100,3700,3400]): clique(s+i*.075,q+b,.05,.05,p)
for s,p,b in[(6.2,.8,0),(7.6,.2,300),(8.3,.3,-200),(9.6,.85,150),(10.7,.8,500),(11.5,.8,500),(12.3,.75,450),(14.2,.45,0),(15.6,.25,250),(16.8,.5,0),(17.9,.25,300)]: pia(s,p,b)
for s,n in[(.8,66),(2.3,61),(3.8,62),(5.2,57)]: nota(s,n)
for i,n in enumerate([64,69,73,71,69,76]): nota(7.6+i*.5,n,.13)
for i,n in enumerate([73,76,81,80,76,78,81,85,83,81,76,81]): nota(11.4+i*.55,n,.14)
for s,n in[(18.5,69),(18.56,73),(18.62,76)]: nota(s,n,.14,1.3)
salva('palavra-passaros')
