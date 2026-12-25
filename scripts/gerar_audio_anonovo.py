"""Trilha e efeitos do vídeo de Ano Novo da Tachi-S (tudo sintetizado).

Melodia: "Auld Lang Syne" (tradicional escocesa, séc. XVIII), em domínio público.
Uso: python3 scripts/gerar_audio_anonovo.py  ->  public/anonovo-trilha.wav
"""

import numpy as np
from scipy.io import wavfile
from instrumentos import sino, boing, metal, tuba
from gerar_audio_tachis import (
    SR, PASTA, t_de, colocar, filtro, rng,
    bumbo, palma, chimbal, whoosh, impacto, subida, pop, brilho, tique,
)

DUR, BAT = 30.0, 0.5  # 120 bpm: 1 compasso = 60 quadros
N = int(SR*DUR)
q = lambda f: f/30


def fogos():
    t = t_de(1.5)
    grave = np.sin(2*np.pi*(50 + 50*np.exp(-t*14))*t)*np.exp(-t*5)
    chia = filtro(rng.normal(0, 1, len(t)), "highpass", 3500)
    estalos = (rng.random(len(t)) < .0025)*rng.normal(0, 1, len(t))*6
    estalos = filtro(estalos, "highpass", 2500)
    return grave*.6 + chia*np.exp(-t*7)*.18 + estalos*np.exp(-t*2.2)*np.clip(t/.15, 0, 1)*.6


def assobio(dur=.5):
    t = t_de(dur)
    f = 700 + 1500*(t/dur)
    return np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*t/dur)**2*.12


F, G, A, C, D, Dg, Cg = 65, 67, 69, 72, 74, 62, 60
VERSO = [(F,1.5),(F,.5),(F,1),(A,1), (G,1.5),(F,.5),(G,1),(A,1), (F,1.5),(F,.5),(A,1),(C,1), (D,3),(D,1)]
REFRAO = [(C,1.5),(A,.5),(A,1),(F,1), (G,1.5),(F,.5),(G,1),(D,1), (C,1.5),(A,.5),(A,1),(C,1), (D,3),(A,1),
          (F,1.5),(Dg,.5),(Dg,1),(Cg,1), (F,4)]
FA, DO7, SIB, SOLm = (41,[57,60,65]), (48,[58,60,64]), (46,[58,62,65]), (43,[58,62,67])
m = np.zeros(N)

def toca(seq, ini, forte):
    b = ini
    for n, d in seq:
        colocar(m, sino(n + 12), b*BAT, .30 if forte else .24)
        colocar(m, sino(n), b*BAT, .16)
        if forte:
            colocar(m, metal([n], d*BAT), b*BAT, .13)
            colocar(m, metal([n - 12], d*BAT), b*BAT, .06)
        b += d

def base(acordes, compasso, forte):
    for i, (raiz, notas) in enumerate(acordes):
        for b in range(4):
            tb = (compasso + i)*2 + b*BAT
            colocar(m, tuba(raiz if b % 2 == 0 else raiz + 7), tb, .34 if forte else .26)
            colocar(m, bumbo(), tb, .55 if forte else .32)
            if b in (1, 3):
                colocar(m, palma(), tb, .6 if forte else .3)
            colocar(m, metal(notas, .16), tb + BAT/2, .05 if forte else .03)
            for k in range(2):
                colocar(m, chimbal(k == 1 and b == 3), tb + k*BAT/2, .35)

# abertura (0-2): arpejo + notas graves
for k, n in enumerate((65,69,72,77,72,69,72,77, 64,67,70,72,70,67,72,76)):
    colocar(m, sino(n + 12), k*BAT/2, .17)
for t0, ns in ((0,(41,57,60,65)), (2,(48,58,60,64))):
    for n in ns: colocar(m, sino(n, 1.9), t0, .12)
colocar(m, sino(Cg + 12), 3.5, .28)
toca(VERSO, 8, False); base([FA, DO7, FA, SIB], 2, False)
# contagem (6-9): pulsação que cresce
for k in range(24):
    p = k/24
    colocar(m, metal([48, 55, 60], .12), 12 + k*BAT/2, .03 + .07*p)
    if k % 2 == 0: colocar(m, bumbo(), 12 + k*BAT/2, .25 + .3*p)
for k in range(16):
    colocar(m, palma(), 17 + k*BAT/8, .08 + .5*(k/15)**1.6)
toca(REFRAO, 36, True); base([FA, DO7, FA, SIB], 9, True)
base([SOLm], 13, True)
colocar(m, metal([53, 57, 60, 65], 1.9), 28, .12); colocar(m, impacto(), 28, .35)
for k, n in enumerate((77, 81, 84, 89)): colocar(m, sino(n, 1.9), 28 + k*.09, .16)

e = np.zeros(N)
for i in range(4): colocar(e, impacto(), q(6 + i*15), .32); colocar(e, pop(420 + 90*i), q(6 + i*15), .5)
colocar(e, boing(), q(51), .7)
colocar(e, whoosh(.8), q(100), .8)
colocar(e, whoosh(.9), q(122), .4); colocar(e, whoosh(.9), q(150), .4)   # curvas
colocar(e, pop(900), q(186), .6); colocar(e, pop(1300), q(216), .6)      # semáforo
colocar(e, whoosh(.7), q(218), .5)
colocar(e, brilho(), q(258), 1); colocar(e, brilho(), q(318), 1)
colocar(e, whoosh(.6), q(352), .7)
for i in range(5):
    colocar(e, impacto(), q(390 + 30*i), .35 + .06*i); colocar(e, boing(), q(390 + 30*i), .35)
    colocar(e, tique(), q(405 + 30*i), 1)
colocar(e, subida(2), q(480), .5)
colocar(e, impacto(), q(540), 1.1); colocar(e, boing(), q(540), 1)
colocar(e, impacto(), q(555), .6)
for t0, g in ((555,.9),(570,.6),(585,.7),(600,.6),(612,.5),(628,.6),(642,.5),(750,.4),(780,.45),(810,.4),(842,.8),(852,.5),(866,.45)):
    colocar(e, fogos(), q(t0), g*.7); colocar(e, assobio(), q(t0 - 15), .5*g)
colocar(e, whoosh(.9), q(656), .6); colocar(e, boing(), q(704), .5); colocar(e, whoosh(.8), q(716), .5)

x = m/np.max(np.abs(m)) + .5*e
t = np.arange(N)/SR
def eco(s, at):
    k = int(at*SR); r = np.zeros(N); r[k:] = s[:-k]; return r
est = np.stack([x + .16*eco(x,.083) + .1*eco(x,.191), x + .16*eco(x,.107) + .1*eco(x,.229)], 1)
est = np.tanh(est*np.clip((DUR - t)/.8, 0, 1)[:, None]*1.15)
wavfile.write(PASTA/"anonovo-trilha.wav", SR, (est/np.max(np.abs(est))*.89*32767).astype(np.int16))
print("ok")
