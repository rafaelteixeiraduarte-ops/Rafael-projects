import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Boneco, calma, mix, passos, salto } from "./BonecoPalavra";
import { Texto, Versiculo, trava } from "./PalavraAmanha";
import { mistura } from "./PersonagemPalavra";

// Story bíblico (João 4:14): ele atravessa o deserto com a garrafa vazia. A água
// brota do chão rachado, o deserto vira jardim e ele bebe.

const CHAO = 1590;
const ESC = 1.4;
const FX = 760;
const BROTA = 236;

const Palmeira: React.FC<{ x: number; y: number; e: number; vira?: number; f: number }> = ({ x, y, e, vira = 1, f }) => (
  <g transform={`translate(${x} ${y}) scale(${e * vira} ${e})`}>
    <path d="M -14 0 Q -4 -150 30 -270 L 48 -266 Q 24 -140 18 0 Z" fill="#a8683a" />
    {[40, 90, 140, 190, 235].map((h) => <path key={h} d={`M ${-10 + h * 0.13} ${-h} q 16 8 30 0`} stroke="#8a4f2a" strokeWidth={5} fill="none" />)}
    {[-168, -132, -92, -52, -14, 18].map((a, i) => (
      <path key={a} transform={`translate(38 -268) rotate(${a + Math.sin(f / 20 + i) * 3})`} d="M 0 0 Q 70 -46 158 10 Q 84 6 0 14 Z" fill={i % 2 ? "#2f9a63" : "#46b673"} />
    ))}
    <circle cx={28} cy={-252} r={12} fill="#c8743a" /><circle cx={50} cy={-250} r={12} fill="#b5622e" />
  </g>
);

const Cenario: React.FC = () => {
  const f = useCurrentFrame();
  const l = interpolate(f, [BROTA, 340, 430, 490], [0, 0.45, 0.65, 1], trava);
  const c = (a: string, b: string) => mistura(l, a, b);
  const zoom = interpolate(f, [0, 94, 150, 480, 590], [1.12, 1.17, 1, 1, 1.05], calma);
  const wx = interpolate(f, [0, 216], [90, 440], trava) + interpolate(f, [352, 390], [0, 50], calma);
  const anda = Math.max(interpolate(f, [202, 218], [1, 0], trava), interpolate(f, [350, 358, 382, 392], [0, 0.6, 0.6, 0], trava));
  const balanco = Math.sin((wx / (4 * 28 * ESC)) * 2 * Math.PI) * 16 * anda;
  const jorra = interpolate(f, [BROTA, BROTA + 26, 330, 380], [0, 1, 1, 0.72], calma) * (1 + 0.05 * Math.sin(f / 4));
  const lago = interpolate(f, [BROTA + 16, 390], [0, 1], calma);
  const pega = interpolate(f, [392, 410], [0, 1], calma);
  const bebe = interpolate(f, [420, 440, 494, 512], [0, 1, 1, 0], calma);
  const cheia = interpolate(f, [398, 420, 440, 494], [0, 1, 1, 0.35], trava);
  const inc = interpolate(f, [0, 200, 250, 392, 410, 424, 440], [19, 19, -3, 0, 8, 6, -8], calma);
  const mao = mix(bebe, mix(pega, { x: 16 + balanco, y: 14 }, { x: 74, y: -38 }), { x: 46, y: -84 });
  const curto = Math.sin(f / 9) * 3;
  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
      <defs>
        <linearGradient id="ceuFo" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c("#5a2a1c", "#0f6f86")} />
          <stop offset="0.45" stopColor={c("#94512c", "#4fb9b8")} />
          <stop offset="0.82" stopColor={c("#d08a4a", "#fdf0c0")} />
        </linearGradient>
        <radialGradient id="solFo">
          <stop offset="0" stopColor="#ffe2a0" stopOpacity={0.6} />
          <stop offset="1" stopColor="#ffe2a0" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#ceuFo)" />
      <g transform={`translate(500 ${CHAO}) scale(${zoom}) translate(-500 ${-CHAO})`}>
        <circle cx={850} cy={1110} r={330} fill="url(#solFo)" />
        <circle cx={850} cy={1110} r={92} fill={c("#ffd98a", "#fff8d8")} />
        <path d="M -200 1800 V 1430 Q 120 1330 360 1420 T 860 1400 T 1400 1420 V 1800 Z" fill={c("#b06a3a", "#a9d9a0")} />
        <path d="M -200 1800 V 1510 Q 260 1430 640 1510 T 1400 1480 V 1800 Z" fill={c("#96552f", "#62b57c")} />
        {/* cactos secos dão lugar às palmeiras */}
        {[[930, 1540, 1.1], [150, 1530, 0.9]].map(([x, y, e]) => (
          <g key={x} transform={`translate(${x} ${y}) scale(${e})`} opacity={interpolate(f, [270, 320], [1, 0], trava)}>
            <path d="M 0 0 V -170 M 0 -60 H -48 V -118 M 0 -90 H 46 V -140" stroke="#6b4a2c" strokeWidth={30} strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </g>
        ))}
        {[[960, 1556, 1.2, -1, 300], [110, 1546, 1.05, 1, 322], [1040, 1530, 0.85, 1, 344]].map(([x, y, e, v, em]) => {
          const s = interpolate(f, [em, em + 34], [0, 1], salto);
          return s > 0 ? <Palmeira key={x} x={x} y={y} e={e * s} vira={v} f={f} /> : null;
        })}

        <rect x={-300} y={CHAO - 40} width={1700} height={900} fill={c("#a8623a", "#4a9f62")} />
        <path d={`M -300 ${CHAO - 40} H 1400`} stroke={c("#d99a5c", "#9fdc92")} strokeWidth={10} />
        {/* chão rachado */}
        <g stroke="#7c4226" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" fill="none" opacity={interpolate(f, [BROTA, 330], [1, 0], trava)}>
          {[[60, 1650], [330, 1700], [640, 1660], [900, 1720], [180, 1800], [520, 1810], [800, 1830]].map(([x, y], i) => <path key={i} d={`M ${x} ${y} l 60 22 l 44 -26 l 66 18 M ${x + 60} ${y + 22} l -14 44 l 30 34 M ${x + 104} ${y - 4} l 18 -34`} />)}
        </g>
        {/* rachadura de onde a água sai */}
        <path d={`M ${FX - 70} ${CHAO + 34} l 40 -12 l 30 16 l 34 -18 l 40 12`} stroke="#5c2f1c" strokeWidth={10} strokeLinejoin="round" fill="none" opacity={1 - lago} />

        {/* lago */}
        <ellipse cx={FX + 40} cy={CHAO + 70} rx={350 * lago} ry={74 * lago} fill="#e8fff2" opacity={0.75} />
        <ellipse cx={FX + 40} cy={CHAO + 72} rx={336 * lago} ry={66 * lago} fill="#2fb3c4" />
        {[0, 1, 2].map((i) => {
          const t = ((f + i * 22) % 66) / 66;
          return <ellipse key={i} cx={FX} cy={CHAO + 60} rx={(40 + 240 * t) * lago} ry={(9 + 46 * t) * lago} fill="none" stroke="#dffcff" strokeWidth={5} opacity={(1 - t) * lago} />;
        })}
        {/* fonte */}
        {jorra > 0 ? (
          <g>
            {[-1, 1].map((s) => <path key={s} d={`M ${FX + s * 8} ${CHAO + 58} C ${FX + s * 10} ${CHAO - 260 * jorra} ${FX + s * 84} ${CHAO - 330 * jorra} ${FX + s * 122} ${CHAO + 58 - 90 * jorra}`} stroke="#7fe0ea" strokeWidth={24} strokeLinecap="round" fill="none" />)}
            <path d={`M ${FX} ${CHAO + 58} V ${CHAO + 58 - 390 * jorra}`} stroke="#c9f7fb" strokeWidth={34} strokeLinecap="round" />
            {Array.from({ length: 22 }, (_, i) => {
              const t = ((f * 1.1 + i * 9) % 38) / 38;
              const d = ((i % 9) - 4) * 38;
              return <circle key={i} cx={FX + d * t * 1.2} cy={CHAO + 58 - jorra * (390 + 70 * Math.sin(t * Math.PI)) + 400 * t * t * jorra} r={6 + (i % 3) * 4} fill="#eafeff" opacity={1 - t * 0.7} />;
            })}
          </g>
        ) : null}

        <ellipse cx={wx} cy={CHAO + 52} rx={74} ry={11} fill="#3a1c10" opacity={0.3} />
        <Boneco
          x={wx}
          y={CHAO + 52}
          esc={ESC}
          pes={passos(wx, ESC, 9 + 13 * anda)}
          inclina={inc + curto * 0.3 * (f < 220 ? 1 : 0)}
          mao={mao}
          maoFundo={mix(interpolate(f, [250, 270, 330, 350], [0, 1, 1, 0], calma), { x: 22 - balanco, y: 12 }, { x: 70, y: -92 })}
          calca={["#5a4632", "#7a6248"]}
          sapato={["#3a2420", "#64402f"]}
          roupa={{ cor: c("#8a7a66", "#f7f1e3"), luz: c("#a89880", "#ffffff"), manga: c("#75664f", "#e0d6bf"), mangaFundo: c("#63553f", "#c9bda2") }}
          cabeca={{ f, humor: interpolate(f, [0, 226, 262, 420], [0, 0.03, 0.65, 1], trava), noite: 0, suor: f < 236, giro: interpolate(f, [0, 60, 100, 214, 246, 340, 392, 410, 424, 440, 494, 512], [16, 16, 4, 16, -16, -10, 0, 8, 0, -26, -26, -10], calma), fechado: (f > 432 && f < 500) || f > 556 }}
        />
        {/* garrafa */}
        <g transform={`translate(${wx} ${CHAO + 43}) scale(${ESC}) translate(0 -107) rotate(${inc}) translate(${mao.x} ${mao.y}) rotate(${interpolate(f, [0, 392, 410, 420, 440, 494, 512], [160, 160, 20, 0, -118, -118, -10], calma)})`}>
          <rect x={-13} y={-40} width={26} height={46} rx={7} fill="#e6f4f2" opacity={0.92} />
          <rect x={-10} y={3 - 36 * cheia} width={20} height={36 * cheia} rx={4} fill="#35b6cc" />
          <rect x={-7} y={-52} width={14} height={13} rx={3} fill="#e2574c" />
        </g>
        {/* flores */}
        {Array.from({ length: 18 }, (_, i) => {
          const s = interpolate(f, [350 + i * 6, 374 + i * 6], [0, 1], salto);
          return (
            <g key={i} transform={`translate(${40 + ((i * 227) % 1020)} ${1720 + ((i * 61) % 170)}) scale(${s * 1.15})`}>
              <path d="M 0 0 V -30 M 0 -8 q 14 -4 16 -16" stroke="#2a7a4c" strokeWidth={6} strokeLinecap="round" fill="none" />
              {[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={Math.cos((a * Math.PI) / 180) * 9} cy={-36 + Math.sin((a * Math.PI) / 180) * 9} r={8} fill={["#fff4e0", "#ff9f86", "#ffe06a"][i % 3]} />)}
              <circle cy={-36} r={6} fill="#e8903c" />
            </g>
          );
        })}
      </g>
    </svg>
  );
};

export const PalavraFonte: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#5a2a1c" }}>
    <Audio src={staticFile("palavra-fonte.wav")} />
    <Cenario />
    <AbsoluteFill style={{ backgroundImage: `url(${staticFile("grao.png")})`, opacity: 0.045 }} />
    <Sequence durationInFrames={94}>
      <Texto linhas={["Sente que falta", "alguma coisa?"]} dura={94} tamanho={122} claro modo="peso" />
    </Sequence>
    <Sequence from={96} durationInFrames={240}>
      <Versiculo dura={240} tamanho={98} grande={["“...quem beber", "da água que eu lhe", "der nunca mais", "terá sede.”"]} resto={[]} fonte="Jesus, em João 4:14" quandoFonte={116} />
    </Sequence>
    <Sequence from={344} durationInFrames={108}>
      <Texto linhas={["Jesus enche", "esse vazio."]} dura={108} tamanho={138} passo={6} claro />
    </Sequence>
    <Sequence from={462}>
      <Texto linhas={["Beba da", "fonte certa."]} dura={138} tamanho={144} passo={7} claro fica />
    </Sequence>
  </AbsoluteFill>
);
