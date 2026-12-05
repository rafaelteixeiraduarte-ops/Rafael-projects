"""Gera src/compositions/tachis/mapaMundo.ts: países do mundo em SVG e as unidades da Tachi-S.

Fonte dos países: Natural Earth 1:110m (domínio público)
https://github.com/nvkelso/natural-earth-vector/blob/master/geojson/ne_110m_admin_0_countries.geojson
Unidades: página "Global Network" da Tachi-S (tachi-s.co.jp/en/company/locations), mais a planta
de São José dos Pinhais (PR). As coordenadas são do centro de cada cidade, aproximadas.

Uso: python3 scripts/gerar_mapa_mundo.py CAMINHO/ne_110m_admin_0_countries.geojson
"""

import json
import math
import sys
from pathlib import Path

R = 330.0  # tamanho do mapa em unidades SVG
TOLERANCIA = 0.8  # simplificação, em unidades SVG

PAISES_TACHIS = ["JPN", "USA", "MEX", "BRA", "CHN", "THA", "IND", "VNM", "MYS"]

# (país, cidade, lat, lon)
UNIDADES = [
    ("JPN", "Ome (sede)", 35.778, 139.312),
    ("USA", "Farmington Hills", 42.485, -83.377),
    ("USA", "St. Marys", 40.542, -84.389),
    ("MEX", "San Francisco de los Romo", 21.990, -102.270),
    ("MEX", "Apaseo el Grande", 20.546, -100.686),
    ("BRA", "Resende", -22.457, -44.398),
    ("BRA", "São José dos Pinhais", -25.524, -49.124),
    ("CHN", "Guangzhou", 23.129, 113.264),
    ("CHN", "Zhengzhou", 34.747, 113.625),
    ("CHN", "Xiangyang", 32.009, 112.122),
    ("CHN", "Wuhan", 30.593, 114.305),
    ("CHN", "Xiaogan", 30.925, 113.917),
    ("CHN", "Dalian", 38.914, 121.615),
    ("CHN", "Jiashan", 30.841, 120.926),
    ("THA", "Bang Phli", 13.606, 100.706),
    ("IND", "Ahmedabad", 23.023, 72.571),
    ("VNM", "Ho Chi Minh", 10.823, 106.630),
    ("VNM", "Da Nang", 16.054, 108.202),
    ("MYS", "Rawang", 3.321, 101.577),
]

NOMES_PT = {
    "JPN": "Japão",
    "USA": "EUA",
    "MEX": "México",
    "BRA": "Brasil",
    "CHN": "China",
    "THA": "Tailândia",
    "IND": "Índia",
    "VNM": "Vietnã",
    "MYS": "Malásia",
}


def projetar(lon, lat):
    """Projeção Natural Earth I."""
    l = math.radians(lat)
    l2 = l * l
    l4 = l2 * l2
    x = math.radians(lon) * (0.8707 - 0.131979 * l2 + l4 * (-0.013791 + l4 * (0.003971 * l2 - 0.001529 * l4)))
    y = l * (1.007226 + l2 * (0.015085 + l4 * (-0.044475 + 0.028874 * l2 - 0.005916 * l4)))
    return x * R, -y * R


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


def caminho(geom):
    polys = [geom["coordinates"]] if geom["type"] == "Polygon" else geom["coordinates"]
    partes = []
    for poly in polys:
        xy = simplificar([projetar(lon, lat) for lon, lat in poly[0]], TOLERANCIA)
        if len(xy) < 4:
            continue
        partes.append("M" + "L".join(f"{x:.1f} {y:.1f}" for x, y in xy) + "Z")
    return "".join(partes)


def main(origem):
    dados = json.loads(Path(origem).read_text())
    paises = {}
    for f in dados["features"]:
        p = f["properties"]
        codigo = p["ADM0_A3"]
        if codigo == "ATA":  # Antártida
            continue
        d = caminho(f["geometry"])
        if d:
            paises[codigo] = d

    unidades = []
    for pais, cidade, lat, lon in UNIDADES:
        x, y = projetar(lon, lat)
        unidades.append({"pais": pais, "cidade": cidade, "x": round(x, 1), "y": round(y, 1)})

    destino = Path(__file__).resolve().parent.parent / "src/compositions/tachis/mapaMundo.ts"
    destino.write_text(
        "// Gerado por scripts/gerar_mapa_mundo.py. Não edite à mão.\n"
        "// Países: Natural Earth 1:110m (domínio público).\n\n"
        f"export const PAISES: Record<string, string> = {json.dumps(paises)};\n\n"
        f"export const PAISES_TACHIS = {json.dumps(PAISES_TACHIS)};\n\n"
        f"export const NOMES_PT: Record<string, string> = {json.dumps(NOMES_PT, ensure_ascii=False)};\n\n"
        f"export const UNIDADES = {json.dumps(unidades, ensure_ascii=False, indent=1)};\n"
    )
    print(destino, f"{destino.stat().st_size / 1024:.0f} KB", len(paises), "países")


if __name__ == "__main__":
    main(sys.argv[1])
