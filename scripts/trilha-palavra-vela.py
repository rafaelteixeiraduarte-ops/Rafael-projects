from som_palavra import *
# escuro quase mudo; cada vela acesa soma uma voz (7,9 s, 10,3 s e 12,6 s) até virar coro em ré maior.
ruido(30,.02,(t<14)*1.,.5)
pad(0,5.0,[38,45,50],.04); pad(3.6,5.0,[34,50,53,58],.04); pad(7.8,3.4,[38,50,57,62]); pad(10.2,3.0,[43,50,55,59,62],.05); pad(12.5,3.4,[45,52,57,61,64],.055); pad(15.0,5.0,[38,50,57,62,66,69],.06)
for s,n in[(.6,62),(2.2,57),(3.9,58),(5.4,62)]: nota(s,n)
for s in(7.9,10.3,12.6): ruido(3,.12,(t>s)*np.exp(-np.maximum(t-s,0)*9),.5); clique(s+.05,1800,.07,.12,.5)
for s,a in[(7.95,[66,69,74]),(10.35,[67,71,74,79]),(12.65,[69,73,76,81])]:
    for i,n in enumerate(a): nota(s+i*.16,n,.14,2)
g=np.random.default_rng(9)
for s in np.sort(g.uniform(13.1,16.4,34)): clique(s,int(g.choice([1175,1480,1760,2349])),.045,.12,g.uniform(.1,.9))
for i,n in enumerate([78,81,86,83,81,78,79,81]): nota(14.9+i*.44,n,.14)
for s,n in[(18.5,62),(18.56,66),(18.62,69),(18.68,74)]: nota(s,n,.14,1.3)
salva('palavra-vela')
