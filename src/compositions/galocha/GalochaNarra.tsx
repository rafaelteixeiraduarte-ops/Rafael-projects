import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { Sapo } from "./Amigos";
import { Capivara, Pose } from "./Capivara";
import { Cenario } from "./GalochaVideo";

// Galocha apresentando, sem texto e sem som: serve de fundo para vídeos narrados.
// boca = abertura por quadro (0 a 1), medida no áudio; quadro = [início, fim] em quadros do painel vazio no meio.
export type NarraProps = { boca: number[]; quadro: [number, number]; trocas: number[] };

const ease = { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) } as const;

export const GalochaNarra: React.FC<NarraProps> = ({ boca, quadro, trocas }) => {
  const f = useCurrentFrame();
  const lado = interpolate(f, [quadro[0] - 8, quadro[0] + 6], [0, 1], ease) - interpolate(f, [quadro[1] - 6, quadro[1] + 8], [0, 1], ease);
  const m = boca[f] ?? 0;
  // um pulinho a cada fato novo
  const t = Math.min(...trocas.filter((k) => f >= k).map((k) => f - k), 99);
  const h = t < 14 ? 4 * (t / 14) * (1 - t / 14) : 0;
  const pouso = t >= 14 && t < 30 ? Math.exp(-(t - 14) / 4) * Math.cos((t - 14) / 2.4) * 0.1 : 0;
  const respira = Math.sin(f / 11) * 0.012;
  const gesto = Math.sin(f / 8);
  const pisca = f % 89;
  const p: Pose = {
    x: 0, y: h * 60, squash: pouso + respira, lean: Math.sin(f / 23) * 1.5, head: Math.sin(f / 13) * 4 + lado * 3 - m * 3,
    aL: 34 + gesto * 5, bL: 20 + gesto * 8, spread: h * 14, fL: 0, fR: 0,
    // braço aponta para o painel; no centro, acena
    aR: 112 - lado * 26 + gesto * 4, bR: 160 + Math.sin(f / 3.2) * 26 * (1 - lado) - lado * (52 - gesto * 10),
    mouth: 0.1 + m * 0.9, blink: pisca < 7 ? 1 - Math.abs(pisca - 3.5) / 3.5 : 0,
  };
  const s = 0.95 - lado * 0.13;
  const x = 960 - lado * 705;
  return (
    <AbsoluteFill style={{ backgroundColor: "#fff0c4" }}>
      <svg viewBox="0 0 1920 1080" width="100%" height="100%">
        <Cenario f={f * 0.5} />
        <ellipse cx={x} cy={912} rx={180 * s} ry={26 * s} fill="#1d5a6b" opacity={0.3} />
        <g transform={`translate(${x} 905) scale(${s})`}><Capivara p={p} happy={f > quadro[1] + 30} /></g>
        <g transform={`translate(${2150 - lado * 485} ${912 - h * 40}) scale(1.05)`}><Sapo s={pouso + respira} up={0.35 + h * 0.6} boca={0.25} /></g>
        <g transform={`translate(960 470) scale(${lado})`}>
          <rect x={-488} y={-268} width={976} height={560} rx={56} fill="#7a2f57" />
          <rect x={-470} y={-286} width={940} height={550} rx={46} fill="#fff8e1" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
