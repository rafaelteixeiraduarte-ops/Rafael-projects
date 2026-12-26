from som_palavra import *
# mar bravo e vento; a água se levanta (7,4 a 11,2 s) num crescendo; travessia em lá maior com passos.
bravo=np.clip((9.5-t)/2.5,0,1)
pad(0,4.8,[33,45,48,52],.05); pad(3.6,4.6,[29,45,48,53]); pad(7.2,4.6,[38,50,54,57,62],.055); pad(11.2,4.4,[45,52,57,61,64],.055); pad(15.0,5.0,[38,50,57,62,66],.055)
ruido(55,.4,bravo*(.55+.45*np.sin(2*np.pi*.24*t)))
ruido(12,.22,np.clip((t-7.3)/3,0,1)*np.clip((12-t)/1.2,0,1),.6)
for s,n in[(.5,69),(1.9,72),(3.3,71),(4.7,69),(6.1,65)]: nota(s,n)
for i,n in enumerate([57,62,66,69,74,78,81,86]): nota(7.5+i*.45,n,.1+.012*i)
P=.58
for i,n in enumerate([76,81,85,83,81,76,78,81,86,85,81,78]): nota(11.5+i*P,n,.14,2.3)
for i in range(24):
    if 11.5+i*P/2<18.4: clique(11.5+i*P/2,95 if i%2==0 else 210,.2 if i%2==0 else .07,.12)
for s,n in[(18.4,57),(18.48,64),(18.56,69),(18.64,73)]: nota(s,n,.13,1.3)
salva('palavra-mar')
