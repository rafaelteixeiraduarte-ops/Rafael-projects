"""Instrumentos sintetizados usados nas trilhas de fim de ano."""

import numpy as np
from gerar_audio_tachis import SR, t_de, filtro, nota, rng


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
