import {
  AbsoluteFill,
  Audio,
  Easing,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { Texto, Versiculo, trava } from "./PalavraAmanha";
import { Cabeca, Perna, Tronco, mistura } from "./PersonagemPalavra";

// Story bíblico (Salmo 119:105): travessia de um lago à noite. A lamparina só
// mostra a próxima pedra; as pedras já pisadas continuam acesas e, no fim,
// a câmera abre e revela o caminho inteiro.

const PASSO = 40; // quadros por passo (a trilha toca uma nota a cada pisada)
const VAO = 150; // distância entre as pedras
const AGUA = 1450;
const ESCALA = 1.5;
const MARGEM = 18; // a margem com a casa começa na pedra 18

const pedraY = (i: number) => AGUA + Math.sin(i * 2.3) * 7;
const suave = (t: number) => t * t * (3 - 2 * t);

const andar = (f: number) => {
  const k = Math.floor(f / PASSO);
  const p = suave(Math.min(1, ((f / PASSO) % 1) * 1.18));
  return { k, p, corpo: (k - 0.5 + p) * VAO };
};

const Pessoa: React.FC<{ f: number; brilho: number }> = ({ f, brilho }) => {
  const { k, p, corpo } = andar(f);
  const chao = pedraY(k) - 8;
  const px = (x: number) => (x - corpo) / ESCALA;
  const apoio = { x: px(k * VAO) - 5, y: 0 };
  const y0 = (pedraY(k - 1) - pedraY(k)) / ESCALA;
  const y1 = (pedraY(k + 1) - pedraY(k)) / ESCALA;
  const balanca = {
    x: px((k - 1 + 2 * p) * VAO) - 5,
    y: y0 + (y1 - y0) * p - Math.sin(p * Math.PI) * 26,
  };
  const hy = -(96 + 9 * Math.sin(p * Math.PI)) - 5;
  const solto = Math.sin((f / PASSO) * Math.PI) * 12;
  // Começa com medo, olhando para baixo; a Palavra acende o rosto.
  const humor = interpolate(f, [0, 110, 210, 330, 390], [0, 0.05, 0.5, 0.7, 1], trava);
  const cabeca = interpolate(f, [0, 96, 130, 330, 362, 440, 470], [9, 9, -9, -9, 8, 8, -4], trava);
  const olhar = interpolate(f, [0, 96, 130, 330, 362, 440, 470], [2, 2, -1.5, -1.5, 2, 2, 0], trava);
  const giro = Math.sin((f / PASSO) * Math.PI * 2 - 0.6) * 7;
  const perto = <Perna {...(k % 2 ? balanca : apoio)} hy={hy} cor="#3a6466" sapato="#6b3f2b" />;
  const longe = <Perna {...(k % 2 ? apoio : balanca)} hy={hy} cor="#26494a" sapato="#4a2c20" />;
  return (
    <g transform={`translate(${corpo} ${chao}) scale(${ESCALA})`}>
      {longe}
      {perto}
      <g transform={`translate(0 ${hy}) rotate(5)`}>
        <path d={`M -4 -62 Q -26 -34 ${-26 + solto} ${2 - Math.abs(solto) * 0.2}`} stroke="#93402a" strokeWidth={16} fill="none" strokeLinecap="round" />
        <circle cx={-26 + solto} cy={6 - Math.abs(solto) * 0.2} r={8.5} fill="#dba784" />
        <g transform="translate(-2 -116)">
          <Cabeca f={f} humor={humor} noite={0} giro={-5 + cabeca} olharY={olhar} />
        </g>
        <Tronco cor="#c25a3c" luz="#e88a55" brilho={brilho} />
        {/* braço que segura a lamparina */}
        <path d="M 2 -66 Q 26 -40 60 -52" stroke="#a94a30" strokeWidth={16} fill="none" strokeLinecap="round" />
        <circle cx={62} cy={-53} r={9} fill="#f2c6a5" />
        <g transform={`translate(63 -50) rotate(${giro - 5})`}>
          <path d="M -11 20 Q 0 -8 11 20" stroke="#d9b36a" strokeWidth={4} fill="none" />
          <rect x={-14} y={19} width={28} height={7} rx={3} fill="#d9b36a" />
          <rect x={-12} y={26} width={24} height={33} rx={5} fill="#ffe9ad" />
          <path d="M 0 32 Q 9 45 0 54 Q -9 45 0 32 Z" fill="#f2912e" />
          <rect x={-15} y={58} width={30} height={7} rx={3} fill="#d9b36a" />
        </g>
      </g>
    </g>
  );
};

const Pedra: React.FC<{ i: number; luz: number; f: number }> = ({ i, luz, f }) => {
  const y = pedraY(i);
  const rx = 54 + (((i * 7) % 5) + 5) % 5 * 2;
  return (
    <g transform={`translate(${i * VAO} ${y})`}>
      {/* reflexo na água */}
      {[0, 1, 2, 3].map((n) => (
        <rect
          key={n}
          x={-rx * (0.8 - n * 0.15) + Math.sin(f / 15 + n * 1.7 + i) * 6}
          y={42 + n * 24}
          width={rx * 2 * (0.8 - n * 0.15)}
          height={6}
          rx={3}
          fill="#f0a24a"
          opacity={luz * (0.5 - n * 0.11)}
        />
      ))}
      <path d={`M ${-rx} 0 Q ${-rx + 4} 30 ${-rx * 0.6} 32 L ${rx * 0.6} 32 Q ${rx - 4} 30 ${rx} 0 Z`} fill={mistura(luz, "#0b2326", "#8a4a2c")} />
      <ellipse rx={rx} ry={14} fill={mistura(luz, "#123236", "#f4b765")} />
    </g>
  );
};

// Taboas à beira do caminho, iluminadas só quando a lamparina passa.
const Taboa: React.FC<{ x: number; y: number; luz: number; f: number; tam: number }> = ({ x, y, luz, f, tam }) => {
  const v = Math.sin(f / 26 + x) * 5;
  const verde = mistura(luz, "#0d2a2b", "#7f9a55");
  return (
    <g transform={`translate(${x} ${y}) scale(${tam})`} strokeLinecap="round" fill="none">
      <path d={`M 0 0 Q 2 -110 ${10 + v} -210`} stroke={verde} strokeWidth={6} />
      <path d={`M ${8 + v * 0.8} -168 L ${10 + v} -206`} stroke={mistura(luz, "#0f2524", "#a5623a")} strokeWidth={19} />
      <path d={`M 8 0 Q 34 -70 ${66 + v} -128`} stroke={verde} strokeWidth={8} />
      <path d={`M -6 0 Q -24 -80 ${-52 + v} -156`} stroke={verde} strokeWidth={8} />
    </g>
  );
};

const mata = (base: number, alt: number, sem: number) => {
  let d = `M -1600 ${AGUA + 4}`;
  for (let x = -1600; x <= 5200; x += 70) {
    const h = base + alt * (0.5 + 0.5 * Math.sin(x * 0.0061 + sem)) * (0.6 + 0.4 * Math.sin(x * 0.019 + sem * 3));
    d += ` L ${x} ${AGUA - h} L ${x + 35} ${AGUA - h - 60 - 34 * Math.sin(x * 0.7 + sem)}`;
  }
  return `${d} L 5270 ${AGUA + 4} Z`;
};
const MATA1 = mata(150, 170, 1);
const MATA2 = mata(60, 120, 4);

const Cenario: React.FC = () => {
  const f = useCurrentFrame();
  const { corpo } = andar(f);
  const eased = { ...trava, easing: Easing.inOut(Easing.cubic) };
  const abre = interpolate(f, [470, 566], [0, 1], eased);
  const zoom = interpolate(abre, [0, 1], [1, 0.5]);
  const telaX = interpolate(abre, [0, 1], [400, 560]);
  const camX = f / PASSO * VAO - VAO * 0.5; // câmera contínua, sem o vaivém do passo
  const pivo = AGUA;
  const mundo = `translate(${telaX} ${pivo}) scale(${zoom}) translate(${-camX} ${-pivo})`;
  const fundo = (par: number) =>
    `translate(${telaX} ${pivo}) scale(${interpolate(abre, [0, 1], [1, 0.72])}) translate(${-camX * par - 300} ${-pivo})`;

  // A luz cresce quando o versículo é lido.
  const luz = interpolate(f, [104, 230], [0.72, 1.25], eased) + Math.sin(f / 4.1) * 0.012 + Math.sin(f / 2.7) * 0.01;
  const lx = corpo + 100;
  const ly = AGUA - 195;
  const alcance = (x: number) => Math.max(0, 1 - Math.abs(x - lx) / (260 * luz)) ** 0.7;

  const pedras = Array.from({ length: MARGEM + 11 }, (_, n) => n - 11);
  const pisada = (i: number) => interpolate(f, [i * PASSO - 10, i * PASSO + 2], [0, 1], trava);
  const casa = interpolate(f, [500, 545], [0, 1], trava);

  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
      <defs>
        <linearGradient id="noite" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#04110f" />
          <stop offset="0.5" stopColor="#082422" />
          <stop offset="0.76" stopColor="#12403c" />
        </linearGradient>
        <linearGradient id="lago" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0d3233" />
          <stop offset="1" stopColor="#041213" />
        </linearGradient>
        <radialGradient id="halo">
          <stop offset="0" stopColor="#ffcf7d" stopOpacity={0.85} />
          <stop offset="0.25" stopColor="#f3a24b" stopOpacity={0.42} />
          <stop offset="0.6" stopColor="#c96f35" stopOpacity={0.13} />
          <stop offset="1" stopColor="#8a4a2c" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#noite)" />
      <path d={MATA1} transform={fundo(0.25)} fill="#0b2b2a" />
      <path d={MATA2} transform={fundo(0.45)} fill="#071f1f" />
      <rect y={AGUA} width={1080} height={1920 - AGUA} fill="url(#lago)" />

      <g transform={mundo}>
        <circle cx={lx} cy={ly} r={620 * luz} fill="url(#halo)" />
        {/* brilho da lamparina na água */}
        {Array.from({ length: 9 }, (_, n) => {
          const w = (150 - n * 11) * luz;
          return (
            <rect
              key={n}
              x={lx - w / 2 + Math.sin(f / 12 + n * 1.9) * 12}
              y={AGUA + 78 + n * 32}
              width={w}
              height={7}
              rx={3.5}
              fill="#ffc874"
              opacity={0.42 - n * 0.04}
            />
          );
        })}

        {/* margem com a casa */}
        <path
          d={`M ${MARGEM * VAO - 80} ${AGUA + 24} Q ${MARGEM * VAO + 20} ${AGUA - 40} ${MARGEM * VAO + 260} ${AGUA - 74} L ${MARGEM * VAO + 2600} ${AGUA - 130} L ${MARGEM * VAO + 2600} ${AGUA + 24} Z`}
          fill="#0a2624"
        />
        <g transform={`translate(${MARGEM * VAO + 260} ${AGUA - 66})`} opacity={casa}>
          <circle cx={90} cy={-90} r={420} fill="url(#halo)" opacity={0.75} />
          <rect x={0} y={-150} width={190} height={156} fill="#3d2a22" />
          <path d="M -30 -146 L 95 -250 L 220 -146 Z" fill="#6b3a28" />
          <rect x={26} y={-112} width={52} height={52} rx={4} fill="#ffdc8c" />
          <path d="M 112 6 L 112 -84 Q 137 -112 162 -84 L 162 6 Z" fill="#ffc262" />
        </g>

        {pedras.map((i) => (
          <Taboa
            key={`t${i}`}
            x={i * VAO + 62}
            y={AGUA + 6}
            tam={0.62 + (((i * 5) % 4) + 4) % 4 * 0.12}
            luz={alcance(i * VAO + 62)}
            f={f}
          />
        )).filter((_, n) => n % 3 !== 1)}
        {pedras.map((i) => (
          <Pedra key={i} i={i} f={f} luz={Math.max(alcance(i * VAO) * 0.95, pisada(i) * 0.85)} />
        ))}
        <Pessoa f={f} brilho={0.9} />
      </g>
    </svg>
  );
};

export const PalavraLampada: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#04110f" }}>
    <Audio src={staticFile("palavra-lampada.wav")} />
    <Cenario />
    <AbsoluteFill style={{ backgroundImage: `url(${staticFile("grao.png")})`, opacity: 0.045 }} />
    <Sequence durationInFrames={100}>
      <Texto linhas={["Não dá pra ver", "o caminho", "todo?"]} dura={100} tamanho={122} claro modo="peso" />
    </Sequence>
    <Sequence from={102} durationInFrames={256}>
      <Versiculo
        dura={256}
        tamanho={120}
        tamanhoResto={72}
        grande={["“A tua palavra", "é lâmpada"]}
        resto={["que ilumina os", "meus passos e luz que", "clareia o meu caminho.”"]}
        fonte="Salmo 119:105"
      />
    </Sequence>
    <Sequence from={362} durationInFrames={116}>
      <Texto
        linhas={["Lâmpada não", "mostra a", "estrada toda."]}
        dura={116}
        tamanho={118}
        passo={3}
        claro
        apoio={[{ texto: "Mostra o próximo passo.", em: 42 }]}
      />
    </Sequence>
    <Sequence from={484}>
      <Texto linhas={["Dê esse passo.", "Deus vai", "com você."]} dura={116} tamanho={126} passo={6} claro fica />
    </Sequence>
  </AbsoluteFill>
);
