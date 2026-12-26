import { useCurrentFrame } from "remotion";
import { mix } from "./BonecoPalavra";
import { CHAO, Cena, Gente, macio, reta, vai } from "./CenaDia";
import { MolduraDia } from "./MolduraDia";
import { mistura } from "./PersonagemPalavra";

// Salmo 34:18: na varanda, a cadeira de balanço da avó está vazia. Os vaga-lumes
// chegam devagar e enchem de luz o lugar ao lado dele.
export const PalavraSaudade: React.FC = () => {
  const f = useCurrentFrame();
  const l = reta(f, [150, 344, 446, 510], [0, 0.3, 0.55, 1]);
  const c = (a: string, b: string) => mistura(l, a, b);
  const bal = Math.sin(f / 17) * (4 + 3 * reta(f, [330, 400], [0, 1]));
  const foto = vai(f, 420, 456);
  return (
    <MolduraDia som="palavra-saudade" fundo="#141a38"
      gancho={{ linhas: ["Saudade de", "quem já foi?"], tamanho: 144 }}
      verso={{ grande: ["“O Senhor está", "perto dos que têm", "o coração", "quebrantado...”"], resto: [], fonte: "Salmo 34:18", tamanho: 100, passo: 10, quandoFonte: 120 }}
      aplica={{ linhas: ["Pode chorar.", "Deus fica aqui."], tamanho: 122 }}
      final={{ linhas: ["Você não", "chora sozinho."], tamanho: 120 }}>
      <Cena id="ceuSau" l={l} ceu={["#141a38", "#343b63", "#23306e", "#c9729a"]} foco={560}>
        {Array.from({ length: 26 }, (_, i) => <circle key={i} cx={(i * 167) % 1080} cy={700 + ((i * 89) % 520)} r={2.5 + (i % 3)} fill="#fff6d8" opacity={(0.25 + 0.6 * l) * (0.6 + 0.4 * Math.sin(f / 14 + i * 2))} />)}
        <path d="M -300 1700 V 1470 Q -60 1370 220 1450 T 760 1440 T 1400 1420 V 1700 Z" fill={c("#20284c", "#4a3f86")} />
        <path d="M -300 1700 V 1540 Q 120 1470 520 1530 T 1400 1510 V 1700 Z" fill={c("#1a2140", "#36306c")} />
        {/* varanda */}
        <rect x={-300} y={CHAO + 6} width={1700} height={900} fill={c("#2a2540", "#7d4a4f")} />{Array.from({ length: 5 }, (_, i) => <path key={i} d={`M -300 ${CHAO + 66 + i * 58} H 1400`} stroke={c("#221e36", "#693c44")} strokeWidth={6} />)}<rect x={-300} y={CHAO + 2} width={1700} height={14} fill={c("#3f3859", "#b06c5e")} />
        <path d={`M -300 ${CHAO - 150} H 1400`} stroke={c("#3f3859", "#c98068")} strokeWidth={16} />{Array.from({ length: 15 }, (_, i) => <path key={i} d={`M ${-20 + i * 82} ${CHAO - 150} V ${CHAO + 4}`} stroke={c("#352f4e", "#a9645a")} strokeWidth={10} />)}
        <path d={`M 990 ${CHAO + 4} V 1060`} stroke={c("#3f3859", "#c98068")} strokeWidth={34} />
        {/* lampião */}
        <g transform={`translate(910 1130) rotate(${Math.sin(f / 24) * 3})`}><path d="M 0 -60 V -26" stroke={c("#4a4366", "#f0c088")} strokeWidth={5} /><defs><radialGradient id="luzSau"><stop offset="0" stopColor="#ffd880" /><stop offset="1" stopColor="#ffd880" stopOpacity={0} /></radialGradient></defs><circle cy={14} r={190} fill="url(#luzSau)" opacity={0.2 + 0.4 * l} /><path d="M -26 -26 H 26 L 32 44 H -32 Z" fill={c("#8a7a6a", "#ffe08a")} /><path d="M -34 -30 H 34 M -38 46 H 38" stroke={c("#2e2844", "#6d3f3c")} strokeWidth={9} strokeLinecap="round" /></g>
        {/* cadeira de balanço vazia, com o xale */}
        <g transform={`translate(720 ${CHAO + 34}) rotate(${bal} 0 -40)`} strokeLinecap="round" fill="none">
          <path d="M -112 -14 Q 0 32 120 -20" stroke={c("#6a4a4c", "#b8684a")} strokeWidth={15} /><path d="M -58 4 V -106 M 62 2 L 84 -330 M -70 -108 H 72 M -62 -106 V -178 H 74" stroke={c("#6a4a4c", "#b8684a")} strokeWidth={15} />
          <path d="M 40 -104 L 60 -320 M 46 -170 L 72 -168 M 50 -214 L 76 -212" stroke={c("#7d5a58", "#d98258")} strokeWidth={9} />
          <path d="M 66 -334 L 96 -330 L 104 -196 L 74 -200 Z" fill={c("#54467a", "#9a63d0")} /><path d="M 40 -322 Q 52 -342 78 -338 L 96 -330 Q 80 -326 76 -306 L 70 -214 L 32 -220 Z" fill={c("#6b5a8c", "#c08bf0")} /><path d="M 38 -286 L 75 -282 M 36 -256 L 73 -252" stroke={c("#8475a6", "#ead2ff")} strokeWidth={6} /><rect x={-62} y={-134} width={128} height={26} rx={12} fill={c("#8a4f5e", "#f07c7c")} />
        </g>
        {/* banco dele */}
        <path d={`M 250 ${CHAO - 60} H 466 M 274 ${CHAO - 60} V ${CHAO + 34} M 442 ${CHAO - 60} V ${CHAO + 34}`} stroke={c("#54435a", "#a35c4c")} strokeWidth={18} strokeLinecap="round" />
        <Gente x={366} y={CHAO + 40} l={l} cor="branco" esc={1.46} hy={-72} pes={[{ x: 56, y: 0 }, { x: 40, y: 0 }]} inclina={macio(f, [0, 240, 370, 430, 470], [14, 21, 18, 4, 0])}
          mao={mix(foto, { x: 54, y: -32 }, { x: 34, y: -40 })} maoFundo={mix(foto, { x: 60, y: -36 }, { x: 46, y: -32 })}
          cabeca={{ humor: reta(f, [0, 200, 400, 470, 520], [0.1, 0, 0.1, 0.65, 0.95]), giro: macio(f, [0, 240, 360, 420, 480], [12, 17, 12, -4, 2]), olharY: f < 380 ? 2 : 0, lagrima: reta(f, [30, 60, 470, 520], [0, 1, 1, 0]), fechado: f > 540 }} />
        {/* retrato */}
        <g transform={`translate(${464 - 28 * foto} ${CHAO - 118 - 8 * foto}) rotate(${10 - 16 * foto})`}><rect x={-38} y={-46} width={76} height={92} rx={6} fill={c("#9b7a55", "#ffc65a")} /><rect x={-28} y={-36} width={56} height={72} fill="#fff4e0" /><path d="M -20 36 Q 0 -6 20 36 Z" fill="#b48ae8" /><circle cy={-4} r={16} fill="#f2c6a5" /><path d="M -17 -4 Q -18 -26 0 -25 Q 18 -26 17 -4 Q 8 -16 -17 -4 Z" fill="#e4e1ea" /><circle cy={-28} r={7} fill="#e4e1ea" /><path d="M -5 2 q 5 5 10 0" stroke="#2a1814" strokeWidth={2.5} fill="none" /></g>
        {/* vaga-lumes */}
        {Array.from({ length: 22 }, (_, i) => { const t = vai(f, 150 + i * 13, 330 + i * 12); const a = i * 2.4 + f / 40; const x = (i % 2 ? 1180 : -100) + ((640 + Math.cos(a) * (60 + (i * 37) % 170)) - (i % 2 ? 1180 : -100)) * t; const y = 1180 + (i * 53) % 260 + (1360 + Math.sin(a * 1.3) * (40 + (i * 29) % 120) - 1180 - (i * 53) % 260) * t; const b = 0.65 + 0.35 * Math.sin(f / 7 + i * 1.7); return t > 0 ? <g key={i} opacity={b}><circle cx={x} cy={y} r={22} fill="#ffe27a" opacity={0.22} /><circle cx={x} cy={y} r={6.5} fill="#fff3b0" /></g> : null; })}
      </Cena>
    </MolduraDia>
  );
};
