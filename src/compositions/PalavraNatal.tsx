import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Boneco, calma, mix, passos } from "./BonecoPalavra";
import { Texto, Versiculo, trava } from "./PalavraAmanha";
import { mistura } from "./PersonagemPalavra";

// Story bíblico (Lucas 2:11): na correria dos presentes, a estrela mostra o
// presente que já chegou. Ele larga as caixas e se ajoelha no presépio.

const CHAO = 1600;
const ESC = 1.35;
const LARGA = 336;
const ANDA = 372;
const CHEGA = 436;

const Caixa: React.FC<{ w: number; h: number; cor: string; fita: string }> = ({ w, h, cor, fita }) => (
  <g>
    <rect x={-w / 2} y={-h} width={w} height={h} rx={6} fill={cor} />
    <rect x={-w / 2 - 6} y={-h - 4} width={w + 12} height={20} rx={5} fill={cor} />
    <path d={`M -9 ${-h - 4} H 9 V 0 H -9 Z`} fill={fita} />
    <path d={`M 0 ${-h - 4} C -34 ${-h - 38} -44 ${-h - 6} 0 ${-h - 4} C 34 ${-h - 38} 44 ${-h - 6} 0 ${-h - 4} Z`} fill={fita} />
  </g>
);
const CAIXAS = [
  { w: 128, h: 74, cor: "#d8473f", fita: "#ffd76a", y: 0, fx: 98, fy: 0 },
  { w: 104, h: 62, cor: "#2f9a78", fita: "#fff3d6", y: 78, fx: 226, fy: 26 },
  { w: 82, h: 54, cor: "#f0a93a", fita: "#c23b4b", y: 144, fx: 96, fy: -78 },
];

const Cenario: React.FC = () => {
  const f = useCurrentFrame();
  const l = interpolate(f, [120, 320, 420], [0, 0.6, 1], trava);
  const c = (a: string, b: string) => mistura(l, a, b);
  const zoom = interpolate(f, [0, 94, 150, 450, 570, 600], [1.2, 1.25, 1, 1, 1.1, 1.11], calma);
  const foco = interpolate(f, [94, 150, 450, 560], [150, 540, 540, 610], calma);

  // ele: corre no lugar com as caixas, para, larga, anda e se ajoelha
  const corre = interpolate(f, [0, 96, 130], [0, 78, 96], trava);
  const larga = interpolate(f, [LARGA - 14, LARGA + 12], [0, 1], calma);
  const anda = interpolate(f, [ANDA, CHEGA], [0, 1], calma);
  const xA = 148 + corre + 216 * anda;
  const joelho = interpolate(f, [CHEGA, CHEGA + 24], [0, 1], calma);
  const amp = interpolate(f, [96, 134, ANDA, ANDA + 8, CHEGA - 6, CHEGA + 4], [30, 9, 9, 27, 24, 9], trava);
  const pes = passos(corre * 2.6 + 216 * anda, ESC, amp);
  const abaixa = Math.sin(larga * Math.PI) * 34;
  const hy = -107 + abaixa + 62 * joelho;
  const quadril = CHAO + 16 - 7 * ESC + hy * ESC;
  const estrela = 0.55 + 0.45 * l + 0.05 * Math.sin(f / 6);
  const treme = Math.sin(f / 3.2) * 3 * interpolate(f, [90, 130], [1, 0], trava);

  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
      <defs>
        <linearGradient id="ceuN" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c("#121a30", "#14285c")} />
          <stop offset="0.8" stopColor={c("#2a3350", "#4d62a8")} />
        </linearGradient>
        <radialGradient id="estrelaN">
          <stop offset="0" stopColor="#fff2c4" stopOpacity={0.95} />
          <stop offset="0.3" stopColor="#ffe08e" stopOpacity={0.35} />
          <stop offset="1" stopColor="#ffe08e" stopOpacity={0} />
        </radialGradient>
        <linearGradient id="raioN" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff0bd" stopOpacity={0.55} />
          <stop offset="1" stopColor="#ffe08e" stopOpacity={0.08} />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#ceuN)" />
      {Array.from({ length: 34 }, (_, i) => (
        <circle key={i} cx={(i * 263 + 40) % 1080} cy={40 + ((i * 337) % 1180)} r={1.8 + (i % 3)} fill="#eaf0ff" opacity={(0.25 + 0.3 * l) * (0.75 + 0.25 * Math.sin(f / 14 + i * 1.3))} />
      ))}
      <g transform={`translate(${foco} ${CHAO}) scale(${zoom}) translate(${-foco} ${-CHAO})`}>
        {/* cidade e luzinhas de um lado */}
        <path d={`M -300 ${CHAO} V 1330 H -90 V 1270 H 20 V 1380 H 90 V 1300 L 140 1250 L 190 1300 V 1400 H 290 V 1350 H 370 V ${CHAO} Z`} fill={c("#1c2540", "#22386f")} />
        {[[-50, 1310], [-20, 1310], [40, 1420], [130, 1330], [130, 1390], [230, 1440], [330, 1400], [330, 1450], [40, 1480]].map(([x, y], i) => (
          <rect key={i} x={x} y={y} width={20} height={26} rx={3} fill="#ffd27a" opacity={0.55} />
        ))}
        <path d="M -200 1700 V 1500 Q 300 1440 700 1500 T 1400 1480 V 1700 Z" fill={c("#18213a", "#1c3163")} />
        <rect x={-300} y={CHAO - 14} width={1800} height={900} fill={c("#141b2e", "#27427a")} />
        <rect x={-300} y={CHAO - 14} width={1800} height={16} fill={c("#27304a", "#5574b4")} />

        {/* estrela e raio até a manjedoura */}
        <path d={`M 786 1090 L 640 ${CHAO} H 940 Z`} fill="url(#raioN)" opacity={l * 0.9} />
        <circle cx={786} cy={1072} r={250} fill="url(#estrelaN)" opacity={estrela} />
        <path transform={`translate(786 1072) scale(${0.8 + 0.3 * estrela})`} d="M 0 -62 Q 5 -10 34 -34 Q 10 -5 62 0 Q 10 5 34 34 Q 5 10 0 92 Q -5 10 -34 34 Q -10 5 -62 0 Q -10 -5 -34 -34 Q -5 -10 0 -62 Z" fill="#fff7dc" />

        {/* estábulo */}
        <path d={`M 566 ${CHAO} V 1330 L 786 1200 L 1006 1330 V ${CHAO} Z`} fill={c("#2a2030", "#6f4130")} />
        <path d={`M 590 ${CHAO} V 1346 L 786 1232 L 982 1346 V ${CHAO} Z`} fill={c("#3a2a35", "#a7633c")} />
        <path d={`M 660 1306 V ${CHAO} M 740 1262 V ${CHAO} M 830 1260 V ${CHAO} M 910 1304 V ${CHAO}`} stroke={c("#33252f", "#955633")} strokeWidth={5} />
        <circle cx={786} cy={1530} r={300} fill="url(#estrelaN)" opacity={0.25 + 0.75 * l} />
        <path d="M 534 1354 L 786 1200 L 1038 1354" stroke={c("#4b3a40", "#8a5236")} strokeWidth={26} strokeLinejoin="round" strokeLinecap="round" fill="none" />
        <path d={`M 578 1346 V ${CHAO} M 994 1346 V ${CHAO}`} stroke={c("#4b3a40", "#8a5236")} strokeWidth={24} strokeLinecap="round" />

        {/* José e Maria */}
        <Boneco
          x={908}
          y={CHAO + 6}
          esc={1.08}
          lado={-1}
          hy={-104}
          pes={[{ x: 10, y: 0 }, { x: -12, y: 0 }]}
          inclina={10 + Math.sin(f / 24) * 0.7}
          mao={{ x: 40, y: -44 }}
          maoFundo={{ x: 46, y: -40 }}
          calca={["#5a4030", "#73533d"]}
          sapato={["#33241b", "#4c3527"]}
          roupa={{ cor: c("#6b5138", "#a9783f"), luz: c("#8a6c4c", "#d3a263"), manga: c("#5a432e", "#8d6232"), mangaFundo: c("#4b3726", "#765129") }}
          cabeca={{ f: f + 30, humor: 0.9, noite: 0.3 * (1 - l), penteado: "curto", tomPele: "moreno", giro: 14, olharY: 2, fechado: f > 520 }}
        />
        <Boneco
          x={664}
          y={CHAO + 8}
          esc={1.05}
          hy={-46}
          pes={[{ x: 48, y: 0 }, { x: 30, y: 0 }]}
          inclina={8 + Math.sin(f / 26) * 0.7}
          mao={{ x: 44, y: -40 }}
          maoFundo={{ x: 48, y: -46 }}
          calca={[c("#6b6f86", "#b7c6e6"), c("#7d8198", "#d2ddf4")]}
          sapato={["#5a4030", "#73533d"]}
          roupa={{ cor: c("#7c8198", "#dbe5f8"), luz: c("#979cb2", "#ffffff"), manga: c("#6a6f86", "#b9c8e8"), mangaFundo: c("#5d6278", "#a3b4d8") }}
          cabeca={{ f: f + 60, humor: 0.92, noite: 0.3 * (1 - l), penteado: "veu", tomPele: "moreno", giro: 12, olharY: 2, fechado: f > 520 }}
        />
        {/* manjedoura */}
        <g transform={`translate(790 ${CHAO})`}>
          <path d="M -46 4 L 34 -58 M 46 4 L -34 -58" stroke={c("#4b3a34", "#7a4a2c")} strokeWidth={13} strokeLinecap="round" />
          <path d="M -66 -84 H 66 L 50 -40 H -50 Z" fill={c("#5d483e", "#9a6038")} />
          <path d="M -72 -82 q 10 -20 22 -8 q 10 -18 24 -4 q 12 -16 26 0 q 12 -16 26 0 q 12 -14 24 4 q 14 -10 20 8 Z" fill={c("#a08a52", "#ffd566")} />
          <path d="M -44 -92 C -40 -118 24 -122 44 -98 C 46 -86 30 -82 0 -82 C -30 -82 -46 -82 -44 -92 Z" fill="#fffaf0" />
          <path d="M -8 -112 Q 6 -96 -2 -83 M 14 -111 Q 26 -96 20 -83" stroke="#e3d8c6" strokeWidth={4} fill="none" strokeLinecap="round" />
          <circle cx={-36} cy={-104} r={17} fill="#c68a60" />
          <path d="M -51 -110 C -50 -126 -26 -126 -21 -110 C -30 -116 -42 -116 -51 -110 Z" fill="#fffaf0" />
          <path d="M -44 -103 q 3 3 6 0 M -34 -103 q 3 3 6 0 M -40 -96 q 4 3 8 0" stroke="#4a2c20" strokeWidth={2} strokeLinecap="round" fill="none" />
        </g>

        <Boneco
          x={xA}
          y={CHAO + 16}
          esc={ESC}
          hy={hy}
          pes={[mix(joelho, pes[0], { x: 48, y: 0 }), mix(joelho, pes[1], { x: 28, y: 0 })]}
          inclina={interpolate(f, [0, 100, 140, LARGA, ANDA, CHEGA, CHEGA + 24], [10, 10, -2, -2, 2, 3, 6], calma) + (larga > 0 && larga < 1 ? abaixa * 0.4 : 0)}
          mao={mix(joelho, mix(larga, { x: 58, y: 24 }, { x: 14, y: 12 }), { x: 38, y: -48 })}
          maoFundo={mix(joelho, mix(larga, { x: 64, y: 20 }, { x: 22, y: 12 }), { x: 42, y: -52 })}
          calca={["#3a3550", "#524b70"]}
          sapato={["#4a2c20", "#6b3f2b"]}
          roupa={{ cor: "#c23d45", luz: "#ea6f6d", manga: "#a02f39", mangaFundo: "#862630" }}
          cabeca={{ f, humor: interpolate(f, [0, 130, 300, LARGA, CHEGA], [0, 0.12, 0.5, 0.65, 1], trava), noite: 0.3 * (1 - l), suor: f < 150, giro: interpolate(f, [0, 110, 150, LARGA, ANDA, CHEGA, CHEGA + 24], [2, 2, -18, -14, -4, 2, 12], calma), olharY: f > 140 && f < ANDA ? -2 : f > CHEGA ? 2 : 0, fechado: f > 512 }}
        />
        {/* caixas */}
        {CAIXAS.map((k, i) => {
          const px = xA + 64 * ESC;
          const py = quadril + 52 - k.y;
          const t = interpolate(f, [LARGA - 14 + (2 - i) * 4, LARGA + 14 + (2 - i) * 4], [0, 1], calma);
          return (
            <g key={i} transform={`translate(${px + (k.fx - px) * t + treme * (i + 1) * 0.5} ${py + (CHAO + 58 + k.fy - py) * t - Math.sin(t * Math.PI) * 24}) rotate(${treme * (i + 1) * 0.35})`}>
              <Caixa {...k} />
            </g>
          );
        })}
        {/* faíscas da estrela */}
        {Array.from({ length: 14 }, (_, i) => {
          const t = ((f + i * 23) % 130) / 130;
          return <circle key={i} cx={786 + Math.sin(i * 2.1) * (30 + 110 * t)} cy={1130 + 400 * t} r={2.5 + (i % 3)} fill="#fff2c4" opacity={l * Math.sin(t * Math.PI) * 0.8} />;
        })}
      </g>
    </svg>
  );
};

export const PalavraNatal: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#121a30" }}>
    <Audio src={staticFile("palavra-natal.wav")} />
    <Cenario />
    <AbsoluteFill style={{ backgroundImage: `url(${staticFile("grao.png")})`, opacity: 0.045 }} />
    <Sequence durationInFrames={94}>
      <Texto linhas={["Natal virou", "correria?"]} dura={94} tamanho={142} claro modo="peso" />
    </Sequence>
    <Sequence from={96} durationInFrames={234}>
      <Versiculo dura={234} tamanho={108} tamanhoResto={76} grande={["“Hoje, na cidade", "de Davi, nasceu", "o Salvador,"]} resto={["que é Cristo,", "o Senhor.”"]} fonte="Lucas 2:11" quandoFonte={118} />
    </Sequence>
    <Sequence from={336} durationInFrames={118}>
      <Texto linhas={["O maior", "presente", "já chegou."]} dura={118} tamanho={138} passo={7} claro />
    </Sequence>
    <Sequence from={460}>
      <Texto linhas={["Abra espaço", "pra Jesus.", "Feliz Natal."]} dura={140} tamanho={126} passo={7} claro fica />
    </Sequence>
  </AbsoluteFill>
);
