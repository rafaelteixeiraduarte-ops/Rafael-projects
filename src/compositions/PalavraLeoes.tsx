import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Boneco, calma, mix } from "./BonecoPalavra";
import { Anjo } from "./PalavraAnjos";
import { Texto, Versiculo, trava } from "./PalavraAmanha";
import { mistura } from "./PersonagemPalavra";

// Story bíblico (Daniel 6:22): ele está na cova, cercado de leões. O anjo desce,
// as bocas se fecham e, quando amanhece, o filhote vem pedir carinho.

const CHAO = 1600;
const X = 480;

const Leao: React.FC<{ f: number; bravo: number; l: number; filhote?: boolean }> = ({ f, bravo, l, filhote }) => {
  const c = (a: string, b: string) => mistura(l, a, b);
  const pelo = c("#6d5647", "#eeb04f");
  const sombra = c("#574439", "#d8933a");
  const juba = c("#40292a", "#b4522c");
  const claro = c("#8f7a68", "#ffe3b0");
  const traco = c("#160e12", "#5a2a1c");
  const rugido = bravo * (0.72 + 0.28 * Math.sin(f / 5));
  const respira = Math.sin(f / 22) * 3 * (1 - bravo);
  const cy = -84 - 72 * bravo + respira;
  const rabo = Math.sin(f / (bravo > 0.5 ? 6 : 15)) * 20;
  return (
    <g>
      <path d={`M -160 -26 Q -232 ${-24 + rabo * 0.4} ${-214 + rabo} -112`} stroke={sombra} strokeWidth={15} strokeLinecap="round" fill="none" />
      <circle cx={-214 + rabo} cy={-118} r={20} fill={juba} />
      <path d={`M -172 0 C -200 -72 -150 ${-132 - respira} -90 ${-126 - respira} C -30 -136 40 -130 82 -90 L 96 0 Z`} fill={pelo} />
      <path d="M -150 -84 C -104 -104 -60 -74 -62 -30" stroke={sombra} strokeWidth={8} strokeLinecap="round" fill="none" />
      <rect x={-128} y={-26} width={92} height={27} rx={13} fill={pelo} />
      <rect x={30} y={-32} width={128} height={33} rx={16} fill={pelo} />
      <path d="M 128 -4 V -17 M 142 -4 V -17" stroke={traco} strokeWidth={4} strokeLinecap="round" />
      <g transform={`translate(96 ${cy}) rotate(${(1 - bravo) * 7 + Math.sin(f / 9) * 2.5 * bravo})`}>
        {filhote ? null : (
          <>
            {Array.from({ length: 13 }, (_, i) => {
              const a = (i / 13) * Math.PI * 2;
              return <circle key={i} cx={Math.cos(a) * 60} cy={Math.sin(a) * 60} r={31} fill={juba} />;
            })}
            <circle r={66} fill={juba} />
          </>
        )}
        {[-40, 40].map((x) => <g key={x}><circle cx={x} cy={-46} r={19} fill={pelo} /><circle cx={x} cy={-45} r={10} fill={sombra} /></g>)}
        <path d="M -52 -8 C -54 -58 54 -58 52 -8 C 52 34 30 54 0 54 C -30 54 -52 34 -52 -8 Z" fill={pelo} />
        {/* olhos */}
        {[-21, 21].map((x) => bravo > 0.4 ? (
          <g key={x}>
            <ellipse cx={x} cy={-12} rx={9} ry={8} fill="#ffd34d" />
            <circle cx={x} cy={-11} r={4} fill="#160e12" />
            <path d={`M ${x - Math.sign(x) * 13} -14 L ${x + Math.sign(x) * 13} -28`} stroke={traco} strokeWidth={7} strokeLinecap="round" />
          </g>
        ) : (
          <path key={x} d={`M ${x - 9} -12 q 9 8 18 0`} stroke={traco} strokeWidth={5} strokeLinecap="round" fill="none" />
        ))}
        {/* boca */}
        {rugido > 0.08 ? (
          <g transform={`translate(0 20) scale(1 ${rugido})`}>
            <path d="M -27 0 H 27 Q 30 48 0 50 Q -30 48 -27 0 Z" fill="#3a0e14" />
            <path d="M -16 40 Q 0 24 16 40 Q 0 50 -16 40 Z" fill="#c0504c" />
            <path d="M -22 0 L -15 20 L -8 0 Z M 22 0 L 15 20 L 8 0 Z" fill="#fff4df" />
          </g>
        ) : null}
        <circle cx={-14} cy={16} r={17} fill={claro} />
        <circle cx={14} cy={16} r={17} fill={claro} />
        <path d="M -11 1 H 11 L 0 13 Z" fill={traco} strokeLinejoin="round" stroke={traco} strokeWidth={4} />
        {bravo < 0.4 ? <path d="M 0 13 V 22 M -14 22 Q -6 31 0 22 Q 6 31 14 22" stroke={traco} strokeWidth={4} strokeLinecap="round" fill="none" /> : null}
      </g>
    </g>
  );
};

const Cenario: React.FC = () => {
  const f = useCurrentFrame();
  const l = interpolate(f, [232, 330, 400, 480], [0, 0.3, 0.45, 1], trava);
  const c = (a: string, b: string) => mistura(l, a, b);
  const bravo = interpolate(f, [262, 306], [1, 0], calma);
  const desce = interpolate(f, [216, 290], [0, 1], calma);
  const some = interpolate(f, [440, 490], [1, 0], calma);
  const zoom = interpolate(f, [0, 94, 150, 480, 590], [1.14, 1.2, 1, 1, 1.06], calma);
  const vem = interpolate(f, [372, 456], [0, 1], calma);
  const afaga = interpolate(f, [452, 474], [0, 1], calma);
  const tremor = Math.sin(f * 1.7) * 1.6 * bravo;
  const cx = 900 - 224 * vem;
  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
      <defs>
        <linearGradient id="covaLe" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c("#120f1c", "#7a2f2b")} />
          <stop offset="0.85" stopColor={c("#2a2236", "#d9793f")} />
        </linearGradient>
        <linearGradient id="feixeLe" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe9a8" stopOpacity={0} />
          <stop offset="0.5" stopColor="#ffe9a8" stopOpacity={0.16} />
          <stop offset="1" stopColor="#ffe9a8" stopOpacity={0.5} />
        </linearGradient>
        <radialGradient id="haloLe">
          <stop offset="0" stopColor="#fff0bf" stopOpacity={0.75} />
          <stop offset="1" stopColor="#fff0bf" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#covaLe)" />
      <g transform={`translate(${X} ${CHAO}) scale(${zoom}) translate(${-X} ${-CHAO})`}>
        {/* pedras da cova */}
        {Array.from({ length: 40 }, (_, i) => {
          const r = Math.floor(i / 8);
          const x = -190 + (i % 8) * 190 + (r % 2) * 95;
          return <rect key={i} x={x} y={1010 + r * 116} width={176} height={102} rx={20} fill={c("#3a3049", "#a9502f")} opacity={0.28 + 0.12 * ((i * 7) % 3)} />;
        })}
        <path d={`M ${X - 90} 200 H ${X + 90} L ${X + 330} ${CHAO + 40} H ${X - 330} Z`} fill="url(#feixeLe)" opacity={desce} style={{ filter: "blur(18px)" }} />
        <rect x={-300} y={CHAO - 20} width={1700} height={900} fill={c("#1a1524", "#8a3c2a")} />
        <rect x={-300} y={CHAO - 20} width={1700} height={20} fill={c("#4a3f5a", "#f0a45c")} />
        {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M ${-40 + ((i * 263) % 1150)} ${CHAO + 110 + ((i * 61) % 190)} l 44 -10 m -30 16 l 40 6`} stroke={c("#3a3049", "#d98a45")} strokeWidth={6} strokeLinecap="round" />)}

        {/* anjo */}
        <circle cx={X} cy={1180} r={420} fill="url(#haloLe)" opacity={desce * some * 0.9} />
        {desce > 0 && some > 0 ? (
          <g transform={`translate(${X} ${1270 - 260 * (1 - desce) - 200 * (1 - some) + Math.sin(f / 18) * 8}) scale(1.08)`} opacity={Math.min(desce * 1.5, 1) * some}>
            <Anjo f={f} ouro={1} abre={desce} i={0} />
          </g>
        ) : null}

        <g transform={`translate(148 ${CHAO + 40}) scale(1.28)`}><Leao f={f} bravo={bravo} l={l} /></g>
        <g transform={`translate(944 ${CHAO + 40}) scale(-1.28 1.28)`}><Leao f={f + 17} bravo={bravo} l={l} /></g>

        <ellipse cx={X + 26} cy={CHAO + 62} rx={120} ry={14} fill="#0b0812" opacity={0.35} />
        <Boneco
          x={X + tremor}
          y={CHAO + 62}
          esc={1.4}
          hy={-32}
          pes={[{ x: 60, y: 0 }, { x: 46, y: 0 }]}
          inclina={interpolate(f, [0, 232, 300, 456, 480], [22, 22, -2, 0, 8], calma)}
          mao={mix(afaga, { x: 54, y: -10 }, { x: 78, y: -30 + Math.sin(f / 7) * 5 })}
          maoFundo={{ x: 56, y: -14 }}
          calca={["#33405e", "#4a5c84"]}
          sapato={["#2f2226", "#543c34"]}
          roupa={{ cor: c("#3c6a68", "#2f9c8c"), luz: c("#5b8a85", "#7ad8c0"), manga: c("#325957", "#23806f"), mangaFundo: c("#284846", "#1c6759") }}
          cabeca={{ f, humor: interpolate(f, [0, 236, 310, 400], [0, 0.03, 0.55, 1], trava), noite: 0.3 * (1 - l), suor: f < 250, giro: interpolate(f, [0, 40, 70, 120, 150, 224, 262, 400, 440, 470], [8, 8, -8, -8, 10, 10, -30, -24, 4, 12], calma), olharY: f > 236 && f < 430 ? -2 : f > 440 ? 2 : 0, fechado: f > 530 }}
        />
        {/* filhote */}
        <g transform={`translate(${cx} ${CHAO + 92 - Math.abs(Math.sin(vem * Math.PI * 5)) * 16}) scale(-0.62 0.62)`} opacity={interpolate(f, [366, 380], [0, 1], trava)}>
          <Leao f={f + 40} bravo={0} l={l} filhote />
        </g>
        {f > 476 ? [0, 1, 2].map((i) => {
          const t = ((f - 476 + i * 20) % 60) / 60;
          return f - 476 > 60 - i * 20 || i === 0 ? <path key={i} transform={`translate(${650 + i * 24 + Math.sin(t * 6 + i) * 12} ${1530 - 170 * t}) scale(${0.7 + 0.5 * t})`} d="M 0 16 C -30 -4 -18 -26 0 -10 C 18 -26 30 -4 0 16 Z" fill="#fff0cf" opacity={Math.sin(t * Math.PI)} /> : null;
        }) : null}
      </g>
    </svg>
  );
};

export const PalavraLeoes: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#120f1c" }}>
    <Audio src={staticFile("palavra-leoes.wav")} />
    <Cenario />
    <AbsoluteFill style={{ backgroundImage: `url(${staticFile("grao.png")})`, opacity: 0.045 }} />
    <Sequence durationInFrames={94}>
      <Texto linhas={["Cercado de", "problemas?"]} dura={94} tamanho={146} claro modo="peso" />
    </Sequence>
    <Sequence from={96} durationInFrames={240}>
      <Versiculo dura={240} tamanho={106} grande={["“O meu Deus", "enviou o seu anjo,", "que fechou a boca", "dos leões.”"]} resto={[]} fonte="Daniel 6:22" quandoFonte={112} />
    </Sequence>
    <Sequence from={344} durationInFrames={108}>
      <Texto linhas={["O que ruge", "não te toca."]} dura={108} tamanho={140} passo={6} claro />
    </Sequence>
    <Sequence from={462}>
      <Texto linhas={["Fique em paz.", "Deus está aí."]} dura={138} tamanho={128} passo={7} claro fica />
    </Sequence>
  </AbsoluteFill>
);
