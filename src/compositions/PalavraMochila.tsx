import { AbsoluteFill, Audio, Easing, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Boneco, calma, mix, passos } from "./BonecoPalavra";
import { FONTE, Texto, Versiculo, trava } from "./PalavraAmanha";
import { mistura } from "./PersonagemPalavra";

// Story bíblico (Mateus 11:28): ele carrega pedras com nome nas costas. Larga
// tudo no chão, senta na sombra e os passarinhos pousam nas pedras.

const CHAO = 1600;
const ESC = 1.45;
const LARGA = 338;

const PEDRAS = [
  { nome: "contas", w: 196, h: 84, cor: "#6d6a74", gx: 130, gy: 46, rx: 0 },
  { nome: "pressa", w: 180, h: 78, cor: "#7c7680", gx: 322, gy: 62, rx: -10 },
  { nome: "culpa", w: 166, h: 76, cor: "#67626f", gx: 222, gy: -26, rx: 8 },
  { nome: "medo", w: 150, h: 72, cor: "#837c86", gx: 214, gy: -98, rx: -4 },
];

const Pedra: React.FC<{ w: number; h: number; cor: string; nome: string }> = ({ w, h, cor, nome }) => (
  <g>
    <path d={`M ${-w / 2} ${-h * 0.3} Q ${-w * 0.46} ${-h * 0.92} ${-w * 0.2} ${-h} L ${w * 0.24} ${-h * 0.98} Q ${w * 0.5} ${-h * 0.86} ${w / 2} ${-h * 0.36} Q ${w * 0.5} 0 ${w * 0.32} 0 H ${-w * 0.34} Q ${-w / 2} 0 ${-w / 2} ${-h * 0.3} Z`} fill={cor} />
    <path d={`M ${-w * 0.36} ${-h * 0.66} Q ${-w * 0.3} ${-h * 0.86} ${-w * 0.12} ${-h * 0.86}`} stroke="#fff" opacity={0.28} strokeWidth={6} strokeLinecap="round" fill="none" />
    <text y={-h * 0.34} textAnchor="middle" fontFamily={FONTE} fontSize={42} fill="#fff6e6">{nome}</text>
  </g>
);

const Passaro: React.FC<{ cor: string; f: number; voando: number }> = ({ cor, f, voando }) => (
  <g>
    <path d="M -34 -20 L -14 -26 C -8 -42 14 -44 20 -30 L 32 -26 L 20 -22 C 18 -6 -6 -2 -16 -14 Z" fill={cor} />
    <circle cx={12} cy={-31} r={2.6} fill="#1d2033" />
    <path d="M 20 -30 L 32 -26 L 20 -22 Z" fill="#ffb52e" />
    <path d={voando > 0.05 ? `M -8 -24 Q -10 ${-24 + 34 * Math.sin(f / 1.7)} -24 ${-24 + 36 * Math.sin(f / 1.7)} Q 6 ${-22 + 10 * Math.sin(f / 1.7)} 8 -24 Z` : "M -10 -26 Q 2 -8 12 -22 Q 2 -30 -10 -26 Z"} fill="#fff" opacity={0.55} />
    {voando < 0.05 ? <path d="M -2 -10 V 0 M 6 -10 V 0" stroke="#ffb52e" strokeWidth={3} /> : null}
  </g>
);

const Cenario: React.FC = () => {
  const f = useCurrentFrame();
  const l = interpolate(f, [150, 330, 440, 480], [0, 0.3, 0.45, 1], trava);
  const c = (a: string, b: string) => mistura(l, a, b);
  const zoom = interpolate(f, [0, 94, 150, 480, 590], [1.1, 1.14, 1, 1, 1.05], calma);

  const d = interpolate(f, [0, 300, 326], [0, 520, 545], trava);
  const sx = 545 - d; // o mundo passa enquanto ele anda
  const anda = interpolate(f, [376, 430], [0, 1], calma);
  const senta = interpolate(f, [430, 456], [0, 1], calma);
  const xA = 350 + 236 * anda;
  const amp = interpolate(f, [0, 306, 326, 374, 384, 420, 432], [21, 21, 9, 9, 27, 24, 9], trava);
  const pes = passos(d + 236 * anda, ESC, amp);
  const bate = Math.sin(d / 26) * 3 * interpolate(f, [300, 326], [1, 0], trava);
  const hy = -107 + 75 * senta;
  const quadril = CHAO + 20 - 7 * ESC + hy * ESC;
  const inc = interpolate(f, [0, 200, 310, LARGA, LARGA + 26, 376, 430, 456], [21, 23, 16, 14, -4, 1, 2, -9], calma) + bate * 0.4;
  const humor = interpolate(f, [0, 200, 320, LARGA + 20, 440], [0, 0.03, 0.2, 0.7, 1], trava);

  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
      <defs>
        <linearGradient id="ceuMo" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c("#3f3a4a", "#ff9dbb")} />
          <stop offset="0.8" stopColor={c("#8a7480", "#ffe9d2")} />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#ceuMo)" />
      <g transform={`translate(400 ${CHAO}) scale(${zoom}) translate(-400 ${-CHAO})`}>
        <circle cx={820} cy={1130} r={96} fill={c("#a58a8d", "#fff8df")} opacity={0.35 + 0.65 * l} />
        <path transform={`translate(${sx * 0.12} 0)`} d="M -300 1700 V 1420 L -40 1300 L 160 1410 L 420 1260 L 660 1400 L 900 1310 L 1180 1420 L 1500 1330 V 1700 Z" fill={c("#6a5a68", "#f3a6a8")} />
        <path transform={`translate(${sx * 0.3} 0)`} d="M -300 1700 V 1510 Q 0 1430 300 1500 T 900 1480 T 1500 1500 V 1700 Z" fill={c("#5a4f58", "#8fbf8b")} />
        <rect x={-300} y={CHAO - 10} width={1800} height={900} fill={c("#4a4147", "#5f9f6b")} />
        <path d={`M -300 ${CHAO + 14} H 1500 V ${CHAO + 74} H -300 Z`} fill={c("#6b5d5f", "#efd0a0")} />
        {Array.from({ length: 16 }, (_, i) => {
          const x = ((i * 173 + sx) % 1500) - 160;
          return <path key={i} d={`M ${x - 9} ${CHAO + 120 + (i % 4) * 46} q -2 -16 -8 -28 m 8 28 l ${Math.sin(f / 13 + i) * 4} -38 m 9 38 q 2 -14 9 -24`} stroke={c("#5b5056", "#3e7a4e")} strokeWidth={5} strokeLinecap="round" fill="none" />;
        })}
        {/* árvore da sombra */}
        <g transform={`translate(${520 + sx} ${CHAO + 16})`}>
          <ellipse cx={40} cy={26} rx={270} ry={24} fill="#1f3a34" opacity={0.18 + 0.12 * l} />
          <path d="M -34 6 Q -14 -20 -18 -120 L -20 -300 H 24 L 22 -120 Q 22 -20 44 6 Z" fill={c("#443a3e", "#8c573e")} />
          <path d="M 4 -190 L 76 -268 M -2 -220 L -66 -282" stroke={c("#443a3e", "#8c573e")} strokeWidth={20} strokeLinecap="round" />
          <g transform={`rotate(${Math.sin(f / 28) * 0.8})`}>
            <path d="M -210 -290 C -280 -360 -210 -450 -130 -430 C -110 -520 20 -540 70 -470 C 150 -510 250 -440 220 -370 C 270 -320 220 -250 150 -262 C 90 -220 -20 -226 -60 -256 C -120 -226 -190 -240 -210 -290 Z" fill={c("#4f5a58", "#2f8f7a")} />
            <path d="M -150 -340 C -170 -390 -110 -420 -80 -396 C -60 -450 20 -460 40 -420 C 10 -400 -20 -390 -40 -360 C -80 -370 -120 -360 -150 -340 Z" fill={c("#5f6b68", "#52b397")} />
          </g>
        </g>

        {/* mochila (nas costas, depois no chão) */}
        {(() => {
          const t = interpolate(f, [LARGA, LARGA + 18], [0, 1], { ...trava, easing: Easing.in(Easing.quad) });
          return (
            <g transform={`translate(${350 + (62 - 350) * t} ${quadril + (CHAO + 34 - quadril) * t + bate}) rotate(${inc * (1 - t) - 8 * t})`}>
              <g transform={`translate(${-72 * (1 - t)} ${-14 * (1 - t)})`}>
                <rect x={-52} y={-104} width={104} height={108} rx={26} fill={c("#6b4a3a", "#c56a3c")} />
                <rect x={-38} y={-52} width={76} height={44} rx={12} fill={c("#59392c", "#a4502b")} />
                <path d="M -52 -74 H 52" stroke={c("#59392c", "#a4502b")} strokeWidth={8} />
              </g>
            </g>
          );
        })()}
        {/* pedras */}
        {PEDRAS.map((p, i) => {
          const a = (inc * Math.PI) / 180;
          const alt = 108 + i * 68;
          const px = 350 - 118 * Math.cos(a) + alt * Math.sin(a) * 0.75;
          const py = quadril - alt * Math.cos(a) + bate * (1 + i * 0.7);
          const ini = LARGA + (3 - i) * 5;
          const t = interpolate(f, [ini, ini + 20], [0, 1], trava);
          const quica = f > ini + 20 ? Math.abs(Math.sin((f - ini - 20) / 3.4)) * 22 * Math.exp(-(f - ini - 20) / 7) : 0;
          return (
            <g key={p.nome} transform={`translate(${px + (p.gx - px) * t} ${py + (CHAO + p.gy - py) * t * t - quica}) rotate(${(inc * 0.5 + bate) * (1 - t) + p.rx * t})`}>
              <Pedra {...p} />
            </g>
          );
        })}
        {/* passarinhos pousam */}
        {[
          { x: 214, y: CHAO - 168, em: 446, cor: "#3f6fd1", de: -80 },
          { x: 338, y: CHAO - 12, em: 474, cor: "#e4574f", de: 420 },
        ].map((b, i) => {
          const t = interpolate(f, [b.em, b.em + 44], [0, 1], { ...trava, easing: Easing.out(Easing.quad) });
          return t > 0 ? (
            <g key={i} transform={`translate(${b.de + (b.x - b.de) * t} ${b.y - 420 * (1 - t)}) scale(${b.x > b.de ? 1.15 : -1.15} 1.15)`}>
              <Passaro cor={b.cor} f={f} voando={1 - t} />
            </g>
          ) : null;
        })}

        <Boneco
          x={xA}
          y={CHAO + 20 + bate * 0.6}
          esc={ESC}
          hy={hy}
          pes={[mix(senta, pes[0], { x: 64, y: 0 }), mix(senta, pes[1], { x: 44, y: 0 })]}
          inclina={inc}
          mao={mix(senta, mix(interpolate(f, [LARGA, LARGA + 20], [0, 1], calma), { x: 14, y: -44 }, { x: 10, y: 14 }), { x: 40, y: -12 })}
          maoFundo={mix(senta, mix(interpolate(f, [LARGA, LARGA + 20], [0, 1], calma), { x: 24, y: -42 }, { x: 20, y: 12 }), { x: 46, y: -8 })}
          calca={["#3a4468", "#51609a"]}
          sapato={["#3a2420", "#5b382e"]}
          roupa={{ cor: c("#8a7a4a", "#ffc93f"), luz: c("#a8986a", "#ffe28d"), manga: c("#756639", "#e0a21f"), mangaFundo: c("#63562f", "#c08614") }}
          cabeca={{ f, humor, noite: 0.2 * (1 - l), suor: f < 320, giro: interpolate(f, [0, 200, 320, LARGA + 26, 456], [4, 4, -4, -8, -6], calma), olharY: f < 200 ? 2 : 0, fechado: f > 500 }}
        />
      </g>
    </svg>
  );
};

export const PalavraMochila: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#3f3a4a" }}>
    <Audio src={staticFile("palavra-mochila.wav")} />
    <Cenario />
    <AbsoluteFill style={{ backgroundImage: `url(${staticFile("grao.png")})`, opacity: 0.045 }} />
    <Sequence durationInFrames={94}>
      <Texto linhas={["Tá pesado", "demais?"]} dura={94} tamanho={146} claro modo="peso" />
    </Sequence>
    <Sequence from={96} durationInFrames={236}>
      <Versiculo dura={236} tamanho={102} tamanhoResto={76} grande={["“Venham a mim,", "todos os que estão", "cansados e", "sobrecarregados,"]} resto={["e eu darei descanso", "a vocês.”"]} fonte="Mateus 11:28" quandoFonte={132} />
    </Sequence>
    <Sequence from={340} durationInFrames={112}>
      <Texto linhas={["Pode largar", "o peso."]} dura={112} tamanho={138} passo={7} claro />
    </Sequence>
    <Sequence from={464}>
      <Texto linhas={["Descanse", "em Jesus."]} dura={136} tamanho={144} passo={8} fica />
    </Sequence>
  </AbsoluteFill>
);
