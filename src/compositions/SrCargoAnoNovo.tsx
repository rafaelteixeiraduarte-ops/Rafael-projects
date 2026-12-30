import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  Sequence,
  continueRender,
  delayRender,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { criarMundo } from "./srcargo-ano-novo/mundo";
import { T } from "./srcargo-ano-novo/tempo";

// "A entrega do ano": a SR Cargo leva 2027 até a meia-noite. Vertical 1080x1920, 32 s.

// O pedido fica 6 s na tela para dar tempo de ler. O roteiro (tempo.ts) prevê 3 s,
// então a abertura do mundo 3D roda na metade da velocidade e o resto entra 90 quadros depois.
const EXTRA = 90;
const ABERTURA = T.carga + EXTRA;

const LARANJA = "#EE6A12";
const CLARO = "#FF8A2B";
const GRAFITE = "#23262B";
const fonte = "'Inter Display', Inter, 'Helvetica Neue', Arial, sans-serif";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const Mundo: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const ref = useRef<HTMLCanvasElement>(null);
  const [mundo, setMundo] = useState<{ atualizar: (f: number) => void } | null>(null);
  const [espera] = useState(() => delayRender("Montando o mundo 3D", { timeoutInMilliseconds: 120000 }));
  useEffect(() => {
    criarMundo(ref.current!, width, height, staticFile("srcargo-logo.png")).then(setMundo);
  }, [width, height]);
  useLayoutEffect(() => {
    if (!mundo) return;
    mundo.atualizar(frame < ABERTURA ? (frame * T.carga) / ABERTURA : frame - EXTRA);
    continueRender(espera);
  }, [mundo, frame, espera]);
  return <canvas ref={ref} width={width} height={height} style={{ width: "100%", height: "100%" }} />;
};

// Linhas grandes que sobem de trás de uma máscara
const Frase: React.FC<{
  linhas: [string, string?][];
  dur: number;
  tam?: number;
  top?: number;
}> = ({ linhas, dur, tam = 104, top = 330 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const some = interpolate(frame, [dur - 7, dur - 1], [0, 1], clamp);
  return (
    <div style={{ position: "absolute", top, left: 80, right: 60 }}>
      {linhas.map(([t, c], i) => {
        const s = spring({ frame: frame - 2 - i * 4, fps, config: { damping: 18, stiffness: 170 } });
        return (
          <div key={t} style={{ overflow: "hidden", padding: "4px 24px 14px 0" }}>
            <div
              style={{
                fontFamily: fonte,
                fontWeight: 900,
                fontStyle: "italic",
                fontSize: tam,
                lineHeight: 1.04,
                letterSpacing: "-0.02em",
                whiteSpace: "nowrap",
                color: c ?? "#fff",
                transform: `translateY(${(1 - s) * 120 - some * 120}%)`,
              }}
            >
              {t}
            </div>
          </div>
        );
      })}
    </div>
  );
};

// Pedido chegando: abre a história
const Pedido: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame + 14, fps, config: { damping: 14, stiffness: 130 } });
  const sai = interpolate(frame, [ABERTURA - 11, ABERTURA], [0, 1], clamp);
  const linha = (i: number) => interpolate(frame, [-8 + i * 17, i * 17], [0, 1], clamp);
  const aceito = spring({ frame: frame - 120, fps, config: { damping: 11, stiffness: 190 } });
  return (
    <div
      style={{
        position: "absolute",
        top: 250,
        left: 80,
        right: 80,
        background: "#fff",
        borderRadius: 44,
        padding: "46px 52px 74px",
        fontFamily: fonte,
        color: GRAFITE,
        transform: `translateY(${(1 - s) * -160 - sai * 900}px)`,
        boxShadow: "0 40px 90px rgba(0,0,0,.5)",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontWeight: 900, fontStyle: "italic", fontSize: 72, letterSpacing: "-0.02em" }}>Nova entrega</span>
        <span style={{ background: LARANJA, color: "#1b0c02", fontWeight: 800, fontSize: 36, borderRadius: 16, padding: "10px 24px" }}>
          Urgente
        </span>
      </div>
      <div style={{ marginTop: 30, display: "grid", gap: 20, fontSize: 54 }}>
        {[
          ["Carga", "1 ano novinho"],
          ["Para", "clientes e amigos"],
          ["Prazo", "31/12, à meia-noite"],
        ].map(([a, b], i) => (
          <div key={a} style={{ display: "flex", gap: 28, opacity: linha(i), transform: `translateX(${(1 - linha(i)) * -40}px)` }}>
            <span style={{ width: 172, fontWeight: 500, color: "#646973" }}>{a}</span>
            <span style={{ fontWeight: 800, whiteSpace: "nowrap" }}>{b}</span>
          </div>
        ))}
      </div>
      <div
        style={{
          position: "absolute",
          right: 40,
          bottom: -72,
          background: LARANJA,
          color: "#1b0c02",
          borderRadius: 28,
          padding: "20px 40px",
          fontWeight: 900,
          fontStyle: "italic",
          fontSize: 60,
          transform: `scale(${aceito}) rotate(-3deg)`,
        }}
      >
        Deixa com a gente!
      </div>
    </div>
  );
};

// Relógio em tempo real até a meia-noite
const Relogio: React.FC = () => {
  const frame = useCurrentFrame();
  const seg = Math.floor((frame + T.partida - T.meiaNoite) / 30 + 60);
  const s = interpolate(frame, [0, 10], [0, 1], clamp);
  const fim = interpolate(frame, [T.contagem - T.partida - 8, T.contagem - T.partida], [1, 0], clamp);
  return (
    <div
      style={{
        position: "absolute",
        top: 236,
        left: 80,
        display: "flex",
        alignItems: "center",
        gap: 18,
        fontFamily: fonte,
        fontWeight: 700,
        fontSize: 52,
        color: "#fff",
        fontVariantNumeric: "tabular-nums",
        opacity: s * fim,
      }}
    >
      <i style={{ width: 22, height: 22, borderRadius: 11, background: CLARO, opacity: frame % 30 < 15 ? 1 : 0.25 }} />
      23:59:{String(seg).padStart(2, "0")}
    </div>
  );
};

const Titulo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const some = interpolate(frame, [T.entregue - T.meiaNoite - 32, T.entregue - T.meiaNoite - 22], [1, 0], clamp);
  return (
    <div style={{ position: "absolute", top: 235, width: "100%", textAlign: "center", opacity: some, fontFamily: fonte, fontWeight: 900, fontStyle: "italic", letterSpacing: "-0.03em" }}>
      {["Feliz", "Ano Novo!"].map((t, i) => {
        const s = spring({ frame: frame - i * 7, fps, config: { damping: 15, stiffness: 170 } });
        return (
          <div key={t} style={{ fontSize: i ? 190 : 150, lineHeight: 0.98, color: "#fff", transform: `scale(${0.4 + s * 0.6})`, opacity: Math.min(1, s * 2), textShadow: "0 8px 50px rgba(0,0,0,.55)" }}>
            {t}
          </div>
        );
      })}
    </div>
  );
};

// Entrega realizada
const Entregue: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = T.marca - T.entregue;
  const s = spring({ frame, fps, config: { damping: 13, stiffness: 150 } });
  const risco = interpolate(frame, [6, 18], [1, 0], clamp);
  const some = interpolate(frame, [dur - 9, dur - 1], [1, 0], clamp);
  const sub = interpolate(frame, [18, 28], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", paddingBottom: 160, opacity: some, fontFamily: fonte, textAlign: "center", color: "#fff" }}>
      <svg width="250" height="250" viewBox="0 0 100 100" style={{ transform: `scale(${s})` }}>
        <circle cx="50" cy="50" r="48" fill={LARANJA} />
        <path d="M27 52l16 16 31-34" fill="none" stroke="#fff" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={risco} />
      </svg>
      <div style={{ marginTop: 50, fontWeight: 900, fontStyle: "italic", fontSize: 128, lineHeight: 1, letterSpacing: "-0.02em", transform: `translateY(${(1 - s) * 60}px)`, textShadow: "0 6px 40px rgba(0,0,0,.6)" }}>
        2027 entregue
      </div>
      <div style={{ marginTop: 26, fontWeight: 700, fontSize: 60, opacity: sub, textShadow: "0 4px 24px rgba(0,0,0,.7)" }}>00:00, sem um segundo de atraso</div>
    </AbsoluteFill>
  );
};

const Marca: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });
  const zoom = interpolate(frame, [0, T.fim - T.marca], [1, 1.05]);
  const luz = interpolate(frame, [14, 38], [-40, 140], clamp);
  const t = (i: number) => spring({ frame: frame - 14 - i * 7, fps, config: { damping: 18, stiffness: 140 } });
  const txt = (i: number): React.CSSProperties => ({ opacity: t(i), transform: `translateY(${(1 - t(i)) * 50}px)`, textShadow: "0 4px 30px rgba(0,0,0,.7)" });
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", paddingBottom: 120, fontFamily: fonte, color: "#fff", textAlign: "center" }}>
      <div style={{ position: "relative", overflow: "hidden", background: "#fff", borderRadius: 48, padding: "18px 40px", transform: `scale(${s * zoom})`, boxShadow: "0 0 120px rgba(238,106,18,.55), 0 30px 80px rgba(0,0,0,.5)" }}>
        <Img src={staticFile("srcargo-logo.png")} style={{ width: 780, display: "block" }} />
        <div style={{ position: "absolute", top: -80, bottom: -80, left: `${luz}%`, width: 130, transform: "rotate(18deg)", background: "linear-gradient(90deg,transparent,rgba(255,150,60,.45),transparent)" }} />
      </div>
      <div style={{ marginTop: 72, fontWeight: 900, fontStyle: "italic", fontSize: 76, lineHeight: 1.12, whiteSpace: "nowrap", letterSpacing: "-0.02em", ...txt(0) }}>
        Conte com a gente
        <br />
        <span style={{ color: CLARO }}>em cada entrega de 2027</span>
      </div>
      <div style={{ marginTop: 54, fontWeight: 700, fontSize: 60, ...txt(1) }}>srcargo.com.br</div>
    </AbsoluteFill>
  );
};

export const SrCargoAnoNovo: React.FC = () => {
  const frame = useCurrentFrame() - EXTRA;
  // clarão da meia-noite e respiro preto na troca do galpão para a estrada
  const flash = interpolate(frame, [T.meiaNoite - 2, T.meiaNoite, T.meiaNoite + 14], [0, 0.95, 0], clamp);
  const preto = interpolate(frame, [175, 180, 185], [0, 1, 0], clamp);
  const fundoFim = interpolate(frame, [T.entregue - 10, T.entregue + 10, T.marca, T.marca + 15], [0, 0.35, 0.35, 0.5], clamp);
  const topo = interpolate(frame, [T.partida, T.partida + 6, T.contagem - 6, T.contagem], [0, 1, 1, 0], clamp);
  return (
    <AbsoluteFill style={{ backgroundColor: "#05060a" }}>
      <Mundo />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(5,6,12,.75) 0%, rgba(5,6,12,.5) 28%, transparent 45%)", opacity: topo }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, transparent 55%, rgba(0,0,0,.45) 100%)" }} />
      <AbsoluteFill style={{ background: "#05060c", opacity: fundoFim }} />
      <Sequence durationInFrames={ABERTURA}>
        <Pedido />
      </Sequence>
      <Sequence from={EXTRA} layout="none">
      <Sequence from={T.partida} durationInFrames={T.contagem - T.partida}>
        <Relogio />
      </Sequence>
      <Sequence from={T.partida + 3} durationInFrames={57}>
        <Frase dur={57} linhas={[["Em 2026, você"], ["confiou na gente.", CLARO]]} />
      </Sequence>
      <Sequence from={240} durationInFrames={60}>
        <Frase dur={60} linhas={[["Cada carga."], ["Cada prazo."], ["Cada madrugada.", CLARO]]} />
      </Sequence>
      <Sequence from={300} durationInFrames={60}>
        <Frase dur={60} tam={116} linhas={[["Obrigado por"], ["cada quilômetro.", CLARO]]} />
      </Sequence>
      <Sequence from={T.ponte} durationInFrames={60}>
        <Frase dur={60} tam={100} linhas={[["Falta só"], ["mais uma entrega…", CLARO]]} />
      </Sequence>
      <Sequence from={T.meiaNoite + 14} durationInFrames={T.entregue - T.meiaNoite - 14}>
        <Titulo />
      </Sequence>
      <Sequence from={T.entregue} durationInFrames={T.marca - T.entregue}>
        <Entregue />
      </Sequence>
      <Sequence from={T.marca}>
        <Marca />
      </Sequence>
      </Sequence>
      <AbsoluteFill style={{ background: "#000", opacity: preto }} />
      <AbsoluteFill style={{ background: "#FFE9CC", opacity: flash }} />
      <Audio src={staticFile("srcargo-ano-novo.wav")} />
    </AbsoluteFill>
  );
};
