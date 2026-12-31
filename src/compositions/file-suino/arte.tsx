import React from "react";
import { interpolateColors, random } from "remotion";

export const COR = {
  verde: "#17402B",
  maca: "#B9D53A",
  mostarda: "#F3B61F",
  tomate: "#D9482B",
  rosa: "#F3A493",
  claro: "#FFF8E7",
  tinta: "#1C1A17",
};

const C = COR;

// Farelos de panko com ervas espalhados numa área elíptica.
export const Farelos: React.FC<{
  n: number; cx: number; cy: number; rx: number; ry: number;
  seed: string; ervas?: number; p?: number; tam?: number;
}> = ({ n, cx, cy, rx, ry, seed, ervas = 0.25, p = 1, tam = 1 }) => (
  <g>
    {new Array(n).fill(0).map((_, i) => {
      if (i / n >= p) return null;
      const a = random(`${seed}a${i}`) * Math.PI * 2;
      const r = Math.sqrt(random(`${seed}r${i}`));
      const erva = random(`${seed}e${i}`) < ervas;
      const w = (erva ? 15 : 13 + random(`${seed}w${i}`) * 12) * tam;
      const cor = erva
        ? ["#3F7D2C", "#5C9A35", "#2F6426"][i % 3]
        : ["#F2CE85", "#E3A94C", "#D08F35", "#F7DDA3"][i % 4];
      return (
        <rect key={i} x={-w / 2} y={-w / 4} width={w} height={w * 0.55} rx={w * 0.2} fill={cor}
          transform={`translate(${cx + Math.cos(a) * r * rx} ${cy + Math.sin(a) * r * ry}) rotate(${random(`${seed}t${i}`) * 180})`} />
      );
    })}
  </g>
);

// Peça inteira de filé. dourado 0..1, mostarda 0..1, crosta 0..1
const FILE = "M-330 6 C-325 -72 -190 -104 -20 -100 C150 -98 300 -66 335 -4 C338 44 210 92 20 98 C-180 104 -322 78 -330 6Z";
export const File: React.FC<{ dourado?: number; mostarda?: number; crosta?: number; id: string }> = ({
  dourado = 0, mostarda = 0, crosta = 0, id,
}) => {
  const base = interpolateColors(dourado, [0, 1], ["#EE9C90", "#A9642F"]);
  const luz = interpolateColors(dourado, [0, 1], ["#F9C4B8", "#CF8B49"]);
  return (
    <g>
      <path d={FILE} transform="translate(10 22)" fill="#000" opacity={0.22} />
      <clipPath id={id}><path d={FILE} /></clipPath>
      <path d={FILE} fill={base} />
      <g clipPath={`url(#${id})`}>
        <path d="M-300 -30 C-150 -86 120 -86 290 -30" stroke={luz} strokeWidth={34} fill="none" strokeLinecap="round" />
        {[-210, -110, -10, 90, 190].map((x) => (
          <path key={x} d={`M${x} -110 q34 110 -8 220`} stroke={dourado > 0.4 ? "#7A411B" : "#DD8177"} strokeWidth={6} fill="none" opacity={0.5} />
        ))}
        <rect x={-340} y={-110} width={680 * mostarda} height={220} fill={C.mostarda} opacity={0.92} />
        {crosta > 0 && <rect x={-340} y={-110} width={680} height={220} fill="#D99A3E" opacity={crosta} />}
        <Farelos n={620} cx={0} cy={0} rx={335} ry={104} seed="crosta" p={crosta} />
      </g>
    </g>
  );
};

export const Medalhao: React.FC<{ s?: string }> = ({ s = "m" }) => (
  <g>
    <circle cx={6} cy={16} r={106} fill="#000" opacity={0.22} />
    <circle r={106} fill="#D2933B" />
    {new Array(80).fill(0).map((_, i) => {
      const a = (i / 80) * Math.PI * 2;
      const r = 96 + random(s + i) * 13;
      return <rect key={i} x={-10} y={-6} width={20} height={11} rx={4}
        fill={random(s + "c" + i) < 0.3 ? "#4B8A2F" : ["#F2CE85", "#DFA548", "#C98730"][i % 3]}
        transform={`translate(${Math.cos(a) * r} ${Math.sin(a) * r}) rotate(${random(s + "r" + i) * 180})`} />;
    })}
    <circle r={87} fill="#E9C3A4" />
    <circle r={70} fill="#EFAF9C" />
    <circle r={44} fill="#EE9A8B" />
    <path d="M-46 -30 q40 -24 84 -4 M-54 8 q50 -16 104 6 M-34 40 q34 -8 66 0" stroke="#D98877" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.7} />
  </g>
);

export const Panela: React.FC<{ children?: React.ReactNode; fundo?: string; r?: number }> = ({ children, fundo = "#3A3B3D", r = 370 }) => (
  <g>
    <ellipse cx={14} cy={34} rx={r + 14} ry={r + 10} fill="#000" opacity={0.2} />
    <g transform="rotate(38)">
      <rect x={r - 10} y={-38} width={520} height={76} rx={38} fill="#232426" />
      <rect x={r + 50} y={-14} width={420} height={12} rx={6} fill="#4C4E51" />
    </g>
    <circle r={r} fill="#232426" />
    <circle r={r - 22} fill={fundo} />
    <circle r={r - 22} fill="none" stroke="#fff" strokeOpacity={0.12} strokeWidth={8} />
    {children}
  </g>
);

export const Tigela: React.FC<{ children?: React.ReactNode; cor?: string }> = ({ children, cor = C.claro }) => (
  <g>
    <circle cx={12} cy={34} r={372} fill="#000" opacity={0.18} />
    <circle r={368} fill={cor} />
    <circle r={326} fill="#E8DDC4" />
    <circle cy={14} r={306} fill="#F7EFDB" />
    {children}
  </g>
);

export const Batata: React.FC = () => (
  <g>
    <path d="M-120 10 C-128 -60 -50 -92 24 -84 C100 -76 134 -26 118 32 C102 84 30 92 -34 84 C-88 78 -114 56 -120 10Z" fill="#D9AE62" />
    <path d="M-88 -10 C-80 -50 -30 -66 20 -62" stroke="#F0CF8D" strokeWidth={18} fill="none" strokeLinecap="round" />
    {[[-40, 20], [30, -10], [62, 34], [-10, 52]].map(([x, y]) => <ellipse key={x} cx={x} cy={y} rx={9} ry={5} fill="#A87B36" />)}
  </g>
);

export const Maca: React.FC = () => (
  <g>
    <path d="M0 -66 C-40 -100 -112 -82 -112 -6 C-112 62 -56 108 0 90 C56 108 112 62 112 -6 C112 -82 40 -100 0 -66Z" fill="#94C120" />
    <path d="M-78 -16 C-78 -46 -58 -62 -36 -62" stroke="#D6EC86" strokeWidth={18} fill="none" strokeLinecap="round" />
    <path d="M0 -62 C-2 -92 10 -112 24 -122" stroke="#6B4423" strokeWidth={13} fill="none" strokeLinecap="round" />
    <path d="M14 -98 C40 -132 82 -130 96 -112 C76 -86 40 -82 14 -98Z" fill="#3F7D2C" />
  </g>
);

export const Alho: React.FC = () => (
  <g>
    <path d="M0 -104 C8 -62 92 -40 92 30 C92 80 44 92 0 92 C-44 92 -92 80 -92 30 C-92 -40 -8 -62 0 -104Z" fill="#FFFDF5" />
    <path d="M0 -70 C-40 -20 -44 50 -24 90 M0 -70 C40 -20 44 50 24 90" stroke="#D9C6C9" strokeWidth={7} fill="none" />
  </g>
);

export const Cebola: React.FC = () => (
  <g>
    <path d="M0 -112 C10 -70 104 -56 104 20 C104 74 52 94 0 94 C-52 94 -104 74 -104 20 C-104 -56 -10 -70 0 -112Z" fill="#CF7B35" />
    <path d="M0 -76 C-60 -30 -66 40 -30 90 M0 -76 C60 -30 66 40 30 90 M0 -76 V92" stroke="#A85A20" strokeWidth={6} fill="none" />
  </g>
);

export const Limao: React.FC = () => (
  <g>
    <circle r={92} fill="#5F9E1E" /><circle r={80} fill="#F2F7CF" />
    {new Array(8).fill(0).map((_, i) => (
      <path key={i} d="M0 -10 L-24 -58 Q0 -78 24 -58Z" fill="#B7D84B" stroke="#B7D84B" strokeWidth={6} strokeLinejoin="round" transform={`rotate(${i * 45})`} />
    ))}
  </g>
);

export const Salsinha: React.FC = () => (
  <g>
    <path d="M0 110 C0 50 -4 20 0 -20 M0 60 C-20 30 -50 20 -62 4 M0 50 C20 24 50 14 62 -4" stroke="#4E8B2B" strokeWidth={10} fill="none" strokeLinecap="round" />
    {[[0, -50, 0], [-66, 0, -38], [66, -8, 38]].map(([x, y, r]) => (
      <path key={x} transform={`translate(${x} ${y}) rotate(${r})`} fill="#3F8A2E"
        d="M0 46 L-20 26 L-50 30 L-38 8 L-60 -12 L-30 -14 L-30 -44 L-10 -28 L0 -62 L10 -28 L30 -44 L30 -14 L60 -12 L38 8 L50 30 L20 26Z" />
    ))}
  </g>
);

export const Pote: React.FC<{ cor: string; tampa: string; texto: string; tinta?: string }> = ({ cor, tampa, texto, tinta = C.tinta }) => (
  <g>
    <rect x={-84} y={-66} width={168} height={164} rx={24} fill={cor} />
    <rect x={-92} y={-104} width={184} height={46} rx={14} fill={tampa} />
    <text y={36} textAnchor="middle" fontSize={40} fontWeight={800} fill={tinta}>{texto}</text>
  </g>
);

const PURE = "M-300 30 C-320 -90 -200 -190 -40 -186 C120 -184 262 -120 290 -20 C306 60 230 92 150 70 C60 46 20 120 -80 150 C-190 178 -288 130 -300 30Z";
// Prato pronto. Cada parte vai de 0 a 1 para a montagem.
export const Prato: React.FC<{ pure?: number; med?: number[]; molho?: number; final?: number }> = ({
  pure = 1, med = [1, 1, 1], molho = 1, final = 1,
}) => (
  <g>
    <circle cx={14} cy={40} r={470} fill="#000" opacity={0.22} />
    <circle r={466} fill="#FFFFFF" />
    <circle r={466} fill="none" stroke="#DAD5CB" strokeWidth={6} />
    <circle r={350} fill="#F6F3EC" />
    <circle r={350} fill="none" stroke="#E2DCCF" strokeWidth={8} />
    <g fill="none" stroke="#B5671B" strokeLinecap="round" strokeWidth={46} strokeDasharray={1000} strokeDashoffset={1000 * (1 - molho)} opacity={molho > 0 ? 1 : 0}>
      <path d="M-262 190 C-150 296 90 306 236 176" pathLength={1000} />
      <path d="M-240 186 C-140 270 80 280 210 170" pathLength={1000} stroke="#E09A3C" strokeWidth={12} />
    </g>
    {[[-300, 96, 20], [292, 92, 24], [312, 30, 13]].map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r * Math.max(0, molho * 2 - 1)} fill="#B5671B" />)}
    <g transform={`scale(${pure})`}>
      <path d={PURE} transform="translate(6 14)" fill="#000" opacity={0.12} />
      <path d={PURE} fill="#F6E3A1" />
      <path d="M-236 36 C-240 -60 -150 -130 -30 -128 C90 -126 200 -90 232 -24" stroke="#FFF3C6" strokeWidth={34} fill="none" strokeLinecap="round" />
      <path d="M-190 60 C-190 -20 -110 -76 -20 -74 C70 -72 150 -46 180 -4" stroke="#E2C873" strokeWidth={12} fill="none" strokeLinecap="round" />
    </g>
    {[[-168, 46, -8], [6, -4, 10], [178, 24, 24]].map(([x, y, r], i) => (
      med[i] > 0 && <g key={i} transform={`translate(${x} ${y - (1 - med[i]) * 260}) rotate(${r}) scale(${1 + (1 - med[i]) * 0.5})`} opacity={Math.min(1, med[i] * 3)}>
        <Medalhao s={`m${i}`} />
      </g>
    ))}
    <g transform={`translate(20 -196) scale(${final})`}>
      {[-34, -12, 10, 32].map((r, i) => (
        <g key={r} transform={`translate(${i * 44 - 66} ${Math.abs(i - 1.5) * 10}) rotate(${r})`}>
          <path d="M-34 60 C-60 -10 -34 -70 0 -84 C34 -70 60 -10 34 60Z" fill="#F7F7D8" stroke="#8DB91E" strokeWidth={10} />
        </g>
      ))}
    </g>
    <g transform={`translate(8 -10) scale(${final * 0.62}) rotate(18)`}><Salsinha /></g>
  </g>
);

export const Vapor: React.FC<{ f: number; xs: number[]; y?: number }> = ({ f, xs, y = -120 }) => (
  <g fill="none" stroke="#fff" strokeWidth={16} strokeLinecap="round">
    {xs.map((x, i) => {
      const t = ((f + i * 17) % 50) / 50;
      return <path key={x} d="M0 0 c-34 -36 34 -72 0 -108 s34 -72 0 -108" opacity={Math.sin(t * Math.PI) * 0.5} transform={`translate(${x} ${y - t * 130})`} />;
    })}
  </g>
);
