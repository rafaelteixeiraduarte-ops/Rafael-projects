from som_palavra import *
# mi menor tenso; sol maior calmo depois que ele apaga a mensagem (12,8 s).
pad(0,4.8,[40,47,52,55],.05); pad(3.4,5.0,[48,52,55,59]); pad(7.4,5.0,[45,52,57,60])
pad(11.6,4.6,[43,50,55,59],.05); pad(15.4,4.6,[48,55,59,64,67],.05)
for i in range(9): nota(.2+i*.36,[52,55,52,59][i%4],.13,1.2)
for s,n in[(3.6,64),(4.6,67),(5.6,66),(6.6,64),(7.7,72),(8.7,71),(9.7,69)]: nota(s,n)
for i in range(22): clique((i*2.6)/30,1500+(i*137)%500,.07,pan=.65)
for i in range(22): clique((330+i*2.2)/30,1000+(i*91)%200,.06,pan=.65)
for i in range(28): clique((398+i*2)/30,1700+(i*137)%400,.05,pan=.65)
nota(15.7,79,.16); nota(15.8,83,.14)       # enviou
nota(17.3,86,.14); nota(17.42,91,.12)      # chegou o coração
for i,n in enumerate([67,71,74,79,78,74,71,74]): nota(13.0+i*.5,n,.13)
for s,n in[(18.4,67),(18.46,71),(18.52,74)]: nota(s,n,.14,1.4)
# fogo crepitando, que apaga
ruido(6,.03,(rng.random(N//2400+1).repeat(2400)[:N]>.55)*np.clip((11.6-t)/1.5,0,1),.3)
salva('palavra-calma')
