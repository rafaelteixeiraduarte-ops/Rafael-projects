from som_palavra import *
# si menor cansado; vento; ré maior com fogos a partir da virada (11,3 s).
pad(0,4.8,[35,47,50,54],.05); pad(3.4,5.0,[43,50,55,59]); pad(7.4,4.4,[45,52,57,61]); pad(11.2,4.6,[38,50,57,62,66],.055); pad(15.0,5.0,[43,55,59,62,66],.055)
for s,n in[(.3,66),(1.5,62),(2.8,61),(3.8,62),(4.9,66),(6.0,71),(7.1,69),(8.2,73),(9.3,76)]: nota(s,n)
ruido(55,.22,np.clip((t-6.5)/3,0,1)*np.clip((12.8-t)/1,0,1)*(.6+.4*np.sin(2*np.pi*.5*t)))
for q,p in[(372,.2),(398,.45),(424,.85),(458,.3),(490,.6),(522,.17),(548,.8),(574,.45)]:
    s=q/30; ruido(140,.3,(t>s)*np.exp(-np.maximum(t-s,0)*7),p); ruido(3,.035,(t>s+.1)*np.exp(-np.maximum(t-s-.1,0)*4)*(np.sin(2*np.pi*31*t)>.4),p)
for i,n in enumerate([62,66,69,74,78,81]): nota(11.4+i*.14,n,.16)
for i,n in enumerate([81,78,74,78,83,81,78,76,78,81,86,81]): nota(12.6+i*.44,n,.14)
for s,n in[(18.5,62),(18.56,66),(18.62,69),(18.68,74)]: nota(s,n,.14,1.3)
salva('palavra-novo')
