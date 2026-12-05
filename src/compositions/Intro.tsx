import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export type IntroProps = {
  titulo: string;
  subtitulo: string;
  corDestaque: string;
};

export const introSchemaDefaults: IntroProps = {
  titulo: "Rafael Projects",
  subtitulo: "Vídeos feitos com Claude",
  corDestaque: "#D97757",
};

export const Intro: React.FC<IntroProps> = ({
  titulo,
  subtitulo,
  corDestaque,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height, durationInFrames } = useVideoConfig();
  const vertical = height > width;

  const entrada = spring({ frame, fps, config: { damping: 14 } });
  const subtituloEntrada = spring({
    frame: frame - 15,
    fps,
    config: { damping: 18 },
  });
  const barra = interpolate(frame, [10, 40], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const saida = interpolate(
    frame,
    [durationInFrames - 15, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const tamanhoTitulo = vertical ? 110 : 130;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#141413",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Helvetica, Arial, sans-serif",
        opacity: saida,
      }}
    >
      <div style={{ textAlign: "center", padding: 80 }}>
        <div
          style={{
            color: "#FAF9F5",
            fontSize: tamanhoTitulo,
            fontWeight: 800,
            lineHeight: 1.05,
            transform: `translateY(${(1 - entrada) * 60}px) scale(${0.9 + entrada * 0.1})`,
            opacity: entrada,
          }}
        >
          {titulo}
        </div>
        <div
          style={{
            height: 10,
            width: `${barra * (vertical ? 60 : 40)}%`,
            margin: "40px auto",
            backgroundColor: corDestaque,
            borderRadius: 5,
          }}
        />
        <div
          style={{
            color: "#B0AEA5",
            fontSize: tamanhoTitulo * 0.4,
            transform: `translateY(${(1 - subtituloEntrada) * 30}px)`,
            opacity: Math.max(0, subtituloEntrada),
          }}
        >
          {subtitulo}
        </div>
      </div>
    </AbsoluteFill>
  );
};
