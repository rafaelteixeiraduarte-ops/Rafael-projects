"""Gera uma trilha leve e animada de 20s para vídeos UGC (sintetizada, sem direitos autorais).

Uso: python3 scripts/gerar_trilha_ugc.py
Saída: public/ugc-trilha.wav
"""

from pathlib import Path

import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt

SR = 44100
DURACAO = 20.0
N = int(SR * DURACAO)
BPM = 104
BATIDA = 60 / BPM
rng = np.random.default_rng(3)
SAIDA = Path(__file__).resolve().parent.parent / "public" / "ugc-trilha.wav"


def t_de(seg):
    return np.arange(int(SR * seg)) / SR


def nota(midi):
    return 440.0 * 2 ** ((midi - 69) / 12)


def filtro(x, tipo, freq):
    return sosfilt(butter(4, freq, btype=tipo, fs=SR, output="sos"), x)


def colocar(trilha, som, inicio, ganho=1.0):
    i = int(inicio * SR)
    if i >= len(trilha):
        return
    fim = min(len(trilha), i + len(som))
    trilha[i:fim] += som[: fim - i] * ganho


def pluck(midi, dur=0.5):
    t = t_de(dur)
    f = nota(midi)
    onda = np.sin(2 * np.pi * f * t) + 0.35 * np.sin(4 * np.pi * f * t) + 0.12 * np.sin(6 * np.pi * f * t)
    return onda * np.minimum(t / 0.004, 1) * np.exp(-t * 6)


def pad(midis, dur):
    t = t_de(dur)
    som = sum(np.sin(2 * np.pi * nota(m) * t) + 0.5 * np.sin(2 * np.pi * nota(m) * 1.003 * t) for m in midis)
    env = np.minimum(t / 0.3, 1) * np.minimum((dur - t) / 0.3, 1)
    return som * env / len(midis)


def bumbo():
    t = t_de(0.35)
    freq = 50 + 90 * np.exp(-t * 30)
    return np.sin(2 * np.pi * np.cumsum(freq) / SR) * np.exp(-t * 9)


def palma():
    t = t_de(0.18)
    return filtro(rng.normal(0, 1, len(t)), "bandpass", [900, 3000]) * np.exp(-t * 25) * 0.6


def chimbal():
    t = t_de(0.05)
    return filtro(rng.normal(0, 1, len(t)), "highpass", 8000) * np.exp(-t * 80) * 0.3


# Acordes: C - G - Am - F (um compasso de 4 batidas cada)
ACORDES = [[60, 64, 67], [55, 59, 62], [57, 60, 64], [53, 57, 60]]
BAIXOS = [36, 31, 33, 29]

musica = np.zeros(N)
compasso = 4 * BATIDA
n_compassos = int(DURACAO / compasso) + 1
for c in range(n_compassos):
    inicio = c * compasso
    acorde = ACORDES[c % 4]
    colocar(musica, pad(acorde, compasso), inicio, 0.18)
    colocar(musica, pluck(BAIXOS[c % 4], 0.8), inicio, 0.35)
    colocar(musica, pluck(BAIXOS[c % 4], 0.6), inicio + 2.5 * BATIDA, 0.25)
    # arpejo leve em colcheias
    for k in range(8):
        m = acorde[[0, 1, 2, 1][k % 4]] + 12
        colocar(musica, pluck(m, 0.4), inicio + k * BATIDA / 2, 0.12)
    for b in range(4):
        tb = inicio + b * BATIDA
        colocar(musica, bumbo(), tb, 0.55 if b in (0, 2) else 0.0)
        if b in (1, 3):
            colocar(musica, palma(), tb, 0.35)
        colocar(musica, chimbal(), tb + BATIDA / 2, 0.5)

# fade de entrada e saída
t = np.arange(N) / SR
musica *= np.minimum(t / 0.5, 1) * np.minimum((DURACAO - t) / 1.5, 1)
musica /= np.max(np.abs(musica)) + 1e-9
musica *= 0.8

estereo = np.stack([musica, np.roll(musica, 200)], axis=1)
wavfile.write(SAIDA, SR, (estereo * 32767).astype(np.int16))
print(f"Salvo em {SAIDA}")
