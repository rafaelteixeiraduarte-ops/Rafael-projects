import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Boneco, calma, mix, passos } from "./BonecoPalavra";
import { Texto, Versiculo, trava } from "./PalavraAmanha";
import { mistura } from "./PersonagemPalavra";

// Story bíblico (Filipenses 4:13): a montanha parece demais. Uma corda dourada
// desce do alto, segura ele no escorregão e leva até o topo.

const CHAO = 1600;
const ESC = 1.25;
const INC = 0.55;
const TOPO = 1300;
const chao = (x: number) => (x < 0 ? 0 : x < TOPO ? -INC * x : -INC * TOPO);

const Cenario: React.FC = () => {
  const f = useCurrentFrame();
  const l = interpolate(f, [200, 340, 446, 486], [0, 0.25, 0.45, 1], trava);
  const c = (a: string, b: string) => mistura(l, a, b);

  const wx = interpolate(f, [126, 232], [0, 480], trava) + interpolate(f, [236, 248], [0, -64], calma) + interpolate(f, [282, 440], [0, 874], trava);
  const andado = interpolate(f, [126, 232, 282, 440], [0, 480, 480, 1354], trava);
  const anda = interpolate(f, [120, 130, 228, 236, 280, 290, 432, 444], [0, 1, 1, 0, 0, 1, 1, 0], trava);
  const cai = interpolate(f, [234, 246, 262, 282], [0, 1, 1, 0], calma);
  const vence = interpolate(f, [446, 466], [0, 1], calma);
  const corda = interpolate(f, [100, 124], [0, 1], calma);
  const y = chao(wx);
  const naLadeira = interpolate(wx, [0, 40, TOPO - 10, TOPO + 30], [0, 1, 1, 0], trava) * INC;
  const pes = passos(andado, ESC, 9 + 17 * anda).map((p) => ({ x: p.x, y: p.y - p.x * naLadeira })) as [{ x: number; y: number }, { x: number; y: number }];

  const inc = interpolate(f, [0, 100, 126, 232, 246, 262, 284, 436, 460], [12, 6, 14, 16, -20, -16, 16, 12, -3], calma);
  const mao = mix(vence, mix(corda, { x: 12, y: 13 }, { x: 58, y: -52 }), { x: -46, y: -108 });
  const a = (inc * Math.PI) / 180;
  const hy = -107 + 24 * cai;
  const m = { x: wx + ESC * (mao.x * Math.cos(a) - mao.y * Math.sin(a)), y: y + 8 + ESC * (hy - 7 + mao.x * Math.sin(a) + mao.y * Math.cos(a)) };
  const camX = interpolate(vence, [0, 1], [wx, 1230]);
  const camY = interpolate(vence, [0, 1], [y, -INC * TOPO]);
  const zoom = interpolate(f, [0, 94, 140, 446, 500, 600], [1.1, 1.14, 1, 1, 0.92, 0.96], calma);
  const flap = (i: number) => Math.sin(f / 5 + i) * 7;

  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
      <defs>
        <linearGradient id="ceuMt" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c("#232b3d", "#ff9a6b")} />
          <stop offset="0.85" stopColor={c("#53607a", "#ffe9bd")} />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#ceuMt)" />
      <circle cx={790} cy={1130 + 260 * (1 - l)} r={130} fill="#fff8dc" opacity={interpolate(l, [0.3, 1], [0, 1], trava)} />
      {/* serras ao fundo, descendo conforme ele sobe */}
      <g transform={`translate(${-camX * 0.1} ${-camY * 0.42})`}>
        <path d="M -200 2400 V 1430 L 80 1290 L 300 1400 L 700 940 L 860 1090 L 960 1040 L 1400 1500 V 2400 Z" fill={c("#414c66", "#e58a86")} />
        <path d="M 700 940 L 612 1041 L 660 1024 L 700 1064 L 742 1020 L 790 1034 Z" fill={c("#8a96ad", "#fff3e2")} />
      </g>
      <g transform={`translate(${-camX * 0.2} ${-camY * 0.62})`}>
        <path d="M -200 2500 V 1500 L 160 1380 L 420 1520 L 760 1400 L 1040 1530 L 1700 1400 V 2500 Z" fill={c("#36405a", "#b9688a")} />
      </g>
      {/* nuvens que ficam embaixo */}
      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform={`translate(${-60 + i * 330 + Math.sin(f / 60 + i) * 16} ${2130 - camY * 0.62 * -1 + (i % 2) * 60 - 380 * vence}) scale(1.5)`} fill="#fff6e8" opacity={0.75 * vence}>
          <circle r={62} /><circle cx={76} cy={16} r={48} /><circle cx={-70} cy={20} r={44} /><rect x={-112} y={16} width={236} height={48} rx={24} />
        </g>
      ))}

      <g transform={`translate(380 ${CHAO}) scale(${zoom}) translate(${-camX} ${-camY})`}>
        <path d={`M -1200 1800 V 0 H 0 L ${TOPO} ${-INC * TOPO} H 1500 L 2700 200 V 1800 Z`} fill={c("#2a3146", "#5a3f78")} />
        <path d={`M -1200 0 H 0 L ${TOPO} ${-INC * TOPO} H 1500`} stroke={c("#4c5873", "#8a63a6")} strokeWidth={14} strokeLinejoin="round" fill="none" />
        {/* neve no topo */}
        <path d={`M 1090 ${-INC * 1090 - 6} L ${TOPO} ${-INC * TOPO - 7} H 1502 L 1640 ${-INC * TOPO + 86} L 1570 ${-INC * TOPO + 74} L 1520 ${-INC * TOPO + 128} L 1430 ${-INC * TOPO + 70} L 1350 ${-INC * TOPO + 140} L 1270 ${-INC * TOPO + 84} L 1190 ${-INC * TOPO + 124} Z`} fill={c("#8f9bb2", "#fff8ee")} />
        {/* pedras da encosta */}
        {Array.from({ length: 16 }, (_, i) => {
          const x = -340 + i * 128;
          const d = 70 + ((i * 67) % 190);
          return x < 1080 ? <path key={i} d={`M ${x} ${chao(x) + d} l 34 -30 l 46 8 l 18 32 Z`} fill={c("#39425b", "#704f90")} /> : null;
        })}
        {/* bandeira */}
        <path d={`M 1440 ${-INC * TOPO} v -210`} stroke={c("#7a86a0", "#6b3d34")} strokeWidth={10} strokeLinecap="round" />
        <path d={`M 1440 ${-INC * TOPO - 208} q 40 ${-16 + flap(0)} 72 ${flap(1)} t 64 ${flap(2)} v 78 q -32 ${8 + flap(0)} -64 ${flap(1)} t -72 ${-flap(2)} Z`} fill={c("#8b5560", "#ff4f5e")} />

        {/* corda */}
        {corda > 0 ? (
          <g fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={corda}>
            {[26, 9].map((w) => (
              <path
                key={w}
                d={vence > 0.3
                  ? `M 1440 ${-INC * TOPO - 20} L ${TOPO} ${-INC * TOPO - 12} L 0 -12`
                  : `M 1440 ${-INC * TOPO - 150} L ${m.x} ${m.y} Q ${m.x - 40} ${m.y + 90} ${wx - 60} ${chao(wx - 60) - 8} L ${wx - 260} ${chao(wx - 260) - 8}`}
                stroke={w > 9 ? "#ffd66b" : "#ffc63d"}
                strokeWidth={w}
                opacity={w > 9 ? 0.22 : 1}
              />
            ))}
          </g>
        ) : null}
        {/* pedrinhas do escorregão */}
        {f > 234 && f < 276 ? [0, 1, 2, 3, 4].map((i) => {
          const t = (f - 234 - i * 2) / 32;
          return t > 0 && t < 1 ? <circle key={i} cx={wx - 10 - (90 + i * 26) * t} cy={y - 6 - 90 * t + (150 + i * 14) * t * t} r={8 + (i % 3) * 3} fill={c("#8792ab", "#a58abf")} opacity={1 - t * t} /> : null;
        }) : null}

        <Boneco
          x={wx}
          y={y + 8}
          esc={ESC}
          hy={hy}
          pes={cai > 0.02 ? [mix(cai, pes[0], { x: 44, y: -20 }), mix(cai, pes[1], { x: 4, y: 6 })] : pes}
          inclina={inc}
          mao={mao}
          maoFundo={mix(vence, mix(corda, { x: 20, y: 12 }, { x: 70, y: -70 }), { x: 54, y: -114 })}
          dobra={1 - 1.6 * vence}
          dobraFundo={1 - 0.6 * vence}
          calca={["#3b3350", "#564a75"]}
          sapato={["#4a2c20", "#8a5233"]}
          roupa={{ cor: c("#4f7391", "#2f9be0"), luz: c("#7393ad", "#8ccdf5"), manga: c("#3f5f7a", "#1f78b8"), mangaFundo: c("#344f67", "#185f94") }}
          cabeca={{ f, humor: interpolate(f, [0, 100, 130, 232, 240, 262, 290, 440], [0.03, 0.05, 0.3, 0.35, 0, 0.4, 0.7, 1], trava), noite: 0.25 * (1 - l), suor: f > 170 && f < 300, giro: interpolate(f, [0, 60, 94, 126, 240, 262, 290, 460], [16, -22, -22, -8, -4, -20, -12, -8], calma), olharY: f < 100 ? -1 : 0, fechado: f > 530 }}
        />
      </g>
      {/* flocos: vento no começo */}
      {Array.from({ length: 18 }, (_, i) => {
        const x = (((i * 173 - f * (5 + (i % 4))) % 1160) + 1160) % 1160 - 40;
        return <circle key={i} cx={x} cy={940 + ((i * 97 + f * 2) % 900)} r={3 + (i % 3)} fill="#e8eefb" opacity={0.5 * (1 - interpolate(l, [0.2, 0.7], [0, 1], trava))} />;
      })}
    </svg>
  );
};

export const PalavraMontanha: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#232b3d" }}>
    <Audio src={staticFile("palavra-montanha.wav")} />
    <Cenario />
    <AbsoluteFill style={{ backgroundImage: `url(${staticFile("grao.png")})`, opacity: 0.045 }} />
    <Sequence durationInFrames={94}>
      <Texto linhas={["Acha que não", "consegue?"]} dura={94} tamanho={132} claro modo="peso" />
    </Sequence>
    <Sequence from={96} durationInFrames={236}>
      <Versiculo dura={236} tamanho={124} grande={["“Tudo posso", "naquele que", "me fortalece.”"]} resto={[]} fonte="Filipenses 4:13" quandoFonte={70} />
    </Sequence>
    <Sequence from={340} durationInFrames={112}>
      <Texto linhas={["A força", "vem de Deus."]} dura={112} tamanho={132} passo={7} claro />
    </Sequence>
    <Sequence from={464}>
      <Texto linhas={["Você não", "sobe sozinho."]} dura={136} tamanho={132} passo={7} fica />
    </Sequence>
  </AbsoluteFill>
);
