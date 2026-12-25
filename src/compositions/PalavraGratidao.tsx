import { AbsoluteFill, Audio, Easing, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Texto, Versiculo, trava } from "./PalavraAmanha";
import { Cabeca, Perna, Tronco, mistura } from "./PersonagemPalavra";

// Story bíblico (Salmo 103:2): ele só olha para o que falta na parede, e a casa
// está sem cor. Quando se lembra das bênçãos, cada uma ganha cor.

const CHAO = 1520;
const ESC = 1.4;
const calma = { ...trava, easing: Easing.inOut(Easing.cubic) };
const salto = { ...trava, easing: Easing.bezier(0.2, 1.4, 0.4, 1) };

// Quadros em que cada bênção é percebida.
const PAO = 390;
const TETO = 411;
const GENTE = 432;

// Tira a cor (e um pouco da luz) do que ainda não foi percebido.
const Cor: React.FC<{ id: string; v: number; escuro?: number; children: React.ReactNode }> = ({
  id,
  v,
  escuro = 0.62,
  children,
}) => {
  const k = escuro + (1 - escuro) * v;
  return (
    <>
      <filter id={id} x="-30%" y="-30%" width="160%" height="160%" colorInterpolationFilters="sRGB">
        <feColorMatrix type="saturate" values={String(0.08 + 0.92 * v)} />
        <feColorMatrix type="matrix" values={`${k * (0.9 + 0.1 * v)} 0 0 0 0  0 ${k * (0.97 + 0.03 * v)} 0 0 0  0 0 ${k * (1.12 - 0.12 * v)} 0 0  0 0 0 1 0`} />
      </filter>
      <g filter={`url(#${id})`}>{children}</g>
    </>
  );
};

const Cachorro: React.FC<{ f: number; feliz: number }> = ({ f, feliz }) => (
  <g>
    <g transform={`translate(-44 -14) rotate(${Math.sin(f / (6 - 3 * feliz)) * (5 + 20 * feliz)})`}>
      <path d="M 0 0 Q -34 -8 -40 -44" stroke="#d9984a" strokeWidth={15} strokeLinecap="round" fill="none" />
    </g>
    <path d="M -50 0 C -66 -48 -34 -92 6 -112 L 42 -98 C 46 -64 42 -34 46 0 Z" fill="#d9984a" />
    <path d="M 30 -84 C 46 -64 42 -34 46 0 L 24 0 C 26 -34 18 -60 30 -84 Z" fill="#edbd7b" />
    <ellipse cx={-22} cy={-24} rx={31} ry={25} fill="#c98638" />
    <path d="M -34 -4 L 6 -4 M 22 -4 L 56 -4" stroke="#edbd7b" strokeWidth={13} strokeLinecap="round" />
    <g transform={`translate(32 -118) rotate(${-14 * feliz})`}>
      {feliz > 0.5 ? <path d="M 26 16 Q 28 34 37 32 Q 44 28 40 14 Z" fill="#e8737a" /> : null}
      <ellipse cx={0} cy={-10} rx={32} ry={30} fill="#d9984a" />
      <path d="M 14 -8 Q 50 -14 54 2 Q 54 18 26 18 Q 8 16 14 -8 Z" fill="#edbd7b" />
      <ellipse cx={50} cy={-6} rx={7.5} ry={6} fill="#2b1c18" />
      <path d="M 24 12 Q 36 16 46 9" stroke="#2b1c18" strokeWidth={3} strokeLinecap="round" fill="none" />
      <circle cx={12} cy={-16} r={4.6} fill="#2b1c18" />
      <circle cx={13.5} cy={-17.8} r={1.5} fill="#fff" />
      <path d="M -10 -38 Q -40 -26 -30 12 Q -10 12 0 -24 Z" fill="#a9692a" />
    </g>
  </g>
);

const Cenario: React.FC = () => {
  const f = useCurrentFrame();
  const sol = interpolate(f, [150, 350], [0, 1], calma);
  const pao = interpolate(f, [PAO, PAO + 16], [0, 1], trava);
  const teto = interpolate(f, [TETO, TETO + 26], [0, 1], trava);
  const gente = interpolate(f, [GENTE, GENTE + 18], [0, 1], trava);
  const pula = (em: number) => 1 + 0.12 * Math.sin(interpolate(f, [em, em + 16], [0, Math.PI], trava));
  const falta = interpolate(f, [96, 150], [1, 0], trava);

  const humor = interpolate(f, [0, 110, 330, PAO, GENTE, GENTE + 16], [0.02, 0.05, 0.4, 0.5, 0.7, 1], trava);
  const cabeca = interpolate(
    f,
    [0, 100, 140, 352, 372, GENTE, GENTE + 16, 510, 530],
    [-16, -16, -4, -4, 10, 10, 0, 0, 9],
    calma,
  );
  const peito = interpolate(f, [496, 524], [0, 1], salto);
  const zoom = interpolate(f, [0, 92, 140, 360, 420, 486, 560], [1.07, 1.09, 1, 1, 1.03, 1.03, 1.07], calma);
  const respira = Math.sin(f / 22) * 0.7;
  const parede = mistura(teto, "#3a4252", "#a4452f");

  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
      <defs>
        <radialGradient id="quente" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffcf80" stopOpacity={0.6} />
          <stop offset="1" stopColor="#ffb35e" stopOpacity={0} />
        </radialGradient>
        <linearGradient id="raio" gradientUnits="userSpaceOnUse" x1="170" y1="1200" x2="500" y2="1640">
          <stop offset="0" stopColor="#ffe2a0" stopOpacity={0.5} />
          <stop offset="1" stopColor="#ffe2a0" stopOpacity={0} />
        </linearGradient>
        <linearGradient id="sombraTopo" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1c1418" stopOpacity={0.42} />
          <stop offset="1" stopColor="#1c1418" stopOpacity={0} />
        </linearGradient>
        <clipPath id="vidro">
          <rect x={64} y={1096} width={206} height={236} rx={8} />
        </clipPath>
      </defs>
      <rect width={1080} height={1920} fill={parede} />
      <g transform={`translate(520 ${CHAO}) scale(${zoom}) translate(-520 ${-CHAO})`}>
        <circle cx={560} cy={1300} r={640} fill="url(#quente)" opacity={0.75 * teto} />

        {/* piso e rodapé */}
        <rect x={-200} y={CHAO} width={1500} height={700} fill={mistura(teto, "#2b303c", "#6a3223")} />
        <rect x={-200} y={CHAO - 26} width={1500} height={26} fill={mistura(teto, "#4a5262", "#e9c79a")} />
        {[1588, 1674, 1786].map((y, i) => (
          <path
            key={y}
            d={`M -200 ${y} H 1300 M ${180 + i * 210} ${y} V ${y + 112} M ${760 + i * 90} ${y} V ${y + 112}`}
            stroke={mistura(teto, "#232833", "#552619")}
            strokeWidth={5}
          />
        ))}
        <Cor id="tapete" v={teto}>
          <ellipse cx={560} cy={1610} rx={430} ry={62} fill="#e2b04a" />
          <ellipse cx={560} cy={1610} rx={362} ry={47} fill="#2f7f83" />
          <ellipse cx={560} cy={1610} rx={286} ry={33} fill="#f0d9a8" />
        </Cor>

        {/* janela: a chuva para e o sol entra */}
        <g clipPath="url(#vidro)">
          <rect x={64} y={1096} width={206} height={236} fill={mistura(sol, "#66707f", "#ffd98a")} />
          <circle cx={196} cy={1290 - 118 * sol} r={36} fill="#fff4cf" opacity={sol} />
          <path d="M 40 1300 Q 130 1236 300 1292 L 300 1360 L 40 1360 Z" fill={mistura(sol, "#4b5563", "#7fae6b")} />
          {Array.from({ length: 16 }, (_, i) => {
            const y = 1080 + ((f * 13 + i * 71) % 280);
            const x = 66 + ((i * 47) % 206);
            return <path key={i} d={`M ${x} ${y} l -5 26`} stroke="#b9c4d2" strokeWidth={3} strokeLinecap="round" opacity={0.75 * (1 - Math.min(1, sol * 1.8))} />;
          })}
        </g>
        <path d="M 64 1096 H 270 V 1332 H 64 Z M 167 1096 V 1332 M 64 1210 H 270" fill="none" stroke={mistura(Math.max(sol * 0.5, teto), "#7a8494", "#f3dfbb")} strokeWidth={13} strokeLinejoin="round" />
        <rect x={42} y={1334} width={250} height={18} rx={6} fill={mistura(Math.max(sol * 0.5, teto), "#7a8494", "#f3dfbb")} />
        <path d="M 74 1106 L 262 1106 L 900 1700 L 380 1700 Z" fill="url(#raio)" opacity={sol * 0.55} />

        {/* o que falta: um quadro que não existe */}
        <g opacity={falta} transform={`translate(700 1166) scale(${1 + 0.025 * Math.sin(f / 9)})`}>
          <rect x={-86} y={-72} width={172} height={144} rx={8} fill="none" stroke="#ffe9c2" strokeWidth={7} strokeDasharray="20 15" strokeDashoffset={-f * 0.7} strokeLinecap="round" />
          <path d="M -14 -16 Q -12 -36 6 -34 Q 26 -30 18 -10 Q 12 0 2 4 L 2 14" stroke="#ffe9c2" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <circle cx={2} cy={33} r={5.5} fill="#ffe9c2" />
        </g>

        {/* quem ama ele: sempre esteve ali */}
        <Cor id="mae" v={gente} escuro={0.5}>
          <g transform={`translate(934 ${CHAO - 8}) scale(${-ESC * 0.96} ${ESC * 0.96})`}>
            <Perna x={-12} y={0} hy={-106} cor="#dba784" sapato="#7a3b3f" />
            <Perna x={10} y={0} hy={-106} cor="#f2c6a5" sapato="#93484b" />
            <g transform={`translate(0 -106) rotate(${2 + respira})`}>
              <path d="M -24 10 L 26 10 L 42 74 Q 0 88 -40 74 Z" fill="#3d8063" />
              <path d="M 10 10 L 26 10 L 42 74 Q 30 80 18 82 Z" fill="#5da583" />
              <g transform="translate(-2 -116)">
                <Cabeca f={f + 31} humor={0.55 + 0.45 * gente} noite={0} penteado="coque" giro={3 + 5 * peito} fechado={f > 536} />
              </g>
              <Tronco cor="#3d8063" luz="#5da583" />
              <path d="M 0 -62 Q 18 -22 50 -32" stroke="#336d54" strokeWidth={16} strokeLinecap="round" fill="none" />
              <circle cx={54} cy={-33} r={9} fill="#f2c6a5" />
            </g>
          </g>
        </Cor>

        {/* mesa e pão */}
        <Cor id="mesa" v={Math.max(teto, pao * 0.5)}>
          <path d={`M 590 1330 L 578 ${CHAO + 14} M 832 1330 L 844 ${CHAO + 14}`} stroke="#8a4d2c" strokeWidth={20} strokeLinecap="round" />
          <rect x={556} y={1312} width={310} height={24} rx={8} fill="#b06a3b" />
          <path d="M 618 1310 H 804 V 1362 L 780 1376 L 757 1362 L 734 1376 L 711 1362 L 688 1376 L 665 1362 L 642 1376 L 618 1362 Z" fill="#f3e3c4" />
        </Cor>
        <Cor id="pao" v={pao}>
          <g transform={`translate(684 1310) scale(${pula(PAO)})`}>
            <ellipse cx={0} cy={-4} rx={76} ry={9} fill="#e9eef0" />
            <path d="M -62 -8 C -76 -50 -36 -66 0 -66 C 36 -66 76 -50 62 -8 Z" fill="#d98c3c" />
            <path d="M -50 -32 C -48 -54 -20 -60 4 -60 C -14 -50 -28 -42 -50 -32 Z" fill="#efb468" />
            <path d="M -30 -52 L -18 -30 M -4 -58 L 8 -34 M 22 -56 L 34 -32" stroke="#f7d9a0" strokeWidth={7} strokeLinecap="round" />
          </g>
          <g transform={`translate(806 1310) scale(${pula(PAO + 5)})`}>
            <path d="M 21 -40 q 22 0 20 16 q -2 14 -22 12" stroke="#2f7f83" strokeWidth={7} fill="none" />
            <path d="M -23 -48 H 23 L 19 -4 Q 0 2 -19 -4 Z" fill="#2f7f83" />
            <path d="M 9 -48 H 23 L 19 -4 L 8 -1 Z" fill="#4da3a3" />
          </g>
        </Cor>
        {[0, 1].map((i) => {
          const s = Math.sin(f / 14 + i * 2) * 7;
          return (
            <path
              key={i}
              d={`M ${798 + i * 17} 1248 q ${s} -16 0 -30 q ${-s} -16 0 -30`}
              stroke="#fff1d6"
              strokeWidth={5}
              strokeLinecap="round"
              fill="none"
              opacity={0.55 * pao}
            />
          );
        })}

        <Cor id="cao" v={gente}>
          <g transform={`translate(196 ${CHAO + 66}) scale(1.22)`}>
            <Cachorro f={f} feliz={gente} />
          </g>
        </Cor>

        {/* personagem */}
        <Cor id="ele" v={interpolate(f, [150, 330, GENTE, GENTE + 20], [0.35, 0.65, 0.75, 1], trava)} escuro={0.86}>
          <g transform={`translate(440 ${CHAO - 2}) scale(${ESC})`}>
            <Perna x={-15} y={0} hy={-109} cor="#2b3a5e" sapato="#4a2c20" />
            <Perna x={11} y={0} hy={-109} cor="#3b4f7d" sapato="#6b3f2b" />
            <g transform={`translate(0 -109) rotate(${interpolate(humor, [0, 1], [7, 1]) + respira})`}>
              <path d={`M 4 -62 Q 24 -30 ${20 + 6 * peito} ${4 - 4 * peito}`} stroke="#22626a" strokeWidth={16} strokeLinecap="round" fill="none" />
              <circle cx={20 + 6 * peito} cy={7 - 4 * peito} r={9} fill="#dba784" />
              <g transform="translate(-2 -116)">
                <Cabeca f={f} humor={humor} noite={0} giro={cabeca} olharY={f < 110 ? -2 : f > 360 && f < GENTE ? 2 : 0} fechado={f > 526} />
              </g>
              <Tronco cor="#2c7d86" luz="#55a9ab" />
              <path
                d={`M -2 -62 Q ${-22 + 0 * peito} ${-28 - 2 * peito} ${-8 + 20 * peito} ${6 - 50 * peito}`}
                stroke="#246a73"
                strokeWidth={17}
                strokeLinecap="round"
                fill="none"
              />
              <circle cx={-8 + 22 * peito} cy={9 - 54 * peito} r={9.5} fill="#f2c6a5" />
            </g>
          </g>
        </Cor>
      </g>
      <rect width={1080} height={900} fill="url(#sombraTopo)" />
    </svg>
  );
};

export const PalavraGratidao: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#3a4252" }}>
    <Audio src={staticFile("palavra-gratidao.wav")} />
    <Cenario />
    <AbsoluteFill style={{ backgroundImage: `url(${staticFile("grao.png")})`, opacity: 0.045 }} />
    <Sequence durationInFrames={92}>
      <Texto linhas={["Só enxerga", "o que falta?"]} dura={92} tamanho={146} claro modo="peso" />
    </Sequence>
    <Sequence from={94} durationInFrames={260}>
      <Versiculo
        dura={260}
        tamanho={124}
        tamanhoResto={78}
        grande={["“Bendiga o", "Senhor a", "minha alma!"]}
        resto={["Não esqueça nenhuma", "de suas bênçãos!”"]}
        fonte="Salmo 103:2"
      />
    </Sequence>
    <Sequence from={360} durationInFrames={122}>
      <Texto
        linhas={["Olhe de novo."]}
        dura={122}
        tamanho={128}
        passo={4}
        claro
        apoio={[
          { texto: "Tem pão na mesa.", em: PAO - 364 },
          { texto: "Tem um teto.", em: TETO - 364 },
          { texto: "Tem quem te ama.", em: GENTE - 364 },
        ]}
      />
    </Sequence>
    <Sequence from={488}>
      <Texto linhas={["Antes de pedir,", "agradeça."]} dura={112} tamanho={118} passo={7} destaque={190} claro fica />
    </Sequence>
  </AbsoluteFill>
);
