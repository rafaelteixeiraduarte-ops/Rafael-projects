import { AbsoluteFill, random, useCurrentFrame } from "remotion";

export type Estouro = { em: number; x: number; y: number; r: number; cor: string };

// Fogos desenhados a partir do frame: sempre iguais a cada render.
export const Fogos: React.FC<{ estouros: Estouro[] }> = ({ estouros }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <svg width={1080} height={1920}>
        {estouros.map((e, i) => {
          const t = frame - e.em;
          if (t < 0 || t > 50) return null;
          const alcance = (q: number) => 1 - Math.exp(-Math.max(0, q) / 9);
          return Array.from({ length: 64 }, (_, k) => {
            const ang = (k / 64) * Math.PI * 2 + random(`a${i}-${k}`) * 0.1;
            const v = e.r * (k % 2 ? 1 : 0.62) * (0.88 + random(`v${i}-${k}`) * 0.2);
            const p = (q: number) => [
              e.x + Math.cos(ang) * v * alcance(q),
              e.y + Math.sin(ang) * v * alcance(q) + 0.035 * Math.max(0, q) ** 2,
            ];
            const [x1, y1] = p(t - 5);
            const [x2, y2] = p(t);
            const pisca = t > 24 ? 0.5 + random(`p${i}-${k}-${t}`) * 0.5 : 1;
            return (
              <line
                key={`${i}-${k}`}
                x1={x1}
                y1={y1}
                x2={x2 + 0.1}
                y2={y2}
                stroke={k % 5 === 0 ? "#fff6e4" : e.cor}
                strokeWidth={5 * (1 - t / 70)}
                strokeLinecap="round"
                opacity={Math.min(1, (50 - t) / 22) * pisca}
              />
            );
          });
        })}
      </svg>
    </AbsoluteFill>
  );
};
