import { AbsoluteFill, Audio, Easing, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { mix, passos } from "./BonecoPalavra";
import { CHAO, Coracoes, Gente, macio, reta, vai } from "./CenaDia";
import { PARADO, coracao } from "./MolduraDia";
import { FONTE, Texto, Versiculo, trava } from "./PalavraAmanha";
import { Cabeca, mistura } from "./PersonagemPalavra";

// Story de 31 de dezembro (1 Samuel 7:12), 30 s: no fim da tarde ele caminha ao lado
// de um varal com as fotos do ano e agradece por cada uma. O varal termina na
// família; o relógio da torre bate meia-noite e os fogos abrem.

const PASSO = 82; // quadros por foto
const INI = 128; // a primeira foto está no centro
const VAO = 440; // distância entre as fotos
const MEIA = 716; // meia-noite
const FIM = 2330; // onde a câmera para
const GRATO = ["pelo pão.", "pela família.", "pelos amigos.", "pelos dias bons.", "e pelos difíceis."];
const cam = (f: number) => interpolate(f, [70, INI, INI + 4 * PASSO, 548], [-190, 0, 4 * VAO, FIM], trava);

const Rosto: React.FC<{ x: number; y: number; s: number; f: number; cor: string; p: React.ComponentProps<typeof Cabeca>["penteado"]; pele?: "claro" | "moreno"; cabelo?: string; lado?: number }> = ({ x, y, s, f, cor, p, pele, cabelo, lado = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s * lado} ${s})`}><path d="M -40 90 Q -38 38 2 36 Q 42 38 44 90 Z" fill={cor} /><Cabeca f={f} humor={1} noite={0} penteado={p} tomPele={pele} corCabelo={cabelo} fechado={p === "topete"} /></g>
);
const Foto: React.FC<{ i: number; f: number }> = ({ i, f }) => {
  if (i === 0) return <><rect x={-110} y={-110} width={220} height={200} fill="#f7a65c" /><rect x={-110} y={36} width={220} height={60} fill="#a8553a" /><path d="M -84 38 Q -98 -34 -14 -38 Q 70 -34 56 38 Z" fill="#e6a14e" /><path d="M -50 -22 l 14 26 M -14 -28 l 14 28 M 22 -20 l 12 24" stroke="#fbe0a8" strokeWidth={9} strokeLinecap="round" /><path d="M 62 -6 H 98 V 26 Q 98 38 86 38 H 74 Q 62 38 62 26 Z" fill="#fff6e6" />{[0, 1].map((k) => <path key={k} d={`M ${72 + k * 16} -18 q 8 -12 0 -24 q -8 -12 0 -24`} stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.6 + 0.3 * Math.sin(f / 8 + k)} />)}</>;
  if (i === 1) return <><rect x={-110} y={-110} width={220} height={200} fill="#ff8f83" /><Rosto x={46} y={-24} s={1.25} f={f} cor="#f7d154" p="coque" lado={-1} cabelo="#5a3020" /><Rosto x={-50} y={-30} s={1.3} f={f} cor="#1fa39a" p="topete" /><Rosto x={0} y={44} s={0.95} f={f + 30} cor="#5b7cf0" p="curto" /></>;
  if (i === 2) return <><rect x={-110} y={-110} width={220} height={200} fill="#6fc6b4" /><Rosto x={50} y={0} s={1.4} f={f + 20} cor="#ff7a5c" p="curto" pele="moreno" lado={-1} /><Rosto x={-52} y={0} s={1.4} f={f} cor="#ffcc4d" p="topete" /></>;
  if (i === 3) return <><rect x={-110} y={-110} width={220} height={200} fill="#8fdcf4" /><circle cx={56} cy={-52} r={32} fill="#ffe26b" /><rect x={-110} y={10} width={220} height={40} fill="#3aa9c9" /><path d="M -110 44 Q 0 24 110 48 V 90 H -110 Z" fill="#ffe0a0" /><path d="M -52 72 L -34 -26" stroke="#8a5a43" strokeWidth={7} /><path d="M -100 -14 Q -76 -70 -28 -62 Q 16 -48 26 2 Q -36 -34 -100 -14 Z" fill="#ff6f61" /><path d="M -28 -62 Q -30 -40 -32 -22" stroke="#fff" strokeWidth={9} fill="none" /></>;
  return <><rect x={-110} y={-110} width={220} height={200} fill="#5b6f94" />{Array.from({ length: 16 }, (_, k) => { const t = ((f * 1.4 + k * 11) % 40) / 40; return <path key={k} d={`M ${-100 + ((k * 53) % 205)} ${-110 + 190 * t} l -4 18`} stroke="#c9dbf0" strokeWidth={4} strokeLinecap="round" opacity={0.75} />; })}<path d="M 0 -4 V 78" stroke="#2b2436" strokeWidth={6} /><path d="M -74 4 Q -66 -66 0 -68 Q 66 -66 74 4 Q 50 -12 25 4 Q 0 -12 -25 4 Q -50 -12 -74 4 Z" fill="#ffc93f" /><path d="M -110 90 V 78 H 110 V 90 Z" fill="#46587a" /><path transform="translate(0 46) scale(1.1)" d={coracao} fill="#ff6f7d" /></>;
};

const FOGOS: [number, number, number, number, string][] = [
  [250, 960, MEIA + 4, 1.15, "#ffd35c"], [800, 890, MEIA + 18, 1.3, "#ff7f8f"], [520, 1030, MEIA + 36, 0.95, "#8fe3ff"], [180, 1080, MEIA + 56, 0.85, "#ff9f6b"], [900, 1060, MEIA + 66, 0.95, "#c9a4ff"], [430, 900, MEIA + 84, 1.3, "#ffe9a8"],
  [760, 960, MEIA + 106, 1.15, "#7ff0c4"], [240, 930, MEIA + 122, 1.2, "#ff7f8f"], [610, 1040, MEIA + 140, 0.95, "#ffd35c"], [880, 900, MEIA + 154, 1.1, "#8fe3ff"],
];
const Fogo: React.FC<{ d: (typeof FOGOS)[number] }> = ({ d: [x, y, em, s, cor] }) => {
  const f = useCurrentFrame();
  const sobe = interpolate(f, [em - 20, em], [0, 1], { ...trava, easing: Easing.out(Easing.quad) });
  if (sobe <= 0 || f > em + 62) return null;
  if (f < em) return <path d={`M ${x} ${1480 + (y - 1480) * sobe} v ${46 * (1 - sobe) + 8}`} stroke={cor} strokeWidth={6} strokeLinecap="round" />;
  const t = interpolate(f, [em, em + 62], [0, 1], trava);
  const r = 150 * s * Easing.out(Easing.cubic)(t);
  return (
    <g transform={`translate(${x} ${y + 40 * t * t})`} opacity={interpolate(t, [0, 0.55, 1], [1, 1, 0], trava)} strokeLinecap="round">
      <defs><radialGradient id={`fogo${em}`}><stop offset="0" stopColor={cor} stopOpacity={0.55} /><stop offset="1" stopColor={cor} stopOpacity={0} /></radialGradient></defs><circle r={260 * s} fill={`url(#fogo${em})`} opacity={1 - t} />
      {Array.from({ length: 18 }, (_, i) => { const a = (i * Math.PI) / 9; const k = i % 2 ? 1 : 0.64; const L = 40 * s * (1 - t); return <path key={i} d={`M ${Math.cos(a) * (r * k - L)} ${Math.sin(a) * (r * k - L)} L ${Math.cos(a) * r * k} ${Math.sin(a) * r * k}`} stroke={i % 2 ? cor : "#fffbe8"} strokeWidth={7 * (1 - 0.5 * t)} />; })}
    </g>
  );
};

const Cenario: React.FC = () => {
  const f = useCurrentFrame();
  const n = reta(f, [90, 540], [0, 1]); // anoitece
  const festa = vai(f, MEIA, MEIA + 24);
  const c = (a: string, b: string) => mistura(n, a, b);
  const C = cam(f);
  const zoom = macio(f, [0, 70, 120, 560, 690, 900], [1.1, 1.12, 1, 1, 1.05, 1]);
  const x = macio(f, [0, 548], [330, 330]) + 34 * vai(f, 530, 566);
  const amp = reta(f, [68, 80, 540, 564], [9, 27, 27, 9]);
  const chega = vai(f, 560, 590);
  const idx = Math.round((f - INI) / PASSO);
  const olhaFoto = f > 100 && f < 500;
  // ponteiros: chegam juntos ao 12
  const min = interpolate(f, [560, MEIA], [-24, 0], trava);
  const bate = f > MEIA ? Math.sin((f - MEIA) / 3) * 5 * Math.exp(-(f - MEIA) / 26) : 0;
  const luz = FOGOS.reduce((a, [, , em]) => Math.max(a, f >= em ? Math.exp(-(f - em) / 16) : 0), 0);
  const riso = (k: number) => (f > MEIA ? Math.abs(Math.sin((f + k) / 8)) * 14 * reta(f, [MEIA, MEIA + 10, 850, 880], [0, 1, 1, 0]) : 0);
  const corda = (a: number) => 1010 + 46 * (1 - ((a * 2 - 1) ** 2));
  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
      <defs>
        <linearGradient id="ceuOb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c("#7d3560", "#0f1538")} /><stop offset="0.5" stopColor={c("#d9626a", "#262a62")} /><stop offset="0.83" stopColor={c("#ffbf73", "#6a4d8a")} /></linearGradient>
        <radialGradient id="luzOb"><stop offset="0" stopColor="#ffd98a" stopOpacity={0.85} /><stop offset="1" stopColor="#ffd98a" stopOpacity={0} /></radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#ceuOb)" />
      {Array.from({ length: 34 }, (_, i) => <circle key={i} cx={(i * 173) % 1080} cy={90 + ((i * 97) % 1150)} r={2 + (i % 3)} fill="#fff6d8" opacity={reta(n, [0.5, 1], [0, 0.55]) * (0.6 + 0.4 * Math.sin(f / 15 + i * 2))} />)}
      <g transform={`translate(480 ${CHAO}) scale(${zoom}) translate(-480 ${-CHAO})`}>
        <circle cx={790} cy={1290 + 420 * n} r={120} fill="#ffe9b0" />
        {FOGOS.map((d) => <Fogo key={d[2]} d={d} />)}
        <g transform={`translate(${-C * 0.12} 0)`}><path d="M -300 1750 V 1500 L 40 1360 L 330 1490 L 620 1350 L 930 1480 L 1250 1370 L 1600 1490 V 1750 Z" fill={c("#b0506c", "#2b2a5c")} /></g>
        {/* cidade */}
        <g transform={`translate(${-C * 0.3 + 420} 0)`}><path d="M -900 1750 V 1500 H -720 V 1440 H -560 V 1520 H -400 V 1450 H -280 V 1530 H -120 V 1470 H 40 V 1400 H 150 V 1500 H 330 V 1430 H 470 V 1510 H 640 V 1450 H 790 V 1390 H 900 V 1500 H 1070 V 1440 H 1230 V 1520 H 1700 V 1750 Z" fill={c("#8a3f63", "#1f1f4a")} />{Array.from({ length: 60 }, (_, i) => <rect key={i} x={-690 + ((i * 137) % 1960)} y={1530 + (i % 4) * 22} width={12} height={12} rx={2} fill="#ffd98a" opacity={n * (i % 3 ? 0.85 : 0.35)} />)}</g>
        <path d={`M -300 ${CHAO + 4} H 1500 V 2600 H -300 Z`} fill={c("#7a4a4a", "#2c2f5e")} /><path d={`M -300 ${CHAO + 4} H 1500 V ${CHAO + 80} H -300 Z`} fill={c("#eaa06a", "#5a5591")} />

        <g transform={`translate(${-C} 0)`}>
          {Array.from({ length: 34 }, (_, i) => <path key={i} transform={`translate(${-300 + i * 108} ${CHAO + 120 + ((i * 53) % 170)})`} d="M -12 0 Q -8 -14 -16 -26 M 0 0 V -34 M 12 0 Q 8 -14 16 -26" stroke={c("#a4625a", "#43478a")} strokeWidth={5} strokeLinecap="round" fill="none" />)}
          {/* postes do varal e lâmpadas */}
          {[-1, 0, 1, 2, 3, 4].map((k) => {
            const x0 = 640 + (k - 0.5) * VAO;
            return (
              <g key={k}>
                <path d={`M ${x0} ${CHAO + 14} V 1000`} stroke={c("#6b3a3f", "#3a3668")} strokeWidth={14} strokeLinecap="round" />
                <path d={`M ${x0} 1010 Q ${x0 + VAO / 2} 1102 ${x0 + VAO} 1010`} stroke={c("#5a3038", "#8b86c4")} strokeWidth={5} fill="none" />
                {[0.12, 0.88].map((a) => { const on = reta(f, [INI + (k + a - 0.5) * PASSO - 34, INI + (k + a - 0.5) * PASSO - 14], [0, 1]); const lx = x0 + a * VAO, ly = corda(a) + 20; return <g key={a}><circle cx={lx} cy={ly} r={64} fill="url(#luzOb)" opacity={on} /><path d={`M ${lx} ${ly - 22} v 10`} stroke="#2b2436" strokeWidth={8} /><circle cx={lx} cy={ly} r={13} fill={mistura(on, "#8c5a5a", "#fff0b8")} /></g>; })}
              </g>
            );
          })}
          <path d={`M ${640 + 4.5 * VAO} ${CHAO + 14} V 1000`} stroke={c("#6b3a3f", "#3a3668")} strokeWidth={14} strokeLinecap="round" />
          {/* fotos */}
          {GRATO.map((_, i) => {
            const em = INI + i * PASSO;
            const on = vai(f, em - 34, em - 10);
            const pulo = interpolate(f, [em - 30, em - 12, em + 6], [0, 1, 0], calmaF);
            return (
              <g key={i} transform={`translate(${640 + i * VAO} 1056) rotate(${Math.sin(f / 19 + i * 2) * 2.4 + 5 * pulo * Math.sin(f / 4)}) scale(${1 + 0.07 * pulo})`}>
                <circle cy={140} r={250} fill="url(#luzOb)" opacity={0.5 * on} />
                <rect x={-126} y={6} width={252} height={286} rx={8} fill={mistura(on, "#c99a94", "#fffaf0")} />
                <g transform="translate(0 132)"><clipPath id={`foto${i}`}><rect x={-108} y={-108} width={216} height={196} rx={3} /></clipPath><g clipPath={`url(#foto${i})`}><Foto i={i} f={f} /><rect x={-110} y={-110} width={220} height={200} fill="#6b3a5a" opacity={0.6 * (1 - on)} /></g></g>
                <path transform={`translate(0 256) scale(${0.95 * on})`} d={coracao} fill="#e4574f" />
                <rect x={-11} y={-16} width={22} height={44} rx={5} fill="#c98a4e" />
              </g>
            );
          })}

          {/* torre com relógio */}
          <g transform={`translate(${FIM + 880} 0)`}>
            <path d={`M -74 ${CHAO + 6} V 1240 L 0 1130 L 74 1240 V ${CHAO + 6} Z`} fill="#3b3670" /><path d="M -92 1246 L 0 1112 L 92 1246 Z" fill="#6a4a8c" />
            <circle cy={1322} r={90} fill="url(#luzOb)" opacity={0.35 + 0.55 * festa} />
            <g transform={`translate(0 1322) rotate(${bate})`}><circle r={56} fill={mistura(festa, "#ffe9b8", "#fffdf0")} stroke="#ffc65a" strokeWidth={8} />{[0, 90, 180, 270].map((a) => <path key={a} transform={`rotate(${a})`} d="M 0 -46 V -37" stroke="#2b2650" strokeWidth={6} />)}<path transform={`rotate(${min})`} d="M 0 8 V -42" stroke="#2b2650" strokeWidth={7} strokeLinecap="round" /><path transform={`rotate(${min / 12})`} d="M 0 6 V -28" stroke="#e4574f" strokeWidth={9} strokeLinecap="round" /></g>
            <rect x={-24} y={CHAO - 92} width={48} height={98} rx={24} fill="#231f4a" />
          </g>

          {/* a família esperando */}
          <g transform={`translate(${FIM} 0)`}>
            {[[500, 58], [628, 74], [762, 70]].map(([a, r]) => <ellipse key={a} cx={a} cy={CHAO + 44} rx={r} ry={10} fill="#10121f" opacity={0.28} />)}
            <Gente x={764} y={CHAO + 42 - riso(9)} l={1} cor="lilas" esc={1.26} lado={-1} inclina={macio(f, [560, 600, MEIA, MEIA + 24], [8, 5, 5, -2])} calca={["#4c3f58", "#64547a"]} mao={mix(festa, { x: 18, y: -46 }, { x: 40, y: -112 })} maoFundo={mix(festa, { x: 24, y: -44 }, { x: 24, y: -50 })}
              cabeca={{ humor: reta(f, [540, 600], [0.75, 1]), noite: 0.25, penteado: "coque", corCabelo: "#d9d6de", giro: macio(f, [MEIA, MEIA + 20], [-2, -16]), fechado: f > 800 }} />
            <Gente x={630} y={CHAO + 42 - riso(4)} l={1} cor="coral" esc={1.4} lado={-1} inclina={3} calca={["#3f3a66", "#5d5794"]} mao={mix(chega, { x: 62, y: -96 }, mix(festa, { x: 30, y: -40 }, { x: 54, y: -122 }))} maoFundo={mix(festa, { x: 22, y: -30 }, { x: -48, y: -118 })}
              cabeca={{ humor: 1, noite: 0.25, penteado: "coque", corCabelo: "#5a3020", giro: macio(f, [MEIA, MEIA + 20], [-2, -16]), fechado: f > 770 && f < 830 }} />
            <Gente x={496 - 30 * chega} y={CHAO + 42 - 1.6 * riso(0)} l={1} cor="azul" esc={1.02} lado={-1} calca={["#5a4a30", "#8a7244"]} sapato={["#a8412f", "#e8644f"]} inclina={5} mao={mix(festa, mix(chega, { x: 60, y: -90 }, { x: 64, y: -66 }), { x: 48, y: -124 })} maoFundo={mix(festa, mix(chega, { x: 40, y: -100 }, { x: 60, y: -54 }), { x: -46, y: -120 })}
              cabeca={{ humor: 1, noite: 0.25, penteado: "curto", giro: macio(f, [560, 590, MEIA, MEIA + 20], [-12, -8, -8, -18]), fechado: f > 590 && f < 690 }} />
          </g>
        </g>

        {/* ele */}
        <ellipse cx={x} cy={CHAO + 44} rx={80} ry={10} fill="#10121f" opacity={0.28} />
        <Gente x={x} y={CHAO + 42 - 0.7 * riso(14)} l={1} cor="amarelo" esc={1.5} pes={amp > 9.4 ? passos(C + 190, 1.5, amp) : PARADO} inclina={macio(f, [60, 90, 540, 590, MEIA, MEIA + 24], [0, 4, 4, 12, 10, -3])}
          mao={mix(festa, mix(chega, { x: 14 + (amp > 12 ? 16 * Math.sin(C / 27) : 0), y: 12 }, { x: 62, y: -8 }), { x: 56, y: -118 })} maoFundo={mix(festa, mix(chega, { x: 18 - (amp > 12 ? 16 * Math.sin(C / 27) : 0), y: 11 }, { x: 64, y: 4 }), { x: -48, y: -120 })}
          cabeca={{ humor: reta(f, [0, 60, 130, 220, 420, 450, 500, 560], [0.3, 0.35, 0.65, 1, 0.9, 0.5, 0.65, 1]), noite: 0.25 * n, giro: olhaFoto ? -11 + 4 * Math.sin(f / 26) : macio(f, [0, 60, 100, 500, 540, 590, MEIA, MEIA + 20], [-8, -8, -11, -11, 0, 10, 8, -16]), lagrima: reta(f, [600, 630, 720, 750], [0, 0.9, 0.9, 0]), fechado: (f > 590 && f < 700) || (idx === 1 && f > 214 && f < 246) || f > 830 }} />
        <Coracoes x={420} y={1330} de={592} n={3} />
      </g>
      <rect width={1080} height={1920} fill="#ffd9a0" opacity={0.045 * luz} />
    </svg>
  );
};
const calmaF = { ...trava, easing: Easing.inOut(Easing.cubic) };

// "Obrigado" fica parado; só o motivo troca, junto com a foto.
const Lista: React.FC = () => {
  const f = useCurrentFrame() + 96;
  const fim = INI + 4 * PASSO + 68;
  return (
    <div style={{ position: "absolute", left: 96, top: 290, fontFamily: FONTE, color: "#fff6e6", opacity: interpolate(f, [98, 108, fim - 10, fim], [0, 1, 1, 0], trava) }}>
      <div style={{ fontSize: 158, lineHeight: 1.12 }}>Obrigado</div>
      <div style={{ position: "relative", fontSize: 112, lineHeight: 1.2, color: "#ffe2a3" }}>
        {GRATO.map((g, i) => {
          const em = INI + i * PASSO - 24;
          const sai = i === 4 ? 1 : interpolate(f, [em + PASSO - 9, em + PASSO - 1], [1, 0], trava);
          return <div key={g} style={{ position: "absolute", top: 0, left: 0, whiteSpace: "nowrap", opacity: interpolate(f, [em, em + 9], [0, 1], trava) * sai, transform: `translateY(${interpolate(f, [em, em + 14], [36, 0], { ...trava, easing: Easing.out(Easing.cubic) })}px)` }}>{g}</div>;
        })}
      </div>
    </div>
  );
};

export const PalavraObrigado: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#7d3560" }}>
    <Audio src={staticFile("palavra-obrigado.wav")} />
    <Cenario />
    <AbsoluteFill style={{ backgroundImage: `url(${staticFile("grao.png")})`, opacity: 0.045 }} />
    <Sequence durationInFrames={94}><Texto linhas={["Antes que o", "ano acabe,", "olhe pra trás."]} dura={94} tamanho={136} claro modo="peso" /></Sequence>
    <Sequence from={96} durationInFrames={430}><Lista /></Sequence>
    <Sequence from={534} durationInFrames={184}><Versiculo dura={184} grande={["“Até aqui", "o Senhor", "nos ajudou.”"]} resto={[]} fonte="1 Samuel 7:12" tamanho={148} passo={9} quandoFonte={80} /></Sequence>
    <Sequence from={730}><AbsoluteFill style={{ fontVariantNumeric: "lining-nums" }}><Texto linhas={["Obrigado, Deus,", "por 2026."]} dura={170} tamanho={112} destaque={182} passo={10} claro fica /></AbsoluteFill></Sequence>
  </AbsoluteFill>
);
