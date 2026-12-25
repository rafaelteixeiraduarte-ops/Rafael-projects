import { random } from "remotion";
import { Banco, Traco, cor, mix, peles, vai } from "../natal/pecas";

export const noite = { fundo: "#10162F", claro: "#1C2754", estrada: "#171A33", tinta: "#10162F" };
export const FONTE = "Shrikhand";

export const Estrelas: React.FC<{ f: number; w: number; h: number; o?: number }> = ({ f, w, h, o = 1 }) => (
  <g opacity={o}>
    {new Array(70).fill(0).map((_, i) => (
      <circle key={i} cx={(random(`ex${i}`) - 0.5) * w} cy={(random(`ey${i}`) - 0.5) * h} r={2 + random(`er${i}`) * 4}
        fill={i % 5 ? cor.creme : cor.ouro} opacity={0.35 + 0.45 * Math.abs(Math.sin(f / 22 + i))} />
    ))}
  </g>
);

/** Mola em pé: base em y = 0, topo em y = -alt. */
export const Mola: React.FC<{ alt: number; raio: number; voltas?: number; l?: number; c?: string; sombra?: string; luz?: string }> = ({
  alt, raio, voltas = 4, l = 24, c = cor.vermelho, sombra = cor.vinho, luz = "#E0676B",
}) => {
  const passo = alt / voltas;
  const v = new Array(voltas).fill(0).map((_, i) => -i * passo - l * 0.4);
  return (
    <g>
      {v.map((y, i) => <Traco key={i} p={1} l={l * 0.8} c={sombra} d={`M ${raio} ${y - passo * 0.5} C ${raio * 0.4} ${y - passo * 0.62} ${-raio * 0.4} ${y - passo * 0.88} ${-raio} ${y - passo}`} />)}
      {v.map((y, i) => {
        const d = `M ${-raio} ${y} C ${-raio * 0.5} ${y + l * 0.5} ${raio * 0.5} ${y - passo * 0.3} ${raio} ${y - passo * 0.5}`;
        return <g key={i}><Traco p={1} l={l + 6} c={sombra} d={d} /><Traco p={1} l={l} c={c} d={d} /><g transform={`translate(0 ${-l * 0.2})`}><Traco p={1} l={l * 0.2} c={luz} d={d} /></g></g>;
      })}
    </g>
  );
};

/** Fogo de artifício: sobe como uma molinha e abre. */
export const Fogo: React.FC<{ f: number; t0: number; x: number; y: number; r: number; c: string; c2?: string; chao: number }> = ({ f, t0, x, y, r, c, c2 = cor.creme, chao }) => {
  const s = f - (t0 - 16), t = f - t0;
  if (s < 0 || t > 46) return null;
  if (t < 0) {
    const topo = mix(chao, y, 1 - (1 - s / 16) ** 2), n = 40;
    const d = new Array(n).fill(0).map((_, i) => `${x + Math.sin(i * 0.95) * 15} ${topo + i * 5 + Math.cos(i * 0.95) * 9}`);
    return <path d={`M ${d.join(" L ")}`} fill="none" stroke={c} strokeWidth={7} strokeLinecap="round" />;
  }
  const abre = 1 - Math.exp(-t / 7), some = vai(t, 14, 44);
  const cai = 0.09 * t * t;
  return (
    <g transform={`translate(${x} ${y + cai})`} strokeLinecap="round" fill="none">
      {new Array(16).fill(0).map((_, i) => {
        const a = (i / 16) * Math.PI * 2 + t0, R = r * abre * (i % 2 ? 0.68 : 1), r0 = R * mix(0.3, 1, some);
        const cc = i % 2 ? c2 : c;
        return (
          <g key={i} opacity={1 - vai(t, 34, 46)}>
            <line x1={Math.cos(a) * r0} y1={Math.sin(a) * r0} x2={Math.cos(a) * R} y2={Math.sin(a) * R} stroke={cc} strokeWidth={9 * (1 - some * 0.6)} />
            <circle cx={Math.cos(a) * R * 1.1} cy={Math.sin(a) * R * 1.1} r={8 * (1 - some * 0.7)} fill={cc} />
          </g>
        );
      })}
    </g>
  );
};

/** Carro conversível visto de frente, com os três bancos. Origem = chão, no centro. */
export const Carro: React.FC<{ f: number; placa: string; junta?: number; anda: number; farol?: number }> = ({ f, placa, junta = 0, anda, farol = 1 }) => {
  const treme = Math.sin(f * 1.1) * 3 * anda;
  const sobe = (i: number) => Math.sin(f / 7.5 * Math.PI + i * 1.3) * 5;
  return (
    <g>
      <ellipse cy={-4} rx={330} ry={24} fill="#000" opacity={0.28} />
      {[-1, 1].map((l) => <rect key={l} x={l * 236 - 46} y={-120} width={92} height={120} rx={24} fill="#15151D" />)}
      <g transform={`translate(0 ${treme})`}>
        {/* bancos */}
        {[-1, 1, 0].map((i) => (
          <g key={i} transform={`translate(${i * mix(158, 142, junta)} ${-196 + sobe(i)}) rotate(${-i * 9 * junta}) scale(${i ? 0.43 : 0.47})`}>
            {i === -1 ? <Banco estrutura pele={peles.creme} chapeu="festa" chapeuCor={cor.vermelho} chapeuY={-10} />
              : i === 0 ? <Banco pele={peles.creme} chapeu="festa" chapeuCor={cor.ouro} />
              : <Banco pele={peles.azul} chapeu="festa" chapeuCor={cor.verdeClaro} />}
          </g>
        ))}
        {/* para-brisa baixo */}
        <path d="M -244 -262 L -214 -372 Q 0 -396 214 -372 L 244 -262 Z" fill="#CFE3EE" opacity={0.26} />
        <path d="M -244 -262 L -214 -372 Q 0 -396 214 -372 L 244 -262" fill="none" stroke="#3B3330" strokeWidth={14} strokeLinejoin="round" strokeLinecap="round" />
        <path d="M -190 -290 L -160 -360 M -160 -290 L -136 -350" stroke="#fff" strokeOpacity={0.5} strokeWidth={9} strokeLinecap="round" />
        {[-1, 1].map((l) => <path key={l} d={`M ${l * 250} -270 L ${l * 304} -292 L ${l * 316} -252 L ${l * 262} -246 Z`} fill={cor.vermelho} stroke={cor.vermelho} strokeWidth={10} strokeLinejoin="round" />)}
        {/* lataria */}
        <path d="M -262 -272 Q 0 -308 262 -272 C 296 -240 306 -190 304 -130 C 304 -96 290 -78 262 -78 L -262 -78 C -290 -78 -304 -96 -304 -130 C -306 -190 -296 -240 -262 -272 Z" fill={cor.vermelho} />
        <path d="M -200 -268 Q 0 -294 200 -268 L 168 -196 Q 0 -210 -168 -196 Z" fill="#BF343A" />
        <rect x={-140} y={-178} width={280} height={52} rx={22} fill={cor.vinho} />
        {[-100, -60, -20, 20, 60, 100].map((x) => <path key={x} d={`M ${x} -170 V -134`} stroke="#B3BEC6" strokeWidth={9} strokeLinecap="round" />)}
        {[-1, 1].map((l) => (
          <g key={l} transform={`translate(${l * 222} -166)`}>
            <circle r={92} fill={cor.ouroClaro} opacity={0.22 * farol} />
            <circle r={46} fill="#DDE4E8" /><circle r={36} fill={cor.creme} /><circle r={20} fill={cor.ouroClaro} />
          </g>
        ))}
        <rect x={-318} y={-104} width={636} height={46} rx={23} fill="#B3BEC6" />
        <rect x={-306} y={-98} width={612} height={11} rx={5} fill="#EEF3F5" />
        <rect x={-88} y={-112} width={176} height={62} rx={10} fill={cor.creme} stroke="#3B3330" strokeWidth={5} />
        <text y={-64} textAnchor="middle" fontFamily={FONTE} fontSize={48} fill={noite.tinta}>{placa}</text>
      </g>
    </g>
  );
};

/** Estrada em perspectiva. `dist` anda para a frente, `curva` entorta (-1 a 1). */
export const Estrada: React.FC<{
  w: number; h: number; x: number; hz: number; dist: number; curva: number; larg: number;
  chao: string; morro: string; pista: string; faixa: string; copa: string; poste?: number;
}> = ({ w, h, x, hz, dist, curva, larg, chao, morro, pista, faixa, copa, poste = 0 }) => {
  const Y = (t: number) => hz + (h / 2 + 60 - hz) * t;
  const cx = (t: number) => x + curva * 620 * (1 - t) ** 2;
  const n = 36;
  const ts = new Array(n + 1).fill(0).map((_, i) => i / n);
  const lado = (s: number, a: number, b: number) => ts.map((t) => `${cx(t) + s * larg * (a * t + b * 0.01)} ${Y(t)}`);
  const tracos = new Array(16).fill(0).map((_, k) => k - (dist % 1) + 0.4).filter((z) => z > 0.3);
  const it = new Array(9).fill(0).map((_, k) => ({ z: (k + 1) * 1.5 - (dist % 1.5) - 0.7, id: Math.floor(dist / 1.5) + k })).filter((o) => o.z > 0.42).reverse();
  return (
    <g>
      <path d={`M ${-w / 2} ${hz + 10} ${new Array(13).fill(0).map((_, i) => { const px = -w / 2 - 100 + (i * (w + 200)) / 12; return `L ${px} ${hz - 46 - 60 * Math.abs(Math.sin(i * 1.9 + 1)) }`; }).join(" ")} L ${w / 2} ${hz + 10} Z`}
        fill={morro} stroke={morro} strokeWidth={70} strokeLinejoin="round" transform={`translate(${-curva * 60} 12)`} />
      <rect x={-w / 2} y={hz} width={w} height={h / 2 - hz} fill={chao} />
      <polygon points={[...lado(-1, 1, 1), ...lado(1, 1, 1).reverse()].join(" ")} fill={pista} />
      {[-1, 1].map((s) => (
        <polygon key={s} points={[...lado(s, 0.93, 1), ...lado(s, 0.88, 1).reverse()].join(" ")} fill={faixa} />
      ))}
      {tracos.map((z, i) => {
        const a = Math.min(1.1, 1 / z), b = 1 / (z + 0.5);
        const l = larg * 0.03;
        return <polygon key={i} fill={faixa} points={`${cx(b) - l * b},${Y(b)} ${cx(b) + l * b},${Y(b)} ${cx(a) + l * a},${Y(a)} ${cx(a) - l * a},${Y(a)}`} />;
      })}
      {it.map(({ z, id }) => {
        const t = 1 / z, s = id % 2 ? 1 : -1, e = t * (larg / 560);
        return (
          <g key={id} transform={`translate(${cx(t) + s * larg * 1.36 * t} ${Y(t)}) scale(${e})`} opacity={vai(t, 0.08, 0.14)}>
            {id % 4 < 2 ? (
              <><rect x={-13} y={-150} width={26} height={150} fill={cor.marrom} /><circle cy={-240} r={118} fill={copa} /><circle cx={-34} cy={-272} r={42} fill="#fff" opacity={0.1} /></>
            ) : (
              <>
                <path d={`M 0 0 V -400 Q 0 -450 ${-s * 60} -450 H ${-s * 110}`} fill="none" stroke="#5B6770" strokeWidth={16} strokeLinecap="round" />
                <circle cx={-s * 112} cy={-438} r={78} fill={cor.ouroClaro} opacity={0.28 * poste} /><circle cx={-s * 112} cy={-438} r={27} fill={cor.ouroClaro} />
              </>
            )}
          </g>
        );
      })}
    </g>
  );
};
