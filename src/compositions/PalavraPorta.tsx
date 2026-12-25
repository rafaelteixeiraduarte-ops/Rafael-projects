import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Boneco, calma, mix, passos } from "./BonecoPalavra";
import { Texto, Versiculo, trava } from "./PalavraAmanha";
import { mistura } from "./PersonagemPalavra";

// Story bíblico (Mateus 7:7): ele bate, espera, bate de novo. A luz acende por
// baixo da porta e ela se abre para um jardim.

const CHAO = 1600;
const ESC = 1.42;
const PX = 560; // lado esquerdo da porta
const PW = 330;
const PH = 500;
const BATIDAS = [20, 34, 48, 214, 228, 242, 300, 312, 324];
const ABRE = 350;

const Flor: React.FC<{ x: number; y: number; r: number; cor: string; s: number }> = ({ x, y, r, cor, s }) =>
  s > 0 ? (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[0, 72, 144, 216, 288].map((a) => (
        <circle key={a} cx={Math.cos((a * Math.PI) / 180) * r * 0.7} cy={Math.sin((a * Math.PI) / 180) * r * 0.7} r={r * 0.55} fill={cor} />
      ))}
      <circle r={r * 0.4} fill="#fff3b8" />
    </g>
  ) : null;

const VINHA = Array.from({ length: 15 }, (_, i) => {
  const t = i / 14;
  const a = Math.PI * (1.06 - 1.12 * t);
  return { x: PX + PW / 2 + Math.cos(a) * 236, y: CHAO - PH + 150 - Math.sin(a) * 236, k: i };
});

const Cenario: React.FC = () => {
  const f = useCurrentFrame();
  const l = interpolate(f, [200, 340, 440, 486], [0, 0.2, 0.42, 1], trava);
  const c = (a: string, b: string) => mistura(l, a, b);
  const zoom = interpolate(f, [0, 94, 150, 480, 590], [1.1, 1.14, 1, 1, 1.06], calma);

  const abre = interpolate(f, [ABRE, ABRE + 44], [0, 1], calma);
  const larg = PW * (1 - 0.84 * abre);
  const fresta = interpolate(f, [292, 336], [0, 1], calma);
  const batida = BATIDAS.reduce((s, b) => Math.max(s, 1 - Math.abs(f - b) / 5), 0);
  const ergue = interpolate(f, [0, 60, 84, 196, 210, 252, 272, 288, 298, 332, 348], [1, 1, 0, 0, 1, 1, 0, 0, 1, 1, 0], calma);

  const anda = interpolate(f, [414, 484], [0, 1], calma);
  const x = 474 + 214 * anda;
  const amp = interpolate(f, [410, 420, 474, 486], [9, 27, 24, 9], trava);
  const pes = passos(214 * anda, ESC, amp);
  const abraca = interpolate(f, [496, 520], [0, 1], calma);
  const humor = interpolate(f, [0, 150, 292, 340, ABRE + 40], [0.05, 0.08, 0.2, 0.55, 1], trava);
  const topo = CHAO - PH;
  const arco = (w: number) => `M 0 ${CHAO} V ${topo + 120} Q 0 ${topo} ${w / 2} ${topo} Q ${w} ${topo} ${w} ${topo + 120} V ${CHAO} Z`;

  const boneco = (
    <Boneco
      x={x}
      y={CHAO + 40 - 14 * anda}
      esc={ESC}
      pes={pes}
      inclina={interpolate(f, [0, 90, 150, 290, 350, 414, 484, 520], [4, 7, 9, 5, 0, 3, 2, -5], calma) + Math.sin(f / 21) * 0.6}
      mao={mix(abraca, { x: 12, y: 13 }, { x: -50, y: -104 })}
      maoFundo={mix(abraca, mix(ergue, { x: 20, y: 12 }, { x: 58 + 14 * batida, y: -74 }), { x: 62, y: -106 })}
      dobra={1 - 0.4 * abraca}
      dobraFundo={1 - 1.7 * abraca}
      calca={["#33405e", "#4a5c84"]}
      sapato={["#3a2420", "#64402f"]}
      roupa={{ cor: c("#a4484c", "#e8505b"), luz: c("#bd6a6c", "#ff8a8d"), manga: c("#883a3e", "#c43b46"), mangaFundo: c("#742f34", "#a42f3a") }}
      cabeca={{ f, humor, noite: 0.35 * (1 - l), giro: interpolate(f, [0, 80, 120, 200, 292, 350, 484], [0, 4, 14, 2, 8, -4, -6], calma), olharY: f > 90 && f < 200 ? 2 : f > 290 && f < 336 ? 2 : 0, fechado: f > 528 }}
    />
  );

  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
      <defs>
        <linearGradient id="muro" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c("#29313f", "#ffe48a")} />
          <stop offset="0.8" stopColor={c("#4b5669", "#fff2c6")} />
        </linearGradient>
        <linearGradient id="ceuPt" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6cc6ee" />
          <stop offset="1" stopColor="#e6f8f2" />
        </linearGradient>
        <radialGradient id="luzPt">
          <stop offset="0" stopColor="#fff3bd" stopOpacity={0.9} />
          <stop offset="1" stopColor="#fff3bd" stopOpacity={0} />
        </radialGradient>
        <clipPath id="vao">
          <path d={arco(PW)} transform={`translate(${PX} 0)`} />
        </clipPath>
      </defs>
      <rect width={1080} height={1920} fill="url(#muro)" />
      <g transform={`translate(600 ${CHAO}) scale(${zoom}) translate(-600 ${-CHAO})`}>
        {/* tijolos soltos no muro */}
        {[[60, 1010], [250, 1090], [110, 1230], [330, 1330], [40, 1420], [960, 1050], [1000, 1290], [930, 1450], [210, 1500]].map(([bx, by], i) => (
          <path key={i} d={`M ${bx} ${by} h 84 v 34 h -84 Z M ${bx + 40} ${by + 42} h 70 v 34 h -70 Z`} fill={c("#3c4657", "#f6cf6d")} opacity={0.7} />
        ))}
        <rect x={-300} y={CHAO} width={1800} height={900} fill={c("#2a303c", "#d98f5c")} />
        <path d={`M -300 ${CHAO} H 1500 V ${CHAO + 16} H -300 Z`} fill={c("#566074", "#f0b27c")} />
        <path d={`M -300 ${CHAO + 96} H 1500 M -300 ${CHAO + 200} H 1500 M 120 ${CHAO + 16} L 60 ${CHAO + 96} M 420 ${CHAO + 16} L 400 ${CHAO + 96} M 760 ${CHAO + 16} L 790 ${CHAO + 96} M 1040 ${CHAO + 16} L 1100 ${CHAO + 96} M 240 ${CHAO + 96} L 200 ${CHAO + 200} M 600 ${CHAO + 96} V ${CHAO + 200} M 920 ${CHAO + 96} L 970 ${CHAO + 200}`} stroke={c("#222733", "#c27848")} strokeWidth={6} fill="none" />

        {/* jardim do outro lado */}
        <g clipPath="url(#vao)">
          <rect x={PX} y={topo} width={PW} height={PH} fill="url(#ceuPt)" />
          <circle cx={PX + 226} cy={topo + 130} r={46} fill="#fffbe0" />
          <path d={`M ${PX - 10} ${CHAO} V 1430 Q ${PX + 90} 1370 ${PX + 190} 1420 T ${PX + 360} 1400 V ${CHAO} Z`} fill="#8fd07f" />
          <path d={`M ${PX - 10} ${CHAO} V 1510 Q ${PX + 120} 1470 ${PX + 220} 1505 T ${PX + 360} 1490 V ${CHAO} Z`} fill="#57ab5c" />
          {Array.from({ length: 12 }, (_, i) => (
            <Flor key={i} x={PX + 16 + ((i * 83) % 320)} y={1528 + ((i * 37) % 60)} r={12} cor={["#ff7f9e", "#ffffff", "#ffb03a"][i % 3]} s={1} />
          ))}
        </g>
        {/* folha da porta */}
        <g transform={`translate(${PX + PW} 0) scale(${-larg / PW} 1)`}>
          <path d={arco(PW)} fill={mistura(abre * 0.35, c("#27466a", "#2f77b8"), "#16304c")} />
          <path d={`M ${PW * 0.25} ${CHAO} V ${topo + 34} M ${PW * 0.5} ${CHAO} V ${topo + 6} M ${PW * 0.75} ${CHAO} V ${topo + 34}`} stroke={c("#1e3857", "#225d95")} strokeWidth={6} />
          <path d={`M 0 ${topo + 180} H ${PW} M 0 ${CHAO - 90} H ${PW}`} stroke={c("#4a4f5a", "#e0a83f")} strokeWidth={16} />
          <circle cx={PW - 44} cy={CHAO - 220} r={17} fill={c("#80764f", "#ffd257")} />
        </g>
        {/* moldura */}
        <path d={`M ${PX - 14} ${CHAO} V ${topo + 118} Q ${PX - 14} ${topo - 14} ${PX + PW / 2} ${topo - 14} Q ${PX + PW + 14} ${topo - 14} ${PX + PW + 14} ${topo + 118} V ${CHAO}`} stroke={c("#6a758a", "#ffffff")} strokeWidth={28} fill="none" />
        {/* luz por baixo e pelo vão */}
        <rect x={PX + 6} y={CHAO - 8} width={PW - 12} height={9} rx={4} fill="#ffe9a0" opacity={fresta} />
        <path d={`M ${PX} ${CHAO} H ${PX + PW} L ${PX + PW + 60 + 60 * abre} ${CHAO + 70 + 190 * abre} H ${PX - 60 - 200 * abre} Z`} fill="#ffedae" opacity={fresta * (0.35 + 0.2 * abre) * (1 - 0.45 * l)} />
        <circle cx={PX + PW / 2} cy={1380} r={470} fill="url(#luzPt)" opacity={abre * (1 - 0.6 * l) * 0.7} />
        {/* trepadeira que floresce */}
        <path d={`M ${PX - 60} ${CHAO} Q ${PX - 88} 1420 ${VINHA[0].x} ${VINHA[0].y} ${VINHA.slice(1).map((v) => `L ${v.x} ${v.y}`).join(" ")} Q ${PX + PW + 90} 1420 ${PX + PW + 62} ${CHAO}`} stroke={c("#3a4a46", "#4c9a57")} strokeWidth={9} strokeLinejoin="round" strokeLinecap="round" fill="none" />
        {VINHA.map((v, i) => (
          <g key={i}>
            <path transform={`translate(${v.x} ${v.y}) rotate(${i * 47})`} d="M 0 0 Q 16 -18 34 0 Q 16 18 0 0 Z" fill={c("#435650", "#62b765")} />
            <Flor x={v.x} y={v.y} r={i % 2 ? 19 : 24} cor={i % 3 ? "#ff6f91" : "#ffffff"} s={interpolate(f, [ABRE + 24 + i * 6, ABRE + 44 + i * 6], [0, 1], calma)} />
          </g>
        ))}
        {boneco}
        {/* toc toc */}
        {batida > 0 && f < 330 ? (
          <g stroke="#ffe9b8" strokeWidth={7} strokeLinecap="round" opacity={batida} transform="translate(592 1366)">
            <path d="M 4 -34 L 16 -58 M 26 -18 L 52 -30 M 26 8 L 52 18" />
          </g>
        ) : null}
        {/* borboletas */}
        {[0, 1].map((i) => {
          const t = interpolate(f, [420 + i * 30, 590 + i * 30], [0, 1], trava);
          if (t <= 0) return null;
          const a = Math.abs(Math.sin(f / 2.6 + i));
          return (
            <g key={i} transform={`translate(${PX + 160 - (260 + i * 130) * t} ${1340 - 160 * t + Math.sin(f / 9 + i * 2) * 26}) rotate(${-14 + i * 24})`}>
              <path d={`M 0 0 C ${-34 * a} -30 ${-38 * a} 10 0 6 C ${38 * a} 10 ${34 * a} -30 0 0 Z`} fill={i ? "#ff8a4f" : "#4f8fe0"} />
              <path d="M 0 -6 V 10" stroke="#23304a" strokeWidth={4} strokeLinecap="round" />
            </g>
          );
        })}
      </g>
    </svg>
  );
};

export const PalavraPorta: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#29313f" }}>
    <Audio src={staticFile("palavra-porta.wav")} />
    <Cenario />
    <AbsoluteFill style={{ backgroundImage: `url(${staticFile("grao.png")})`, opacity: 0.045 }} />
    <Sequence durationInFrames={94}>
      <Texto linhas={["Cansou", "de pedir?"]} dura={94} tamanho={148} claro modo="peso" />
    </Sequence>
    <Sequence from={96} durationInFrames={240}>
      <Versiculo dura={240} tamanho={106} tamanhoResto={80} grande={["“Peçam, e será", "dado; busquem,", "e encontrarão;"]} resto={["batam, e a porta", "será aberta.”"]} fonte="Mateus 7:7" quandoFonte={122} />
    </Sequence>
    <Sequence from={344} durationInFrames={104}>
      <Texto linhas={["Continue", "batendo."]} dura={104} tamanho={146} passo={7} claro />
    </Sequence>
    <Sequence from={466}>
      <Texto linhas={["Deus ouve", "cada oração."]} dura={134} tamanho={130} passo={7} fica />
    </Sequence>
  </AbsoluteFill>
);
