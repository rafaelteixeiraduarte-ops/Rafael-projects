# Gera uma versão curta de "Jingle Bells" (domínio público) com sons de sino.
# Uso: python3 scripts/gerar-jingle.py public/natal-jingle.wav
import sys, wave
import numpy as np

SR = 44100
BPM = 120
Q = 60 / BPM
INICIO = 0.6
DUR_TOTAL = 29.5

N = {"C4":261.63,"E4":329.63,"F4":349.23,"G4":392.0,"A4":440.0,"B3":246.94,
     "C5":523.25,"D5":587.33,"E5":659.25,"F5":698.46,"G5":783.99,"C3":130.81,"F3":174.61,"G3":196.0}

# (nota, duração em tempos)
melodia = [
 ("E5",1),("E5",1),("E5",2), ("E5",1),("E5",1),("E5",2),
 ("E5",1),("G5",1),("C5",1.5),("D5",.5), ("E5",4),
 ("F5",1),("F5",1),("F5",1.5),("F5",.5), ("F5",1),("E5",1),("E5",1),("E5",.5),("E5",.5),
 ("G5",1),("G5",1),("F5",1),("D5",1), ("C5",4),
]
acordes = ["C","C","C","C","F","C","G","C"]
ACORDE = {"C":["C3","E4","G4"],"F":["F3","A4","C5"],"G":["G3","B3","F4"]}

out = np.zeros(int(SR*DUR_TOTAL))

def soma(sinal, t):
    i = int(t*SR); j = min(len(out), i+len(sinal))
    out[i:j] += sinal[:j-i]

def sino(f, dur, vol):
    n = int(SR*(dur+1.2)); t = np.arange(n)/SR
    s = (np.sin(2*np.pi*f*t)*np.exp(-t*3)
         + .5*np.sin(2*np.pi*f*2.0*t)*np.exp(-t*5)
         + .25*np.sin(2*np.pi*f*3.01*t)*np.exp(-t*8)
         + .12*np.sin(2*np.pi*f*4.2*t)*np.exp(-t*12))
    s *= np.minimum(1, t/0.004)
    return s*vol

def pad(fs, dur, vol):
    n = int(SR*(dur+.3)); t = np.arange(n)/SR
    s = sum(np.sin(2*np.pi*f*t)+.3*np.sin(2*np.pi*2*f*t) for f in fs)
    env = np.minimum(1, t/0.25)*np.clip((dur+.3-t)/0.4, 0, 1)
    return s*env*vol

def guizo(vol):
    n = int(SR*0.18); t = np.arange(n)/SR
    ruido = np.random.default_rng(len(out)).standard_normal(n)
    ruido = np.diff(np.concatenate([[0], ruido]))  # agudo
    tremor = 0.6+0.4*np.sin(2*np.pi*38*t)
    return ruido*np.exp(-t*28)*tremor*vol

t = INICIO
for nota, d in melodia:
    soma(sino(N[nota], d*Q, .32), t); t += d*Q
fim_musica = t
for k, a in enumerate(acordes):
    soma(pad([N[x] for x in ACORDE[a]], 4*Q, .045), INICIO + k*4*Q)
    soma(sino(N[ACORDE[a][0]]*2, 1, .10), INICIO + k*4*Q)
b = INICIO
while b < fim_musica:
    soma(guizo(.09 if ((b-INICIO)/Q) % 1 == 0 else .05), b); b += Q/2
# intervalo: sininhos brilhando (cena da van voando / mensagem)
REPRISE = 21.5
soma(pad([N["C3"],N["E4"],N["G4"]], REPRISE - fim_musica, .04), fim_musica)
rng = np.random.default_rng(7)
brilhos = [N["C5"]*2, N["E5"]*2, N["G5"]*2, N["G5"], N["E5"]]
tb = fim_musica + 0.5
while tb < REPRISE - 0.3:
    soma(sino(brilhos[rng.integers(len(brilhos))], .5, .07), tb); tb += Q/2

def whoosh(t0, dur, vol):
    n = int(SR*dur); tt = np.arange(n)/SR
    r = np.random.default_rng(int(t0*100)).standard_normal(n)
    k = 30; r = np.convolve(r, np.ones(k)/k, mode="same")
    env = np.sin(np.pi*tt/dur)**2
    soma(r*env*vol*6, t0)
whoosh(9.3, 1.6, .5)     # van voando na frente da lua
whoosh(26.6, 1.2, .4)    # zoom da logo

# reprise: últimos 4 compassos, terminando no zoom da logo
reprise = [("F5",1),("F5",1),("F5",1.5),("F5",.5), ("F5",1),("E5",1),("E5",1),("E5",.5),("E5",.5),
           ("G5",1),("G5",1),("F5",1),("D5",1), ("C5",4)]
t = REPRISE
for nota, d in reprise:
    soma(sino(N[nota], d*Q, .32), t); t += d*Q
for k, a in enumerate(["F","C","G","C"]):
    soma(pad([N[x] for x in ACORDE[a]], 4*Q, .045), REPRISE + k*4*Q)
    soma(sino(N[ACORDE[a][0]]*2, 1, .10), REPRISE + k*4*Q)
b2 = REPRISE
while b2 < REPRISE + 12*Q:
    soma(guizo(.09 if ((b2-REPRISE)/Q) % 1 == 0 else .05), b2); b2 += Q/2
fim_musica = REPRISE + 12*Q
# acorde final brilhante
for f in [N["C5"],N["E5"],N["G5"],N["C5"]*2]:
    soma(sino(f, 2, .12), fim_musica)

out /= np.max(np.abs(out)) / 0.85
fade = int(SR*1.0); out[-fade:] *= np.linspace(1, 0, fade)
pcm = (out*32767).astype(np.int16)
with wave.open(sys.argv[1], "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
print("ok, música termina em", round(fim_musica,2), "s")
