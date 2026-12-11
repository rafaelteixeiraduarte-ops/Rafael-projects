import { AbsoluteFill, Easing, OffthreadVideo, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const Momento: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // zoom lento durante todo o vídeo + leve "respiro" no começo
  const zoom = interpolate(frame, [0, durationInFrames], [1.0, 1.16], { ...clamp, easing: Easing.inOut(Easing.quad) });
  const panY = interpolate(frame, [0, durationInFrames], [0, -40], clamp);

  const fadeIn = interpolate(frame, [0, 12], [0, 1], clamp);
  const fadeOut = interpolate(frame, [durationInFrames - 20, durationInFrames], [1, 0], clamp);

  // título entra com mola e sai antes da metade
  const titleIn = spring({ frame: frame - 14, fps, config: { damping: 14, stiffness: 120 } });
  const titleOut = interpolate(frame, [95, 115], [1, 0], clamp);
  const titleY = interpolate(titleIn, [0, 1], [60, 0]);

  // legenda final
  const endIn = spring({ frame: frame - (durationInFrames - 90), fps, config: { damping: 16 } });

  return (
    <AbsoluteFill style={{ background: "#000", opacity: fadeIn * fadeOut }}>
      <AbsoluteFill style={{ transform: `scale(${zoom}) translateY(${panY}px)`, filter: "saturate(1.18) contrast(1.06) brightness(1.06) sepia(0.12)" }}>
        <OffthreadVideo src={staticFile("momento.mp4")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </AbsoluteFill>

      {/* vinheta */}
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, rgba(0,0,0,0) 55%, rgba(0,0,0,0.55) 100%)" }} />
      {/* degradê pra leitura do texto */}
      <AbsoluteFill style={{ background: "linear-gradient(to bottom, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0) 28%, rgba(0,0,0,0) 70%, rgba(0,0,0,0.5) 100%)" }} />

      <AbsoluteFill style={{ justifyContent: "flex-start", alignItems: "center", paddingTop: 230 }}>
        <div style={{ opacity: titleIn * titleOut, transform: `translateY(${titleY}px)`, textAlign: "center", fontFamily: "Georgia, serif", color: "#fff", textShadow: "0 6px 30px rgba(0,0,0,0.6)" }}>
          <div style={{ fontSize: 40, letterSpacing: 10, fontFamily: "sans-serif", color: "#ffd9a0" }}>PEQUENOS</div>
          <div style={{ fontSize: 150, fontStyle: "italic", lineHeight: 1 }}>Momentos</div>
        </div>
      </AbsoluteFill>

      <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 230 }}>
        <div style={{ opacity: endIn, transform: `translateY(${interpolate(endIn, [0, 1], [30, 0])}px)`, fontFamily: "Georgia, serif", fontStyle: "italic", fontSize: 64, color: "#fff", textShadow: "0 4px 24px rgba(0,0,0,0.7)" }}>
          o melhor da vida ♥
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
