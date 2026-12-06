import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

// Vídeo curto (15s, 9:16): um boneco de palito escorrega numa casca de banana.

const W = 1080;
const GROUND = 1400;
const TORSO = 170;
const HEAD_R = 50;
const THIGH = 115;
const SHIN = 115;
const UPPER_ARM = 95;
const FOREARM = 90;
const STAND_Y = GROUND - (THIGH + SHIN);
const LYING_Y = GROUND - 14;
const INK = "#1b1b1b";
const STROKE = 14;

// Ângulos em graus: 0 = para baixo, positivo = para frente (direita).
type Pose = {
  x: number;
  y: number;
  rot: number; // giro do corpo inteiro em torno do quadril (graus, SVG)
  thL: number;
  shL: number;
  thR: number;
  shR: number;
  uaL: number;
  faL: number;
  uaR: number;
  faR: number;
  dizzy: boolean;
  thumbs: boolean;
};

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const rad = (d: number) => (d * Math.PI) / 180;
const vec = (deg: number, len: number) => ({
  x: Math.sin(rad(deg)) * len,
  y: Math.cos(rad(deg)) * len,
});

const poseAt = (f: number, fps: number): Pose => {
  const base: Pose = {
    x: 540,
    y: STAND_Y,
    rot: 0,
    thL: 0,
    shL: 0,
    thR: 0,
    shR: 0,
    uaL: 10,
    faL: 10,
    uaR: -10,
    faR: 10,
    dizzy: false,
    thumbs: false,
  };

  // 1) Andando até a casca de banana
  if (f < 130) {
    const p = f * 0.26;
    const s = Math.sin(p);
    return {
      ...base,
      x: interpolate(f, [0, 130], [-120, 470]),
      y: STAND_Y + 26 * Math.abs(s),
      thL: 28 * s,
      thR: -28 * s,
      shL: -45 * Math.max(0, Math.cos(p)),
      shR: -45 * Math.max(0, -Math.cos(p)),
      uaL: -25 * s,
      uaR: 25 * s,
      faL: 25,
      faR: 25,
    };
  }

  // 2) Escorrega e voa
  if (f < 185) {
    const land = interpolate(f, [175, 185], [0, 1], clamp);
    const flail = Math.sin(f * 0.9) * 30;
    return {
      ...base,
      x: interpolate(f, [130, 175], [470, 520], clamp),
      y:
        f < 150
          ? interpolate(f, [130, 150], [STAND_Y, STAND_Y - 230], {
              ...clamp,
              easing: Easing.out(Easing.quad),
            })
          : interpolate(f, [150, 175], [STAND_Y - 230, LYING_Y], {
              ...clamp,
              easing: Easing.in(Easing.quad),
            }),
      rot: interpolate(f, [130, 152, 175], [0, -85, -90], clamp),
      thL: interpolate(land, [0, 1], [70, 4]),
      thR: interpolate(land, [0, 1], [35, -4]),
      shL: interpolate(land, [0, 1], [-10, 0]),
      shR: interpolate(land, [0, 1], [-30, 0]),
      uaL: interpolate(land, [0, 1], [150 + flail, 175]),
      uaR: interpolate(land, [0, 1], [-150 - flail, -10]),
      faL: interpolate(land, [0, 1], [30, 5]),
      faR: interpolate(land, [0, 1], [-30, 0]),
    };
  }

  // 3) Deitado, tonto
  if (f < 300) {
    const twitch = f > 230 && f < 260 ? Math.max(0, Math.sin(f * 1.4)) * 35 : 0;
    return {
      ...base,
      x: 520,
      y: LYING_Y,
      rot: -90,
      thL: 4,
      thR: -4 + twitch,
      shL: 0,
      shR: -twitch,
      uaL: 175,
      uaR: -10,
      faL: 5,
      faR: 0,
      dizzy: true,
    };
  }

  // 4) Senta
  if (f < 322) {
    const rot = interpolate(f, [300, 320], [-90, 0], {
      ...clamp,
      easing: Easing.inOut(Easing.cubic),
    });
    return {
      ...base,
      x: 520,
      y: LYING_Y,
      rot,
      thL: 90 + rot + 4,
      thR: 90 + rot - 4,
      uaL: interpolate(f, [300, 320], [175, -30], clamp),
      uaR: interpolate(f, [300, 320], [-10, -30], clamp),
      faL: 0,
      faR: 0,
      dizzy: true,
    };
  }

  // 5) Levanta
  if (f < 350) {
    const t = [322, 336, 350];
    return {
      ...base,
      x: 520,
      y: interpolate(f, t, [LYING_Y, GROUND - 150, STAND_Y], clamp),
      thL: interpolate(f, t, [94, 60, 0], clamp),
      thR: interpolate(f, t, [86, 55, 0], clamp),
      shL: interpolate(f, t, [0, -100, 0], clamp),
      shR: interpolate(f, t, [0, -95, 0], clamp),
      uaL: interpolate(f, t, [-30, 40, 10], clamp),
      uaR: interpolate(f, t, [-30, 40, -10], clamp),
      faL: 20,
      faR: 20,
    };
  }

  // 6) Limpa a poeira e faz joinha
  const brushing = f < 382;
  const thumbIn = spring({ frame: f - 382, fps, config: { damping: 12 } });
  return {
    ...base,
    x: 520,
    thL: 6,
    thR: -6,
    uaL: brushing ? 25 + Math.sin(f * 0.9) * 18 : 10,
    faL: brushing ? 70 : 10,
    uaR: brushing ? -10 : interpolate(thumbIn, [0, 1], [-10, 55]),
    faR: brushing ? 10 : interpolate(thumbIn, [0, 1], [10, 105]),
    thumbs: !brushing,
  };
};

const Limb: React.FC<{
  ox: number;
  oy: number;
  a1: number;
  l1: number;
  a2: number;
  l2: number;
}> = ({ ox, oy, a1, l1, a2, l2 }) => {
  const j = vec(a1, l1);
  const e = vec(a1 + a2, l2);
  const jx = ox + j.x;
  const jy = oy + j.y;
  return (
    <polyline
      points={`${ox},${oy} ${jx},${jy} ${jx + e.x},${jy + e.y}`}
      fill="none"
      stroke={INK}
      strokeWidth={STROKE}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
};

const Figure: React.FC<{ pose: Pose; bump: number }> = ({ pose, bump }) => {
  const neckY = -TORSO;
  const shoulderY = -TORSO + 20;
  const headY = neckY - HEAD_R - 6;
  // Ponta da mão direita (para desenhar o polegar)
  const ua = vec(pose.uaR, UPPER_ARM);
  const fa = vec(pose.uaR + pose.faR, FOREARM);
  const hand = { x: ua.x + fa.x, y: shoulderY + ua.y + fa.y };

  return (
    <g transform={`translate(${pose.x} ${pose.y}) rotate(${pose.rot})`}>
      <line
        x1={0}
        y1={0}
        x2={0}
        y2={neckY}
        stroke={INK}
        strokeWidth={STROKE}
        strokeLinecap="round"
      />
      <Limb ox={0} oy={0} a1={pose.thL} l1={THIGH} a2={pose.shL} l2={SHIN} />
      <Limb ox={0} oy={0} a1={pose.thR} l1={THIGH} a2={pose.shR} l2={SHIN} />
      <Limb
        ox={0}
        oy={shoulderY}
        a1={pose.uaL}
        l1={UPPER_ARM}
        a2={pose.faL}
        l2={FOREARM}
      />
      <Limb
        ox={0}
        oy={shoulderY}
        a1={pose.uaR}
        l1={UPPER_ARM}
        a2={pose.faR}
        l2={FOREARM}
      />
      {pose.thumbs ? (
        <circle cx={hand.x} cy={hand.y - 14} r={11} fill={INK} />
      ) : null}
      {/* Galo na cabeça */}
      {bump > 0 ? (
        <circle
          cx={-6}
          cy={headY - HEAD_R + 2}
          r={20 * bump}
          fill="#ff6b6b"
          stroke={INK}
          strokeWidth={6}
        />
      ) : null}
      <circle
        cx={0}
        cy={headY}
        r={HEAD_R}
        fill="#fffdf6"
        stroke={INK}
        strokeWidth={STROKE}
      />
      {pose.dizzy ? (
        <g stroke={INK} strokeWidth={6} strokeLinecap="round">
          <line x1={4} y1={headY - 18} x2={20} y2={headY - 2} />
          <line x1={20} y1={headY - 18} x2={4} y2={headY - 2} />
          <line x1={28} y1={headY - 18} x2={44} y2={headY - 2} />
          <line x1={44} y1={headY - 18} x2={28} y2={headY - 2} />
          <path
            d={`M 14 ${headY + 22} q 8 -8 16 0 q 8 8 14 0`}
            fill="none"
          />
        </g>
      ) : (
        <g>
          <circle cx={14} cy={headY - 10} r={6} fill={INK} />
          <circle cx={36} cy={headY - 10} r={6} fill={INK} />
          <path
            d={`M 12 ${headY + 16} q 14 ${pose.thumbs ? 14 : 6} 28 0`}
            fill="none"
            stroke={INK}
            strokeWidth={6}
            strokeLinecap="round"
          />
        </g>
      )}
    </g>
  );
};

const Star: React.FC<{ x: number; y: number; size: number }> = ({
  x,
  y,
  size,
}) => {
  const pts = Array.from({ length: 10 }, (_, i) => {
    const r = i % 2 === 0 ? size : size * 0.45;
    const a = (Math.PI / 5) * i - Math.PI / 2;
    return `${x + Math.cos(a) * r},${y + Math.sin(a) * r}`;
  }).join(" ");
  return (
    <polygon points={pts} fill="#ffd43b" stroke={INK} strokeWidth={5} />
  );
};

const Banana: React.FC<{ frame: number }> = ({ frame }) => {
  const fly = interpolate(frame, [130, 175], [0, 1], clamp);
  const x = 535 + fly * 420;
  const y = GROUND - 8 - Math.sin(fly * Math.PI) * 380;
  return (
    <g transform={`translate(${x} ${y}) rotate(${fly * 540})`}>
      <path
        d="M -55 0 Q -60 -30 -30 -22 Q 0 -45 30 -22 Q 60 -30 55 0 Z"
        fill="#ffd43b"
        stroke={INK}
        strokeWidth={8}
        strokeLinejoin="round"
      />
      <path d="M -8 -32 Q 0 -60 10 -32" fill="#ffd43b" stroke={INK} strokeWidth={8} />
    </g>
  );
};

const Caption: React.FC<{ text: string; opacity: number; y: number; scale?: number }> = ({
  text,
  opacity,
  y,
  scale = 1,
}) => (
  <div
    style={{
      position: "absolute",
      top: y,
      left: 80,
      right: 80,
      textAlign: "center",
      fontFamily: "Arial Black, Arial, sans-serif",
      fontWeight: 900,
      fontSize: 78,
      lineHeight: 1.15,
      color: INK,
      opacity,
      transform: `scale(${scale})`,
    }}
  >
    {text}
  </div>
);

export const BonecoPalito: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pose = poseAt(frame, fps);

  // Tremida na queda
  const shakeAmt = interpolate(frame, [175, 195], [26, 0], clamp);
  const shakeX = Math.sin(frame * 3.1) * shakeAmt;
  const shakeY = Math.cos(frame * 2.3) * shakeAmt;

  // "PÁ!" na batida
  const pow = spring({ frame: frame - 175, fps, config: { damping: 8 } });
  const powOpacity = interpolate(frame, [175, 178, 215, 225], [0, 1, 1, 0], clamp);

  // Galo cresce depois da queda
  const bump = spring({ frame: frame - 185, fps, config: { damping: 10 } });

  // Estrelinhas rodando sobre a cabeça (deitado)
  const starsOpacity = interpolate(frame, [185, 195, 315, 330], [0, 1, 1, 0], clamp);
  const headX = 520 - (TORSO + HEAD_R + 6);
  const headY = LYING_Y - 70;

  const title = interpolate(frame, [10, 25, 330, 345], [0, 1, 1, 0], clamp);
  const endIn = spring({ frame: frame - 360, fps, config: { damping: 12 } });

  return (
    <AbsoluteFill style={{ backgroundColor: "#f6f1e3" }}>
      <AbsoluteFill style={{ transform: `translate(${shakeX}px, ${shakeY}px)` }}>
        <svg width={W} height={1920} viewBox={`0 0 ${W} 1920`}>
          <rect x={0} y={GROUND} width={W} height={1920 - GROUND} fill="#e7dfc8" />
          <line
            x1={0}
            y1={GROUND}
            x2={W}
            y2={GROUND}
            stroke={INK}
            strokeWidth={10}
          />
          <ellipse
            cx={pose.x + (pose.rot < -45 ? -100 : 0)}
            cy={GROUND + 18}
            rx={pose.rot < -45 ? 230 : 90}
            ry={14}
            fill="rgba(0,0,0,0.12)"
          />
          <Banana frame={frame} />
          <Figure pose={pose} bump={frame >= 185 ? bump : 0} />
          <g opacity={starsOpacity}>
            {[0, 1, 2].map((i) => {
              const a = frame * 0.15 + (i * Math.PI * 2) / 3;
              return (
                <Star
                  key={i}
                  x={headX + Math.cos(a) * 110}
                  y={headY + Math.sin(a) * 35}
                  size={26}
                />
              );
            })}
          </g>
          <g
            opacity={powOpacity}
            transform={`translate(330 ${GROUND - 230}) scale(${pow}) rotate(-12)`}
          >
            <polygon
              points="0,-150 40,-60 140,-90 80,-10 160,50 50,50 30,150 -20,60 -130,110 -70,10 -160,-60 -50,-60"
              fill="#ff6b6b"
              stroke={INK}
              strokeWidth={10}
              strokeLinejoin="round"
            />
            <text
              x={0}
              y={28}
              textAnchor="middle"
              fontFamily="Arial Black, Arial, sans-serif"
              fontWeight={900}
              fontSize={90}
              fill="#fff"
              stroke={INK}
              strokeWidth={5}
            >
              PÁ!
            </text>
          </g>
        </svg>
      </AbsoluteFill>
      <Caption text="Eu chegando na segunda-feira:" opacity={title} y={300} />
      <Caption
        text="...e ainda são 8h da manhã"
        opacity={endIn}
        y={1560}
        scale={interpolate(endIn, [0, 1], [0.7, 1])}
      />
    </AbsoluteFill>
  );
};
