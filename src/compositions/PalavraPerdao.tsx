import { AbsoluteFill, Audio, Easing, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Texto, Versiculo, trava } from "./PalavraAmanha";
import { Cabeca, Perna, Tronco, mistura } from "./PersonagemPalavra";

// Story bíblico (Colossenses 3:13): um abismo separa dois amigos. As pedras da
// mágoa, em vez de guardadas, viram a ponte entre eles.

const CHAO = 1400;
const ESC = 1.3;
const BORDA_E = 385;
const BORDA_D = 695;
const VOO = 342; // primeira pedra sai
const calma = { ...trava, easing: Easing.inOut(Easing.cubic) };

const arco = (x: number) =>
  x <= BORDA_E || x >= BORDA_D ? CHAO : CHAO - 44 * Math.sin((Math.PI * (x - BORDA_E)) / (BORDA_D - BORDA_E));

const N = 7;
const vaga = (i: number) => {
  const x = BORDA_E + ((i + 0.5) * (BORDA_D - BORDA_E)) / N;
  const d = (arco(x + 1) - arco(x - 1)) / 2;
  return { x, y: arco(x) + 27, g: (Math.atan(d) * 180) / Math.PI };
};
// Pilha atrás dele; a pedra 0 é a que ele segura.
const PILHA = [
  [0, 0, 0],
  [150, CHAO - 104, -6],
  [118, CHAO - 66, 4],
  [172, CHAO - 64, -3],
  [78, CHAO - 25, 3],
  [134, CHAO - 26, -4],
  [190, CHAO - 25, 2],
];

const Pedra: React.FC<{ i: number; luz: number }> = ({ i, luz }) => {
  const tons = ["#8d86a3", "#7b7593", "#9a93ad", "#847d9b"];
  const quentes = ["#dba78c", "#cd9480", "#e6b798", "#d49c84"];
  return (
    <g>
      <path d="M -27 -14 Q -25 -24 -12 -25 L 14 -26 Q 27 -24 27 -10 L 28 12 Q 26 25 12 25 L -14 26 Q -28 24 -28 10 Z" fill={mistura(luz, tons[i % 4], quentes[i % 4])} />
      <path d="M -22 -13 Q -18 -20 -8 -20 L 10 -21" stroke={mistura(luz, "#b8b1c9", "#f8d9bd")} strokeWidth={4} strokeLinecap="round" fill="none" />
      <path d="M 4 24 L 9 8 L 2 -2" stroke={mistura(luz, "#645e7b", "#ad7363")} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </g>
  );
};

const AMP = 28;
const pe = (fase: number, amp: number) => {
  const p = ((fase % 1) + 1) % 1;
  return p < 0.5
    ? { x: amp * (1 - 4 * p), y: 0 }
    : { x: amp * (4 * p - 3), y: -18 * (amp / AMP) * Math.sin((p - 0.5) * 2 * Math.PI) };
};
// lado: 1 olha para a direita, -1 para a esquerda.
const pernas = (x: number, andado: number, lado: number, amp: number) => {
  const fase = andado / (4 * AMP * ESC) + 0.12;
  return [pe(fase, amp), pe(fase + 0.5, amp)].map((q) => ({
    x: q.x - 4,
    y: q.y + (arco(x + q.x * ESC * lado) - arco(x)) / ESC,
  }));
};

const Cenario: React.FC = () => {
  const f = useCurrentFrame();
  const luz = interpolate(f, [130, 300, 340, 470], [0, 0.35, 0.4, 1], trava);
  const graca = interpolate(f, [120, 200, 310, 370], [0, 1, 1, 0], calma);
  const zoom = interpolate(f, [0, 90, 140, 420, 530, 600], [1.1, 1.13, 1, 1, 1.3, 1.34], calma);
  const focoX = interpolate(f, [0, 90, 140, 420], [300, 300, 540, 540], calma);

  // Ele
  const andaA = interpolate(f, [434, 526], [0, 1], calma);
  const xA = 268 + 212 * andaA;
  const ampA = interpolate(f, [430, 440, 516, 528], [9, AMP, AMP, 8], trava);
  const [a1, a2] = pernas(xA, 212 * andaA, 1, ampA);
  const humorA = interpolate(f, [0, 130, 280, VOO, 410, 440], [0, 0.05, 0.4, 0.5, 0.8, 1], trava);
  const cabA = interpolate(f, [0, 110, 160, 296, 330, 420, 520, 545], [12, 12, -20, -20, 6, 0, 0, 6], calma);
  const solta = interpolate(f, [VOO - 6, VOO + 12], [0, 1], calma);
  const abraco = interpolate(f, [512, 546], [0, 1], { ...trava, easing: Easing.bezier(0.3, 1.2, 0.5, 1) });
  const inclina = interpolate(f, [0, 150, 280], [10, 4, 2], trava) + Math.sin(f / 21) * 0.7;

  // O amigo: de costas até a ponte aparecer
  const vira = interpolate(f, [400, 407], [1, -1], trava);
  const andaB = interpolate(f, [440, 526], [0, 1], calma);
  const xB = 836 - 236 * andaB;
  const ampB = interpolate(f, [436, 446, 516, 528], [9, AMP, AMP, 8], trava);
  const [b1, b2] = pernas(xB, 236 * andaB, vira > 0 ? 1 : -1, ampB);
  const humorB = interpolate(f, [0, 396, 430, 460], [0.08, 0.12, 0.7, 1], trava);
  const sentidoB = Math.abs(vira) < 0.45 ? 0.45 * Math.sign(vira || 1) : vira;

  // Pedra que ele abraça (posição no mundo)
  const mao = { x: xA + 46 + inclina * 1.2, y: CHAO - 188 };
  const fecha = f > 534;

  const bracoA = {
    mx: 40 - 22 * solta + 58 * abraco,
    my: 22 + 44 * solta - 98 * abraco,
  };

  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
      <defs>
        <linearGradient id="ceuP" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={mistura(luz, "#231631", "#7c2f5c")} />
          <stop offset="0.42" stopColor={mistura(luz, "#3a2347", "#b04a68")} />
          <stop offset="0.74" stopColor={mistura(luz, "#5b3a5e", "#f6b08c")} />
        </linearGradient>
        <linearGradient id="abismo" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={mistura(luz, "#3a2645", "#d98482")} />
          <stop offset="1" stopColor={mistura(luz, "#150d20", "#7a3558")} />
        </linearGradient>
        <linearGradient id="feixe" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffdf9e" stopOpacity={0} />
          <stop offset="0.5" stopColor="#ffdf9e" stopOpacity={0.05} />
          <stop offset="1" stopColor="#ffdf9e" stopOpacity={0.5} />
        </linearGradient>
        <radialGradient id="solP">
          <stop offset="0" stopColor="#ffe3a8" stopOpacity={0.9} />
          <stop offset="1" stopColor="#ffd08a" stopOpacity={0} />
        </radialGradient>
        <filter id="macio" x="-40%" y="-10%" width="180%" height="120%">
          <feGaussianBlur stdDeviation={16} />
        </filter>
      </defs>
      <rect width={1080} height={1920} fill="url(#ceuP)" />
      <g transform={`translate(${focoX} 1500) scale(${zoom}) translate(${-focoX} -1500)`}>
        <circle cx={540} cy={1330 - 90 * luz} r={420} fill="url(#solP)" opacity={luz} />
        <circle cx={540} cy={1390 - 190 * interpolate(f, [330, 520], [0, 1], calma)} r={84} fill="#fff0c4" opacity={interpolate(f, [330, 400], [0, 1], trava)} />
        {/* montanhas */}
        <path d="M -300 1420 L -60 1190 L 90 1300 L 260 1130 L 430 1310 L 560 1250 L 720 1340 L 880 1150 L 1040 1290 L 1190 1180 L 1400 1420 Z" fill={mistura(luz, "#40294f", "#d27a7c")} />
        <path d="M -300 1460 L -80 1310 L 120 1380 L 330 1290 L 540 1390 L 760 1310 L 960 1390 L 1130 1300 L 1400 1460 Z" fill={mistura(luz, "#2f1d3d", "#a84f6b")} />
        <rect x={-300} y={1410} width={1700} height={900} fill="url(#abismo)" />
        {/* rio lá embaixo */}
        {[0, 1, 2, 3, 4].map((i) => (
          <path
            key={i}
            d={`M ${420 + i * 9 + Math.sin(f / 18 + i) * 10} ${1730 + i * 34} h ${120 - (i % 3) * 26} m 40 0 h ${50 + (i % 2) * 30}`}
            stroke={mistura(luz, "#5a4170", "#ffd9ae")}
            strokeWidth={6}
            strokeLinecap="round"
            opacity={0.7}
          />
        ))}

        {/* penhascos */}
        {[1, -1].map((l) => (
          <g key={l} transform={l === 1 ? undefined : "translate(1080 0) scale(-1 1)"}>
            <path d={`M -400 ${CHAO} H ${BORDA_E} L ${BORDA_E - 14} 1470 L ${BORDA_E + 2} 1560 L ${BORDA_E - 38} 1680 L ${BORDA_E - 20} 1800 L ${BORDA_E - 60} 2200 H -400 Z`} fill={mistura(luz, "#2a1a33", "#6b2f4c")} />
            <path d={`M ${BORDA_E} ${CHAO} L ${BORDA_E - 14} 1470 L ${BORDA_E + 2} 1560 L ${BORDA_E - 38} 1680 L ${BORDA_E - 20} 1800 L ${BORDA_E - 60} 2200 H ${BORDA_E - 130} L ${BORDA_E - 84} 1790 L ${BORDA_E - 104} 1670 L ${BORDA_E - 58} 1560 L ${BORDA_E - 76} 1470 L ${BORDA_E - 52} ${CHAO} Z`} fill={mistura(luz, "#3b2645", "#8f4259")} />
            <path d="M 40 1530 l 66 -12 M 150 1640 l 80 14 M 20 1760 l 90 -10 M 210 1520 l 40 8" stroke={mistura(luz, "#3b2645", "#8f4259")} strokeWidth={9} strokeLinecap="round" />
            <path d={`M -400 ${CHAO - 8} H ${BORDA_E + 6} Q ${BORDA_E + 12} ${CHAO + 14} ${BORDA_E - 6} ${CHAO + 18} Q ${BORDA_E - 50} ${CHAO + 34} ${BORDA_E - 96} ${CHAO + 18} T ${BORDA_E - 230} ${CHAO + 20} T ${BORDA_E - 400} ${CHAO + 18} H -400 Z`} fill={mistura(luz, "#3d4460", "#7d9a5c")} />
          </g>
        ))}

        {/* a graça que alcança ele primeiro */}
        <path d={`M ${xA - 60} 300 L ${xA + 90} 300 L ${xA + 175} ${CHAO} L ${xA - 145} ${CHAO} Z`} fill="url(#feixe)" opacity={graca} filter="url(#macio)" />

        {/* pilha de pedras e pedras em voo */}
        {[6, 5, 4, 3, 2, 1].map((i) => {
          const t = interpolate(f, [VOO + i * 9, VOO + i * 9 + 24], [0, 1], { ...trava, easing: Easing.inOut(Easing.quad) });
          const v = vaga(i);
          const [px, py, pg] = PILHA[i];
          return (
            <g
              key={i}
              transform={`translate(${px + (v.x - px) * t} ${py + (v.y - py) * t - Math.sin(t * Math.PI) * 210}) rotate(${pg + (v.g + 360 - pg) * t}) scale(${1 - 0.08 * t} 1)`}
            >
              <Pedra i={i} luz={luz * (0.25 + 0.75 * t)} />
            </g>
          );
        })}

        {/* amigo */}
        <g transform={`translate(${xB} ${arco(xB) - 9}) scale(${ESC * sentidoB} ${ESC})`}>
          <Perna {...b2} hy={-107} cor={mistura(luz, "#3a3550", "#5b4a72")} sapato="#3d2430" />
          <Perna {...b1} hy={-107} cor={mistura(luz, "#474162", "#70608c")} sapato="#54303c" />
          <g transform={`translate(0 -107) rotate(${interpolate(f, [396, 430], [9, 1], trava)})`}>
            <path d={`M 4 -62 Q 20 -30 14 8`} stroke={mistura(luz, "#a88a4e", "#c9973a")} strokeWidth={16} strokeLinecap="round" fill="none" />
            <g transform="translate(-2 -116)">
              <Cabeca f={f + 20} humor={humorB} noite={0.5 * (1 - luz)} penteado="curto" tomPele="moreno" giro={interpolate(f, [396, 430], [16, 0], trava)} fechado={fecha} />
            </g>
            <Tronco cor={mistura(luz, "#b0924f", "#e2ac45")} luz={mistura(luz, "#c7ab69", "#f5cb74")} />
            <g opacity={1 - Math.min(1, abraco * 1.6)}>
              <path d="M -1 -62 Q -14 -26 -4 8" stroke={mistura(luz, "#9c7f44", "#d09c38")} strokeWidth={17} strokeLinecap="round" fill="none" />
              <circle cx={-4} cy={12} r={9.5} fill="#b9794f" />
            </g>
          </g>
        </g>

        {/* ele */}
        <g transform={`translate(${xA} ${arco(xA) - 9}) scale(${ESC})`}>
          <Perna {...a2} hy={-107} cor="#27395c" sapato="#4a2c20" />
          <Perna {...a1} hy={-107} cor="#38507c" sapato="#6b3f2b" />
          <g transform={`translate(0 -107) rotate(${inclina})`}>
            <path d={`M 4 -62 Q ${28 - 8 * abraco} ${-26 - 4 * abraco} ${bracoA.mx + 4 - 60 * abraco} ${-30 + bracoA.my + 70 * abraco}`} stroke="#28646b" strokeWidth={16} strokeLinecap="round" fill="none" />
            <g transform="translate(-2 -116)">
              <Cabeca f={f} humor={humorA} noite={0.35 * (1 - luz) * (1 - graca)} giro={cabA} olharY={f > 130 && f < 310 ? -2 : f < 120 ? 2 : 0} fechado={fecha} />
            </g>
            <Tronco cor="#2f8089" luz="#5cb0b0" />
          </g>
        </g>
        {/* pedra que ele abraça */}
        {(() => {
          const t = interpolate(f, [VOO, VOO + 24], [0, 1], { ...trava, easing: Easing.inOut(Easing.quad) });
          const v = vaga(0);
          return (
            <g transform={`translate(${mao.x * (1 - t) + v.x * t} ${mao.y + (v.y - mao.y) * t - Math.sin(t * Math.PI) * 130}) rotate(${-8 + (v.g + 368) * t}) scale(${1.25 - 0.33 * t} ${1.25 - 0.25 * t})`}>
              <Pedra i={0} luz={luz * (0.25 + 0.75 * t)} />
            </g>
          );
        })()}
        <g transform={`translate(${xA} ${arco(xA) - 9}) scale(${ESC})`}>
          <g transform={`translate(0 -107) rotate(${inclina})`}>
            <path d={`M -1 -62 Q ${10 + 28 * abraco} ${-18 - 24 * abraco} ${bracoA.mx} ${-34 + bracoA.my}`} stroke="#256d76" strokeWidth={17} strokeLinecap="round" fill="none" />
            <circle cx={bracoA.mx + 3} cy={-33 + bracoA.my} r={9.5} fill="#f2c6a5" />
          </g>
        </g>
        {/* braço do amigo por cima, fechando o abraço */}
        <g transform={`translate(${xB} ${arco(xB) - 9}) scale(${-ESC} ${ESC})`} opacity={Math.min(1, abraco * 1.6)}>
          <g transform={`translate(0 -107) rotate(1)`}>
            <path d={`M -1 -60 Q 30 -22 ${20 + 50 * abraco} ${-10 - 26 * abraco}`} stroke="#d09c38" strokeWidth={17} strokeLinecap="round" fill="none" />
            <circle cx={23 + 50 * abraco} cy={-10 - 27 * abraco} r={9.5} fill="#b9794f" />
          </g>
        </g>
      </g>
    </svg>
  );
};

export const PalavraPerdao: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#231631" }}>
    <Audio src={staticFile("palavra-perdao.wav")} />
    <Cenario />
    <AbsoluteFill style={{ backgroundImage: `url(${staticFile("grao.png")})`, opacity: 0.045 }} />
    <Sequence durationInFrames={94}>
      <Texto linhas={["Ainda guarda", "essa mágoa?"]} dura={94} tamanho={124} claro modo="peso" />
    </Sequence>
    <Sequence from={96} durationInFrames={230}>
      <Versiculo dura={230} tamanho={116} grande={["“Perdoem", "como o Senhor", "lhes perdoou.”"]} resto={[]} fonte="Colossenses 3:13" quandoFonte={74} />
    </Sequence>
    <Sequence from={330} durationInFrames={116}>
      <Texto linhas={["Essa pedra", "pode virar", "ponte."]} dura={116} tamanho={142} passo={6} claro />
    </Sequence>
    <Sequence from={452}>
      <Texto linhas={["Perdoar", "abre caminho."]} dura={148} tamanho={120} passo={8} claro fica />
    </Sequence>
  </AbsoluteFill>
);
