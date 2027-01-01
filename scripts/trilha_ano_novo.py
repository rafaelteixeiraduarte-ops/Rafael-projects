"""Monta a trilha do vídeo AnoNovo. Uso: python3 scripts/trilha_ano_novo.py PASTA_LIBRARY SAIDA.wav
Música "cozy acoustic" e efeitos CC0 da biblioteca kmilo93sd/agent-video-editor; fogos sintetizados aqui."""
import subprocess, sys, wave, numpy as np
lib, saida = sys.argv[1:3]; SR = 48000; B = .6; TOTAL = 34.8; VIRADA = 16 * B
def le(f, *a):
    r = subprocess.run(["ffmpeg", "-v", "error", *a, "-i", f"{lib}/{f}", "-ac", "2", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True)
    return np.frombuffer(r.stdout, np.float32).reshape(-1, 2).copy()
mix = np.zeros((int(TOTAL * SR), 2), np.float32)
def poe(x, t, g):
    i = max(0, int(t * SR)); x = x[:len(mix) - i]; mix[i:i + len(x)] += x * g
m = le("music/music-cozy-acoustic.mp3", "-ss", str(18.0 - VIRADA), "-t", str(TOTAL))
t = np.arange(len(m)) / SR
g = np.where(t < VIRADA - .02, 1.5, 1.0) * np.clip(t / .05, 0, 1) * np.clip((TOTAL - t) / 1.8, 0, 1)
g = np.where(t > 31.2, g * 1.5, g)
poe(m * g[:, None].astype(np.float32), 0, .8)
rng = np.random.default_rng(7)
def fogo():
    n = int(1.8 * SR); t = np.arange(n) / SR
    boom = np.sin(2 * np.pi * (48 * t + 9 * (1 - np.exp(-t * 14)))) * np.exp(-t * 5)
    r = np.convolve(rng.normal(size=n), np.ones(24) / 24, "same") * np.exp(-t * 7) * 2
    c = rng.normal(size=n) * (np.convolve(rng.random(n) < .0016, np.exp(-np.arange(300) / 60))[:n]) * np.exp(-t * 2.2) * np.clip((t - .18) * 8, 0, 1) * .25
    x = boom * .7 + r * .6 + c; p = rng.uniform(.3, .7)
    return (np.stack([x * (1 - p), x * p], 1) * 1.3).astype(np.float32)
rc = le("sfx/reverse-cymbal-2s.wav"); poe(rc, VIRADA - len(rc) / SR, .5)
tk, im, wh = le("sfx/impact-soft-2.wav"), le("sfx/impact-soft-1.wav"), le("sfx/whoosh-short.wav")
for k in (13, 14, 15): poe(tk, k * B, .7)
poe(im, VIRADA, .8)
for d, v in ((0, .5), (.5, .32), (1.1, .36), (1.7, .28), (21.8, .22), (22.6, .2), (23.5, .16)): poe(fogo(), VIRADA + d, v)
for c in range(5, 13): poe(wh, c * 4 * B - .12, .28)
mix = np.tanh(mix * .95)
with wave.open(saida, "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32000).astype("<i2").tobytes())
