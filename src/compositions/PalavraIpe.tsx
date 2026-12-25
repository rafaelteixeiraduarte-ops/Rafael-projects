import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Boneco, calma, mix } from "./BonecoPalavra";
import { Texto, Versiculo, trava } from "./PalavraAmanha";
import { mistura } from "./PersonagemPalavra";

// Story bíblico (Eclesiastes 3:1): o ipê parece morto na seca. É justamente
// nessa época que ele floresce inteiro de amarelo.

const CHAO = 1590;
const ESC = 1.45;
const FLOR = 330;

const acaso = (n: number) => {
  const s = Math.sin(n * 127.1 + 11.7) * 43758.5453;
  return s - Math.floor(s);
};

type Galho = { x: number; y: number; x2: number; y2: number; e: number };
const GALHOS: Galho[] = [];
const PONTAS: { x: number; y: number; r: number; k: number }[] = [];
const cresce = (x: number, y: number, ang: number, tam: number, e: number, nivel: number, semente: number) => {
  const x2 = x + Math.cos(ang) * tam;
  const y2 = y + Math.sin(ang) * tam;
  GALHOS.push({ x, y, x2, y2, e });
  if (nivel >= 2) PONTAS.push({ x: x2, y: y2, r: 27 + acaso(semente) * 15, k: acaso(semente + 5) });
  if (nivel === 4) return;
  const n = nivel === 0 ? 3 : 2;
  for (let i = 0; i < n; i++) {
    const abre = nivel === 0 ? (i - 1) * 0.72 : (i ? 1 : -1) * (0.36 + acaso(semente * 3 + i) * 0.22);
    cresce(x2, y2, ang + abre, tam * (nivel === 0 ? 0.62 : 0.76) * (0.9 + acaso(semente * 7 + i) * 0.2), e * 0.64, nivel + 1, semente * 3 + i + 1);
  }
};
cresce(0, 0, -Math.PI / 2 - 0.04, 176, 38, 0, 1);

const Flores: React.FC<{ r: number; cor: string; luz: string }> = ({ r, cor, luz }) => (
  <>
    {[0, 72, 144, 216, 288].map((a) => (
      <circle key={a} cx={Math.cos((a * Math.PI) / 180) * r * 0.58} cy={Math.sin((a * Math.PI) / 180) * r * 0.58} r={r * 0.6} fill={cor} />
    ))}
    <circle cx={-r * 0.25} cy={-r * 0.35} r={r * 0.3} fill={luz} />
  </>
);

const Cenario: React.FC = () => {
  const f = useCurrentFrame();
  const l = interpolate(f, [130, 310, 360, 460], [0, 0.35, 0.55, 1], trava);
  const c = (a: string, b: string) => mistura(l, a, b);
  const zoom = interpolate(f, [0, 94, 150, 470, 580, 600], [1.08, 1.12, 1, 1, 1.06, 1.07], calma);
  const vento = Math.sin(f / 26) * 1.1;

  const toca = interpolate(f, [150, 185, 290, 316], [0, 1, 1, 0], calma);
  const abre = interpolate(f, [430, 462], [0, 1], calma);
  const humor = interpolate(f, [0, 150, 310, 350, 440], [0, 0.06, 0.3, 0.6, 1], trava);
  const tronco = 742;

  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
      <defs>
        <linearGradient id="ceuI" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c("#4d463f", "#1b6bb5")} />
          <stop offset="0.45" stopColor={c("#75695c", "#3c8fd0")} />
          <stop offset="0.8" stopColor={c("#a8937a", "#bfe3f2")} />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#ceuI)" />
      <g transform={`translate(500 ${CHAO}) scale(${zoom}) translate(-500 ${-CHAO})`}>
        <path d="M -200 2200 V 1500 Q 120 1410 420 1480 T 900 1450 T 1300 1490 V 2200 Z" fill={c("#8d7a63", "#7fb374")} />
        {/* cerca */}
        {[40, 190, 340, 490, 940, 1090].map((x) => (
          <rect key={x} x={x - 8} y={1476} width={16} height={104} rx={4} fill={c("#5f4f41", "#a9744a")} />
        ))}
        <path d="M -200 1504 H 1300 M -200 1540 H 1300" stroke={c("#5f4f41", "#a9744a")} strokeWidth={6} />
        <path d={`M -200 2300 V ${CHAO - 8} Q 260 ${CHAO - 26} 620 ${CHAO - 4} T 1300 ${CHAO} V 2300 Z`} fill={c("#6b5945", "#5c9a52")} />
        {/* terra rachada que vira grama */}
        <path opacity={1 - l} d="M 60 1660 l 90 26 l 60 -20 l 80 30 M 150 1686 l 10 60 l -50 50 M 430 1670 l 70 40 l 110 -14 M 500 1710 l -20 70 l 60 40 M 780 1680 l 100 30 l 90 -20 M 880 1710 l 20 70 M 660 1790 l 120 24" stroke="#4d3f31" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" fill="none" />
        {Array.from({ length: 18 }, (_, i) => {
          const x = 20 + ((i * 167) % 1050);
          const y = CHAO + 48 + ((i * 89) % 240);
          const v = Math.sin(f / 13 + i) * 4;
          return <path key={i} opacity={l} d={`M ${x - 9} ${y} Q ${x - 10 + v} ${y - 14} ${x - 15 + v} ${y - 26} M ${x} ${y} L ${x + v} ${y - 34} M ${x + 9} ${y} Q ${x + 10 + v} ${y - 12} ${x + 16 + v} ${y - 24}`} stroke="#3f7d3e" strokeWidth={5} strokeLinecap="round" fill="none" />;
        })}

        {/* ipê */}
        <g transform={`translate(${tronco} ${CHAO}) rotate(${vento * 0.35})`}>
          <path d="M -22 -20 Q -30 4 -62 10 L 60 10 Q 28 4 20 -20 Z" fill={c("#443830", "#6d4a35")} />
          {GALHOS.map((g, i) => (
            <path key={i} d={`M ${g.x} ${g.y} L ${g.x2} ${g.y2}`} stroke={c("#443830", "#6d4a35")} strokeWidth={g.e} strokeLinecap="round" />
          ))}
          {PONTAS.map((p, i) => {
            const nasce = FLOR + p.k * 70 + Math.abs(p.x) * 0.12;
            const s = interpolate(f, [nasce, nasce + 18, nasce + 26], [0, 1.12, 1], trava);
            return s > 0 ? (
              <g key={i} transform={`translate(${p.x + Math.sin(f / 17 + i) * 1.6} ${p.y}) scale(${s})`}>
                <Flores r={p.r} cor={["#ffc81f", "#ffd63f", "#f7b50f"][i % 3]} luz="#ffeb94" />
              </g>
            ) : null;
          })}
          {/* o primeiro botão, durante o versículo */}
          <g transform={`translate(${PONTAS[3].x} ${PONTAS[3].y}) scale(${interpolate(f, [236, 262], [0, 1], calma) * interpolate(f, [FLOR + 40, FLOR + 60], [1, 0], trava)})`}>
            <Flores r={15} cor="#ffd02e" luz="#ffeb94" />
          </g>
        </g>
        {/* tapete e pétalas caindo */}
        {Array.from({ length: 46 }, (_, i) => {
          const s = interpolate(f, [416 + i * 3, 426 + i * 3], [0, 1], trava);
          const d = (acaso(i + 70) * 2 - 1) * 300;
          return <ellipse key={i} cx={tronco + d} cy={CHAO + 16 + acaso(i + 130) * 46 * (1 - Math.abs(d) / 420)} rx={11 * s} ry={5 * s} fill={i % 3 ? "#ffd23a" : "#f7b50f"} />;
        })}
        {Array.from({ length: 24 }, (_, i) => {
          const t = f - 400 - i * 8;
          if (t < 0) return null;
          const y0 = 1130 + acaso(i + 9) * 160;
          const fim = CHAO + 24 - y0;
          const cai = (t * (2.6 + acaso(i) * 1.6)) % fim;
          return (
            <path
              key={i}
              transform={`translate(${tronco - 280 + acaso(i + 40) * 560 - cai * 0.16 + Math.sin(t / 12 + i) * 18} ${y0 + cai}) rotate(${t * 5 + i * 40})`}
              opacity={interpolate(cai, [0, 30, fim - 30, fim], [0, 1, 1, 0], trava)}
              d="M 0 -11 Q 11 -4 6 9 Q -4 12 -8 2 Q -8 -8 0 -11 Z"
              fill="#ffd23a"
            />
          );
        })}

        <Boneco
          x={286}
          y={CHAO + 26}
          esc={ESC}
          pes={[{ x: 12, y: 0 }, { x: -14, y: 0 }]}
          inclina={interpolate(f, [0, 150, 190, 316, 460], [10, 8, 9, 2, -4], calma) + Math.sin(f / 21) * 0.6}
          mao={{ x: 12 + 6 * abre, y: 13 }}
          maoFundo={mix(abre, mix(toca, { x: 20, y: 12 }, { x: 76, y: -42 }), { x: 60, y: -112 + Math.sin(f / 7) * 4 })}
          dobraFundo={1 - 1.7 * abre}
          calca={["#4a3f3a", "#64564e"]}
          sapato={["#33241e", "#523a2e"]}
          roupa={{ cor: c("#8f3f45", "#d8434e"), luz: c("#b0666a", "#f57f7f"), manga: c("#76343a", "#b83440"), mangaFundo: c("#652c31", "#9c2b36") }}
          cabeca={{ f, humor, noite: 0.2 * (1 - l), giro: interpolate(f, [0, 130, 200, 300, FLOR + 20], [14, 14, -4, -4, -20], calma), olharY: f < 130 ? 2 : f > FLOR ? -2 : 0, fechado: f > 548 }}
        />
      </g>
    </svg>
  );
};

export const PalavraIpe: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#4d463f" }}>
    <Audio src={staticFile("palavra-ipe.wav")} />
    <Cenario />
    <AbsoluteFill style={{ backgroundImage: `url(${staticFile("grao.png")})`, opacity: 0.045 }} />
    <Sequence durationInFrames={94}>
      <Texto linhas={["A sua vez", "não chega?"]} dura={94} tamanho={148} claro modo="peso" />
    </Sequence>
    <Sequence from={96} durationInFrames={232}>
      <Versiculo dura={232} tamanho={112} grande={["“Para tudo", "há uma ocasião", "certa...”"]} resto={[]} fonte="Eclesiastes 3:1" quandoFonte={74} />
    </Sequence>
    <Sequence from={336} durationInFrames={118}>
      <Texto linhas={["Galho seco", "também", "floresce."]} dura={118} tamanho={138} passo={7} claro />
    </Sequence>
    <Sequence from={460}>
      <Texto linhas={["Sua estação", "vai chegar."]} dura={140} tamanho={140} passo={8} claro fica />
    </Sequence>
  </AbsoluteFill>
);
