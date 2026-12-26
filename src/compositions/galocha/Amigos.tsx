// Amigos da Galocha. Origem (0,0) = chão. Personagens originais.
const INK = "#4a2b45";

export const Sapo: React.FC<{ s: number; up: number; boca: number }> = ({ s, up, boca }) => (
  <g transform={`scale(${1 + s * 0.7} ${1 - s})`}>
    {[-1, 1].map((k) => (
      <g key={k} transform={`scale(${k} 1)`}>
        <path d="M60 -70 Q135 -90 118 -14" fill="none" stroke="#d9552f" strokeWidth={44} strokeLinecap="round" />
        <path d="M84 -8 H156" stroke="#d9552f" strokeWidth={24} strokeLinecap="round" />
        <path d={`M82 -120 Q${128} ${-110 - up * 30} ${136} ${-88 - up * 120}`} fill="none" stroke="#f27a45" strokeWidth={28} strokeLinecap="round" />
        <circle cx={136} cy={-88 - up * 120} r={21} fill="#d9552f" />
      </g>
    ))}
    <path d="M-112 -120 C-128 -30 -70 -4 0 -4 C70 -4 128 -30 112 -120 C104 -196 -104 -196 -112 -120Z" fill="#f98d52" />
    <ellipse cx={0} cy={-52} rx={70} ry={44} fill="#ffe3b8" />
    {[-1, 1].map((k) => (
      <g key={k} transform={`translate(${k * 62} -196)`}>
        <circle r={40} fill="#f98d52" /><circle r={27} cy={-2} fill="#fff" /><circle r={16} cx={-k * 4} fill={INK} /><circle r={5} cx={-k * 4 - 5} cy={-6} fill="#fff" />
        <circle cx={k * 26} cy={66} r={14} fill="#ff6f7d" opacity={0.5} />
      </g>
    ))}
    <path d={`M-54 -130 Q0 -112 54 -130 Q40 ${-104 + boca * 34} 0 ${-102 + boca * 34} Q-40 ${-104 + boca * 34} -54 -130Z`} fill="#7a2440" />
    {[[-30, -168], [4, -176], [32, -160]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={8} fill="#d9552f" opacity={0.7} />)}
  </g>
);

export const Pato: React.FC<{ s: number; up: number; boca: number }> = ({ s, up, boca }) => (
  <g transform={`scale(${1 + s * 0.7} ${1 - s})`}>
    {[-1, 1].map((k) => (
      <g key={k} transform={`translate(${k * 36} 0)`}>
        <path d="M0 -50 V-12" stroke="#ef7d1a" strokeWidth={15} /><path d="M-26 0 Q0 -28 26 0Z" fill="#ff9a2e" />
      </g>
    ))}
    {[-1, 1].map((k) => (
      <path key={k} transform={`translate(${k * 78} -150) scale(${k} 1) rotate(${-up * 95})`} d="M-12 -14 Q58 6 50 84 Q4 74 -14 22Z" fill="#dfe6f5" />
    ))}
    <path d="M-92 -120 C-98 -50 -56 -30 0 -30 C56 -30 98 -50 92 -120 C84 -190 -84 -190 -92 -120Z" fill="#fff" />
    <circle cx={0} cy={-238} r={74} fill="#fff" />
    <path d="M-14 -306 Q-34 -340 -8 -346 M4 -308 Q2 -344 26 -342" fill="none" stroke="#fff" strokeWidth={13} strokeLinecap="round" />
    <path d="M-66 -190 Q0 -152 66 -190 L70 -164 Q0 -122 -70 -164Z" fill="#6a63d9" />
    <path d="M36 -158 L74 -92 L38 -84 L18 -146Z" fill="#574fc4" />
    {[-1, 1].map((k) => (
      <g key={k}><circle cx={k * 32} cy={-256} r={12} fill={INK} /><circle cx={k * 32 - 4} cy={-260} r={4} fill="#fff" /><circle cx={k * 50} cy={-230} r={11} fill="#ff8fa3" opacity={0.55} /></g>
    ))}
    <path d={`M-30 -228 Q0 ${-212 + boca * 34} 30 -228 Q0 ${-196 + boca * 34} -30 -228Z`} fill="#e06a10" />
    <path d="M-38 -230 Q0 -266 38 -230 Q0 -212 -38 -230Z" fill="#ffa22e" />
  </g>
);
