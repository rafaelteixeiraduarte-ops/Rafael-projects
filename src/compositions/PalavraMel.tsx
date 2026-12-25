import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Boneco, calma, mix, salto } from "./BonecoPalavra";
import { FONTE, Texto, Versiculo, trava } from "./PalavraAmanha";
import { mistura } from "./PersonagemPalavra";

// Story bíblico (Provérbios 16:24): as palavras dele saem com espinho. Depois,
// cada palavra boa vira um pedaço de favo de mel.

const CHAO = 1610;
const ESC = 1.4;
const R = 104;
const hexa = (r: number) => Array.from({ length: 6 }, (_, i) => `${i ? "L" : "M"} ${Math.sin((i * Math.PI) / 3) * r} ${-Math.cos((i * Math.PI) / 3) * r}`).join(" ") + " Z";
const W = R * Math.sqrt(3) + 10;
const FAVO = [
  { t: ["oi!"], x: 0, y: 0, em: 340, cor: "#ffb629" },
  { t: ["obri-", "gado"], x: -1, y: 0, em: 356, cor: "#ffc94d" },
  { t: ["por", "favor"], x: 1, y: 0, em: 372, cor: "#ffa51c" },
  { t: ["des-", "culpa"], x: -0.5, y: -1, em: 388, cor: "#ffa51c" },
  { t: ["conte", "comigo"], x: 0.5, y: -1, em: 404, cor: "#ffc94d" },
];

const Abelha: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <ellipse cx={-4} cy={-17} rx={11} ry={17 * (0.6 + 0.4 * Math.abs(Math.sin(f / 1.3)))} fill="#ffffff" opacity={0.8} transform="rotate(-18)" />
    <ellipse cx={0} cy={0} rx={23} ry={16} fill="#ffcf3d" />
    <path d="M -9 -14 Q -4 0 -9 14 M 2 -16 Q 7 0 2 16" stroke="#2b2430" strokeWidth={6} fill="none" />
    <circle cx={15} cy={-3} r={2.6} fill="#2b2430" />
    <path d="M 17 -13 Q 22 -22 28 -20" stroke="#2b2430" strokeWidth={3} fill="none" strokeLinecap="round" />
  </g>
);

const Cenario: React.FC = () => {
  const f = useCurrentFrame();
  const l = interpolate(f, [180, 330, 450], [0, 0.4, 1], trava);
  const c = (a: string, b: string) => mistura(l, a, b);
  const zoom = interpolate(f, [0, 94, 150, 480, 590], [1.1, 1.14, 1, 1, 1.04], calma);
  const ruim = interpolate(f, [0, 150, 196], [1, 1, 0], trava);
  const fala = f < 96 || (f > 336 && f < 420) ? Math.max(0, Math.sin(f / 2.7)) * 0.35 : 0;
  const pensa = interpolate(f, [196, 214, 296, 312], [0, 1, 1, 0], calma);
  const abre = interpolate(f, [440, 464], [0, 1], calma);
  const xA = 236;
  const xB = 846;

  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
      <defs>
        <linearGradient id="fundoMel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c("#26262e", "#0c5553")} />
          <stop offset="0.8" stopColor={c("#474650", "#3fa58e")} />
        </linearGradient>
        <radialGradient id="brilhoMel">
          <stop offset="0" stopColor="#ffe9a8" stopOpacity={0.6} />
          <stop offset="1" stopColor="#ffe9a8" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#fundoMel)" />
      <g transform={`translate(540 ${CHAO}) scale(${zoom}) translate(-540 ${-CHAO})`}>
        <path d="M -300 1720 V 1500 Q 40 1420 400 1490 T 1000 1470 T 1500 1500 V 1720 Z" fill={c("#33333c", "#1f7f70")} />
        <rect x={-300} y={CHAO - 20} width={1800} height={900} fill={c("#26262d", "#12584f")} />
        {/* flores secas que abrem */}
        {Array.from({ length: 11 }, (_, i) => {
          const x = -10 + i * 110;
          const s = interpolate(f, [352 + ((i * 7) % 11) * 8, 378 + ((i * 7) % 11) * 8], [0, 1], calma);
          const v = Math.sin(f / 18 + i) * 4;
          const h = 64 + ((i * 37) % 40);
          const y = CHAO + 96 + (i % 3) * 54;
          return (
            <g key={i} transform={`translate(${x} ${y})`}>
              <path d={`M 0 0 Q ${v} ${-h * 0.6} ${v + 14 * (1 - s)} ${-h + 12 * (1 - s)}`} stroke={c("#4a4a50", "#4fb884")} strokeWidth={7} strokeLinecap="round" fill="none" />
              <g transform={`translate(${v + 14 * (1 - s)} ${-h + 12 * (1 - s)}) scale(${0.35 + 0.65 * s})`}>
                {[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={Math.cos((a * Math.PI) / 180) * 17} cy={Math.sin((a * Math.PI) / 180) * 17} r={14} fill={mistura(s, "#5b5a62", ["#ff8fa8", "#ffffff", "#ffb06b"][i % 3])} />)}
                <circle r={11} fill={mistura(s, "#4a4950", "#ffd34a")} />
              </g>
            </g>
          );
        })}
        <circle cx={540} cy={1070} r={430} fill="url(#brilhoMel)" opacity={interpolate(f, [340, 420], [0, 1], trava)} />

        <Boneco
          x={xA}
          y={CHAO + 30}
          esc={ESC}
          pes={[{ x: 13, y: 0 }, { x: -14, y: 0 }]}
          inclina={interpolate(f, [0, 150, 200, 310, 340, 464], [9, 9, 4, 2, 4, -2], calma) + fala * 2}
          mao={{ x: 12 - 4 * pensa, y: 13 }}
          maoFundo={mix(abre, mix(pensa, mix(ruim, { x: 22, y: 10 }, { x: 74, y: -60 + fala * 20 }), { x: 36, y: -84 }), { x: 66, y: -86 })}
          dobraFundo={1 - 1.6 * abre}
          calca={["#2f3a5e", "#43538a"]}
          sapato={["#3a2420", "#64402f"]}
          roupa={{ cor: c("#8b4a44", "#ff7a59"), luz: c("#a6665e", "#ffab91"), manga: c("#733c37", "#d85a3b"), mangaFundo: c("#62322e", "#b4462b") }}
          cabeca={{ f, humor: interpolate(f, [0, 200, 310, 344, 440], [0, 0.05, 0.4, 0.85, 1], trava) , raiva: 0.75 * ruim, noite: 0.3 * (1 - l), giro: interpolate(f, [0, 150, 206, 300, 340], [2, 2, 10, 6, -4], calma) - fala * 8, olharY: pensa > 0.5 ? 1.5 : 0, fechado: f > 530 }}
        />
        <Boneco
          x={xB}
          y={CHAO + 30}
          esc={ESC * 0.96}
          lado={-1}
          pes={[{ x: 13, y: 0 }, { x: -14, y: 0 }]}
          inclina={interpolate(f, [0, 90, 330, 420, 464], [2, 12, 12, 2, -2], calma) + Math.sin(f / 22) * 0.6}
          mao={mix(abre, { x: 12, y: 13 }, { x: 24, y: -44 })}
          maoFundo={{ x: 20, y: 12 }}
          calca={["#4a4266", "#645a8a"]}
          sapato={["#5a2f3a", "#8a4456"]}
          roupa={{ cor: c("#7a7362", "#ffe0a3"), luz: c("#968e7b", "#fff3d6"), manga: c("#686253", "#eec074"), mangaFundo: c("#575245", "#d6a354") }}
          cabeca={{ f: f + 26, humor: interpolate(f, [0, 60, 330, 400, 440], [0.3, 0.02, 0.08, 0.7, 1], trava), noite: 0.3 * (1 - l), penteado: "coque", giro: interpolate(f, [0, 90, 330, 400, 440], [0, 18, 18, 0, -6], calma), olharY: f > 50 && f < 340 ? 2 : 0, fechado: f > 530 }}
        />

        {/* palavras com espinho */}
        {[
          { t: "aff!", de: -40, x: 452, y: 1330, e: 1 },
          { t: "tanto faz", de: 8, x: 640, y: 1190, e: 1.55 },
          { t: "de novo?!", de: 46, x: 430, y: 1050, e: 1.6 },
        ].map((b, i) => {
          const s = interpolate(f, [b.de, b.de + 12], [0, 1], salto) * interpolate(f, [150 + i * 8, 178 + i * 8], [1, 0], calma);
          if (s <= 0) return null;
          const n = 16;
          return (
            <g key={i} transform={`translate(${xA + 70 + (b.x - xA - 70) * Math.min(1, s)} ${b.y + 40 * (1 - Math.min(1, s)) + Math.sin(f / 9 + i) * 5}) rotate(${Math.sin(f / 4 + i) * 2}) scale(${s})`}>
              <path d={Array.from({ length: n * 2 }, (_, j) => `${j ? "L" : "M"} ${Math.cos((j / n) * Math.PI) * (j % 2 ? 78 : 108) * b.e} ${Math.sin((j / n) * Math.PI) * (j % 2 ? 48 : 74)}`).join(" ") + " Z"} fill="#16151b" stroke="#c24a48" strokeWidth={5} strokeLinejoin="round" />
              <text y={14} textAnchor="middle" fontFamily={FONTE} fontSize={42} fill="#ffb3a8">{b.t}</text>
            </g>
          );
        })}

        {/* favo de palavras boas */}
        {FAVO.map((h, i) => {
          const s = interpolate(f, [h.em, h.em + 16], [0, 1], salto);
          if (s <= 0) return null;
          const k = Math.min(1, s);
          const hx = 540 + h.x * W;
          const hy = 1150 + h.y * (R * 1.5 + 9);
          return (
            <g key={i} transform={`translate(${xA + 70 + (hx - xA - 70) * k} ${1330 + (hy - 1330) * k + Math.sin(f / 24) * 4}) scale(${s})`}>
              <path d={hexa(R)} fill="#e08a10" />
              <path d={hexa(R - 12)} fill={h.cor} />
              <path d="M -58 -38 Q -40 -62 -16 -72" stroke="#fff3c9" strokeWidth={9} strokeLinecap="round" fill="none" />
              {h.t.map((w, j) => <text key={w} y={(j - (h.t.length - 1) / 2) * 44 + 15} textAnchor="middle" fontFamily={FONTE} fontSize={h.t.length > 1 ? 41 : 60} fill="#4a2508">{w}</text>)}
            </g>
          );
        })}
        {/* mel escorrendo */}
        {[-1.2, -0.62, 0.3, 1.1].map((x, i) => {
          const t = interpolate(f, [424 + i * 12, 520 + i * 14], [0, 1], calma);
          return t > 0 ? <path key={i} d={`M ${540 + x * W - 11} ${1226 + (i % 2) * 8} v ${70 * t + i * 5} a 11 13 0 0 0 22 0 v ${-(70 * t + i * 5)} Z`} fill="#ffb629" /> : null;
        })}
        {/* abelhas */}
        {[0, 1, 2].map((i) => {
          const o = interpolate(f, [410 + i * 18, 440 + i * 18], [0, 1], trava);
          const a = f / 22 + i * 2.1;
          return o > 0 ? <g key={i} opacity={o} transform={`translate(${540 + Math.cos(a) * (372 + i * 20)} ${1090 + Math.sin(a) * 236 + Math.sin(f / 5 + i) * 8}) scale(${Math.sin(a) > 0 ? -1.1 : 1.1} 1.1)`}><Abelha f={f} /></g> : null;
        })}
      </g>
    </svg>
  );
};

export const PalavraMel: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#26262e" }}>
    <Audio src={staticFile("palavra-mel.wav")} />
    <Cenario />
    <AbsoluteFill style={{ backgroundImage: `url(${staticFile("grao.png")})`, opacity: 0.045 }} />
    <Sequence durationInFrames={94}>
      <Texto linhas={["Falou", "sem pensar?"]} dura={94} tamanho={136} claro modo="peso" />
    </Sequence>
    <Sequence from={96} durationInFrames={236}>
      <Versiculo dura={236} tamanho={104} tamanhoResto={72} grande={["“As palavras", "agradáveis são", "como um favo", "de mel,"]} resto={["são doces para a alma", "e trazem cura para", "os ossos.”"]} fonte="Provérbios 16:24" quandoFonte={134} />
    </Sequence>
    <Sequence from={340} durationInFrames={114}>
      <Texto linhas={["Palavra boa", "faz bem."]} dura={114} tamanho={132} passo={7} claro />
    </Sequence>
    <Sequence from={462}>
      <Texto linhas={["Adoce o dia", "de alguém."]} dura={138} tamanho={134} passo={7} claro fica />
    </Sequence>
  </AbsoluteFill>
);
