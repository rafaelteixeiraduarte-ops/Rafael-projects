import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Boneco, calma, mix } from "./BonecoPalavra";
import { Texto, Versiculo, trava } from "./PalavraAmanha";
import { mistura } from "./PersonagemPalavra";

// Story bíblico (Josué 1:9): ele treme diante do microfone. Uma luz quente
// desce junto dele, o tremor para, ele fala e a plateia levanta os braços.

const CHAO = 1520;
const ESC = 1.45;
const X = 500;
const PLATEIA = Array.from({ length: 11 }, (_, i) => ({ x: -20 + i * 112, y: 1840 + (i % 2) * 46, r: 54 + ((i * 7) % 3) * 5 }));

const Cenario: React.FC = () => {
  const f = useCurrentFrame();
  const l = interpolate(f, [190, 330, 450], [0, 0.4, 1], trava);
  const c = (a: string, b: string) => mistura(l, a, b);
  const zoom = interpolate(f, [0, 94, 150, 480, 590], [1.12, 1.17, 1, 1, 1.04], calma);
  const medo = interpolate(f, [0, 200, 268], [1, 1, 0], trava);
  const treme = Math.sin(f * 1.9) * 3 * medo;
  const luz = interpolate(f, [196, 268], [0, 1], calma);
  const segura = interpolate(f, [276, 300], [0, 1], calma);
  const vence = interpolate(f, [448, 472], [0, 1], calma);
  const fala = f > 330 && f < 448 ? Math.max(0, Math.sin(f / 2.8)) : 0;
  const festa = interpolate(f, [430, 470], [0, 1], calma);

  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
      <defs>
        <linearGradient id="fundoPa" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c("#1c1218", "#8e1636")} />
          <stop offset="0.8" stopColor={c("#33202a", "#d93a4a")} />
        </linearGradient>
        <linearGradient id="feixePa" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe6a3" stopOpacity={0.03} />
          <stop offset="0.55" stopColor="#ffe6a3" stopOpacity={0.14} />
          <stop offset="1" stopColor="#ffe6a3" stopOpacity={0.6} />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#fundoPa)" />
      <g transform={`translate(${X} ${CHAO}) scale(${zoom}) translate(${-X} ${-CHAO})`}>
        {/* cortina */}
        {Array.from({ length: 13 }, (_, i) => (
          <path key={i} d={`M ${-120 + i * 112} -200 Q ${-96 + i * 112 + Math.sin(f / 40 + i) * 6} 800 ${-120 + i * 112} ${CHAO - 40} h 46 Q ${-52 + i * 112 + Math.sin(f / 40 + i) * 6} 800 ${-74 + i * 112} -200 Z`} fill={c("#150d12", "#74102b")} opacity={0.4} />
        ))}
        {/* palco */}
        <path d={`M -300 ${CHAO - 50} H 1400 V 2300 H -300 Z`} fill={c("#2b1b1c", "#b8683a")} />
        {[0, 1, 2].map((i) => <path key={i} d={`M -300 ${CHAO + 10 + i * 62} H 1400`} stroke={c("#201314", "#9a5029")} strokeWidth={4} />)}
        {/* luz fria do começo e luz quente que chega */}
        <path d={`M ${X - 40} -100 H ${X + 40} L ${X + 190} ${CHAO + 20} H ${X - 190} Z`} fill="#c9d6ea" opacity={0.1 * (1 - luz)} />
        <ellipse cx={X} cy={CHAO + 22} rx={190} ry={34} fill="#c9d6ea" opacity={0.18 * (1 - luz)} />
        <g opacity={luz}>
          <path d={`M ${X - 70} -100 H ${X + 70} L ${X + 330} ${CHAO + 24} H ${X - 330} Z`} fill="url(#feixePa)" opacity={0.75} />
          <ellipse cx={X} cy={CHAO + 24} rx={330} ry={52} fill="#ffe6a3" opacity={0.65} />
        </g>
        {Array.from({ length: 16 }, (_, i) => {
          const t = ((f + i * 31) % 110) / 110;
          return <circle key={i} cx={X - 240 + ((i * 137) % 480)} cy={CHAO - 20 - 560 * t} r={3 + (i % 3) * 1.5} fill="#fff3cd" opacity={luz * Math.sin(t * Math.PI) * 0.8} />;
        })}

        {/* sombra dele */}
        <ellipse cx={X} cy={CHAO + 34} rx={74} ry={12} fill="#1c0e12" opacity={0.35} />
        <g transform={`translate(${treme} 0)`}>
          <Boneco
            x={X}
            y={CHAO + 34}
            esc={ESC}
            pes={[{ x: 13 + Math.sin(f * 1.6) * 3 * medo, y: 0 }, { x: -14 - Math.sin(f * 1.6) * 3 * medo, y: 0 }]}
            hy={-107 + (5 + Math.sin(f * 1.6) * 3) * medo}
            inclina={interpolate(f, [0, 200, 268, 330, 448, 472], [-7, -7, 2, 5, 3, -4], calma) + fala * 1.5}
            mao={mix(vence, mix(segura, { x: 24, y: -34 + treme }, { x: 12 + fala * 26, y: 8 - fala * 24 }), { x: -50, y: -106 })}
            maoFundo={mix(vence, mix(segura, { x: 30, y: -30 - treme }, { x: 76, y: -34 }), { x: 56, y: -114 })}
            dobra={1 - 1.6 * vence}
            dobraFundo={1 - 0.6 * vence}
            calca={["#262a44", "#3a4066"]}
            sapato={["#201a22", "#3d323f"]}
            roupa={{ cor: c("#5f6b86", "#fdf1dc"), luz: c("#8490aa", "#ffffff"), manga: c("#4d5871", "#ecd9b8"), mangaFundo: c("#3f485d", "#d8c19a") }}
            cabeca={{ f, humor: interpolate(f, [0, 200, 268, 330], [0, 0.03, 0.55, 1], trava), noite: 0.25 * (1 - l), suor: f < 230, giro: interpolate(f, [0, 60, 94, 196, 226, 268, 330], [6, 10, -2, 6, -22, -18, -4], calma) - fala * 6, olharY: f < 196 ? 1 : 0, fechado: f > 532 }}
          />
        </g>
        {/* microfone na frente */}
        <path d={`M 636 ${CHAO + 44} V ${CHAO - 196} L 606 ${CHAO - 222}`} stroke="#15131a" strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <ellipse cx={636} cy={CHAO + 46} rx={54} ry={12} fill="#15131a" />
        <g transform={`translate(602 ${CHAO - 226}) rotate(-52)`}>
          <rect x={-10} y={-4} width={20} height={42} rx={8} fill="#2a2731" />
          <circle cy={-14} r={21} fill={c("#6d6a77", "#c9c6d6")} />
          <path d="M -19 -14 H 19 M 0 -34 V 6" stroke="#4a4753" strokeWidth={3} />
        </g>
        {/* voz: arcos que saem do microfone */}
        {f > 334 && f < 450 ? [0, 1, 2].map((i) => {
          const t = ((f - 334 + i * 13) % 39) / 39;
          const r = 60 + 230 * t;
          return <path key={i} d={`M ${650 + r * 0.7} ${CHAO - 240 - r * 0.6} A ${r} ${r} 0 0 1 ${650 + r * 0.7} ${CHAO - 240 + r * 0.6}`} stroke="#ffe6a3" strokeWidth={9} strokeLinecap="round" fill="none" opacity={Math.sin(t * Math.PI) * 0.8} />;
        }) : null}
        {/* papel picado */}
        {festa > 0 ? Array.from({ length: 40 }, (_, i) => {
          const t = f - 436 - (i % 9) * 5;
          return t > 0 ? <rect key={i} x={-7} y={-11} width={14} height={22} rx={3} transform={`translate(${((i * 197) % 1140) - 30 + Math.sin(t / 12 + i) * 26} ${820 + ((i * 83) % 260) + ((t * (3.2 + (i % 4) * 0.7)) % 800)}) rotate(${t * (4 + (i % 5)) + i * 40})`} fill={["#ffd24d", "#ffffff", "#ff9fb0", "#7fd8e6"][i % 4]} opacity={festa * 0.95} /> : null;
        }) : null}
      </g>
      {/* plateia */}
      {PLATEIA.map((p, i) => {
        const s = interpolate(f, [420 + (i * 5) % 23, 446 + (i * 5) % 23], [0, 1], calma);
        const pula = s * Math.abs(Math.sin(f / 7 + i)) * 20;
        const cor = c("#120b10", ["#4b1029", "#5a1430", "#401026"][i % 3]);
        return (
          <g key={i} transform={`translate(${p.x} ${p.y - pula})`}>
            {s > 0 ? <path d={`M -62 100 Q -92 20 ${-74 + Math.sin(f / 6 + i) * 9} ${40 - 170 * s} M 62 100 Q 92 20 ${74 + Math.sin(f / 6 + i) * 9} ${40 - 170 * s}`} stroke={cor} strokeWidth={26} strokeLinecap="round" fill="none" /> : null}
            <circle r={p.r} fill={cor} />
            <path d="M -96 170 Q -90 54 0 54 Q 90 54 96 170 Z" fill={cor} />
          </g>
        );
      })}
    </svg>
  );
};

export const PalavraPalco: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#1c1218" }}>
    <Audio src={staticFile("palavra-palco.wav")} />
    <Cenario />
    <AbsoluteFill style={{ backgroundImage: `url(${staticFile("grao.png")})`, opacity: 0.045 }} />
    <Sequence durationInFrames={94}>
      <Texto linhas={["Tremendo", "por dentro?"]} dura={94} tamanho={140} claro modo="peso" />
    </Sequence>
    <Sequence from={96} durationInFrames={240}>
      <Versiculo dura={240} tamanho={122} tamanhoResto={68} grande={["“Seja forte", "e corajoso!"]} resto={["Não se apavore, nem", "desanime, pois o Senhor,", "o seu Deus, estará com", "você por onde você andar.”"]} fonte="Josué 1:9" quandoFonte={146} />
    </Sequence>
    <Sequence from={344} durationInFrames={110}>
      <Texto linhas={["Deus entra", "com você."]} dura={110} tamanho={136} passo={7} claro />
    </Sequence>
    <Sequence from={464}>
      <Texto linhas={["Vá com medo", "mesmo."]} dura={136} tamanho={132} passo={7} claro fica />
    </Sequence>
  </AbsoluteFill>
);
