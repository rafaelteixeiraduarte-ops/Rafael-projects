"""Gera a trilha e os efeitos sonoros do vídeo Tachi-S (tudo sintetizado, sem direitos autorais).

Uso: python3 scripts/gerar_audio_tachis.py
Saída: public/tachis-trilha.wav e public/tachis-efeitos.wav
"""

from pathlib import Path

import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt

SR = 44100
DURACAO = 30.0
N = int(SR * DURACAO)
rng = np.random.default_rng(7)
PASTA = Path(__file__).resolve().parent.parent / "public"


def t_de(seg):
    return np.arange(int(SR * seg)) / SR


def env(n, ataque=0.005, queda=0.2):
    t = np.arange(n) / SR
    a = np.clip(t / max(ataque, 1e-6), 0, 1)
    return a * np.exp(-t / queda)


def colocar(trilha, som, inicio, ganho=1.0):
    i = int(inicio * SR)
    if i >= len(trilha):
        return
    fim = min(len(trilha), i + len(som))
    trilha[i:fim] += som[: fim - i] * ganho


def filtro(x, tipo, freq):
    sos = butter(4, freq, btype=tipo, fs=SR, output="sos")
    return sosfilt(sos, x)


def nota(midi):
    return 440.0 * 2 ** ((midi - 69) / 12)


# ---------- Instrumentos ----------

def bumbo():
    t = t_de(0.45)
    freq = 45 + 110 * np.exp(-t * 28)
    fase = 2 * np.pi * np.cumsum(freq) / SR
    clique = rng.normal(0, 1, len(t)) * np.exp(-t * 300) * 0.3
    return (np.sin(fase) * np.exp(-t * 7) + clique) * 0.9


def chimbal(aberto=False):
    t = t_de(0.25 if aberto else 0.06)
    ruido = filtro(rng.normal(0, 1, len(t)), "highpass", 7000)
    return ruido * np.exp(-t * (14 if aberto else 70)) * 0.25


def palma():
    t = t_de(0.3)
    ruido = filtro(rng.normal(0, 1, len(t)), "bandpass", [900, 3000])
    e = np.zeros(len(t))
    for d in (0, 0.012, 0.024):
        e += np.where(t >= d, np.exp(-(t - d) * 60), 0)
    return ruido * (e + np.exp(-t * 12) * 0.5) * 0.35


def baixo(freq, dur):
    t = t_de(dur)
    onda = np.sign(np.sin(2 * np.pi * freq * t)) * 0.5 + np.sin(2 * np.pi * freq * t)
    onda = filtro(onda, "lowpass", 400)
    e = np.clip(t / 0.01, 0, 1) * np.clip((dur - t) / 0.05, 0, 1)
    return onda * e * 0.35


def pad(freqs, dur):
    t = t_de(dur)
    s = np.zeros(len(t))
    for f in freqs:
        for desafino in (-0.004, 0.004):
            s += np.sin(2 * np.pi * f * (1 + desafino) * t + rng.uniform(0, 6))
    e = np.clip(t / 0.6, 0, 1) * np.clip((dur - t) / 0.6, 0, 1)
    return filtro(s, "lowpass", 2500) * e * 0.05


def arpejo(freq):
    t = t_de(0.22)
    s = np.sin(2 * np.pi * freq * t) + 0.3 * np.sin(2 * np.pi * freq * 2 * t)
    return s * env(len(t), 0.003, 0.08) * 0.09


# ---------- Efeitos ----------

def whoosh(dur=0.55, sobe=True):
    t = t_de(dur)
    ruido = rng.normal(0, 1, len(t))
    # varre o filtro de grave para agudo (ou o contrário)
    saida = np.zeros(len(t))
    blocos = 24
    tam = len(t) // blocos
    for b in range(blocos):
        p = b / (blocos - 1)
        f = 300 + 4500 * p if sobe else 4800 - 4500 * p
        f = float(np.clip(f, 200, 8000))
        seg = ruido[b * tam : (b + 1) * tam]
        saida[b * tam : (b + 1) * tam] = filtro(seg, "bandpass", [f * 0.7, f * 1.3])
    e = np.sin(np.pi * np.clip(t / dur, 0, 1)) ** 2
    return saida * e * 0.6


def impacto():
    t = t_de(1.6)
    grave = np.sin(2 * np.pi * (38 + 60 * np.exp(-t * 10)) * t) * np.exp(-t * 2.5)
    ruido = filtro(rng.normal(0, 1, len(t)), "lowpass", 1800) * np.exp(-t * 6) * 0.5
    return (grave + ruido) * 0.8


def subida(dur):
    t = t_de(dur)
    ruido = filtro(rng.normal(0, 1, len(t)), "highpass", 1500)
    tom = np.sin(2 * np.pi * np.cumsum(200 + 1400 * (t / dur) ** 2) / SR)
    e = (t / dur) ** 2
    return (ruido * 0.25 + tom * 0.15) * e


def tique():
    t = t_de(0.03)
    return np.sin(2 * np.pi * 2200 * t) * np.exp(-t * 200) * 0.25


def pop(freq=900):
    t = t_de(0.12)
    f = freq * (1 + 0.8 * np.exp(-t * 60))
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(t), 0.001, 0.035) * 0.45


def brilho():
    t = t_de(0.9)
    s = sum(np.sin(2 * np.pi * f * t) for f in (2093, 2637, 3136, 4186))
    return s * env(len(t), 0.01, 0.25) * 0.05


# ---------- Trilha ----------

def gerar_trilha():
    m = np.zeros(N)
    bpm = 120
    batida = 60 / bpm
    inicio = 0.45  # a música entra junto com o impacto da logo
    # Progressão em lá menor: Am - F - C - G (2 compassos cada acorde)
    acordes = [(57, [57, 60, 64]), (53, [53, 57, 60]), (48, [55, 60, 64]), (55, [55, 59, 62])]
    compasso = batida * 4
    tempo = inicio
    idx = 0
    while tempo < DURACAO:
        raiz, notas = acordes[(idx // 2) % 4]
        colocar(m, pad([nota(n) for n in notas], compasso + 0.6), tempo)
        for b in range(4):
            tb = tempo + b * batida
            colocar(m, bumbo(), tb)
            if b in (1, 3):
                colocar(m, palma(), tb)
            for meia in (0, 0.5):
                colocar(m, chimbal(aberto=(meia == 0.5 and b == 3)), tb + meia * batida)
            for semi in range(2):
                colocar(m, baixo(nota(raiz - 12), batida / 2 * 0.9), tb + semi * batida / 2)
            seq = [notas[0], notas[1], notas[2], notas[1]]
            for k in range(2):
                colocar(m, arpejo(nota(seq[(b * 2 + k) % 4] + 12)), tb + k * batida / 2)
        tempo += compasso
        idx += 1
    # leve abafada no início e fade no fim
    t = np.arange(N) / SR
    m *= np.clip((t - inicio) / 0.05, 0, 1)
    m *= np.clip((DURACAO - t) / 1.2, 0, 1)
    return m


def gerar_efeitos():
    e = np.zeros(N)
    colocar(e, subida(0.42), 0.0)
    colocar(e, impacto(), 0.42)
    colocar(e, brilho(), 0.75)
    # trocas de cena
    for t in (3.35, 6.85, 10.85, 15.85):  # trocas de cena
        colocar(e, whoosh(), t)
    # contador 1900 -> 1954 (frames 110 a 150), cada vez mais devagar
    for i in range(16):
        p = i / 15
        colocar(e, tique(), 3.67 + 1.33 * (1 - (1 - p) ** 2))
    colocar(e, impacto() * 0.6, 5.02)
    colocar(e, brilho(), 7.0 + 48 / 30)
    # palavras CONFORTO / SEGURANÇA / QUALIDADE
    for i in range(3):
        colocar(e, pop(700 + i * 150), 7.67 + i * 0.4)
    # mapa: estados destacados, pinos caindo e linha entre as plantas
    colocar(e, whoosh(0.9), 12.0, 0.6)
    colocar(e, pop(500), 13.4)
    colocar(e, pop(560), 13.8)
    colocar(e, impacto() * 0.35, 13.4)
    colocar(e, impacto() * 0.35, 13.8)
    colocar(e, whoosh(0.8), 14.05, 0.5)
    colocar(e, brilho(), 14.75)
    # clientes: cartões dos carros entram
    colocar(e, whoosh(0.6), 16.25, 0.7)
    colocar(e, whoosh(0.6), 16.85, 0.7)
    colocar(e, pop(700), 17.0)
    colocar(e, pop(820), 17.6)
    colocar(e, brilho(), 18.1)
    colocar(e, whoosh(), 20.85)
    # mundo: câmera se afasta, arcos saem do Japão e os pinos acendem
    t0 = 21.0
    colocar(e, whoosh(1.4), t0 + 0.2, 0.7)
    colocar(e, pop(600), t0 + 40 / 30)
    for i in range(8):
        colocar(e, whoosh(0.35), t0 + (60 + i * 7) / 30, 0.18)
        colocar(e, pop(800 + i * 90), t0 + (60 + i * 7 + 22) / 30, 0.75)
    colocar(e, brilho(), t0 + 120 / 30)
    # logo final
    colocar(e, whoosh(), 26.85)
    colocar(e, impacto() * 0.7, 27.3)
    colocar(e, brilho(), 27.9)
    return e


def salvar(nome, x, pico):
    x = x / (np.max(np.abs(x)) + 1e-9) * pico
    est = np.stack([x, x], axis=1)
    wavfile.write(PASTA / nome, SR, (est * 32767).astype(np.int16))
    print("salvo", PASTA / nome)


if __name__ == "__main__":
    PASTA.mkdir(exist_ok=True)
    salvar("tachis-trilha.wav", gerar_trilha(), 0.8)
    salvar("tachis-efeitos.wav", gerar_efeitos(), 0.9)
