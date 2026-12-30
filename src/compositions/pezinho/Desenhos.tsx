import React from "react";
import { interpolate, random } from "remotion";

export const COR = {
  fundo: "#CFE0DE",
  rejunte: "#BCD1CE",
  tinta: "#15302F",
  vermelho: "#C8321F",
  verde: "#14704F",
  pele: "#C98F68",
  peleSombra: "#B17850",
  cabelo: "#2A2E33",
  grisalho: "#A9B0B5",
  latao: "#C9A24B",
  lataoEscuro: "#8F6D25",
  aco: "#59646B",
};

export const clamp = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;

// A origem (0,0) é o centro da ponta da lâmina; o corpo desce em +y.
export const Maquina: React.FC<{
  x: number;
  y: number;
  giro?: number;
  escala?: number;
  ligada?: boolean;
  frame: number;
  ancora?: number;
  pente?: string;
}> = ({ x, y, giro = 0, escala = 1, ligada, frame, ancora = 0, pente }) => {
  const treme = ligada ? (frame % 2 ? 3 : -3) : 0;
  return (
    <g transform={`translate(${x} ${y}) rotate(${giro}) scale(${escala}) translate(${ancora} 0)`}>
      <rect x={-58 + treme} y={9} width={116} height={20} fill={COR.aco} />
      <path d="M-75 10 H75 L68 40 H34 L28 92 H-28 L-34 40 H-68 Z" fill={COR.latao} />
      {Array.from({ length: 19 }).map((_, i) => (
        <rect key={i} x={-74 + i * 7.9} y={0} width={4.6} height={13} rx={2} fill={COR.latao} />
      ))}
      <rect x={-26} y={38} width={52} height={44} rx={5} fill={COR.cabelo} />
      <rect x={-46} y={88} width={92} height={400} rx={14} fill={COR.latao} />
      <rect x={18} y={88} width={28} height={400} rx={14} fill={COR.lataoEscuro} opacity={0.45} />
      {[128, 146, 396, 414].map((v) => (
        <rect key={v} x={-46} y={v} width={92} height={7} fill={COR.lataoEscuro} />
      ))}
      <rect x={-17} y={225} width={34} height={70} rx={17} fill={COR.lataoEscuro} />
      <circle cx={0} cy={ligada ? 243 : 277} r={13} fill={ligada ? "#F4F7F6" : COR.cabelo} />
      {pente && (
        <g>
          {Array.from({ length: 9 }).map((_, i) => (
            <rect key={i} x={-80 + i * 18.7} y={-22} width={10} height={60} rx={5} fill="#3C464C" />
          ))}
          <rect x={-82} y={24} width={164} height={62} rx={8} fill="#3C464C" />
          <text x={0} y={68} textAnchor="middle" fontSize={40} fontWeight={800} fill="#fff" fontFamily="'Inter Display', Inter, sans-serif">{pente}</text>
        </g>
      )}
    </g>
  );
};

const CABELO_LADO =
  "M 236 742 C 140 580 158 310 318 202 C 440 118 650 100 775 205 C 806 236 792 280 756 288 C 716 292 690 306 676 336 L 660 398 C 640 430 606 432 594 456 L 577 590 L 515 598 L 512 540 C 500 486 428 478 398 530 C 380 570 385 650 392 694 C 366 742 310 768 262 776 Z";

const fios = Array.from({ length: 260 }).map((_, i) => ({
  x: 160 + random(`a${i}`) * 620,
  y: 125 + random(`r${i}`) * 500,
  c: random(`c${i}`),
}));

export const Rosto: React.FC<{
  orelha?: number;
  zonaDegrade?: number;
  crescido?: number;
  children?: React.ReactNode;
}> = ({ orelha = 0, zonaDegrade = 0, crescido = 0, children }) => (
  <g>
    <defs>
      <linearGradient id="degrade" gradientUnits="userSpaceOnUse" x1="0" y1="480" x2="0" y2="775">
        <stop offset="0" stopColor="#fff" />
        <stop offset="0.45" stopColor="#999" />
        <stop offset="1" stopColor="#333" />
      </linearGradient>
      <mask id="mDegrade">
        <rect width="1000" height="1200" fill="url(#degrade)" />
      </mask>
      <clipPath id="cCabelo">
        <path d={CABELO_LADO} />
      </clipPath>
    </defs>
    <path
      d="M 130 1200 C 190 1110 292 1060 290 890 C 285 810 250 770 225 690 C 170 560 190 330 330 230 C 450 150 640 160 740 260 C 785 320 792 390 788 440 C 796 480 790 500 802 522 L 860 628 C 870 655 850 670 815 673 C 812 690 818 700 836 714 C 850 730 832 742 815 748 C 840 760 838 785 815 796 C 805 815 820 840 815 870 C 805 922 750 946 690 940 C 640 936 600 920 565 905 C 555 980 580 1090 690 1200 Z"
      fill={COR.pele}
    />
    <path d="M 565 905 C 520 880 490 820 478 750 C 480 840 500 920 562 990 Z" fill={COR.peleSombra} opacity={0.6} />
    <path d="M 690 452 Q 735 420 780 440" stroke={COR.cabelo} strokeWidth={15} fill="none" strokeLinecap="round" />
    <path d="M 712 506 Q 742 484 772 506" stroke={COR.tinta} strokeWidth={8} fill="none" strokeLinecap="round" />
    <circle cx={752} cy={507} r={10} fill={COR.tinta} />
    <path d="M 765 750 L 818 748" stroke="#7E4A32" strokeWidth={7} strokeLinecap="round" />
    <path d={CABELO_LADO} fill={COR.pele} />
    <g mask="url(#mDegrade)">
      <path d={CABELO_LADO} fill={COR.cabelo} />
      <g clipPath="url(#cCabelo)">
        {fios.map((f, i) => (
          <path
            key={i}
            d={`M ${f.x} ${f.y} q ${f.y < 330 ? 26 : 8} ${f.y < 330 ? -8 : 20} ${f.y < 330 ? 46 : 2} ${f.y < 330 ? 8 : 44}`}
            stroke={f.c > 0.45 ? COR.grisalho : "#4A5157"}
            strokeWidth={3.5}
            fill="none"
            strokeLinecap="round"
          />
        ))}
      </g>
    </g>
    {crescido > 0 && (
      <g clipPath="url(#cCabelo)" opacity={crescido}>
        <rect x={100} y={490} width={600} height={300} fill={COR.cabelo} />
      </g>
    )}
    {zonaDegrade > 0 && (
      <g clipPath="url(#cCabelo)" opacity={zonaDegrade}>
        <rect x={100} y={90} width={720} height={420} fill={COR.vermelho} opacity={0.6} />
      </g>
    )}
    <g transform={`translate(470 690) rotate(${orelha * 14}) scale(${1 + orelha * 0.08} ${1 - orelha * 0.36}) translate(-470 -690)`}>
      <path
        d="M 505 590 C 505 520 450 495 418 525 C 385 560 402 630 425 672 C 440 712 478 716 492 684 C 500 660 506 630 505 590 Z"
        fill={COR.pele}
        stroke={COR.peleSombra}
        strokeWidth={7}
      />
      <path d="M 484 580 C 478 540 440 535 432 562 C 426 600 450 610 446 645" stroke={COR.peleSombra} strokeWidth={9} fill="none" strokeLinecap="round" />
    </g>
    {children}
  </g>
);

export type Ponto = [u: number, x: number, y: number, giro: number];
export const noCaminho = (pts: Ponto[], u: number) => {
  const us = pts.map((p) => p[0]);
  const v = (k: 1 | 2 | 3) => interpolate(u, us, pts.map((p) => p[k]), clamp);
  return { x: v(1), y: v(2), giro: v(3) };
};

export const CONTORNO_FRENTE: Ponto[] = [
  [0, 600, 462, -50],
  [0.7, 584, 594, -50],
  [1, 520, 604, -35],
];
export const CONTORNO_ORELHA: Ponto[] = [
  [0, 508, 530, -25],
  [0.18, 470, 499, -5],
  [0.38, 415, 508, 10],
  [0.55, 390, 560, 30],
  [1, 396, 700, 45],
];

// Pelinhos fora da linha: somem quando a máquina passa.
export const Pelinhos: React.FC<{
  pts: Ponto[];
  u: number;
  dx: number;
  dy: number;
  n: number;
}> = ({ pts, u, dx, dy, n }) => (
  <g>
    {Array.from({ length: n }).map((_, i) => {
      const ui = ((i + 0.5) / n) * 0.88;
      const p = noCaminho(pts, ui / 0.88);
      const passou = interpolate(u, [ui, ui + 0.12], [0, 1], clamp);
      const r = random(`p${n}${i}`);
      return (
        <path
          key={i}
          d={`M ${p.x} ${p.y + passou * 70} q ${dx * 0.6} ${dy * 0.2} ${dx * (0.6 + r * 0.6)} ${dy * (0.6 + r * 0.6)}`}
          stroke={COR.cabelo}
          strokeWidth={5}
          fill="none"
          strokeLinecap="round"
          opacity={1 - passou}
        />
      );
    })}
  </g>
);

const CABELO_NUCA =
  "M 252 560 C 205 300 300 118 500 118 C 700 118 795 300 748 560 C 740 650 715 710 690 722 Q 595 740 500 764 Q 405 740 310 722 C 285 710 260 650 252 560 Z";
export const COLUNAS = [385, 500, 615];
export const Nuca: React.FC<{ progresso: number[]; semPelos?: boolean }> = ({ progresso, semPelos }) => (
  <g>
    <defs>
      <linearGradient id="degradeN" gradientUnits="userSpaceOnUse" x1="0" y1="540" x2="0" y2="765">
        <stop offset="0" stopColor="#fff" />
        <stop offset="0.5" stopColor="#aaa" />
        <stop offset="1" stopColor="#222" />
      </linearGradient>
      <mask id="mNuca">
        <rect width="1000" height="1200" fill="url(#degradeN)" />
      </mask>
      <clipPath id="cNuca">
        <path d={CABELO_NUCA} />
      </clipPath>
    </defs>
    <path d="M 0 1200 C 40 1060 200 1040 300 990 C 335 965 335 900 318 700 H 682 C 665 900 665 965 700 990 C 800 1040 960 1060 1000 1200 Z" fill={COR.pele} />
    <path d="M 256 480 C 205 455 195 520 212 590 C 225 650 255 670 275 640 Z M 744 480 C 795 455 805 520 788 590 C 775 650 745 670 725 640 Z" fill={COR.pele} stroke={COR.peleSombra} strokeWidth={7} />
    <path d="M 265 520 C 265 680 330 800 500 800 C 670 800 735 680 735 520 Z" fill={COR.pele} />
    <path d={CABELO_NUCA} fill={COR.pele} />
    <g mask="url(#mNuca)">
      <g clipPath="url(#cNuca)">
        <rect width="1000" height="1000" fill={COR.cabelo} />
        {Array.from({ length: 200 }).map((_, i) => {
          const x = 220 + random(`nx${i}`) * 560;
          const y = 130 + random(`ny${i}`) * 580;
          const lado = (x - 500) / 14;
          return (
            <path key={i} d={`M ${x} ${y} q ${lado * 0.3} 18 ${lado} 42`} stroke={random(`nc${i}`) > 0.45 ? COR.grisalho : "#4A5157"} strokeWidth={3.5} fill="none" strokeLinecap="round" />
          );
        })}
      </g>
    </g>
    {!semPelos &&
      Array.from({ length: 66 }).map((_, i) => {
        const x = 345 + random(`px${i}`) * 310;
        const y = 806 + random(`py${i}`) * 150;
        const c = x < 443 ? 0 : x < 557 ? 1 : 2;
        const lamina = interpolate(progresso[c], [0, 1], [1010, 795]);
        const fora = progresso[c] > 0 && lamina < y ? 1 : 0;
        return fora ? null : (
          <path key={i} d={`M ${x} ${y} q 3 10 ${(random(`pz${i}`) - 0.5) * 14} 22`} stroke={COR.cabelo} strokeWidth={4.5} fill="none" strokeLinecap="round" />
        );
      })}
  </g>
);

export const Braco: React.FC<{ marca?: number }> = ({ marca = 0 }) => (
  <g>
    <path
      d="M -60 480 C 180 440 420 490 660 540 C 700 530 730 500 770 490 C 800 486 812 512 790 530 L 760 560 C 840 552 910 570 935 600 C 960 640 950 730 905 760 C 850 790 730 780 660 735 C 420 790 180 840 -60 830 Z"
      fill={COR.pele}
    />
    <path d="M 800 620 H 935 M 800 672 H 942 M 800 722 H 925" stroke={COR.peleSombra} strokeWidth={8} strokeLinecap="round" />
    <g opacity={marca} stroke={COR.vermelho} strokeWidth={9} strokeLinecap="round">
      <path d="M 330 600 L 470 612 M 345 635 L 480 648 M 335 672 L 460 682" />
    </g>
  </g>
);
