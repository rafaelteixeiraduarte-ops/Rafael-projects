import { useCurrentFrame } from "remotion";
import { calma } from "./BonecoPalavra";
import { Brilho, Ele, Moldura, vai } from "./MolduraPalavra";
import { mistura } from "./PersonagemPalavra";

// Música: Trem-Bala (Ana Vilela). Salmo 90:12: a vida passa voando na janela e ele só
// olha o celular. Quando levanta os olhos, o tempo desacelera e a vista aparece.

const JAN = { x: 90, y: 1040, w: 900, h: 470 };
const LARGA = 344;

export const PalavraTrem: React.FC = () => {
  const f = useCurrentFrame();
  const l = vai(f, [LARGA, 420], [0, 1], calma);
  const c = (a: string, b: string) => mistura(l, a, b);
  // O trem corre e depois fica suave (distância contínua).
  const d = f < LARGA ? f * 34 : LARGA * 34 + (f - LARGA) * 6 + 28 * 26 * (1 - Math.exp(-(f - LARGA) / 26));
  const rastro = 1 - l;
  const abaixa = vai(f, [LARGA - 6, LARGA + 20], [0, 1], calma);
  const treme = Math.sin(f * 1.3) * 2.4 * (1 - 0.8 * l);
  return (
    <Moldura som="palavra-trem" fundo="#101c22" gancho={["A vida está", "passando", "e você viu?"]} verso={["“Ensina-nos a contar", "os nossos dias", "para que o nosso", "coração alcance", "sabedoria.”"]} fonte="Salmo 90:12" aplica={["Larga o", "celular.", "Olha a vista."]} final={["Hoje não", "volta."]}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        <defs>
          <clipPath id="janTr"><rect x={JAN.x} y={JAN.y} width={JAN.w} height={JAN.h} rx={64} /></clipPath>
          <linearGradient id="ceuTr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c("#56707a", "#e0586a")} /><stop offset="1" stopColor={c("#a9b8b4", "#ffd98a")} /></linearGradient>
        </defs>
        <rect width={1080} height={1920} fill={c("#152329", "#173c46")} />
        <rect width={1080} height={960} fill={c("#101b20", "#112f38")} />
        <path d="M 0 960 H 1080" stroke={c("#25383f", "#2b6470")} strokeWidth={14} />
        <g transform={`translate(0 ${treme})`}>
          <g clipPath="url(#janTr)">
            <rect x={JAN.x} y={JAN.y} width={JAN.w} height={JAN.h} fill="url(#ceuTr)" />
            <Brilho id="solTr" cor="#fff0b8" x={700} y={1250} r={330} o={l} />
            <circle cx={700} cy={1250} r={78} fill={c("#c5cfca", "#fff3c4")} />
            {[0, 1, 2].map((i) => <path key={i} transform={`translate(${-((d * 0.05) % 900) + i * 900} 0)`} d="M 0 1520 V 1400 Q 150 1290 300 1380 T 620 1350 T 900 1400 V 1520 Z" fill={c("#75908c", "#b5476a")} />)}
            {[0, 1, 2].map((i) => <path key={i} transform={`translate(${-((d * 0.16) % 900) + i * 900} 0)`} d="M 0 1520 V 1450 Q 220 1390 450 1440 T 900 1450 V 1520 Z" fill={c("#55736d", "#7a2f5c")} />)}
            {Array.from({ length: 9 }, (_, i) => {
              const x = 1500 - ((d * 0.5 + i * 190) % 1710);
              return i % 3 === 0 ? (
                <g key={i} transform={`translate(${x} 1500) scale(${1 + rastro * 0.9} 1)`} opacity={1 - 0.35 * rastro}>
                  <rect x={-46} y={-96} width={92} height={96} fill={c("#8d8a78", "#f3c58a")} /><path d="M -60 -92 L 0 -146 L 60 -92 Z" fill={c("#6d5a50", "#a8323f")} /><rect x={-14} y={-52} width={28} height={52} fill={c("#4f4a44", "#7a2f3c")} />
                </g>
              ) : (
                <g key={i} transform={`translate(${x} 1510) scale(${1 + rastro * 1.2} 1)`} opacity={1 - 0.35 * rastro}>
                  <rect x={-7} y={-90} width={14} height={90} fill={c("#4a4038", "#4d2038")} /><circle cy={-120} r={54} fill={c("#4c6b5c", "#3f7a5c")} />
                </g>
              );
            })}
            {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M ${1300 - ((d * 1.3 + i * 290) % 1700)} ${1080 + ((i * 71) % 400)} h ${240 + (i % 3) * 80}`} stroke="#e6efe9" strokeWidth={5 + (i % 3) * 2} strokeLinecap="round" opacity={0.6 * rastro} />)}
          </g>
          <rect x={JAN.x} y={JAN.y} width={JAN.w} height={JAN.h} rx={64} fill="none" stroke={c("#8fa3a6", "#ffe0a8")} strokeWidth={22} />
          <rect y={1590} width={1080} height={400} fill={c("#1b2d34", "#1f4d59")} />
          <path d="M 0 1590 H 1080" stroke={c("#31484f", "#3b7f8c")} strokeWidth={10} />
          {/* banco */}
          <path d="M 176 1890 V 1330 Q 176 1270 236 1270 Q 292 1270 296 1330 L 306 1680 H 580 Q 626 1680 626 1730 V 1890 Z" fill={c("#3f3345", "#c4573f")} />
          <path d="M 236 1300 Q 262 1300 264 1340 L 276 1700 H 570" stroke={c("#54465b", "#e88a5f")} strokeWidth={12} fill="none" strokeLinecap="round" />
          <Ele f={f} x={400} y={1888} esc={2} hy={-100} pes={[{ x: 62, y: 0 }, { x: 50, y: 0 }]} inclina={vai(abaixa, [0, 1], [8, -3])} mao={{ x: 62 - 18 * abaixa, y: -30 + 26 * abaixa }} maoFundo={{ x: 66 - 18 * abaixa, y: -26 + 24 * abaixa }} humor={vai(f, [0, LARGA, LARGA + 40, 460], [0.3, 0.25, 0.7, 1])} roupa={{ cor: c("#4f6d63", "#3c9a78"), luz: c("#6c8a80", "#6cc79f"), manga: c("#435e55", "#318264"), mangaFundo: c("#364c45", "#27684f") }} cabeca={{ giro: vai(f, [0, LARGA, LARGA + 34], [20, 20, -12], calma), olharY: vai(abaixa, [0, 1], [2.5, -1]), fechado: f > 545 }} />
          {/* celular */}
          <g transform={`translate(${536 - 40 * abaixa} ${1590 + 62 * abaixa}) rotate(${14 + 60 * abaixa})`}>
            <Brilho id="telaTr" cor="#bfe9ff" x={-10} y={-20} r={150} o={0.7 * (1 - abaixa)} />
            <rect x={-26} y={-62} width={44} height={88} rx={9} fill="#0d1216" /><rect x={-24} y={-54} width={8} height={72} fill="#bfe9ff" opacity={1 - abaixa} />
          </g>
        </g>
      </svg>
    </Moldura>
  );
};
