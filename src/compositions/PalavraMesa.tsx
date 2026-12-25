import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Boneco, calma, mix } from "./BonecoPalavra";
import { Texto, Versiculo, trava } from "./PalavraAmanha";
import { mistura } from "./PersonagemPalavra";

// Story bíblico (Josué 24:15): cada um no seu celular na hora da janta. Os
// celulares vão para o cesto, a luz acende e a família ora junta.

const MESA = 1490;

type Gente = {
  x: number;
  esc: number;
  lado: number;
  cab: { penteado?: "coque" | "curto"; corCabelo?: string };
  roupa: [string, string, string, string];
  solta: number;
  k: number;
};
const FAMILIA: Gente[] = [
  { x: 176, esc: 1.42, lado: 1, cab: {}, roupa: ["#2f8f86", "#6cc2b6", "#23716c", "#1c5c59"], solta: 340, k: 0 },
  { x: 372, esc: 1.05, lado: 1, cab: { penteado: "curto", corCabelo: "#6b3d29" }, roupa: ["#ffb52e", "#ffd877", "#dd911a", "#bb7610"], solta: 366, k: 30 },
  { x: 712, esc: 1.3, lado: -1, cab: { penteado: "curto", corCabelo: "#d9d9e0" }, roupa: ["#5b6fb5", "#8fa1dc", "#46578f", "#38477a"], solta: 378, k: 60 },
  { x: 914, esc: 1.36, lado: -1, cab: { penteado: "coque" }, roupa: ["#e0567a", "#ff93ab", "#b93f61", "#9b3150"], solta: 354, k: 80 },
];

const Cenario: React.FC = () => {
  const f = useCurrentFrame();
  const l = interpolate(f, [180, 340, 436, 484], [0, 0.2, 0.42, 1], trava);
  const c = (a: string, b: string) => mistura(l, a, b);
  const zoom = interpolate(f, [0, 94, 150, 480, 590], [1.06, 1.09, 1, 1, 1.05], calma);
  const balanca = Math.sin(f / 34) * 1.2;

  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
      <defs>
        <linearGradient id="parMe" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c("#262a3b", "#ffc27a")} />
          <stop offset="0.8" stopColor={c("#3c4258", "#ffe2b0")} />
        </linearGradient>
        <radialGradient id="luzMe">
          <stop offset="0" stopColor="#fff4cc" stopOpacity={0.95} />
          <stop offset="1" stopColor="#fff4cc" stopOpacity={0} />
        </radialGradient>
        <radialGradient id="telaMe">
          <stop offset="0" stopColor="#b9d8ff" stopOpacity={0.75} />
          <stop offset="1" stopColor="#b9d8ff" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#parMe)" />
      <g transform={`translate(540 ${MESA}) scale(${zoom}) translate(-540 ${-MESA})`}>
        {/* janela e quadros */}
        <g transform="translate(836 1066)">
          <rect x={-92} y={-86} width={184} height={176} rx={10} fill={c("#565d76", "#fff8ea")} />
          <rect x={-76} y={-70} width={152} height={144} rx={4} fill={c("#171b2c", "#36507f")} />
          {[[-46, -36], [20, -48], [48, 6], [-20, 20], [-56, 42]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3.4} fill="#fff6d2" />)}
          <path d="M 0 -70 V 74 M -76 2 H 76" stroke={c("#565d76", "#fff8ea")} strokeWidth={8} />
        </g>
        <g transform="translate(214 1070)">
          <rect x={-70} y={-58} width={140} height={116} rx={8} fill={c("#565d76", "#c4693c")} />
          <rect x={-56} y={-44} width={112} height={88} fill={c("#3f465d", "#fff3d8")} />
          <path d="M -30 36 V 4 L 0 -24 L 30 4 V 36 Z" fill={c("#565d76", "#f0645a")} />
          <path d="M 0 30 C -14 20 -12 8 -5 9 Q 0 10 0 14 Q 0 10 5 9 C 12 8 14 20 0 30 Z" fill={c("#3f465d", "#fff3d8")} />
        </g>
        {/* luminária */}
        <circle cx={540} cy={1290} r={470} fill="url(#luzMe)" opacity={0.12 + 0.75 * l} />
        <g transform={`translate(540 900) rotate(${balanca})`}>
          <path d="M 0 -80 V 150" stroke={c("#5a6078", "#8a5236")} strokeWidth={7} />
          <circle cx={0} cy={214} r={26} fill={c("#8a8470", "#fffbe2")} />
          <path d="M -86 212 Q -70 142 0 140 Q 70 142 86 212 Z" fill={c("#6b4a50", "#e8505b")} />
        </g>

        {FAMILIA.map((g, i) => {
          const larga = interpolate(f, [g.solta, g.solta + 26], [0, 1], calma);
          const baixa = interpolate(f, [g.solta + 20, g.solta + 40], [0, 1], calma);
          const ora = interpolate(f, [424, 446], [0, 1], calma);
          const fim = interpolate(f, [520, 540], [0, 1], calma);
          const y = MESA + (i === 1 ? -26 : 0) + 67 * g.esc;
          const inc = 8 - 5 * larga + 4 * ora - 5 * fim + Math.sin(f / 22 + i) * 0.6;
          const segura = { x: 50, y: -50 };
          const mao = mix(ora, mix(baixa, mix(larga, segura, { x: 76, y: -52 }), { x: 36, y: -34 }), { x: 42, y: -52 });
          const a = (inc * Math.PI) / 180;
          const oy = y - 7 * g.esc - 60 * g.esc;
          const P = (p: { x: number; y: number }) => ({ x: g.x + g.lado * g.esc * (p.x * Math.cos(a) - p.y * Math.sin(a)), y: oy + g.esc * (p.x * Math.sin(a) + p.y * Math.cos(a)) });
          const tel = P({ x: segura.x + 8, y: segura.y - 14 });
          const voa = interpolate(f, [g.solta + 10, g.solta + 34], [0, 1], calma);
          const alvo = { x: 540 + (i - 1.5) * 24, y: MESA - 58 };
          const t = { x: tel.x + (alvo.x - tel.x) * voa, y: tel.y + (alvo.y - tel.y) * voa - Math.sin(voa * Math.PI) * 90 };
          const rosto = P({ x: 14, y: -112 });
          return (
            <g key={i}>
              <Boneco
                x={g.x}
                y={y}
                esc={g.esc}
                lado={g.lado}
                hy={-60}
                pes={[{ x: 20, y: 0 }, { x: 4, y: 0 }]}
                inclina={inc}
                mao={mao}
                maoFundo={{ x: mao.x + 7, y: mao.y - 2 }}
                calca={["#33405e", "#4a5c84"]}
                sapato={["#3a2420", "#64402f"]}
                roupa={{ cor: c(mistura(0.45, g.roupa[0], "#3c4258"), g.roupa[0]), luz: c(mistura(0.45, g.roupa[1], "#3c4258"), g.roupa[1]), manga: c(mistura(0.45, g.roupa[2], "#3c4258"), g.roupa[2]), mangaFundo: c(mistura(0.45, g.roupa[3], "#3c4258"), g.roupa[3]) }}
                cabeca={{
                  ...g.cab,
                  f: f + g.k,
                  humor: interpolate(f, [0, 200, g.solta, g.solta + 40, 470], [0.16, 0.2, 0.4, 0.95, 1], trava),
                  noite: 0.45 * (1 - l),
                  giro: 16 - 18 * larga + 16 * ora - 18 * fim,
                  olharY: larga < 0.5 ? 2 : 0,
                  fechado: f > 436 && f < 526,
                }}
              />
              <circle cx={rosto.x + g.lado * 20} cy={rosto.y + 20} r={92} fill="url(#telaMe)" opacity={(1 - voa) * (1 - l) * (0.6 + 0.08 * Math.sin(f / 4 + i * 2))} />
              <g transform={`translate(${t.x} ${t.y}) rotate(${g.lado * (-14 + 30 * voa)})`}>
                <rect x={-15} y={-27} width={30} height={54} rx={6} fill="#1d2233" />
                <rect x={-11} y={-22} width={22} height={44} rx={3} fill={mistura(voa, "#cfe4ff", "#39415a")} />
              </g>
            </g>
          );
        })}

        {/* cesto na frente dos celulares */}
        <g transform={`translate(540 ${MESA + 4})`}>
          <path d="M -78 -66 H 78 L 62 0 H -62 Z" fill={c("#6a5442", "#c98a4b")} />
          <path d="M -74 -46 H 74 M -69 -24 H 69 M -40 -66 L -32 0 M 0 -66 V 0 M 40 -66 L 32 0" stroke={c("#54422f", "#a86c34")} strokeWidth={5} />
          <rect x={-84} y={-74} width={168} height={15} rx={7} fill={c("#7f6650", "#e0a869")} />
        </g>
        {/* mesa */}
        <rect x={40} y={MESA} width={1000} height={40} rx={14} fill={c("#6a5248", "#b8683e")} />
        <path d={`M 66 ${MESA + 36} H 1014 V ${MESA + 170} ${Array.from({ length: 12 }, () => "q -39.5 40 -79 0").join(" ")} Z`} fill={c("#6d7288", "#fffaf0")} />
        <path d={`M 66 ${MESA + 96} H 1014`} stroke={c("#5b6078", "#f0645a")} strokeWidth={14} strokeDasharray="38 26" />
        <path d={`M 130 ${MESA + 180} V 2000 M 950 ${MESA + 180} V 2000`} stroke={c("#4b3a34", "#8a4f30")} strokeWidth={34} />
        <rect x={-300} y={1800} width={1800} height={600} fill={c("#22263a", "#e59a5a")} />
        <path d={`M 130 1700 V 1850 M 950 1700 V 1850`} stroke={c("#4b3a34", "#8a4f30")} strokeWidth={34} strokeLinecap="round" />
        {/* pratos */}
        {[176, 356, 730, 906].map((x, i) => (
          <g key={x} transform={`translate(${x + (i < 2 ? 58 : -58)} ${MESA}) scale(0.78)`}>
            <path d="M -46 -12 Q -30 -44 0 -44 Q 30 -44 46 -12 Z" fill={c("#7c6a4c", ["#ffd45e", "#f58a4b", "#7cc36a", "#ffd45e"][i])} />
            <path d="M -60 -14 H 60 Q 48 6 26 6 H -26 Q -48 6 -60 -14 Z" fill={c("#9196aa", "#ffffff")} />
            {[-12, 12].map((dx, j) => {
              const v = Math.sin(f / 10 + i + j * 2) * 8;
              return <path key={dx} d={`M ${dx} -52 q ${v} -18 0 -34 t 0 -10`} stroke="#fff" strokeWidth={5} strokeLinecap="round" fill="none" opacity={0.4 * interpolate(l, [0.3, 1], [0, 1], trava)} />;
            })}
          </g>
        ))}
      </g>
    </svg>
  );
};

export const PalavraMesa: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#262a3b" }}>
    <Audio src={staticFile("palavra-mesa.wav")} />
    <Cenario />
    <AbsoluteFill style={{ backgroundImage: `url(${staticFile("grao.png")})`, opacity: 0.045 }} />
    <Sequence durationInFrames={94}>
      <Texto linhas={["Perto,", "mas distantes?"]} dura={94} tamanho={120} claro modo="peso" />
    </Sequence>
    <Sequence from={96} durationInFrames={230}>
      <Versiculo dura={230} tamanho={114} grande={["“...eu e a minha", "família", "serviremos", "ao Senhor.”"]} resto={[]} fonte="Josué 24:15" quandoFonte={82} />
    </Sequence>
    <Sequence from={336} durationInFrames={112}>
      <Texto linhas={["Largue a tela.", "Olhe pra eles."]} dura={112} tamanho={122} passo={7} claro />
    </Sequence>
    <Sequence from={464}>
      <Texto linhas={["Família que ora", "fica junta."]} dura={136} tamanho={114} passo={7} fica />
    </Sequence>
  </AbsoluteFill>
);
