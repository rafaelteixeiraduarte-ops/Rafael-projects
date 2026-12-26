# início de cada palavra e fim da última, em segundos, no arquivo falas.wav (devolvido pelo gerador de voz)
W=[l.split() for l in """Choveu .32 .747 no .8 .853 meu .907 1.013 quintal 1.067 1.547
O 1.92 2.24 chão 2.293 2.453 virou 2.507 2.72 um 2.773 2.88 mar 2.933 3.147
Calcei 3.627 4.16 a 4.213 4.267 minha 4.32 4.48 bota 4.533 4.907
E 5.333 5.44 vim 5.493 5.653 aqui 5.707 5.92 pular 5.973 6.133
Pisa 6.88 7.307 pisa 7.573 7.84 Galocha 7.947 8.427
Tchibum 8.907 9.333 tchibum 9.547 9.92 tchá 10.24 10.56
Molha 11.04 11.36 o 11.413 11.467 pé 11.52 11.627 da 11.68 11.787 gente 11.84 12.16
Mais 12.587 12.853 um 12.907 13.013 pulo 13.067 13.387 já 13.493 13.707
O 14.027 14.187 sapo 14.24 14.613 quer 14.667 14.827 dançar 14.88 15.413
O 15.904 16.17 pato 16.224 16.544 vem 16.597 16.81 também 16.864 17.237
A 17.557 17.824 poça 17.877 18.197 é 18.25 18.304 bem 18.357 18.57 grandona 18.624 19.264
Cabe 19.744 20.01 mais 20.117 20.277 alguém 20.33 20.704
Bate 21.237 21.504 a 21.61 21.664 mão 21.717 21.93 assim 21.984 22.304
Plá 22.784 23.104 plá 23.317 23.53 plá 23.744 23.957
Bate 24.437 24.704 o 24.81 24.864 pé 24.917 25.024 assim 25.077 25.397
Tum 25.77 26.037 tum 26.784 26.944 tum 27.21 27.317
Tchau 27.424 27.744 tchau 27.85 28.117 até 28.33 28.704 já 28.704 28.917""".splitlines()]
LINHAS=[[(l[i],float(l[i+1]),float(l[i+2])) for i in range(0,len(l),3)] for l in W]
