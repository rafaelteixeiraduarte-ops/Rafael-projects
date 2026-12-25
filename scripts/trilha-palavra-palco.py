from som_palavra import *
# coração acelerado que acalma quando a luz chega (6,5 a 9 s); aplausos no fim (14,3 s), dó maior.
s=.1
while s<11:
    clique(s,58,.5*(1 if s<7 else max(.25,1-(s-7)/5)),.09,.5); clique(s+.16,50,.3*(1 if s<7 else max(.2,1-(s-7)/5)),.08,.5); s+=.5 if s<6.5 else min(.95,.5+(s-6.5)*.12)
pad(0,4.6,[36,51,55,58]); pad(3.3,5.0,[32,51,56,60]); pad(7.0,4.8,[41,53,57,60]); pad(11.0,4.4,[36,52,55,60,67],.055); pad(14.8,5.2,[41,53,60,65,69],.055)
for s,n in[(.8,63),(2.4,60),(3.9,58),(5.3,60)]: nota(s,n)
for i,n in enumerate([60,64,67,72]): nota(6.8+i*.4,n,.16)
for i,n in enumerate([67,72,76,74,72,79,76,77,81,79]): nota(9.6+i*.48,n,.14)
g=np.random.default_rng(3)
for s in np.sort(g.uniform(14.3,19.2,150)): ruido(1,.05*g.uniform(.4,1),(t>s)*np.exp(-np.maximum(t-s,0)*60),g.uniform(.1,.9))
for i,n in enumerate([84,83,79,81,84]): nota(14.8+i*.7,n,.14)
for s,n in[(18.5,60),(18.56,64),(18.62,67),(18.68,72)]: nota(s,n,.14,1.3)
salva('palavra-palco')
