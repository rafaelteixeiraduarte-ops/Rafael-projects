import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const Teste8s: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 12 } });
  const hue = interpolate(frame, [0, durationInFrames], [20, 40]);
  const fade = interpolate(frame, [0, 15, durationInFrames - 15, durationInFrames], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const bar = interpolate(frame, [0, durationInFrames], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const seconds = Math.min(8, Math.floor(frame / fps) + 1);
  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(160deg, hsl(${hue},80%,12%), #111)`,
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "sans-serif",
        opacity: fade,
      }}
    >
      <div style={{ transform: `scale(${pop})`, textAlign: "center", color: "white" }}>
        <div style={{ fontSize: 120, fontWeight: 800 }}>Vídeo de teste</div>
        <div style={{ fontSize: 90, color: "#ff7a1a", marginTop: 40 }}>{seconds} / 8 s</div>
      </div>
      <div style={{ position: "absolute", bottom: 260, left: 100, right: 100, height: 20, background: "#333", borderRadius: 10 }}>
        <div style={{ width: `${bar}%`, height: "100%", background: "#ff7a1a", borderRadius: 10 }} />
      </div>
    </AbsoluteFill>
  );
};
