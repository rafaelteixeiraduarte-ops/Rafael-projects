import { useCurrentFrame } from "remotion";
import { mix, passos } from "./BonecoPalavra";
import { CHAO, Cena, Coracoes, Gente, Piso, VIRA, macio, reta, vai } from "./CenaDia";
import { MolduraDia, PARADO } from "./MolduraDia";
import { mistura } from "./PersonagemPalavra";

// Marcos 12:31: ele anda seco embaixo do guarda-chuva e vê uma moça encharcada no
// ponto. Dá uns passos, cobre os dois, e a tarde fica colorida.
export const PalavraChuva: React.FC = () => {
  const f = useCurrentFrame();
  const l = reta(f, [360, 446, 494], [0, 0.35, 1]);
  const c = (a: string, b: string) => mistura(l, a, b);
  const x1 = reta(f, [0, 130], [150, 300]);
  const anda2 = vai(f, 322, 372);
  const xEle = x1 + 262 * anda2;
  const amp = reta(f, [0, 120, 132, 322, 332, 360, 372], [25, 25, 9, 9, 25, 25, 9]);
  const cobre = vai(f, 362, 390);
  const G = { x: xEle + 34 + 56 * cobre, y: CHAO - 340 };
  const largura = 150 + 34 * cobre;
  const seca = cobre;
  const mao = { x: (G.x - xEle) / 1.42 - 6 * cobre, y: -58 };
  return (
    <MolduraDia som="palavra-chuva" fundo="#25344a"
      gancho={{ linhas: ["Você viu", "quem tá do lado?"], tamanho: 106 }}
      verso={{ grande: ["“...Ame o seu", "próximo como", "a si mesmo...”"], resto: [], fonte: "Jesus, em Marcos 12:31", tamanho: 128, passo: 11, quandoFonte: 112 }}
      aplica={{ linhas: ["O amor cabe", "num gesto", "pequeno."], tamanho: 130 }}
      final={{ linhas: ["Hoje, cuide", "de alguém."], tamanho: 142, escuro: true }}>
      <Cena id="ceuChu" l={l} ceu={["#25344a", "#56697e", "#9fe3ef", "#ffeeb8"]} foco={600}>
        {/* arco-íris */}
        {["#ff7a70", "#ffb84d", "#ffe56b", "#63cf8d", "#5aa7f2"].map((k, i) => <path key={k} d={`M ${60 + i * 24} 1560 A ${480 - i * 24} ${430 - i * 24} 0 0 1 ${1020 - i * 24} 1560`} stroke={k} strokeWidth={25} fill="none" opacity={0.8 * reta(l, [0.5, 1], [0, 1])} strokeDasharray={1600} strokeDashoffset={1600 * (1 - vai(f, 470, 540))} />)}
        <path d="M -300 1700 V 1460 H -120 V 1360 H 60 V 1470 H 190 V 1330 H 330 V 1450 H 470 V 1390 H 610 V 1480 H 740 V 1350 H 880 V 1450 H 1010 V 1370 H 1180 V 1460 H 1400 V 1700 Z" fill={c("#3a4a60", "#7cc0d6")} />
        {Array.from({ length: 20 }, (_, i) => <rect key={i} x={70 + ((i * 131) % 960)} y={1500 + (i % 3) * 32} width={20} height={20} rx={3} fill={c("#f0c46a", "#fffbe8")} opacity={0.55} />)}
        <Piso cor={c("#33425a", "#f1cd96")} borda={c("#4c5f7a", "#fff0cc")} />
        {/* ponto de ônibus */}
        <path d={`M 906 ${CHAO + 30} V 1240`} stroke={c("#22304a", "#ef6a54")} strokeWidth={16} /><rect x={862} y={1180} width={88} height={88} rx={16} fill={c("#3f5f94", "#ff7d63")} /><path d="M 882 1206 H 930 V 1240 H 882 Z M 882 1224 H 930" stroke="#fff" strokeWidth={6} fill="none" /><circle cx={892} cy={1246} r={6} fill="#fff" /><circle cx={920} cy={1246} r={6} fill="#fff" />
        {/* poças */}
        {[[240, 130, 120], [700, 100, 150], [470, 210, 170], [940, 200, 110]].map(([x, y, r], i) => <g key={i}><ellipse cx={x} cy={CHAO + y} rx={r} ry={r * 0.13} fill={c("#5c7492", "#9fe0ef")} opacity={0.75} />{[0, 1].map((k) => { const t = ((f + i * 7 + k * 13) % 26) / 26; return <ellipse key={k} cx={x - 40 + k * 80} cy={CHAO + y} rx={34 * t} ry={6 * t} stroke="#dcecf8" strokeWidth={3} fill="none" opacity={(1 - t) * (1 - l)} />; })}</g>)}
        <ellipse cx={xEle} cy={CHAO + 42} rx={78} ry={10} fill="#10121f" opacity={0.25} /><ellipse cx={720} cy={CHAO + 42} rx={72} ry={10} fill="#10121f" opacity={0.25} />
        {/* moça */}
        <Gente x={720} y={CHAO + 40} l={l} cor="coral" esc={1.36} lado={-1} calca={["#5a3f6b", "#7d5b94"]} inclina={macio(f, [0, 200, 372, 410], [10, 17, 15, 1]) + (1 - seca) * Math.sin(f / 1.6) * 0.8}
          mao={mix(seca, { x: 24, y: -40 }, { x: 16, y: 10 })} maoFundo={mix(seca, { x: 18, y: -48 }, { x: 22, y: 8 })}
          cabeca={{ humor: reta(f, [0, 150, 366, 400, 440], [0.2, 0, 0.05, 0.7, 1]), penteado: "coque", corCabelo: "#a5502c", giro: macio(f, [0, 200, 372, 400], [12, 18, 14, -6]), olharY: f < 366 ? 1.5 : 0, fechado: f > 520 }} />
        {/* gotas caindo do cabelo dela */}
        {[0, 1, 2].map((i) => { const t = ((f + i * 11) % 33) / 33; return <path key={i} transform={`translate(${690 + i * 28} ${CHAO - 210 + 110 * t})`} d="M 0 -9 Q 8 3 0 8 Q -8 3 0 -9 Z" fill="#b5dcf2" opacity={(1 - seca) * Math.sin(t * Math.PI)} />; })}
        <Gente x={xEle} y={CHAO + 40} l={l} cor="amarelo" pes={amp > 9.5 ? passos(xEle - 60, 1.42, amp) : PARADO} inclina={3} mao={mao} maoFundo={{ x: 14, y: 12 }}
          cabeca={{ humor: reta(f, [0, 100, 180, 320, 372, 440], [0.8, 0.75, 0.3, 0.35, 0.8, 1]), giro: macio(f, [0, 130, 160, 330], [-3, -2, 5, 2]), fechado: f > 540 }} />
        {/* guarda-chuva */}
        <g transform={`translate(${G.x} ${G.y}) rotate(${4 * cobre})`}><path d="M 0 -20 V 190 q 0 16 -14 14" stroke={c("#2b2436", "#7a3f35")} strokeWidth={8} strokeLinecap="round" fill="none" /><path d={`M ${-largura} 0 Q ${-largura * 0.9} -128 0 -132 Q ${largura * 0.9} -128 ${largura} 0 Q ${largura * 0.83} -22 ${largura * 0.66} 0 Q ${largura * 0.5} -22 ${largura * 0.33} 0 Q ${largura * 0.17} -22 0 0 Q ${-largura * 0.17} -22 ${-largura * 0.33} 0 Q ${-largura * 0.5} -22 ${-largura * 0.66} 0 Q ${-largura * 0.83} -22 ${-largura} 0 Z`} fill={c("#c2463f", "#ff5548")} /><path d={`M ${-largura * 0.33} 0 Q ${-largura * 0.28} -100 0 -132 Q ${largura * 0.28} -100 ${largura * 0.33} 0 Q ${largura * 0.17} -22 0 0 Q ${-largura * 0.17} -22 ${-largura * 0.33} 0 Z`} fill={c("#dd6a5c", "#ff8f7a")} /><path d="M 0 -132 V -150" stroke={c("#2b2436", "#7a3f35")} strokeWidth={8} strokeLinecap="round" /></g>
        {/* chuva: some embaixo do guarda-chuva */}
        {Array.from({ length: 90 }, (_, i) => { const t = ((f * 1.3 + i * 17.7) % 46) / 46; const x = ((i * 83) % 1160) - 30; const y = 1000 + 760 * t; const d = Math.abs(x - G.x); if (d < largura && y > G.y - 110) return null; return <path key={i} d={`M ${x} ${y} l -5 36`} stroke="#c4d8ea" strokeWidth={4} strokeLinecap="round" opacity={0.6 * Math.min(1, t * 5) * (1 - reta(l, [0.3, 0.9], [0, 1]))} />; })}
        <Coracoes x={640} y={1190} de={440} n={3} />
      </Cena>
    </MolduraDia>
  );
};
