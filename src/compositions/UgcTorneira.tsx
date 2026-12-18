import React from "react";
import {
  AbsoluteFill,
  Audio,
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

// Vídeo UGC de 20s da torneira gourmet com filtro.
// Clipes gerados na HeyGen (2 x 10s) + legendas, textos na tela e trilha.

const FPS = 30;
const CLIPE = 300; // 10s cada clipe

type Legenda = { de: number; ate: number; texto: string };
type Etiqueta = { de: number; ate: number; texto: string };

// Tempos em segundos no vídeo final (0 a 20)
const LEGENDAS: Legenda[] = [
  { de: 0.1, ate: 1.6, texto: "Gente, eu parei de comprar" },
  { de: 1.6, ate: 3.1, texto: "galão de água. Olha isso." },
  { de: 6.1, ate: 7.4, texto: "Ela tem uma bica móvel pra lavar louça" },
  { de: 7.4, ate: 9.0, texto: "e outra saída só com água filtrada." },
  { de: 13.6, ate: 15.95, texto: "E o melhor: já vem com três refis." },
  { de: 16.2, ate: 17.9, texto: "Água boa por muito tempo." },
  { de: 18.3, ate: 19.95, texto: "Corre que o link tá aqui embaixo 👇" },
];

const ETIQUETAS: Etiqueta[] = [
  { de: 3.15, ate: 6.05, texto: "Bica móvel e flexível" },
  { de: 10.0, ate: 13.1, texto: "Água filtrada na hora 💧" },
  { de: 18.15, ate: 20.0, texto: "Já vem com 3 refis ✅" },
];

// Contorno preto grosso feito com várias sombras (funciona em qualquer navegador)
const CONTORNO = [
  ...Array.from({ length: 16 }, (_, i) => {
    const a = (i / 16) * Math.PI * 2;
    return `${(Math.cos(a) * 5).toFixed(1)}px ${(Math.sin(a) * 5).toFixed(1)}px 0 #000`;
  }),
  "0 8px 20px rgba(0,0,0,0.6)",
].join(", ");

const s = (seg: number) => Math.round(seg * FPS);

const TextoLegenda: React.FC<{ texto: string; dur: number }> = ({ texto, dur }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const entra = spring({ frame, fps, config: { damping: 14, stiffness: 180 } });
  const sai = interpolate(frame, [dur - 4, dur], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 560 }}>
      <div
        style={{
          maxWidth: 900,
          textAlign: "center",
          fontFamily: "Arial Black, Arial, sans-serif",
          fontWeight: 900,
          fontSize: 68,
          lineHeight: 1.15,
          color: "white",
          textShadow: CONTORNO,
          transform: `scale(${interpolate(entra, [0, 1], [0.8, 1])})`,
          opacity: Math.min(entra, sai),
        }}
      >
        {texto}
      </div>
    </AbsoluteFill>
  );
};

const TextoEtiqueta: React.FC<{ texto: string; dur: number }> = ({ texto, dur }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const entra = spring({ frame, fps, config: { damping: 15, stiffness: 160 } });
  const sai = interpolate(frame, [dur - 5, dur], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 230 }}>
      <div
        style={{
          background: "#ffffff",
          color: "#0f2a3d",
          fontFamily: "Arial, sans-serif",
          fontWeight: 800,
          fontSize: 54,
          padding: "18px 38px",
          borderRadius: 22,
          boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
          transform: `translateY(${interpolate(entra, [0, 1], [-60, 0])}px)`,
          opacity: Math.min(entra, sai),
        }}
      >
        {texto}
      </div>
    </AbsoluteFill>
  );
};

export const UgcTorneira: React.FC = () => {
  // Música mais baixa enquanto alguém fala (com rampa suave)
  const volumeMusica = (f: number) => {
    const abaixa = Math.max(
      ...LEGENDAS.map((l) =>
        interpolate(f, [s(l.de) - 8, s(l.de), s(l.ate), s(l.ate) + 8], [0, 1, 1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
      ),
    );
    return 0.28 - 0.18 * abaixa;
  };

  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      <Sequence durationInFrames={CLIPE}>
        <OffthreadVideo src={staticFile("ugc-parte1.mp4")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </Sequence>
      <Sequence from={CLIPE} durationInFrames={CLIPE}>
        <OffthreadVideo src={staticFile("ugc-parte2.mp4")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </Sequence>

      <Audio src={staticFile("ugc-trilha.wav")} volume={volumeMusica} />

      {ETIQUETAS.map((e) => (
        <Sequence key={e.texto} from={s(e.de)} durationInFrames={s(e.ate - e.de)}>
          <TextoEtiqueta texto={e.texto} dur={s(e.ate - e.de)} />
        </Sequence>
      ))}
      {LEGENDAS.map((l) => (
        <Sequence key={l.texto} from={s(l.de)} durationInFrames={s(l.ate - l.de)}>
          <TextoLegenda texto={l.texto} dur={s(l.ate - l.de)} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
