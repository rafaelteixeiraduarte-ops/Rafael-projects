import {
  AbsoluteFill,
  Audio,
  interpolate,
  random,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { LogoPintada, LOGO_PROPORCAO } from "./LogoPintada";
import { cores } from "./marca";

// Vinheta 2: glitch digital no fundo escuro (6 s).

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// Momentos em que a imagem "quebra" (quadro inicial, quadro final, força).
const surtos: [number, number, number][] = [
  [0, 34, 1],
  [62, 70, 0.7],
  [96, 101, 0.5],
  [128, 140, 0.9],
];

const forcaGlitch = (frame: number) => {
  for (const [a, b, f] of surtos) {
    if (frame >= a && frame <= b) return f;
  }
  return 0;
};

export const LogoGlitch: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const vertical = height > width;
  const largura = Math.min(width * (vertical ? 0.84 : 0.6), 1200);
  const alt = largura / LOGO_PROPORCAO;

  const g = forcaGlitch(frame);
  // Troca de "sorte" a cada 2 quadros para o glitch não tremer demais.
  const passo = Math.floor(frame / 2);
  const r = (s: string) => random(`${s}-${passo}`) * 2 - 1;

  // Logo aparece piscando no começo.
  const aparece = frame < 34 ? (random(`pisca-${passo}`) > 0.45 - frame / 80 ? 1 : 0) : 1;

  // Separação de cores (vermelho / ciano).
  const separa = g * 26 + interpolate(frame, [34, 50], [8, 0], clamp);

  // Fatias horizontais deslocadas.
  const fatias = 9;

  // Barra vermelha e textos depois que estabiliza.
  const barra = spring({ frame: frame - 44, fps, config: { damping: 200 } });
  const zoom = interpolate(frame, [0, 180], [1.08, 1], clamp);

  return (
    <AbsoluteFill style={{ background: "#0B0B0D", overflow: "hidden" }}>
      {/* Brilho vermelho de fundo */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse at 50% 50%, rgba(161,31,36,${
            0.35 + g * 0.3
          }) 0%, transparent 60%)`,
        }}
      />

      {/* Grade de pontos */}
      <AbsoluteFill
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.08) 1.5px, transparent 1.5px)",
          backgroundSize: "36px 36px",
          transform: `translateY(${(frame * 0.6) % 36}px)`,
        }}
      />

      {/* Blocos de ruído durante o glitch */}
      {g > 0 &&
        new Array(10).fill(0).map((_, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: (random(`bx-${i}-${passo}`) * width) | 0,
              top: (random(`by-${i}-${passo}`) * height) | 0,
              width: 40 + random(`bw-${i}-${passo}`) * 420,
              height: 4 + random(`bh-${i}-${passo}`) * 30,
              background: i % 3 === 0 ? cores.principal : i % 3 === 1 ? "#33E6F0" : "#FFFFFF",
              opacity: 0.5 * g,
            }}
          />
        ))}

      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          transform: `scale(${zoom})`,
          opacity: aparece,
        }}
      >
        <div style={{ position: "relative", width: largura, height: alt }}>
          {/* Cópias coloridas deslocadas */}
          <LogoPintada
            largura={largura}
            cor="#FF2A35"
            style={{
              position: "absolute",
              transform: `translate(${-separa + r("rx") * g * 10}px, ${r("ry") * g * 6}px)`,
              mixBlendMode: "screen",
              opacity: separa > 0.5 ? 0.9 : 0,
            }}
          />
          <LogoPintada
            largura={largura}
            cor="#20E3EE"
            style={{
              position: "absolute",
              transform: `translate(${separa + r("cx") * g * 10}px, ${r("cy") * g * 6}px)`,
              mixBlendMode: "screen",
              opacity: separa > 0.5 ? 0.9 : 0,
            }}
          />

          {/* Logo principal em fatias */}
          {new Array(fatias).fill(0).map((_, i) => {
            const topo = (i / fatias) * 100;
            const base = 100 - ((i + 1) / fatias) * 100;
            const desloca = random(`f-${i}-${passo}`) > 0.55 ? r(`fx-${i}`) * g * 70 : 0;
            return (
              <div
                key={i}
                style={{
                  position: "absolute",
                  inset: 0,
                  clipPath: `inset(${topo}% 0 ${base}% 0)`,
                  transform: `translateX(${desloca}px)`,
                }}
              >
                <LogoPintada largura={largura} cor="#FFFFFF" />
              </div>
            );
          })}

          {/* Barra vermelha embaixo */}
          <div
            style={{
              position: "absolute",
              top: alt + (vertical ? 60 : 44),
              left: largura / 2 - (largura * barra) / 2,
              width: largura * barra,
              height: 10,
              background: cores.principal,
              boxShadow: `0 0 30px ${cores.principal}`,
              transform: `translateX(${r("bar") * g * 40}px)`,
            }}
          />
        </div>
      </AbsoluteFill>

      {/* Linhas de TV antiga */}
      <AbsoluteFill
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(0,0,0,0.25) 0px, rgba(0,0,0,0.25) 2px, transparent 2px, transparent 5px)",
          opacity: 0.5 + g * 0.5,
        }}
      />

      {/* Clarão no fim do último glitch */}
      <AbsoluteFill
        style={{
          background: "#FFFFFF",
          opacity: interpolate(frame, [138, 141, 150], [0, 0.6, 0], clamp),
        }}
      />

      <Audio src={staticFile("tachis-glitch-som.wav")} />
    </AbsoluteFill>
  );
};
