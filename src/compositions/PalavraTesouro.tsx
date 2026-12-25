import { AbsoluteFill, Audio, Easing, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Boneco, calma, mix, passos } from "./BonecoPalavra";
import { Texto, Versiculo, trava } from "./PalavraAmanha";
import { mistura } from "./PersonagemPalavra";

// Story bíblico (Mateus 6:21): ele corre na esteira atrás de uma moeda e não
// sai do lugar. O filho espera com um desenho. Ele desce e acha o tesouro.

const CHAO = 1610;
const ESC = 1.38;
const EF = 0.96;

const Cenario: React.FC = () => {
  const f = useCurrentFrame();
  const l = interpolate(f, [200, 340, 450], [0, 0.35, 1], trava);
  const c = (a: string, b: string) => mistura(l, a, b);
  const zoom = interpolate(f, [0, 94, 150, 460, 590], [1.08, 1.12, 1, 1, 1.12], calma);
  const foco = interpolate(f, [94, 150, 460, 590], [640, 540, 540, 420], calma);

  const vel = interpolate(f, [0, 230, 312], [1, 1, 0], trava);
  const d = interpolate(f, [0, 230, 312], [0, 230 * 8, 230 * 8 + 82 * 4], trava);
  const corpo = Math.abs(Math.sin((d / (4 * 28 * ESC)) * 2 * Math.PI)) * 9 * vel;

  const vira = interpolate(f, [318, 332], [0, 1], calma);
  const lado = vira < 0.5 ? 1 : -1;
  const largo = Math.max(0.45, Math.abs(1 - 2 * vira));
  const desce = interpolate(f, [336, 380], [0, 1], calma);
  const ajoelha = interpolate(f, [382, 404], [0, 1], calma);
  const xA = 690 - 220 * desce;
  const yA = CHAO + (-34) * (1 - desce) + 32 * desce;
  const ampA = desce > 0 && desce < 1 ? 25 : interpolate(vel, [0, 0.3], [9, 28], trava);
  const pesA = passos(desce > 0 ? 220 * desce : d, ESC, ampA);

  const vem = interpolate(f, [372, 412], [0, 1], calma);
  const xF = 168 + 142 * vem;
  const pesF = passos(142 * vem, EF, vem > 0 && vem < 1 ? 26 : 9);
  const abraca = interpolate(f, [416, 440], [0, 1], calma);
  const pula = f > 372 && f < 412 ? Math.abs(Math.sin((f - 372) / 5)) * 10 : 0;

  const cai = interpolate(f, [318, 346], [0, 1], { ...trava, easing: Easing.in(Easing.quad) });
  const moeda = { x: 902 + Math.sin(f / 6) * 12 * (1 - cai), y: 1196 + Math.cos(f / 5) * 8 * (1 - cai) + (CHAO + 24 - 1196) * cai - (f > 346 ? Math.abs(Math.sin((f - 346) / 4)) * 50 * Math.exp(-(f - 346) / 8) : 0) };
  const giroMoeda = f < 390 ? Math.abs(Math.cos(f / 7)) * 0.8 + 0.2 : 1;

  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
      <defs>
        <linearGradient id="ceuTe" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c("#262b33", "#4b2478")} />
          <stop offset="0.5" stopColor={c("#3b434e", "#a13f86")} />
          <stop offset="0.82" stopColor={c("#5a6470", "#ff9a76")} />
        </linearGradient>
        <radialGradient id="solTe">
          <stop offset="0" stopColor="#ffe9b0" stopOpacity={0.8} />
          <stop offset="1" stopColor="#ffe9b0" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#ceuTe)" />
      <g transform={`translate(${foco} ${CHAO}) scale(${zoom}) translate(${-foco} ${-CHAO})`}>
        <circle cx={400} cy={1400} r={420} fill="url(#solTe)" opacity={l} />
        <circle cx={400} cy={1400} r={124} fill="#fff0c4" opacity={l} />
        {/* prédios de escritório ao fundo */}
        <path d="M -300 1700 V 1420 H -60 V 1360 H 60 V 1470 H 200 V 1500 H 560 V 1440 H 640 V 1330 H 760 V 1410 H 860 V 1290 H 980 V 1380 H 1100 V 1340 H 1500 V 1700 Z" fill={c("#333a44", "#7a3a7c")} />
        {Array.from({ length: 16 }, (_, i) => (
          <rect key={i} x={660 + ((i * 97) % 420)} y={1430 + ((i * 41) % 120)} width={16} height={20} rx={3} fill="#ffe0a0" opacity={0.25 + 0.35 * l} />
        ))}
        <rect x={-300} y={CHAO - 20} width={1800} height={900} fill={c("#2b3038", "#3c2560")} />
        <rect x={-300} y={CHAO - 20} width={1800} height={12} fill={c("#4c5560", "#c4628f")} />

        {/* esteira */}
        <path d={`M 926 ${CHAO - 16} L 986 1296 H 930`} stroke={c("#6b7683", "#8b7bb8")} strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <rect x={898} y={1268} width={86} height={42} rx={9} fill={c("#4b5560", "#5d4a92")} transform="rotate(-12 940 1290)" />
        <rect x={520} y={CHAO - 36} width={470} height={44} rx={22} fill={c("#15181d", "#231639")} />
        {Array.from({ length: 11 }, (_, i) => {
          const x = 548 + (((i * 40 - d) % 440) + 440) % 440 * 0.97;
          return <rect key={i} x={x} y={CHAO - 36} width={14} height={9} rx={4} fill={c("#6b7683", "#7e6bb0")} />;
        })}
        <circle cx={544} cy={CHAO - 14} r={12} fill={c("#6b7683", "#8b7bb8")} />
        <circle cx={966} cy={CHAO - 14} r={12} fill={c("#6b7683", "#8b7bb8")} />
        {/* vara e moeda */}
        <path d="M 962 1296 Q 1010 1130 902 1104" stroke={c("#7d8792", "#a48fd0")} strokeWidth={8} strokeLinecap="round" fill="none" />
        <path d={cai === 0 ? `M 902 1104 L ${moeda.x} ${moeda.y - 34}` : "M 902 1104 v 40"} stroke="#d8dee6" strokeWidth={4} />
        <g transform={`translate(${moeda.x} ${moeda.y})`}>
          {[0, 1].map((i) => <path key={i} transform={`rotate(${i * 45 + f * 0.6})`} d="M 0 -70 V -56 M 0 56 V 70 M -70 0 H -56 M 56 0 H 70" stroke="#ffe38a" strokeWidth={6} strokeLinecap="round" opacity={(1 - cai) * 0.8} />)}
          <g transform={`scale(${giroMoeda} 1)`}>
            <circle r={40} fill="#e39a1c" />
            <circle r={31} fill="#ffc83c" />
            <text y={17} textAnchor="middle" fontSize={46} fontFamily="Arial, sans-serif" fontWeight={700} fill="#a8660c">$</text>
          </g>
        </g>
        {/* vento da corrida */}
        {[0, 1, 2].map((i) => {
          const t = ((f * 1.6 + i * 22) % 50) / 50;
          return <path key={i} d={`M ${590 - 90 * t} ${1330 + i * 70} h -70`} stroke="#c8d2dc" strokeWidth={6} strokeLinecap="round" opacity={0.5 * vel * Math.sin(t * Math.PI)} />;
        })}

        {/* filho com o desenho */}
        <Boneco
          x={xF}
          y={CHAO + 34 - pula}
          esc={EF}
          pes={pesF}
          inclina={interpolate(f, [0, 250, 330, 372, 412, 440], [10, 10, 0, 4, 2, 6], calma) + Math.sin(f / 20) * 0.7}
          mao={mix(abraca, mix(vem, { x: 36, y: -26 }, { x: 56, y: -58 }), { x: 66, y: -62 })}
          maoFundo={mix(abraca, mix(vem, { x: 46, y: -28 }, { x: 62, y: -60 }), { x: 74, y: -72 })}
          calca={["#33405e", "#4a5c84"]}
          sapato={["#5a2f3a", "#b8485e"]}
          roupa={{ cor: c("#8b7a45", "#ffc93f"), luz: c("#a8966a", "#ffe28d"), manga: c("#75663a", "#e0a21f"), mangaFundo: c("#635630", "#c08614") }}
          cabeca={{ f: f + 20, humor: interpolate(f, [0, 250, 330, 380], [0.12, 0.1, 0.5, 1], trava), noite: 0.25 * (1 - l), penteado: "curto", corCabelo: "#17151c", giro: interpolate(f, [0, 60, 160, 250, 330, 440], [-6, -6, 14, 14, -10, -6], calma), olharY: f > 110 && f < 280 ? 2 : 0, fechado: f > 446 }}
        />

        {/* ele */}
        <g transform={`translate(${xA} 0) scale(${largo} 1) translate(${-xA} 0)`}>
          <Boneco
            x={xA}
            y={yA - corpo}
            esc={ESC}
            lado={lado}
            hy={-107 + 62 * ajoelha}
            pes={[mix(ajoelha, pesA[0], { x: 46, y: 0 }), mix(ajoelha, pesA[1], { x: 20, y: 0 })]}
            inclina={interpolate(f, [0, 230, 312, 336, 380, 404, 440], [14, 14, 2, 0, 3, 5, 12], calma)}
            mao={mix(abraca, mix(ajoelha, mix(vel, { x: 12, y: 13 }, { x: 34 + Math.sin((d / (4 * 28 * ESC)) * 2 * Math.PI) * 30, y: -22 }), { x: 60, y: -26 }), { x: 74, y: -34 })}
            maoFundo={mix(abraca, mix(ajoelha, mix(vel, { x: 20, y: 12 }, { x: 76, y: -84 + Math.sin(f / 5) * 5 }), { x: 70, y: -40 }), { x: 80, y: -46 })}
            calca={["#262b3c", "#3a4159"]}
            sapato={["#1f1b20", "#38303a"]}
            roupa={{ cor: c("#7f93a8", "#8fd0f0"), luz: c("#a3b4c5", "#d0eefb"), manga: c("#6b7e92", "#66b0d6"), mangaFundo: c("#5a6b7d", "#4b93ba") }}
            cabeca={{ f, humor: interpolate(f, [0, 230, 320, 384], [0.06, 0.03, 0.4, 1], trava), noite: 0.25 * (1 - l), suor: f < 300, giro: interpolate(f, [0, 230, 312, 340, 404, 440], [-8, -8, 8, 0, 10, 14], calma), olharY: ajoelha > 0.5 ? 1.5 : 0, fechado: f > 442 }}
          />
        </g>
        {/* desenho: vai da mão do filho para o chão entre os dois */}
        {(() => {
          const t = abraca;
          const x = xF + EF * (46 + 20 * vem);
          const y = CHAO + 34 - pula - EF * (132 + 34 * vem);
          return (
            <g transform={`translate(${x + (374 - x) * t} ${y + (CHAO + 96 - y) * t}) rotate(${-4 + 10 * t}) scale(${0.92 + 0.35 * t})`}>
              <rect x={-40} y={-50} width={80} height={96} rx={4} fill="#fffaf0" />
              <circle cx={-14} cy={-6} r={8} fill="#2f6fb8" />
              <path d="M -14 2 V 24 M -26 10 H 14 M -14 24 L -22 38 M -14 24 L -6 38" stroke="#2f6fb8" strokeWidth={4.5} strokeLinecap="round" />
              <circle cx={14} cy={4} r={6} fill="#e0882b" />
              <path d="M 14 10 V 26 M 14 26 L 8 38 M 14 26 L 20 38" stroke="#e0882b" strokeWidth={4.5} strokeLinecap="round" />
              <path d="M 0 -20 C -16 -30 -14 -42 -6 -42 Q -1 -42 0 -37 Q 1 -42 6 -42 C 14 -42 16 -30 0 -20 Z" fill="#e8475c" />
            </g>
          );
        })()}
        {/* corações do abraço */}
        {[0, 1, 2, 3, 4].map((i) => {
          const t = interpolate(f, [440 + i * 26, 520 + i * 26], [0, 1], trava);
          return t > 0 && t < 1 ? <path key={i} transform={`translate(${374 + Math.sin(t * 5 + i * 2) * 36 + (i - 2) * 24} ${1330 - 200 * t}) scale(${0.45 + 0.35 * t})`} opacity={interpolate(t, [0, 0.15, 0.7, 1], [0, 1, 1, 0], trava)} d="M 0 36 C -46 6 -42 -32 -18 -34 C -8 -34 -2 -28 0 -20 C 2 -28 8 -34 18 -34 C 42 -32 46 6 0 36 Z" fill={i % 2 ? "#fff0c4" : "#ff5f7e"} /> : null;
        })}
      </g>
    </svg>
  );
};

export const PalavraTesouro: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#262b33" }}>
    <Audio src={staticFile("palavra-tesouro.wav")} />
    <Cenario />
    <AbsoluteFill style={{ backgroundImage: `url(${staticFile("grao.png")})`, opacity: 0.045 }} />
    <Sequence durationInFrames={94}>
      <Texto linhas={["Correndo", "atrás do quê?"]} dura={94} tamanho={128} claro modo="peso" />
    </Sequence>
    <Sequence from={96} durationInFrames={236}>
      <Versiculo dura={236} tamanho={104} grande={["“Pois onde estiver", "o seu tesouro,", "aí também estará", "o seu coração.”"]} resto={[]} fonte="Mateus 6:21" quandoFonte={96} />
    </Sequence>
    <Sequence from={340} durationInFrames={114}>
      <Texto linhas={["Dinheiro passa.", "Amor fica."]} dura={114} tamanho={110} passo={7} claro />
    </Sequence>
    <Sequence from={462}>
      <Texto linhas={["Seu tesouro", "está perto."]} dura={138} tamanho={136} passo={7} claro fica />
    </Sequence>
  </AbsoluteFill>
);
