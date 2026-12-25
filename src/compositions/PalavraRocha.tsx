import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Boneco, calma, mix, passos } from "./BonecoPalavra";
import { Texto, Versiculo, trava } from "./PalavraAmanha";
import { Cabeca, Tronco, mistura } from "./PersonagemPalavra";

// Story bíblico (Mateus 7:25): a mesma tempestade cai sobre duas casas. A da
// areia vai embora com a água; a da rocha fica.

const TOPO = 1370; // topo da rocha
const PASSA = 350; // a chuva para

const onda = (y: number, f: number, amp: number, passo: number, vel: number) => {
  let d = `M -200 2300 V ${y}`;
  for (let x = -200; x <= 1300; x += 25) d += ` L ${x} ${y + Math.sin(x / passo + f / vel) * amp}`;
  return `${d} V 2300 Z`;
};

const Cenario: React.FC = () => {
  const f = useCurrentFrame();
  const l = interpolate(f, [PASSA - 10, 460], [0, 1], calma);
  const c = (a: string, b: string) => mistura(l, a, b);
  const raio = interpolate(f, [196, 199, 212], [0, 0.45, 0], trava);
  const chuva = interpolate(f, [0, PASSA - 20, PASSA + 24], [1, 1, 0], trava);
  const nivel = interpolate(f, [0, 90, 290, PASSA, 480], [1660, 1640, 1500, 1500, 1690], calma);
  const amp = 7 + 13 * (1 - l);
  const tomba = interpolate(f, [190, 262, 312], [0, 5, 27], { ...trava, easing: (t) => t * t });
  const some = interpolate(f, [262, 344], [0, 660], { ...trava, easing: (t) => t * t });
  const treme = f > 150 && f < 330 ? Math.sin(f * 1.3) * 1.6 : 0;
  const zoom = interpolate(f, [0, 94, 150, 460, 560, 600], [1.04, 1.07, 1, 1, 1.13, 1.16], calma);

  // ele: na janela até a chuva passar, depois sai pela porta
  const sai = interpolate(f, [420, 474], [0, 1], calma);
  const xA = 388 + 136 * sai;
  const humorJ = interpolate(f, [0, 100, 250, PASSA], [0.02, 0.1, 0.45, 0.65], trava);
  const acena = interpolate(f, [486, 506], [0, 1], calma);

  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
      <defs>
        <linearGradient id="ceuR" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c("#1d2730", "#1a639f")} />
          <stop offset="0.45" stopColor={c("#38454f", "#3d87b8")} />
          <stop offset="0.72" stopColor={c("#4a5a66", "#ffe3b8")} />
        </linearGradient>
        <radialGradient id="janelaLuz">
          <stop offset="0" stopColor="#ffc867" stopOpacity={0.5} />
          <stop offset="1" stopColor="#ffc867" stopOpacity={0} />
        </radialGradient>
        <clipPath id="vidro">
          <rect x={196} y={1202} width={124} height={96} rx={8} />
        </clipPath>
      </defs>
      <rect width={1080} height={1920} fill="url(#ceuR)" />
      <g transform={`translate(360 1500) scale(${zoom}) translate(-360 -1500)`}>
        <circle cx={860} cy={1260 - 130 * l} r={92} fill="#fff3c9" opacity={l} />
        {/* nuvens de chuva, longe do texto */}
        <g opacity={1 - l} transform={`translate(${f * 0.25} 0)`}>
          <path d="M 560 1090 Q 540 1030 610 1026 Q 640 966 720 990 Q 780 946 840 996 Q 930 980 940 1046 Q 990 1060 970 1096 Z" fill="#364350" />
          <path d="M -120 1050 Q -130 990 -60 990 Q -20 940 50 966 Q 130 960 130 1016 Q 176 1030 158 1056 Z" fill="#303c48" />
        </g>
        <path d="M -200 1700 V 1480 Q 60 1410 300 1470 T 760 1460 T 1300 1480 V 1700 Z" fill={c("#33424d", "#7fb8a4")} />

        {/* areia e a casa bonita sem base */}
        <path d={`M 560 ${2000 + some * 0.4} Q 640 ${1520 + some * 0.5} 830 ${1470 + some * 0.5} Q 1010 ${1510 + some * 0.5} 1140 ${2000 + some * 0.4} Z`} fill={c("#8d7c5c", "#ecc987")} />
        <g transform={`translate(${830 + treme * 1.5 + some * 0.12} ${1484 + some}) rotate(${tomba})`}>
          <rect x={-120} y={-250} width={240} height={250} fill="#a9b6bd" />
          <rect x={60} y={-250} width={60} height={250} fill="#8f9da6" />
          <path d="M -146 -246 L 0 -346 L 146 -246 Z" fill="#6a4c5e" />
          <rect x={-10} y={-90} width={56} height={90} rx={4} fill="#584051" />
          {[[-92, -210], [-16, -210], [-92, -100]].map(([x, y]) => (
            <g key={`${x}${y}`}>
              <rect x={x} y={y} width={50} height={54} rx={4} fill="#3b4b57" />
              <path d={`M ${x + 25} ${y} v 54 M ${x} ${y + 27} h 50`} stroke="#d6dee2" strokeWidth={5} />
            </g>
          ))}
          <path
            d="M -116 -4 L -84 -58 L -100 -96 L -62 -140 M 100 -10 L 78 -66 L 92 -108"
            stroke="#4d3a48"
            strokeWidth={5}
            strokeLinejoin="round"
            fill="none"
            strokeDasharray={260}
            strokeDashoffset={interpolate(f, [196, 256], [260, 0], trava)}
          />
        </g>

        {/* água de trás */}
        <path d={onda(nivel - 16, f, amp, 62, 9)} fill={c("#3f5a68", "#5db7c9")} />

        {/* rocha */}
        <path d={`M -200 ${TOPO + 10} L 40 ${TOPO} L 330 ${TOPO - 4} L 566 ${TOPO + 4} L 604 1450 L 588 1540 L 636 1660 L 620 1790 L 690 2200 H -200 Z`} fill={c("#454f59", "#8b7a78")} />
        <path d={`M 566 ${TOPO + 4} L 604 1450 L 588 1540 L 636 1660 L 620 1790 L 690 2200 H 560 L 530 1800 L 548 1670 L 500 1550 L 516 1450 L 480 ${TOPO + 2} Z`} fill={c("#363f49", "#6f605f")} />
        <path d="M 60 1450 L 150 1480 L 190 1560 M 330 1420 L 300 1500 L 380 1570 L 360 1660 M 90 1650 L 200 1700" stroke={c("#363f49", "#6f605f")} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d={`M -200 ${TOPO - 4} L 40 ${TOPO - 12} L 330 ${TOPO - 16} L 574 ${TOPO - 8} Q 570 ${TOPO + 18} 530 ${TOPO + 12} T 420 ${TOPO + 14} T 300 ${TOPO + 10} T 160 ${TOPO + 14} T -200 ${TOPO + 18} Z`} fill={c("#4c6458", "#6cae6b")} />

        {/* casa simples na rocha */}
        <rect x={418} y={1040} width={36} height={84} fill={c("#6d4a44", "#a85f4a")} />
        <rect x={132} y={1158} width={336} height={TOPO - 1166} fill={c("#8c7a6b", "#f6e6c8")} />
        <path d="M 96 1166 L 300 1020 L 504 1166 Z" fill={c("#7d3c35", "#cf5b43")} />
        <path d="M 96 1166 H 504" stroke={c("#632d29", "#ab4533")} strokeWidth={14} strokeLinecap="round" />
        <circle cx={258} cy={1250} r={210} fill="url(#janelaLuz)" opacity={1 - 0.7 * l} />
        <rect x={188} y={1194} width={140} height={112} rx={12} fill={c("#5a3b31", "#9a5a3c")} />
        <rect x={196} y={1202} width={124} height={96} rx={8} fill={c("#ffcb6b", "#ffe0a0")} />
        <g clipPath="url(#vidro)">
          {f < 412 ? (
            <g transform="translate(248 1354) scale(0.95)">
              <g transform="translate(-2 -106)">
                <Cabeca f={f} humor={humorJ} noite={0} giro={interpolate(f, [0, 150, 220], [8, 4, -4], calma)} fechado={f > 268 && f < 330} />
              </g>
              <g transform="translate(0 8)">
                <Tronco cor="#3c8f7f" luz="#6cc0a9" />
              </g>
            </g>
          ) : null}
        </g>
        <rect x={180} y={1300} width={156} height={12} rx={6} fill={c("#6d4a3c", "#b9714b")} />
        {/* porta */}
        <rect x={352} y={1206} width={84} height={TOPO - 1220} rx={6} fill={sai > 0 || f > 408 ? "#5a3426" : c("#5a3b31", "#9a5a3c")} />
        <path
          d={`M 352 1206 L ${436 - 62 * interpolate(f, [404, 420], [0, 1], calma)} ${1206 + 12 * interpolate(f, [404, 420], [0, 1], calma)} V ${TOPO - 14 + 10 * interpolate(f, [404, 420], [0, 1], calma)} L 352 ${TOPO - 14} Z`}
          fill={c("#6d4a3c", "#b9714b")}
        />

        {f >= 414 ? (
          <Boneco
            x={xA}
            y={TOPO - 8}
            esc={1.0 + 0.12 * sai}
            pes={passos(136 * sai, 1.06, interpolate(f, [418, 426, 466, 478], [9, 26, 26, 8], trava))}
            inclina={1}
            mao={{ x: 12, y: 14 }}
            maoFundo={mix(acena, { x: 20, y: 12 }, { x: 58 + Math.sin(f / 5) * 7, y: -116 })}
            dobraFundo={1 - 1.6 * acena}
            calca={["#3b3a5c", "#53527e"]}
            sapato={["#3c2720", "#5b3a2d"]}
            roupa={{ cor: "#3c8f7f", luz: "#6cc0a9", manga: "#2f7568", mangaFundo: "#265e54" }}
            cabeca={{ f, humor: 1, noite: 0, giro: interpolate(f, [470, 500], [0, -8], calma), fechado: f > 540 }}
          />
        ) : null}

        {/* água da frente */}
        <path d={onda(nivel + 26, f + 40, amp, 74, -10)} fill={c("#2f4754", "#3a9db8")} />
        <path d={onda(nivel + 96, f + 90, amp * 0.8, 90, 13)} fill={c("#263b47", "#2c86a5")} />
        {/* chuva */}
        <g stroke="#b9cbd6" strokeWidth={4} strokeLinecap="round" opacity={0.42 * chuva}>
          {Array.from({ length: 70 }, (_, i) => {
            const v = 34 + (i % 5) * 5;
            const y = ((i * 397 + f * v) % 1500) + 700;
            const x = ((i * 211) % 1300) - 60 - (y - 700) * 0.18 + 160;
            return <path key={i} d={`M ${x} ${y} l -9 50`} opacity={Math.min(1, (y - 700) / 400)} />;
          })}
        </g>
      </g>
      <rect width={1080} height={1920} fill="#dfe9f2" opacity={raio} />
    </svg>
  );
};

export const PalavraRocha: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#1d2730" }}>
    <Audio src={staticFile("palavra-rocha.wav")} />
    <Cenario />
    <AbsoluteFill style={{ backgroundImage: `url(${staticFile("grao.png")})`, opacity: 0.045 }} />
    <Sequence durationInFrames={94}>
      <Texto linhas={["A tempestade", "chega", "para todos."]} dura={94} tamanho={128} claro modo="peso" />
    </Sequence>
    <Sequence from={96} durationInFrames={246}>
      <Versiculo dura={246} tamanho={118} grande={["“...ela não caiu,", "porque tinha", "seus alicerces", "na rocha.”"]} resto={[]} fonte="Mateus 7:25" quandoFonte={96} />
    </Sequence>
    <Sequence from={348} durationInFrames={112}>
      <Texto linhas={["O que muda", "é a base."]} dura={112} tamanho={136} passo={6} claro />
    </Sequence>
    <Sequence from={466}>
      <Texto linhas={["Construa", "sua vida", "em Deus."]} dura={134} tamanho={138} passo={6} claro fica />
    </Sequence>
  </AbsoluteFill>
);
