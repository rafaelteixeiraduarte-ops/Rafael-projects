import { Easing, interpolate, useCurrentFrame } from "remotion";
import { mix, passos } from "./BonecoPalavra";
import { CHAO, Cena, Coracoes, Gente, Piso, VIRA, macio, reta, vai } from "./CenaDia";
import { MolduraDia, PARADO } from "./MolduraDia";
import { trava } from "./PalavraAmanha";
import { mistura } from "./PersonagemPalavra";

// Filipenses 4:19: a geladeira está vazia. A vizinha chega com sacolas, e as
// prateleiras se enchem.
const Sacola: React.FC<{ x: number; y: number; cor: string }> = ({ x, y, cor }) => (<g transform={`translate(${x} ${y})`}><path d="M -18 0 Q 0 -44 18 0" stroke={cor} strokeWidth={6} fill="none" /><path d="M 14 0 q 8 -44 30 -50 q -4 26 -14 50 Z" fill="#4fb56a" /><path d="M -30 -4 q 4 -34 14 -36 q 12 4 10 36 Z" fill="#e8b36a" /><path d="M -42 0 H 42 L 36 92 H -36 Z" fill={cor} /></g>);
const COMIDA = [[-58, 0, "leite"], [-6, 0, "ovos"], [52, 0, "maca"], [-50, 1, "pao"], [40, 1, "leite"], [-56, 2, "maca"], [0, 2, "maca"], [54, 2, "ovos"]] as const;
const Item: React.FC<{ t: string }> = ({ t }) => t === "leite" ? <g><path d="M -20 0 V -58 L -10 -76 H 10 L 20 -58 V 0 Z" fill="#ffffff" stroke="#a9c6d6" strokeWidth={3} /><rect x={-20} y={-40} width={40} height={20} fill="#3d8bff" /></g> : t === "ovos" ? <g>{[-16, 0, 16].map((x) => <ellipse key={x} cx={x} cy={-22} rx={9} ry={13} fill="#ffe9cf" />)}<rect x={-28} y={-18} width={56} height={18} rx={5} fill="#b18a6a" /></g> : t === "maca" ? <g><circle cy={-20} r={20} fill="#ef5148" /><path d="M 0 -38 q 2 -12 12 -14" stroke="#4d8f4b" strokeWidth={5} fill="none" /></g> : <g><path d="M -44 0 Q -52 -40 0 -42 Q 52 -40 44 0 Z" fill="#e0a052" /><path d="M -20 -34 l 8 14 M 2 -38 l 8 14" stroke="#b87a34" strokeWidth={5} /></g>;
export const PalavraGeladeira: React.FC = () => {
  const f = useCurrentFrame();
  const l = reta(f, [VIRA - 20, 446, 494], [0, 0.35, 1]);
  const c = (a: string, b: string) => mistura(l, a, b);
  const chega = reta(f, [286, 356], [0, 1]);
  const xV = 1230 - 474 * chega;
  const entrega = vai(f, 368, 392);
  const vira = f >= 340;
  return (
    <MolduraDia som="palavra-geladeira" fundo="#26314a"
      gancho={{ linhas: ["Fim do mês,", "geladeira vazia?"], tamanho: 116 }}
      verso={{ grande: ["“O meu Deus", "suprirá todas", "as necessidades", "de vocês...”"], resto: [], fonte: "Filipenses 4:19", tamanho: 112, passo: 9, quandoFonte: 104 }}
      aplica={{ linhas: ["Às vezes, Deus", "cuida pelas mãos", "de alguém."], tamanho: 104 }}
      final={{ linhas: ["Deus não", "esqueceu você."], tamanho: 126, escuro: true }}>
      <Cena id="ceuGel" l={l} ceu={["#26314a", "#4d5b74", "#ffcf70", "#fff3d6"]} foco={470}>
        {/* azulejos */}
        {Array.from({ length: 36 }, (_, i) => <rect key={i} x={-200 + (i % 12) * 126} y={CHAO - 380 + Math.floor(i / 12) * 126} width={118} height={118} rx={5} fill={c("#56657f", "#ffffff")} opacity={0.34} />)}
        <Piso cor={c("#2b354c", "#e58d62")} borda={c("#42506c", "#ffbf96")} />
        {/* geladeira aberta */}
        <g transform={`translate(214 ${CHAO + 6})`}>
          <rect x={-128} y={-452} width={256} height={452} rx={22} fill={c("#6d7f94", "#58c4c0")} /><rect x={-106} y={-430} width={212} height={408} rx={10} fill={c("#c5dbe6", "#f4fdff")} />
          {[-300, -168].map((y) => <rect key={y} x={-106} y={y} width={212} height={8} fill="#8fb0c2" />)}
          <g transform="translate(-52 -308)"><path d="M -12 0 V -28 H 12 V 0 Z" fill="#9fc4a0" /><rect x={-14} y={-36} width={28} height={10} rx={3} fill="#7d95a0" /></g>
          {COMIDA.map(([x, p, t], i) => { const em = 398 + i * 8; const u = interpolate(f, [em, em + 14], [0, 1], { ...trava, easing: Easing.out(Easing.back(2)) }); return u > 0 ? <g key={i} transform={`translate(${x} ${[-36, -170, -302][p]}) scale(${u})`}><Item t={t} /></g> : null; })}
          <path d="M 128 -452 L 196 -478 V 26 L 128 0 Z" fill={c("#5b6c81", "#3fa9a6")} /><path d="M 184 -300 V -200" stroke={c("#8ea0b3", "#d9fbf8")} strokeWidth={8} strokeLinecap="round" />
          <path d="M 106 -430 L 420 -330 V 40 L 106 -22 Z" fill="#dff4ff" opacity={0.16 * (1 - l)} />
        </g>
        <ellipse cx={520} cy={CHAO + 38} rx={76} ry={10} fill="#10121f" opacity={0.24} /><ellipse cx={xV} cy={CHAO + 38} rx={76} ry={10} fill="#10121f" opacity={0.24} />
        <Gente x={516} y={CHAO + 36} l={l} cor="verde" lado={vira ? 1 : -1} inclina={macio(f, [0, 220, 320, 340, 372], [5, 15, 13, 2, 3])}
          mao={vira ? mix(entrega, { x: 16, y: 8 }, { x: 62, y: -20 }) : { x: 14, y: 12 }} maoFundo={vira ? mix(entrega, { x: 18, y: 10 }, { x: 56, y: -10 }) : macioMao(f)}
          cabeca={{ humor: reta(f, [0, 80, 250, 344, 372, 420], [0.3, 0.1, 0, 0.2, 0.7, 1]), giro: macio(f, [0, 200, 320, 340, 460], [6, 16, 12, 0, -4]), olharY: f < 320 ? 1.5 : 0, lagrima: reta(f, [400, 430, 530, 560], [0, 0.8, 0.8, 0]), fechado: f > 510 }} />
        <Gente x={xV} y={CHAO + 36} l={Math.max(l, 0.6)} cor="rosa" lado={-1} pes={chega < 1 ? passos(1230 - xV, 1.42, 25) : PARADO} inclina={3} calca={["#4a3a5c", "#6a5484"]}
          mao={mix(entrega, { x: 18, y: 8 }, { x: 46, y: -26 })} maoFundo={{ x: 24, y: 10 }} cabeca={{ humor: 1, penteado: "coque", tomPele: "moreno", giro: -3, fechado: f > 480 && f < 560 }} />
        {chega > 0 ? <><Sacola x={xV - 36} y={CHAO - 84} cor="#ef7a4d" /><Sacola x={xV - 26 - 86 * entrega} y={CHAO - 88 - 34 * entrega} cor="#ffd05a" /></> : null}
        <Coracoes x={640} y={1300} de={420} />
      </Cena>
    </MolduraDia>
  );
};
const macioMao = (f: number) => ({ x: macio(f, [0, 200, 300], [50, 40, 24]), y: macio(f, [0, 200, 300], [-60, -52, 6]) });
