// Capivara Galocha: personagem original. Origem (0,0) = chão entre os pés.
export type Pose = {
  x: number; y: number; squash: number; lean: number; head: number;
  aL: number; bL: number; aR: number; bR: number; // braços: 0 = para baixo, 180 = para cima
  fL: number; fR: number; spread: number; mouth: number; blink: number;
};

const C = {
  base: "#35b7a6", light: "#7fe0cd", dark: "#1c8a80", deep: "#12685f",
  belly: "#d6f5e4", nose: "#4a2b45", boot: "#ffc928", bootD: "#e79a0c",
};
const rad = (d: number) => (d * Math.PI) / 180;

const Arm: React.FC<{ s: 1 | -1; a: number; b: number }> = ({ s, a, b }) => {
  const x0 = s * 104, y0 = -318;
  const x1 = x0 + s * Math.sin(rad(a)) * 78, y1 = y0 + Math.cos(rad(a)) * 78;
  const x2 = x1 + s * Math.sin(rad(b)) * 74, y2 = y1 + Math.cos(rad(b)) * 74;
  const d = `M${x0} ${y0} Q${x1} ${y1} ${x2} ${y2}`;
  return (
    <g strokeLinecap="round" fill="none">
      <path d={d} stroke={C.dark} strokeWidth={62} />
      <path d={d} stroke={C.base} strokeWidth={54} transform="translate(-2 -4)" />
      <path d={d} stroke={C.light} strokeWidth={14} opacity={0.55} transform="translate(-9 -14)" />
      <g transform={`translate(${x2} ${y2}) rotate(${-s * b})`}>
        {[-24, 0, 24].map((k) => (
          <line key={k} x1={k * 0.5} y1={8} x2={k} y2={36} stroke={C.dark} strokeWidth={23} />
        ))}
        <circle r={33} fill={C.dark} cy={4} />
        <circle r={13} fill={C.light} opacity={0.45} cx={-7} cy={-3} />
      </g>
    </g>
  );
};

const Leg: React.FC<{ s: 1 | -1; lift: number; spread: number }> = ({ s, lift, spread }) => {
  const fx = s * (62 + spread), fy = -lift;
  return (
    <g>
      <line x1={s * 56} y1={-150} x2={fx} y2={fy - 80} stroke={C.dark} strokeWidth={66} strokeLinecap="round" />
      <g transform={`translate(${fx} ${fy}) rotate(${s * -spread * 0.35}) scale(${s} 1)`}>
        <path d="M-42 -98 L40 -98 L42 -54 Q86 -48 88 -14 Q88 0 74 0 L-38 0 Q-48 0 -47 -12 Z" fill="url(#cgBoot)" />
        <path d="M-48 -13 L88 -13 Q88 2 74 2 L-38 2 Q-48 2 -48 -13Z" fill={C.bootD} />
        <rect x={-50} y={-112} width={98} height={27} rx={13} fill="#fff0b3" />
        <path d="M-25 -76 L-26 -40" stroke="#fff6cf" strokeWidth={11} strokeLinecap="round" opacity={0.85} />
      </g>
    </g>
  );
};

const Eye: React.FC<{ s: 1 | -1; blink: number; happy: boolean }> = ({ s, blink, happy }) => (
  <g transform={`translate(${s * 100} -186)`}>
    {happy ? (
      <path d="M-24 8 Q0 -30 24 8" fill="none" stroke={C.nose} strokeWidth={11} strokeLinecap="round" />
    ) : (
      <g transform={`scale(1 ${Math.max(0.1, 1 - blink)})`}>
        <ellipse rx={22} ry={27} fill={C.nose} />
        <circle cx={-6} cy={-10} r={8.5} fill="#fff" />
        <circle cx={8} cy={10} r={4} fill="#fff" opacity={0.7} />
      </g>
    )}
    {/* sobrancelha caída para fora: olhar doce */}
    {!happy && <path d={`M${-s * 24} -44 Q${s * 4} -58 ${s * 28} -38`} fill="none" stroke={C.deep} strokeWidth={8} strokeLinecap="round" />}
  </g>
);

export const Capivara: React.FC<{ p: Pose; happy: boolean }> = ({ p, happy }) => (
  <g>
    <defs>
      <radialGradient id="cgBody" cx="0.38" cy="0.25" r="0.85">
        <stop offset="0" stopColor={C.light} /><stop offset="0.45" stopColor={C.base} /><stop offset="1" stopColor={C.dark} />
      </radialGradient>
      <radialGradient id="cgMuz" cx="0.42" cy="0.2" r="0.9">
        <stop offset="0" stopColor="#e9fff3" /><stop offset="0.6" stopColor="#b5ecd8" /><stop offset="1" stopColor="#74cfbb" />
      </radialGradient>
      <linearGradient id="cgBoot" x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stopColor="#ffe067" /><stop offset="0.6" stopColor={C.boot} /><stop offset="1" stopColor="#f2a915" />
      </linearGradient>
    </defs>
    <g transform={`translate(${p.x} ${-p.y}) rotate(${p.lean}) scale(${1 + p.squash * 0.7} ${1 - p.squash})`}>
      <Leg s={-1} lift={p.fL} spread={p.spread} />
      <Leg s={1} lift={p.fR} spread={p.spread} />
      <path d="M-98 -350 C-150 -270 -168 -110 -88 -92 Q0 -72 88 -92 C168 -110 150 -270 98 -350 Z" fill="url(#cgBody)" />
      <ellipse cx={0} cy={-196} rx={88} ry={92} fill={C.belly} opacity={0.9} />
      <Arm s={-1} a={p.aL} b={p.bL} />
      <Arm s={1} a={p.aR} b={p.bR} />
      <g transform={`translate(0 -345) rotate(${p.head})`}>
        {([-1, 1] as const).map((s) => (
          <g key={s} transform={`translate(${s * 118} -254) rotate(${s * 32 + p.squash * s * 60})`}>
            <ellipse rx={25} ry={32} fill={C.dark} /><ellipse rx={12} ry={17} cy={-3} fill="#f59bb0" />
          </g>
        ))}
        {/* cabeça comprida e quadradona, de capivara */}
        <path d="M-84 -264 Q0 -278 84 -264 C136 -254 148 -200 158 -130 C176 -20 150 38 0 38 C-150 38 -176 -20 -158 -130 C-148 -200 -136 -254 -84 -264Z" fill="url(#cgBody)" />
        <path d="M-46 -268 Q-54 -296 -72 -302 M-24 -270 Q-22 -304 -32 -318 M-4 -270 Q8 -296 18 -302" stroke={C.dark} strokeWidth={13} strokeLinecap="round" fill="none" />
        <Eye s={-1} blink={p.blink} happy={happy} />
        <Eye s={1} blink={p.blink} happy={happy} />
        <ellipse cx={-134} cy={-138} rx={21} ry={14} fill="#ff9fae" opacity={0.75} />
        <ellipse cx={134} cy={-138} rx={21} ry={14} fill="#ff9fae" opacity={0.75} />
        <path d="M-88 -150 Q0 -166 88 -150 C126 -140 134 -80 136 -34 C136 22 84 34 0 34 C-84 34 -136 22 -136 -34 C-134 -80 -126 -140 -88 -150Z" fill="url(#cgMuz)" />
        {/* narinas afastadas num focinho reto, e não nariz de urso */}
        <path d="M-74 -146 Q0 -160 74 -146 C94 -138 90 -100 62 -98 Q0 -88 -62 -98 C-90 -100 -94 -138 -74 -146Z" fill="#8a5a78" />
        <ellipse cx={-42} cy={-119} rx={17} ry={11} transform="rotate(-24 -42 -119)" fill={C.nose} />
        <ellipse cx={42} cy={-119} rx={17} ry={11} transform="rotate(24 42 -119)" fill={C.nose} />
        <ellipse cx={0} cy={-141} rx={46} ry={5} fill="#fff" opacity={0.3} />
        <path d="M0 -94 L0 -52" stroke="#4fae9b" strokeWidth={6} strokeLinecap="round" />
        {[-1, 1].map((s) => [0, 1, 2].map((k) => (
          <circle key={`${s}${k}`} cx={s * (84 + (k % 2) * 18)} cy={-76 + k * 17} r={4.5} fill="#4fae9b" />
        )))}
        <g transform="translate(0 -52)">
          <path d={`M-52 0 Q0 16 52 0 Q46 ${20 + p.mouth * 56} 0 ${22 + p.mouth * 56} Q-46 ${20 + p.mouth * 56} -52 0Z`} fill="#6b2140" />
          <ellipse cx={0} cy={18 + p.mouth * 43} rx={24} ry={2 + p.mouth * 12} fill="#ff7d93" />
          <path d="M-19 5 Q0 9 19 5 L17 27 Q9 31 1 27 L0 9 L-1 27 Q-9 31 -17 27Z" fill="#fffdf2" />
          <path d="M-60 -6 Q-52 2 -44 2 M60 -6 Q52 2 44 2" stroke={C.deep} strokeWidth={7} strokeLinecap="round" fill="none" />
        </g>
        {/* vitória-régia na orelha */}
        <g transform="translate(62 -272) rotate(16) scale(0.9)">
          {[0, 60, 120, 180, 240, 300].map((r) => (
            <ellipse key={r} rx={15} ry={27} cy={-25} transform={`rotate(${r})`} fill={r % 120 ? "#ff9ec4" : "#ffc4dc"} />
          ))}
          <circle r={14} fill={C.boot} />
        </g>
      </g>
    </g>
  </g>
);
