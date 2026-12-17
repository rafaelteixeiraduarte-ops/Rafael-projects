import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  Easing,
} from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import type { TransitionPresentation } from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { cube } from "@remotion/transitions/cube";
import { clockWipe } from "@remotion/transitions/clock-wipe";
import { flip } from "@remotion/transitions/flip";
import { fade } from "@remotion/transitions/fade";

// Vídeo da confraternização de fim de ano (café natalino + brincadeira do chocolate).
// Formato 9:16, 30 fps, trilha a 120 bpm: 1 batida = 15 quadros.
// Fotos em public/confra/ (fora do Git: são fotos da equipe).

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const BATIDA = 15;
const W = 1080;
const H = 1920;

const cores = {
  vinho: "#3A0709",
  vermelho: "#A11F24",
  dourado: "#F2C14E",
  creme: "#FFF6E5",
};
const fonte = "'Inter Display', Inter, 'Helvetica Neue', Arial, sans-serif";
const foto = (n: string) => staticFile(`confra/${n}.jpg`);
const sfx = (n: string) => staticFile(`sfx/${n}.wav`);

// Pulso no ritmo: um "soco" de zoom a cada batida.
const usePulso = (forca = 0.025) => {
  const frame = useCurrentFrame();
  return 1 + forca * Math.exp(-(frame % BATIDA) / 3);
};

const Som: React.FC<{ em: number; nome: string; volume?: number }> = ({
  em,
  nome,
  volume = 0.6,
}) => (
  <Sequence from={em} durationInFrames={90} layout="none">
    <Audio src={sfx(nome)} volume={volume} />
  </Sequence>
);

// ---------- Peças visuais ----------

const Neve: React.FC<{ quantidade?: number }> = ({ quantidade = 60 }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {new Array(quantidade).fill(0).map((_, i) => {
        const tam = 4 + ((i * 37) % 10);
        const vel = 1.2 + ((i * 13) % 10) / 4;
        const y = ((i * 211 + frame * vel) % (H + 40)) - 20;
        const x = ((i * 157) % W) + Math.sin((frame + i * 20) / 30) * 25;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: tam,
              height: tam,
              borderRadius: "50%",
              background: "white",
              opacity: 0.3 + ((i * 7) % 5) / 10,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

const FundoFesta: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% ${35 + Math.sin(frame / 40) * 5}%, ${cores.vermelho} 0%, ${cores.vinho} 75%)`,
      }}
    />
  );
};

const Raios: React.FC<{ cor?: string; opacidade?: number }> = ({
  cor = cores.dourado,
  opacidade = 0.25,
}) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ overflow: "hidden", opacity: opacidade }}>
      <div
        style={{
          position: "absolute",
          left: W / 2 - 1100,
          top: H / 2 - 1100,
          width: 2200,
          height: 2200,
          background: `repeating-conic-gradient(${cor} 0deg 9deg, transparent 9deg 22.5deg)`,
          transform: `rotate(${frame * 0.6}deg)`,
          WebkitMaskImage:
            "radial-gradient(circle, black 0%, black 25%, transparent 60%)",
        }}
      />
    </AbsoluteFill>
  );
};

const FundoDesfocado: React.FC<{ arquivo: string }> = ({ arquivo }) => (
  <AbsoluteFill style={{ overflow: "hidden" }}>
    <Img
      src={staticFile(`confra/blur/${arquivo}.jpg`)}
      style={{
        width: "100%",
        height: "100%",
        objectFit: "cover",
        transform: "scale(1.1)",
      }}
    />
    <AbsoluteFill style={{ background: "rgba(0,0,0,0.4)" }} />
  </AbsoluteFill>
);

const Polaroid: React.FC<{
  arquivo: string;
  larguraMax: number;
  alturaMax: number;
  zoom?: number;
  legenda?: string;
}> = ({ arquivo, larguraMax, alturaMax, zoom = 1, legenda }) => (
  <div
    style={{
      background: "white",
      padding: 16,
      paddingBottom: legenda ? 16 : 16,
      borderRadius: 8,
      boxShadow: "0 30px 70px rgba(0,0,0,0.55)",
    }}
  >
    <div style={{ overflow: "hidden", borderRadius: 3 }}>
      <Img
        src={foto(arquivo)}
        style={{
          display: "block",
          maxWidth: larguraMax,
          maxHeight: alturaMax,
          transform: `scale(${zoom})`,
        }}
      />
    </div>
    {legenda ? (
      <div
        style={{
          fontFamily: fonte,
          fontWeight: 800,
          fontSize: 44,
          color: cores.vinho,
          textAlign: "center",
          paddingTop: 14,
        }}
      >
        {legenda}
      </div>
    ) : null}
  </div>
);

// Texto que entra palavra por palavra.
const TextoCinetico: React.FC<{
  texto: string;
  atraso?: number;
  tamanho: number;
  cor?: string;
  peso?: number;
}> = ({ texto, atraso = 0, tamanho, cor = "white", peso = 900 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div
      style={{
        fontFamily: fonte,
        fontWeight: peso,
        fontSize: tamanho,
        lineHeight: 1.05,
        color: cor,
        textAlign: "center",
        textShadow: "0 6px 28px rgba(0,0,0,0.65)",
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        columnGap: tamanho * 0.25,
      }}
    >
      {texto.split(" ").map((p, i) => {
        const s = spring({
          frame: frame - atraso - i * 4,
          fps,
          config: { damping: 11, mass: 0.6 },
        });
        return (
          <span
            key={i}
            style={{
              display: "inline-block",
              opacity: Math.min(1, s * 2),
              transform: `translateY(${interpolate(s, [0, 1], [60, 0])}px) scale(${interpolate(s, [0, 1], [0.5, 1])})`,
            }}
          >
            {p}
          </span>
        );
      })}
    </div>
  );
};

const Carimbo: React.FC<{ texto: string; atraso: number; giro?: number }> = ({
  texto,
  atraso,
  giro = -8,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - atraso, fps, config: { damping: 10, mass: 0.5 } });
  if (frame < atraso) return null;
  return (
    <div
      style={{
        fontFamily: fonte,
        fontWeight: 900,
        fontSize: 92,
        color: cores.vinho,
        background: cores.dourado,
        padding: "16px 40px",
        borderRadius: 16,
        border: "8px solid white",
        transform: `rotate(${giro}deg) scale(${interpolate(s, [0, 1], [3, 1])})`,
        opacity: Math.min(1, s * 3),
        boxShadow: "0 20px 50px rgba(0,0,0,0.5)",
        textAlign: "center",
        lineHeight: 1,
        whiteSpace: "pre-line",
      }}
    >
      {texto}
    </div>
  );
};

const Confete: React.FC = () => {
  const frame = useCurrentFrame();
  const paleta = [cores.dourado, "#ffffff", "#E63946", "#2A9D8F", "#F4A261"];
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {new Array(110).fill(0).map((_, i) => {
        const lado = i % 2 ? 1 : -1;
        const atraso = (i * 3) % 20;
        const t = Math.max(0, frame - atraso);
        // explode dos cantos de baixo para dentro e cai
        const x0 = lado === -1 ? -20 : W + 20;
        const vx = -lado * (8 + (i % 9) * 2.2);
        const vy = -(38 + (i % 11) * 3);
        const x = x0 + vx * t;
        const y = H * 0.85 + vy * t + 0.9 * t * t;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: 18,
              height: 30,
              background: paleta[i % paleta.length],
              transform: `rotate(${t * (8 + (i % 5)) + i * 30}deg)`,
              borderRadius: 3,
              opacity: frame < atraso ? 0 : 1,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

const ChuvaDeNotas: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {new Array(18).fill(0).map((_, i) => {
        const atraso = 10 + ((i * 11) % 70);
        const t = frame - atraso;
        if (t < 0) return null;
        const x = ((i * 7) % 18) * ((W - 120) / 17) + Math.sin((t + i * 13) / 12) * 60;
        const y = -150 + t * (9 + (i % 5) * 1.5);
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              fontSize: 80 + (i % 3) * 16,
              transform: `rotate(${Math.sin((t + i * 7) / 10) * 35}deg) rotateY(${t * 8}deg)`,
            }}
          >
            💵
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ---------- Cenas ----------

const Abertura: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pulso = usePulso(0.02);
  const logo = spring({ frame: frame - 3, fps, config: { damping: 12 } });
  const ano = spring({ frame: frame - 45, fps, config: { damping: 9, mass: 0.8 } });
  const sub = spring({ frame: frame - 75, fps, config: { damping: 14 } });
  return (
    <AbsoluteFill>
      <FundoFesta />
      <Raios opacidade={0.12} />
      <Neve />
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          gap: 34,
          padding: 70,
          transform: `scale(${pulso})`,
        }}
      >
        <div
          style={{
            background: "white",
            padding: "24px 42px",
            borderRadius: 24,
            transform: `scale(${logo}) rotate(${interpolate(logo, [0, 1], [-20, 0])}deg)`,
            boxShadow: "0 20px 50px rgba(0,0,0,0.4)",
          }}
        >
          <Img src={staticFile("tachis-logo.png")} style={{ width: 480 }} />
        </div>
        <TextoCinetico
          texto="CONFRATERNIZAÇÃO DE FIM DE ANO"
          atraso={15}
          tamanho={92}
        />
        <div
          style={{
            fontFamily: fonte,
            fontWeight: 900,
            fontSize: 260,
            lineHeight: 0.9,
            color: cores.dourado,
            transform: `scale(${interpolate(ano, [0, 1], [2.5, 1])})`,
            opacity: Math.min(1, ano * 2),
            textShadow: "0 10px 40px rgba(0,0,0,0.5)",
          }}
        >
          2026
        </div>
        <div
          style={{
            fontFamily: fonte,
            fontSize: 50,
            fontWeight: 700,
            color: "white",
            textAlign: "center",
            lineHeight: 1.35,
            opacity: sub,
            transform: `translateY(${interpolate(sub, [0, 1], [40, 0])}px)`,
          }}
        >
          ☕ Café natalino
          <br />
          🍫 Brincadeira do chocolate
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// Foto em tela cheia com movimento de câmera (Ken Burns).
const TelaCheia: React.FC<{
  arquivo: string;
  de: [number, number, number]; // escala, x%, y% (origem)
  para: [number, number, number];
  posicao?: string;
  children?: React.ReactNode;
}> = ({ arquivo, de, para, posicao = "50% 50%", children }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, durationInFrames], [0, 1], {
    ...clamp,
    easing: Easing.inOut(Easing.quad),
  });
  const k = (i: 0 | 1 | 2) => de[i] + (para[i] - de[i]) * p;
  const pulso = usePulso(0.012);
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "black" }}>
      <Img
        src={foto(arquivo)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: posicao,
          transformOrigin: `${k(1)}% ${k(2)}%`,
          transform: `scale(${k(0) * pulso})`,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.55) 0%, transparent 28%, transparent 60%, rgba(0,0,0,0.75) 100%)",
        }}
      />
      {children}
    </AbsoluteFill>
  );
};

const CenaCafe: React.FC = () => (
  <TelaCheia arquivo="mesa" de={[1.0, 30, 40]} para={[1.45, 25, 60]}>
    <Neve quantidade={30} />
    <AbsoluteFill
      style={{ justifyContent: "flex-end", alignItems: "center", padding: "0 60px 230px", gap: 22 }}
    >
      <TextoCinetico texto="☕ CAFÉ NATALINO" tamanho={110} atraso={4} />
      <TextoCinetico
        texto="Mesa farta pra começar o dia"
        tamanho={52}
        peso={700}
        cor={cores.dourado}
        atraso={18}
      />
    </AbsoluteFill>
  </TelaCheia>
);

const CenaGrupo: React.FC<{
  arquivo: string;
  titulo: string;
  sub?: string;
}> = ({ arquivo, titulo, sub }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 13 } });
  const zoom = interpolate(frame, [0, durationInFrames], [1, 1.1], clamp);
  return (
    <AbsoluteFill>
      <FundoDesfocado arquivo={arquivo} />
      <Raios opacidade={0.1} />
      <Neve quantidade={40} />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        <div
          style={{
            transform: `translateY(${interpolate(s, [0, 1], [900, -60])}px) rotate(${interpolate(s, [0, 1], [12, -2])}deg)`,
          }}
        >
          <Polaroid arquivo={arquivo} larguraMax={990} alturaMax={900} zoom={zoom} />
        </div>
      </AbsoluteFill>
      <AbsoluteFill
        style={{ justifyContent: "flex-end", alignItems: "center", padding: "0 60px 250px", gap: 20 }}
      >
        <TextoCinetico texto={titulo} tamanho={96} atraso={8} />
        {sub ? (
          <TextoCinetico texto={sub} tamanho={48} peso={700} cor={cores.dourado} atraso={22} />
        ) : null}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// Regra da brincadeira: câmera empurra até a placa "PROCURA-SE".
const CenaRegra: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const empurra = spring({ frame: frame - 60, fps, config: { damping: 20, mass: 1.4 } });
  const escala = interpolate(empurra, [0, 1], [1.05, 2.0]);
  const parte1 = interpolate(frame, [52, 62], [1, 0], clamp);
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "black" }}>
      <Img
        src={foto("torre")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "88% 50%",
          transformOrigin: "91% 56%",
          transform: `scale(${escala * usePulso(0.01)})`,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.65) 0%, transparent 30%, transparent 65%, rgba(0,0,0,0.75) 100%)",
        }}
      />
      <AbsoluteFill
        style={{ justifyContent: "flex-start", alignItems: "center", padding: "170px 60px 0", opacity: parte1 }}
      >
        <TextoCinetico texto="🍫 E TEVE A BRINCADEIRA DO CHOCOLATE" tamanho={92} atraso={4} />
      </AbsoluteFill>
      {frame >= 62 ? (
        <>
          <AbsoluteFill
            style={{ justifyContent: "flex-start", alignItems: "center", padding: "170px 60px 0" }}
          >
            <Sequence from={62} layout="none">
              <TextoCinetico texto="Quem ficar por último…" tamanho={84} atraso={0} />
            </Sequence>
          </AbsoluteFill>
          <AbsoluteFill
            style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 230 }}
          >
            <Carimbo texto={"LEVA O DINHEIRO\nDA CAIXA! 💰"} atraso={100} />
          </AbsoluteFill>
        </>
      ) : null}
      <Som em={100} nome="impacto" volume={0.7} />
    </AbsoluteFill>
  );
};

const PARTICIPANTES = [
  "p01", "p02", "p03", "p04", "p05", "p06",
  "p07", "p08", "p09", "p10", "p11", "p12",
];
const POR_FOTO = 45; // 3 batidas por pessoa

// Fotos caindo uma por cima da outra, como uma pilha de polaroids.
const CenaPilha: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const atual = Math.min(PARTICIPANTES.length - 1, Math.floor(frame / POR_FOTO));
  const pulso = usePulso(0.015);
  return (
    <AbsoluteFill>
      <FundoFesta />
      <Neve quantidade={35} />
      <AbsoluteFill
        style={{ justifyContent: "center", alignItems: "center", transform: `scale(${pulso})` }}
      >
        {PARTICIPANTES.map((p, i) => {
          const inicio = i * POR_FOTO;
          if (frame < inicio) return null;
          const s = spring({ frame: frame - inicio, fps, config: { damping: 15, mass: 0.7 } });
          const lado = i % 2 ? 1 : -1;
          const giroFinal = lado * (3 + ((i * 5) % 6));
          const dx = lado * (10 + ((i * 13) % 30));
          const zoom = interpolate(frame - inicio, [0, POR_FOTO * 2], [1, 1.08], clamp);
          return (
            <div
              key={p}
              style={{
                position: "absolute",
                transform: `translate(${interpolate(s, [0, 1], [lado * -1100, dx])}px, ${interpolate(s, [0, 1], [-200, 70])}px) rotate(${interpolate(s, [0, 1], [lado * -35, giroFinal])}deg) scale(${interpolate(s, [0, 1], [1.25, 1])})`,
              }}
            >
              <Polaroid arquivo={p} larguraMax={780} alturaMax={1160} zoom={zoom} />
            </div>
          );
        })}
      </AbsoluteFill>
      <AbsoluteFill
        style={{ justifyContent: "flex-start", alignItems: "center", paddingTop: 120 }}
      >
        <div
          style={{
            fontFamily: fonte,
            fontWeight: 900,
            fontSize: 74,
            color: "white",
            textShadow: "0 6px 24px rgba(0,0,0,0.6)",
          }}
        >
          OS CHOCÓLATRAS
        </div>
        <div
          style={{
            marginTop: 14,
            fontFamily: fonte,
            fontWeight: 900,
            fontSize: 56,
            color: cores.vinho,
            background: cores.dourado,
            padding: "6px 28px",
            borderRadius: 50,
            transform: `scale(${1 + 0.25 * Math.exp(-(frame % POR_FOTO) / 4)})`,
          }}
        >
          Nº {String(atual + 1).padStart(2, "0")}
        </div>
      </AbsoluteFill>
      {PARTICIPANTES.map((_, i) => (
        <Som key={i} em={i * POR_FOTO} nome="pop" volume={0.5} />
      ))}
    </AbsoluteFill>
  );
};

// Mosaico com todo mundo.
const CenaMosaico: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const colunas = 3;
  const lw = W / colunas;
  const lh = H / 5;
  // 12 participantes + última linha: finalista, troféu, finalista
  const celulas: { arquivo: string | null; finalista: boolean }[] = [
    ...PARTICIPANTES.map((p) => ({ arquivo: p, finalista: false })),
    { arquivo: "fin1", finalista: true },
    { arquivo: null, finalista: false },
    { arquivo: "fin2", finalista: true },
  ];
  const titulo = spring({ frame: frame - 30, fps, config: { damping: 10 } });
  return (
    <AbsoluteFill style={{ background: cores.vinho }}>
      {celulas.map(({ arquivo, finalista }, i) => {
        const s = spring({ frame: frame - i * 2, fps, config: { damping: 14 } });
        const c = i % colunas;
        const l = Math.floor(i / colunas);
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: c * lw,
              top: l * lh,
              width: lw,
              height: lh,
              padding: 5,
              transform: `scale(${s})`,
            }}
          >
            {arquivo ? (
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  overflow: "hidden",
                  borderRadius: 10,
                  border: finalista ? `7px solid ${cores.dourado}` : undefined,
                  boxSizing: "border-box",
                }}
              >
                <Img
                  src={foto(arquivo)}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: finalista ? "50% 20%" : "50% 30%",
                    transform: `scale(${(finalista ? 1.0 : 1.15) + 0.08 * Math.sin((frame + i * 10) / 25)})`,
                  }}
                />
              </div>
            ) : (
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  borderRadius: 10,
                  background: cores.vermelho,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "center",
                  fontFamily: fonte,
                  fontWeight: 900,
                  fontSize: 44,
                  color: cores.dourado,
                  lineHeight: 1.1,
                  textAlign: "center",
                }}
              >
                <span style={{ fontSize: 110 }}>🏆</span>
                FINAL
              </div>
            )}
          </div>
        );
      })}
      <AbsoluteFill
        style={{
          background: `rgba(58,7,9,${interpolate(frame, [25, 40], [0, 0.55], clamp)})`,
        }}
      />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        <div
          style={{
            transform: `scale(${titulo}) rotate(-4deg)`,
            fontFamily: fonte,
            fontWeight: 900,
            fontSize: 110,
            color: "white",
            textAlign: "center",
            lineHeight: 1,
            textShadow: "0 8px 30px rgba(0,0,0,0.7)",
          }}
        >
          14 NA
          <br />
          <span style={{ color: cores.dourado, fontSize: 150 }}>DISPUTA!</span>
        </div>
      </AbsoluteFill>
      <Som em={30} nome="impacto" volume={0.5} />
    </AbsoluteFill>
  );
};

// A final: a foto se parte ao meio e as metades se juntam, com "VS".
const CenaFinal: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const junta = spring({ frame, fps, config: { damping: 16, mass: 0.9 } });
  const vs = spring({ frame: frame - 18, fps, config: { damping: 8 } });
  const zoom = interpolate(frame, [0, 105], [1.05, 1.18], clamp);
  const metade = (lado: 0 | 1) => (
    <div
      style={{
        position: "absolute",
        left: lado * (W / 2),
        top: 0,
        width: W / 2,
        height: H,
        overflow: "hidden",
        transform: `translateY(${interpolate(junta, [0, 1], [lado ? H : -H, 0])}px)`,
        borderLeft: lado ? "6px solid white" : undefined,
      }}
    >
      <Img
        src={foto("final")}
        style={{
          position: "absolute",
          left: -lado * (W / 2),
          width: W,
          height: H,
          objectFit: "cover",
          objectPosition: "45% 50%",
          transformOrigin: "50% 50%",
          transform: `scale(${zoom})`,
        }}
      />
    </div>
  );
  return (
    <AbsoluteFill style={{ background: "black" }}>
      {metade(0)}
      {metade(1)}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.7) 0%, transparent 28%, transparent 70%, rgba(0,0,0,0.6) 100%)",
        }}
      />
      <AbsoluteFill style={{ justifyContent: "flex-start", alignItems: "center", paddingTop: 160 }}>
        <TextoCinetico texto="A GRANDE FINAL" tamanho={112} atraso={10} />
      </AbsoluteFill>
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", paddingBottom: 380 }}>
        <div
          style={{
            width: 190,
            height: 190,
            borderRadius: "50%",
            background: cores.vermelho,
            border: "8px solid white",
            color: "white",
            fontFamily: fonte,
            fontWeight: 900,
            fontSize: 96,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            transform: `scale(${vs}) rotate(${interpolate(vs, [0, 1], [-180, 0])}deg)`,
            boxShadow: "0 16px 40px rgba(0,0,0,0.6)",
          }}
        >
          VS
        </div>
      </AbsoluteFill>
      <Som em={14} nome="impacto" volume={0.7} />
    </AbsoluteFill>
  );
};

const CenaContagem: React.FC = () => {
  const frame = useCurrentFrame();
  const n = 3 - Math.floor(frame / BATIDA);
  const local = frame % BATIDA;
  const s = interpolate(local, [0, 5], [1.8, 1], { ...clamp, easing: Easing.out(Easing.back(2)) });
  return (
    <AbsoluteFill style={{ background: "black" }}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle, ${cores.vermelho} 0%, black 60%)`,
          opacity: interpolate(local, [0, 10], [0.9, 0.3], clamp),
        }}
      />
      <AbsoluteFill style={{ justifyContent: "flex-start", alignItems: "center", paddingTop: 420 }}>
        <div style={{ fontFamily: fonte, fontWeight: 800, fontSize: 64, color: "white", textAlign: "center" }}>
          E o último
          <br />
          chocólatra é…
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", paddingTop: 200 }}>
        <div
          style={{
            fontFamily: fonte,
            fontWeight: 900,
            fontSize: 480,
            color: cores.dourado,
            transform: `scale(${s})`,
            textShadow: "0 0 60px rgba(242,193,78,0.6)",
          }}
        >
          {Math.max(1, n)}
        </div>
      </AbsoluteFill>
      {[0, 1, 2].map((i) => (
        <Som key={i} em={i * BATIDA} nome="bipe" volume={0.5} />
      ))}
    </AbsoluteFill>
  );
};

const CenaVencedor: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const flash = interpolate(frame, [0, 10], [1, 0], clamp);
  const cartao = spring({ frame, fps, config: { damping: 10, mass: 0.8 } });
  const selo = spring({ frame: frame - 20, fps, config: { damping: 8 } });
  const zoom = interpolate(frame, [0, 150], [1, 1.1], clamp);
  return (
    <AbsoluteFill>
      <FundoFesta />
      <Raios opacidade={0.35} />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        <div
          style={{
            transform: `translateY(90px) scale(${interpolate(cartao, [0, 1], [0.3, 1])}) rotate(${interpolate(cartao, [0, 1], [-25, 2])}deg)`,
          }}
        >
          <Polaroid arquivo="vencedor" larguraMax={520} alturaMax={1150} zoom={zoom} />
        </div>
      </AbsoluteFill>
      <ChuvaDeNotas />
      <AbsoluteFill style={{ justifyContent: "flex-start", alignItems: "center", padding: "110px 50px 0" }}>
        <TextoCinetico texto="O ÚLTIMO CHOCÓLATRA!" tamanho={100} atraso={6} />
        <div style={{ marginTop: 14 }}>
          <TextoCinetico
            texto="Levou todo o dinheiro da caixa!"
            tamanho={50}
            peso={800}
            cor={cores.dourado}
            atraso={24}
          />
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "flex-end" }}>
        <div
          style={{
            margin: "0 50px 200px 0",
            width: 250,
            height: 250,
            borderRadius: "50%",
            background: cores.dourado,
            color: cores.vinho,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            fontFamily: fonte,
            fontWeight: 900,
            fontSize: 40,
            textAlign: "center",
            lineHeight: 1.05,
            transform: `scale(${selo}) rotate(${interpolate(selo, [0, 1], [-90, 12])}deg)`,
            boxShadow: "0 16px 40px rgba(0,0,0,0.5)",
            border: "8px solid white",
          }}
        >
          <span style={{ fontSize: 80 }}>💰</span>
          LEVOU A<br />GRANA!
        </div>
      </AbsoluteFill>
      <Confete />
      <AbsoluteFill style={{ background: "white", opacity: flash }} />
      <Som em={0} nome="tcharam" volume={0.8} />
      <Som em={0} nome="impacto" volume={0.6} />
    </AbsoluteFill>
  );
};

const CenaEncerramento: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const s1 = spring({ frame, fps, config: { damping: 10 } });
  const s3 = spring({ frame: frame - 40, fps, config: { damping: 14 } });
  const escurece = interpolate(frame, [durationInFrames - 25, durationInFrames], [0, 1], {
    ...clamp,
    easing: Easing.in(Easing.quad),
  });
  return (
    <AbsoluteFill>
      <FundoFesta />
      <Raios opacidade={0.15} />
      <Neve />
      <AbsoluteFill
        style={{ justifyContent: "center", alignItems: "center", padding: 70, transform: `scale(${usePulso(0.015)})` }}
      >
        <div
          style={{
            fontFamily: fonte,
            fontSize: 160,
            fontWeight: 900,
            lineHeight: 0.95,
            color: "white",
            textAlign: "center",
            transform: `scale(${s1})`,
            textShadow: "0 10px 40px rgba(0,0,0,0.5)",
          }}
        >
          Feliz
          <br />
          Natal! 🎄
        </div>
        <div style={{ marginTop: 40 }}>
          <TextoCinetico texto="e um 2027 incrível!" tamanho={76} cor={cores.dourado} atraso={15} />
        </div>
        <div
          style={{
            marginTop: 90,
            background: "white",
            padding: "22px 40px",
            borderRadius: 22,
            opacity: s3,
            transform: `scale(${interpolate(s3, [0, 1], [0.6, 1])})`,
          }}
        >
          <Img src={staticFile("tachis-logo.png")} style={{ width: 420 }} />
        </div>
        <div
          style={{
            marginTop: 26,
            fontFamily: fonte,
            fontSize: 42,
            fontWeight: 600,
            color: "white",
            opacity: s3,
          }}
        >
          Obrigado, equipe! ❤️
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "black", opacity: escurece }} />
    </AbsoluteFill>
  );
};

// ---------- Roteiro ----------

const T = BATIDA; // duração de cada transição
type Passo = {
  dur: number;
  el: React.ReactNode;
  // transição de ENTRADA desta cena (vinda da anterior)
  trans?: "slide" | "wipe" | "cube" | "clock" | "flip" | "fade";
};

const roteiro: Passo[] = [
  { dur: 150, el: <Abertura /> },
  { dur: 150, el: <CenaCafe />, trans: "clock" },
  { dur: 105, el: <CenaGrupo arquivo="grupo1" titulo="Todo mundo junto!" />, trans: "cube" },
  { dur: 165, el: <CenaRegra />, trans: "wipe" },
  { dur: POR_FOTO * PARTICIPANTES.length, el: <CenaPilha />, trans: "flip" },
  { dur: 90, el: <CenaMosaico /> },
  { dur: 105, el: <CenaFinal />, trans: "slide" },
  { dur: 45, el: <CenaContagem /> },
  { dur: 150, el: <CenaVencedor /> },
  {
    dur: 150,
    el: <CenaGrupo arquivo="grupo2" titulo="Valeu, time! 🎉" sub="Que venham mais momentos assim" />,
    trans: "cube",
  },
  { dur: 150, el: <CenaEncerramento />, trans: "fade" },
];

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const apresentacao = (t: NonNullable<Passo["trans"]>): TransitionPresentation<any> => {
  switch (t) {
    case "slide":
      return slide({ direction: "from-right" });
    case "wipe":
      return wipe({ direction: "from-bottom-left" });
    case "cube":
      return cube({ direction: "from-right" });
    case "clock":
      return clockWipe({ width: W, height: H });
    case "flip":
      return flip({ direction: "from-left" });
    case "fade":
      return fade();
  }
};

// Momento (em quadros) em que cada cena começa, já descontando as transições.
const inicios: number[] = [];
roteiro.reduce((t, p, i) => {
  const inicio = i === 0 ? 0 : t - (p.trans ? T : 0);
  inicios.push(inicio);
  return inicio + p.dur;
}, 0);

export const CONFRA_DURACAO =
  inicios[inicios.length - 1] + roteiro[roteiro.length - 1].dur;

export const Confraternizacao: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: cores.vinho }}>
      <TransitionSeries>
        {roteiro.flatMap((p, i) => {
          const itens = [];
          if (p.trans) {
            itens.push(
              <TransitionSeries.Transition
                key={`t${i}`}
                presentation={apresentacao(p.trans)}
                timing={linearTiming({ durationInFrames: T })}
              />,
            );
          }
          itens.push(
            <TransitionSeries.Sequence key={`s${i}`} durationInFrames={p.dur}>
              {p.el}
            </TransitionSeries.Sequence>,
          );
          return itens;
        })}
      </TransitionSeries>
      {/* "Whoosh" em cada transição */}
      {roteiro.map((p, i) =>
        p.trans ? <Som key={i} em={inicios[i] - 4} nome="whoosh" volume={0.45} /> : null,
      )}
      <Audio
        src={staticFile("confra-trilha.wav")}
        volume={(f) =>
          interpolate(f, [CONFRA_DURACAO - 30, CONFRA_DURACAO], [0.85, 0], clamp)
        }
      />
    </AbsoluteFill>
  );
};
