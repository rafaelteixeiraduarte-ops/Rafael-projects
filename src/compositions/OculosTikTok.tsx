import {
  AbsoluteFill,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

// Vídeo 9:16 (15 s) para vender o óculos preto no TikTok Shop.
const FUNDO = "#DBD1C5";
const ESCURO = "#141414";
const DESTAQUE = "#FE2C55"; // vermelho do TikTok
const FONTE = "'Inter Display', Inter, Arial, sans-serif";

const clamp = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;

// Foto do óculos com zoom animado (entrada, respiração, detalhe e volta).
const Foto: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrada = spring({ frame, fps, config: { damping: 16 } });
  const zoomDetalhe = spring({ frame: frame - 210, fps, config: { damping: 18 } });
  const saiDetalhe = spring({ frame: frame - 300, fps, config: { damping: 18 } });
  const respira = interpolate(frame, [60, 210], [1, 1.08], clamp);

  const base = interpolate(entrada, [0, 1], [1.5, 0.86]) * respira;
  const detalhe = zoomDetalhe * (1 - saiDetalhe);
  const escala = base + detalhe * 1.5 - saiDetalhe * 0.12;

  // Origem do zoom: centro do óculos, ou a dobradiça esquerda no detalhe.
  const ox = interpolate(detalhe, [0, 1], [50, 12]);
  const oy = interpolate(detalhe, [0, 1], [47, 46]);
  const desce = interpolate(saiDetalhe, [0, 1], [0, -120]);

  return (
    <AbsoluteFill style={{ backgroundColor: FUNDO }}>
      <Img
        src={staticFile("oculos-preto.jpg")}
        style={{
          position: "absolute",
          height: 1920,
          width: 1280,
          left: -100,
          top: 0,
          transform: `translateY(${desce}px) scale(${escala})`,
          transformOrigin: `${ox}% ${oy}%`,
        }}
      />
    </AbsoluteFill>
  );
};

const Titulo: React.FC<{
  linhas: string[];
  top: number;
  cor?: string;
  tamanho?: number;
  atraso?: number;
}> = ({ linhas, top, cor = ESCURO, tamanho = 112, atraso = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div
      style={{
        position: "absolute",
        top,
        left: 70,
        right: 70,
        textAlign: "center",
        fontFamily: FONTE,
        fontWeight: 900,
        fontSize: tamanho,
        lineHeight: 1.02,
        letterSpacing: -3,
        color: cor,
      }}
    >
      {linhas.map((l, i) => {
        const s = spring({ frame: frame - atraso - i * 6, fps, config: { damping: 13 } });
        return (
          <div
            key={l}
            style={{
              opacity: s,
              transform: `translateY(${(1 - s) * 60}px) scale(${0.85 + s * 0.15})`,
            }}
          >
            {l}
          </div>
        );
      })}
    </div>
  );
};

const Etiqueta: React.FC<{ texto: string; atraso: number; top: number }> = ({
  texto,
  atraso,
  top,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - atraso, fps, config: { damping: 12 } });
  return (
    <div
      style={{
        position: "absolute",
        top,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        opacity: s,
        transform: `scale(${0.6 + s * 0.4})`,
      }}
    >
      <div
        style={{
          background: ESCURO,
          color: "white",
          fontFamily: FONTE,
          fontWeight: 800,
          fontSize: 62,
          padding: "22px 46px",
          borderRadius: 999,
          display: "flex",
          alignItems: "center",
          gap: 22,
        }}
      >
        <span
          style={{
            width: 22,
            height: 22,
            borderRadius: 11,
            background: DESTAQUE,
            display: "inline-block",
          }}
        />
        {texto}
      </div>
    </div>
  );
};

const Chamada: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - 10, fps, config: { damping: 12 } });
  const pulso = 1 + Math.sin(frame / 5) * 0.03;
  const seta = Math.abs(Math.sin(frame / 6)) * 30;
  return (
    <>
      <Titulo linhas={["Garanta o seu", "agora"]} top={230} tamanho={124} />
      <div
        style={{
          position: "absolute",
          top: 1290,
          left: 0,
          right: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 30,
          opacity: s,
          transform: `scale(${(0.7 + s * 0.3) * pulso})`,
        }}
      >
        <div
          style={{
            background: DESTAQUE,
            color: "white",
            fontFamily: FONTE,
            fontWeight: 900,
            fontSize: 76,
            padding: "34px 64px",
            borderRadius: 28,
            boxShadow: "0 18px 40px rgba(254,44,85,0.35)",
          }}
        >
          Toque na sacolinha
        </div>
        <svg
          width="130"
          height="130"
          viewBox="0 0 24 24"
          style={{ transform: `translateY(${seta}px)` }}
        >
          <path
            d="M12 3v15m0 0l-6-6m6 6l6-6"
            stroke={ESCURO}
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </>
  );
};

export const OculosTikTok: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: FUNDO }}>
      <Foto />

      {/* Gancho */}
      <Sequence from={0} durationInFrames={90}>
        <Titulo linhas={["O óculos que", "combina com", "TUDO"]} top={210} />
      </Sequence>

      {/* Qualidades visíveis */}
      <Sequence from={90} durationInFrames={120}>
        <Titulo linhas={["Estilo clássico", "que nunca sai", "de moda"]} top={230} tamanho={100} />
        <Etiqueta texto="Armação preta brilhante" atraso={20} top={1260} />
        <Etiqueta texto="Lente escura" atraso={38} top={1390} />
      </Sequence>

      {/* Detalhe da dobradiça */}
      <Sequence from={210} durationInFrames={90}>
        <Titulo linhas={["Detalhes que", "chamam atenção"]} top={230} tamanho={104} />
      </Sequence>

      {/* Chamada para comprar */}
      <Sequence from={300} durationInFrames={150}>
        <Chamada />
      </Sequence>
    </AbsoluteFill>
  );
};
