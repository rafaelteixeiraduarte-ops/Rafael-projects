"""Melhora fotos de celular sem mexer em rosto ou corpo: só luz, cor, ruído e nitidez.
Uso: python3 scripts/melhorar_fotos.py PASTA_ENTRADA PASTA_SAIDA   (pip install opencv-python-headless numpy)"""
import sys, pathlib
from multiprocessing import Pool
import cv2, numpy as np
cv2.setNumThreads(1)

def guiado(I, r, eps):
    b = lambda x: cv2.blur(x, (r, r))
    m = b(I); v = b(I * I) - m * m
    a = v / (v + eps)
    return b(a) * I + b(m - a * m)

def melhora(par):
    ent, sai = par
    im = cv2.imread(str(ent))
    limpa = cv2.fastNlMeansDenoisingColored(im, None, 2, 6, 5, 15)
    para_lab = lambda x: cv2.cvtColor(x.astype(np.float32) / 255, cv2.COLOR_BGR2LAB)
    lab, orig = para_lab(limpa), para_lab(im)
    # mantém a textura real da pele: o ruído de luz só é reduzido em parte
    L, a, b = (.35 * lab[..., 0] + .65 * orig[..., 0]) / 100, lab[..., 1], lab[..., 2]
    # luz: clareia sombras/rostos na contraluz, segura o estouro, devolve contraste local
    base = guiado(L, 161, 0.01)
    det = L - base
    nb = base + 0.24 * base * np.clip(1 - base, 0, 1) ** 1.3 * 1.6
    nb = np.where(nb > .82, .82 + (nb - .82) * .78, nb)
    L2 = nb + det * 1.16
    L2 = L2 - .055 * np.exp(-((L2 - .25) / .14) ** 2)  # firma os tons escuros (cabelo)
    lo = np.percentile(L2, .4)
    L2 = (L2 - lo * .8) / (1 - lo * .8)
    # cor: aquece, tira o esverdeado e o reflexo roxo, dá vida às cores fracas
    hue = np.degrees(np.arctan2(cv2.GaussianBlur(b, (0, 0), 5), cv2.GaussianBlur(a, (0, 0), 5))) % 360
    roxo = cv2.GaussianBlur(np.clip(1 - np.abs(hue - 318) / 62, 0, 1).astype(np.float32), (0, 0), 6)
    verde = np.clip(1 - np.abs(hue - 155) / 50, 0, 1)
    k = (1 - .75 * roxo) * (1 - .15 * verde)
    k = cv2.GaussianBlur(k.astype(np.float32), (0, 0), 7)
    c = np.hypot(a, b); k *= 1 + .16 * np.exp(-c / 25)
    a2 = a * k + 1.2; b2 = b * k + 3.6 * np.clip(L2 * 1.3, 0, 1)
    # nitidez só onde há borda
    d = L2 - cv2.GaussianBlur(L2, (0, 0), 1.6)
    borda = cv2.GaussianBlur(np.abs(d), (0, 0), 3)
    L2 = L2 + d * .7 * np.clip((borda - .003) / .012, 0, 1)
    out = cv2.cvtColor(np.dstack([np.clip(L2, 0, 1) * 100, a2, b2]).astype(np.float32), cv2.COLOR_LAB2BGR)
    out = out + np.random.default_rng(1).normal(0, .005, out.shape[:2])[..., None]  # grão fino, evita manchas
    cv2.imwrite(str(sai), (np.clip(out, 0, 1) * 255 + .5).astype(np.uint8), [cv2.IMWRITE_JPEG_QUALITY, 94])

if __name__ == "__main__":
    e, s = map(pathlib.Path, sys.argv[1:3]); s.mkdir(parents=True, exist_ok=True)
    with Pool(4) as p: p.map(melhora, [(x, s / x.name) for x in sorted(e.glob("*.jpg"))], chunksize=1)
