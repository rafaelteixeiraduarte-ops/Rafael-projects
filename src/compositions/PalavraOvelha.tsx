import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Boneco, calma, mix, passos } from "./BonecoPalavra";
import { Texto, Versiculo, trava } from "./PalavraAmanha";
import { mistura } from "./PersonagemPalavra";

// Story bíblico (Lucas 15:6): a ovelha está perdida no escuro. O pastor vem com
// a lanterna, acha, põe nos ombros e volta para casa com o dia nascendo.

const CHAO = 1560;
const ESC = 1.4;
const ACHA = 262;
const PEGA = 330;
const VOLTA = 384;

const Ovelha: React.FC<{ f: number; feliz?: boolean; deitada?: number; triste?: number; escuro: number }> = ({ f, feliz, deitada = 0, triste = 0, escuro }) => {
  const c = (n: string) => mistura(escuro, n, "#24344a");
  const pisca = (f + 30) % 90 < 5;
  return (
    <g>
      <path d={pernas(deitada)} stroke={c("#4b3a3a")} strokeWidth={10} strokeLinecap="round" fill="none" />
      <path d="M -62 -44 C -84 -52 -78 -84 -56 -82 C -56 -106 -24 -112 -14 -96 C 2 -114 34 -108 36 -90 C 60 -92 66 -62 50 -52 C 54 -30 28 -20 16 -30 C 4 -16 -20 -18 -28 -30 C -44 -18 -68 -26 -62 -44 Z" fill={c("#fffaf0")} />
      <path d="M -40 -62 q 9 -12 19 -2 M -6 -76 q 10 -11 20 0 M -10 -44 q 10 -10 20 0" stroke={c("#e2d6c6")} strokeWidth={4} strokeLinecap="round" fill="none" />
      <g transform={`translate(54 -82) rotate(${14 * triste})`}>
        <path d={`M -14 -8 Q -36 ${-6 + 12 * triste} -34 ${8 + 10 * triste} Q -20 10 -12 2 Z`} fill={c("#4b3a3a")} />
        <path d="M -18 -20 C -8 -32 22 -30 26 -8 C 30 14 22 28 10 28 C -8 28 -22 4 -18 -20 Z" fill={c("#5d4848")} />
        <path d="M -22 -14 C -30 -30 -12 -42 -2 -34 C 10 -44 28 -32 22 -18 C 10 -12 -10 -8 -22 -14 Z" fill={c("#fffaf0")} />
        {feliz || pisca ? (
          <path d="M -4 0 Q 1 -7 6 0 M 13 0 Q 18 -7 23 0" stroke="#fff" strokeWidth={3} strokeLinecap="round" fill="none" />
        ) : (
          <>
            <circle cx={1} cy={-1} r={5} fill="#fff" />
            <circle cx={18} cy={-1} r={5} fill="#fff" />
            <circle cx={2.5} cy={-0.5 - 1.5 * triste} r={2.6} fill="#1d1418" />
            <circle cx={19.5} cy={-0.5 - 1.5 * triste} r={2.6} fill="#1d1418" />
          </>
        )}
        <path d={triste > 0.5 ? "M 6 20 Q 12 15 18 20" : "M 5 16 Q 12 23 19 16"} stroke="#f0c9b8" strokeWidth={3} strokeLinecap="round" fill="none" />
      </g>
    </g>
  );
};
function pernas(d: number) {
  const y = -5 - 16 * d;
  const a = 14 * d;
  return `M -44 -34 L ${-44 + a} ${y} M -22 -32 L ${-22 + a} ${y} M 14 -32 L ${14 - a} ${y} M 34 -34 L ${34 - a} ${y}`;
}

const Pinheiro: React.FC<{ x: number; y: number; e: number; cor: string }> = ({ x, y, e, cor }) => (
  <path transform={`translate(${x} ${y}) scale(${e})`} d="M -12 0 V -40 H -92 L -44 -120 H -72 L -30 -196 H -52 L 0 -290 L 52 -196 H 30 L 72 -120 H 44 L 92 -40 H 12 V 0 Z" fill={cor} />
);

const Cenario: React.FC = () => {
  const f = useCurrentFrame();
  const l = interpolate(f, [330, 448, 512], [0, 0.32, 1], trava);
  const c = (a: string, b: string) => mistura(l, a, b);

  // pastor
  const vem = interpolate(f, [104, ACHA], [0, 1], { ...trava, easing: (t) => 1 - (1 - t) ** 1.6 });
  const vaiX = interpolate(f, [VOLTA, 566], [0, 640], { ...trava, easing: calma.easing });
  const xP = 1230 - 700 * vem + vaiX;
  const vira = interpolate(f, [VOLTA - 14, VOLTA - 7], [-1, 1], trava);
  const lado = Math.abs(vira) < 0.45 ? 0.45 * Math.sign(vira || 1) : vira;
  const abaixa = interpolate(f, [ACHA + 4, ACHA + 26, PEGA, PEGA + 28], [0, 1, 1, 0], calma);
  const ergue = interpolate(f, [PEGA - 4, PEGA + 28], [0, 1], calma);
  const noOmbro = f >= PEGA + 28;
  const andado = f < VOLTA ? 700 * vem : vaiX;
  const amp = interpolate(f, [100, 110, ACHA - 10, ACHA + 4, VOLTA, VOLTA + 10, 554, 568], [28, 28, 26, 9, 9, 28, 26, 9], trava);
  const pes = passos(andado, ESC, amp);
  const sobe = Math.abs(Math.sin((andado / (4 * 28 * ESC)) * 2 * Math.PI)) * 5 * (amp > 12 ? 1 : 0);
  const quadril = CHAO - (114 - 40 * abaixa) * ESC;
  const cam = interpolate(f, [VOLTA + 10, 566], [0, 620], calma);
  const zoom = interpolate(f, [0, 94, 170, 480, 570, 600], [1.3, 1.36, 1, 1, 1.08, 1.1], calma);
  const foco = interpolate(f, [94, 170, 480, 570], [250, 540, 540, 600], calma);

  // ovelha
  const ombro = { x: xP - 6 * lado, y: quadril - 68 * ESC - sobe };
  const ini = { x: 268, y: CHAO };
  const ov = noOmbro ? ombro : mix(ergue, ini, ombro);
  const ovY = ov.y - (noOmbro ? 0 : Math.sin(ergue * Math.PI) * 30);
  const triste = interpolate(f, [150, 270], [1, 0], trava);
  const tremor = f < 200 ? Math.sin(f * 1.8) * 1.4 : 0;
  const luzX = xP - 96 * (f < VOLTA ? 1 : 0);
  const claridade = interpolate(f, [100, 130, 380, 470], [0, 1, 1, 0], trava);
  const perto = interpolate(f, [170, ACHA], [0.55, 0], trava) * (f < PEGA ? 1 : 0);

  const ovelha = (
    <g transform={`translate(${ov.x + tremor} ${ovY + 34 * ergue}) scale(${1.18 * (noOmbro ? lado : 1)} 1.18)`}>
      <Ovelha f={f} triste={triste} deitada={ergue} feliz={f > PEGA + 6} escuro={f < ACHA ? perto : 0} />
    </g>
  );

  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
      <defs>
        <linearGradient id="ceuO" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c("#0d1f2c", "#f7b267")} />
          <stop offset="0.72" stopColor={c("#24465a", "#ffe9c4")} />
        </linearGradient>
        <radialGradient id="lanterna">
          <stop offset="0" stopColor="#ffe08a" stopOpacity={0.85} />
          <stop offset="0.35" stopColor="#ffc95c" stopOpacity={0.34} />
          <stop offset="1" stopColor="#ffc95c" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#ceuO)" />
      {/* estrelas abaixo do texto */}
      {Array.from({ length: 26 }, (_, i) => (
        <circle key={i} cx={(i * 263) % 1080} cy={60 + ((i * 389) % 1150)} r={2 + (i % 3)} fill="#e8f1ff" opacity={(1 - l) * (0.35 + 0.25 * Math.sin(f / 15 + i))} />
      ))}
      <g transform={`translate(${foco} ${CHAO}) scale(${zoom}) translate(${-foco} ${-CHAO})`}>
        <g transform={`translate(${-cam * 0.12} 0)`}>
          <circle cx={820} cy={1380 - 200 * l} r={96} fill="#fff4d2" opacity={l} />
          <path d="M -200 1620 V 1330 Q 100 1220 400 1320 T 900 1290 T 1500 1330 V 1620 Z" fill={c("#1b3a4b", "#f2c489")} />
        </g>
        <g transform={`translate(${-cam * 0.4} 0)`}>
          {[[-20, 0.9], [150, 0.7], [640, 0.8], [770, 1.05], [950, 0.75], [1240, 0.8]].map(([x, e]) => (
            <Pinheiro key={x} x={x} y={1500} e={e} cor={c("#132d3b", "#9db873")} />
          ))}
          <path d="M -200 1700 V 1480 Q 200 1440 600 1490 T 1700 1470 V 1700 Z" fill={c("#132d3b", "#9db873")} />
        </g>
        <g transform={`translate(${-cam} 0)`}>
          <path d={`M -400 2400 V ${CHAO - 10} H 2300 V 2400 Z`} fill={c("#0c212c", "#5f9a55")} />
          <path d={`M -400 ${CHAO - 10} H 2300 V ${CHAO + 12} H -400 Z`} fill={c("#173645", "#7cb867")} />
          {Array.from({ length: 26 }, (_, i) => {
            const x = -40 + ((i * 197) % 1900);
            const y = CHAO + 66 + ((i * 83) % 250);
            return <path key={i} d={`M ${x - 9} ${y} l -5 -22 M ${x} ${y} l 1 -30 M ${x + 9} ${y} l 7 -20`} stroke={c("#1b3d4d", "#4b8347")} strokeWidth={5} strokeLinecap="round" />;
          })}
          {/* espinheiro */}
          <path d={`M 60 ${CHAO} Q 90 1470 40 1410 M 84 ${CHAO} Q 130 1450 120 1370 M 78 1480 L 140 1440 M 104 1430 L 160 1390 M 62 1450 L 16 1430 M 110 1500 Q 150 1500 176 1470`} stroke={c("#1d2f38", "#8a6a4f")} strokeWidth={11} strokeLinecap="round" fill="none" />

          {/* casa e rebanho no fim do caminho */}
          <g transform="translate(1490 0)">
            <rect x={-110} y={1376} width={240} height={CHAO - 1384} fill={c("#22343f", "#fff3da")} />
            <path d="M -146 1384 L 10 1258 L 166 1384 Z" fill={c("#182731", "#c8583d")} />
            <rect x={-80} y={1446} width={66} height={CHAO - 1454} rx={6} fill={c("#182731", "#8d5336")} />
            <rect x={28} y={1426} width={68} height={58} rx={6} fill="#ffd36b" />
          </g>
          {[[1342, 0.95], [1620, 0.8]].map(([x, e], i) => (
            <g key={x} transform={`translate(${x} ${CHAO + 24 - Math.abs(Math.sin(Math.max(0, f - 520 - i * 8) / 6)) * 14 * interpolate(f, [520, 580], [1, 0], trava)}) scale(${-e} ${e})`}>
              <Ovelha f={f + i * 30} feliz={f > 530} escuro={0.5 * (1 - l)} />
            </g>
          ))}

          {/* luz da lanterna */}
          <circle cx={luzX} cy={1392} r={440} fill="url(#lanterna)" opacity={claridade * (0.92 + 0.08 * Math.sin(f / 4))} />

          {!noOmbro ? ovelha : null}
          {/* cajado */}
          <g transform={`translate(${xP + 34 * (f < VOLTA ? 1 : -1)} ${CHAO - 4})`} opacity={1}>
            <path d={`M 0 0 L 0 ${-300 + 60 * abaixa} q 0 -44 ${-34 * lado} -40 q ${-26 * lado} 6 ${-18 * lado} 32`} stroke={c("#6d4c33", "#9a653c")} strokeWidth={11} strokeLinecap="round" fill="none" />
          </g>
          {noOmbro ? ovelha : null}
          <Boneco
            x={xP}
            y={CHAO - 2}
            esc={ESC}
            lado={lado}
            hy={-107 + 40 * abaixa - sobe / ESC}
            pes={pes}
            inclina={3 + 20 * abaixa}
            mao={mix(ergue, mix(abaixa, { x: 40, y: -24 }, { x: 66, y: -6 }), { x: 34, y: -58 })}
            maoFundo={mix(ergue, mix(abaixa, { x: -25, y: -10 }, { x: -20, y: -26 }), { x: -34, y: -58 })}
            calca={["#5a4632", "#735a40"]}
            sapato={["#33241b", "#4c3527"]}
            roupa={{ cor: c("#7d4a3a", "#c0603f"), luz: c("#a2664c", "#e48b5f"), manga: c("#683c2f", "#a34d30"), mangaFundo: c("#573126", "#8c4128") }}
            cabeca={{ f, humor: interpolate(f, [104, 230, ACHA, ACHA + 20], [0.25, 0.3, 0.6, 1], trava), noite: 0.4 * (1 - l) * (1 - claridade * 0.7), giro: 14 * abaixa - 2, olharY: abaixa * 2, fechado: f > 556 || (f > PEGA + 30 && f < VOLTA - 16) }}
          />
          {/* lanterna na mão */}
          <g opacity={interpolate(f, [PEGA - 10, PEGA + 6], [1, 0], trava)} transform={`translate(${xP - 40 * ESC - 26 * ESC * abaixa} ${quadril - 22 * ESC + 18 * ESC * abaixa})`}>
            <path d="M -14 14 Q 0 -10 14 14" stroke="#3b2a20" strokeWidth={5} fill="none" />
            <rect x={-19} y={14} width={38} height={50} rx={8} fill="#3b2a20" />
            <rect x={-12} y={22} width={24} height={34} rx={5} fill="#ffe59a" />
          </g>
        </g>
      </g>
    </svg>
  );
};

export const PalavraOvelha: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#0d1f2c" }}>
    <Audio src={staticFile("palavra-ovelha.wav")} />
    <Cenario />
    <AbsoluteFill style={{ backgroundImage: `url(${staticFile("grao.png")})`, opacity: 0.045 }} />
    <Sequence durationInFrames={94}>
      <Texto linhas={["Se sente", "sem rumo?"]} dura={94} tamanho={146} claro modo="peso" />
    </Sequence>
    <Sequence from={96} durationInFrames={240}>
      <Versiculo dura={240} tamanho={104} grande={["“Alegrem-se", "comigo, pois", "encontrei minha", "ovelha perdida.”"]} resto={[]} fonte="Lucas 15:6" quandoFonte={92} />
    </Sequence>
    <Sequence from={342} durationInFrames={112}>
      <Texto linhas={["Deus não", "desiste de", "te procurar."]} dura={112} tamanho={130} passo={5} claro />
    </Sequence>
    <Sequence from={466}>
      <Texto linhas={["Tem lugar", "pra você", "em casa."]} dura={134} tamanho={140} passo={6} fica />
    </Sequence>
  </AbsoluteFill>
);
