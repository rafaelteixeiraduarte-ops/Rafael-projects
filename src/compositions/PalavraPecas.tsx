import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Boneco, calma, mix, salto } from "./BonecoPalavra";
import { Texto, Versiculo, trava } from "./PalavraAmanha";
import { mistura } from "./PersonagemPalavra";

// Story bíblico (Romanos 8:28): peças soltas e uma peça feia na mão. O quadro
// vai se montando e falta justo ela: era o tronco da árvore.

const CHAO = 1610;
const ESC = 1.4;
const L = 146;
const COL = 4;
const LIN = 3;
const BX = 404;
const BY = 1016;
const FALTA = { r: 2, k: 2 };

const lado = (ax: number, ay: number, dx: number, dy: number, s: number) => {
  const nx = dy;
  const ny = -dx;
  const p = (u: number, v: number) => `${(ax + dx * L * u + nx * L * v * s).toFixed(1)} ${(ay + dy * L * u + ny * L * v * s).toFixed(1)}`;
  return s === 0 ? `L ${p(1, 0)}` : `L ${p(0.4, 0)} C ${p(0.24, 0.32)} ${p(0.76, 0.32)} ${p(0.6, 0)} L ${p(1, 0)}`;
};
const sH = (r: number, k: number) => (r === 0 || r === LIN ? 0 : (r + k) % 2 ? 1 : -1);
const sV = (r: number, k: number) => (k === 0 || k === COL ? 0 : (r * 2 + k) % 3 ? 1 : -1);
const contorno = (r: number, k: number) => {
  const x = k * L;
  const y = r * L;
  return `M ${x} ${y} ${lado(x, y, 1, 0, sH(r, k))} ${lado(x + L, y, 0, 1, sV(r, k + 1))} ${lado(x + L, y + L, -1, 0, -sH(r + 1, k))} ${lado(x, y + L, 0, -1, -sV(r, k))} Z`;
};

const Quadro: React.FC = () => (
  <g>
    <rect width={COL * L} height={LIN * L} fill="#8fd3ff" />
    <circle cx={130} cy={104} r={62} fill="#ffe27a" />
    <path d={`M 0 ${LIN * L} V 330 Q 140 268 300 326 T ${COL * L} 316 V ${LIN * L} Z`} fill="#6fce7f" />
    <path d={`M 0 ${LIN * L} V 392 Q 200 350 ${COL * L} 396 V ${LIN * L} Z`} fill="#46b06a" />
    <path d="M 340 400 C 356 360 352 310 344 262 H 392 C 386 310 384 360 402 400 Z" fill="#7a4a2e" />
    <circle cx={366} cy={150} r={104} fill="#ff6f7d" />
    <circle cx={292} cy={208} r={66} fill="#ff8f93" />
    <circle cx={446} cy={204} r={70} fill="#f45a70" />
    <circle cx={366} cy={226} r={62} fill="#ff8f93" />
    <path d="M 150 220 q 16 -18 30 0 q 16 -18 30 0 M 60 250 q 12 -14 24 0 q 12 -14 24 0" stroke="#33507e" strokeWidth={6} fill="none" strokeLinecap="round" />
  </g>
);

const PECAS = Array.from({ length: COL * LIN }, (_, i) => ({ r: Math.floor(i / COL), k: i % COL, i })).filter((p) => p.r !== FALTA.r || p.k !== FALTA.k);

const Cenario: React.FC = () => {
  const f = useCurrentFrame();
  const l = interpolate(f, [190, 330, 460], [0, 0.4, 1], trava);
  const c = (a: string, b: string) => mistura(l, a, b);
  const zoom = interpolate(f, [0, 94, 150, 480, 590], [1.06, 1.1, 1, 1, 1.03], calma);
  const poe = interpolate(f, [372, 402], [0, 1], calma);
  const encaixa = interpolate(f, [402, 416], [0, 1], salto);
  const olha = interpolate(f, [190, 214], [0, 1], calma);
  const vence = interpolate(f, [448, 470], [0, 1], calma);
  const brilho = interpolate(f, [404, 416, 450], [0, 1, 0], trava);
  const cx = BX + (FALTA.k + 0.5) * L;
  const cy = BY + (FALTA.r + 0.5) * L;
  const dx = 226;
  const maoSolta = { x: 48, y: -40 };
  const maoAlto = { x: 80, y: -62 };
  const mao = mix(vence, mix(poe, maoSolta, maoAlto), { x: 58, y: -112 });
  const px = dx + ESC * 48;
  const py = CHAO + 34 - 114 * ESC - 40 * ESC;
  const dist = Math.min(1, poe);

  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
      <defs>
        <linearGradient id="fundoPe" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c("#23262f", "#12407c")} />
          <stop offset="0.82" stopColor={c("#474c59", "#3f8fd6")} />
        </linearGradient>
        {PECAS.concat([{ ...FALTA, i: 10 }]).map((p) => <clipPath key={p.i} id={`peca${p.i}`}><path d={contorno(p.r, p.k)} /></clipPath>)}
        <radialGradient id="brilhoPe">
          <stop offset="0" stopColor="#fff2c2" stopOpacity={0.75} />
          <stop offset="1" stopColor="#fff2c2" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#fundoPe)" />
      <g transform={`translate(540 ${CHAO}) scale(${zoom}) translate(-540 ${-CHAO})`}>
        <rect x={-300} y={CHAO - 20} width={1800} height={900} fill={c("#2c303a", "#0f3566")} />
        <rect x={-300} y={CHAO - 20} width={1800} height={10} fill={c("#525968", "#7fc0f5")} />
        <circle cx={BX + 2 * L} cy={BY + 1.5 * L} r={500} fill="url(#brilhoPe)" opacity={0.75 * interpolate(l, [0.5, 1], [0, 1], trava)} />
        {/* cavalete */}
        <path d={`M ${BX + 70} ${BY + LIN * L} L ${BX + 20} ${CHAO + 30} M ${BX + COL * L - 70} ${BY + LIN * L} L ${BX + COL * L - 20} ${CHAO + 30}`} stroke={c("#59504a", "#c98a58")} strokeWidth={18} strokeLinecap="round" />
        <rect x={BX - 16} y={BY - 16} width={COL * L + 32} height={LIN * L + 32} rx={12} fill={c("#6b6058", "#e6a86f")} />
        <rect x={BX} y={BY} width={COL * L} height={LIN * L} fill={c("#1b1e26", "#0d2b52")} />
        {/* peças que chegam */}
        {PECAS.map((p) => {
          const ordem = (p.i * 5) % 11;
          const t0 = 176 + ordem * 13;
          const t = interpolate(f, [t0, t0 + 34], [0, 1], calma);
          const ox = 400 + ((p.i * 263) % 630);
          const oy = 1040 + ((p.i * 149) % 700);
          const mx = (p.k + 0.5) * L;
          const my = (p.r + 0.5) * L;
          const x = ox + Math.sin(f / 26 + p.i) * 12 + (BX + mx - ox - Math.sin(f / 26 + p.i) * 12) * t;
          const y = oy + Math.cos(f / 22 + p.i) * 12 + (BY + my - oy - Math.cos(f / 22 + p.i) * 12) * t;
          return (
            <g key={p.i} transform={`translate(${x} ${y}) rotate(${(((p.i * 77) % 300) - 150 + Math.sin(f / 30 + p.i) * 8) * (1 - t)}) scale(${0.62 + 0.38 * t}) translate(${-mx} ${-my})`} opacity={0.8 + 0.2 * t}>
              <g clipPath={`url(#peca${p.i})`}>
                <Quadro />
                <rect width={COL * L} height={LIN * L} x={-60} y={-60} fill="#3a3f4b" opacity={0.72 * (1 - t)} />
              </g>
              <path d={contorno(p.r, p.k)} fill="none" stroke="#1b2a44" strokeOpacity={0.35} strokeWidth={3} />
            </g>
          );
        })}
        {/* brilho do encaixe */}
        <circle cx={cx} cy={cy} r={70 + 190 * (1 - brilho)} stroke="#fff2c2" strokeWidth={10} fill="none" opacity={f > 403 ? brilho * 0.8 : 0} />

        <Boneco
          x={dx}
          y={CHAO + 34}
          esc={ESC}
          pes={[mix(poe * (1 - vence), { x: 13, y: 0 }, { x: 26, y: 0 }), mix(poe * (1 - vence), { x: -14, y: 0 }, { x: -20, y: 0 })]}
          inclina={interpolate(f, [0, 190, 214, 372, 402, 448, 470], [10, 10, 1, 2, 10, 6, -4], calma)}
          mao={mix(vence, { x: 12, y: 13 }, { x: -48, y: -108 })}
          maoFundo={mao}
          dobra={1 - 1.6 * vence}
          dobraFundo={1 - 0.6 * vence}
          calca={["#3b3350", "#564a75"]}
          sapato={["#2c2130", "#54405c"]}
          roupa={{ cor: c("#7c6f52", "#ffc22e"), luz: c("#9a8c6c", "#ffe08a"), manga: c("#675b42", "#e0a01a"), mangaFundo: c("#554b36", "#bd8411") }}
          cabeca={{ f, humor: interpolate(f, [0, 200, 300, 372, 416], [0.03, 0.08, 0.35, 0.5, 1], trava), noite: 0.25 * (1 - l), giro: interpolate(f, [0, 190, 214, 300, 330, 350, 372, 448], [14, 14, -12, -8, 12, 12, -2, -8], calma), olharY: (olha < 0.5 || (f > 318 && f < 358)) ? 2 : -0.5, fechado: f > 530 }}
        />
        {/* a peça dele */}
        {(() => {
          const x = px + (cx - px) * dist + 6;
          const y = py - 16 + (cy - py + 16) * dist - Math.sin(dist * Math.PI) * 30;
          const mx = (FALTA.k + 0.5) * L;
          const my = (FALTA.r + 0.5) * L;
          return (
            <g transform={`translate(${x - 6 * dist} ${y}) rotate(${(-24 + Math.sin(f / 14) * 5) * (1 - dist)}) scale(${0.56 + 0.44 * dist + 0.08 * Math.sin(encaixa * Math.PI) * (f > 402 ? 1 : 0)}) translate(${-mx} ${-my})`}>
              <g clipPath="url(#peca10)">
                <Quadro />
                <rect width={COL * L} height={LIN * L} x={-60} y={-60} fill="#2a211d" opacity={0.86 * (1 - interpolate(f, [396, 416], [0, 1], trava))} />
              </g>
              <path d={contorno(FALTA.r, FALTA.k)} fill="none" stroke={mistura(dist, "#b8a898", "#1b2a44")} strokeOpacity={1 - 0.65 * encaixa} strokeWidth={5 - 2 * dist} />
            </g>
          );
        })()}
        {/* pássaros saem do quadro */}
        {f > 440 ? [0, 1, 2].map((i) => {
          const t = interpolate(f, [440 + i * 14, 560 + i * 14], [0, 1], trava);
          const a = Math.sin(f / 3 + i) * 12;
          return t > 0 && t < 1 ? <path key={i} transform={`translate(${BX + 170 + i * 40 - 260 * t} ${BY + 210 - 330 * t - i * 26}) scale(${0.8 + 0.7 * t})`} d={`M -26 ${-a} Q -12 -12 0 4 Q 12 -12 26 ${-a}`} stroke="#fff6e0" strokeWidth={7} strokeLinecap="round" fill="none" opacity={interpolate(t, [0, 0.1, 0.8, 1], [0, 1, 1, 0], trava)} /> : null;
        }) : null}
      </g>
    </svg>
  );
};

export const PalavraPecas: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#23262f" }}>
    <Audio src={staticFile("palavra-pecas.wav")} />
    <Cenario />
    <AbsoluteFill style={{ backgroundImage: `url(${staticFile("grao.png")})`, opacity: 0.045 }} />
    <Sequence durationInFrames={94}>
      <Texto linhas={["Nada faz", "sentido?"]} dura={94} tamanho={148} claro modo="peso" />
    </Sequence>
    <Sequence from={96} durationInFrames={236}>
      <Versiculo dura={236} tamanho={104} grande={["“...Deus age em", "todas as coisas", "para o bem", "daqueles que", "o amam...”"]} resto={[]} fonte="Romanos 8:28" quandoFonte={104} />
    </Sequence>
    <Sequence from={340} durationInFrames={112}>
      <Texto linhas={["Até essa parte", "tem lugar."]} dura={112} tamanho={124} passo={7} claro />
    </Sequence>
    <Sequence from={464}>
      <Texto linhas={["Deus está", "montando."]} dura={136} tamanho={142} passo={7} claro fica />
    </Sequence>
  </AbsoluteFill>
);
