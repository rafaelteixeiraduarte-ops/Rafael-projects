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
import { ChamadaFinal } from "./ChamadaFinal";

const FPS = 30;
const s = (segundos: number) => Math.round(segundos * FPS);

type Fala = { de: number; ate: number; texto: string };
type Cena = {
  arquivo: string;
  corte: number; // segundo do clipe original em que a cena começa
  duracao: number;
  volume: number;
  falas: Fala[]; // tempos contados dentro da cena já cortada
};

const CENAS: Cena[] = [
  {
    arquivo: "mestre/cena1.mp4",
    corte: 0.6,
    duracao: 6.5,
    volume: 1,
    falas: [
      { de: 3.5, ate: 4.9, texto: "Ah não!" },
      { de: 5.3, ate: 6.5, texto: "Logo agora?" },
    ],
  },
  {
    arquivo: "mestre/cena2.mp4",
    corte: 0.5,
    duracao: 4.5,
    volume: 1,
    falas: [{ de: 2.4, ate: 4.5, texto: "Deixa comigo que eu resolvo!" }],
  },
  {
    arquivo: "mestre/cena3.mp4",
    corte: 0.9,
    duracao: 5,
    volume: 0.8,
    falas: [{ de: 0.6, ate: 2.8, texto: "Voltou!" }],
  },
];

export const DURACAO_ANUNCIO = s(23);

const Legenda: React.FC<{ texto: string }> = ({ texto }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = spring({ frame, fps, config: { damping: 14, stiffness: 180 } });
  return (
    <AbsoluteFill style={{ alignItems: "center" }}>
      <div
        style={{
          position: "absolute",
          top: 1330,
          maxWidth: 860,
          padding: "20px 40px 26px",
          borderRadius: 28,
          backgroundColor: "#14161F",
          color: "#fff",
          fontFamily: "Lexend",
          fontWeight: 700,
          fontSize: 76,
          lineHeight: 1.2,
          textAlign: "center",
          transform: `scale(${0.8 + 0.2 * t})`,
        }}
      >
        {texto}
      </div>
    </AbsoluteFill>
  );
};

export const AnuncioMestre: React.FC = () => {
  let inicio = 0;
  const cenas = CENAS.map((cena) => {
    const de = inicio;
    inicio += cena.duracao;
    return { ...cena, de };
  });
  const falas = cenas.flatMap((c) =>
    c.falas.map((f) => ({ de: s(c.de + f.de), ate: s(c.de + f.ate) })),
  );
  // A música abaixa enquanto alguém fala.
  const volumeMusica = (f: number) =>
    falas.reduce(
      (v, fala) =>
        Math.min(
          v,
          interpolate(
            f,
            [fala.de - 6, fala.de, fala.ate, fala.ate + 8],
            [0.5, 0.16, 0.16, 0.5],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
          ),
        ),
      0.5,
    );
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      {cenas.map((c) => {
        const total = s(c.duracao);
        return (
          <Sequence key={c.arquivo} from={s(c.de)} durationInFrames={total}>
            <OffthreadVideo
              src={staticFile(c.arquivo)}
              trimBefore={s(c.corte)}
              volume={(f) =>
                interpolate(f, [0, 3, total - 5, total], [0, 1, 1, 0], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }) * c.volume
              }
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
            {c.falas.map((f) => (
              <Sequence
                key={f.texto}
                from={s(f.de)}
                durationInFrames={s(f.ate) - s(f.de)}
              >
                <Legenda texto={f.texto} />
              </Sequence>
            ))}
          </Sequence>
        );
      })}
      <Sequence from={s(inicio)}>
        <ChamadaFinal />
      </Sequence>
      <Audio src={staticFile("mestre/trilha.wav")} volume={volumeMusica} />
    </AbsoluteFill>
  );
};
