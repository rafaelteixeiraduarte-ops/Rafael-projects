"""Trilha e efeitos do vídeo de Natal da Tachi-S (tudo sintetizado).

Melodia: "Jingle Bells" (James Pierpont, 1857), em domínio público.
Uso: python3 scripts/gerar_audio_natal.py
Saída: public/natal-trilha.wav (música + efeitos já mixados)
"""

import numpy as np
from scipy.io import wavfile
from gerar_audio_tachis import (
    SR, PASTA, t_de, colocar, filtro, nota, rng,
    bumbo, palma, chimbal, whoosh, impacto, subida, pop, brilho,
)

DUR = 24.0
N = int(SR * DUR)
BAT = 0.5  # 120 bpm: 1 compasso = 2 s = 60 quadros


def sino(m, dur=1.1):
    t = t_de(dur)
    f = nota(m)
    s = (np.sin(2*np.pi*f*t) * np.exp(-t*4)
         + .45*np.sin(2*np.pi*f*2.76*t) * np.exp(-t*9)
         + .3*np.sin(2*np.pi*f*4*t) * np.exp(-t*13)
         + .12*np.sin(2*np.pi*f*5.4*t) * np.exp(-t*20))
    return s * np.clip(t/.002, 0, 1)


def boing():
    t = t_de(.75)
    f = 190 + 90*np.exp(-t*3)*np.sin(2*np.pi*11*t) + 120*t
    fase = 2*np.pi*np.cumsum(f)/SR
    return (np.sin(fase) + .4*np.sin(2*fase) + .2*np.sin(3*fase)) * np.exp(-t*5.5) * np.clip(t/.004, 0, 1) * .5


def guizo():
    t = t_de(.16)
    s = sum(np.sin(2*np.pi*f*t + rng.uniform(0, 6)) for f in (5200, 6130, 7350, 8420, 9600))
    r = filtro(rng.normal(0, 1, len(t)), "highpass", 6000)
    return (s*.12 + r*.3) * np.exp(-t*32) * np.clip(t/.004, 0, 1)


def metal(ms, dur):
    t = t_de(dur)
    s = np.zeros(len(t))
    for m in ms:
        for d in (-.003, .003):
            f = nota(m)*(1+d)
            for k in range(1, 9):
                s += np.sin(2*np.pi*f*k*t)/k
    return filtro(s, "lowpass", 2600) * np.clip(t/.012, 0, 1) * np.exp(-t*3.5) * np.clip((dur-t)/.03, 0, 1)


def tuba(m, dur=.42):
    t = t_de(dur)
    f = nota(m)
    s = np.sin(2*np.pi*f*t) + .5*np.sin(4*np.pi*f*t) + .2*np.sin(6*np.pi*f*t)
    return s * np.clip(t/.008, 0, 1) * np.exp(-t*4) * np.clip((dur-t)/.04, 0, 1)


# (nota, duração em batidas)
B, D, G, A, C = 71, 74, 67, 69, 72
MELODIA = [
    (B,1),(B,1),(B,2), (B,1),(B,1),(B,2), (B,1),(D,1),(G,1.5),(A,.5), (B,4),
    (C,1),(C,1),(C,1.5),(C,.5), (C,1),(B,1),(B,1),(B,.5),(B,.5), (B,1),(A,1),(A,1),(B,1), (A,2),(D,2),
    (C,1),(C,1),(C,1.5),(C,.5), (C,1),(B,1),(B,1),(B,.5),(B,.5), (D,1),(D,1),(C,1),(A,1), (G,4),
]
SOL, DO, LA7, RE7 = (43, [59,62,67]), (48, [60,64,67]), (45, [61,64,67]), (50, [60,62,66])
ACORDES = [SOL, SOL, SOL, SOL, DO, SOL, LA7, RE7, DO, SOL, RE7, SOL]

m = np.zeros(N)
tempo = 0.0
for n, d in MELODIA:
    forte = tempo >= 32
    colocar(m, sino(n + 12), tempo*BAT, .30)
    colocar(m, sino(n), tempo*BAT, .16)
    if forte:
        colocar(m, metal([n], d*BAT), tempo*BAT, .11)
    tempo += d

for c, (raiz, notas) in enumerate(ACORDES):
    t0 = c*4*BAT
    ultimo = c == 11
    for b in range(4):
        tb = t0 + b*BAT
        if ultimo and b > 0:
            continue
        colocar(m, tuba(raiz if b % 2 == 0 else raiz + 7 - (12 if raiz > 45 else 0)), tb, .34)
        # a virada antes do estouro (compasso 8) fica sem bumbo
        if c != 7 and not ultimo:
            colocar(m, bumbo(), tb, .5 if c >= 2 else .38)
        if b in (1, 3) and c >= 2 and c != 7:
            colocar(m, palma(), tb, .55)
        colocar(m, metal(notas, .16), tb + BAT/2, .035)
        colocar(m, guizo(), tb, .40)
        colocar(m, guizo(), tb + BAT/2, .24)
        colocar(m, chimbal(), tb + BAT/2, .3)
for k in range(16):  # rufo crescente no compasso 8
    colocar(m, palma(), 14 + k*BAT/4, .1 + .4*(k/15)**1.5)
colocar(m, metal([55, 59, 62, 67], 1.6), 22, .09)
for k, n in enumerate((79, 83, 86, 91)):
    colocar(m, sino(n, 1.9), 22 + k*.09, .16)

q = lambda f: f/30
e = np.zeros(N)
for i in range(7):
    colocar(e, pop(700 + 70*i), q(60 + i*4), .4)
colocar(e, brilho(), q(56), 1)
colocar(e, whoosh(.6), q(104), .8)
colocar(e, impacto(), q(136), .5)       # banco cai
colocar(e, pop(520), q(160), .7)        # gorro
for t0, g in ((55, .5), (528, .7)):   # molas: "bóóing"
    colocar(e, boing(), q(t0), g)
colocar(e, pop(1100), q(186), .6)
colocar(e, whoosh(.7), q(236), .8)      # câmera abre
colocar(e, pop(500), q(256), .7)
colocar(e, pop(800), q(266), .7)
colocar(e, brilho(), q(312), 1)
colocar(e, whoosh(.5), q(360), .7)
for i in range(3):
    colocar(e, pop(520 + 120*i), q(384 + i*5), .6)
colocar(e, impacto(), q(408), .45)      # tampa
colocar(e, whoosh(.4), q(412), .4)
colocar(e, pop(900), q(428), .7)
colocar(e, subida(1.5), q(435), .4)
colocar(e, impacto(), q(480), 1)        # estouro
colocar(e, brilho(), q(482), 1.2)
colocar(e, whoosh(.9), q(488), .4)
for i in range(7):
    colocar(e, pop(650 + 60*i), q(516 + i*3), .3)
colocar(e, impacto(), q(540), .4)
for i in range(4):
    colocar(e, pop(560 + 110*i), q(576 + i*6), .4)
colocar(e, brilho(), q(660), 1.2)

# ---------- Abertura (4 s): caixinha de música enquanto a logo aparece ----------
AB = 4.0
im, ie = np.zeros(int(SR*AB) + N), np.zeros(int(SR*AB) + N)
for k, n in enumerate((67, 74, 71, 79, 74, 71, 79, 83, 66, 74, 72, 78, 74, 78, 81, 86)):
    colocar(im, sino(n + 12), k*BAT/2, .17 + .006*k)
for t0, ns in ((0, (43, 59, 62, 67)), (2, (50, 60, 62, 66))):
    for n in ns:
        colocar(im, sino(n, 1.9), t0, .10)
for k in range(8):
    colocar(im, guizo(), k*BAT, .08 + .03*k)
colocar(ie, whoosh(1.1), .05, .3)
for i in range(7):
    colocar(ie, pop(600 + 60*i), .95 + i*.1, .22)
colocar(ie, brilho(), 1.5, 1)
colocar(ie, whoosh(.8), 2.75, .5)          # fundo vermelho abre
colocar(ie, whoosh(1.2), 3.8, .45)         # mola se abre em árvore
k0 = int(SR*AB)
pico = np.max(np.abs(m))
im[k0:] += m; ie[k0:] += e
m, e, N, DUR = im, ie, len(im), DUR + AB
x = m/pico + .5*e
t = np.arange(N)/SR
# eco curto alternando os lados, para abrir o som
def eco(s, at):
    k = int(at*SR); r = np.zeros(N); r[k:] = s[:-k]; return r
esq = x + .16*eco(x, .083) + .10*eco(x, .191)
dir_ = x + .16*eco(x, .107) + .10*eco(x, .229)
est = np.stack([esq, dir_], 1) * np.clip((DUR - t)/.7, 0, 1)[:, None]
est = np.tanh(est*1.15)
est = est/np.max(np.abs(est))*.89
wavfile.write(PASTA/"natal-trilha.wav", SR, (est*32767).astype(np.int16))
print("ok")
