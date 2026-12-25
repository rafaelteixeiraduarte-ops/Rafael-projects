import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Boneco, calma, mix, passos } from "./BonecoPalavra";
import { Texto, Versiculo, trava } from "./PalavraAmanha";
import { mistura } from "./PersonagemPalavra";

// Story bíblico (Provérbios 3:5): placas para todo lado e um nó na cabeça.
// O nó se desfaz, desce e vira a estrada; as placas apontam para o mesmo lado.

const CHAO = 1610;
const ESC = 1.35;
const N = 150;
const PLACAS = [
  { y: 1130, de: 196, w: 210, cor: "#ff7f66" },
  { y: 1212, de: -14, w: 230, cor: "#ffc34d" },
  { y: 1294, de: 158, w: 190, cor: "#5bc0b8" },
  { y: 1376, de: 28, w: 200, cor: "#8f86e0" },
];

const Cenario: React.FC = () => {
  const f = useCurrentFrame();
  const l = interpolate(f, [210, 340, 444, 484], [0, 0.26, 0.45, 1], trava);
  const c = (a: string, b: string) => mistura(l, a, b);
  const zoom = interpolate(f, [0, 94, 150, 480, 590], [1.08, 1.12, 1, 1, 1.04], calma);
  const nasce = interpolate(f, [-30, 60], [0, 1], trava);
  const solta = (u: number) => interpolate(f, [262 + u * 46, 318 + u * 46], [0, 1], calma);
  const x = 250 + interpolate(f, [372, 540], [0, 330], calma);
  const anda = interpolate(f, [372, 384, 520, 540], [0, 1, 1, 0], trava);
  const alivio = interpolate(f, [286, 330], [0, 1], calma);
  const coca = interpolate(f, [20, 40, 236, 262], [0, 1, 1, 0], calma);

  const pts = Array.from({ length: N + 1 }, (_, i) => {
    const u = i / N;
    const s = solta(u);
    const g = f / 40;
    const nx = 300 + 128 * Math.sin(u * 19 + g) + 34 * Math.cos(u * 41);
    const ny = 1118 + 84 * Math.cos(u * 25 - g * 0.8) + 24 * Math.sin(u * 53);
    const ex = -80 + 1240 * u;
    const ey = CHAO + 44 + 14 * Math.sin(u * 7);
    return { x: nx + (ex - nx) * s, y: ny + (ey - ny) * s + Math.sin(s * Math.PI) * Math.sin(u * 14) * 50 };
  });
  const visivel = Math.max(2, Math.round((N + 1) * nasce));
  const linha = pts.slice(0, visivel).map((p, i) => `${i ? "L" : "M"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");
  const estrada = interpolate(f, [320, 366], [0, 1], calma);

  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
      <defs>
        <linearGradient id="ceuCa" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c("#33302b", "#ffa9c4")} />
          <stop offset="0.82" stopColor={c("#6a6353", "#fff2dc")} />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#ceuCa)" />
      <g transform={`translate(480 ${CHAO}) scale(${zoom}) translate(-480 ${-CHAO})`}>
        <circle cx={470} cy={1240 + 160 * (1 - l)} r={118} fill="#fffbe9" opacity={interpolate(l, [0.4, 1], [0, 1], trava)} />
        <path d="M -300 1750 V 1460 Q 80 1330 420 1450 T 1020 1400 T 1500 1450 V 1750 Z" fill={c("#544f42", "#f3a6a0")} />
        <path d="M -300 1750 V 1540 Q 200 1450 620 1530 T 1500 1500 V 1750 Z" fill={c("#48453a", "#7ccf9b")} />
        <rect x={-300} y={CHAO - 24} width={1800} height={900} fill={c("#3c3a31", "#52b788")} />
        {Array.from({ length: 14 }, (_, i) => {
          const s = interpolate(f, [380 + i * 7, 404 + i * 7], [0, 1], calma);
          return (
            <g key={i} transform={`translate(${20 + ((i * 83) % 1060)} ${CHAO + 118 + ((i * 59) % 170)})`}>
              <path d="M -12 0 Q -8 -14 -16 -24 M 0 0 V -30 M 12 0 Q 8 -14 16 -24" stroke={c("#565244", "#2f8f63")} strokeWidth={5} strokeLinecap="round" fill="none" />
              <circle cy={-36} r={11 * s} fill={i % 2 ? "#ffffff" : "#ff8fb0"} />
            </g>
          );
        })}

        {/* o nó que vira estrada */}
        <path d={linha} stroke={mistura(estrada, "#b8ad94", "#f3c989")} strokeWidth={9 + 71 * estrada} strokeLinecap="round" strokeLinejoin="round" fill="none" />
        {estrada > 0.6 ? <path d={linha} stroke="#fff7e6" strokeWidth={6} strokeDasharray="44 36" strokeLinecap="round" fill="none" opacity={interpolate(estrada, [0.6, 1], [0, 0.9], trava)} /> : null}

        {/* placas */}
        <path d={`M 846 ${CHAO - 6} V 1086`} stroke={c("#5f4c3a", "#8a5a3a")} strokeWidth={22} strokeLinecap="round" />
        {PLACAS.map((p, i) => {
          const s = interpolate(f, [318 + i * 9, 344 + i * 9], [0, 1], { ...calma });
          const treme = (1 - s) * Math.sin(f / 7 + i * 1.7) * 5;
          return (
            <g key={i} transform={`translate(846 ${p.y}) rotate(${p.de * (1 - s) + treme})`}>
              <path d={`M ${-p.w / 2} -32 H ${p.w / 2 - 26} L ${p.w / 2 + 14} 0 L ${p.w / 2 - 26} 32 H ${-p.w / 2} Z`} fill={mistura(interpolate(l, [0, 0.45], [0, 1], trava), "#8d816b", p.cor)} stroke={c("#5f4c3a", "#8a5a3a")} strokeWidth={5} strokeLinejoin="round" />
              <circle r={7} fill={c("#4c3d2f", "#6b4028")} />
            </g>
          );
        })}

        <Boneco
          x={x}
          y={CHAO + 40}
          esc={ESC}
          pes={passos(x - 250, ESC, 9 + 17 * anda)}
          inclina={interpolate(f, [0, 90, 250, 320, 372, 392, 540], [4, 8, 6, 0, 0, 5, -2], calma)}
          mao={{ x: 12 + Math.sin(((x - 250) / (4 * 28 * ESC)) * 2 * Math.PI) * 26 * anda, y: 13 - 4 * anda }}
          maoFundo={mix(coca, { x: 20 - Math.sin(((x - 250) / (4 * 28 * ESC)) * 2 * Math.PI) * 26 * anda, y: 12 }, { x: 34 + Math.sin(f / 3) * 3 * coca, y: -92 })}
          calca={["#33405e", "#4a5c84"]}
          sapato={["#3a2420", "#64402f"]}
          roupa={{ cor: c("#7a6a45", "#ff8a3d"), luz: c("#96865f", "#ffbd85"), manga: c("#655738", "#dd6a22"), mangaFundo: c("#54482e", "#b9541a") }}
          cabeca={{ f, humor: interpolate(f, [0, 250, 300, 372], [0.05, 0.08, 0.5, 1], trava), noite: 0.2 * (1 - l), suor: f < 230, giro: interpolate(f, [0, 40, 70, 130, 190, 250, 290, 340, 372], [-14, -14, 10, -14, 8, -16, -10, 14, -3], calma), olharY: interpolate(alivio, [0, 0.5, 1], [-1.5, 1.5, 0]), fechado: f > 548 }}
        />
      </g>
    </svg>
  );
};

export const PalavraCaminho: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#33302b" }}>
    <Audio src={staticFile("palavra-caminho.wav")} />
    <Cenario />
    <AbsoluteFill style={{ backgroundImage: `url(${staticFile("grao.png")})`, opacity: 0.045 }} />
    <Sequence durationInFrames={94}>
      <Texto linhas={["Qual caminho", "seguir?"]} dura={94} tamanho={130} claro modo="peso" />
    </Sequence>
    <Sequence from={96} durationInFrames={236}>
      <Versiculo dura={236} tamanho={110} tamanhoResto={74} grande={["“Confie no", "Senhor de todo", "o seu coração"]} resto={["e não se apoie em seu", "próprio entendimento;”"]} fonte="Provérbios 3:5" quandoFonte={118} />
    </Sequence>
    <Sequence from={340} durationInFrames={112}>
      <Texto linhas={["Deus vê", "a estrada toda."]} dura={112} tamanho={122} passo={7} claro />
    </Sequence>
    <Sequence from={464}>
      <Texto linhas={["Confie", "e siga."]} dura={136} tamanho={150} passo={8} fica />
    </Sequence>
  </AbsoluteFill>
);
