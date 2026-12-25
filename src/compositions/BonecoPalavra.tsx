import { ComponentProps } from "react";
import { Easing } from "remotion";
import { trava } from "./PalavraAmanha";
import { Cabeca, Perna, Tronco } from "./PersonagemPalavra";

// Corpo inteiro do personagem, com braços que alcançam um ponto.
// lado: 1 olha para a direita, -1 para a esquerda. As mãos são medidas a partir
// do quadril, já no eixo do tronco.

type P = { x: number; y: number };

export const calma = { ...trava, easing: Easing.inOut(Easing.cubic) };
export const salto = { ...trava, easing: Easing.bezier(0.25, 1.3, 0.45, 1) };
export const mix = (t: number, a: P, b: P): P => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });

const AMP = 28;
const pe = (fase: number, amp: number): P => {
  const p = ((fase % 1) + 1) % 1;
  return p < 0.5
    ? { x: amp * (1 - 4 * p) - 4, y: 0 }
    : { x: amp * (4 * p - 3) - 4, y: -18 * (amp / AMP) * Math.sin((p - 0.5) * 2 * Math.PI) };
};
// Pés de quem já andou "andado" pixels; amp de 9 (parado) a 28 (andando).
export const passos = (andado: number, esc: number, amp: number): [P, P] => {
  const fase = andado / (4 * AMP * esc) + 0.12;
  return [pe(fase, amp), pe(fase + 0.5, amp)];
};

const braco = (o: P, m: P, dobra: number) => {
  const d = Math.min(Math.hypot(m.x - o.x, m.y - o.y), 83);
  const h = Math.sqrt(42 * 42 - (d / 2) ** 2) * 1.5 * dobra;
  const n = Math.hypot(m.x - o.x, m.y - o.y) || 1;
  return `M ${o.x} ${o.y} Q ${(o.x + m.x) / 2 - ((m.y - o.y) / n) * h} ${(o.y + m.y) / 2 + ((m.x - o.x) / n) * h} ${m.x} ${m.y}`;
};

export const Boneco: React.FC<{
  x: number;
  y: number;
  esc?: number;
  lado?: number;
  gira?: number;
  hy?: number;
  pes: [P, P];
  inclina?: number;
  mao: P;
  maoFundo: P;
  dobra?: number;
  dobraFundo?: number;
  calca: [string, string];
  sapato: [string, string];
  roupa: { cor: string; luz: string; manga: string; mangaFundo: string };
  cabeca: ComponentProps<typeof Cabeca>;
}> = ({ x, y, esc = 1.3, lado = 1, gira = 0, hy = -107, pes, inclina = 2, mao, maoFundo, dobra = 1, dobraFundo = 1, calca, sapato, roupa, cabeca }) => {
  const pele = cabeca.tomPele === "moreno" ? "#b9794f" : "#f2c6a5";
  return (
    <g transform={`translate(${x} ${y}) scale(${esc * lado} ${esc}) translate(0 -7)`}>
      <g transform={`rotate(${gira} 0 ${hy})`}>
        <Perna {...pes[1]} hy={hy} cor={calca[0]} sapato={sapato[0]} />
        <Perna {...pes[0]} hy={hy} cor={calca[1]} sapato={sapato[1]} />
        <g transform={`translate(0 ${hy}) rotate(${inclina})`}>
          <path d={braco({ x: 5, y: -61 }, maoFundo, dobraFundo)} stroke={roupa.mangaFundo} strokeWidth={16} strokeLinecap="round" fill="none" />
          <circle cx={maoFundo.x} cy={maoFundo.y} r={9} fill={pele} />
          <g transform="translate(-2 -116)">
            <Cabeca {...cabeca} />
          </g>
          <Tronco cor={roupa.cor} luz={roupa.luz} />
          <path d={braco({ x: -1, y: -61 }, mao, dobra)} stroke={roupa.manga} strokeWidth={17} strokeLinecap="round" fill="none" />
          <circle cx={mao.x} cy={mao.y} r={9.5} fill={pele} />
        </g>
      </g>
    </g>
  );
};
