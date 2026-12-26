import { useCurrentFrame } from "remotion";
import { mix, passos } from "./BonecoPalavra";
import { CHAO, Cena, Gente, VIRA, macio, reta, vai } from "./CenaDia";
import { MolduraDia, PARADO } from "./MolduraDia";
import { mistura } from "./PersonagemPalavra";

// Jeremias 29:11: ele sai da empresa com a caixa nos braços. Os postes acendem um
// a um na frente dele, e a estrada chega ao nascer do sol.
export const PalavraEmprego: React.FC = () => {
  const f = useCurrentFrame();
  const l = reta(f, [200, VIRA, 446, 500], [0, 0.22, 0.45, 1]);
  const c = (a: string, b: string) => mistura(l, a, b);
  const and = reta(f, [0, 100, 200, 440, 476], [0, 60, 230, 930, 1000]);
  const amp = reta(f, [0, 90, 200, 440, 470, 478], [14, 16, 22, 24, 20, 9]);
  const X = 370 + 50 * vai(f, 400, 476);
  const bate = Math.sin(and / 24) * 3 * reta(f, [450, 476], [1, 0]);
  const chao = vai(f, 486, 514);
  const cx = X + 92 + 86 * chao, cy = CHAO - 104 + 150 * chao + bate;
  return (
    <MolduraDia som="palavra-emprego" fundo="#272b3f"
      gancho={{ linhas: ["Perdeu o", "emprego?"], tamanho: 168 }}
      verso={{ grande: ["“‘Porque sou eu", "que conheço os", "planos que tenho", "para vocês’,"], resto: ["diz o Senhor...”"], fonte: "Jeremias 29:11", tamanho: 108, tamanhoResto: 84, passo: 8, quandoResto: 106, quandoFonte: 128 }}
      aplica={{ linhas: ["Acabou o emprego,", "não a sua história."], tamanho: 94 }}
      final={{ linhas: ["Deus ainda", "tem planos."], tamanho: 142, escuro: true }}>
      <Cena id="ceuEmp" l={l} ceu={["#272b3f", "#565a72", "#ffc27a", "#fff2d0"]} foco={420}>
        <defs><radialGradient id="luzEmp"><stop offset="0" stopColor="#ffd880" /><stop offset="1" stopColor="#ffd880" stopOpacity={0} /></radialGradient></defs>
        <circle cx={800} cy={1640 - 330 * reta(f, [230, 540], [0, 1])} r={128} fill="#fff6c8" opacity={Math.min(1, l * 1.6)} />
        <g transform={`translate(${-and * 0.18} 0)`}><path d="M -300 1700 V 1500 L 60 1380 L 300 1480 L 560 1350 L 860 1490 L 1140 1380 L 1500 1480 L 1800 1400 V 1700 Z" fill={c("#444961", "#f39a83")} /></g>
        <g transform={`translate(${-and * 0.45} 0)`}><path d="M -300 1700 V 1560 Q 100 1480 500 1550 T 1300 1530 T 2100 1550 V 1700 Z" fill={c("#383d54", "#79bd7f")} /></g>
        <rect x={-300} y={CHAO - 8} width={1800} height={140} fill={c("#4a4f66", "#f3d39c")} /><rect x={-300} y={CHAO + 120} width={1800} height={900} fill={c("#30354a", "#5fae72")} />
        <g transform={`translate(${-and} 0)`}>
          {/* prédio da empresa */}
          <rect x={-200} y={1010} width={400} height={602} fill={c("#363b52", "#8b90ab")} />{Array.from({ length: 12 }, (_, i) => <rect key={i} x={-90 + (i % 3) * 92} y={1050 + Math.floor(i / 3) * 104} width={60} height={66} rx={4} fill={i % 5 === 1 ? "#d9c27a" : c("#22263a", "#6f7593")} />)}<rect x={96} y={CHAO - 160} width={84} height={156} rx={4} fill="#1b1e2e" /><path d={`M 80 ${CHAO - 178} H 214`} stroke={c("#4e546e", "#aeb3cb")} strokeWidth={16} />
          {/* postes que acendem */}
          {[640, 880, 1120, 1360, 1600].map((x) => { const on = Math.max(0, Math.min(1, (and + X + 250 - x) / 90)); return <g key={x} transform={`translate(${x} 0)`}><path d={`M -10 1296 L -130 ${CHAO + 60} H 210 L 60 1296 Z`} fill="#ffe08a" opacity={0.2 * on} /><circle cx={24} cy={1296} r={120} fill="url(#luzEmp)" opacity={0.6 * on} /><path d={`M 0 ${CHAO} V 1290 Q 0 1262 30 1264`} stroke={c("#232739", "#8a5a56")} strokeWidth={13} fill="none" strokeLinecap="round" /><path d="M 2 1290 Q 24 1254 50 1290 Z" fill={mistura(on, "#3b4058", "#ffe58c")} /></g>; })}
          {Array.from({ length: 26 }, (_, i) => <g key={i} transform={`translate(${430 + i * 68} ${CHAO + 156 + (i * 47) % 130})`}><path d="M 0 0 q 3 -20 0 -34" stroke={c("#3f465c", "#2f8a4d")} strokeWidth={5} fill="none" /><g transform={`translate(0 -38) scale(${reta(l, [0.3, 1], [0, 1])})`}>{[0, 72, 144, 216, 288].map((a) => <circle key={a} transform={`rotate(${a})`} cy={-9} r={8} fill={["#ff7f8f", "#fff3d6", "#ffc93f"][i % 3]} />)}<circle r={6} fill="#ffffff" /></g></g>)}
        </g>
        <ellipse cx={X} cy={CHAO + 40} rx={80} ry={10} fill="#10121f" opacity={0.25} />
        <Gente x={X} y={CHAO + 38} l={l} cor="verde" esc={1.46} pes={amp > 9.4 ? passos(and + X - 370, 1.46, amp) : PARADO} inclina={macio(f, [0, 120, 300, 430, 500], [13, 17, 9, 3, -2])}
          mao={mix(chao, { x: 58, y: -20 }, { x: 14, y: 13 })} maoFundo={mix(chao, { x: 64, y: -28 }, { x: 70, y: -98 })}
          cabeca={{ humor: reta(f, [0, 180, 300, 400, 500], [0, 0.05, 0.3, 0.7, 1]), giro: macio(f, [0, 180, 300, 430, 510], [18, 18, 4, -2, -10]), olharY: f < 220 ? 2 : 0, fechado: f > 536 && f < 590 }} />
        {/* caixa com as coisas dele */}
        <g transform={`translate(${cx} ${cy})`}>
          <g transform="translate(34 -58)"><path d="M 0 0 Q -4 -34 -26 -52 M 0 -6 Q 6 -40 28 -56 M 0 -4 V -70" stroke="#3f9a5e" strokeWidth={6} fill="none" /><ellipse cx={-30} cy={-54} rx={18} ry={10} transform="rotate(38 -30 -54)" fill="#4fb56a" /><ellipse cx={30} cy={-58} rx={18} ry={10} transform="rotate(-38 30 -58)" fill="#4fb56a" /><ellipse cy={-76} rx={11} ry={20} fill="#66cc80" /></g>
          <g transform="translate(-34 -74) rotate(-7)"><rect x={-23} y={-24} width={46} height={58} rx={4} fill="#f3e6cc" /><rect x={-15} y={-16} width={30} height={40} fill="#6fa8e8" /></g>
          <rect x={-66} y={-60} width={132} height={86} rx={5} fill={c("#8d7050", "#d99a5b")} /><rect x={-66} y={-60} width={132} height={14} fill={c("#775d42", "#bd8145")} /><rect x={-20} y={-30} width={40} height={14} rx={7} fill={c("#5c4732", "#8c5c30")} />
        </g>
      </Cena>
    </MolduraDia>
  );
};
