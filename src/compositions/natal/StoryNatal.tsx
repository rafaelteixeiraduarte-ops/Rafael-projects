import React from "react";
import {
  AbsoluteFill, Audio, Easing, Img, Interactive, Sequence, continueRender, delayRender,
  interpolate, random, staticFile, useCurrentFrame,
} from "remotion";

// Compasso da trilha: 36 quadros. As entradas de texto caem sempre no início de um compasso.
const BAR = 36;
const PINE = "#0c3024";
const CREAM = "#fff3d9";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const pop = { ...clamp, easing: Easing.bezier(0.2, 1.3, 0.35, 1) };

const wait = delayRender("Carregando fonte");
new FontFace("Caprasimo", `url(${staticFile("caprasimo.woff2")})`)
  .load()
  .then((f) => {
    (document.fonts as unknown as { add: (font: FontFace) => void }).add(f);
    continueRender(wait);
  });

const Photo: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Interactive.Div
        name="Foto do pavê"
        style={{
          position: "absolute",
          left: 0,
          top: 585,
          width: 1080,
          height: 1440,
          transformOrigin: "50% 80%",
          scale: interpolate(frame, [0, 300], [1, 1.08], clamp),
          filter: `brightness(${interpolate(frame, [0, 54], [0.55, 1.15], clamp)}) saturate(1.12) sepia(0.1)`,
          maskImage: "linear-gradient(to bottom, transparent 0%, black 12%)",
        }}
      >
        <Img src={staticFile("pave-natal.jpg")} style={{ width: "100%", height: "100%" }} />
        {/* Tinge a parede branca de verde, sem mexer no doce */}
        <AbsoluteFill
          style={{
            mixBlendMode: "multiply",
            background: `linear-gradient(to bottom, ${PINE} 0%, #5d7f62 9%, #ffe9c4 19%, #fff4e0 45%, #fff1d8 100%)`,
          }}
        />
      </Interactive.Div>
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(120% 75% at 50% 62%, transparent 55%, rgba(6,26,19,0.6) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};

const COLORS = ["#ffc53d", "#ff4b3a", "#fff0c2", "#3fc27a"];

const Strand: React.FC<{ y0: number; y1: number; sag: number; count: number; offset: number }> = ({
  y0, y1, sag, count, offset,
}) => {
  const frame = useCurrentFrame();
  const at = (t: number) => ({ x: -40 + 1160 * t, y: y0 + (y1 - y0) * t + 4 * sag * t * (1 - t) });
  const path = Array.from({ length: 41 }, (_, i) => at(i / 40))
    .map((p, i) => `${i ? "L" : "M"}${p.x} ${p.y}`)
    .join(" ");
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", overflow: "visible" }}>
      <path d={path} fill="none" stroke="#061a13" strokeWidth={6} />
      {Array.from({ length: count }, (_, i) => {
        const p = at((i + 0.5) / count);
        const color = COLORS[(i + offset) % COLORS.length];
        const on = interpolate(frame, [i * 3 + offset * 4, i * 3 + offset * 4 + 6], [0, 1], clamp);
        // Depois de acesas, pares e ímpares respiram alternados com a música
        const pulse = 0.8 + 0.2 * Math.cos((frame / BAR) * Math.PI * 2 + (i % 2) * Math.PI);
        const glow = on * pulse;
        return (
          <g key={i} transform={`translate(${p.x} ${p.y}) rotate(${Math.sin(frame / 28 + i) * 5})`}>
            <circle cy={36} r={78} fill={`url(#g${offset}${i})`} opacity={glow} />
            <radialGradient id={`g${offset}${i}`}>
              <stop offset="0" stopColor={color} stopOpacity={0.6} />
              <stop offset="1" stopColor={color} stopOpacity={0} />
            </radialGradient>
            <rect x={-8} y={-3} width={16} height={18} rx={3} fill="#061a13" />
            <path d="M-9 14 C-24 32 -14 56 0 64 C14 56 24 32 9 14 Z" fill={color} opacity={0.25 + 0.75 * glow} />
            <ellipse cx={-5} cy={32} rx={4} ry={9} fill="#fff" opacity={0.7 * glow} />
          </g>
        );
      })}
    </svg>
  );
};

const Snow: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      {Array.from({ length: 70 }, (_, i) => {
        const depth = random(`d${i}`);
        const size = 5 + depth * 15;
        const y = ((random(`y${i}`) * 2000 + frame * (2 + depth * 4.5)) % 2000) - 40;
        const x = random(`x${i}`) * 1080 + Math.sin(frame / 30 + i) * (10 + depth * 22);
        return (
          <div
            key={i}
            style={{
              position: "absolute", left: x, top: y, width: size, height: size, borderRadius: "50%",
              background: "#fff", opacity: 0.35 + depth * 0.5, filter: `blur(${depth > 0.8 ? 3 : 1}px)`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

// O acento circunflexo do "ê" é um gorro de Papai Noel
const HatE: React.FC<{ at: number }> = ({ at }) => {
  const frame = useCurrentFrame();
  return (
    <span style={{ position: "relative", display: "inline-block" }}>
      e
      <svg
        viewBox="0 0 120 92"
        style={{
          position: "absolute", left: "-0.06em", bottom: "0.73em", width: "0.66em", overflow: "visible",
          opacity: interpolate(frame, [at, at + 3], [0, 1], clamp),
          translate: interpolate(frame, [at, at + 10], ["0px -160px", "0px 0px"], {
            ...clamp, easing: Easing.bounce,
          }),
          rotate: interpolate(frame, [at, at + 14], ["-30deg", "-6deg"], pop),
        }}
      >
        <path d="M16 70 C22 26 52 0 78 8 C98 14 108 32 110 52 C98 40 92 40 90 42 C96 52 98 62 100 70 Z" fill="#e0261b" />
        <path d="M66 24 C78 28 86 34 90 42 C94 52 98 62 100 70 L84 70 C84 50 78 34 66 24 Z" fill="#a81510" />
        <circle cx={110} cy={56} r={13} fill="#fff" />
        <rect x={6} y={62} width={104} height={27} rx={13.5} fill="#fff" />
      </svg>
    </span>
  );
};

const Line: React.FC<{ at: number; size: number; color?: string; name: string; children: React.ReactNode }> = ({
  at, size, color = CREAM, name, children,
}) => {
  const frame = useCurrentFrame();
  return (
    <Interactive.Div
      name={name}
      style={{
        fontSize: size, lineHeight: 1, color, whiteSpace: "nowrap",
        opacity: interpolate(frame, [at, at + 4], [0, 1], clamp),
        scale: interpolate(frame, [at, at + 12], [0.7, 1], pop),
        rotate: interpolate(frame, [at, at + 12], ["-5deg", "0deg"], pop),
      }}
    >
      {children}
    </Interactive.Div>
  );
};

const textBox: React.CSSProperties = {
  fontFamily: "Caprasimo", textAlign: "center", alignItems: "center",
  textShadow: "0 6px 28px rgba(4,20,14,0.75)",
};

const Joke: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{
        ...textBox,
        paddingTop: 300,
        opacity: interpolate(frame, [BAR * 6 - 7, BAR * 6 - 1], [1, 0], clamp),
      }}
    >
      <Line name="É pavê" at={BAR} size={190}>
        É pav<HatE at={BAR + 18} />
      </Line>
      <div style={{ height: 34 }} />
      <Line name="ou pacumê?" at={BAR * 3} size={156} color="#ffc53d">
        ou pacum<HatE at={BAR * 3 + 18} />?
      </Line>
    </AbsoluteFill>
  );
};

export const StoryNatal: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: PINE }}>
    <Photo />
    <Strand y0={20} y1={70} sag={130} count={9} offset={0} />
    <Strand y0={150} y1={-20} sag={60} count={8} offset={2} />
    <Sequence name="Piada" durationInFrames={BAR * 6}>
      <Joke />
    </Sequence>
    <Sequence name="Feliz Natal" from={BAR * 6}>
      <AbsoluteFill style={{ ...textBox, paddingTop: 262 }}>
        <Line name="Feliz" at={0} size={180}>Feliz</Line>
        <Line name="Natal!" at={9} size={210} color="#ffc53d">Natal!</Line>
      </AbsoluteFill>
    </Sequence>
    <Snow />
    <Audio src={staticFile("natal-trilha.wav")} />
  </AbsoluteFill>
);
