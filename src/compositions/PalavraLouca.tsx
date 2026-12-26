import { Easing, interpolate, useCurrentFrame } from "remotion";
import { mix, passos } from "./BonecoPalavra";
import { CHAO, Cena, Coracoes, Gente, Piso, VIRA, macio, reta, vai } from "./CenaDia";
import { MolduraDia, PARADO } from "./MolduraDia";
import { trava } from "./PalavraAmanha";
import { mistura } from "./PersonagemPalavra";

// Gálatas 5:13: a pilha de louça só cresce e ela lava sozinha. Ele levanta do sofá,
// pega o pano, e a pilha vai embora entre bolhas de sabão.
export const PalavraLouca: React.FC = () => {
  const f = useCurrentFrame();
  const l = reta(f, [VIRA + 26, 446, 494], [0, 0.4, 1]);
  const c = (a: string, b: string) => mistura(l, a, b);
  const levanta = vai(f, 326, 350);
  const anda = reta(f, [350, 400], [0, 1]);
  const xEle = 236 + 24 * levanta + 268 * anda;
  const ajuda = vai(f, 402, 420);
  const lava = Math.sin(f / 4) * 6;
  const PIA = CHAO - 170;
  const n = Math.round(reta(f, [0, 300, 410, 540], [5, 11, 11, 1]));
  return (
    <MolduraDia som="palavra-louca" fundo="#25384a"
      gancho={{ linhas: ["“Hoje não é", "minha vez.”"], tamanho: 146 }}
      verso={{ grande: ["“...sirvam", "uns aos outros", "mediante", "o amor.”"], resto: [], fonte: "Gálatas 5:13", tamanho: 122, passo: 12, quandoFonte: 112 }}
      aplica={{ linhas: ["Amor também", "lava a louça."], tamanho: 116 }}
      final={{ linhas: ["Ajude antes", "de pedirem."], tamanho: 138, escuro: true }}>
      <Cena id="ceuLou" l={l} ceu={["#25384a", "#526878", "#8fe3c4", "#fff6cf"]} foco={540}>
        {Array.from({ length: 30 }, (_, i) => <rect key={i} x={560 + (i % 6) * 104} y={CHAO - 540 + Math.floor(i / 6) * 74} width={98} height={68} rx={4} fill={c("#61788a", "#ffffff")} opacity={0.32} />)}
        <Piso cor={c("#2a3a4a", "#e39a68")} borda={c("#42576a", "#ffc79c")} />
        {/* sofá */}
        <g transform={`translate(190 ${CHAO + 20})`} fill={c("#4f5f86", "#6c8cf0")}><rect x={-170} y={-206} width={86} height={190} rx={30} /><rect x={-150} y={-110} width={270} height={96} rx={22} /><rect x={92} y={-140} width={54} height={126} rx={24} fill={c("#44527a", "#5474dc")} /><path d="M -128 -14 V 6 M 110 -14 V 6" stroke={c("#25304a", "#8a5a43")} strokeWidth={14} strokeLinecap="round" /></g>
        {/* pia */}
        <rect x={810} y={PIA} width={420} height={220} fill={c("#3c5266", "#ff8f6b")} /><path d={`M 850 ${PIA + 40} H 950 V ${PIA + 190} H 850 Z`} fill="none" stroke={c("#50687e", "#ffc0a5")} strokeWidth={7} /><rect x={790} y={PIA - 18} width={450} height={26} rx={8} fill={c("#7b91a3", "#fff6e6")} />
        <path d={`M 858 ${PIA - 18} V ${PIA - 100} Q 858 ${PIA - 134} 824 ${PIA - 134} V ${PIA - 116}`} stroke={c("#9fb3c2", "#8aa7ba")} strokeWidth={13} fill="none" strokeLinecap="round" />
        {/* pilha de pratos */}
        {Array.from({ length: n }, (_, i) => { const em = i < 5 ? -20 : (i - 5) * 50 + 25; const t = interpolate(f, [em, em + 10], [0, 1], { ...trava, easing: Easing.in(Easing.quad) }); const sw = Math.sin(f / 13) * i * 0.7 * (1 - l); return <g key={i} transform={`translate(${958 + sw + (i % 3 - 1) * 5} ${PIA - 26 - i * 23 - 130 * (1 - t)})`} opacity={t}><path d="M -66 -12 H 66 Q 58 8 30 10 H -30 Q -58 8 -66 -12 Z" fill={["#ffffff", "#ffd68a", "#9fd9ea"][i % 3]} /><ellipse cy={-12} rx={66} ry={7} fill={["#dfe6ea", "#f0b95a", "#7bc0d6"][i % 3]} /></g>; })}
        {/* ela */}
        <ellipse cx={730} cy={CHAO + 42} rx={74} ry={10} fill="#10121f" opacity={0.24} />
        <Gente x={730} y={CHAO + 40} l={l} cor="coral" esc={1.38} calca={["#4a3a5c", "#6a5484"]} inclina={macio(f, [0, 260, 404, 440], [8, 17, 15, 5])} mao={{ x: 58 + lava * 0.6, y: -30 + lava }} maoFundo={{ x: 66 - lava * 0.6, y: -34 }}
          cabeca={{ humor: reta(f, [0, 200, 404, 430, 470], [0.25, 0, 0.05, 0.75, 1]), penteado: "coque", tomPele: "moreno", suor: f < 400, giro: macio(f, [0, 220, 400, 424], [6, 15, 13, -5]), olharY: f < 400 ? 1.5 : 0, fechado: f > 520 }} />
        <circle cx={808} cy={PIA - 26} r={24} fill="#ffffff" opacity={0.9} /><circle cx={836} cy={PIA - 24} r={18} fill="#ffffff" opacity={0.8} />
        {/* ele */}
        <ellipse cx={xEle} cy={CHAO + 42} rx={74} ry={10} fill="#10121f" opacity={0.24 * levanta} />
        <Gente x={xEle} y={CHAO + 40} l={l} cor="amarelo" esc={1.44} hy={-84 - 23 * levanta} pes={anda > 0 && anda < 1 ? passos(268 * anda, 1.44, 25) : [mix(levanta, { x: 58, y: 0 }, PARADO[0]), mix(levanta, { x: 40, y: 0 }, PARADO[1])]}
          inclina={macio(f, [0, 200, 312, 326, 350], [-16, -16, 2, 14, 4])}
          mao={mix(ajuda, mix(levanta, { x: 46, y: -44 }, { x: 24, y: -10 }), { x: 56, y: -50 })} maoFundo={mix(ajuda, mix(levanta, { x: -24, y: -112 }, { x: 18, y: 10 }), { x: 62 + lava * 0.5, y: -62 + lava })}
          dobraFundo={levanta < 0.5 ? -1 : 1}
          cabeca={{ humor: reta(f, [0, 200, 280, 326, 410, 460], [0.8, 0.7, 0.15, 0.3, 0.75, 1]), giro: macio(f, [0, 200, 270, 330], [-8, -8, 4, 2]), fechado: f < 60 || f > 520 }} />
        {/* controle remoto, depois prato e pano */}
        {levanta < 0.4 ? <rect x={xEle + 62} y={CHAO - 168} width={16} height={46} rx={5} fill="#171a28" transform={`rotate(40 ${xEle + 70} ${CHAO - 146})`} /> : null}
        {ajuda > 0 ? <g transform={`translate(${xEle + 98} ${CHAO - 184}) scale(${ajuda})`}><circle r={38} fill="#ffffff" /><circle r={24} fill="none" stroke="#9fd9ea" strokeWidth={6} /><path d={`M ${-4 + lava} -14 Q 34 -20 36 12 L 28 62 Q 8 52 -6 60 Z`} fill="#ff6f7d" /></g> : null}
        {/* bolhas */}
        {Array.from({ length: 16 }, (_, i) => { const t = ((f + i * 19) % 120) / 120; const r = 9 + (i * 7) % 20; return <g key={i} transform={`translate(${800 + (i % 5 - 2.5) * 90 * (0.3 + t) - 90 * t + 14 * Math.sin(t * 7 + i)} ${PIA - 40 - 330 * t})`} opacity={(0.2 + 0.8 * l) * Math.sin(t * Math.PI)}><circle r={r} fill="#ffffff" fillOpacity={0.35} stroke="#ffffff" strokeWidth={3} /><circle cx={-r * 0.35} cy={-r * 0.35} r={r * 0.2} fill="#fff" /></g>; })}
        <Coracoes x={640} y={1270} de={446} n={3} />
      </Cena>
    </MolduraDia>
  );
};
