import { useCurrentFrame } from "remotion";
import { calma } from "./BonecoPalavra";
import { Brilho, Ceu, Ele, Fagulhas, Moldura, vai } from "./MolduraPalavra";
import { FONTE } from "./PalavraAmanha";
import { mistura } from "./PersonagemPalavra";

// Música: Cadeira Cativa (Zé Neto e Cristiano). João 14:2: toda cadeira já tem dono,
// ele passa por todas, e no fim da fila tem uma guardada para ele.

const CHAO = 1640;
const VAO = 250;
const ALVO = 1500;

const Cadeira: React.FC<{ cor: string; luz: string }> = ({ cor, luz }) => (
  <g>
    <path d="M -58 0 V -240 M 56 0 V -104" stroke={cor} strokeWidth={18} strokeLinecap="round" />
    <rect x={-70} y={-268} width={26} height={170} rx={13} fill={luz} />
    <rect x={-70} y={-120} width={142} height={26} rx={12} fill={luz} />
  </g>
);

export const PalavraCadeira: React.FC = () => {
  const f = useCurrentFrame();
  const l = vai(f, [336, 440], [0, 1], calma);
  const c = (a: string, b: string) => mistura(l, a, b);
  const wx = vai(f, [0, 84, 110, 410], [0, 330, 400, ALVO]);
  const anda = vai(f, [400, 412], [1, 0]);
  const senta = vai(f, [416, 446], [0, 1], calma);
  const cam = 430 + 110 * vai(f, [380, 450], [0, 1], calma);
  const feliz = vai(f, [470, 500], [0, 1], calma);
  return (
    <Moldura som="palavra-cadeira" fundo="#160d1f" gancho={["Sente que não", "tem lugar", "pra você?"]} verso={["“Na casa de meu Pai", "há muitos aposentos;", "[...] Vou preparar", "lugar para vocês.”"]} fonte="Jesus, em João 14:2" aplica={["Deus guardou", "o seu."]} final={["Seu lugar", "é com Ele."]}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        <Ceu id="ceuCa" cores={[c("#140b1c", "#3b0d3d"), c("#24142f", "#7b1f55"), c("#35203f", "#c9486a")]} />
        <g transform={`translate(${cam - wx} 0)`}>
          {Array.from({ length: 15 }, (_, i) => <g key={i}><rect x={-560 + i * 200} y={1010} width={96} height={CHAO - 1010} fill={c("#1e1128", "#5e1747")} /><path d={`M ${-540 + i * 200} 1010 v ${CHAO - 1010}`} stroke={c("#2c1938", "#92285f")} strokeWidth={8} /></g>)}
          <path d="M -700 1010 H 2700" stroke={c("#3e2a49", "#ffbf6b")} strokeWidth={14} />
          <rect x={-700} y={CHAO - 20} width={3400} height={400} fill={c("#1a1022", "#45122f")} />
          <path d={`M -700 ${CHAO - 20} H 2700`} stroke={c("#3e2a49", "#d9586a")} strokeWidth={8} />
          <Brilho id="luzCa" cor="#ffdf95" x={ALVO} y={CHAO - 170} r={430} o={vai(f, [250, 330], [0, 1])} />
          {Array.from({ length: 9 }, (_, i) => i - 2).map((i) => {
            const x = i * VAO - 120;
            return x > ALVO - 200 ? null : (
              <g key={i}>
                <g transform={`translate(${x} ${CHAO})`}><Cadeira cor={c("#2d1d38", "#5b2145")} luz={c("#45304f", "#8a3560")} /></g>
                <Ele f={f + i * 37} x={x} y={CHAO + 4} esc={1.32} hy={-86} pes={[{ x: 48, y: 0 }, { x: 40, y: 0 }]} inclina={0} mao={{ x: 34, y: -6 }} maoFundo={{ x: 38, y: -4 }} humor={0.55 + 0.4 * l} roupa={{ cor: c("#4a3a55", ["#5f7fb8", "#c98a3c", "#6a9a7a"][(i + 2) % 3]), luz: c("#5c4a68", "#e8d3b0"), manga: c("#3e3048", "#6a4a68"), mangaFundo: c("#32263b", "#543a53") }} calca={["#271b30", "#33243d"]} sapato={["#1a1121", "#231729"]} cabeca={{ penteado: (["curto", "coque", "topete"] as const)[(i + 2) % 3], noite: 0.8 * (1 - l) + 0.1 }} />
              </g>
            );
          })}
          {/* a cadeira dele */}
          <g transform={`translate(${ALVO} ${CHAO})`}>
            <Cadeira cor="#c98a2c" luz="#ffc94f" />
            <g transform={`translate(-30 ${-424 - 56 * senta - 10 * Math.sin(f / 16)}) scale(${vai(f, [270, 300], [0.6, 1], calma)})`} opacity={vai(f, [270, 300], [0, 1])}>
              <path d="M -120 -46 H 180 Q 196 -46 196 -30 V 30 Q 196 46 180 46 H 60 L 30 82 L 4 46 H -120 Q -136 46 -136 30 V -30 Q -136 -46 -120 -46 Z" fill="#fff3d6" />
              <text x={30} y={18} textAnchor="middle" fontFamily={FONTE} fontSize={56} fill="#7b1f55">é sua</text>
            </g>
          </g>
          <ellipse cx={wx} cy={CHAO + 44 - 38 * senta} rx={80} ry={11} fill="#0c0612" opacity={0.4 * (1 - senta)} />
          <Ele f={f} x={wx} y={CHAO + 42 - 38 * senta} esc={1.45} andado={wx} anda={anda} hy={vai(senta, [0, 1], [-107, -80])} pes={senta > 0 ? [{ x: 10 + 40 * senta, y: 0 }, { x: -6 + 46 * senta, y: 0 }] : undefined} vence={feliz} humor={vai(f, [0, 250, 340, 420, 446], [0.12, 0.15, 0.5, 0.8, 1])} inclina={vai(f, [0, 300, 380, 440], [11, 11, 3, -3])} roupa={{ cor: c("#4d6b8a", "#f2efe6"), luz: c("#6c8cab", "#ffffff"), manga: c("#405a75", "#d9d3c4"), mangaFundo: c("#33485e", "#bdb6a4") }} cabeca={{ giro: vai(f, [0, 70, 100, 180, 210, 300, 340, 440, 480], [12, 12, -4, -4, 12, 12, -4, -4, -16], calma), fechado: f > 540 }} />
          <Fagulhas f={f} x={ALVO} y={CHAO - 20} o={feliz} largo={620} />
        </g>
      </svg>
    </Moldura>
  );
};
