import { useCurrentFrame } from "remotion";
import { calma } from "./BonecoPalavra";
import { Brilho, Ceu, Ele, Estrelas, Fagulhas, Moldura, vai } from "./MolduraPalavra";
import { FONTE } from "./PalavraAmanha";
import { mistura } from "./PersonagemPalavra";

// Música: Vida Loka, Parte 2 (Racionais MC's), que lembra o ladrão da cruz. Lucas 23:43:
// ele arrasta o passado preso no pé. Diante da cruz, a corrente quebra.

const CHAO = 1640;
const SOLTA = 344;

const Cruz: React.FC<{ x: number; y: number; s: number; cor: string }> = ({ x, y, s, cor }) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M -10 0 V -190 H -62 V -210 H -10 V -262 H 10 V -210 H 62 V -190 H 10 V 0 Z" fill={cor} />;

export const PalavraParaiso: React.FC = () => {
  const f = useCurrentFrame();
  const l = vai(f, [SOLTA - 6, 390, 480], [0, 0.55, 1]);
  const c = (a: string, b: string) => mistura(l, a, b);
  const wx = vai(f, [0, 310, 372, 450], [0, 640, 640, 790]);
  const anda = vai(f, [296, 312, 372, 384, 440, 452], [0.8, 0, 0, 1, 1, 0]);
  const cam = 230;
  const puxa = Math.sin(wx / 25) * 6 * (f < 310 ? 1 : 0);
  const bola = Math.min(wx, 640) - 210;
  const pe = { x: wx - 20, y: CHAO + 26 };
  const vence = vai(f, [450, 480], [0, 1], calma);
  const q = Math.max(0, f - SOLTA);
  const morro = vai(f, [0, 600], [60, -30]);
  return (
    <Moldura som="palavra-paraiso" fundo="#0a0a12" gancho={["Acha que não", "tem mais jeito", "pra você?"]} verso={["“...Hoje você", "estará comigo", "no paraíso.”"]} fonte="Jesus, em Lucas 23:43" aplica={["Ele disse isso", "a um ladrão."]} final={["Ainda dá", "tempo."]}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        <Ceu id="ceuPr" cores={[c("#08080f", "#3d1a5c"), c("#14131f", "#a03d6b"), c("#2a2130", "#ffb861")]} />
        <Estrelas f={f} o={1 - 0.6 * l} />
        <g transform={`translate(${morro} 0)`}>
          <Brilho id="luzPr" cor="#ffe6a6" x={770} y={1180} r={vai(l, [0, 1], [200, 620])} o={0.25 + 0.75 * l} />
          {l > 0 ? <g transform={`translate(770 1170) rotate(${f * 0.12})`} opacity={0.22 * l}>{Array.from({ length: 12 }, (_, i) => <path key={i} transform={`rotate(${i * 30})`} d="M 0 0 L -100 -1800 H 100 Z" fill="#fff0c0" />)}</g> : null}
          <path d="M 240 1700 Q 520 1330 770 1318 Q 1000 1330 1300 1700 Z" fill={c("#14121b", "#5c2450")} />
          <Cruz x={610} y={1364} s={0.62} cor={c("#050508", "#3d1636")} />
          <Cruz x={930} y={1364} s={0.62} cor={c("#050508", "#3d1636")} />
          <Cruz x={770} y={1322} s={0.92} cor={c("#050508", "#fff4d2")} />
        </g>
        <rect y={CHAO - 40} width={1080} height={400} fill={c("#0f0e15", "#3f7a4f")} />
        <path d={`M 0 ${CHAO - 40} H 1080`} stroke={c("#2a2733", "#a8d977")} strokeWidth={10} />
        <g transform={`translate(${cam - wx * 0.55} 0)`}>
          {/* flores nascem depois que ele fica livre */}
          {Array.from({ length: 30 }, (_, i) => {
            const x = -420 + i * 62; const y = CHAO + 4 + ((i * 53) % 210);
            const g = vai(f, [372 + (i % 11) * 6, 402 + (i % 11) * 6], [0, 1], calma);
            return g > 0 ? <g key={i} transform={`translate(${x} ${y}) scale(${g * (0.8 + (i % 3) * 0.25)})`}><path d="M 0 0 V -44" stroke="#9fdb7a" strokeWidth={6} />{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} transform={`rotate(${a + Math.sin(f / 20 + i) * 6} 0 -52)`} cx={0} cy={-68} rx={9} ry={15} fill={["#fff3cf", "#ff9fb0", "#ffd35c"][i % 3]} />)}<circle cy={-52} r={8} fill="#e08a2c" /></g> : null;
          })}
          {/* bola de ferro */}
          <g transform={`translate(${bola + puxa} ${CHAO - 14})`}>
            <circle r={78} fill={c("#3a3844", "#4a4452")} />
            <path d="M -52 -30 Q -36 -58 -4 -62" stroke="#6b6878" strokeWidth={9} fill="none" strokeLinecap="round" />
            <text y={14} textAnchor="middle" fontFamily={FONTE} fontSize={33} fill="#f0e6da">passado</text>
          </g>
          {Array.from({ length: 5 }, (_, i) => {
            const t = (i + 0.6) / 5;
            const ax = bola + 78 + (Math.min(wx, 640) - 20 - bola - 78) * t;
            const ay = CHAO + 10 + Math.sin(t * Math.PI) * 14;
            return <ellipse key={i} cx={ax + (q ? (i - 2) * q * 1.2 * Math.exp(-q / 30) : 0)} cy={q ? Math.min(CHAO + 44, ay - q * 7 + q * q * 0.4) : ay} rx={15} ry={9} fill="none" stroke={c("#8a8698", "#c9c2d0")} strokeWidth={6} transform={q ? `rotate(${Math.min(q, 20) * 8 * (i % 2 ? 1 : -1)} ${ax} ${ay})` : undefined} />;
          })}
          {q > 0 && q < 18 ? <g transform={`translate(${pe.x} ${pe.y})`} stroke="#fff0c0" strokeWidth={9} strokeLinecap="round" opacity={1 - q / 18}>{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <path key={i} transform={`rotate(${i * 45})`} d={`M 0 ${-30 - q * 5} V ${-54 - q * 7}`} />)}</g> : null}
          <ellipse cx={wx} cy={CHAO + 36} rx={80} ry={11} fill="#050508" opacity={0.4} />
          <Ele f={f} x={wx} y={CHAO + 34} esc={1.5} andado={wx * 1.1} anda={anda} vence={vence} humor={vai(f, [0, 200, 310, SOLTA, SOLTA + 34], [0.05, 0.08, 0.25, 0.4, 1])} inclina={vai(f, [0, 296, 330, SOLTA + 30], [20, 20, 8, 0], calma)} roupa={{ cor: c("#4a2f3a", "#f4f1ea"), luz: c("#66444f", "#ffffff"), manga: c("#3e2731", "#dcd6ca"), mangaFundo: c("#301e26", "#c2bbac") }} cabeca={{ noite: 0.35 * (1 - l), suor: f < 290, giro: vai(f, [0, 290, 320, 450, 480], [14, 14, -14, -10, -22], calma), olharY: f > 310 ? -1.5 : 1, fechado: f > 540 }} />
          <Fagulhas f={f} x={wx} y={CHAO} o={vence} largo={760} />
        </g>
      </svg>
    </Moldura>
  );
};
