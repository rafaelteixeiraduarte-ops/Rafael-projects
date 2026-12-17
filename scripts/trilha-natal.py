# Gera uma trilha natalina (Jingle Bells, domínio público) sintetizada do zero.
# Uso: python3 scripts/trilha-natal.py public/confra-trilha.wav
import sys, wave
import numpy as np

SR = 44100
BPM = 120
B = 60 / BPM  # segundos por batida
TOTAL_BEATS = 116
N = int(SR * TOTAL_BEATS * B) + SR * 2
L = np.zeros(N); R = np.zeros(N)

NOTE = {"C": -9, "D": -7, "E": -5, "F": -4, "G": -2, "A": 0, "B": 2}
def f(n, oct=4):
    return 440 * 2 ** ((NOTE[n] + 12 * (oct - 4)) / 12)

def add(sig, t, pan=0.0, gain=1.0):
    i = int(t * SR); j = min(N, i + len(sig))
    if i >= N: return
    s = sig[: j - i] * gain
    L[i:j] += s * (1 - pan) ** 0.5
    R[i:j] += s * (1 + pan) ** 0.5

def env(dur, decay):
    t = np.arange(int(dur * SR)) / SR
    a = np.minimum(1, t / 0.004)
    return t, a * np.exp(-t / decay)

def bell(freq, dur=1.6):
    t, e = env(dur, 0.45)
    s = (np.sin(2*np.pi*freq*t) + 0.45*np.sin(2*np.pi*freq*2.756*t)*np.exp(-t/0.15)
         + 0.25*np.sin(2*np.pi*freq*5.404*t)*np.exp(-t/0.06) + 0.3*np.sin(2*np.pi*freq*2*t))
    return s * e * 0.35

def piano(freq, dur=1.0):
    t, e = env(dur, 0.35)
    s = sum(np.sin(2*np.pi*freq*k*t) / k**1.4 for k in range(1, 7))
    return s * e * 0.18

def bass(freq, dur=0.9):
    t, e = env(dur, 0.3)
    s = np.sin(2*np.pi*freq*t) + 0.3*np.sin(2*np.pi*freq*2*t)
    return s * e * 0.45

rng = np.random.default_rng(7)
def sleigh(gain=1.0):
    t, e = env(0.18, 0.04)
    n = rng.standard_normal(len(t))
    n = np.diff(np.diff(n, prepend=0), prepend=0)  # deixa só o agudo
    mod = 1 + 0.6*np.sin(2*np.pi*28*t)
    return n * e * mod * 0.05 * gain

def kick():
    t, e = env(0.3, 0.09)
    fr = 50 + 90*np.exp(-t/0.03)
    return np.sin(2*np.pi*np.cumsum(fr)/SR) * e * 0.5

# Melodia (nota, oitava, duração em batidas)
l1 = [("B",4,1),("B",4,1),("B",4,2),("B",4,1),("B",4,1),("B",4,2),("B",4,1),("D",5,1),("G",4,1.5),("A",4,.5),("B",4,4)]
l2 = [("C",5,1),("C",5,1),("C",5,1.5),("C",5,.5),("C",5,1),("B",4,1),("B",4,1),("B",4,.5),("B",4,.5),("B",4,1),("A",4,1),("A",4,1),("B",4,1),("A",4,2),("D",5,2)]
l4 = l2[:10] + [("D",5,1),("D",5,1),("C",5,1),("A",4,1),("G",4,4)]
CH = {"G":[("G",3),("B",3),("D",4)],"C":[("C",4),("E",4),("G",4)],"A7":[("A",3),("C",4),("E",4)],
      "D7":[("D",4),("F",4),("A",4)],"Em":[("E",4),("G",4),("B",4)]}
ROOT = {"G":("G",2),"C":("C",3),"A7":("A",2),"D7":("D",3),"Em":("E",2)}
# A7 com dó sustenido e D7 com fá sustenido
def chord_freqs(c):
    fs = []
    for n, o in CH[c]:
        x = f(n, o)
        if (c == "A7" and n == "C") or (c == "D7" and n == "F"): x *= 2 ** (1/12)
        fs.append(x)
    return fs

melody = []  # (início em batidas, freq, dur)
chords = []  # um acorde por compasso
beat = 0.0
# introdução: 2 compassos (só acompanhamento)
chords += ["G", "D7"]; beat = 8
# refrão completo
for line, cs in [(l1, ["G"]*4), (l2, ["C","G","A7","D7"]), (l1, ["G"]*4), (l4, ["C","G","D7","G"])]:
    for n, o, d in line:
        melody.append((beat, f(n, o), d)); beat += d
    chords += cs
# segunda metade de novo, uma oitava acima
for line, cs in [(l1, ["G"]*4), (l4, ["C","G","D7","G"])]:
    for n, o, d in line:
        melody.append((beat, f(n, o+1), d)); beat += d
    chords += cs
# final: 3 compassos
chords += ["C", "D7", "G"]
end_beat = beat + 12

for b0, fr, d in melody:
    add(bell(fr), b0*B, pan=0.15, gain=1.0)
    add(piano(fr/2, max(0.4, d*B)), b0*B, pan=-0.1, gain=0.8)

for bar, c in enumerate(chords):
    t0 = bar * 4 * B
    last = bar == len(chords) - 1
    rn, ro = ROOT[c]
    if last:
        add(bass(f(rn, ro), 3.0), t0)
        for fr in chord_freqs(c): add(piano(fr, 3.0), t0, pan=-0.3, gain=0.9)
        for k, n in enumerate([("G",5),("B",5),("D",6),("G",6)]):
            add(bell(f(*n)), t0 + k*0.12, pan=0.3, gain=0.6)
        continue
    add(bass(f(rn, ro)), t0); add(bass(f(rn, ro) * 1.5), t0 + 2*B)
    add(kick(), t0); add(kick(), t0 + 2*B)
    for k in (1, 3):
        for fr in chord_freqs(c): add(piano(fr, 0.4), t0 + k*B, pan=-0.3, gain=0.7)
    for e in range(8):
        add(sleigh(1.0 if e % 2 else 0.6), t0 + e*B/2, pan=0.4)

# reverb simples
for d, g in [(0.031, .25), (0.047, .2), (0.083, .15), (0.137, .1), (0.211, .07)]:
    k = int(d*SR)
    L[k:] += L[:-k]*g*0.6; R[k:] += R[:-k]*g*0.6

dur = end_beat * B + 1.5
n = int(dur*SR)
st = np.stack([L[:n], R[:n]], 1)
fade = int(1.5*SR); st[-fade:] *= np.linspace(1, 0, fade)[:, None]
st = st / np.abs(st).max() * 0.89
with wave.open(sys.argv[1], "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((st*32767).astype(np.int16).tobytes())
print("duração", round(dur, 2), "s")
