import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  random,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { loadFont as loadCinzel } from "@remotion/google-fonts/Cinzel";
import { loadFont as loadCormorant } from "@remotion/google-fonts/CormorantGaramond";

const { fontFamily: titulo } = loadCinzel("normal", {
  weights: ["400", "700"],
  subsets: ["latin", "latin-ext"],
});
const { fontFamily: texto } = loadCormorant("italic", {
  weights: ["500"],
  subsets: ["latin", "latin-ext"],
});

const OURO = "#F4D58D";
const CENA = 150; // 5 s por cena

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// Aparece e some suavemente dentro de uma cena
const useFade = (dur = CENA) => {
  const f = useCurrentFrame();
  return interpolate(f, [0, 18, dur - 18, dur], [0, 1, 1, 0], clamp);
};

// ---------- Fundo: estrelas que acendem aos poucos ----------
const ESTRELAS = new Array(220).fill(0).map((_, i) => ({
  x: random(`x${i}`) * 100,
  y: random(`y${i}`) * 100,
  r: 1 + random(`r${i}`) * 3,
  surge: random(`s${i}`) * 420 + 90,
  pisca: random(`p${i}`) * Math.PI * 2,
}));

const Ceu: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const brilho = interpolate(frame, [0, 120, 300, durationInFrames], [0, 0.15, 0.6, 1], clamp);
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse at 50% 45%, rgba(70,50,120,${brilho * 0.6}) 0%, #05030d 70%)`,
      }}
    >
      {ESTRELAS.map((s, i) => {
        const o =
          interpolate(frame, [s.surge, s.surge + 30], [0, 1], clamp) *
          (0.55 + 0.45 * Math.sin(frame / 12 + s.pisca));
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: `${s.x}%`,
              top: `${s.y}%`,
              width: s.r,
              height: s.r,
              borderRadius: "50%",
              background: "#fff8e1",
              boxShadow: `0 0 ${s.r * 3}px #fff1c1`,
              opacity: o,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

// ---------- Texto padrão ----------
const Frase: React.FC<{ linhas: string[]; top?: string; tamanho?: number }> = ({
  linhas,
  top = "62%",
  tamanho = 74,
}) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        position: "absolute",
        top,
        left: 90,
        right: 90,
        textAlign: "center",
        fontFamily: texto,
        fontStyle: "italic",
        fontSize: tamanho,
        lineHeight: 1.25,
        color: "#f7efe0",
        textShadow: "0 0 30px rgba(0,0,0,0.9)",
      }}
    >
      {linhas.map((l, i) => {
        const o = interpolate(frame, [10 + i * 22, 34 + i * 22], [0, 1], clamp);
        const y = interpolate(frame, [10 + i * 22, 34 + i * 22], [20, 0], clamp);
        return (
          <div key={i} style={{ opacity: o, transform: `translateY(${y}px)` }}>
            {l}
          </div>
        );
      })}
    </div>
  );
};

// Luz central (Eru / a Chama Imperecível)
const Luz: React.FC<{ tamanho: number; intensidade: number }> = ({ tamanho, intensidade }) => {
  const frame = useCurrentFrame();
  const pulso = 1 + Math.sin(frame / 10) * 0.05;
  return (
    <div
      style={{
        position: "absolute",
        left: "50%",
        top: "36%",
        width: tamanho * pulso,
        height: tamanho * pulso,
        transform: "translate(-50%, -50%)",
        borderRadius: "50%",
        background: `radial-gradient(circle, rgba(255,250,230,${intensidade}) 0%, rgba(244,213,141,${intensidade * 0.6}) 25%, rgba(244,180,90,${intensidade * 0.2}) 50%, transparent 70%)`,
      }}
    />
  );
};

// ---------- Cenas ----------
const Cena1: React.FC = () => {
  const fade = useFade();
  return (
    <AbsoluteFill style={{ opacity: fade }}>
      <Frase linhas={["Antes de tudo...", "não havia nada.", "Só o silêncio."]} top="40%" tamanho={84} />
    </AbsoluteFill>
  );
};

const Cena2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fade = useFade();
  const luz = spring({ frame, fps, config: { damping: 30 } });
  const nome = spring({ frame: frame - 30, fps, config: { damping: 16 } });
  return (
    <AbsoluteFill style={{ opacity: fade }}>
      <Luz tamanho={900 * luz} intensidade={luz} />
      <div
        style={{
          position: "absolute",
          top: "56%",
          width: "100%",
          textAlign: "center",
          fontFamily: titulo,
          color: OURO,
          opacity: nome,
          transform: `scale(${0.85 + nome * 0.15})`,
          textShadow: "0 0 40px rgba(244,213,141,0.7)",
        }}
      >
        <div style={{ fontSize: 46, letterSpacing: 14, color: "#e8dcc4" }}>EXISTIA</div>
        <div style={{ fontSize: 128, fontWeight: 700, lineHeight: 1.05, marginTop: 10 }}>
          ERU
          <br />
          ILÚVATAR
        </div>
        <div style={{ fontFamily: texto, fontStyle: "italic", fontSize: 60, color: "#f7efe0", marginTop: 24 }}>
          “O Único”, o Pai de Todos
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Cena3: React.FC = () => {
  const frame = useCurrentFrame();
  const fade = useFade();
  // Faíscas que saem da luz: os Ainur
  const faiscas = new Array(14).fill(0).map((_, i) => {
    const ang = (i / 14) * Math.PI * 2 + random(`a${i}`) * 0.4;
    const t = interpolate(frame, [20 + i * 4, 90 + i * 4], [0, 1], clamp);
    const dist = t * (300 + random(`d${i}`) * 120);
    return { x: Math.cos(ang) * dist, y: Math.sin(ang) * dist, o: t };
  });
  return (
    <AbsoluteFill style={{ opacity: fade }}>
      <Luz tamanho={600} intensidade={0.9} />
      {faiscas.map((f, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: `calc(50% + ${f.x}px)`,
            top: `calc(36% + ${f.y}px)`,
            width: 26,
            height: 26,
            transform: "translate(-50%, -50%)",
            borderRadius: "50%",
            background: "radial-gradient(circle, #ffffff 0%, #9fd3ff 40%, transparent 70%)",
            opacity: f.o,
          }}
        />
      ))}
      <Frase linhas={["Do seu pensamento", "nasceram os Ainur:", "espíritos de luz."]} top="64%" />
    </AbsoluteFill>
  );
};

const Cena4: React.FC = () => {
  const frame = useCurrentFrame();
  const fade = useFade();
  const ondas = new Array(5).fill(0).map((_, k) => {
    const pts = new Array(61).fill(0).map((__, i) => {
      const x = (i / 60) * 1080;
      const amp = interpolate(frame, [0, 60], [0, 70 - k * 10], clamp);
      const y = 900 + Math.sin(i / 4 + frame / 8 + k) * amp * Math.sin((i / 60) * Math.PI);
      return `${x},${y + (k - 2) * 26}`;
    });
    return pts.join(" ");
  });
  return (
    <AbsoluteFill style={{ opacity: fade }}>
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        {ondas.map((p, k) => (
          <polyline
            key={k}
            points={p}
            fill="none"
            stroke={k % 2 ? "#9fd3ff" : OURO}
            strokeWidth={4}
            opacity={0.75}
            style={{ filter: "drop-shadow(0 0 10px rgba(244,213,141,0.8))" }}
          />
        ))}
      </svg>
      <Frase linhas={["Ele lhes deu um tema...", "e eles cantaram."]} top="22%" tamanho={80} />
      <Frase linhas={["A Música dos Ainur"]} top="1150px" tamanho={68} />
    </AbsoluteFill>
  );
};

const Cena5: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fade = useFade();
  const mundo = spring({ frame: frame - 10, fps, config: { damping: 40 } });
  const giro = frame * 0.6;
  return (
    <AbsoluteFill style={{ opacity: fade }}>
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "36%",
          width: 520,
          height: 520,
          transform: `translate(-50%, -50%) scale(${mundo})`,
          borderRadius: "50%",
          background: `radial-gradient(circle at 35% 30%, #cfe9ff 0%, #3b7bb8 30%, #1d3f6e 60%, #081426 100%)`,
          boxShadow: "0 0 90px rgba(159,211,255,0.55), inset -40px -40px 80px rgba(0,0,0,0.6)",
          overflow: "hidden",
        }}
      >
        {/* continentes estilizados */}
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              top: 120 + i * 110,
              left: ((giro + i * 190) % 900) - 300,
              width: 200 + i * 40,
              height: 90,
              borderRadius: "50%",
              background: "rgba(120,170,100,0.75)",
              filter: "blur(4px)",
            }}
          />
        ))}
      </div>
      <Frase linhas={["E a Música", "se tornou o mundo:"]} top="58%" />
      <div
        style={{
          position: "absolute",
          top: "74%",
          width: "100%",
          textAlign: "center",
          fontFamily: titulo,
          fontWeight: 700,
          fontSize: 150,
          color: OURO,
          letterSpacing: 20,
          opacity: interpolate(frame, [50, 75], [0, 1], clamp),
          textShadow: "0 0 40px rgba(244,213,141,0.7)",
        }}
      >
        ARDA
      </div>
    </AbsoluteFill>
  );
};

const Cena6: React.FC = () => {
  const frame = useCurrentFrame();
  const fade = interpolate(frame, [0, 18], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ opacity: fade }}>
      <Luz tamanho={700} intensidade={0.7} />
      <Frase
        linhas={["Eru Ilúvatar:", "o criador de tudo", "no mundo de Tolkien."]}
        top="56%"
        tamanho={80}
      />
      <div
        style={{
          position: "absolute",
          bottom: 230,
          width: "100%",
          textAlign: "center",
          fontFamily: titulo,
          fontSize: 34,
          letterSpacing: 6,
          color: "#c9bda6",
          opacity: interpolate(frame, [70, 95], [0, 1], clamp),
        }}
      >
        O SILMARILLION · J.R.R. TOLKIEN
      </div>
    </AbsoluteFill>
  );
};

export const EruIluvatar: React.FC = () => {
  const { durationInFrames } = useVideoConfig();
  return (
    <AbsoluteFill style={{ backgroundColor: "#05030d" }}>
      <Ceu />
      {[Cena1, Cena2, Cena3, Cena4, Cena5, Cena6].map((C, i) => (
        <Sequence key={i} from={i * CENA} durationInFrames={CENA}>
          <C />
        </Sequence>
      ))}
      <Audio src={staticFile("eru-trilha.wav")} volume={(f) => interpolate(f, [0, 30, durationInFrames - 45, durationInFrames], [0, 0.8, 0.8, 0], clamp)} />
    </AbsoluteFill>
  );
};
