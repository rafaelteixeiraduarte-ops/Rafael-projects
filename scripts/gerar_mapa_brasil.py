"""Gera src/compositions/tachis/mapaBrasil.ts com o contorno dos estados do Brasil em SVG.

Fonte dos limites: brazil-states.geojson do projeto click_that_hood (Code for America, licença MIT)
https://github.com/codeforamerica/click_that_hood

Uso: python3 scripts/gerar_mapa_brasil.py CAMINHO/brazil-states.geojson
"""

import json
import math
import sys
from pathlib import Path

LAT0 = -15.0  # latitude de referência para corrigir a largura
ESCALA = 20.0  # unidades SVG por grau
TOLERANCIA = 0.025  # simplificação, em graus

PLANTAS = {
    "resende": {"nome": "Resende", "uf": "RJ", "lat": -22.4566726, "lon": -44.3980968},
    "sjp": {"nome": "São José dos Pinhais", "uf": "PR", "lat": -25.5242996, "lon": -49.1236264},
}


def projetar(lon, lat):
    x = (lon + 74) * math.cos(math.radians(LAT0)) * ESCALA
    y = (6 - lat) * ESCALA
    return x, y


def dist_ponto_reta(p, a, b):
    (x, y), (x1, y1), (x2, y2) = p, a, b
    dx, dy = x2 - x1, y2 - y1
    if dx == dy == 0:
        return math.hypot(x - x1, y - y1)
    t = max(0, min(1, ((x - x1) * dx + (y - y1) * dy) / (dx * dx + dy * dy)))
    return math.hypot(x - (x1 + t * dx), y - (y1 + t * dy))


def simplificar(pts, tol):
    if len(pts) < 3:
        return pts
    pilha, manter = [(0, len(pts) - 1)], {0, len(pts) - 1}
    while pilha:
        i, j = pilha.pop()
        maior, idx = 0.0, None
        for k in range(i + 1, j):
            d = dist_ponto_reta(pts[k], pts[i], pts[j])
            if d > maior:
                maior, idx = d, k
        if idx is not None and maior > tol:
            manter.add(idx)
            pilha += [(i, idx), (idx, j)]
    return [pts[k] for k in sorted(manter)]


def aneis(geom):
    if geom["type"] == "Polygon":
        return [geom["coordinates"][0]]
    return [poly[0] for poly in geom["coordinates"]]


def caminho(geom):
    partes = []
    for anel in aneis(geom):
        s = simplificar([tuple(p[:2]) for p in anel], TOLERANCIA)
        if len(s) < 4:
            continue
        xy = [projetar(lon, lat) for lon, lat in s]
        partes.append("M" + "L".join(f"{x:.1f} {y:.1f}" for x, y in xy) + "Z")
    return "".join(partes)


def main(origem):
    dados = json.loads(Path(origem).read_text())
    estados = {}
    for f in dados["features"]:
        estados[f["properties"]["sigla"]] = caminho(f["geometry"])

    plantas = {}
    for chave, p in PLANTAS.items():
        x, y = projetar(p["lon"], p["lat"])
        plantas[chave] = {**p, "x": round(x, 1), "y": round(y, 1)}

    a, b = PLANTAS["resende"], PLANTAS["sjp"]
    r = 6371
    f1, f2 = math.radians(a["lat"]), math.radians(b["lat"])
    dl = math.radians(b["lon"] - a["lon"])
    km = r * math.acos(math.sin(f1) * math.sin(f2) + math.cos(f1) * math.cos(f2) * math.cos(dl))

    destino = Path(__file__).resolve().parent.parent / "src/compositions/tachis/mapaBrasil.ts"
    destino.write_text(
        "// Gerado por scripts/gerar_mapa_brasil.py. Não edite à mão.\n"
        "// Limites dos estados: click_that_hood (Code for America, licença MIT).\n\n"
        f"export const ESTADOS: Record<string, string> = {json.dumps(estados, ensure_ascii=False)};\n\n"
        f"export const PLANTAS = {json.dumps(plantas, ensure_ascii=False, indent=2)} as const;\n\n"
        f"export const DISTANCIA_KM = {round(km)};\n"
    )
    print(destino, f"{destino.stat().st_size / 1024:.0f} KB", f"{km:.0f} km")


if __name__ == "__main__":
    main(sys.argv[1])
