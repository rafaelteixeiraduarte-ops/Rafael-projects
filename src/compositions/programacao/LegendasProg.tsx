import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { cores, fonte } from "../tachis/marca";

export type Legenda = { inicio: number; fim: number; texto: string };

// Mesmo estilo das legendas do vídeo Tachi-S: as palavras acendem uma a uma.
export const LegendasProg: React.FC<{ legendas: Legenda[] }> = ({ legendas }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const segundo = frame / fps;
  const atual = legendas.find((l) => segundo >= l.inicio && segundo < l.fim);
  if (!atual) return null;

  const inicioF = atual.inicio * fps;
  const fimF = atual.fim * fps;
  const entrada = spring({ frame: frame - inicioF, fps, config: { damping: 16 } });
  const saida = interpolate(frame, [fimF - 6, fimF], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const palavras = atual.texto.split(" ");
  const janela = (fimF - inicioF) * 0.7;
  const atualIdx = Math.floor((frame - inicioF) / (janela / palavras.length));

  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 48 }}>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          maxWidth: 1650,
          columnGap: 14,
          rowGap: 4,
          padding: "14px 34px",
          borderRadius: 18,
          background: "rgba(20, 16, 16, 0.86)",
          fontFamily: fonte,
          fontSize: 44,
          fontWeight: 800,
          lineHeight: 1.2,
          opacity: entrada * saida,
          transform: `translateY(${(1 - entrada) * 30}px)`,
        }}
      >
        {palavras.map((p, i) => {
          const momento = inicioF + (janela * i) / palavras.length;
          const aceso = frame >= momento;
          const pulo = spring({ frame: frame - momento, fps, config: { damping: 10, stiffness: 200 } });
          return (
            <span
              key={i}
              style={{
                color: aceso ? "#FFFFFF" : "rgba(255,255,255,0.35)",
                transform: `scale(${1 + (aceso ? (1 - pulo) * 0.2 : 0)})`,
                display: "inline-block",
                textDecoration: aceso && i === atualIdx ? "underline" : "none",
                textDecorationColor: cores.principal,
                textDecorationThickness: 6,
                textUnderlineOffset: 8,
              }}
            >
              {p}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
