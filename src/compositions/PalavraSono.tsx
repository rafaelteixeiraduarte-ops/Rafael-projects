import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { calma, salto } from "./BonecoPalavra";
import { FONTE, Texto, Versiculo, trava } from "./PalavraAmanha";
import { Cabeca, mistura } from "./PersonagemPalavra";

// Story bíblico (Salmo 4:8): madrugada, os pensamentos rodam sobre a cama.
// Cada um sobe e vira estrela; juntas formam um coração, e ele dorme.

const CX = 660;
const CY = 1050;
const CORACAO = [[0, -54], [62, -108], [128, -78], [128, -4], [72, 70], [0, 132], [-72, 70], [-128, -4], [-128, -78], [-62, -108]].map(([x, y]) => ({ x: CX + x * 1.15, y: CY + y }));
const PENSA = [
  { t: "contas", x: 330, y: 1130, w: 196, vai: 1 },
  { t: "prazo", x: 590, y: 1060, w: 172, vai: 3 },
  { t: "e se...?", x: 800, y: 1170, w: 200, vai: 5 },
  { t: "amanhã", x: 540, y: 1230, w: 210, vai: 8 },
];
const estrela = "M 0 -20 L 5 -5 L 20 0 L 5 5 L 0 20 L -5 5 L -20 0 L -5 -5 Z";

const Cenario: React.FC = () => {
  const f = useCurrentFrame();
  const l = interpolate(f, [230, 450], [0, 1], calma);
  const c = (a: string, b: string) => mistura(l, a, b);
  const zoom = interpolate(f, [0, 94, 150, 480, 590], [1.1, 1.14, 1, 1, 1.04], calma);
  const flutua = interpolate(f, [420, 500], [0, 1], calma);
  const boia = -46 * flutua + Math.sin(f / 28) * 9 * flutua;
  const dorme = f >= 372;
  const respira = Math.sin(f / (dorme ? 22 : 11)) * (dorme ? 7 : 4);
  const agita = interpolate(f, [230, 300], [1, 0], trava);
  const linha = interpolate(f, [384, 456], [0, 1], calma);

  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
      <defs>
        <linearGradient id="ceuSo" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c("#1d1b24", "#131a5c")} />
          <stop offset="0.6" stopColor={c("#2c2934", "#3a3fb0")} />
          <stop offset="1" stopColor={c("#37323f", "#8f7be0")} />
        </linearGradient>
        <radialGradient id="luaSo">
          <stop offset="0" stopColor="#ffeeb8" stopOpacity={0.55} />
          <stop offset="1" stopColor="#ffeeb8" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#ceuSo)" />
      <g transform={`translate(540 1560) scale(${zoom}) translate(-540 -1560)`}>
        {/* céu estrelado */}
        {Array.from({ length: 34 }, (_, i) => (
          <circle key={i} cx={(i * 211) % 1080} cy={90 + ((i * 137) % 1300)} r={2 + (i % 3)} fill="#fff6d8" opacity={l * (0.35 + 0.3 * Math.sin(f / 14 + i * 2))} />
        ))}
        {/* lua */}
        <g opacity={interpolate(f, [280, 380], [0, 1], trava)}>
          <circle cx={236} cy={1070} r={230} fill="url(#luaSo)" />
          <path d="M 262 984 A 90 90 0 1 0 322 1118 A 74 74 0 0 1 262 984 Z" fill="#ffe9a6" />
        </g>
        {/* quarto: some aos poucos */}
        <g opacity={interpolate(f, [340, 450], [1, 0], trava)}>
          <rect x={-300} y={1650} width={1700} height={800} fill="#211e28" />
          <rect x={-300} y={1650} width={1700} height={10} fill="#4a4454" />
          <rect x={806} y={1316} width={124} height={72} rx={12} fill="#15131a" />
          <text x={868} y={1365} textAnchor="middle" fontFamily="monospace" fontWeight={700} fontSize={42} fill="#ff6a5c">{Math.floor(f / 30) % 2 ? "3:07" : "3 07"}</text>
        </g>
        {/* nuvens */}
        {[[170, 1700, 1.5], [540, 1760, 1.9], [930, 1700, 1.5], [330, 1850, 2.1], [800, 1860, 2.2], [40, 1870, 1.9], [1080, 1870, 1.9]].map(([x, y, s], i) => (
          <g key={i} transform={`translate(${x + Math.sin(f / 50 + i) * 12} ${y + 330 * (1 - flutua)}) scale(${s})`} fill={i > 2 ? "#e9defc" : "#c9bcf2"}>
            <circle r={62} /><circle cx={78} cy={16} r={48} /><circle cx={-72} cy={18} r={46} /><rect x={-116} y={12} width={242} height={90} rx={44} />
          </g>
        ))}

        {/* cama */}
        <g transform={`translate(0 ${boia}) rotate(${Math.sin(f / 34) * 1.2 * flutua} 540 1560)`}>
          <rect x={96} y={1376} width={34} height={296} rx={15} fill={c("#4b3a35", "#a8643f")} />
          <rect x={918} y={1470} width={32} height={202} rx={15} fill={c("#4b3a35", "#a8643f")} />
          <rect x={112} y={1590} width={822} height={44} rx={12} fill={c("#5d4840", "#c47a4c")} />
          <rect x={124} y={1536} width={800} height={64} rx={26} fill={c("#8d8794", "#fff5ea")} />
          <path d="M 144 1540 Q 130 1452 210 1458 Q 300 1446 346 1470 Q 372 1540 330 1544 Z" fill={c("#a29cab", "#ffffff")} />
          <g transform={`translate(${342 + Math.sin(f / 9) * 3 * agita} 1500) rotate(${-84 + Math.sin(f / 13) * 7 * agita}) scale(1.62)`}>
            <Cabeca f={f} humor={interpolate(f, [0, 230, 330, 372], [0.04, 0.06, 0.6, 1], trava)} noite={0.3 * (1 - l)} giro={0} olharY={0} fechado={dorme} />
          </g>
          <path d={`M 332 1588 Q 326 1476 392 ${1462 - respira} Q 520 ${1424 - respira * 1.6} 640 ${1466 - respira} Q 780 1494 868 ${1446 + Math.sin(f / 5) * 3 * agita} Q 922 1452 926 1540 L 932 1606 Q 640 1624 332 1606 Z`} fill={c("#54496a", "#ff8f6b")} />
          <path d={`M 332 1588 Q 326 1476 392 ${1462 - respira} L 440 ${1448 - respira} Q 398 1500 404 1606 L 332 1606 Z`} fill={c("#7d7391", "#ffe3cf")} />
          {[[520, 1530], [640, 1560], [760, 1530], [870, 1564], [560, 1590]].map(([x, y], i) => <path key={i} transform={`translate(${x} ${y - respira * 0.6}) scale(0.8)`} d={estrela} fill={c("#6a5e82", "#ffc9a8")} />)}
        </g>
        {/* zzz */}
        {f > 392 ? [0, 1, 2].map((i) => {
          const t = ((f - 392 + i * 26) % 78) / 78;
          return f - 392 + i * 26 >= 26 * 2 - i * 0 ? <text key={i} x={300 + 60 * t + Math.sin(t * 8) * 10} y={1390 + boia - 130 * t} fontFamily={FONTE} fontSize={30 + 26 * t} fill="#fff3d6" opacity={Math.sin(t * Math.PI) * 0.9}>z</text> : null;
        }) : null}

        {/* constelação */}
        <path d={CORACAO.map((p, i) => `${i ? "L" : "M"} ${p.x} ${p.y}`).join(" ") + " Z"} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - linha} stroke="#ffe9a6" strokeWidth={4} fill="none" opacity={linha > 0 ? 0.6 : 0} />
        {CORACAO.map((p, i) => {
          const dono = PENSA.some((q) => q.vai === i);
          const s = interpolate(f, dono ? [318, 330] : [340 + i * 5, 356 + i * 5], [0, 1], salto);
          return dono && f < 330 ? null : <path key={i} transform={`translate(${p.x} ${p.y}) rotate(${Math.sin(f / 20 + i) * 8}) scale(${s * (1.35 + 0.2 * Math.sin(f / 11 + i))})`} d={estrela} fill="#ffe9a6" />;
        })}

        {/* pensamentos */}
        {PENSA.map((p, i) => {
          const s = interpolate(f, [-30 + i * 18, -14 + i * 18], [0, 1], salto);
          const v = interpolate(f, [236 + i * 14, 284 + i * 14], [0, 1], calma);
          if (s <= 0 || f >= 330) return null;
          const alvo = CORACAO[p.vai];
          const x = p.x + Math.sin(f / 17 + i * 2) * 24 * (1 - v);
          const y = p.y + 40 * interpolate(f, [94, 130], [0, 1], calma) + Math.cos(f / 14 + i * 1.6) * 16 * (1 - v);
          const k = interpolate(v, [0.35, 0.8], [0, 1], trava);
          return (
            <g key={i} transform={`translate(${x + (alvo.x - x) * v} ${y + (alvo.y - y) * v}) rotate(${Math.sin(f / 6 + i) * 3 * (1 - v)}) scale(${s})`}>
              <g transform={`scale(${1 - k})`}>
                <rect x={-p.w / 2} y={-42} width={p.w} height={84} rx={42} fill="#121016" stroke="#7b7288" strokeWidth={4} />
                <text y={15} textAnchor="middle" fontFamily={FONTE} fontSize={44} fill="#e8dfee">{p.t}</text>
              </g>
              <path transform={`scale(${1.35 * k})`} d={estrela} fill="#ffe9a6" />
            </g>
          );
        })}
      </g>
    </svg>
  );
};

export const PalavraSono: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#1d1b24" }}>
    <Audio src={staticFile("palavra-sono.wav")} />
    <Cenario />
    <AbsoluteFill style={{ backgroundImage: `url(${staticFile("grao.png")})`, opacity: 0.045 }} />
    <Sequence durationInFrames={94}>
      <Texto linhas={["A cabeça", "não desliga?"]} dura={94} tamanho={136} claro modo="peso" />
    </Sequence>
    <Sequence from={96} durationInFrames={236}>
      <Versiculo dura={236} tamanho={98} tamanhoResto={74} grande={["“Em paz me deito", "e logo adormeço,"]} resto={["pois só tu, Senhor,", "me fazes viver", "em segurança.”"]} fonte="Salmo 4:8" quandoFonte={118} />
    </Sequence>
    <Sequence from={340} durationInFrames={112}>
      <Texto linhas={["Entregue tudo", "a Deus."]} dura={112} tamanho={128} passo={7} claro />
    </Sequence>
    <Sequence from={464}>
      <Texto linhas={["Durma em paz.", "Ele cuida."]} dura={136} tamanho={114} passo={7} claro fica />
    </Sequence>
  </AbsoluteFill>
);
