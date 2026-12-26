import { ComponentProps, ReactNode } from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Boneco, calma } from "./BonecoPalavra";
import { PARADO, coracao } from "./MolduraDia";
import { trava } from "./PalavraAmanha";
import { mistura } from "./PersonagemPalavra";

// Peças comuns dos stories do dia a dia. Tudo recebe l: 0 = antes, apagado; 1 = depois, vivo.
export const CHAO = 1610;
export const VIRA = 344;

type Q = ComponentProps<typeof Boneco>;
const CORES: Record<string, [string, string, string, string]> = {
  amarelo: ["#ffb92e", "#ffe08a", "#e29a16", "#c07f0c"], verde: ["#1fa39a", "#83ddd2", "#188079", "#126660"], coral: ["#ff6f61", "#ffb3a3", "#dd5148", "#b93f39"],
  azul: ["#3d6bff", "#8fb0ff", "#2a50d6", "#1f3fae"], lilas: ["#a06be0", "#d9baff", "#8452c4", "#6d42a6"], branco: ["#fff4e0", "#ffffff", "#e6d5b8", "#cdb994"], rosa: ["#f0609a", "#ffb0cf", "#cc467d", "#a93667"],
};
export const veste = (l: number, cor: string): Q["roupa"] => {
  const v = CORES[cor].map((x) => mistura(0.45 * (1 - l), x, "#3a3f58"));
  return { cor: v[0], luz: v[1], manga: v[2], mangaFundo: v[3] };
};
type G = Partial<Omit<Q, "roupa" | "cabeca">> & { x: number; y: number; l: number; cor: string; cabeca: Partial<Q["cabeca"]> & { humor: number } };
export const Gente: React.FC<G> = ({ l, cor, cabeca, ...p }) => {
  const f = useCurrentFrame();
  return <Boneco esc={1.42} pes={PARADO} mao={{ x: 13, y: 13 }} maoFundo={{ x: 19, y: 11 }} calca={["#2c3557", "#41518a"]} sapato={["#2d2024", "#5a3d36"]} {...p} roupa={veste(l, cor)} cabeca={{ f, noite: 0.28 * (1 - l), ...cabeca }} />;
};

export const Cena: React.FC<{ id: string; l: number; ceu: [string, string, string, string]; foco?: number; children: ReactNode }> = ({ id, l, ceu, foco = 540, children }) => {
  const f = useCurrentFrame();
  const z = interpolate(f, [0, 94, 150, 460, 600], [1.09, 1.13, 1, 1, 1.06], calma);
  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={mistura(l, ceu[0], ceu[2])} /><stop offset="0.83" stopColor={mistura(l, ceu[1], ceu[3])} /></linearGradient></defs>
      <rect width={1080} height={1920} fill={`url(#${id})`} />
      <g transform={`translate(${foco} ${CHAO}) scale(${z}) translate(${-foco} ${-CHAO})`}>{children}</g>
    </svg>
  );
};
export const Piso: React.FC<{ cor: string; borda: string }> = ({ cor, borda }) => (<><rect x={-300} y={CHAO - 6} width={1700} height={900} fill={cor} /><rect x={-300} y={CHAO - 6} width={1700} height={12} fill={borda} /></>);
export const Coracoes: React.FC<{ x: number; y: number; de: number; n?: number }> = ({ x, y, de, n = 4 }) => {
  const f = useCurrentFrame();
  return <>{Array.from({ length: n }, (_, i) => { const t = (f - de - i * 24) / 96; const u = t - Math.floor(t); return t > 0 ? <path key={i} transform={`translate(${x + (i - (n - 1) / 2) * 58 + 12 * Math.sin(u * 6 + i)} ${y - 170 * u}) scale(1.35)`} d={coracao} fill={i % 2 ? "#ffffff" : "#ff5f6d"} opacity={Math.sin(u * Math.PI)} /> : null; })}</>;
};
export const Janela: React.FC<{ x: number; y: number; w: number; h: number; l: number; sol?: number; children?: ReactNode }> = ({ x, y, w, h, l, sol = 0.5, children }) => {
  const c = (a: string, b: string) => mistura(l, a, b);
  const id = `jan${x}${y}`;
  return (
    <g transform={`translate(${x} ${y})`}>
      <clipPath id={id}><rect x={14} y={14} width={w - 28} height={h - 28} /></clipPath>
      <rect width={w} height={h} rx={10} fill={c("#3b3d55", "#fffaf0")} />
      <g clipPath={`url(#${id})`}><rect width={w} height={h} fill={c("#262d4a", "#9bdcf5")} /><circle cx={w * 0.66} cy={h * (1.15 - 0.75 * sol)} r={h * 0.17} fill={c("#8d8a9c", "#ffe27a")} /><path d={`M 0 ${h} V ${h * 0.78} Q ${w * 0.3} ${h * 0.62} ${w * 0.6} ${h * 0.78} T ${w} ${h * 0.72} V ${h} Z`} fill={c("#1c2238", "#6fc48b")} />{children}</g>
      <path d={`M ${w / 2} 10 V ${h - 10}`} stroke={c("#3b3d55", "#fffaf0")} strokeWidth={12} />
    </g>
  );
};
export const vai = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], calma);
export const reta = (f: number, xs: number[], ys: number[]) => interpolate(f, xs, ys, trava);
export const macio = (f: number, xs: number[], ys: number[]) => interpolate(f, xs, ys, calma);
