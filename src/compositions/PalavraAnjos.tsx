import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { ComponentProps } from "react";
import { Boneco, calma, mix, passos } from "./BonecoPalavra";
import { Texto, Versiculo, trava } from "./PalavraAmanha";
import { mistura } from "./PersonagemPalavra";

// Story bíblico (Salmo 34:7), 30 s: ele anda sozinho à noite, com olhos no
// escuro. Sob o poste, a parede mostra sombras com asas em volta dele. Elas
// acendem, seguem com ele e o dia nasce.

const CHAO = 1610;
const ESC = 1.4;
const TELA = 520;
const ACENDE = 264;
const OURO = 420;

const PENAS = [[58, 168], [43, 184], [28, 180], [13, 164], [-3, 142], [-20, 116], [-38, 92]];
const Asa: React.FC<{ cor: string; luz: string; linha: string }> = ({ cor, luz, linha }) => (
  <g transform="translate(-14 -138)" stroke={linha} strokeWidth={3}>
    {[...PENAS].reverse().map(([a, n]) => <ellipse key={a} transform={`rotate(${a})`} cx={-n / 2} rx={n / 2} ry={21} fill={cor} />)}
    {[...PENAS].reverse().map(([a, n]) => <ellipse key={a} transform={`rotate(${a})`} cx={-n * 0.29} rx={n * 0.29} ry={16} fill={luz} />)}
  </g>
);
export const Anjo: React.FC<{ f: number; ouro: number; abre: number; i: number }> = ({ f, ouro, abre, i }) => {
  const bate = Math.sin(f / 15 + i * 1.7) * 6 + (1 - abre) * -34;
  const corpo = mistura(ouro, "#04060d", "#fff3cf");
  const asa = mistura(ouro, "#04060d", "#ffdc8c");
  const linha = mistura(ouro, "#04060d", "#efbf5f");
  return (
    <g>
      <g transform={`rotate(${-bate} -16 -132)`}><Asa cor={asa} luz={corpo} linha={linha} /></g>
      <g transform={`scale(-1 1) rotate(${-bate} -16 -132)`}><Asa cor={asa} luz={corpo} linha={linha} /></g>
      <path d={`M -26 -158 Q 0 -174 26 -158 L ${56 + Math.sin(f / 18 + i) * 4} -4 Q 0 ${16 + Math.sin(f / 14 + i) * 4} ${-56 + Math.sin(f / 18 + i) * 4} -4 Z`} fill={corpo} />
      <path d="M -24 -146 Q -30 -96 -4 -92 M 24 -146 Q 30 -96 4 -92" stroke={mistura(ouro, "#04060d", "#f3c96b")} strokeWidth={13} strokeLinecap="round" fill="none" />
      <circle cy={-194} r={29} fill={corpo} />
      <g opacity={ouro} stroke="#a8742c" strokeWidth={3.5} strokeLinecap="round" fill="none">
        <path d="M -15 -196 q 5 5 10 0 M 5 -196 q 5 5 10 0 M -7 -183 q 7 7 14 0" />
      </g>
      <ellipse cy={-240} rx={30} ry={8} stroke={mistura(ouro, "#04060d", "#ffc23d")} strokeWidth={7} fill="none" />
    </g>
  );
};
const ANJOS = [
  { x: -268, y: 6, s: 1.42, em: 286 },
  { x: 268, y: 6, s: 1.42, em: 304 },
  { x: -150, y: -262, s: 0.98, em: 326 },
  { x: 150, y: -262, s: 0.98, em: 342 },
];
const OLHOS = [[-330, 1330], [300, 1290], [560, 1400], [860, 1310], [1050, 1390], [-90, 1410]];

const Cenario: React.FC = () => {
  const f = useCurrentFrame();
  const l = interpolate(f, [OURO, 560, 740, 800], [0, 0.35, 0.55, 1], trava);
  const c = (a: string, b: string) => mistura(l, a, b);
  const wx = interpolate(f, [0, 256], [0, 700], trava) + interpolate(f, [596, 744], [0, 430], trava);
  const anda = interpolate(f, [246, 262, 590, 602, 734, 750], [1, 0, 0, 1, 1, 0], trava);
  const zoom = interpolate(f, [0, 118, 170, 720, 790, 900], [1.12, 1.17, 1, 1, 0.96, 1], calma);
  const pisca = f < ACENDE ? 0 : f < ACENDE + 14 ? (Math.floor(f / 2) % 3 ? 1 : 0.2) : 1;
  const ouro = interpolate(f, [OURO, OURO + 50], [0, 1], calma);
  const vence = interpolate(f, [752, 782], [0, 1], calma);
  const balanco = Math.sin((wx / (4 * 28 * ESC)) * 2 * Math.PI) * 26 * anda;
  const boneco: ComponentProps<typeof Boneco> = {
    x: 0,
    y: 0,
    esc: ESC,
    pes: passos(wx, ESC, 9 + 17 * anda),
    inclina: interpolate(f, [0, 250, 280, 420, 600, 740, 782], [13, 13, 4, 0, 4, 4, -3], calma),
    mao: mix(vence, { x: 12 + balanco, y: 13 - Math.abs(balanco) * 0.3 }, { x: -58, y: -94 }),
    maoFundo: mix(vence, { x: 20 - balanco, y: 12 - Math.abs(balanco) * 0.3 }, { x: 68, y: -98 }),
    dobra: 1 - 1.5 * vence,
    dobraFundo: 1 - 0.5 * vence,
    calca: ["#33405e", "#4a5c84"],
    sapato: ["#3a2420", "#64402f"],
    roupa: { cor: c("#6b3f45", "#e2574c"), luz: c("#8a5a5f", "#ff9184"), manga: c("#59333a", "#c0403a"), mangaFundo: c("#49292f", "#9d302d") },
    cabeca: {
      f,
      humor: interpolate(f, [0, 260, 330, OURO, OURO + 50, 600], [0.02, 0.06, 0.22, 0.35, 0.8, 1], trava),
      noite: 0.25 * (1 - l),
      giro: interpolate(f, [0, 60, 90, 250, 280, 330, 350, 420, 460, 600, 750, 790], [14, 14, 4, 14, -18, -18, 8, 8, -14, -5, -5, -18], calma),
      olharY: f > 270 && f < 600 ? -1.5 : 0,
      fechado: f > 830,
    },
  };

  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
      <defs>
        <linearGradient id="ceuAn" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c("#0a0e1b", "#243c86")} />
          <stop offset="0.45" stopColor={c("#121931", "#5f82d6")} />
          <stop offset="0.8" stopColor={c("#1c2542", "#ffdcae")} />
        </linearGradient>
        <radialGradient id="posteAn">
          <stop offset="0" stopColor="#ffd98c" stopOpacity={0.75} />
          <stop offset="0.5" stopColor="#ffb95a" stopOpacity={0.3} />
          <stop offset="1" stopColor="#ffb95a" stopOpacity={0} />
        </radialGradient>
        <radialGradient id="ouroAn">
          <stop offset="0" stopColor="#fff0bf" stopOpacity={0.7} />
          <stop offset="1" stopColor="#fff0bf" stopOpacity={0} />
        </radialGradient>
        <pattern id="tijoloAn" width={128} height={88} patternUnits="userSpaceOnUse">
          <path d="M 0 2 H 128 M 0 46 H 128 M 32 2 V 46 M 96 46 V 88" stroke={c("#121a30", "#a9604c")} strokeWidth={4} fill="none" />
        </pattern>
      </defs>
      <rect width={1080} height={1920} fill="url(#ceuAn)" />
      {Array.from({ length: 30 }, (_, i) => <circle key={i} cx={(i * 211) % 1080} cy={70 + ((i * 137) % 900)} r={2 + (i % 3)} fill="#fff3d0" opacity={0.3 + 0.3 * Math.sin(f / 13 + i * 2)} />)}
      <g transform={`translate(${TELA} ${CHAO}) scale(${zoom}) translate(${-TELA} ${-CHAO})`}>
        <g transform={`translate(${TELA - wx} 0)`}>
          {/* muro */}
          <rect x={-900} y={1080} width={3200} height={CHAO - 1080} fill={c("#1b2440", "#cf8066")} />
          <rect x={-900} y={1080} width={3200} height={CHAO - 1080} fill="url(#tijoloAn)" opacity={0.75} />
          <rect x={-900} y={1062} width={3200} height={24} fill={c("#242f50", "#f0b08c")} />
          {/* olhos no escuro */}
          {OLHOS.map(([x, y], i) => {
            const o = interpolate(f, [10 + i * 16, 34 + i * 16, 272, 290], [0, 1, 1, 0], trava) * (Math.sin(f / 17 + i * 2.3) > 0.94 ? 0.1 : 1);
            return (
              <g key={i} transform={`translate(${x} ${y})`} opacity={o}>
                <ellipse rx={74} ry={52} fill="#070a14" opacity={0.75} />
                <path d="M -40 -8 L -10 6 Q -28 14 -40 -8 Z M 40 -8 L 10 6 Q 28 14 40 -8 Z" fill="#ff5146" />
              </g>
            );
          })}
          {/* calçada */}
          <rect x={-900} y={CHAO - 24} width={3200} height={900} fill={c("#10162a", "#7d5a78")} />
          <rect x={-900} y={CHAO - 24} width={3200} height={86} fill={c("#1a2239", "#e3b79c")} />
          {Array.from({ length: 24 }, (_, i) => <path key={i} d={`M ${-880 + i * 130} ${CHAO - 24} l -22 86`} stroke={c("#10162a", "#c4947f")} strokeWidth={4} />)}
          {/* luz do poste */}
          <circle cx={705} cy={1400} r={560} fill="url(#posteAn)" opacity={0.8 * pisca * (1 - 0.6 * l)} />
          {[-310, 280, 1460].concat([870]).map((x, i) => (
            <g key={x}>
              <path d={`M ${x + 40} ${CHAO} V 1010 Q ${x + 40} 968 ${x - 20} 966 H ${x - 70}`} stroke={c("#0b1020", "#5b4668")} strokeWidth={15} strokeLinecap="round" fill="none" />
              <path d={`M ${x - 128} 976 H ${x - 58} L ${x - 66} 954 H ${x - 118} Z`} fill={c("#0b1020", "#5b4668")} />
              <ellipse cx={x - 93} cy={979} rx={29} ry={9} fill={i === 3 ? mistura(pisca, "#28304a", "#fff0c4") : c("#28304a", "#fff0c4")} />
            </g>
          ))}
        </g>

        {/* sombra dele no muro */}
        <g transform={`translate(${TELA + 64} ${CHAO - 26}) scale(1.16)`} style={{ filter: "brightness(0)" }} opacity={0.42 * pisca * (1 - ouro)}>
          <Boneco {...boneco} />
        </g>
        {/* anjos: primeiro sombra, depois luz */}
        <circle cx={TELA} cy={1370} r={560} fill="url(#ouroAn)" opacity={ouro * (0.7 + 0.2 * vence)} />
        {ANJOS.map((a, i) => {
          const o = interpolate(f, [a.em, a.em + 26], [0, 1], calma);
          const sobe = ouro * (Math.sin(f / 20 + i * 1.6) * 10 - 16) - 26 * (1 - ouro);
          return o > 0 ? (
            <g key={i} transform={`translate(${TELA + a.x * (1 + 0.06 * vence)} ${CHAO + a.y + sobe}) scale(${a.s})`} opacity={o * (0.45 + 0.5 * ouro)}>
              <Anjo f={f} ouro={ouro} abre={interpolate(f, [a.em, a.em + 40], [0, 1], calma)} i={i} />
            </g>
          ) : null;
        })}

        <ellipse cx={TELA} cy={CHAO + 40} rx={78} ry={11} fill="#04060d" opacity={0.35} />
        <g transform={`translate(${TELA} ${CHAO + 38})`}><Boneco {...boneco} /></g>

        {/* penas de luz */}
        {f > OURO ? Array.from({ length: 24 }, (_, i) => {
          const t = ((f + i * 31) % 150) / 150;
          const x = 60 + ((i * 197) % 960) + Math.sin(t * 7 + i) * 34;
          return <path key={i} transform={`translate(${x} ${1010 + 640 * t}) rotate(${Math.sin(t * 9 + i) * 50}) scale(${0.7 + (i % 3) * 0.25})`} d="M 0 -20 Q 13 0 0 20 Q -13 0 0 -20 Z" fill="#fff6dc" opacity={ouro * Math.sin(t * Math.PI) * 0.85} />;
        }) : null}
      </g>
    </svg>
  );
};

export const PalavraAnjos: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#0a0e1b" }}>
    <Audio src={staticFile("palavra-anjos.wav")} />
    <Cenario />
    <AbsoluteFill style={{ backgroundImage: `url(${staticFile("grao.png")})`, opacity: 0.045 }} />
    <Sequence durationInFrames={118}>
      <Texto linhas={["Se sente", "sozinho?"]} dura={118} tamanho={150} claro modo="peso" />
    </Sequence>
    <Sequence from={124} durationInFrames={286}>
      <Versiculo dura={286} tamanho={97} grande={["“O anjo do Senhor", "é sentinela", "ao redor daqueles", "que o temem,", "e os livra.”"]} resto={[]} fonte="Salmo 34:7" quandoFonte={130} />
    </Sequence>
    <Sequence from={424} durationInFrames={146}>
      <Texto linhas={["Você não vê,", "mas eles estão", "em volta."]} dura={146} tamanho={120} passo={7} claro />
    </Sequence>
    <Sequence from={584} durationInFrames={150}>
      <Texto linhas={["Quem tem fé", "não anda só."]} dura={150} tamanho={132} passo={7} claro />
    </Sequence>
    <Sequence from={750}>
      <Texto linhas={["Tem anjo", "ao seu redor."]} dura={150} tamanho={138} passo={8} claro fica />
    </Sequence>
  </AbsoluteFill>
);
