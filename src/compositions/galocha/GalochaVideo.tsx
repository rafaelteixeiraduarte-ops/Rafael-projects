import { useEffect, useState } from "react";
import {
  AbsoluteFill, Audio, Easing, continueRender, delayRender, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig,
} from "remotion";
import { Capivara, Pose } from "./Capivara";

// 120 bpm a 30 fps: 1 batida = 15 quadros. A trilha segue a mesma conta.
const BEAT = 15;
const GROUND = 905;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const rest: Pose = { x: 0, y: 0, squash: 0, lean: 0, head: 0, aL: 28, bL: 12, aR: 28, bR: 12, fL: 0, fR: 0, spread: 0, mouth: 0.35, blink: 0 };

const hit = (f: number) => { const p = (f % BEAT) / BEAT; return Math.exp(-p * 6) * Math.cos(p * 9); };
const hop = (f: number) => { const p = (f % BEAT) / BEAT; return 4 * p * (1 - p); };
const side = (f: number) => Math.cos((f / BEAT) * Math.PI); // troca de lado a cada batida

type Seg = { from: number; pose: (f: number) => Pose };
const segs: Seg[] = [
  { from: 0, pose: (f) => ({ ...rest, x: interpolate(f, [0, 60], [-1150, 0], clamp), y: hop(f) * 120, squash: hit(f) * 0.13 - hop(f) * 0.05,
      lean: 6, head: -4 + side(f) * 4, aL: 55 + hop(f) * 45, bL: 80 + hop(f) * 45, aR: 55 + hop(f) * 45, bR: 80 + hop(f) * 45,
      fL: hop(f) * 26, fR: hop(f) * 10, mouth: 0.5 }) },
  { from: 60, pose: (f) => ({ ...rest, squash: hit(f) * 0.03 + (f < 75 ? hit(f) * 0.1 : 0), lean: -2, head: -7 + Math.sin(f / 9) * 3,
      aR: 118, bR: 165 + Math.sin(((f - 60) / BEAT) * Math.PI * 2) * 32, mouth: 0.45 + 0.35 * Math.abs(Math.sin(f / 3.6)) }) },
  { from: 120, pose: (f) => { const s = side(f); const u = (1 + s) / 2; return { ...rest, x: s * 105, y: hop(f) * 28, squash: hit(f) * 0.09, lean: s * 7, head: s * 7,
      aL: 40 + (1 - u) * 95, bL: 60 + (1 - u) * 110, aR: 40 + u * 95, bR: 60 + u * 110, fL: hop(f) * 14, fR: hop(f) * 14, mouth: 0.6 }; } },
  { from: 180, pose: (f) => { const h = hop(f); const left = Math.floor(f / BEAT) % 2 === 0; return { ...rest, y: 0, squash: hit(f) * 0.11, lean: (left ? 5 : -5) * h, head: (left ? -8 : 8) * h,
      aL: 95 + h * 30, bL: 130 + h * 40, aR: 95 + h * 30, bR: 130 + h * 40, fL: left ? h * 78 : 0, fR: left ? 0 : h * 78, mouth: 0.55 + h * 0.4 }; } },
  { from: 240, pose: () => ({ ...rest, squash: 0.2, aL: 12, bL: -10, aR: 12, bR: -10, mouth: 0.1 }) },
  { from: 255, pose: (f) => { const p = Math.min(1, (f - 255) / 30); const h = 4 * p * (1 - p); return { ...rest, y: h * 150, squash: -0.07 * h, spread: h * 48, aL: 120, bL: 150, aR: 120, bR: 150, mouth: 1, head: Math.sin(p * Math.PI * 2) * 5 }; } },
  { from: 285, pose: (f) => { const t = (f - 285) / 30; return { ...rest, squash: 0.22 * Math.exp(-t * 6) * Math.cos(t * 16), aL: 112, bL: 142 + Math.sin(f / 4) * 7, aR: 112, bR: 142 - Math.sin(f / 4) * 7, mouth: 0.9, head: Math.sin(f / 8) * 4 }; } },
];

const poseAt = (f: number): Pose => {
  let i = segs.length - 1;
  while (f < segs[i].from) i--;
  const cur = segs[i].pose(f);
  const t = interpolate(f - segs[i].from, [0, 7], [0, 1], { ...clamp, easing: Easing.inOut(Easing.quad) });
  if (i > 0 && t < 1) {
    // o amasso e a altura não são misturados, para o contato com o chão ficar exato
    const prev = segs[i - 1].pose(i === 1 ? 59.99 : f);
    (Object.keys(cur) as (keyof Pose)[]).forEach((k) => {
      if (k !== "y" && !(k === "squash" && i !== 4)) cur[k] = prev[k] + (cur[k] - prev[k]) * t;
    });
  }
  const b = [82, 172, 236].find((k) => Math.abs(f - k) < 4);
  cur.blink = b === undefined ? 0 : 1 - Math.abs(f - b) / 4;
  return cur;
};

const splashes = [
  { f: 45, x: -287, n: 7, v: 10 }, { f: 60, x: 0, n: 12, v: 15 },
  { f: 195, x: -70, n: 9, v: 13 }, { f: 210, x: 70, n: 9, v: 13 }, { f: 225, x: -70, n: 9, v: 13 }, { f: 240, x: 70, n: 9, v: 13 },
  { f: 285, x: 0, n: 26, v: 24 },
];

export const Splash: React.FC<{ t: number; n: number; v: number; seed: number }> = ({ t, n, v, seed }) => {
  if (t < 0 || t > 34) return null;
  return (
    <g>
      <ellipse rx={50 + t * v * 0.9} ry={(50 + t * v * 0.9) * 0.2} fill="none" stroke="#e9fbff" strokeWidth={9} opacity={Math.max(0, 1 - t / 22) * 0.9} />
      {Array.from({ length: n }, (_, i) => {
        const a = -Math.PI * (0.1 + (0.8 * (i + 0.5)) / n);
        const k = 0.65 + 0.5 * Math.abs(Math.sin(i * 12.9 + seed));
        const x = Math.cos(a) * (80 + v * k * t * 0.75);
        const y = Math.sin(a) * v * k * 1.5 * t + 0.95 * t * t;
        if (y > 14) return null;
        const r = (7 + (v / 24) * 11) * k;
        return (
          <g key={i} transform={`translate(${x} ${y})`}>
            <circle r={r} fill="#48b9e8" /><circle r={r * 0.35} cx={-r * 0.3} cy={-r * 0.3} fill="#fff" opacity={0.85} />
          </g>
        );
      })}
    </g>
  );
};

const Cloud: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill="#fffaf0">
    <circle cx={-70} r={48} /><circle cx={-10} cy={-28} r={66} /><circle cx={62} cy={-4} r={52} /><rect x={-118} y={0} width={232} height={48} rx={24} />
  </g>
);

const Reeds: React.FC<{ x: number; y: number; f: number; s: number }> = ({ x, y, f, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-58, -22, 14, 50].map((d, i) => {
      const h = 210 + ((i * 67) % 110);
      return (
        <g key={d} transform={`translate(${d} 0) rotate(${d * 0.12 + Math.sin(f / 15 + i) * 2.5})`}>
          <path d={`M0 0 L0 ${-h}`} stroke="#3f8f45" strokeWidth={11} strokeLinecap="round" />
          <path d={`M0 0 Q${d < 0 ? -44 : 44} ${-h * 0.4} ${d < 0 ? -62 : 62} ${-h * 0.62} Q${d < 0 ? -16 : 16} ${-h * 0.4} 0 0`} fill="#5cb052" />
          <rect x={-15} y={-h - 62} width={30} height={78} rx={15} fill="#a5583a" />
        </g>
      );
    })}
  </g>
);

export const Cenario: React.FC<{ f: number; arco?: number }> = ({ f, arco = 1 }) => (
  <g>
    <defs>
      <linearGradient id="ceu" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#ffc98f" /><stop offset="0.65" stopColor="#fff0c4" /></linearGradient>
      <linearGradient id="grama" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#a9d75b" /><stop offset="1" stopColor="#5fae4a" /></linearGradient>
      <radialGradient id="poca" cx="0.5" cy="0.3" r="0.7"><stop offset="0" stopColor="#a5e5f7" /><stop offset="1" stopColor="#4bb6e2" /></radialGradient>
    </defs>
    <rect width={1920} height={1080} fill="url(#ceu)" />
    {["#ff8a7a", "#ffb65c", "#ffe27a", "#9bdc8c", "#83cdec"].map((c, i) => (
      <circle key={c} cx={960} cy={860} r={790 - i * 36} fill="none" stroke={c} strokeWidth={37} opacity={0.6}
        pathLength={1} strokeDasharray={arco < 1 ? `${arco * 0.5} 2` : undefined} transform="rotate(180 960 860)" />
    ))}
    <Cloud x={250 + f * 0.35} y={230} s={1.25} />
    <Cloud x={1610 + f * 0.25} y={330} s={1.05} />
    <ellipse cx={300} cy={960} rx={760} ry={330} fill="#cfe07a" />
    <ellipse cx={1640} cy={980} rx={800} ry={370} fill="#bcd968" />
    <path d="M0 770 Q480 715 960 752 T1920 740 V1080 H0Z" fill="url(#grama)" />
    <Reeds x={150} y={850} f={f} s={1.1} />
    <Reeds x={1775} y={840} f={f + 20} s={1.2} />
    {[[430, 1010], [700, 805], [1290, 800], [1500, 1015], [1650, 900], [310, 900]].map(([x, y], i) => (
      <g key={x} transform={`translate(${x} ${y})`}>
        {[0, 72, 144, 216, 288].map((r) => <circle key={r} r={10} cy={-13} transform={`rotate(${r})`} fill={i % 2 ? "#fff" : "#ffd3e2"} />)}
        <circle r={8} fill="#ffb01f" />
      </g>
    ))}
    <ellipse cx={960} cy={922} rx={470} ry={92} fill="#4d9a45" />
    <ellipse cx={960} cy={916} rx={452} ry={82} fill="url(#poca)" />
    <ellipse cx={760} cy={890} rx={82} ry={9} fill="#fff" opacity={0.6} />
    <ellipse cx={1170} cy={952} rx={58} ry={7} fill="#fff" opacity={0.5} />
  </g>
);

const Letreiro: React.FC<{ text: string; from: number; to: number; f: number }> = ({ text, from, to, f }) => {
  const { fps } = useVideoConfig();
  if (f < from || f >= to) return null;
  const out = interpolate(f, [to - 6, to], [1, 0], clamp);
  return (
    <div style={{ position: "absolute", top: 34, width: "100%", textAlign: "center", fontFamily: "Baloo2", fontSize: 132, lineHeight: 1.1, whiteSpace: "pre", opacity: out }}>
      {text.split("").map((c, i) => {
        const s = spring({ frame: f - from - i * 0.8, fps, config: { damping: 11, stiffness: 190 } });
        return (
          <span key={i} style={{ display: "inline-block", whiteSpace: "pre", transform: `translateY(${(1 - s) * 70}px) scale(${s})`, color: "#fff", WebkitTextStroke: "26px #7a2f57", paintOrder: "stroke fill" }}>{c}</span>
        );
      })}
    </div>
  );
};

export const useFonte = () => {
  const [handle] = useState(() => delayRender("fonte"));
  useEffect(() => {
    const font = new FontFace("Baloo2", `url(${staticFile("baloo2-800.woff2")})`);
    font.load().then(() => { (document.fonts as unknown as Set<FontFace>).add(font); continueRender(handle); });
  }, [handle]);
};

export const GalochaVideo: React.FC = () => {
  const f = useCurrentFrame();
  useFonte();
  const p = poseAt(f);
  const sh = 1 - p.y / 420;
  return (
    <AbsoluteFill style={{ backgroundColor: "#fff0c4" }}>
      <svg viewBox="0 0 1920 1080" width="100%" height="100%">
        <Cenario f={f} />
        <ellipse cx={960 + p.x} cy={GROUND + 5} rx={185 * sh} ry={27 * sh} fill="#1d5a6b" opacity={0.34 * sh} />
        <g transform={`translate(960 ${GROUND})`}><Capivara p={p} happy={f >= 262} /></g>
        {splashes.map((s, i) => (
          <g key={s.f} transform={`translate(${960 + s.x} ${GROUND + 8})`}><Splash t={f - s.f} n={s.n} v={s.v} seed={i} /></g>
        ))}
      </svg>
      <Letreiro text="Oi! Eu sou a Galocha!" from={63} to={120} f={f} />
      <Letreiro text="Vem dançar!" from={123} to={180} f={f} />
      <Letreiro text="Pisa na poça!" from={183} to={240} f={f} />
      <Letreiro text="Tchibum!" from={285} to={400} f={f} />
      <Audio src={staticFile("galocha-trilha.wav")} />
    </AbsoluteFill>
  );
};
