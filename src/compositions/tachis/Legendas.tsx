import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { cores, fonte } from "./marca";

// Cada legenda: texto e momento (em segundos) em que aparece e some.
// As palavras acendem uma a uma, no estilo das legendas de Reels e Shorts.
export const LEGENDAS = [
  { inicio: 0.6, fim: 3.3, texto: "Conheça a Tachi-S." },
  { inicio: 3.7, fim: 6.8, texto: "Fundada em 1954, no Japão." },
  { inicio: 7.2, fim: 10.8, texto: "Assentos com conforto, segurança e qualidade." },
  { inicio: 11.3, fim: 15.6, texto: "No Brasil: Resende (RJ) e São José dos Pinhais (PR)." },
  { inicio: 16.4, fim: 20.6, texto: "Bancos para o Nissan Kicks e o Renault Duster." },
  { inicio: 21.4, fim: 26.6, texto: "Do Japão para as Américas e a Ásia." },
];

export const Legendas: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const segundo = frame / fps;

  const atual = LEGENDAS.find((l) => segundo >= l.inicio && segundo < l.fim);
  if (!atual) return null;

  const inicioF = atual.inicio * fps;
  const fimF = atual.fim * fps;
  const entrada = spring({ frame: frame - inicioF, fps, config: { damping: 16 } });
  const saida = interpolate(frame, [fimF - 6, fimF], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const palavras = atual.texto.split(" ");
  // as palavras acendem ao longo dos primeiros 70% do tempo da legenda
  const janela = (fimF - inicioF) * 0.7;

  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 56 }}>
      <div
        style={{
          display: "flex",
          gap: 14,
          padding: "16px 34px",
          borderRadius: 18,
          background: "rgba(20, 16, 16, 0.82)",
          fontFamily: fonte,
          fontSize: 46,
          fontWeight: 800,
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
                transform: `scale(${1 + (aceso ? (1 - pulo) * 0.25 : 0)})`,
                display: "inline-block",
                textDecoration: aceso && i === Math.floor((frame - inicioF) / (janela / palavras.length)) ? "underline" : "none",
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
