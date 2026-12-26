import { loadFont } from "./fontes";
import {
  AbsoluteFill,
  Easing,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

loadFont();

// Cores tiradas da fachada e do mascote da loja.
const PAREDE = "#F5DC98";
const PRETO = "#14161F";
const LARANJA = "#F26A1F";

const limite = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;

const Placa: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const entrada = spring({ frame, fps, config: { damping: 16 } });
  const linha = (atraso: number) => {
    const t = interpolate(frame, [atraso, atraso + 12], [0, 1], {
      ...limite,
      easing: Easing.out(Easing.cubic),
    });
    return { opacity: t, transform: `translateY(${(1 - t) * 50}px)` };
  };
  return (
    <AbsoluteFill style={{ backgroundColor: PAREDE }}>
      <div
        style={{
          position: "absolute",
          top: 420,
          width: 1080,
          height: 469,
          overflow: "hidden",
          transform: `translateY(${(1 - entrada) * -900}px)`,
        }}
      >
        <Img
          src={staticFile("mestre/fachada.jpg")}
          style={{ width: 1080, height: 469 }}
        />
      </div>
      <div
        style={{
          position: "absolute",
          top: 990,
          left: 80,
          right: 80,
          fontFamily: "Bevan",
          fontSize: 104,
          lineHeight: 1.18,
          color: PRETO,
        }}
      >
        <div style={linha(12)}>Sua TV deu defeito?</div>
        <div style={{ ...linha(28), color: "#C2440A" }}>Mostra pro Mestre.</div>
      </div>
    </AbsoluteFill>
  );
};

const Contato: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const mola = (atraso: number) =>
    spring({ frame: frame - atraso, fps, config: { damping: 13 } });
  const logo = mola(0);
  const numero = mola(14);
  const pulso = 1 + 0.02 * Math.sin(Math.max(0, frame - 45) / 6);
  const rodape = interpolate(frame, [28, 40], [0, 1], limite);
  return (
    <AbsoluteFill
      style={{
        backgroundColor: PAREDE,
        alignItems: "center",
        fontFamily: "Lexend",
        color: PRETO,
      }}
    >
      <Img
        src={staticFile("mestre/logo.png")}
        style={{
          position: "absolute",
          top: 260,
          width: 600,
          transform: `scale(${logo}) rotate(${(1 - logo) * -12}deg)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 985,
          left: 60,
          right: 60,
          padding: "46px 0 52px",
          borderRadius: 44,
          backgroundColor: PRETO,
          textAlign: "center",
          transform: `scale(${numero * pulso})`,
        }}
      >
        <div style={{ color: "#fff", fontSize: 66, fontWeight: 600 }}>
          Chame no WhatsApp
        </div>
        <div
          style={{
            color: LARANJA,
            fontSize: 98,
            fontWeight: 700,
            whiteSpace: "nowrap",
            marginTop: 10,
          }}
        >
          (24) 98154-9445
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          top: 1330,
          textAlign: "center",
          fontSize: 56,
          fontWeight: 600,
          lineHeight: 1.4,
          opacity: rodape,
        }}
      >
        Avaliação grátis
        <br />
        Garantia de 90 dias
      </div>
    </AbsoluteFill>
  );
};

export const ChamadaFinal: React.FC = () => (
  <AbsoluteFill>
    <Sequence durationInFrames={80}>
      <Placa />
    </Sequence>
    <Sequence from={80}>
      <Contato />
    </Sequence>
  </AbsoluteFill>
);
