# Efeitos sonoros sintetizados do zero (whoosh, pop, bipe, impacto, tcharam).
# Uso: python3 scripts/efeitos-confra.py public/sfx
import sys, os, wave
import numpy as np
SR = 44100
rng = np.random.default_rng(3)
out = sys.argv[1]; os.makedirs(out, exist_ok=True)

def salvar(nome, x):
    x = x / (np.abs(x).max() + 1e-9) * 0.8
    st = np.stack([x, x], 1)
    with wave.open(f"{out}/{nome}.wav", "wb") as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((st * 32767).astype(np.int16).tobytes())

def tempo(d): return np.arange(int(d * SR)) / SR

def passa_banda(x, centro):
    # filtro simples variando no tempo (ressonador de 2 polos)
    y = np.zeros_like(x); y1 = y2 = 0.0; r = 0.97
    for i in range(len(x)):
        c = 2 * r * np.cos(2 * np.pi * centro[i] / SR)
        v = x[i] * (1 - r) + c * y1 - r * r * y2
        y[i] = v; y2 = y1; y1 = v
    return y

# whoosh: ruído com filtro que sobe e desce
t = tempo(0.55)
env = np.sin(np.pi * np.clip(t / 0.55, 0, 1)) ** 2
centro = 300 + 2500 * np.sin(np.pi * t / 0.55)
salvar("whoosh", passa_banda(rng.standard_normal(len(t)), centro) * env)

# pop: estalo curto descendo de tom (foto caindo na pilha)
t = tempo(0.18)
fr = 900 * np.exp(-t / 0.03) + 180
pop = np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-t / 0.04)
click = rng.standard_normal(len(t)) * np.exp(-t / 0.004) * 0.5
salvar("pop", pop + click)

# bipe da contagem
t = tempo(0.35)
salvar("bipe", (np.sin(2*np.pi*880*t) + 0.3*np.sin(2*np.pi*1760*t)) * np.exp(-t/0.12) * np.minimum(1, t/0.003))

# impacto grave
t = tempo(1.2)
fr = 40 + 120 * np.exp(-t / 0.05)
boom = np.sin(2*np.pi*np.cumsum(fr)/SR) * np.exp(-t/0.35)
boom += rng.standard_normal(len(t)) * np.exp(-t/0.03) * 0.4
salvar("impacto", boom)

# tcharam: arpejo de sinos + prato
t = tempo(2.5); x = np.zeros(len(t))
for k, f in enumerate([523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98]):
    i = int(k * 0.07 * SR); tt = t[: len(t) - i]
    x[i:] += (np.sin(2*np.pi*f*tt) + 0.4*np.sin(2*np.pi*f*2.76*tt)*np.exp(-tt/0.2)) * np.exp(-tt/0.6) * 0.5
prato = np.diff(rng.standard_normal(len(t)), prepend=0) * np.exp(-t/0.7) * 0.25
salvar("tcharam", x + prato)
print("ok")
