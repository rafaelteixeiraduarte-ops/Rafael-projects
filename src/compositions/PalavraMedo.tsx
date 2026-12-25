import { AbsoluteFill, Audio, Easing, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Texto, Versiculo, trava } from "./PalavraAmanha";
import { Cabeca, Tronco, mistura } from "./PersonagemPalavra";

// Story bíblico (Isaías 41:10): a sombra gigante na parede assusta. Quando a
// luz acende, o monstro encolhe e era só um gatinho.

const CHAO = 1500;
const ACENDE = 350;
const calma = { ...trava, easing: Easing.inOut(Easing.cubic) };

// Silhueta do gato sentado (a mesma da sombra), com a base em y = 0.
const CORPO = "M -30 0 C -44 -22 -36 -54 -20 -66 L 20 -66 C 36 -54 44 -22 30 0 Z";
const CABECA = "M -31 -84 L -34 -124 L -13 -109 Q 0 -113 13 -109 L 34 -124 L 31 -84 Q 28 -58 0 -58 Q -28 -58 -31 -84 Z";
const RABO = (v: number) => `M 26 -8 C 62 -4 ${66 + v} -40 ${50 + v} -62 C ${42 + v} -76 ${56 + v} -86 ${64 + v} -80`;

const Gato: React.FC<{ f: number; feliz: boolean }> = ({ f, feliz }) => (
  <g>
    <path d={RABO(Math.sin(f / 12) * 7)} stroke="#e7ded2" strokeWidth={13} strokeLinecap="round" fill="none" />
    <path d={CORPO} fill="#fbf5ea" />
    <path d="M -10 -2 L -10 -26 M 10 -2 L 10 -26" stroke="#e0d4c4" strokeWidth={3} strokeLinecap="round" />
    <path d={CABECA} fill="#fbf5ea" />
    <path d="M -29 -98 L -31 -117 L -19 -107 Z M 29 -98 L 31 -117 L 19 -107 Z" fill="#f0a89c" />
    <path d="M 4 -111 Q 24 -112 31 -96 Q 20 -86 8 -94 Z" fill="#8c8a9b" />
    {feliz || f % 83 < 5 ? (
      <path d="M -20 -84 Q -14 -91 -8 -84 M 8 -84 Q 14 -91 20 -84" stroke="#2a1f26" strokeWidth={3} strokeLinecap="round" fill="none" />
    ) : (
      [-14, 14].map((x) => (
        <g key={x} transform={`translate(${x} -86)`}>
          <ellipse rx={5.6} ry={7} fill="#2a1f26" />
          <circle cx={2} cy={-2.5} r={2} fill="#fff" />
        </g>
      ))
    )}
    <path d="M -4 -77 L 4 -77 L 0 -72 Z" fill="#e8837c" />
    <path d="M -7 -68 Q -3 -65 0 -70 Q 3 -65 7 -68" stroke="#2a1f26" strokeWidth={2.4} strokeLinecap="round" fill="none" />
    <path d="M -24 -76 L -42 -79 M -24 -71 L -41 -69 M 24 -76 L 42 -79 M 24 -71 L 41 -69" stroke="#b9ab9c" strokeWidth={2} strokeLinecap="round" />
  </g>
);

const Cenario: React.FC = () => {
  const f = useCurrentFrame();
  const l = interpolate(f, [ACENDE, ACENDE + 5, ACENDE + 9, ACENDE + 20], [0, 0.7, 0.55, 1], trava);
  const paz = interpolate(f, [120, 260], [0, 1], calma);
  const c = (n: string, d: string) => mistura(l, n, d);
  const encolhe = interpolate(f, [ACENDE + 4, ACENDE + 48], [0, 1], calma);
  const tamSombra = (4.7 + Math.sin(f / 17) * 0.09) * (1 - encolhe) + 1.75 * encolhe;
  const pulo = interpolate(f, [466, 500], [0, 1], calma);

  const humor = interpolate(f, [0, 120, 260, ACENDE, ACENDE + 50, 500], [0, 0.03, 0.32, 0.36, 0.75, 1], trava);
  const medo = interpolate(f, [0, 130, 270, ACENDE], [1, 1, 0.45, 0], trava); // coberta no queixo
  const cab = interpolate(f, [0, 110, 170, 320, 340, ACENDE + 20, 470, 506], [-10, -10, -20, -20, 4, 6, 6, 12], calma);
  const treme = medo > 0.7 ? Math.sin(f * 1.7) * 1.2 : 0;
  const alcanca = interpolate(f, [328, ACENDE - 2, ACENDE + 14, ACENDE + 40], [0, 1, 1, 0], calma);
  const zoom = interpolate(f, [0, 94, 140, 460, 560, 600], [1.08, 1.12, 1, 1, 1.16, 1.19], calma);

  const gx = 846 + (408 - 846) * pulo;
  const gy = CHAO + 44 + (1352 - CHAO - 44) * pulo - Math.sin(pulo * Math.PI) * 170;
  const cobertaY = 1262 - 42 * medo;

  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
      <defs>
        <radialGradient id="abajur">
          <stop offset="0" stopColor="#fff3c9" stopOpacity={0.95} />
          <stop offset="0.45" stopColor="#ffe3a0" stopOpacity={0.45} />
          <stop offset="1" stopColor="#ffd98a" stopOpacity={0} />
        </radialGradient>
        <radialGradient id="presenca">
          <stop offset="0" stopColor="#ffd58a" stopOpacity={0.55} />
          <stop offset="1" stopColor="#ffd58a" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill={c("#26314d", "#f0b95f")} />
      <g transform={`translate(420 ${CHAO}) scale(${zoom}) translate(-420 ${-CHAO})`}>
        {/* papel de parede discreto */}
        {Array.from({ length: 11 }, (_, i) => (
          <rect key={i} x={-90 + i * 120} y={0} width={54} height={CHAO} fill={c("#2a3653", "#f3c272")} />
        ))}
        <circle cx={614} cy={1240} r={620} fill="url(#abajur)" opacity={l} />
        <circle cx={230} cy={1200} r={430} fill="url(#presenca)" opacity={paz * (1 - l)} />

        {/* a sombra do medo */}
        <g transform={`translate(${866 + 64 * encolhe} ${CHAO - 18}) scale(${tamSombra * (1 + 0.012 * Math.sin(f / 5) * (1 - encolhe))} ${tamSombra})`} opacity={(1 - pulo) * (1 - 0.72 * l)}>
          <path d={RABO(Math.sin(f / 12) * 7)} stroke={c("#131a2e", "#a8701f")} strokeWidth={13} strokeLinecap="round" fill="none" />
          <path d={CORPO} fill={c("#131a2e", "#a8701f")} />
          <path d={CABECA} fill={c("#131a2e", "#a8701f")} />
          <g opacity={(1 - l) * ((f + 40) % 110 < 6 ? 0 : 1)} fill="#ffd45c">
            <path d="M -23 -94 L -6 -83 Q -17 -76 -23 -94 Z" />
            <path d="M 23 -94 L 6 -83 Q 17 -76 23 -94 Z" />
          </g>
        </g>

        {/* piso */}
        <rect x={-200} y={CHAO - 18} width={1500} height={18} fill={c("#3b486a", "#fbe6bb")} />
        <rect x={-200} y={CHAO} width={1500} height={700} fill={c("#1a2238", "#8d4f33")} />
        <path d={`M -200 ${CHAO + 96} H 1300 M -200 ${CHAO + 212} H 1300 M 330 ${CHAO} V ${CHAO + 96} M 760 ${CHAO} V ${CHAO + 96} M 540 ${CHAO + 96} V ${CHAO + 212} M 930 ${CHAO + 96} V ${CHAO + 212} M 220 ${CHAO + 212} V 2100`} stroke={c("#141a2c", "#784029")} strokeWidth={5} />
        <ellipse cx={850} cy={CHAO + 50} rx={150} ry={26} fill={c("#25304d", "#d9604f")} />
        <ellipse cx={850} cy={CHAO + 50} rx={112} ry={17} fill={c("#2d3a5b", "#f2d9b0")} />

        {/* criado-mudo e abajur */}
        <rect x={548} y={1346} width={134} height={CHAO - 1332} rx={8} fill={c("#2b2f4a", "#a8603a")} />
        <rect x={562} y={1370} width={106} height={50} rx={5} fill={c("#363b59", "#c47a4c")} />
        <circle cx={615} cy={1395} r={6} fill={c("#6a6f8c", "#f6d49a")} />
        <path d="M 592 1346 Q 594 1326 608 1322 L 608 1286 H 622 L 622 1322 Q 636 1326 638 1346 Z" fill={c("#4b5273", "#3f7f88")} />
        <path d="M 582 1206 H 648 L 676 1290 H 554 Z" fill={c("#565d80", "#fff2c4")} />
        <path d="M 566 1290 H 664" stroke={c("#454c6d", "#f2c66f")} strokeWidth={7} strokeLinecap="round" />

        {/* cama */}
        <path d={`M 20 1160 Q 20 1130 52 1130 Q 84 1130 84 1160 L 84 ${CHAO + 10} H 20 Z`} fill={c("#2b2f4a", "#a8603a")} />
        <rect x={60} y={1366} width={476} height={84} rx={14} fill={c("#333a58", "#c47a4c")} />
        <path d={`M 84 1440 V ${CHAO + 8} M 508 1440 V ${CHAO + 8}`} stroke={c("#2b2f4a", "#a8603a")} strokeWidth={24} strokeLinecap="round" />
        <rect x={72} y={1322} width={452} height={62} rx={26} fill={c("#8f98b8", "#fff7e6")} />
        <path d="M 78 1330 Q 66 1236 104 1222 Q 152 1212 160 1250 L 176 1330 Z" fill={c("#a9b1cc", "#ffffff")} />

        {/* ele, sentado na cama */}
        <g transform={`translate(${212 + treme} 1336) scale(1.5)`}>
          <g transform={`rotate(${5 - 7 * medo})`}>
            <path d={`M 4 -58 Q ${30 + 60 * alcanca} ${-20 - 30 * alcanca} ${46 + 150 * alcanca} ${-22 - 34 * alcanca}`} stroke={c("#7a6a94", "#8e6bb0")} strokeWidth={16} strokeLinecap="round" fill="none" />
            <circle cx={50 + 150 * alcanca} cy={-22 - 34 * alcanca} r={9.5} fill={c("#c9a99c", "#f2c6a5")} />
            <g transform="translate(-2 -116)">
              <Cabeca f={f} humor={humor} noite={0.55 * (1 - l) * (1 - 0.5 * paz)} giro={cab} olharY={f < 110 ? -1.5 : f > 470 ? 2 : 0} fechado={f > 526} />
            </g>
            <Tronco cor={c("#6b5d88", "#9a78bd")} luz={c("#8576a4", "#bf9fdb")} />
          </g>
        </g>
        {/* coberta */}
        <path
          d={`M 132 1400 C 126 1330 142 ${cobertaY + 8} 190 ${cobertaY} C 250 ${cobertaY - 6} 292 ${cobertaY + 20} 318 1314 C 380 1326 480 1330 528 1352 L 536 1442 Q 330 1462 132 1446 Z`}
          fill={c("#3d5a86", "#3f8fa0")}
        />
        <path
          d={`M 150 ${cobertaY + 40} C 170 ${cobertaY + 8} 262 ${cobertaY} 300 ${cobertaY + 58}`}
          stroke={c("#6f8bb5", "#a5dadb")}
          strokeWidth={18}
          strokeLinecap="round"
          fill="none"
        />
        <path d="M 168 1420 Q 320 1400 500 1424 M 330 1350 Q 420 1356 508 1384" stroke={c("#34507a", "#357c8c")} strokeWidth={6} strokeLinecap="round" fill="none" />
        {/* mãos segurando a coberta */}
        <g opacity={interpolate(alcanca, [0, 0.3], [1, 0], trava) * interpolate(f, [ACENDE, ACENDE + 6], [1, 0], trava)} fill={c("#c9a99c", "#f2c6a5")}>
          <circle cx={208 + treme} cy={cobertaY + 10} r={14} />
          <circle cx={270 + treme} cy={cobertaY + 16} r={14} />
        </g>

        {/* o gatinho de verdade */}
        <g opacity={l} transform={`translate(${gx} ${gy}) scale(${1.18})`}>
          <Gato f={f} feliz={f > 512} />
        </g>
        {/* mão fazendo carinho */}
        {f > 496 ? (
          <g opacity={interpolate(f, [496, 506], [0, 1], trava)}>
            <path d={`M 226 1254 Q 280 1236 ${352 + Math.sin(f / 7) * 8} 1246`} stroke="#8e6bb0" strokeWidth={25} strokeLinecap="round" fill="none" />
            <circle cx={360 + Math.sin(f / 7) * 8} cy={1246} r={14} fill="#f2c6a5" />
          </g>
        ) : null}
      </g>
    </svg>
  );
};

export const PalavraMedo: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#26314d" }}>
    <Audio src={staticFile("palavra-medo.wav")} />
    <Cenario />
    <AbsoluteFill style={{ backgroundImage: `url(${staticFile("grao.png")})`, opacity: 0.045 }} />
    <Sequence durationInFrames={94}>
      <Texto linhas={["O medo", "parece", "gigante?"]} dura={94} tamanho={140} claro modo="peso" />
    </Sequence>
    <Sequence from={96} durationInFrames={250}>
      <Versiculo
        dura={250}
        tamanho={114}
        tamanhoResto={78}
        grande={["“Por isso não", "tema, pois estou", "com você;"]}
        resto={["não tenha medo,", "pois sou o seu Deus.”"]}
        fonte="Isaías 41:10"
      />
    </Sequence>
    <Sequence from={360} durationInFrames={106}>
      <Texto linhas={["Com luz,", "o medo", "encolhe."]} dura={106} tamanho={140} passo={5} />
    </Sequence>
    <Sequence from={472}>
      <Texto linhas={["Não tema.", "Deus está", "com você."]} dura={128} tamanho={136} passo={6} fica />
    </Sequence>
  </AbsoluteFill>
);
