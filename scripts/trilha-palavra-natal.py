from som_palavra import *
# correria em notas rápidas; a estrela acalma; fá maior com sininhos no presépio.
pad(0,4.8,[41,53,57,60]); pad(3.4,5.0,[46,53,58,62]); pad(7.4,4.6,[48,55,60,64]); pad(11.0,4.8,[41,53,60,65,69],.055); pad(15.0,5.0,[46,58,62,65,70],.055)
for i in range(20): nota(.1+i*.16,[65,69,72,69,67,70,74,70][i%8],.1,1)
for s,n in[(3.9,77),(4.8,72),(5.7,74),(6.6,70),(7.6,72),(8.5,76),(9.4,79),(10.2,77)]: nota(s,n)
def sino(s,n,v=.05,pan=.6):
    k=np.arange(int(2.4*R))/R; f=hz(n)
    soma(s,v*sum(a*np.sin(2*np.pi*f*q*k)*np.exp(-k*d) for q,a,d in[(1,1,1.6),(2.76,.5,2.6),(5.4,.25,4.5)]),pan)
for s,n in[(3.9,89),(4.0,93),(7.6,84),(11.3,89),(11.5,93),(11.7,96)]: sino(s,n)
for i in range(3): clique(11.0+i*.2,180,.14,.08,.25)
mel=[(12.6,72,.7),(13.3,74,.35),(13.65,72,.7),(14.35,69,1.2),(15.6,77,.7),(16.3,79,.35),(16.65,77,.7),(17.35,74,1.0)]
for s,n,_ in mel: nota(s,n,.17); sino(s,n+12,.022,.4)
for s,n in[(18.5,65),(18.56,69),(18.62,72),(18.68,77)]: nota(s,n,.14,1.3)
salva('palavra-natal')
