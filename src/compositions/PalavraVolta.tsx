import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Boneco, calma, mix, passos } from "./BonecoPalavra";
import { Texto, Versiculo, trava } from "./PalavraAmanha";
import { mistura } from "./PersonagemPalavra";

// Story bíblico (Lucas 15:20): o filho volta de cabeça baixa. O pai vê de longe,
// corre pela estrada e abraça. A casa acende em festa.

const CHAO = 1600;
const ESC = 1.4;
const ABRACO = 334;
const F = 420;

const Cenario: React.FC = () => {
  const f = useCurrentFrame();
  const l = interpolate(f, [220, ABRACO, 420, 480], [0, 0.4, 0.6, 1], trava);
  const c = (a: string, b: string) => mistura(l, a, b);
  const zoom = interpolate(f, [0, 94, 150, 300, 370, 450, 500, 590], [1.14, 1.2, 1, 1, 1.18, 1.18, 1, 1.03], calma);
  const xs = interpolate(f, [0, 214], [90, F], trava);
  const anda = interpolate(f, [200, 216], [1, 0], trava);
  const corre = interpolate(f, [226, ABRACO], [0, 1], { ...trava, easing: (t) => t * t * 0.4 + t * 0.6 });
  const xp = 895 - (895 - F - 96) * corre;
  const perto = interpolate(f, [214, 262], [0, 1], calma);
  const correndo = interpolate(f, [222, 234, ABRACO - 8, ABRACO + 2], [0, 1, 1, 0], trava);
  const abraca = interpolate(f, [ABRACO - 14, ABRACO + 14], [0, 1], calma);
  const balS = Math.sin((xs / (4 * 28 * ESC)) * 2 * Math.PI) * 16 * anda;
  const balP = Math.sin((xp / (4 * 28 * ESC)) * 2 * Math.PI) * 34 * correndo;
  const festa = interpolate(f, [440, 476], [0, 1], calma);
  const nana = Math.sin(f / 16) * 1.8 * abraca;
  const bolsa = interpolate(f, [ABRACO - 20, ABRACO], [0, 1], { ...trava, easing: (t) => t * t });
  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
      <defs>
        <linearGradient id="ceuVo" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c("#1d2433", "#7a2f6e")} />
          <stop offset="0.45" stopColor={c("#36405a", "#e0607a")} />
          <stop offset="0.82" stopColor={c("#5b6480", "#ffd08a")} />
        </linearGradient>
        <radialGradient id="casaVo">
          <stop offset="0" stopColor="#ffdf94" stopOpacity={0.75} />
          <stop offset="1" stopColor="#ffdf94" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#ceuVo)" />
      <g transform={`translate(${470} ${CHAO}) scale(${zoom}) translate(-470 ${-CHAO})`}>
        <circle cx={250} cy={1300 + 60 * l} r={96} fill="#fff0c0" opacity={interpolate(l, [0.15, 0.5], [0, 1], trava)} />
        <path d="M -300 1900 V 1420 Q 60 1330 380 1420 T 1000 1370 T 1500 1420 V 1900 Z" fill={c("#2f3850", "#b8587a")} />
        <path d="M -300 1900 V 1530 Q 200 1470 600 1530 Q 860 1500 1500 1470 V 1900 Z" fill={c("#283047", "#8f4a6c")} />

        {/* casa */}
        <circle cx={900} cy={1400} r={420} fill="url(#casaVo)" opacity={0.35 + 0.55 * festa} />
        <g transform={`translate(890 ${CHAO - 26})`}>
          <rect x={60} y={-352} width={44} height={90} fill={c("#3f3a48", "#a2503f")} />
          <rect x={-150} y={-210} width={320} height={212} fill={c("#76707c", "#fff0d6")} />
          <path d="M -190 -200 L 10 -346 L 210 -200 Z" fill={c("#4a3f4e", "#c8503c")} />
          <rect x={86} y={-148} width={64} height={62} rx={6} fill="#ffcf6b" />
          <path d="M 118 -148 V -86 M 86 -117 H 150" stroke={c("#4a3f4e", "#8a4a32")} strokeWidth={6} />
          <rect x={-34} y={-134} width={78} height={136} rx={6} fill="#ffcf6b" />
          <rect x={-116} y={-148} width={56} height={62} rx={6} fill="#ffcf6b" />
          <path d="M -88 -148 V -86 M -116 -117 H -60" stroke={c("#4a3f4e", "#8a4a32")} strokeWidth={6} />
          {/* fumaça */}
          {[0, 1, 2].map((i) => { const t = ((f + i * 30) % 90) / 90; return <circle key={i} cx={82 + 40 * t + Math.sin(t * 6) * 10} cy={-360 - 130 * t} r={14 + 24 * t} fill="#fff4e4" opacity={0.3 * (1 - t)} />; })}
        </g>
        <rect x={-300} y={CHAO - 26} width={1700} height={900} fill={c("#232b3e", "#5c7a4a")} />
        <path d={`M -300 ${CHAO - 26} H 1400 V ${CHAO + 92} H -300 Z`} fill={c("#4a5066", "#e8b878")} />
        <path d={`M -300 ${CHAO - 26} H 1400`} stroke={c("#6a7088", "#ffe2b0")} strokeWidth={9} />
        {[[70, 1700], [260, 1790], [480, 1730], [690, 1800], [860, 1720], [1010, 1790]].map(([x, y], i) => <path key={i} d={`M ${x - 9} ${y} l -5 -22 M ${x} ${y} l 1 -30 M ${x + 9} ${y} l 7 -20`} stroke={c("#38425a", "#8fae62")} strokeWidth={6} strokeLinecap="round" />)}

        {/* varal de bandeirinhas */}
        <g opacity={festa} transform={`translate(0 ${-55 - 40 * (1 - festa)})`}>
          <path d="M -60 1130 Q 330 1270 700 1250" stroke="#fff0d6" strokeWidth={5} fill="none" />
          {Array.from({ length: 9 }, (_, i) => {
            const t = (i + 0.6) / 9.4;
            const x = (1 - t) ** 2 * -60 + 2 * t * (1 - t) * 330 + t * t * 700;
            const y = (1 - t) ** 2 * 1130 + 2 * t * (1 - t) * 1270 + t * t * 1250;
            return <path key={i} transform={`translate(${x} ${y}) rotate(${Math.sin(f / 12 + i) * 9})`} d="M -23 0 H 23 V 50 L 0 34 L -23 50 Z" fill={["#ffe06a", "#5cc6b8", "#fff4e0", "#ff8a5c"][i % 4]} />;
          })}
        </g>

        <ellipse cx={xs + 45 * abraca} cy={CHAO + 40} rx={72 + 40 * abraca} ry={11} fill="#10131c" opacity={0.35} />
        <ellipse cx={xp} cy={CHAO + 40} rx={66} ry={10} fill="#10131c" opacity={0.3 * perto} />
        {/* trouxa */}
        <g transform={`translate(${xs - 66 + 20 * bolsa - 30 * bolsa} ${CHAO - 188 + 182 * bolsa}) rotate(${-22 * bolsa})`}>
          <circle r={42} fill="#7a5a44" /><path d="M -14 -38 L -24 -62 L 0 -48 L 22 -64 L 14 -38 Z" fill="#8f6c52" />
          <path d="M -30 8 l 20 -6 M 6 18 l 18 -10" stroke="#5c4232" strokeWidth={5} strokeLinecap="round" />
        </g>
        <Boneco
          x={xs}
          y={CHAO + 40}
          esc={ESC}
          gira={nana}
          pes={passos(xs, ESC, 9 + 13 * anda)}
          inclina={interpolate(f, [0, 214, 250, ABRACO, ABRACO + 14], [18, 18, 5, 5, 9], calma)}
          mao={mix(abraca, mix(bolsa, { x: -30, y: -34 }, { x: 20, y: 6 }), { x: 74, y: -44 })}
          maoFundo={mix(abraca, { x: 18 - balS, y: 13 }, { x: 72, y: -62 })}
          calca={["#4a463e", "#655f54"]}
          sapato={["#3a2e28", "#54443a"]}
          roupa={{ cor: c("#6e6a5e", "#8f9a86"), luz: c("#878274", "#b2bca6"), manga: c("#5c584d", "#74806c"), mangaFundo: c("#4c4940", "#5f6a58") }}
          cabeca={{ f, humor: interpolate(f, [0, 226, 300, ABRACO, ABRACO + 40], [0, 0.02, 0.12, 0.3, 1], trava), noite: 0.25 * (1 - l), giro: interpolate(f, [0, 214, 240, ABRACO - 6, ABRACO + 12], [22, 22, -4, -4, 10], calma), lagrima: interpolate(f, [ABRACO - 30, ABRACO, 430, 460], [0, 1, 1, 0], trava), fechado: f > ABRACO + 8 }}
        />
        {f > 212 ? (
          <Boneco
            x={xp}
            y={CHAO - 30 + 70 * perto}
            esc={0.46 + (ESC * 1.05 - 0.46) * perto}
            lado={-1}
            gira={-nana}
            pes={passos(895 - xp, ESC, 9 + 25 * correndo)}
            inclina={interpolate(f, [222, 240, ABRACO - 10, ABRACO + 14], [0, 13, 13, 8], calma)}
            mao={mix(abraca, mix(correndo, { x: 14, y: 13 }, { x: 60 + balP * 0.3, y: -72 }), { x: 78, y: -36 })}
            maoFundo={mix(abraca, mix(correndo, { x: 20, y: 12 }, { x: 68 - balP * 0.3, y: -82 }), { x: 74, y: -58 })}
            calca={["#5a3a30", "#785044"]}
            sapato={["#33241b", "#4c3527"]}
            roupa={{ cor: c("#a0503c", "#e8603f"), luz: c("#bb7158", "#ff9670"), manga: c("#86422f", "#c44c2e"), mangaFundo: c("#6e3526", "#a33e25") }}
            cabeca={{ f: f + 30, humor: interpolate(f, [222, 260, ABRACO], [0.6, 0.85, 1], trava), noite: 0.2 * (1 - l), penteado: "curto", corCabelo: "#d9d5cc", giro: interpolate(f, [ABRACO - 10, ABRACO + 12], [-6, 8], calma), lagrima: interpolate(f, [ABRACO, ABRACO + 20, 430, 460], [0, 0.8, 0.8, 0], trava), fechado: f > ABRACO + 6 }}
          />
        ) : (
          <g transform={`translate(${890 + 5} ${CHAO - 30})`} opacity={interpolate(f, [150, 176], [0, 1], trava)}>
            <Boneco x={0} y={0} esc={0.46} lado={-1} pes={[{ x: 8, y: 0 }, { x: -10, y: 0 }]} mao={{ x: 40, y: -96 }} maoFundo={{ x: 20, y: 12 }} calca={["#5a3a30", "#785044"]} sapato={["#33241b", "#4c3527"]} roupa={{ cor: "#a0503c", luz: "#bb7158", manga: "#86422f", mangaFundo: "#6e3526" }} cabeca={{ f, humor: 0.5, noite: 0.2, penteado: "curto", corCabelo: "#d9d5cc" }} />
          </g>
        )}
        {/* corações do abraço */}
        {f > ABRACO + 10 ? Array.from({ length: 7 }, (_, i) => {
          const t = ((f - ABRACO - 10 + i * 13) % 91) / 91;
          return f - ABRACO - 10 > 91 - i * 13 || i === 0 ? <path key={i} transform={`translate(${F - 70 + ((i * 53) % 240) + Math.sin(t * 6 + i) * 14} ${1230 - 190 * t}) scale(${0.8 + 0.6 * t})`} d="M 0 16 C -30 -4 -18 -26 0 -10 C 18 -26 30 -4 0 16 Z" fill="#fff0cf" opacity={Math.sin(t * Math.PI) * 0.95} /> : null;
        }) : null}
      </g>
    </svg>
  );
};

export const PalavraVolta: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#1d2433" }}>
    <Audio src={staticFile("palavra-volta.wav")} />
    <Cenario />
    <AbsoluteFill style={{ backgroundImage: `url(${staticFile("grao.png")})`, opacity: 0.045 }} />
    <Sequence durationInFrames={94}>
      <Texto linhas={["Acha que é tarde", "pra voltar?"]} dura={94} tamanho={114} claro modo="peso" />
    </Sequence>
    <Sequence from={96} durationInFrames={240}>
      <Versiculo dura={240} tamanho={92} tamanhoResto={76} grande={["“...seu pai o viu e,", "cheio de compaixão,", "correu para", "seu filho,"]} resto={["e o abraçou e beijou.”"]} fonte="Lucas 15:20" passo={6} quandoResto={88} quandoFonte={122} />
    </Sequence>
    <Sequence from={344} durationInFrames={108}>
      <Texto linhas={["O Pai corre", "até você."]} dura={108} tamanho={144} passo={7} claro />
    </Sequence>
    <Sequence from={462}>
      <Texto linhas={["Pode voltar", "pra casa."]} dura={138} tamanho={140} passo={7} claro fica />
    </Sequence>
  </AbsoluteFill>
);
