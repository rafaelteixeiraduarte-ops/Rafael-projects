import React from "react";
import { interpolate } from "remotion";

// Boneco de palito reutilizável.
// Ângulos em graus: 0 = braço/perna para baixo, positivo = para a frente (direita).

export const TORSO = 170;
export const CABECA = 50;
export const COXA = 115;
export const CANELA = 115;
export const BRACO = 95;
export const ANTEBRACO = 90;
export const TINTA = "#1b1b1b";
const TRACO = 14;

export type Pose = {
  thL: number;
  shL: number;
  thR: number;
  shR: number;
  uaL: number;
  faL: number;
  uaR: number;
  faR: number;
  bob: number; // sobe/desce o quadril
};

export const PARADO: Pose = {
  thL: 6,
  shL: 0,
  thR: -6,
  shR: 0,
  uaL: 12,
  faL: 8,
  uaR: -12,
  faR: 8,
  bob: 0,
};

const rad = (d: number) => (d * Math.PI) / 180;
const vec = (deg: number, len: number) => ({
  x: Math.sin(rad(deg)) * len,
  y: Math.cos(rad(deg)) * len,
});

export const andar = (f: number): Pose => {
  const p = f * 0.3;
  const s = Math.sin(p);
  return {
    thL: 26 * s,
    thR: -26 * s,
    shL: -45 * Math.max(0, Math.cos(p)),
    shR: -45 * Math.max(0, -Math.cos(p)),
    uaL: -25 * s,
    uaR: 25 * s,
    faL: 25,
    faR: 25,
    bob: 22 * Math.abs(s),
  };
};

export const acenar = (f: number): Pose => ({
  ...PARADO,
  uaR: 150,
  faR: 20 + Math.sin(f * 0.45) * 25,
});

export const apontar = (alto = 100): Pose => ({ ...PARADO, uaR: alto, faR: 0 });

export const joinha: Pose = { ...PARADO, uaR: 55, faR: 105 };

export const comemorar = (f: number): Pose => ({
  ...PARADO,
  uaL: 155 + Math.sin(f * 0.5) * 12,
  faL: 10,
  uaR: -155 - Math.sin(f * 0.5) * 12,
  faR: -10,
  bob: -Math.abs(Math.sin(f * 0.25)) * 30,
});

export const pensar: Pose = { ...PARADO, uaR: 30, faR: 135 };

export const binoculo: Pose = { ...PARADO, uaL: 70, faL: 110, uaR: 60, faR: 120 };

export const misturar = (a: Pose, b: Pose, t: number): Pose => {
  const k = Math.max(0, Math.min(1, t));
  const r = {} as Pose;
  (Object.keys(a) as (keyof Pose)[]).forEach((key) => {
    r[key] = a[key] + (b[key] - a[key]) * k;
  });
  return r;
};

// Caminha entre pontos [quadro, x]. Retorna a posição e se está andando.
export const caminho = (f: number, pontos: [number, number][]) => {
  if (f <= pontos[0][0]) return { x: pontos[0][1], andando: false };
  for (let i = 0; i < pontos.length - 1; i++) {
    const [f0, x0] = pontos[i];
    const [f1, x1] = pontos[i + 1];
    if (f >= f0 && f < f1) {
      return {
        x: interpolate(f, [f0, f1], [x0, x1]),
        andando: x0 !== x1,
        indoParaEsquerda: x1 < x0,
      };
    }
  }
  return { x: pontos[pontos.length - 1][1], andando: false };
};

export type Rosto = "feliz" | "serio" | "surpreso" | "sorrisao";

const Membro: React.FC<{ oy: number; a1: number; l1: number; a2: number; l2: number }> = ({
  oy,
  a1,
  l1,
  a2,
  l2,
}) => {
  const j = vec(a1, l1);
  const e = vec(a1 + a2, l2);
  return (
    <polyline
      points={`0,${oy} ${j.x},${oy + j.y} ${j.x + e.x},${oy + j.y + e.y}`}
      fill="none"
      stroke={TINTA}
      strokeWidth={TRACO}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
};

export const maoDireita = (pose: Pose) => {
  const ombro = -TORSO + 20;
  const a = vec(pose.uaR, BRACO);
  const b = vec(pose.uaR + pose.faR, ANTEBRACO);
  return { x: a.x + b.x, y: ombro + a.y + b.y };
};

export const Boneco: React.FC<{
  x: number;
  chao: number;
  pose: Pose;
  rosto?: Rosto;
  escala?: number;
  virado?: boolean; // olhando para a esquerda
  bone?: string; // cor do boné (para diferenciar personagens)
  naMao?: React.ReactNode; // desenho preso na mão direita
  comBinoculo?: boolean;
  polegar?: boolean;
}> = ({
  x,
  chao,
  pose,
  rosto = "feliz",
  escala = 0.85,
  virado = false,
  bone,
  naMao,
  comBinoculo,
  polegar,
}) => {
  const quadril = chao - (COXA + CANELA) * escala + pose.bob * escala;
  const pescoco = -TORSO;
  const ombro = -TORSO + 20;
  const cy = pescoco - CABECA - 6;
  const mao = maoDireita(pose);

  return (
    <g transform={`translate(${x} ${quadril}) scale(${virado ? -escala : escala} ${escala})`}>
      <ellipse
        cx={0}
        cy={(COXA + CANELA) - pose.bob + 14}
        rx={80}
        ry={12}
        fill="rgba(0,0,0,0.12)"
      />
      <line x1={0} y1={0} x2={0} y2={pescoco} stroke={TINTA} strokeWidth={TRACO} strokeLinecap="round" />
      <Membro oy={0} a1={pose.thL} l1={COXA} a2={pose.shL} l2={CANELA} />
      <Membro oy={0} a1={pose.thR} l1={COXA} a2={pose.shR} l2={CANELA} />
      <Membro oy={ombro} a1={pose.uaL} l1={BRACO} a2={pose.faL} l2={ANTEBRACO} />
      <Membro oy={ombro} a1={pose.uaR} l1={BRACO} a2={pose.faR} l2={ANTEBRACO} />
      {polegar ? <circle cx={mao.x} cy={mao.y - 14} r={11} fill={TINTA} /> : null}
      {naMao ? <g transform={`translate(${mao.x} ${mao.y})`}>{naMao}</g> : null}
      <circle cx={0} cy={cy} r={CABECA} fill="#fffdf6" stroke={TINTA} strokeWidth={TRACO} />
      {bone ? (
        <g>
          <path
            d={`M ${-CABECA - 4} ${cy - 8} A ${CABECA + 4} ${CABECA + 4} 0 0 1 ${CABECA + 4} ${cy - 8} Z`}
            fill={bone}
            stroke={TINTA}
            strokeWidth={8}
          />
          <rect x={CABECA - 6} y={cy - 16} width={44} height={12} rx={6} fill={bone} stroke={TINTA} strokeWidth={6} />
        </g>
      ) : null}
      <Rosto tipo={rosto} cy={cy} />
      {comBinoculo ? (
        <g>
          <rect x={18} y={cy - 30} width={46} height={30} rx={8} fill={TINTA} />
          <circle cx={66} cy={cy - 22} r={13} fill="#7fb3d5" stroke={TINTA} strokeWidth={6} />
          <circle cx={66} cy={cy - 6} r={13} fill="#7fb3d5" stroke={TINTA} strokeWidth={6} />
        </g>
      ) : null}
    </g>
  );
};

const Rosto: React.FC<{ tipo: Rosto; cy: number }> = ({ tipo, cy }) => {
  const olhoR = tipo === "surpreso" ? 8 : 6;
  return (
    <g>
      <circle cx={14} cy={cy - 10} r={olhoR} fill={TINTA} />
      <circle cx={36} cy={cy - 10} r={olhoR} fill={TINTA} />
      {tipo === "surpreso" ? (
        <ellipse cx={26} cy={cy + 20} rx={9} ry={12} fill={TINTA} />
      ) : tipo === "serio" ? (
        <line x1={14} y1={cy + 18} x2={38} y2={cy + 18} stroke={TINTA} strokeWidth={6} strokeLinecap="round" />
      ) : (
        <path
          d={`M 10 ${cy + 14} q 16 ${tipo === "sorrisao" ? 20 : 12} 32 0`}
          fill={tipo === "sorrisao" ? TINTA : "none"}
          stroke={TINTA}
          strokeWidth={6}
          strokeLinecap="round"
        />
      )}
    </g>
  );
};
