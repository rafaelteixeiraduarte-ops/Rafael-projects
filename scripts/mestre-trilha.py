"""Gera a trilha do anúncio Mestre das TV's (música própria, sem direitos de terceiros)."""
import sys, wave
import numpy as np

SR, DUR = 48000, 23.0
N = int(SR * DUR)
mix = np.zeros(N)
rng = np.random.default_rng(7)

def poe(t, s, g):
    i = int(t * SR)
    if i < N:
        s = s[: N - i]
        mix[i : i + len(s)] += s * g

def eixo(d):
    return np.arange(int(d * SR)) / SR

def nota(m, d, dec):
    t = eixo(d); f = 440 * 2 ** ((m - 69) / 12)
    s = sum(np.sin(2 * np.pi * f * k * t) / k**1.6 for k in (1, 2, 3, 4))
    return s * np.exp(-t * dec) * np.minimum(1, t / 0.004) * np.minimum(1, (d - t) / 0.02)

def bumbo():
    t = eixo(0.28)
    return np.sin(2 * np.pi * (48 * t + 5 * (1 - np.exp(-t * 32)))) * np.exp(-t * 13)

def ruido(d, dec):
    t = eixo(d); r = rng.normal(0, 1, len(t))
    return np.diff(r, prepend=0) * np.exp(-t * dec)

# Suspense depois que a TV apaga (1,0 s) até o técnico aparecer (6,5 s).
poe(0.95, bumbo(), 0.9)
for k in range(5):
    poe(1.5 + k, nota(38, 0.9, 4), 0.22)

# Parte alegre: 120 bpm, compasso de 2 s, a partir do técnico.
INI = 6.5
ACORDES = [(48, (60, 64, 67)), (43, (59, 62, 67)), (45, (60, 64, 69)), (41, (60, 65, 69))]
MELODIA = [76, None, 79, 76, 74, None, 72, None]
for b in range(8):
    baixo, ac = ACORDES[b % 4]
    t0 = INI + 2 * b
    for q in range(4):
        poe(t0 + q * 0.5, bumbo(), 0.55)
        poe(t0 + q * 0.5 + 0.25, ruido(0.06, 70), 0.05)
        poe(t0 + q * 0.5, nota(baixo, 0.24, 6), 0.26)
        for n in ac:
            poe(t0 + q * 0.5 + 0.25, nota(n, 0.22, 12), 0.09)
        if q % 2:
            poe(t0 + q * 0.5, ruido(0.16, 24), 0.13)
    if t0 >= 11:
        for e, m in enumerate(MELODIA):
            if m:
                poe(t0 + e * 0.25, nota(m, 0.4, 7), 0.11)
for t in (6.5, 11.0, 16.0):
    poe(t, ruido(1.0, 5), 0.07)
# Assinatura final.
corte = int(22.0 * SR)
mix[corte:] *= np.exp(-np.arange(N - corte) / SR * 12)
for n in (48, 60, 64, 67, 72):
    poe(22.0, nota(n, 1.0, 3), 0.14)

mix = np.tanh(mix * 1.1)
mix = mix / np.abs(mix).max() * 0.8
with wave.open(sys.argv[1], "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((mix * 32767).astype("<i2").tobytes())
