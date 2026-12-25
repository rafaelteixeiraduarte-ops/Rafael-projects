import { AbsoluteFill, Audio, Easing, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Boneco, calma, mix, passos } from "./BonecoPalavra";
import { Texto, Versiculo, trava } from "./PalavraAmanha";
import { mistura } from "./PersonagemPalavra";

// Story bíblico (Isaías 40:31): sentado e sem forças na beira da montanha, ele
// descansa, se levanta e voa de asa-delta ao lado da águia.

const BORDA = 1480;
const ESC = 1.35;
const LEVANTA = 340;
const CORRE = 402;
const VOA = 440;

const Aguia: React.FC<{ f: number; x: number; y: number; esc: number; cor?: string }> = ({ f, x, y, esc, cor = "#5b3a2b" }) => {
  const b = Math.sin(f / 7) * 0.75 + 0.15;
  return (
    <g transform={`translate(${x} ${y}) scale(${esc}) rotate(-6)`}>
      <path d={`M -4 -6 C 10 ${-34 * b} 20 ${-74 * b} -18 ${-116 * b} C -34 ${-84 * b} -44 ${-40 * b} -40 -2 Z`} fill="#3f281f" />
      <path d="M -58 -2 L -100 -14 L -92 2 L -102 14 L -56 10 Z" fill="#fff6e6" />
      <path d="M -66 0 C -40 -20 14 -20 38 -10 C 34 12 -20 22 -66 8 Z" fill={cor} />
      <path d="M 28 -12 C 34 -26 58 -26 62 -10 C 60 4 42 8 30 4 Z" fill="#fff6e6" />
      <path d="M 60 -14 Q 78 -14 74 2 Q 68 -4 59 -4 Z" fill="#f3b13f" />
      <circle cx={52} cy={-13} r={2.8} fill="#2a1814" />
      <path d={`M 8 -4 C 18 ${-44 * b} 4 ${-96 * b} -50 ${-138 * b} C -58 ${-96 * b} -62 ${-44 * b} -46 2 Z`} fill={cor} />
      <path d={`M -4 ${-14 * b - 2} C 0 ${-50 * b} -14 ${-86 * b} -44 ${-112 * b}`} stroke="#80543d" strokeWidth={5} strokeLinecap="round" fill="none" />
    </g>
  );
};

const Nuvem: React.FC<{ x: number; y: number; e: number; cor: string }> = ({ x, y, e, cor }) => (
  <path
    transform={`translate(${x} ${y}) scale(${e})`}
    d="M -150 40 C -196 34 -186 -22 -130 -18 C -122 -66 -52 -78 -26 -42 C 8 -84 84 -66 84 -18 C 140 -30 172 30 126 40 Z"
    fill={cor}
  />
);

const Cenario: React.FC = () => {
  const f = useCurrentFrame();
  const l = interpolate(f, [140, 330, 380, 480], [0, 0.4, 0.55, 1], trava);
  const c = (a: string, b: string) => mistura(l, a, b);
  const ergue = interpolate(f, [LEVANTA, LEVANTA + 24], [0, 1], calma);
  const corre = interpolate(f, [CORRE, VOA], [0, 1], { ...trava, easing: Easing.in(Easing.quad) });
  const voo = interpolate(f, [VOA, VOA + 44], [0, 1], calma);
  const t = Math.max(0, f - VOA);
  const cam = interpolate(f, [VOA - 6, VOA + 60], [0, 1], calma);
  const zoom = interpolate(f, [0, 94, 150, 600], [1.1, 1.14, 1, 1], calma);

  // vento térmico: mergulha um pouco e sobe
  const boia = Math.sin(t / 19) * 22 * voo;
  const x = 372 + 208 * corre - 90 * voo;
  const y = BORDA + 40 * Math.sin(Math.min(1, t / 26) * Math.PI) - 100 * voo + boia;
  const gira = 72 * voo - Math.cos(t / 19) * 3 * voo;

  const andando = passos(208 * corre, ESC, interpolate(f, [CORRE, CORRE + 6, VOA - 4, VOA + 4], [9, 32, 32, 14], trava));
  const p1 = mix(voo, mix(ergue, { x: 62, y: 0 }, andando[0]), { x: -4, y: 0 });
  const p2 = mix(voo, mix(ergue, { x: 46, y: 0 }, andando[1]), { x: 6 + Math.sin(f / 9) * 3, y: -4 });
  const humor = interpolate(f, [0, 150, 320, LEVANTA + 24, VOA, VOA + 30], [0, 0.06, 0.42, 0.62, 0.7, 1], trava);
  const pega = interpolate(f, [LEVANTA + 20, CORRE - 8], [0, 1], calma);
  const respira = Math.sin(f / 13) * (1 - ergue);

  // asa: encostada na pedra, depois sobre ele
  const quadril = { x, y: y - 114 * ESC };
  const asa = mix(pega, { x: 150, y: BORDA - 108 }, { x: quadril.x + 8 + 34 * voo, y: quadril.y - 232 + 98 * voo });
  const asaGiro = -62 * (1 - pega) + (-8 + Math.cos(t / 19) * 4 * voo) * pega;

  const barra = mix(voo, { x: 44, y: -62 }, { x: 78, y: -110 });
  const segura = pega;

  const deriva = (v: number, larg: number, ini: number) => ((((ini - t * v) % larg) + larg) % larg) - 260;

  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
      <defs>
        <linearGradient id="ceuF" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c("#2c3b3c", "#0d5f7f")} />
          <stop offset="0.42" stopColor={c("#4d5c58", "#2388a2")} />
          <stop offset="0.75" stopColor={c("#6b7a73", "#a9e4dc")} />
        </linearGradient>
        <radialGradient id="solF">
          <stop offset="0" stopColor="#fff2c0" stopOpacity={0.9} />
          <stop offset="1" stopColor="#fff2c0" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#ceuF)" />
      <g transform={`translate(420 ${BORDA}) scale(${zoom}) translate(-420 ${-BORDA})`}>
        <circle cx={850} cy={1130} r={330} fill="url(#solF)" opacity={l} />
        <circle cx={850} cy={1130} r={64} fill="#fff6d8" opacity={interpolate(f, [330, 460], [0, 1], trava)} />
        {/* cordilheira distante */}
        <g transform={`translate(${-cam * 60 - t * 0.35} ${cam * 90})`}>
          <path d="M -200 2300 V 1480 L -40 1350 L 130 1470 L 330 1290 L 500 1440 L 660 1330 L 830 1480 L 1010 1310 L 1200 1450 L 1420 1340 V 2300 Z" fill={c("#52625e", "#6fbfc0")} />
          <path d="M 330 1290 L 276 1340 L 318 1352 L 344 1332 L 382 1352 Z M 1010 1310 L 958 1362 L 1000 1366 L 1030 1348 L 1062 1356 Z" fill={c("#8b9994", "#f4fbf6")} />
        </g>
        <g transform={`translate(${-cam * 130 - t * 0.8} ${cam * 180})`}>
          <path d="M -200 2400 V 1640 L 60 1520 L 260 1630 L 480 1500 L 700 1640 L 900 1530 L 1140 1650 L 1400 1540 L 1600 1640 V 2400 Z" fill={c("#3f4f4c", "#3f98a3")} />
        </g>
        {/* névoa / mar de nuvens */}
        {[0, 1, 2, 3, 4].map((i) => (
          <Nuvem key={i} x={deriva(2.2, 1600, i * 330 + 90) + (f < VOA ? Math.sin(f / 60 + i) * 14 : 0)} y={1740 + (i % 2) * 56 - cam * 40} e={1.5 + (i % 3) * 0.2} cor={c("#5d6c68", "#ffffff")} />
        ))}

        <rect x={-300} y={1782 - cam * 40} width={1700} height={800} fill={c("#5d6c68", "#ffffff")} />

        {/* beira da montanha */}
        <g transform={`translate(${-cam * 760} ${cam * 420})`}>
          <path d={`M -300 ${BORDA} L 60 ${BORDA - 6} L 330 ${BORDA + 2} L 612 ${BORDA - 2} L 640 ${BORDA + 40} L 590 ${BORDA + 120} L 620 ${BORDA + 220} L 540 ${BORDA + 330} L 570 2400 H -300 Z`} fill={c("#2f3a39", "#6b5a55")} />
          <path d={`M 612 ${BORDA - 2} L 640 ${BORDA + 40} L 590 ${BORDA + 120} L 620 ${BORDA + 220} L 540 ${BORDA + 330} L 570 2400 H 440 L 430 ${BORDA + 330} L 500 ${BORDA + 210} L 480 ${BORDA + 110} L 530 ${BORDA + 40} L 500 ${BORDA} Z`} fill={c("#3b4846", "#83706a")} />
          <path d={`M -300 ${BORDA - 12} L 60 ${BORDA - 18} L 330 ${BORDA - 10} L 616 ${BORDA - 14} Q 620 ${BORDA + 14} 570 ${BORDA + 10} T 440 ${BORDA + 14} T 300 ${BORDA + 10} T 120 ${BORDA + 14} T -300 ${BORDA + 14} Z`} fill={c("#4f6455", "#79b36d")} />
          <path d={`M 80 ${BORDA + 90} l 90 20 l 30 60 M 300 ${BORDA + 70} l -30 70 l 60 60 M 40 ${BORDA + 260} l 110 30`} stroke={c("#232d2c", "#54443f")} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </g>

        {/* águia: passa no versículo e volta no voo */}
        {f < 340 ? <Aguia f={f} x={interpolate(f, [150, 330], [-160, 1240], trava)} y={1190 - Math.sin(interpolate(f, [150, 330], [0, Math.PI], trava)) * 90} esc={0.85} /> : null}
        <Aguia f={f + 9} x={interpolate(f, [VOA + 16, VOA + 80], [-200, 800], calma) + Math.sin(t / 25) * 16} y={1590 - boia * 0.7 - 30 * voo} esc={1.1} />

        {/* asa-delta */}
        <g transform={`translate(${asa.x} ${asa.y}) rotate(${asaGiro}) scale(1.25)`}>
          <path d="M 10 0 L -26 112 M 10 0 L 46 112 M -26 112 H 46" stroke={c("#59615f", "#4b5a66")} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" opacity={1 - voo} />
          <path d="M 10 0 L 76 172 M 10 0 L 118 168 M 76 172 L 118 168" stroke={c("#59615f", "#4b5a66")} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" opacity={voo} />
          <path d="M 150 6 Q 40 -56 -150 -26 Q -120 -4 -128 14 Q -40 -8 150 6 Z" fill={c("#8a5b48", "#f2683f")} />
          <path d="M 150 6 Q 60 -45 -20 -42 Q 10 -20 -14 -4 Q 60 -5 150 6 Z" fill={c("#a5794f", "#ffc24d")} />
          <path d="M 150 6 Q 100 -25 62 -34 Q 80 -14 66 -1 Q 110 0 150 6 Z" fill={c("#b7a78f", "#fff5e0")} />
        </g>

        <Boneco
          x={x}
          y={y - 4}
          esc={ESC}
          gira={gira}
          hy={-30 - 77 * ergue + respira}
          pes={[p1, p2]}
          inclina={interpolate(f, [0, 170, 330, LEVANTA + 24, CORRE, VOA], [24, 18, 4, 1, 1, 10], calma) + respira}
          mao={mix(segura, mix(ergue, { x: 54, y: -6 }, { x: 10, y: 14 }), barra)}
          maoFundo={mix(segura, mix(ergue, { x: 56, y: -14 }, { x: 20, y: 12 }), { x: barra.x + 8, y: barra.y + 4 })}
          dobra={1 - 1.6 * segura}
          dobraFundo={1 - 1.6 * segura}
          calca={["#3d3a35", "#57524a"]}
          sapato={["#7c3b26", "#a9532f"]}
          roupa={{ cor: "#3667a6", luz: "#6d9fd6", manga: "#2a5289", mangaFundo: "#22436f" }}
          cabeca={{ f, humor, noite: 0.4 * (1 - l), suor: f < 200, giro: interpolate(f, [0, 130, 200, 320, LEVANTA + 20, VOA, VOA + 40], [14, 14, -22, -22, -4, 0, -66], calma), olharY: f < 140 ? 2 : f < 330 ? -2 : 0, fechado: (f > 40 && f < 58) || f > 548 }}
        />
        {/* nuvens da frente passando */}
        {t > 0 ? [0, 1].map((i) => <Nuvem key={i} x={deriva(6 + i * 2, 1900, 1500 + i * 800)} y={1810 + i * 40} e={1.3} cor="#ffffff" />) : null}
      </g>
    </svg>
  );
};

export const PalavraForca: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#2c3b3c" }}>
    <Audio src={staticFile("palavra-forca.wav")} />
    <Cenario />
    <AbsoluteFill style={{ backgroundImage: `url(${staticFile("grao.png")})`, opacity: 0.045 }} />
    <Sequence durationInFrames={94}>
      <Texto linhas={["Acabou", "a sua força?"]} dura={94} tamanho={138} claro modo="peso" />
    </Sequence>
    <Sequence from={96} durationInFrames={246}>
      <Versiculo dura={246} tamanho={106} grande={["“...aqueles que", "esperam no", "Senhor renovam", "as suas forças.”"]} resto={[]} fonte="Isaías 40:31" quandoFonte={96} />
    </Sequence>
    <Sequence from={348} durationInFrames={106}>
      <Texto linhas={["Descansar", "não é", "desistir."]} dura={106} tamanho={136} passo={6} claro />
    </Sequence>
    <Sequence from={460}>
      <Texto linhas={["Confie em", "Deus e voe", "de novo."]} dura={140} tamanho={136} passo={6} claro fica />
    </Sequence>
  </AbsoluteFill>
);
