from som_palavra import *
# passos surdos diante do muro; a trombeta soa (7,2 s), os tijolos despencam e abre em dó maior.
pad(0,4.8,[36,43,48,51],.05); pad(3.6,4.4,[32,44,48,51]); pad(7.2,4.6,[34,46,50,53,58],.05); pad(11.2,4.4,[36,48,55,60,64],.055); pad(15.0,5.0,[41,53,57,60,65],.055)
def trompa(s,n,d,v=.11):
    k=np.arange(int(d*R))/R; e=np.clip(k/.12,0,1)*np.clip((d-k)/.25,0,1); f=hz(n)*(1+.004*np.sin(2*np.pi*5*k))
    fa=2*np.pi*np.cumsum(f)/R; soma(s,v*e*sum(np.sin(fa*h)/h**1.3 for h in range(1,7)),.4)
trompa(7.2,55,.6); trompa(7.85,60,2.3,.12)
for i in range(13): clique(.4+i*.52,62,.26,.2)
for i in range(54):
    s=8.3+i*.05+float(rng.uniform(0,.1)); clique(s,float(rng.uniform(60,190)),.17,.2,float(rng.uniform(.3,.9)))
ruido(70,.8,(t>8)*np.clip((t-8)/1,0,1)*np.exp(-np.maximum(t-10,0)*1.6),.6)
for s,n in[(.6,60),(2.0,63),(3.4,67),(4.8,65),(6.0,63)]: nota(s,n)
for i,n in enumerate([72,76,79,84,83,79,76,79,81,84,79,76]): nota(11.5+i*.56,n,.15,2.3)
for i in range(12): clique(11.5+i*.56,92,.2,.14)
for s,n in[(18.4,60),(18.48,64),(18.56,67),(18.64,72)]: nota(s,n,.13,1.3)
salva('palavra-muralha')
