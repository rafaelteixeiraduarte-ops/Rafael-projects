import { useCurrentFrame } from "remotion";
import { calma } from "./BonecoPalavra";
import { Brilho, Ceu, Ele, Moldura, vai } from "./MolduraPalavra";
import { FONTE } from "./PalavraAmanha";
import { mistura } from "./PersonagemPalavra";

// Provérbios 19:11: fecham ele no trânsito e a raiva sobe, com buzina de todo lado. Ele
// respira, deixa passar, e a rua anda.

const CHAO = 1690;

const Carro: React.FC<{ x: number; y: number; s: number; cor: string; f: number; freio: number; v: number }> = ({ x, y, s, cor, f, freio, v }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -170 -40 V -86 Q -168 -106 -140 -108 L -96 -112 L -56 -170 Q -48 -182 -30 -182 H 50 Q 68 -182 78 -170 L 116 -112 L 158 -102 Q 176 -96 176 -78 V -40 Z" fill={cor} />
    <path d="M -76 -112 L -42 -160 H 4 V -112 Z M 18 -112 V -160 H 56 L 92 -112 Z" fill="#23344a" />
    <rect x={-172} y={-88} width={16} height={24} rx={5} fill={mistura(freio, "#7a2430", "#ff3b3b")} />
    {freio > 0.3 ? <circle cx={-166} cy={-76} r={34} fill="#ff3b3b" opacity={0.3 * freio} /> : null}
    <rect x={160} y={-86} width={16} height={20} rx={5} fill="#fff0b0" />
    {[-100, 104].map((k) => <g key={k} transform={`translate(${k} -36) rotate(${f * v})`}><circle r={36} fill="#15171d" /><circle r={17} fill="#aab2bd" /><path d="M -14 0 H 14 M 0 -14 V 14" stroke="#5a626e" strokeWidth={5} /></g>)}
  </g>
);

export const PalavraTransito: React.FC = () => {
  const f = useCurrentFrame();
  const l = vai(f, [346, 440], [0, 1], calma);
  const c = (a: string, b: string) => mistura(l, a, b);
  const raiva = vai(f, [20, 60, 330, 372], [0.1, 0.9, 1, 0]);
  const treme = raiva * Math.sin(f * 1.9) * 3;
  const fuga = f > 372 ? (f - 372) ** 1.5 * 0.55 : 0; // o carro que fechou vai embora
  const fecha = vai(f, [4, 44], [-320, 850], calma);
  const rua = f < 392 ? 0 : (f - 392) * 7;
  const respira = vai(f, [344, 372, 400], [0, 1, 0], calma);
  const acena = vai(f, [380, 400, 452, 470], [0, 1, 1, 0], calma) + vai(f, [474, 494], [0, 1], calma);
  return (
    <Moldura som="palavra-transito" fundo="#26120f" gancho={["Te fecharam", "no trânsito?"]} verso={["“...sua glória", "é ignorar", "as ofensas.”"]} fonte="Provérbios 19:11" aplica={["Respira.", "Deixa passar."]} final={["Sua paz", "vale mais."]}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        <defs><clipPath id="vidroTt"><path d="M 250 1430 L 352 1180 Q 366 1150 400 1150 H 640 Q 676 1150 700 1180 L 846 1430 Z" /></clipPath></defs>
        <Ceu id="ceuTt" cores={[c("#2a1210", "#123a6b"), c("#5a231a", "#3f86b8"), c("#8a3d24", "#ffe0ac")]} />
        <Brilho id="solTt" cor="#fff0c0" x={820} y={1150} r={480} o={l} />
        <g transform={`translate(${-((rua * 0.3) % 1040)} 0)`}>
          {Array.from({ length: 16 }, (_, i) => { const k = i % 8; const h = 260 + ((k * 151) % 230); return <g key={i} transform={`translate(${i * 130} ${1470 - h})`}><rect width={122} height={h} fill={c(k % 2 ? "#46190f" : "#541f15", k % 2 ? "#5a8fb0" : "#6fa3c0")} />{Array.from({ length: 8 }, (_, w) => <rect key={w} x={22 + (w % 2) * 48} y={28 + Math.floor(w / 2) * 52} width={28} height={30} fill={(k * 3 + w) % 4 ? c("#6b2a1c", "#8fc0d8") : "#ffd98a"} />)}</g>; })}
        </g>
        <rect y={1460} width={1080} height={460} fill={c("#2a1512", "#4a5a70")} />
        <path d="M 0 1460 H 1080" stroke={c("#7a3a28", "#fff0cf")} strokeWidth={8} />
        {/* fila do fundo */}
        {[0, 1, 2, 3].map((i) => <Carro key={i} x={(((i * 390 + 60 + rua * 1.15) % 1560) + 1560) % 1560 - 240} y={1532} s={0.86} cor={[c("#7a3a2c", "#e8604a"), c("#6b4a30", "#f0b03f"), c("#5a3a38", "#f3ead6"), c("#6e3030", "#3f9d7c")][i]} f={rua / 8} freio={1 - l} v={4} />)}
        <g transform={`translate(${-(rua % 200)} 0)`}>{Array.from({ length: 8 }, (_, i) => <path key={i} d={`M ${i * 200} 1880 h 110`} stroke={c("#6b4a38", "#fff4d6")} strokeWidth={14} strokeLinecap="round" />)}</g>
        {/* carro dele */}
        <g transform={`translate(${-125 + treme} ${Math.sin(f / 3) * 1.5 - 6 * respira})`}>
          <path d="M 236 1440 L 340 1172 Q 356 1130 402 1130 H 640 Q 690 1130 716 1168 L 868 1440 Z" fill={c("#b8432f", "#ffb63c")} />
          <path d="M 250 1430 L 352 1180 Q 366 1150 400 1150 H 640 Q 676 1150 700 1180 L 846 1430 Z" fill={c("#3a2a2c", "#9fd0e0")} />
          <g clipPath="url(#vidroTt)">
            <rect x={385} y={1230} width={60} height={240} rx={26} fill={c("#241718", "#5a7a8a")} />
            <Ele f={f} x={520} y={1712 - 4 * respira} esc={1.72} pes={[{ x: 10, y: 0 }, { x: -10, y: 0 }]} mao={{ x: 62 - 10 * acena, y: -32 - 58 * acena }} maoFundo={{ x: 64, y: -36 }} inclina={vai(f, [0, 60, 340, 372], [2, 11, 11, -2], calma)} humor={vai(f, [0, 30, 340, 380, 430], [0.5, 0, 0, 0.6, 1])} roupa={{ cor: "#3f7fc4", luz: "#74aee6", manga: "#3269a5", mangaFundo: "#275384" }} cabeca={{ raiva, giro: vai(f, [0, 60, 340, 366, 400], [0, 8, 8, -12, -6], calma), fechado: (f > 344 && f < 384) || f > 545 }} />
            <path d="M 672 1330 L 640 1440" stroke="#1b1214" strokeWidth={16} strokeLinecap="round" /><ellipse cx={660} cy={1372} rx={14} ry={58} transform="rotate(16 660 1372)" fill="none" stroke="#1b1214" strokeWidth={13} />
          </g>
          <path d={`M 60 ${CHAO - 50} V 1510 Q 62 1446 130 1440 L 238 1430 H 862 L 960 1452 Q 1020 1466 1022 1530 V ${CHAO - 50} Q 1020 ${CHAO - 36} 1000 ${CHAO - 36} H 82 Q 60 ${CHAO - 36} 60 ${CHAO - 50} Z`} fill={c("#c94c36", "#ffc24d")} />
          <path d="M 66 1540 H 1020" stroke={c("#8f3222", "#e09a2a")} strokeWidth={8} /><path d="M 540 1440 V 1640" stroke={c("#8f3222", "#e09a2a")} strokeWidth={6} /><rect x={566} y={1488} width={66} height={16} rx={8} fill={c("#8f3222", "#e09a2a")} />
          <rect x={984} y={1492} width={38} height={44} rx={12} fill="#fff0b0" /><rect x={60} y={1492} width={28} height={50} rx={10} fill="#ff4a3b" />
          {[250, 830].map((k) => <g key={k} transform={`translate(${k} ${CHAO - 30}) rotate(${rua * 0.8})`}><circle r={86} fill="#15171d" /><circle r={42} fill="#c5ccd6" /><path d="M -34 0 H 34 M 0 -34 V 34" stroke="#6b7480" strokeWidth={9} /></g>)}
        </g>
        {/* quem fechou */}
        <Carro x={fecha + fuga} y={CHAO + 96} s={1.2} cor="#8a5cc9" f={fuga / 6 + (f < 44 ? fecha / 5 : 181)} freio={vai(f, [30, 40, 364, 374], [0, 1, 1, 0])} v={5} />
        {/* buzinas */}
        {[[830, 1120, 26], [150, 1230, 52], [880, 1290, 78]].map(([bx, by, em], i) => {
          const o = vai(f, [em, em + 8, 336, 350], [0, 1, 1, 0]); const p = 1 + 0.12 * Math.max(0, Math.sin((f + i * 11) / 4));
          return o > 0 ? <g key={i} transform={`translate(${bx} ${by}) rotate(${[-8, 6, 9][i]}) scale(${p})`} opacity={o}><path d="M -112 0 L -92 -26 L -100 -54 L -60 -50 L -34 -76 L 0 -54 L 40 -76 L 58 -48 L 100 -50 L 92 -20 L 114 4 L 90 26 L 98 54 L 54 50 L 28 74 L -6 54 L -42 74 L -58 48 L -100 52 L -90 24 Z" fill="#ffd23c" /><text y={17} textAnchor="middle" fontFamily={FONTE} fontSize={50} fill="#7a1f14">{i === 1 ? "fom!" : "bíii!"}</text></g> : null;
        })}
        {respira > 0.05 ? [0, 1, 2].map((i) => { const t = vai(f, [366 + i * 6, 406 + i * 6], [0, 1]); return t > 0 && t < 1 ? <circle key={i} cx={510 + 130 * t} cy={1262 - 60 * t - i * 8} r={8 + 22 * t} fill="#ffffff" opacity={0.6 * (1 - t)} /> : null; }) : null}
      </svg>
    </Moldura>
  );
};
