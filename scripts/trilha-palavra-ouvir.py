from som_palavra import *
# falatório picotado até 6,3 s, silêncio, e então uma valsinha de lembrança em fá maior.
g=np.random.default_rng(5)
s=.08
while s<6.2: nota(s,int(g.choice([60,61,63,65,66,68])),.09,.35); s+=float(g.uniform(.11,.2))
pad(0,4.6,[41,48,53,56]); pad(3.3,3.6,[37,49,53,56]); pad(6.9,4.6,[34,50,53,58],.04); pad(11.0,4.6,[41,53,57,60,65],.055); pad(15.0,5.0,[34,53,58,62,65],.055)
for s,n in[(7.4,65),(8.6,60),(9.8,62)]: nota(s,n)
v=[77,81,84,82,81,79,81,77,74,77,79,82,84,81,77,79,81,77]
for i,n in enumerate(v): nota(11.0+i*.42,n,.14,1.8)
for i in range(6): nota(11.0+i*1.26,[53,58,53,48,58,53][i],.1,1.5)
for s,n in[(18.6,65),(18.66,69),(18.72,72)]: nota(s,n,.14,1.3)
salva('palavra-ouvir')
