import { AbsoluteFill, Audio, Easing, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Boneco, calma, mix } from "./BonecoPalavra";
import { Texto, Versiculo, trava } from "./PalavraAmanha";
import { mistura } from "./PersonagemPalavra";

// Story bíblico (2 Coríntios 12:9): o vaso quebrado é remontado com ouro, e a
// luz passa justamente pelas marcas.

const CHAO = 1620;
const ESC = 1.45;
const VX = 748;
const VY = 1330;
const JUNTA = 236;
const ACENDE = 420;

type Pt = [number, number];
const A: Pt = [-12, -34];
const B: Pt = [26, 52];
const M1: Pt = [-52, -112];
const M2: Pt = [44, -104];
const M3: Pt = [-96, -8];
const M4: Pt = [98, 30];
const M5: Pt = [-46, 116];
const M6: Pt = [78, 120];
const CACOS: Pt[][] = [
  [[-40, -200], [60, -200], M2, A, M1],
  [[-190, -200], [-40, -200], M1, A, M3, [-190, -20]],
  [[60, -200], [190, -200], [190, 14], M4, B, A, M2],
  [[-190, -20], M3, A, B, M5, [-80, 200], [-190, 200]],
  [B, M6, [100, 200], [-80, 200], M5],
  [B, M4, [190, 14], [190, 200], [100, 200], M6],
];
const EMENDAS: Pt[][] = [
  [A, M1, [-40, -200]],
  [A, M2, [60, -200]],
  [A, M3, [-190, -20]],
  [A, B],
  [B, M4, [190, 14]],
  [B, M5, [-80, 200]],
  [B, M6, [100, 200]],
];
const linha = (p: Pt[]) => `M ${p.map((q) => q.join(" ")).join(" L ")}`;
const CHAO_CACO = [
  { x: 600, y: 1640, g: 96 },
  { x: 760, y: 1626, g: -70 },
  { x: 900, y: 1648, g: 58 },
  { x: 700, y: 1716, g: -28 },
  { x: 560, y: 1722, g: 140 },
  { x: 900, y: 1740, g: -118 },
];
const VASO = "M -52 -150 H 52 Q 62 -150 60 -136 Q 50 -112 62 -92 C 134 -50 132 60 58 142 Q 52 152 40 152 H -40 Q -52 152 -58 142 C -132 60 -134 -50 -62 -92 Q -50 -112 -60 -136 Q -62 -150 -52 -150 Z";

const Vaso: React.FC<{ l: number }> = ({ l }) => (
  <g>
    <path d={VASO} fill={mistura(l, "#7d5046", "#c4623f")} />
    <path d="M 30 -150 H 52 Q 62 -150 60 -136 Q 50 -112 62 -92 C 134 -50 132 60 58 142 Q 52 152 40 152 H 10 C 90 60 86 -40 34 -92 Q 24 -112 32 -136 Z" fill={mistura(l, "#694138", "#a44c31")} />
    <path d="M -108 -16 Q 0 18 108 -16 M -106 22 Q 0 56 106 22" stroke={mistura(l, "#a98570", "#f7d7a6")} strokeWidth={8} fill="none" />
    <path d="M -86 10 l 14 16 l 14 -12 l 14 18 l 14 -14 l 14 16 l 14 -16 l 14 16 l 14 -16 l 14 14 l 14 -18 l 14 12 l 14 -16" stroke={mistura(l, "#a98570", "#f7d7a6")} strokeWidth={5} strokeLinejoin="round" fill="none" />
    <path d="M -84 -44 Q -98 0 -82 44" stroke={mistura(l, "#97695d", "#e58b66")} strokeWidth={10} strokeLinecap="round" fill="none" />
  </g>
);

const Cenario: React.FC = () => {
  const f = useCurrentFrame();
  const l = interpolate(f, [130, 320, 400, 480], [0, 0.35, 0.55, 1], trava);
  const c = (a: string, b: string) => mistura(l, a, b);
  const brilho = interpolate(f, [ACENDE, ACENDE + 40], [0, 1], calma) * (0.94 + 0.06 * Math.sin(f / 9));
  const zoom = interpolate(f, [0, 94, 150, 480, 590], [1.1, 1.14, 1, 1, 1.07], calma);

  const ergue = interpolate(f, [318, 342], [0, 1], calma);
  const humor = interpolate(f, [0, 140, 300, 350, ACENDE + 20], [0, 0.04, 0.38, 0.55, 1], trava);
  const estica = interpolate(f, [160, 190, 236, 262], [0, 1, 1, 0], calma);
  const peito = interpolate(f, [ACENDE + 20, ACENDE + 44], [0, 1], calma);

  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
      <defs>
        <linearGradient id="parV" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c("#211a1c", "#5b1f2b")} />
          <stop offset="0.8" stopColor={c("#43353a", "#9c4140")} />
        </linearGradient>
        <radialGradient id="luzV">
          <stop offset="0" stopColor="#ffd777" stopOpacity={0.95} />
          <stop offset="0.4" stopColor="#ffb648" stopOpacity={0.38} />
          <stop offset="1" stopColor="#ffb648" stopOpacity={0} />
        </radialGradient>
        <radialGradient id="raioV" gradientUnits="userSpaceOnUse" cx={VX} cy={VY} r={540}>
          <stop offset="0.15" stopColor="#ffe6a6" stopOpacity={0.6} />
          <stop offset="1" stopColor="#ffd777" stopOpacity={0} />
        </radialGradient>
        <clipPath id="vasoTodo">
          <path d={VASO} />
        </clipPath>
        {CACOS.map((p, i) => (
          <clipPath key={i} id={`caco${i}`}>
            <path d={`${linha(p)} Z`} />
          </clipPath>
        ))}
        <filter id="halo" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation={9} />
        </filter>
      </defs>
      <rect width={1080} height={1920} fill="url(#parV)" />
      <g transform={`translate(540 ${CHAO}) scale(${zoom}) translate(-540 ${-CHAO})`}>
        {/* prateleira ao fundo */}
        <rect x={70} y={1196} width={330} height={16} rx={5} fill={c("#5a474c", "#c2625a")} />
        <path d="M 112 1196 V 1150 Q 112 1134 128 1134 H 152 Q 168 1134 168 1150 V 1196 Z M 210 1196 L 200 1120 H 262 L 252 1196 Z M 300 1196 C 280 1170 300 1140 322 1140 H 330 C 352 1140 372 1170 352 1196 Z" fill={c("#4f3e43", "#b9604f")} />
        <rect x={-200} y={CHAO} width={1500} height={800} fill={c("#1a1416", "#481a24")} />
        <rect x={-200} y={CHAO - 18} width={1500} height={18} fill={c("#54444a", "#c2625a")} />
        {/* luz que o vaso espalha */}
        <circle cx={VX} cy={VY + 10} r={560} fill="url(#luzV)" opacity={brilho} />
        <g opacity={brilho} filter="url(#halo)">
          {[196, 158, 232, 304, 342, 20].map((g, i) => {
            const p = (a: number) => {
              const r = ((a + Math.sin(f / 24 + i) * 2) * Math.PI) / 180;
              return `${VX + Math.cos(r) * 560} ${VY + Math.sin(r) * 560}`;
            };
            return <path key={g} d={`M ${VX} ${VY} L ${p(g - 6)} L ${p(g + 6)} Z`} fill="url(#raioV)" />;
          })}
        </g>
        {/* mesinha */}
        <path d={`M 640 1498 L 616 ${CHAO + 34} M 856 1498 L 880 ${CHAO + 34}`} stroke={c("#3b2c2a", "#7a4630")} strokeWidth={20} strokeLinecap="round" />
        <rect x={598} y={1482} width={300} height={28} rx={9} fill={c("#4d3a36", "#a8623f")} />

        <Boneco
          x={296}
          y={CHAO + 40}
          esc={ESC}
          hy={-32 - 75 * ergue}
          pes={[mix(ergue, { x: 60, y: 0 }, { x: 12, y: 0 }), mix(ergue, { x: 46, y: 0 }, { x: -14, y: 0 })]}
          inclina={interpolate(f, [0, 150, 190, 260, 342, 480], [20, 20, 14, 5, 2, -2], calma) + Math.sin(f / 21) * 0.6}
          mao={mix(peito, mix(ergue, { x: 54, y: -8 }, { x: 12, y: 13 }), { x: 22, y: -44 })}
          maoFundo={mix(ergue, mix(estica, { x: 56, y: -14 }, { x: 80, y: -6 }), { x: 20, y: 12 })}
          calca={["#3b4058", "#525a7c"]}
          sapato={["#30211d", "#4d352c"]}
          roupa={{ cor: c("#5a7168", "#79b89c"), luz: c("#7b9389", "#b0e0c6"), manga: c("#4b5f57", "#5c9a80"), mangaFundo: c("#3f514a", "#4c8069") }}
          cabeca={{ f, humor, noite: 0.55 * (1 - l), giro: interpolate(f, [0, 150, JUNTA, 300, 342, 480], [16, 14, 8, -12, -4, -2], calma), olharY: f < JUNTA ? 2 : f < 342 ? -1.5 : 0, fechado: f > 552 }}
        />

        {/* vaso: cacos sobem do chão e se encaixam */}
        {CACOS.map((_, i) => {
          const t = interpolate(f, [JUNTA + i * 15, JUNTA + 46 + i * 15], [0, 1], { ...trava, easing: Easing.bezier(0.45, 0, 0.2, 1) });
          const q = CHAO_CACO[i];
          const cx = CACOS[i].reduce((s, p) => s + Math.max(-110, Math.min(110, p[0])), 0) / CACOS[i].length;
          const cy = CACOS[i].reduce((s, p) => s + Math.max(-150, Math.min(150, p[1])), 0) / CACOS[i].length;
          return (
            <g key={i} transform={`translate(${(q.x - cx) * (1 - t) + VX * t} ${(q.y - cy) * (1 - t) + VY * t - Math.sin(t * Math.PI) * 60}) rotate(${q.g * (1 - t)} ${cx} ${cy})`}>
              <g clipPath={`url(#caco${i})`}>
                <Vaso l={l} />
              </g>
            </g>
          );
        })}
        {/* ouro nas emendas */}
        <g transform={`translate(${VX} ${VY})`} clipPath="url(#vasoTodo)">
          {EMENDAS.map((p, i) => {
            const t = interpolate(f, [346 + i * 6, 378 + i * 6], [0, 1], calma);
            return t > 0 ? (
              <g key={i} fill="none" strokeLinejoin="round" strokeLinecap="round" strokeDasharray={320} strokeDashoffset={320 * (1 - t)}>
                <path d={linha(p)} stroke="#ffdc7d" strokeWidth={20} opacity={brilho * 0.8} filter="url(#halo)" />
                <path d={linha(p)} stroke={mistura(brilho, "#e9b03c", "#fff1b8")} strokeWidth={8} />
              </g>
            ) : null;
          })}
        </g>
        {/* faíscas de luz */}
        {Array.from({ length: 16 }, (_, i) => {
          const t = ((f - ACENDE - i * 7) % 110) / 110;
          return f > ACENDE + i * 7 ? (
            <circle key={i} cx={VX + Math.sin(i * 2.4) * (90 + 190 * t)} cy={VY + 60 - Math.abs(Math.cos(i * 1.7)) * 120 - 230 * t} r={3 + (i % 3) * 1.6} fill="#ffe9ae" opacity={Math.sin(t * Math.PI) * 0.9} />
          ) : null;
        })}
      </g>
    </svg>
  );
};

export const PalavraVaso: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#211a1c" }}>
    <Audio src={staticFile("palavra-vaso.wav")} />
    <Cenario />
    <AbsoluteFill style={{ backgroundImage: `url(${staticFile("grao.png")})`, opacity: 0.045 }} />
    <Sequence durationInFrames={94}>
      <Texto linhas={["Se sente", "em pedaços?"]} dura={94} tamanho={138} claro modo="peso" />
    </Sequence>
    <Sequence from={96} durationInFrames={246}>
      <Versiculo dura={246} tamanho={112} tamanhoResto={76} grande={["“Minha graça", "é suficiente", "a você,"]} resto={["pois o meu poder se", "aperfeiçoa na fraqueza.”"]} fonte="2 Coríntios 12:9" quandoFonte={132} />
    </Sequence>
    <Sequence from={348} durationInFrames={106}>
      <Texto linhas={["Deus junta", "cada pedaço."]} dura={106} tamanho={134} passo={6} claro />
    </Sequence>
    <Sequence from={460}>
      <Texto linhas={["E a luz passa", "pelas marcas."]} dura={140} tamanho={130} passo={7} claro fica />
    </Sequence>
  </AbsoluteFill>
);
