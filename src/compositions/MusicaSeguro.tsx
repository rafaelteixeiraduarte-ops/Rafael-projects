import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { ComponentProps } from "react";
import { Boneco, calma, mix, passos, salto } from "./BonecoPalavra";
import { Texto, trava } from "./PalavraAmanha";
import { Cabeca, mistura } from "./PersonagemPalavra";

// Vídeo para a música "Eu Te Seguro" (Panda), 30 s, sem tema bíblico e sem usar a
// letra. Noite de chuva, ela triste na varanda. Ele chega de caminhonete, põe o
// chapéu nela e abraça. A chuva passa, as luzes acendem e os dois dançam.

const CHAO = 1600;
const PE = CHAO + 36;
const ESC = 1.4;
const DESCE = 296;
const CHAPEU = 436;
const ABRACO = 532;
const MAOS = 672;
const TX = 300;

type Pose = { x: number; y: number; esc: number; lado: number; gira: number; hy: number; inclina: number; giro: number };
// Ponto da cabeça do boneco, já na tela, para o chapéu acompanhar.
const topo = (p: Pose) => {
  const roda = (x: number, y: number, g: number) => {
    const a = (g * Math.PI) / 180;
    return { x: x * Math.cos(a) - y * Math.sin(a), y: x * Math.sin(a) + y * Math.cos(a) };
  };
  let q = roda(3, -31, p.giro);
  q = roda(q.x - 2, q.y - 116, p.inclina);
  q = roda(q.x, q.y, p.gira);
  return { x: p.x + q.x * p.esc * p.lado, y: p.y + (q.y + p.hy - 7) * p.esc, g: (p.giro + p.inclina + p.gira) * Math.sign(p.lado || 1), l: p.lado };
};

const Chapeu: React.FC<{ x: number; y: number; g: number; l: number; e?: number }> = ({ x, y, g, l, e = ESC }) => (
  <g transform={`translate(${x} ${y}) rotate(${g}) scale(${e * l} ${e})`}>
    <path d="M -34 2 C -34 -34 -26 -48 -12 -44 Q 0 -36 12 -45 C 28 -48 34 -30 35 2 Z" fill="#b98148" />
    <path d="M 12 -45 C 28 -48 34 -30 35 2 L 16 2 Q 20 -24 12 -45 Z" fill="#9a6736" />
    <path d="M -34 -8 Q 0 2 35 -8 V 4 H -34 Z" fill="#4a2c1c" />
    <path d="M -62 -8 Q -40 8 0 7 Q 42 8 64 -10 Q 60 14 0 16 Q -56 14 -62 -8 Z" fill="#cf9558" />
  </g>
);

const Caminhonete: React.FC<{ gira: number; farol: number; l: number; children?: React.ReactNode }> = ({ gira, farol, l, children }) => {
  const c = (a: string, b: string) => mistura(l, a, b);
  return (
    <g>
      <path d="M -40 -122 L -20 -216 Q -16 -232 2 -232 H 78 Q 94 -232 100 -218 L 128 -122 Z" fill={c("#8d3a32", "#d9503f")} />
      <path d="M -20 -126 L -4 -206 H 76 L 104 -126 Z" fill={c("#3c4f66", "#ffd9a0")} />
      <clipPath id="vidroMs"><path d="M -20 -126 L -4 -206 H 76 L 104 -126 Z" /></clipPath>
      <g clipPath="url(#vidroMs)">{children}</g>
      <path d="M -248 -128 H 128 Q 214 -124 232 -92 V -42 H -248 Z" fill={c("#a5443a", "#ea6350")} />
      <path d="M -248 -82 H 232 V -66 H -248 Z" fill={c("#d9c9b4", "#fff2dc")} />
      <path d="M -248 -136 H -46 V -120 H -248 Z" fill={c("#7a3029", "#c24535")} />
      <path d="M -42 -124 V -46 M 112 -124 V -46" stroke={c("#7a3029", "#c24535")} strokeWidth={5} />
      <rect x={70} y={-108} width={26} height={8} rx={4} fill={c("#d9c9b4", "#fff2dc")} />
      <rect x={-262} y={-54} width={510} height={16} rx={8} fill={c("#8b8f98", "#d8d4cc")} />
      <ellipse cx={226} cy={-88} rx={10} ry={17} fill={mistura(farol, "#8b8f98", "#fff3c4")} />
      <rect x={-252} y={-112} width={10} height={24} rx={4} fill="#ff5a48" />
      {[-158, 150].map((x) => (
        <g key={x}>
          <path d={`M ${x - 62} -40 A 62 62 0 0 1 ${x + 62} -40 Z`} fill="#241a20" />
          <g transform={`translate(${x} -34) rotate(${gira})`}>
            <circle r={48} fill="#1a1418" /><circle r={24} fill="#d8d4cc" /><circle r={9} fill="#6b6870" />
            {[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={Math.cos((a * Math.PI) / 180) * 16} cy={Math.sin((a * Math.PI) / 180) * 16} r={3} fill="#6b6870" />)}
          </g>
        </g>
      ))}
    </g>
  );
};

const FIO = Array.from({ length: 13 }, (_, i) => {
  const t = (i + 0.5) / 13;
  return { x: 590 + 480 * t, y: 1130 + 24 * t + 330 * t * (1 - t) * 0.62 };
});

const Cenario: React.FC = () => {
  const f = useCurrentFrame();
  const l = interpolate(f, [ABRACO - 20, ABRACO + 60, 700], [0, 0.7, 1], trava);
  const c = (a: string, b: string) => mistura(l, a, b);
  const chuva = interpolate(f, [ABRACO - 40, ABRACO + 24], [1, 0], trava);
  const zoom = interpolate(f, [0, 140, 200, 300, 430, 520, 590, 660, 760, 900], [1.3, 1.36, 1, 1, 1.24, 1.34, 1.34, 1.08, 1.08, 1.14], calma);
  const foco = interpolate(f, [0, 140, 200, 300, 430, 760], [960, 960, 610, 610, 905, 870], calma);

  // caminhonete
  const vem = interpolate(f, [150, 262], [0, 1], { ...trava, easing: (t) => 1 - (1 - t) ** 2.4 });
  const tx = -560 + (TX + 560) * vem;
  const farol = interpolate(f, [268, 290, ABRACO + 20, ABRACO + 50], [1, 0.75, 0.75, 0.15], trava);
  const sacode = Math.sin(f * 1.1) * 2.2 * (f > 150 && f < 288 ? 1 : 0);

  // ele
  const anda = interpolate(f, [DESCE + 10, 426], [0, 1], trava);
  const xEle = 352 + 494 * anda;
  const andando = interpolate(f, [DESCE + 8, DESCE + 18, 416, 430], [0, 1, 1, 0], trava);
  const bal = Math.sin(((xEle - 352) / (4 * 28 * ESC)) * 2 * Math.PI) * 24 * andando;
  const abraca = interpolate(f, [ABRACO - 22, ABRACO + 6], [0, 1], calma) * interpolate(f, [MAOS - 22, MAOS, MAOS + 62, MAOS + 88], [1, 0, 0, 1], calma);
  const danca = interpolate(f, [ABRACO + 30, ABRACO + 70], [0, 1], trava);
  const ritmo = Math.sin(((f - ABRACO) / 40) * Math.PI);
  const nana = ritmo * 3.4 * danca;
  const lateral = ritmo * 13 * danca;
  const passinho = (s: number) => ({ y: -9 * danca * Math.max(0, s * Math.cos(((f - ABRACO) / 40) * Math.PI)) });
  const tira = interpolate(f, [CHAPEU - 14, CHAPEU, CHAPEU + 30, CHAPEU + 44], [0, 1, 1, 0], calma);
  const maos = interpolate(f, [MAOS - 22, MAOS, MAOS + 62, MAOS + 88], [0, 1, 1, 0], calma);

  // ela
  const levanta = interpolate(f, [CHAPEU + 46, CHAPEU + 78], [0, 1], calma);
  const chora = interpolate(f, [0, 380, CHAPEU + 20], [0.9, 0.9, 0], trava);

  const pEle: Pose = {
    x: xEle + lateral - 30 * abraca - 46 * maos, y: PE + 150 * interpolate(f, [DESCE, DESCE + 14], [1, 0], calma), esc: ESC * 1.04, lado: 1, gira: nana, hy: -107,
    inclina: interpolate(f, [DESCE, 416, CHAPEU, CHAPEU + 34, ABRACO, ABRACO + 10], [4, 4, 13, 13, 6, 6], calma) - 4 * maos,
    giro: interpolate(f, [416, CHAPEU, CHAPEU + 34, ABRACO - 10, ABRACO + 10], [-2, 10, 6, 0, 2], calma) - 3 * maos,
  };
  const pEla: Pose = {
    x: 1010 - 68 * levanta + lateral + 12 * abraca + 24 * maos, y: PE, esc: ESC * 0.9, lado: -1, gira: nana * -1, hy: -62 - 45 * levanta,
    inclina: interpolate(f, [0, 330, 400, CHAPEU + 46, CHAPEU + 78, ABRACO + 6], [21, 21, 9, 4, 2, 7], calma) - 6 * maos,
    giro: interpolate(f, [0, 200, 224, 330, 372, CHAPEU, CHAPEU + 40, ABRACO, ABRACO + 14], [20, 20, 8, 12, -16, -20, -14, -4, 9], calma) - 4 * maos,
  };
  const tEle = topo(pEle);
  const tEla = topo(pEla);
  const passa = interpolate(f, [CHAPEU, CHAPEU + 30], [0, 1], calma);
  const chapeu = passa <= 0 ? tEle : passa >= 1 ? tEla : {
    x: tEle.x + (tEla.x - tEle.x) * passa,
    y: tEle.y + (tEla.y - tEle.y) * passa - Math.sin(passa * Math.PI) * 62,
    g: tEle.g + (tEla.g - tEle.g) * passa,
    l: 1,
  };
  const maoChapeu = { x: 64 + 6 * passa, y: -112 + 6 * passa };

  const ele: ComponentProps<typeof Boneco> = {
    ...pEle,
    pes: andando > 0 ? passos(xEle - 352, ESC, 9 + 18 * andando) : [{ x: 11, ...passinho(1) }, { x: -13, ...passinho(-1) }],
    mao: mix(abraca, mix(maos, mix(tira, { x: 14 + bal, y: 13 - Math.abs(bal) * 0.3 }, maoChapeu), { x: 60, y: -26 + 9 * ritmo }), { x: 76, y: -40 }),
    maoFundo: mix(abraca, mix(maos, { x: 20 - bal, y: 12 - Math.abs(bal) * 0.3 }, { x: 64, y: -38 - 9 * ritmo }), { x: 72, y: -60 }),
    calca: ["#2c3c5c", "#40557e"],
    sapato: ["#4a2c1c", "#6b4228"],
    roupa: { cor: "url(#xadrezMs)", luz: "url(#xadrezLuzMs)", manga: "url(#xadrezMs)", mangaFundo: "#5e1f24" },
    cabeca: { f, humor: interpolate(f, [DESCE, CHAPEU, CHAPEU + 30, ABRACO], [0.42, 0.5, 0.85, 1], trava), noite: 0.22 * (1 - l), giro: pEle.giro, fechado: f > ABRACO + 6 && maos < 0.4 },
  };
  const ela: ComponentProps<typeof Boneco> = {
    ...pEla,
    pes: [mix(levanta, { x: 50, y: 0 }, { x: 11, ...passinho(-1) }), mix(levanta, { x: 36, y: 0 }, { x: -12, ...passinho(1) })],
    mao: mix(abraca, mix(maos, mix(levanta, { x: 46, y: -14 }, { x: 14, y: 12 }), { x: 60, y: -28 - 9 * ritmo }), { x: 74, y: -46 }),
    maoFundo: mix(abraca, mix(maos, mix(levanta, { x: 50, y: -20 }, { x: 20, y: 12 }), { x: 64, y: -40 + 9 * ritmo }), { x: 70, y: -64 }),
    calca: ["#4b4358", "#655b76"],
    sapato: ["#d8cfc4", "#fff7ec"],
    roupa: { cor: c("#6f8f96", "#7cc4bd"), luz: c("#8eabb0", "#abe3d8"), manga: c("#5f7d84", "#62aaa4"), mangaFundo: c("#4e6a71", "#4d908b") },
    cabeca: { f: f + 21, humor: interpolate(f, [0, 380, CHAPEU + 10, CHAPEU + 44, ABRACO], [0, 0.05, 0.3, 0.75, 1], trava), noite: 0.25 * (1 - l), penteado: "coque", tomPele: "moreno", giro: pEla.giro, lagrima: chora, olharY: f > 372 && f < CHAPEU + 40 ? -1.5 : 0, fechado: f > ABRACO + 6 && (f < MAOS - 14 || f > MAOS + 74) },
  };

  const elaDesenho = (
    <>
      <Boneco {...ela} />
      {passa >= 1 ? <Chapeu {...chapeu} e={ESC * 0.86} /> : null}
    </>
  );

  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
      <defs>
        <linearGradient id="ceuMs" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c("#0e1a26", "#1b2452")} />
          <stop offset="0.45" stopColor={c("#1a2c3c", "#6b3f6a")} />
          <stop offset="0.8" stopColor={c("#2b4152", "#ff9d5c")} />
        </linearGradient>
        <linearGradient id="feixeMs" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff0b8" stopOpacity={0.6} />
          <stop offset="1" stopColor="#fff0b8" stopOpacity={0} />
        </linearGradient>
        <radialGradient id="lampMs">
          <stop offset="0" stopColor="#ffd98c" stopOpacity={0.8} />
          <stop offset="1" stopColor="#ffb95a" stopOpacity={0} />
        </radialGradient>
        {[["xadrezMs", "#b23a38", "#7d2529", "#e8c9a0"], ["xadrezLuzMs", "#cf5048", "#96302f", "#f6dcb8"]].map(([id, a, b, d]) => (
          <pattern key={id} id={id} width={22} height={22} patternUnits="userSpaceOnUse">
            <rect width={22} height={22} fill={a} /><rect width={9} height={22} fill={b} opacity={0.75} /><rect width={22} height={9} fill={b} opacity={0.75} />
            <path d="M 15.5 0 V 22 M 0 15.5 H 22" stroke={d} strokeWidth={1.6} opacity={0.7} />
          </pattern>
        ))}
      </defs>
      <rect width={1080} height={1920} fill="url(#ceuMs)" />
      {Array.from({ length: 48 }, (_, i) => <circle key={i} cx={(i * 211) % 1080} cy={50 + ((i * 137) % 1050)} r={2 + (i % 3)} fill="#fff3d0" opacity={l * (0.45 + 0.35 * Math.sin(f / 13 + i * 2))} />)}
      <g transform={`translate(540 ${CHAO}) scale(${zoom}) translate(${-foco} ${-CHAO})`}>
        <g transform={`translate(${(foco - 900) * 0.7} 0)`}>
          <path d="M -900 1900 V 1430 Q -300 1330 200 1420 T 900 1370 T 1500 1410 T 2300 1380 V 1900 Z" fill={c("#1b2d3a", "#8a4a66")} />
        </g>
        <g transform={`translate(${(foco - 900) * 0.4} 0)`}>
          <path d="M -900 1900 V 1520 Q -200 1460 400 1510 T 1500 1490 T 2300 1500 V 1900 Z" fill={c("#172631", "#5f3556")} />
        </g>
        {/* cerca */}
        <path d={`M -900 ${CHAO - 74} H 2000 M -900 ${CHAO - 34} H 2000`} stroke={c("#2a3a44", "#a9654e")} strokeWidth={9} />
        {Array.from({ length: 21 }, (_, i) => <rect key={i} x={-900 + i * 140} y={CHAO - 104} width={15} height={110} rx={4} fill={c("#30424d", "#bd7458")} />)}

        {/* casa */}
        <rect x={1096} y={1218} width={620} height={330} fill={c("#40535c", "#f3d3a8")} />
        <path d="M 1000 1226 L 1120 1086 H 1760 V 1226 Z" fill={c("#3a2c30", "#a8432f")} />
        <path d="M 1000 1226 H 1760" stroke={c("#2a1f24", "#7d2f22")} strokeWidth={14} />
        <rect x={1140} y={1300} width={124} height={250} rx={6} fill={c("#2f3c42", "#8d4f33")} />
        <circle cx={1246} cy={1430} r={6} fill="#ffd06a" />
        <rect x={1320} y={1306} width={134} height={118} rx={6} fill="#ffcf6b" />
        <path d="M 1387 1306 V 1424 M 1320 1365 H 1454" stroke={c("#3a2c30", "#8d4f33")} strokeWidth={8} />
        <rect x={1016} y={1230} width={20} height={320} fill={c("#4a5a60", "#c98a5c")} />
        <circle cx={1180} cy={1262} r={230} fill="url(#lampMs)" opacity={0.5} />

        {/* chão */}
        <rect x={-900} y={CHAO - 2} width={3000} height={900} fill={c("#1c2b2c", "#6b4a3c")} />
        <path d={`M -900 ${CHAO - 2} H 2100 V ${CHAO + 104} H -900 Z`} fill={c("#33434a", "#d18a5a")} />
        <path d={`M -900 ${CHAO - 2} H 2100`} stroke={c("#4c5f67", "#ffc48c")} strokeWidth={8} />
        {Array.from({ length: 26 }, (_, i) => <path key={i} d={`M ${-500 + ((i * 227) % 2300) - 9} ${CHAO + 176 + ((i * 61) % 150)} l -5 -22 m 14 22 l 1 -30 m 8 30 l 7 -20`} stroke={c("#2f4547", "#9a7048")} strokeWidth={6} strokeLinecap="round" />)}
        {/* degraus da varanda */}
        <rect x={1064} y={1536} width={660} height={84} fill={c("#3d4c52", "#b87a50")} />
        <rect x={1064} y={1530} width={660} height={13} fill={c("#54666d", "#e6aa74")} />
        <rect x={972} y={1574} width={110} height={62} rx={4} fill={c("#46565d", "#c98a5c")} />
        <rect x={966} y={1570} width={122} height={12} rx={4} fill={c("#5d7078", "#f0b880")} />
        {/* vaso */}
        <g transform="translate(1108 1530)">
          {[-50, -22, 6, 34, 56].map((a) => <path key={a} transform={`rotate(${a + Math.sin(f / 20 + a) * 2})`} d="M 0 -30 Q -14 -76 0 -112 Q 14 -76 0 -30 Z" fill={c("#35585a", "#4f9a62")} />)}
          <path d="M -28 -44 H 28 L 20 0 H -20 Z" fill={c("#6b4238", "#d9693f")} />
        </g>

        {/* varal de luzes */}
        <path d={`M 590 ${CHAO} V 1116`} stroke={c("#30424d", "#8d5a40")} strokeWidth={15} strokeLinecap="round" />
        <path d={`M 590 1130 ${FIO.map((p) => `L ${p.x} ${p.y}`).join(" ")} L 1070 1154`} stroke="#1a1418" strokeWidth={4} fill="none" />
        {FIO.map((p, i) => {
          const on = interpolate(f, [ABRACO + 26 + i * 4, ABRACO + 32 + i * 4], [0, 1], trava);
          return (
            <g key={i} transform={`translate(${p.x} ${p.y})`}>
              <circle r={62} cy={16} fill="url(#lampMs)" opacity={on * (0.75 + 0.15 * Math.sin(f / 9 + i * 1.4))} />
              <rect x={-5} y={0} width={10} height={9} fill="#1a1418" />
              <ellipse cy={20} rx={11} ry={14} fill={mistura(on, "#44545c", "#fff0c0")} />
            </g>
          );
        })}

        {/* ele sai por trás do capô */}
        <clipPath id="atrasMs"><rect x={-900} y={0} width={3000} height={f < DESCE + 14 ? CHAO - 20 : 1920} /></clipPath>
        {f >= DESCE && xEle <= 560 ? (
          <g clipPath="url(#atrasMs)">
            <Boneco {...ele} />
            <Chapeu {...chapeu} />
          </g>
        ) : null}

        {/* luz do farol e caminhonete */}
        <path d={`M ${tx + 230} ${CHAO - 62} L ${tx + 1000} ${CHAO - 190} V ${CHAO + 90} L ${tx + 230} ${CHAO - 36} Z`} fill="url(#feixeMs)" opacity={farol * vem} />
        <ellipse cx={tx - 6} cy={CHAO + 54} rx={262} ry={15} fill="#0a0d12" opacity={0.4} />
        <g transform={`translate(${tx} ${CHAO + 40 + sacode})`}>
          <Caminhonete gira={((tx - TX) / 48) * (180 / Math.PI)} farol={farol} l={l}>
            {f < DESCE ? (
              <g transform="translate(38 -156)">
                <path d="M -34 60 Q -30 22 0 22 Q 32 22 36 60 Z" fill="#b23a38" />
                <g transform="scale(0.86)"><Cabeca f={f} humor={0.4} noite={0.3} /></g>
                <Chapeu x={2} y={-27} g={0} l={1} e={0.86} />
              </g>
            ) : null}
          </Caminhonete>
        </g>

        <ellipse cx={pEla.x - 12} cy={PE + 2} rx={76} ry={10} fill="#0a0d12" opacity={0.3} />
        {f >= DESCE && xEle > 560 ? <ellipse cx={pEle.x} cy={PE + 2} rx={70} ry={10} fill="#0a0d12" opacity={0.3} /> : null}
        {/* no abraço ela fica na frente, para o rosto aparecer */}
        {f < ABRACO - 34 ? elaDesenho : null}
        {xEle > 560 ? <Boneco {...ele} /> : null}
        {xEle > 560 && passa < 1 ? <Chapeu {...chapeu} /> : null}
        {f >= ABRACO - 34 ? elaDesenho : null}

        {/* notas saindo do rádio da caminhonete */}
        {f > ABRACO + 40 ? [0, 1, 2, 3].map((i) => {
          const t = ((f - ABRACO - 40 + i * 24) % 96) / 96;
          return f - ABRACO - 40 > 96 - i * 24 || i === 0 ? (
            <g key={i} transform={`translate(${TX + 70 + 150 * t + (i % 2) * 40} ${1370 - 210 * t + Math.sin(t * 7 + i) * 14}) rotate(${Math.sin(t * 6 + i) * 14}) scale(1.2)`} opacity={Math.sin(t * Math.PI)} fill="#fff0c8">
              <ellipse cx={-10} cy={18} rx={11} ry={8} transform="rotate(-18 -10 18)" /><path d="M -1 16 V -24 Q 14 -18 16 -4" stroke="#fff0c8" strokeWidth={5} fill="none" strokeLinecap="round" />
            </g>
          ) : null;
        }) : null}
        {/* vaga-lumes */}
        {Array.from({ length: 18 }, (_, i) => <circle key={i} cx={430 + ((i * 173) % 900) + Math.sin(f / 26 + i) * 30} cy={1300 + ((i * 89) % 420) + Math.cos(f / 21 + i * 2) * 24} r={5} fill="#fff2a8" opacity={l * Math.max(0, Math.sin(f / 12 + i * 1.9)) * 0.9} />)}
        {/* corações discretos no abraço */}
        {f > ABRACO + 8 && f < MAOS + 20 ? [0, 1, 2].map((i) => {
          const t = interpolate(f, [ABRACO + 8 + i * 20, ABRACO + 78 + i * 20], [0, 1], trava);
          const s = interpolate(t, [0, 0.25], [0.3, 1], salto);
          return <path key={i} transform={`translate(${880 + (i - 1) * 70 + Math.sin(t * 6 + i) * 12} ${1220 - 150 * t}) scale(${s * 1.2})`} d="M 0 16 C -30 -4 -18 -26 0 -10 C 18 -26 30 -4 0 16 Z" fill="#ff8f7a" opacity={Math.sin(t * Math.PI)} />;
        }) : null}
      </g>

      {/* chuva na frente de tudo */}
      {Array.from({ length: 70 }, (_, i) => {
        const v = 34 + (i % 5) * 5;
        const y = ((f * v + i * 283) % 2100) - 120;
        const x = ((i * 157) % 1240) - y * 0.12;
        return <path key={i} d={`M ${x} ${y} l -9 74`} stroke="#b9d2e0" strokeWidth={3 + (i % 3)} strokeLinecap="round" opacity={chuva * (0.16 + 0.1 * (i % 3))} />;
      })}
    </svg>
  );
};

export const MusicaSeguro: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#0e1a26" }}>
    <Audio src={staticFile("musica-seguro.wav")} />
    <Cenario />
    <AbsoluteFill style={{ backgroundImage: `url(${staticFile("grao.png")})`, opacity: 0.045 }} />
    <Sequence durationInFrames={146}>
      <Texto linhas={["Ela diz que", "tá tudo bem."]} dura={146} tamanho={136} claro modo="peso" />
    </Sequence>
    <Sequence from={170} durationInFrames={136}>
      <Texto linhas={["Ele sabe", "que não tá."]} dura={136} tamanho={144} passo={7} claro />
    </Sequence>
    <Sequence from={322} durationInFrames={150}>
      <Texto linhas={["E não pede", "explicação."]} dura={150} tamanho={138} passo={7} claro />
    </Sequence>
    <Sequence from={ABRACO - 12} durationInFrames={214}>
      <Texto linhas={["Só chega", "e segura."]} dura={214} tamanho={156} passo={9} claro />
    </Sequence>
    <Sequence from={756}>
      <Texto linhas={["Marca quem", "te segura."]} dura={144} tamanho={130} passo={7} claro fica />
    </Sequence>
  </AbsoluteFill>
);
