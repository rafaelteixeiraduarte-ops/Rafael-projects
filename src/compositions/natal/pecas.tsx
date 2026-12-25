import { AbsoluteFill, interpolate, random, spring, Easing } from "remotion";

// Vermelho = cor oficial da marca. As outras são a paleta de Natal.
export const cor = {
  vermelho: "#A11F24",
  vinho: "#74131A",
  verde: "#12463A",
  verdeEscuro: "#0B3029",
  verdeClaro: "#2C7A5F",
  ouro: "#EDB23E",
  ouroClaro: "#F6CB6B",
  creme: "#FBF1DF",
  cremeSombra: "#E2CFAF",
  marrom: "#6B3A22",
};

export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Mola que começa no quadro `ini`. */
export const mola = (f: number, ini: number, damping = 11, stiffness = 130) =>
  f < ini ? 0 : spring({ frame: f - ini, fps: 30, config: { damping, stiffness, mass: 0.8 } });

export const vai = (f: number, a: number, b: number, e = Easing.inOut(Easing.cubic)) =>
  interpolate(f, [a, b], [0, 1], { ...clamp, easing: e });

export const mix = (a: number, b: number, p: number) => a + (b - a) * p;

/** Pulso que bate a cada tempo da música (15 quadros). */
export const batida = (f: number) => Math.exp(-(f % 15) / 4);

/** Tela SVG com o ponto (0,0) no centro. */
export const Tela: React.FC<{ w: number; h: number; children: React.ReactNode }> = ({ w, h, children }) => (
  <AbsoluteFill>
    <svg width={w} height={h} viewBox={`${-w / 2} ${-h / 2} ${w} ${h}`}>
      {children}
    </svg>
  </AbsoluteFill>
);

/** Traço que se desenha: p de 0 a 1. */
export const Traco: React.FC<{
  d: string; p: number; c: string; l: number; cap?: "round" | "butt";
}> = ({ d, p, c, l, cap = "round" }) =>
  p <= 0 ? null : (
    <path d={d} pathLength={1} fill="none" stroke={c} strokeWidth={l} strokeLinecap={cap}
      strokeLinejoin="round" strokeDasharray={p >= 1 ? undefined : "1 2"} strokeDashoffset={p >= 1 ? undefined : 1 - p} />
  );

export const pontosEstrela = (r: number, giro = 0, dentro = 0.5) =>
  new Array(10).fill(0).map((_, i) => {
    const a = ((i * 36 - 90 + giro) * Math.PI) / 180;
    const k = i % 2 ? r * dentro : r;
    return [Math.cos(a) * k, Math.sin(a) * k] as const;
  });

export const Estrela: React.FC<{ r: number; giro?: number; c: string }> = ({ r, giro = 0, c }) => (
  <polygon points={pontosEstrela(r, giro).map((p) => p.join(",")).join(" ")} fill={c}
    stroke={c} strokeWidth={r * 0.16} strokeLinejoin="round" />
);

export const Neve: React.FC<{ f: number; w: number; h: number; n?: number; c?: string; o?: number }> = ({
  f, w, h, n = 60, c = "#fff", o = 0.85,
}) => (
  <>
    {new Array(n).fill(0).map((_, i) => {
      const prof = random(`p${i}`);
      const vel = 2 + prof * 5;
      const y = ((random(`y${i}`) * (h + 80) + f * vel) % (h + 80)) - h / 2 - 40;
      const x = (random(`x${i}`) - 0.5) * (w + 80) + Math.sin(f / 28 + i) * 24;
      return <circle key={i} cx={x} cy={y} r={3 + prof * 8} fill={c} opacity={o * (0.35 + prof * 0.65)} />;
    })}
  </>
);

/** Título: cada letra salta com um pequeno atraso. */
export const Titulo: React.FC<{
  f: number; ini: number; fim?: number; x: number; y: number; w: number; h: number;
  linhas: { t: string; tam: number; c: string }[]; passo?: number; fonte: string; espaco?: string;
}> = ({ f, ini, fim = 9999, x, y, w, h, linhas, passo = 1.1, fonte, espaco }) => {
  if (f < ini || f > fim + 12) return null;
  const sai = vai(f, fim, fim + 9, Easing.in(Easing.cubic));
  let n = 0;
  return (
    <div style={{
      position: "absolute", left: w / 2 + x, top: h / 2 + y, translate: "-50% -50%", textAlign: "center",
      fontFamily: fonte, whiteSpace: "pre", transform: `translateY(${-sai * 90}px) scale(${1 - sai * 0.15})`,
      opacity: 1 - sai,
    }}>
      {linhas.map((l, i) => (
        <div key={i} style={{ fontSize: l.tam * 1.13, lineHeight: 1, color: l.c, letterSpacing: 0 }}>
          {[...l.t].map((ch, k) => {
            const s = mola(f, ini + n++ * passo, 10, 170);
            return (
              <span key={k} style={{
                display: "inline-block", width: ch === " " ? espaco : undefined, transformOrigin: "50% 100%", opacity: Math.min(1, s * 3),
                transform: `translateY(${(1 - s) * l.tam * 0.7}px) rotate(${(1 - s) * (k % 2 ? 16 : -16)}deg) scale(${0.5 + s * 0.5})`,
              }}>{ch === " " ? "\u00a0" : ch}</span>
            );
          })}
        </div>
      ))}
    </div>
  );
};

/** Arame de mola: traço redondo com contorno e filete de luz. */
export const Arame: React.FC<{ d: string; p: number; c: string; borda: string; luz?: string; l: number; lb?: number }> = ({ d, p, c, borda, luz, l, lb = 8 }) => (
  <>
    <Traco d={d} p={p} c={borda} l={l + lb} />
    <Traco d={d} p={p} c={c} l={l} />
    {luz && <g transform={`translate(0 ${-l * 0.2})`}><Traco d={d} p={p} c={luz} l={l * 0.2} /></g>}
  </>
);

// ---------- Árvore feita de uma mola só ----------

const NIVEIS = 6;
const larg = (i: number) => 34 + i * 47;
const yN = (i: number) => -300 + i * 104;
export const frente = (i: number) => {
  const a = larg(i), b = larg(i + 0.5), y = yN(i);
  return `M ${-a} ${y} C ${-a * 0.5} ${y + 58} ${b * 0.4} ${y + 74} ${b} ${y + 34}`;
};
export const tras = (i: number) => {
  const a = larg(i + 0.5), b = larg(i + 1), y = yN(i) + 34;
  return `M ${a} ${y} C ${a * 0.4} ${y + 8} ${-b * 0.5} ${y + 30} ${-b} ${yN(i + 1)}`;
};
// primeira volta desenhada de baixo para cima
const frente0Invertida = `M ${larg(0.5)} ${yN(0) + 34} C ${larg(0.5) * 0.4} ${yN(0) + 74} ${-larg(0) * 0.5} ${yN(0) + 58} ${-larg(0)} ${yN(0)}`;
const ENFEITES = [[-30, 1, "ouro"], [62, 2, "verdeClaro"], [-92, 3, "verdeClaro"], [40, 3, "ouro"], [150, 4, "ouro"], [-40, 4, "ouroClaro"], [-190, 5, "ouro"], [70, 5, "verdeClaro"]] as const;

// altura do arame no ponto x, para o enfeite ficar pendurado nele
const noArame = (x: number, n: number) => {
  const t = (x / larg(n) + 1) / 2, u = 1 - t;
  return yN(n) + 3 * u * u * t * 58 + 3 * u * t * t * 74 + t * t * t * 34;
};

/** p: 0 a 1 = quanto da mola já se enrolou. */
export const Arvore: React.FC<{ f: number; p: number; enfeites: number; arame: string; sombra: string; borda: string; luz: string; tronco: string; estrela: number;
  /** quanto de cada volta já apareceu (para a árvore nascer da logo) */
  partes?: (k: number) => number;
}> = ({
  f, p, enfeites, arame, sombra, borda, luz, tronco, estrela, partes,
}) => {
  const total = NIVEIS * 2 - 1;
  const parte = partes ?? ((k: number) => Math.min(1, Math.max(0, p * total - k)));
  const tr = mola(p * 60, 48);
  return (
    <g>
      <rect x={-34} y={290} width={68} height={120 * tr} rx={10} fill={tronco} />
      {new Array(NIVEIS - 1).fill(0).map((_, i) => <Arame key={i} d={tras(i)} p={parte(i * 2 + 1)} c={sombra} borda={borda} l={30} />)}
      {new Array(NIVEIS).fill(0).map((_, i) => <Arame key={i} d={i === 0 && partes ? frente0Invertida : frente(i)} p={parte(i * 2)} c={arame} borda={borda} luz={luz} l={40} />)}
      {ENFEITES.map(([x, n, c], i) => {
        const s = mola(f, enfeites + i * 4, 8, 180);
        const giro = Math.sin(f / 9 + i) * 9;
        return (
          <g key={i} transform={`translate(${x} ${noArame(x, n) + 20}) rotate(${giro}) scale(${s})`}>
            <rect x={-6} y={-4} width={12} height={14} rx={3} fill={cor.creme} />
            <circle cy={30} r={23} fill={cor[c]} />
            <path d="M -13 24 A 15 15 0 0 1 -3 15" stroke="#fff" strokeOpacity={0.7} strokeWidth={5} fill="none" strokeLinecap="round" />
          </g>
        );
      })}
      <g transform={`translate(0 -372) scale(${estrela})`}>
        <Estrela r={64} giro={Math.sin(f / 12) * 8} c={cor.ouro} />
      </g>
    </g>
  );
};

// ---------- Banco automotivo (origem = chão, no centro) ----------

type Pele = { base: string; claro: string; escuro: string };
export const peles: Record<"creme" | "vermelho" | "verde" | "azul", Pele> = {
  creme: { base: "#EFDDBF", claro: cor.creme, escuro: "#CDB48C" },
  vermelho: { base: cor.vermelho, claro: "#BF343A", escuro: cor.vinho },
  azul: { base: "#24356F", claro: "#3D55A3", escuro: "#141F47" },
  verde: { base: cor.verde, claro: cor.verdeClaro, escuro: cor.verdeEscuro },
};

const GorroNoel: React.FC<{ c: string; sombra: string; mexe: number }> = ({ c, sombra, mexe }) => (
  <g>
    <path d={`M -86 -14 C -84 -120 -30 -196 ${44 + mexe} -186 C ${112 + mexe} -176 ${142 + mexe} -120 ${150 + mexe} -62 C ${128 + mexe} -100 104 -112 80 -104 C 90 -70 90 -40 86 -14 Z`} fill={c} />
    <path d={`M 80 -104 C 60 -130 40 -140 14 -140`} stroke={sombra} strokeWidth={8} fill="none" strokeLinecap="round" />
    <circle cx={151 + mexe} cy={-48} r={29} fill="#fff" />
    <rect x={-108} y={-38} width={216} height={52} rx={26} fill="#fff" />
  </g>
);

const ChapeuFesta: React.FC<{ c: string }> = ({ c }) => (
  <g transform="rotate(8)">
    <clipPath id="cone"><path d="M -78 10 L 0 -190 L 78 10 Q 0 34 -78 10 Z" /></clipPath>
    <g clipPath="url(#cone)">
      <rect x={-90} y={-200} width={180} height={240} fill={c} />
      {[-150, -84, -18].map((y) => <path key={y} d={`M -100 ${y + 40} L 100 ${y - 14} L 100 ${y + 14} L -100 ${y + 68} Z`} fill={cor.creme} />)}
    </g>
    {[0, 60, 120, 180, 240, 300].map((g) => <circle key={g} cx={Math.cos(g / 57.3) * 17} cy={-192 + Math.sin(g / 57.3) * 17} r={15} fill={cor.creme} />)}
  </g>
);

const Chifres: React.FC = () => (
  <g stroke={cor.marrom} strokeWidth={20} strokeLinecap="round" fill="none">
    {[-1, 1].map((s) => (
      <path key={s} d={`M ${s * 46} 6 C ${s * 50} -50 ${s * 70} -90 ${s * 112} -140 M ${s * 60} -58 L ${s * 118} -66 M ${s * 78} -94 L ${s * 60} -146`} />
    ))}
  </g>
);

const aco = { base: "#B3BEC6", claro: "#EEF3F5", medio: "#8996A0", escuro: "#46525B" };
const Tubo: React.FC<{ d: string; l: number }> = ({ d, l }) => (
  <Arame d={d} p={1} l={l} lb={7} c={aco.base} borda={aco.escuro} luz={aco.claro} />
);
/** Arame ondulado (suspensão do encosto e do assento). */
const Ondulado: React.FC<{ x1: number; y1: number; x2: number; y2: number; n: number; a: number }> = ({ x1, y1, x2, y2, n, a }) => {
  const t = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / t, uy = (y2 - y1) / t;
  const d = new Array(n * 12 + 1).fill(0).map((_, i) => {
    const q = i / (n * 12), o = Math.sin(q * n * Math.PI * 2) * a;
    return `${x1 + ux * q * t - uy * o} ${y1 + uy * q * t + ux * o}`;
  });
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={`M ${d.join(" L ")}`} stroke={aco.escuro} strokeWidth={11} />
      <path d={`M ${d.join(" L ")}`} stroke="#D5DDE2" strokeWidth={6} />
    </g>
  );
};

/** Só a estrutura metálica do banco, nas mesmas medidas do banco pronto. */
const Estrutura: React.FC = () => (
  <g>
    {/* trilhos e pés */}
    <rect x={-155} y={-20} width={310} height={20} rx={6} fill={aco.medio} stroke={aco.escuro} strokeWidth={4} />
    {[-1, 1].map((l) => <path key={l} d={`M ${l * 92} -58 L ${l * 142} -58 L ${l * 146} -18 L ${l * 104} -18 Z`} fill={aco.base} stroke={aco.escuro} strokeWidth={4} strokeLinejoin="round" />)}
    {/* apoio de cabeça */}
    <Tubo l={13} d="M -39 -478 L -39 -550 M 39 -478 L 39 -550" />
    <Tubo l={9} d="M -80 -592 L 80 -592" />
    <Tubo l={16} d="M -44 -548 C -76 -548 -82 -562 -82 -590 C -82 -628 -72 -642 -40 -642 L 40 -642 C 72 -642 82 -628 82 -590 C 82 -562 76 -548 44 -548 Z" />
    {/* suspensão do encosto */}
    {[-392, -335, -278, -221].map((y, i) => {
      const x = [146, 152, 152, 148][i];
      return <Ondulado key={y} x1={-x} y1={y} x2={x} y2={y} n={7} a={13} />;
    })}
    <Tubo l={9} d="M -52 -440 L -52 -170 M 52 -440 L 52 -170" />
    {/* quadro do encosto */}
    <Tubo l={24} d="M -140 -166 L 140 -166" />
    <Tubo l={30} d="M -146 -130 C -184 -290 -174 -444 -118 -486 C -60 -506 60 -506 118 -486 C 174 -444 184 -290 146 -130" />
    <path d="M -128 -462 C -60 -482 60 -482 128 -462 L 138 -424 C 60 -440 -60 -440 -138 -424 Z" fill={aco.base} stroke={aco.escuro} strokeWidth={4} strokeLinejoin="round" />
    {[-84, -28, 28, 84].map((x) => <ellipse key={x} cx={x} cy={-456 + Math.abs(x) * 0.06} rx={15} ry={8} fill={aco.escuro} />)}
    {/* quadro do assento */}
    {[-120, -60, 0, 60, 120].map((x) => <Ondulado key={x} x1={x * 0.92} y1={-150} x2={x} y2={-104} n={2} a={9} />)}
    <path d="M -176 -112 L 176 -112 C 200 -112 206 -98 202 -82 C 198 -60 184 -50 160 -50 L -160 -50 C -184 -50 -198 -60 -202 -82 C -206 -98 -200 -112 -176 -112 Z" fill={aco.base} stroke={aco.escuro} strokeWidth={5} />
    <path d="M -172 -101 L 172 -101" stroke={aco.claro} strokeWidth={6} strokeLinecap="round" />
    {[-120, -60, 0, 60, 120].map((x) => <rect key={x} x={x - 20} y={-86} width={40} height={20} rx={10} fill={aco.escuro} />)}
    {/* articulações */}
    {[-1, 1].map((l) => (
      <g key={l} transform={`translate(${l * 158} -138)`}>
        <circle r={36} fill={aco.medio} stroke={aco.escuro} strokeWidth={5} />
        <circle r={22} fill={aco.base} stroke={aco.escuro} strokeWidth={4} />
        <circle r={8} fill={aco.escuro} />
        {[0, 90, 180, 270].map((g) => <circle key={g} cx={29} r={3.5} fill={aco.escuro} transform={`rotate(${g + 45})`} />)}
      </g>
    ))}
  </g>
);

export const Banco: React.FC<{
  /** só a estrutura metálica, sem espuma nem capa */
  estrutura?: boolean;
  pele: Pele; chapeu?: "noel" | "duende" | "rena" | "festa"; chapeuCor?: string; chapeuP?: number; chapeuY?: number; laco?: number; mexe?: number;
}> = ({ estrutura, pele, chapeu, chapeuCor = cor.ouro, chapeuP = 1, chapeuY = 0, laco = 0, mexe = 0 }) => (
  <g>
    {estrutura ? <Estrutura /> : (<>
    <rect x={-155} y={-20} width={310} height={20} rx={10} fill="#2A2422" />
    <path d="M -120 -60 L -132 -14 L 132 -14 L 120 -60 Z" fill="#3B3330" />
    <rect x={-46} y={-560} width={14} height={70} fill="#8C8580" />
    <rect x={32} y={-560} width={14} height={70} fill="#8C8580" />
    <rect x={-92} y={-650} width={184} height={118} rx={44} fill={pele.base} />
    <rect x={-62} y={-634} width={124} height={86} rx={30} fill={pele.claro} />
    <path d="M -150 -120 C -196 -290 -184 -458 -124 -500 C -62 -526 62 -526 124 -500 C 184 -458 196 -290 150 -120 Z" fill={pele.base} />
    <path d="M -92 -130 C -114 -290 -110 -420 -80 -462 C -40 -478 40 -478 80 -462 C 110 -420 114 -290 92 -130 Z" fill={pele.claro} />
    <path d="M -102 -375 Q 0 -355 102 -375 M -105 -285 Q 0 -265 105 -285" stroke={pele.escuro} strokeWidth={6} strokeDasharray="14 10" fill="none" strokeLinecap="round" />
    <path d="M -150 -178 L 150 -178 C 196 -178 212 -140 204 -104 C 198 -66 176 -48 140 -48 L -140 -48 C -176 -48 -198 -66 -204 -104 C -212 -140 -196 -178 -150 -178 Z" fill={pele.base} />
    <path d="M -96 -178 L 96 -178 C 112 -140 112 -90 100 -48 L -100 -48 C -112 -90 -112 -140 -96 -178 Z" fill={pele.claro} />
    <path d="M -150 -178 L 150 -178" stroke={pele.escuro} strokeWidth={8} strokeLinecap="round" />
    </>)}
    {laco > 0 && <g transform={`translate(-14 -318) rotate(${-14 + mexe * 0.3}) scale(${laco * 0.62})`}><Laco c={cor.vermelho} s={cor.vinho} /></g>}
    {chapeu === "rena" && <circle cy={-590} r={26 * chapeuP} fill="#D93A3F" />}
    {chapeu && chapeuP > 0 && (
      <g transform={`translate(0 ${(estrutura ? -650 : -636) + chapeuY}) scale(${chapeu === "rena" ? chapeuP : 1})`}>
        {chapeu === "festa" ? <ChapeuFesta c={chapeuCor} /> : chapeu === "rena" ? <Chifres /> : (
          <GorroNoel c={chapeu === "noel" ? cor.vermelho : cor.verdeClaro} sombra={chapeu === "noel" ? cor.vinho : cor.verde} mexe={mexe} />
        )}
      </g>
    )}
  </g>
);

/** Laço de presente. */
export const Laco: React.FC<{ c: string; s: string }> = ({ c, s }) => (
  <g strokeLinecap="round" strokeLinejoin="round">
    <path d="M -6 10 C -30 60 -60 90 -96 112 M 6 10 C 30 60 60 90 96 112" stroke={s} strokeWidth={34} fill="none" />
    {[-1, 1].map((d) => (
      <path key={d} d={`M 0 0 C ${d * 40} -70 ${d * 110} -92 ${d * 142} -52 C ${d * 168} -14 ${d * 120} 36 0 0 Z`} stroke={c} strokeWidth={34} fill={s} />
    ))}
    <rect x={-28} y={-30} width={56} height={58} rx={18} fill={c} stroke={s} strokeWidth={5} />
  </g>
);

/** Varal de luzes que pisca na batida. */
export const Luzes: React.FC<{ f: number; w: number; y: number; p: number; fio: string }> = ({ f, w, y, p, fio }) => {
  const n = Math.round(w / 120);
  const vao = 3;
  const alt = (x: number) => {
    const u = (((x / w + 0.5) * vao) % 1 + 1) % 1;
    return y + 4 * 62 * u * (1 - u) - (1 - p) * 340;
  };
  const pts = new Array(121).fill(0).map((_, i) => { const x = (i / 120 - 0.5) * w; return `${x},${alt(x)}`; });
  const cs = [cor.vermelho, cor.creme, cor.verdeClaro, cor.ouroClaro];
  return (
    <g>
      <polyline points={pts.join(" ")} fill="none" stroke={fio} strokeWidth={6} />
      {new Array(n).fill(0).map((_, i) => {
        const x = ((i + 0.5) / n - 0.5) * w;
        const acesa = (Math.floor(f / 15) + i) % 2 === 0;
        return (
          <g key={i} transform={`translate(${x} ${alt(x)}) rotate(${Math.sin(f / 14 + i) * 8})`}>
            {acesa && <circle cy={34} r={42} fill={cs[i % 4]} opacity={0.28} />}
            <rect x={-9} y={-4} width={18} height={18} rx={4} fill={fio} />
            <path d="M -14 14 C -24 34 -14 56 0 62 C 14 56 24 34 14 14 Z" fill={cs[i % 4]} opacity={acesa ? 1 : 0.62} />
          </g>
        );
      })}
    </g>
  );
};
