import { AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, random, staticFile, useCurrentFrame } from "remotion";
import { Estouro, Fogos } from "./Fogos";
import { IMPACTO, MANUSCRITA } from "./fontes";

// Música a 100 BPM: 1 batida = 18 frames, 1 compasso = 72. A virada da música cai no frame 288.
const T = 18;
const C = T * 4;
export const ANO_NOVO_FRAMES = 1044;

const NOITE = "#0b2b22";
const OURO = "#f6c549";
const CREME = "#fff6e4";
const CORAL = "#ff6a4d";
const FAIXA = 480; // faixa de cor em cima; embaixo a foto inteira (3:4) sem cortar ninguém

const trava = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const sai = Easing.bezier(0.16, 1, 0.3, 1);
const foto = (n: number) => staticFile(`familia/${String(n).padStart(2, "0")}.jpg`);

const Foto: React.FC<{ n: number; dur: number; soco?: number; foco?: string }> = ({
  n,
  dur,
  soco = 0.1,
  foco = "50% 45%",
}) => {
  const f = useCurrentFrame();
  const entrada = interpolate(f, [0, 9], [soco, 0], { ...trava, easing: sai });
  const deriva = interpolate(f, [0, dur], [0, 0.035 * (dur / C)], trava);
  return (
    <div style={{ position: "absolute", top: FAIXA, width: 1080, height: 1440, overflow: "hidden" }}>
      <Img
        src={foto(n)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          scale: String(1.005 + entrada + deriva),
          transformOrigin: foco,
        }}
      />
    </div>
  );
};

// Faz a faixa escura "anoitecer" para dentro da parede da foto
const Noite: React.FC = () => (
  <AbsoluteFill
    style={{
      background: `linear-gradient(${NOITE} ${FAIXA}px, ${NOITE}d9 ${FAIXA + 70}px, ${NOITE}00 ${FAIXA + 330}px)`,
    }}
  />
);

const Lembranca: React.FC<{ n: number; texto: string; primeira?: boolean }> = ({ n, texto, primeira }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: NOITE }}>
      <Foto n={n} dur={C} soco={0.05} />
      <Noite />
      <div
        style={{
          position: "absolute",
          top: 250,
          width: "100%",
          textAlign: "center",
          fontFamily: MANUSCRITA,
          fontSize: 138,
          lineHeight: 1.1,
          color: CREME,
          opacity: primeira ? 1 : interpolate(f, [0, 7], [0, 1], trava),
          translate: `0px ${primeira ? 0 : interpolate(f, [0, 14], [40, 0], { ...trava, easing: sai })}px`,
        }}
      >
        {texto}
      </div>
    </AbsoluteFill>
  );
};

const Contagem: React.FC = () => {
  const f = useCurrentFrame();
  const passo = Math.floor(f / T);
  const q = f % T;
  return (
    <AbsoluteFill style={{ background: NOITE }}>
      <Foto n={19} dur={C} soco={0.05} foco="44% 35%" />
      <Noite />
      {passo === 0 ? (
        <div
          style={{
            position: "absolute",
            top: 250,
            width: "100%",
            textAlign: "center",
            fontFamily: MANUSCRITA,
            fontSize: 138,
            color: CREME,
            opacity: interpolate(f, [0, 5], [0, 1], trava),
          }}
        >
          e agora…
        </div>
      ) : (
        <div
          style={{
            position: "absolute",
            top: 120,
            width: "100%",
            textAlign: "center",
            fontFamily: IMPACTO,
            fontSize: 440,
            lineHeight: 1.15,
            color: OURO,
            scale: String(interpolate(q, [0, 7], [1.5, 1], { ...trava, easing: sai })),
            opacity: interpolate(q, [0, 2], [0.3, 1], trava),
          }}
        >
          {4 - passo}
        </div>
      )}
    </AbsoluteFill>
  );
};

const FOGOS_VIRADA: Estouro[] = [
  { em: 0, x: 540, y: 400, r: 560, cor: OURO },
  { em: 9, x: 190, y: 290, r: 300, cor: CORAL },
  { em: 18, x: 900, y: 250, r: 320, cor: CREME },
  { em: 33, x: 320, y: 220, r: 330, cor: OURO },
  { em: 46, x: 830, y: 330, r: 300, cor: CORAL },
];

const Virada: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: NOITE }}>
      <Foto n={10} dur={C} soco={0.16} />
      <Noite />
      <Fogos estouros={FOGOS_VIRADA} />
      <div
        style={{
          position: "absolute",
          top: 150,
          width: "100%",
          textAlign: "center",
          fontFamily: IMPACTO,
          color: OURO,
          scale: String(interpolate(f, [0, 10], [1.35, 1], { ...trava, easing: sai })),
        }}
      >
        <div style={{ fontSize: 130, lineHeight: 1.15, color: CREME }}>FELIZ</div>
        <div style={{ fontSize: 400, lineHeight: 1.05 }}>2027</div>
      </div>
      <AbsoluteFill style={{ background: CREME, opacity: interpolate(f, [0, 8], [0.85, 0], trava) }} />
    </AbsoluteFill>
  );
};

type Corte = { n: number; batidas: number; foco?: string };
const Desejo: React.FC<{ palavra: string; tam: number; fundo: string; cor: string; cortes: Corte[] }> = ({
  palavra,
  tam,
  fundo,
  cor,
  cortes,
}) => {
  const f = useCurrentFrame();
  let ini = 0;
  return (
    <AbsoluteFill style={{ background: fundo }}>
      {cortes.map((c, i) => {
        const de = ini * T;
        ini += c.batidas;
        return (
          <Sequence key={i} from={de} durationInFrames={c.batidas * T}>
            <Foto n={c.n} dur={c.batidas * T} foco={c.foco} />
          </Sequence>
        );
      })}
      <div style={{ position: "absolute", top: 0, width: "100%", height: FAIXA, overflow: "hidden", color: cor }}>
        <div
          style={{
            position: "absolute",
            left: 60,
            bottom: palavra.includes("Ç") ? 62 : 24,
            fontFamily: IMPACTO,
            fontSize: tam,
            lineHeight: 1.12,
            whiteSpace: "nowrap",
            translate: `0px ${interpolate(f, [0, 10], [130, 0], { ...trava, easing: sai })}px`,
          }}
        >
          <div style={{ fontFamily: MANUSCRITA, fontSize: 110, lineHeight: 1, marginBottom: palavra.includes("Ó") ? 52 : 0 }}>mais</div>
          {palavra}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// As 15 fotos nítidas enchendo a tela, em ritmo rápido
const ORDEM = [1, 17, 9, 5, 14, 12, 2, 16, 7, 19, 4, 11, 3, 8, 10];
const Mural: React.FC = () => {
  const f = useCurrentFrame();
  const escuro = interpolate(f, [5 * T, 5 * T + 10], [0, 0.72], trava);
  return (
    <AbsoluteFill style={{ background: NOITE }}>
      <AbsoluteFill style={{ scale: String(interpolate(f, [0, C * 2], [1.06, 1], trava)) }}>
        {ORDEM.map((n, i) => {
          const q = f - (i - 2) * 6;
          if (q < 0) return null;
          const casa = (i * 7) % 15;
          return (
            <Img
              key={n}
              src={foto(n)}
              style={{
                position: "absolute",
                left: (casa % 3) * 360,
                top: Math.floor(casa / 3) * 384,
                width: 360,
                height: 384,
                objectFit: "cover",
                objectPosition: "50% 45%",
                scale: String(interpolate(q, [0, 8], [1.3, 1], { ...trava, easing: sai })),
                rotate: `${interpolate(q, [0, 8], [(random(n) - 0.5) * 16, 0], { ...trava, easing: sai })}deg`,
              }}
            />
          );
        })}
      </AbsoluteFill>
      <AbsoluteFill style={{ background: NOITE, opacity: escuro }} />
      {f >= 5 * T ? (
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            scale: String(interpolate(f, [5 * T, 5 * T + 10], [1.3, 1], { ...trava, easing: sai })),
          }}
        >
          <div style={{ fontFamily: MANUSCRITA, fontSize: 170, lineHeight: 1, color: CREME }}>Valeu,</div>
          <div style={{ fontFamily: IMPACTO, fontSize: 400, lineHeight: 1.15, color: OURO }}>2026</div>
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};

const FOGOS_FIM: Estouro[] = [
  { em: 5, x: 210, y: 240, r: 260, cor: OURO },
  { em: 30, x: 880, y: 300, r: 280, cor: CORAL },
  { em: 57, x: 520, y: 210, r: 300, cor: OURO },
];

const Final: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: NOITE }}>
      <Foto n={16} dur={110} soco={0.05} />
      <Noite />
      <Fogos estouros={FOGOS_FIM} />
      <div
        style={{
          position: "absolute",
          top: 215,
          width: "100%",
          textAlign: "center",
          fontFamily: MANUSCRITA,
          color: OURO,
          opacity: interpolate(f, [0, 8], [0, 1], trava),
          translate: `0px ${interpolate(f, [0, 16], [40, 0], { ...trava, easing: sai })}px`,
        }}
      >
        <div style={{ fontSize: 150, lineHeight: 1.15 }}>Feliz Ano Novo!</div>
        <div style={{ fontSize: 68, lineHeight: 1.4, color: CREME }}>da nossa família pra sua</div>
      </div>
      <AbsoluteFill style={{ background: NOITE, opacity: interpolate(f, [94, 107], [0, 1], trava) }} />
    </AbsoluteFill>
  );
};

const DESEJOS: React.ComponentProps<typeof Desejo>[] = [
  {
    palavra: "BEIJO",
    tam: 250,
    fundo: CORAL,
    cor: NOITE,
    cortes: [2, 5, 3, 4].map((n) => ({ n, batidas: 1, foco: "54% 45%" })),
  },
  { palavra: "COLO", tam: 250, fundo: OURO, cor: NOITE, cortes: [{ n: 17, batidas: 2 }, { n: 16, batidas: 2 }] },
  { palavra: "RISADA", tam: 250, fundo: NOITE, cor: OURO, cortes: [{ n: 9, batidas: 2 }, { n: 11, batidas: 2 }] },
  { palavra: "FOFURA", tam: 250, fundo: CREME, cor: NOITE, cortes: [{ n: 14, batidas: 2 }, { n: 19, batidas: 2 }] },
  {
    palavra: "ABRAÇO",
    tam: 250,
    fundo: CORAL,
    cor: NOITE,
    cortes: [{ n: 1, batidas: 2 }, { n: 10, batidas: 2 }],
  },
  { palavra: "NÓS TRÊS", tam: 235, fundo: OURO, cor: NOITE, cortes: [{ n: 8, batidas: 2 }, { n: 12, batidas: 2 }] },
];

export const AnoNovo: React.FC = () => (
  <AbsoluteFill style={{ background: NOITE }}>
    <Audio src={staticFile("ano-novo-trilha.mp3")} />
    <Sequence name="2026" durationInFrames={C}>
      <Lembranca n={1} texto="2026 teve amor" primeira />
    </Sequence>
    <Sequence name="Beijo" from={C} durationInFrames={C}>
      <Lembranca n={4} texto="teve chamego" />
    </Sequence>
    <Sequence name="Família" from={2 * C} durationInFrames={C}>
      <Lembranca n={7} texto="teve família" />
    </Sequence>
    <Sequence name="Contagem" from={3 * C} durationInFrames={C}>
      <Contagem />
    </Sequence>
    <Sequence name="Virada" from={4 * C} durationInFrames={C}>
      <Virada />
    </Sequence>
    {DESEJOS.map((d, i) => (
      <Sequence key={d.palavra} name={`mais ${d.palavra}`} from={(5 + i) * C} durationInFrames={C}>
        <Desejo {...d} />
      </Sequence>
    ))}
    <Sequence name="Mural" from={11 * C} durationInFrames={2 * C}>
      <Mural />
    </Sequence>
    <Sequence name="Final" from={13 * C}>
      <Final />
    </Sequence>
  </AbsoluteFill>
);
