"""Trilhas dos cinco vídeos curtos de Ano Novo da Tachi-S (tudo sintetizado).

Melodias próprias, menos a do "mundo": "Auld Lang Syne" (tradicional, domínio público).
Uso: python3 scripts/gerar_audio_mais_anonovo.py  ->  public/anonovo-*.wav
"""

import numpy as np
from scipy.io import wavfile
from instrumentos import sino, boing, metal, tuba
from gerar_audio_tachis import (
    SR, PASTA, t_de, colocar, filtro, nota, rng, pad, baixo,
    bumbo, palma, chimbal, whoosh, impacto, subida, pop, brilho, tique,
)

B = .5  # 120 bpm
q = lambda f: f/30


def cauda(t, dur, a=.004, r=.03):
    return np.clip(t/a, 0, 1)*np.clip((dur - t)/r, 0, 1)

def pizz(m, dur=.4):
    t = t_de(dur); f = nota(m)
    return sum(np.sin(2*np.pi*f*k*t)/k*np.exp(-t*(7 + 3*k)) for k in range(1, 6))*cauda(t, dur)

def marimba(m, dur=.6):
    t = t_de(dur); f = nota(m)
    return (np.sin(2*np.pi*f*t)*np.exp(-t*7) + .3*np.sin(2*np.pi*f*3.9*t)*np.exp(-t*22))*cauda(t, dur, .002)

def pulso(m, dur, larg=.25):
    t = t_de(dur); f = nota(m)
    return np.where((f*t) % 1 < larg, 1., -1.)*cauda(t, dur, .002, .01)*np.exp(-t*2.2)

def triang(m, dur):
    t = t_de(dur); f = nota(m)
    return (2*np.abs(2*((f*t) % 1) - 1) - 1)*cauda(t, dur, .002, .01)

def chiado(dur=.06, corte=5000):
    t = t_de(dur)
    return filtro(rng.normal(0, 1, len(t)), "highpass", corte)*np.exp(-t*50)

def serra(m, dur, corte=1500):
    t = t_de(dur); f = nota(m)
    s = sum(2*((f*d*t) % 1) - 1 for d in (.996, 1, 1.004))
    return filtro(s, "lowpass", corte)*cauda(t, dur, .004, .02)*np.exp(-t*3)

def motor(dur, curva):
    t = t_de(dur); f = np.interp(t/dur, *curva)
    fase = 2*np.pi*np.cumsum(f)/SR
    s = sum(np.sin(fase*k + k)/k for k in (.5, 1, 1.5, 2, 3, 4)) + .3*rng.normal(0, 1, len(t))*(.5 + .5*np.sin(fase*.5))
    return filtro(s, "lowpass", 900)*np.clip(t/.05, 0, 1)*np.clip((dur - t)/.25, 0, 1)*.4

def fogo():
    t = t_de(1.3)
    est = filtro((rng.random(len(t)) < .0025)*rng.normal(0, 1, len(t))*6, "highpass", 2500)
    return np.sin(2*np.pi*(50 + 50*np.exp(-t*14))*t)*np.exp(-t*5)*.6 + est*np.exp(-t*2.4)*.6

def lapis(dur=.3):
    t = t_de(dur)
    return filtro(rng.normal(0, 1, len(t)), "bandpass", [2500, 6500])*(.4 + .6*np.abs(np.sin(2*np.pi*9*t)))*np.sin(np.pi*t/dur)*.35

def slide(m0, m1, dur):
    t = t_de(dur); f = nota(m0 + (m1 - m0)*(t/dur))
    return np.where((np.cumsum(f)/SR) % 1 < .5, 1., -1.)*cauda(t, dur)


def salva(nome, dur, m, e, musica=1., efeitos=.5, vol=1.15):
    n = len(m); t = np.arange(n)/SR
    x = musica*m/np.max(np.abs(m)) + efeitos*e
    def eco(s, at):
        k = int(at*SR); r = np.zeros(n); r[k:] = s[:-k]; return r
    est = np.stack([x + .14*eco(x, .083) + .08*eco(x, .191), x + .14*eco(x, .107) + .08*eco(x, .229)], 1)
    est *= np.clip((dur - t)/.7, 0, 1)[:, None]
    est = np.tanh(est*vol/np.sqrt(np.mean(est**2))*.16)
    wavfile.write(PASTA/f"anonovo-{nome}.wav", SR, (est/np.max(np.abs(est))*.72*32767).astype(np.int16))
    print(nome, round(20*np.log10(np.sqrt(np.mean((est/np.max(np.abs(est))*.72)**2))), 1), "dB rms")

def telas(dur):
    return np.zeros(int(SR*dur)), np.zeros(int(SR*dur))

def bateria(m, ini, compassos, b=.6, p=.5, c=.35, quatro=True):
    for k in range(compassos*8):
        tb = ini + k*B/2
        if k % 2 == 0 and (quatro or k % 8 in (0, 4)): colocar(m, bumbo(), tb, b)
        if k % 8 in (2, 6): colocar(m, palma(), tb, p)
        colocar(m, chimbal(k % 8 == 7), tb, c)


# 1. Costura: pizzicato leve e a máquina marcando o tempo
def costura():
    D = 16.; m, e = telas(D)
    ac = [(48, 64, 67, 72), (45, 64, 69, 72), (41, 65, 69, 72), (43, 65, 67, 71)]
    mel = [(76,1),(79,.5),(76,.5),(72,1),(67,1), (69,1),(72,.5),(76,.5),(74,2), (77,1),(76,.5),(74,.5),(72,1),(69,1), (71,1),(74,.5),(79,.5),(77,2)]
    for c in range(8):
        a = ac[c % 4]
        for b in range(4):
            colocar(m, tuba(a[0] if b % 2 == 0 else a[0] + 7), c*2 + b*B, .3)
            colocar(m, pizz(a[1 + b % 3]), c*2 + b*B + B/2, .22); colocar(m, pizz(a[3 - b % 3]), c*2 + b*B + .375, .1)
    for ini in (0, 8):
        b = 0
        for n, d in mel:
            colocar(m, pizz(n, .7), ini + b*B, .32)
            if ini: colocar(m, sino(n + 12), ini + b*B, .13)
            b += d
    bateria(m, 4, 5, .35, .2, .2); bateria(m, 11, 2, .5, .35, .3)
    for k in range(int(9.3/.125)):  # máquina de costura
        if .2 < k*.125 < 2.9 or 3.7 < k*.125 < 9.2: colocar(e, chiado(.03, 3000), k*.125, .5 if k % 2 == 0 else .25)
    colocar(e, whoosh(.8), q(88), .5); colocar(e, whoosh(1.5), q(288), .6); colocar(e, brilho(), q(332), 1.4)
    colocar(e, boing(), q(340), .6); colocar(e, whoosh(.6), q(386), .5); colocar(e, boing(), q(438), .4)
    salva("costura", D, m, e)

# 2. Painel: batida eletrônica e motor
def painel():
    D = 16.; m, e = telas(D)
    raiz = [45, 41, 48, 43]; ac = [(57,60,64), (57,60,65), (55,60,64), (55,59,62)]
    for c in range(1, 8):
        r, a = raiz[c % 4], ac[c % 4]; forte = c >= 5
        if c != 4:
            for k in range(16): colocar(m, serra(r - 12 if k % 4 else r, .12, 500 + 90*c), c*2 + k*.125, .2)
        for k, n in enumerate((0, 1, 2, 1, 0, 2, 1, 2)): colocar(m, serra(a[n] + 12, .2, 1200 + 350*c), c*2 + k*B/2, .06 + .02*forte)
        colocar(m, pad([nota(x) for x in a], 2.3), c*2, 1.1)
    bateria(m, 3.5, 3, .6, .45, .35); bateria(m, 10, 3, .75, .6, .45)
    for k, n in enumerate((76, 79, 81, 84, 81, 79, 76, 79)): colocar(m, serra(n, .4, 4500), 10 + k*B*.75, .1)
    colocar(e, pop(500), q(40), 1); colocar(e, tique(), q(42), 2)
    colocar(e, motor(2.2, ([0,.1,.3,.55,.75,1], [30,45,150,190,80,55])), q(48), .8)
    for i in range(12): colocar(e, tique(), q(105 + 15*i), 1.6); colocar(e, pop(500 + 45*i), q(105 + 15*i), .3)
    for t0 in (210, 240, 270): colocar(e, sino(88, .5), q(t0), .25)
    colocar(e, motor(1.6, ([0,.7,.9,1], [70,230,240,120])), q(255), .8); colocar(e, subida(1), q(270), .7)
    colocar(e, impacto(), q(300), 1.3); colocar(e, brilho(), q(304), 1.5); colocar(e, whoosh(.6), q(386), .5); colocar(e, boing(), q(438), .4)
    salva("painel", D, m, e)

# 3. Projeto: marimba e lápis no papel
def projeto():
    D = 16.; m, e = telas(D)
    ac = [(50, 66, 69, 73), (47, 66, 69, 74), (43, 66, 71, 74), (45, 64, 69, 73)]
    mel = [(78,.75),(81,.75),(78,.5),(74,2), (78,.75),(76,.75),(74,.5),(69,2), (71,.75),(74,.75),(78,.5),(83,1),(81,1), (76,.75),(78,.75),(76,.5),(73,2)]
    for c in range(8):
        a = ac[c % 4]
        for b, k in enumerate((0, 1.5, 2, 3.5)): colocar(m, tuba(a[0] if b != 2 else a[0] + 7, .5), c*2 + k*B, .32)
        for k in range(8): colocar(m, marimba(a[1 + (k*2) % 3]), c*2 + k*B/2, .16 if k % 2 else .24)
        colocar(m, pad([nota(x) for x in a[1:]], 2.4), c*2, 1.2)
    for ini in (0, 8):
        b = 0
        for n, d in mel: colocar(m, marimba(n, .9), ini + b*B, .36); b += d
    bateria(m, 4, 4, .4, .22, .22, False); bateria(m, 12, 2, .4, .25, .22, False); bateria(m, 10.5, 1, .6, .45, .3)
    for i in range(8): colocar(e, lapis(.75), q(max(0, 10*i - 12)), .6)
    for t0 in (10, 120, 150, 180): colocar(e, lapis(.45), q(t0), 1)
    colocar(e, subida(1.7), q(241), .5); colocar(e, brilho(), q(292), 1.3)
    colocar(e, impacto(), q(315), 1.3); colocar(e, lapis(.6), q(322), 1); colocar(e, boing(), q(341), .5)
    colocar(e, whoosh(.6), q(386), .5); colocar(e, boing(), q(438), .4); colocar(e, lapis(.7), q(426), .7)
    salva("projeto", D, m, e)

# 4. Jogo: som de videogame antigo
def jogo():
    D = 18.; m, e = telas(D)
    ac = [(48,[60,64,67]), (43,[59,62,67]), (45,[60,64,69]), (41,[60,65,69])]
    mel = [72,0,76,79, 84,79,76,79, 74,0,79,83, 86,83,79,74, 76,0,81,84, 88,84,81,76, 77,81,84,89, 88,86,84,79]
    def trecho(ini, comps, vol):
        for c in range(comps):
            r, a = ac[c % 4]
            for k in range(8):
                tb = ini + c*2 + k*B/2
                colocar(m, triang(r - 12 + (12 if k % 2 else 0), .22), tb, .32)
                n = mel[(c*8 + k) % 32]
                if n: colocar(m, pulso(n, .22), tb, .16*vol)
                for z in range(3): colocar(m, pulso(a[z], .06, .5), tb + z*B/6, .045)
                colocar(m, chiado(.05 if k % 4 != 2 else .16, 1500 if k % 4 == 2 else 6000), tb, .3 if k % 4 == 2 else .12)
                if k % 4 == 0: colocar(m, bumbo(), tb, .45)
    for k, n in enumerate((60, 64, 67, 72)): colocar(m, pulso(n, .2, .5), k*.25, .15)
    trecho(2, 3, 1)
    for k in range(16): colocar(m, pulso(72 + (k % 4)*4, .1), 10 + k*.125, .1)      # placar contando
    trecho(12.5, 1, 1); trecho(14.5, 1, 1)
    for k, n in enumerate((72, 76, 79, 84, 88, 91, 96)): colocar(m, pulso(n, .5 if n == 96 else .12), 16.5 + k*.07, .16)
    colocar(e, slide(72, 84, .12), q(44), .2)
    for i in range(12):
        colocar(e, pulso(83, .07, .5), q(60 + 15*i), .3); colocar(e, pulso(88, .22, .5), q(62 + 15*i), .3)
        if i % 2: colocar(e, slide(55, 74, .2), q(48 + 15*i), .16)
    colocar(e, boing(), q(252), 1); colocar(e, slide(50, 98, .75), q(264), .3); colocar(e, chiado(.5, 800), q(264), .5)
    colocar(e, impacto(), q(300), .5); colocar(e, slide(90, 55, .45), q(373), .22); colocar(e, impacto(), q(387), .8)
    for t0 in (387, 402, 417, 432): colocar(e, chiado(.4, 900)*3, q(t0), .5); colocar(e, fogo(), q(t0), .4)
    salva("jogo", D, m, e)

# 5. Mundo: Auld Lang Syne em levada de viagem
def mundo():
    D = 20.; m, e = telas(D)
    F, G, A, C, Dd = 65, 67, 69, 72, 74
    verso = [(F,1.5),(F,.5),(F,1),(A,1), (G,1.5),(F,.5),(G,1),(A,1), (F,1.5),(F,.5),(A,1),(C,1), (Dd,3),(Dd,1)]
    refr = [(C,1.5),(A,.5),(A,1),(F,1), (G,1.5),(F,.5),(G,1),(Dd,1), (C,1.5),(A,.5),(A,1),(C,1), (Dd,4)]
    ac = [(41,(57,60,65)), (48,(58,60,64)), (41,(57,60,65)), (46,(58,62,65))]
    for n in (53, 60, 65, 69): colocar(m, sino(n + 12, 1.9), 0, .15)
    for ini, seq, forte in ((2, verso, 0), (10, refr, 1)):
        b = ini/B
        for n, d in seq:
            colocar(m, pizz(n + 12, .8), b*B, .34); colocar(m, sino(n + 12), b*B, .13)
            if forte: colocar(m, metal([n], d*B), b*B, .1)
            b += d
        for c in range(4):
            r, a = ac[c]
            for k in range(8):
                tb = ini + c*2 + k*B/2
                if k in (0, 3, 4, 6): colocar(m, tuba(r + (7 if k == 4 else 0)), tb, .34)
                if k % 2: colocar(m, pizz(a[k % 3]), tb, .24); colocar(m, pizz(a[(k + 1) % 3] + 12), tb, .1)
        bateria(m, ini, 4, .5 + .15*forte, .3 + .25*forte, .3)
    for ns in ((41, 57, 60, 65, 77),):
        for n in ns: colocar(m, sino(n, 1.9), 18, .2)
    for k, n in enumerate((77, 81, 84, 89)): colocar(m, sino(n, 1.6), 18 + k*.12, .18)
    for i in range(7):
        colocar(e, whoosh(.6), q(58 + 45*i), .5); colocar(e, impacto(), q(74 + 45*i), .4); colocar(e, sino(77 + (0,2,4,5,7,9,12)[i], 1), q(74 + 45*i), .4)
    colocar(e, whoosh(1), q(375), .7)
    for t0 in (407, 420, 435, 450, 459): colocar(e, fogo(), q(t0), .8)
    colocar(e, whoosh(.6), q(491), .5); colocar(e, boing(), q(543), .4)
    salva("mundo", D, m, e)

for g in (costura, painel, projeto, jogo, mundo): g()
