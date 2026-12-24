import { interpolateColors } from "remotion";
import { Arame, cor, frente, mix, tras } from "./pecas";

// A mola da logo é uma linha só, com duas voltas. Cada volta dela corresponde a
// uma volta do topo da árvore; aqui os pontos caminham de uma forma para a outra.
type Pt = [number, number];
const N = 48;

const amostra = (d: string): Pt[] => {
  const n = d.match(/-?[\d.]+/g)!.map(Number);
  const pts: Pt[] = [];
  for (let i = 0; i + 7 < n.length; i += 6) {
    for (let k = i ? 1 : 0; k <= 40; k++) {
      const t = k / 40, u = 1 - t;
      const c = (j: number) => u * u * u * n[i + j] + 3 * u * u * t * n[i + 2 + j] + 3 * u * t * t * n[i + 4 + j] + t * t * t * n[i + 6 + j];
      pts.push([c(0), c(1)]);
    }
  }
  // espaça os pontos por igual ao longo da linha
  const ac = [0];
  for (let i = 1; i < pts.length; i++) ac.push(ac[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  let j = 0;
  return new Array(N + 1).fill(0).map((_, i) => {
    const alvo = (i / N) * ac[ac.length - 1];
    while (j < ac.length - 2 && ac[j + 1] < alvo) j++;
    const q = (alvo - ac[j]) / (ac[j + 1] - ac[j]);
    return [mix(pts[j][0], pts[j + 1][0], q), mix(pts[j][1], pts[j + 1][1], q)];
  });
};

// centro do símbolo dentro do arquivo da logo
export const CENTRO = { x: 198, y: 230 };
const LOGO = [
  "M 334 43 C 326 120 250 200 175 200 C 110 200 65 170 65 132",
  "M 65 132 C 65 90 110 64 175 64 C 225 64 265 95 304 132 C 325 152 333 190 333 225",
  "M 333 225 C 333 260 330 282 320 300 C 290 350 230 394 175 394 C 110 394 65 365 65 327",
  "M 65 327 C 65 285 110 257 175 257 C 220 257 252 280 284 304 C 318 330 334 380 334 418",
].map((d) => amostra(d).map(([x, y]): Pt => [x - CENTRO.x, y - CENTRO.y]));
const ARVORE = [tras(0), frente(1), tras(1), frente(2)].map(amostra);

const linha = (pts: Pt[]) => "M " + pts.map((p) => p.map((v) => v.toFixed(2)).join(" ")).join(" L ");

export const MolaViraArvore: React.FC<{
  /** 0 = símbolo da logo, 1 = topo da árvore */ m: number;
  x: number; y: number; escala: number;
  arvore: { x: number; y: number; s: number };
  c: string; fundo: string;
}> = ({ m, x, y, escala, arvore, c, fundo }) => {
  const trechos = LOGO.map((ps, i) => ps.map((p, k): Pt => [
    mix(x + p[0] * escala, arvore.x + ARVORE[i][k][0] * arvore.s, m),
    mix(y + p[1] * escala, arvore.y + ARVORE[i][k][1] * arvore.s, m),
  ]));
  const atras = (i: number) => i % 2 === 0;
  const l = (i: number) => mix(49 * escala, (atras(i) ? 30 : 40) * arvore.s, m);
  const pinta = (i: number) => (
    <Arame key={i} d={linha(trechos[i])} p={1} l={l(i)} lb={8 * arvore.s * m} borda={m > 0 ? cor.vinho : c}
      c={atras(i) ? interpolateColors(m, [0.3, 1], [c, "#CDA98A"]) : c} />
  );
  const vao = Math.max(0, 1 - m * 5);
  return (
    <g>
      {[0, 2, 1, 3].map(pinta)}
      {/* cruzamentos: na logo, a volta passa por cima com um vãozinho */}
      {vao > 0 && [0, 2].map((i) => {
        const d = linha(trechos[i].slice(8, 20));
        return (
          <g key={i} opacity={vao} fill="none" strokeLinejoin="round">
            <path d={d} stroke={fundo} strokeWidth={l(i) + 14 * escala} />
            <path d={linha(trechos[i].slice(6, 22))} stroke={c} strokeWidth={l(i)} />
          </g>
        );
      })}
      {[1, 3].map((i) => (
        <path key={i} d={linha(trechos[i])} transform={`translate(0 ${-l(i) * 0.2})`} fill="none" stroke="#fff" strokeWidth={l(i) * 0.2} strokeLinecap="round" opacity={Math.max(0, m * 2 - 1)} />
      ))}
    </g>
  );
};
