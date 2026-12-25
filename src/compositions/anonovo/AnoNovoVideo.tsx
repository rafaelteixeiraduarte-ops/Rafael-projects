import { AbsoluteFill, Audio, Easing, continueRender, delayRender, interpolate, interpolateColors, random, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Estrela, Tela, Titulo, batida, clamp, cor, mix, mola, vai } from "../natal/pecas";
import { LogoMola } from "../natal/LogoMola";
import { Carro, Estrada, Estrelas, FONTE, Fogo, Mola, noite } from "./pecas";

// Vídeo de Ano Novo da Tachi-S: 30 s, 120 bpm (1 compasso = 60 quadros).
//   0-120  "2026", com o 6 em cima da mola     120-360  a viagem do ano, de carro
// 360-540  contagem: cada número aperta a mola  540-660  a mola solta e lança o 7
// 660-900  logo e a estrada nova, já de dia

if (typeof document !== "undefined") {
  const espera = delayRender("fonte Shrikhand");
  new FontFace(FONTE, `url(${staticFile("fontes/shrikhand.woff2")})`).load()
    .then((ft) => { (document.fonts as unknown as { add: (x: FontFace) => void }).add(ft); continueRender(espera); });
}

type P = { f: number; w: number; h: number; V: boolean };
const suave = Easing.inOut(Easing.cubic);

// ---------- O número do ano ----------
const medidas = (V: boolean) => (V ? { tam: 366, passo: 238, y: -30 } : { tam: 480, passo: 312, y: 90 });
const Digito: React.FC<{ d: string; x: number; y: number; tam: number; c: string; sx?: number; sy?: number; giro?: number }> = ({ d, x, y, tam, c, sx = 1, sy = 1, giro = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${giro}) scale(${sx} ${sy})`}>
    <text textAnchor="middle" fontFamily={FONTE} fontSize={tam} fill={c}>{d}</text>
  </g>
);
const quica = (f: number, t: number, k = 0.22) => (f < t ? 0 : Math.exp(-(f - t) / 6) * Math.cos((f - t) / 2.5) * k);
const altMola = (V: boolean) => (V ? 130 : 130);

const CenaAno: React.FC<P> = ({ f, w, h, V }) => {
  const { tam, passo, y } = medidas(V);
  const zoom = Math.exp(vai(f, 98, 122, Easing.in(Easing.quad)) * 3.6);
  const ox = -0.5 * passo, oy = y - tam * 0.345;
  const cs = [cor.creme, cor.ouro, cor.creme, cor.vermelho];
  return (
    <AbsoluteFill style={{ background: noite.fundo }}>
      <Tela w={w} h={h}>
        <circle r={(V ? 620 : 760) * mola(f, -10, 16)} cy={y - 100} fill={noite.claro} />
        <Estrelas f={f} w={w} h={h} />
        <g transform={`translate(${ox * (1 - vai(f, 98, 118))} ${oy * (1 - vai(f, 98, 118))}) scale(${zoom}) translate(${-ox} ${-oy})`}>
          {["2", "0", "2", "6"].map((d, i) => {
            const t = 6 + i * 15;
            const cai = interpolate(f, [t - 11, t], [-1500, 0], { ...clamp, easing: Easing.in(Easing.quad) });
            const q = quica(f, t);
            const x = (i - 1.5) * passo;
            const m = i === 3 ? Math.max(24, altMola(V) + (f < t ? 0 : -Math.exp(-(f - t) / 14) * Math.cos((f - t) / 3.2) * 90) + Math.sin(f / 7.5 * Math.PI) * 7) : 0;
            return (
              <g key={i}>
                {i === 3 && <g transform={`translate(${x} ${y + 12})`} opacity={vai(f, 30, 38)}><Mola alt={m} raio={passo * 0.34} /></g>}
                <Digito d={d} x={x} y={y - m + cai} tam={tam} c={cs[i]} sx={1 + q} sy={1 - q} />
              </g>
            );
          })}
        </g>
      </Tela>
      <Titulo fonte={FONTE} espaco="0.3em" f={f} ini={62} fim={98} x={0} y={V ? 260 : 330} w={w} h={h}
        linhas={V ? [{ t: "foi uma", tam: 100, c: cor.creme }, { t: "bela viagem", tam: 122, c: cor.ouro }] : [{ t: "foi uma bela viagem", tam: 116, c: cor.creme }]} />
    </AbsoluteFill>
  );
};

// ---------- A viagem ----------
const arte = (V: boolean) => (V ? { x: 0, chao: 620, hz: 30, s: 1.32, larg: 760 } : { x: 420, chao: 450, hz: -10, s: 1.12, larg: 760 });
const velocidade = (f: number) => 0.1 * (1 - vai(f, 184, 200, Easing.out(Easing.quad)) + vai(f, 216, 236));
const distancia = (f: number) => { let d = 0; for (let i = 100; i < f; i++) d += velocidade(i); return d; };

const CenaViagem: React.FC<P> = ({ f, w, h, V }) => {
  const a = arte(V);
  const curva = Math.sin(vai(f, 124, 186, Easing.linear) * Math.PI * 2);
  const v = velocidade(f) / 0.1;
  const t4 = [120, 200, 262, 310];
  const mudar = (c: string[]) => interpolateColors(f, t4, c);
  const ceu = mudar([noite.fundo, "#4A1735", "#B8443A", cor.ouro]);
  const junta = vai(f, 302, 318, Easing.out(Easing.back(2)));
  const freio = f > 184 ? Math.exp(-(f - 184) / 14) * Math.sin((f - 184) / 4) * 0.07 : 0;
  const sinal = mola(f, 180, 11) * (1 - vai(f, 226, 240, Easing.in(Easing.cubic)));
  const verde = f >= 216;
  const tx = V ? 0 : -440, ty = V ? -590 : -260;
  const T = (t: string, t2: string, ini: number, fim: number, c1: string, c2: string, x2 = false) => (
    <Titulo fonte={FONTE} espaco="0.3em" f={f} ini={ini} fim={fim} x={tx} y={ty} w={w} h={h}
      linhas={[{ t, tam: V ? 122 : 108, c: c1 }, { t: t2, tam: V ? (x2 ? 170 : 172) : (x2 ? 152 : 152), c: c2 }]} />
  );
  return (
    <AbsoluteFill style={{ background: ceu }}>
      <Tela w={w} h={h}>
        <Estrelas f={f} w={w} h={h} o={1 - vai(f, 200, 262)} />
        <circle cx={a.x} cy={mix(a.hz + 380, a.hz - 110, vai(f, 226, 300, Easing.out(Easing.cubic)))} r={V ? 330 : 290} fill={cor.ouroClaro} />
        <Estrada w={w} h={h} x={a.x} hz={a.hz} dist={distancia(f)} curva={curva} larg={a.larg} pista={noite.estrada} faixa={cor.creme}
          chao={mudar(["#1B2450", "#3B1838", "#8A3034", "#C9822F"])} morro={mudar([noite.claro, "#5E2142", "#8A3034", "#D9962F"])}
          copa={mudar(["#22407A", "#5B2A5A", "#6E2B33", cor.verdeClaro])} poste={1 - vai(f, 240, 300)} />
        <g transform={`translate(${a.x - curva * 70} ${a.chao}) rotate(${curva * 3.5}) scale(${a.s * (1 + freio)} ${a.s * (1 - freio)})`}>
          <Carro f={f} placa="2026" anda={v} junta={junta} farol={1 - vai(f, 240, 300) * 0.7} />
        </g>
        {/* semáforo */}
        {sinal > 0.001 && (
          <g transform={`translate(${a.x + (V ? 440 : 390)} ${-h / 2 + (V ? 800 : 230) - (1 - sinal) * (V ? 1100 : 700)}) scale(${V ? 1.15 : 0.95})`}>
            <rect x={-8} y={-1200} width={16} height={1100} fill="#2A2F45" />
            <rect x={-62} y={-130} width={124} height={300} rx={36} fill="#1B1F33" />
            {[["#E5484D", !verde], [cor.ouro, false], ["#42B883", verde]].map(([c, on], i) => (
              <g key={i} transform={`translate(0 ${-72 + i * 92})`}>
                {on && <circle r={64} fill={String(c)} opacity={0.3} />}
                <circle r={36} fill={on ? String(c) : "#39405E"} />
              </g>
            ))}
          </g>
        )}
        {f > 316 && (
          <g transform={`translate(${a.x} ${a.chao - 660 * a.s - Math.sin(f / 8) * 6}) scale(${mola(f, 318, 8, 180) * (1 + batida(f) * 0.12)})`}>
            <path d="M 0 48 C -78 -4 -60 -64 -26 -60 C -10 -58 0 -44 0 -34 C 0 -44 10 -58 26 -60 C 60 -64 78 -4 0 48 Z" fill={cor.vermelho} />
          </g>
        )}
      </Tela>
      {T("Cada", "curva,", 124, 176, cor.creme, cor.ouro)}
      {T("cada", "parada,", 184, 236, cor.creme, cor.ouro)}
      {T("cada", "chegada,", 243, 294, cor.creme, cor.ouroClaro)}
      {T("a gente fez", "juntos.", 302, 999, noite.tinta, cor.vermelho)}
    </AbsoluteFill>
  );
};

// ---------- Contagem regressiva ----------
const CORES = [[cor.vermelho, cor.creme], [cor.ouro, noite.tinta], [cor.creme, cor.vermelho], [noite.fundo, cor.ouro], [cor.vermelho, cor.creme]] as const;
const CenaContagem: React.FC<P> = ({ f, w, h, V }) => {
  const n = Math.floor((f - 390) / 30); // 0 = "5" ... 4 = "1"
  const chao = V ? 640 : 480;
  const cheia = V ? 470 : 330;
  const alt = (k: number) => cheia * (1 - 0.17 * k);
  const t = f - 390 - n * 30;
  const m = f < 390 ? cheia * mola(f, 362, 12) : Math.max(40, mix(alt(n), alt(n + 1), 1 - Math.exp(-t / 3)) - Math.exp(-t / 6) * Math.cos(t / 2.4) * 46);
  const fundo = (k: number) => (k < 0 ? noite.fundo : CORES[k][0]);
  const tam = V ? 860 : 640;
  const anel = chao - Math.max(20, m) - (V ? 40 : 34) - tam * 0.35; // o anel acompanha o número
  const treme = vai(f, 480, 540, Easing.in(Easing.quad)) * 12;
  const qx = Math.sin(f * 2.3) * treme, qy = Math.cos(f * 2.9) * treme;
  const abre = f < 390 ? 1 : vai(t, 0, 8, Easing.out(Easing.cubic));
  const meio = V ? -130 : -110;
  const escuro = n === 0 || n === 4 || n === 3 || f < 390;
  return (
    <AbsoluteFill style={{ background: fundo(n - 1) }}>
      <AbsoluteFill style={{ background: fundo(n), clipPath: `circle(${abre * Math.hypot(w, h)}px at ${w / 2}px ${h / 2 + meio}px)` }} />
      <Tela w={w} h={h}>
        <g transform={`translate(${qx} ${qy})`}>
          {f >= 390 && [0, 1].map((k) => (
            <circle key={k} cy={anel} r={V ? 455 - k * 44 : 330 - k * 34} fill="none" stroke={CORES[n][1]} strokeOpacity={k ? 0.18 : 0.32} strokeWidth={k ? 10 : 20} strokeLinecap="round"
              pathLength={1} strokeDasharray={`${Math.max(0.001, 1 - t / 30)} 2`} transform={`rotate(-90 0 ${anel})`} />
          ))}
          <g transform={`translate(0 ${chao})`}>
            <Mola alt={Math.max(20, m)} raio={V ? 180 : 150} l={V ? 46 : 38} voltas={5}
              c={escuro && n !== 3 && f >= 390 ? cor.ouro : cor.vermelho} sombra={escuro && n !== 3 && f >= 390 ? "#8A5A12" : cor.vinho} luz={escuro && n !== 3 && f >= 390 ? "#FFE9B0" : "#E0676B"} />
            <rect x={-240} y={0} width={480} height={26} rx={13} fill={n >= 0 && !escuro ? noite.tinta : "#0A0E20"} />
          </g>
          {f >= 384 && n >= 0 && (
            <Digito d={String(5 - n)} x={0} y={chao - m - (V ? 40 : 34) - (1 - vai(t, 0, 3, Easing.linear)) * 260} tam={tam} c={CORES[n][1]} sx={1 + quica(t, 2, 0.16)} sy={1 - quica(t, 2, 0.16)} />
          )}
        </g>
      </Tela>
      {f < 392 && <Titulo fonte={FONTE} espaco="0.3em" f={f} ini={362} fim={376} x={0} y={V ? -260 : -170} w={w} h={h} passo={0.8} linhas={[{ t: "Prepara...", tam: 160, c: cor.creme }]} />}
    </AbsoluteFill>
  );
};

// ---------- 2027 ----------
const FOGOS: [number, number, number, number, number][] = [ // t0, x, y, raio, cor
  [556, 0.0, -0.36, 1.25, 0], [570, -0.32, -0.3, 0.9, 1], [585, 0.33, -0.33, 1, 2], [600, -0.2, -0.4, 0.8, 0], [612, 0.4, -0.27, 0.7, 1], [628, -0.4, -0.27, 0.8, 2], [642, 0.1, -0.4, 0.9, 1],
];
const CenaVirada: React.FC<P> = ({ f, w, h, V }) => {
  const { tam, passo, y } = medidas(V);
  const t = f - 540;
  const pousa = 555;
  const m = f < pousa
    ? altMola(V) * (t < 2 ? 0.25 : 1 + Math.exp(-(t - 2) / 7) * Math.cos((t - 2) / 2.4) * 1.3)
    : Math.max(24, altMola(V) - Math.exp(-(f - pousa) / 14) * Math.cos((f - pousa) / 3.2) * 95 + Math.sin(f / 7.5 * Math.PI) * 7);
  const cs = [cor.creme, cor.ouro, cor.creme];
  const pal = [cor.ouro, "#E5484D", "#7FA6F8"];
  const x4 = 1.5 * passo;
  const chama = Math.exp(-t / 5);
  const cai = interpolate(f, [pousa - 8, pousa], [-1500, 0], { ...clamp, easing: Easing.in(Easing.quad) });
  const q = quica(f, pousa);
  return (
    <AbsoluteFill style={{ background: noite.fundo }}>
      <Tela w={w} h={h}>
        <circle r={(V ? 620 : 760)} cy={y - 100} fill={noite.claro} />
        <Estrelas f={f} w={w} h={h} />
        {FOGOS.map(([t0, x, yy, r, c], i) => <Fogo key={i} f={f} t0={t0} x={x * w} y={yy * h} r={r * (V ? 330 : 290)} c={pal[c]} chao={h / 2} />)}
        {["2", "0", "2"].map((d, i) => {
          const pulo = f > pousa ? Math.abs(Math.sin(((f - pousa) / 15) * Math.PI)) * 26 * Math.exp(-Math.max(0, f - pousa - 8 * i) / 60) : 0;
          return <Digito key={i} d={d} x={(i - 1.5) * passo} y={y - pulo} tam={tam} c={cs[i]} sx={1 + chama * 0.12} sy={1 - chama * 0.12} />;
        })}
        <g transform={`translate(${x4} ${y + 12})`}><Mola alt={m} raio={passo * 0.34} /></g>
        {t < 16 && <Digito d="6" x={x4 + t * 6} y={y - altMola(V) - t * 105} tam={tam} c={cor.vermelho} giro={t * 16} />}
        {f >= pousa - 8 && <Digito d="7" x={x4} y={y - m + cai} tam={tam} c={cor.ouro} sx={1 + q} sy={1 - q} />}
        {/* confete */}
        {f >= pousa && new Array(120).fill(0).map((_, i) => {
          const s = f - pousa, ang = -Math.PI / 2 + (random(`ca${i}`) - 0.5) * 2.8, v = 26 + random(`cv${i}`) * 60;
          const freio = (1 - Math.exp(-s * 0.06)) / 0.06;
          const px = x4 + Math.cos(ang) * v * freio + Math.sin(s / 8 + i) * 14 - (x4 * vai(s, 0, 30)), py = y - 200 + Math.sin(ang) * v * freio + 0.15 * s * s;
          const c = [cor.ouro, cor.creme, "#E5484D", "#7FA6F8"][i % 4];
          return <g key={i} transform={`translate(${px} ${py}) rotate(${s * (6 + (i % 13)) + i * 40}) scale(1 ${Math.cos(s / 5 + i)})`}>{i % 6 ? <rect x={-15} y={-7} width={30} height={14} rx={3} fill={c} /> : <Estrela r={16} c={c} />}</g>;
        })}
      </Tela>
      <Titulo fonte={FONTE} espaco="0.3em" f={f} ini={566} x={0} y={V ? 280 : 340} w={w} h={h} passo={1.4}
        linhas={V ? [{ t: "Feliz", tam: 176, c: cor.creme }, { t: "Ano Novo!", tam: 148, c: cor.ouro }] : [{ t: "Feliz Ano Novo!", tam: 176, c: cor.creme }]} />
      <AbsoluteFill style={{ background: cor.creme, opacity: interpolate(f, [540, 541, 549], [1, 0.9, 0], clamp) }} />
    </AbsoluteFill>
  );
};

// ---------- Logo e estrada nova ----------
const CenaFinal: React.FC<P> = ({ f, w, h, V }) => {
  const a = arte(V);
  const anda = vai(f, 712, 736, suave);
  const lx = mix(0, V ? 0 : -430, anda), ly = mix(-40, V ? -180 : -14, anda), lw = mix(V ? 900 : 1150, V ? 740 : 600, anda);
  const entra = vai(f, 716, 746, Easing.out(Easing.cubic));
  const hz = V ? 170 : 205;
  const pal = [cor.ouro, cor.vermelho, "#3D55A3"];
  const FG: [number, number, number, number, number][] = V
    ? [[750, -0.36, 0, 0.55, 0], [780, 0.37, -0.01, 0.55, 2], [810, -0.38, 0.02, 0.5, 1], [842, 0.38, 0, 0.6, 0], [852, -0.36, -0.01, 0.6, 1], [866, 0.34, 0.03, 0.5, 2]]
    : [[750, 0.1, -0.3, 0.7, 0], [780, 0.4, -0.3, 0.8, 2], [810, 0.24, -0.36, 0.6, 1], [842, 0.12, -0.3, 0.8, 0], [852, 0.38, -0.32, 0.8, 1], [866, 0.25, -0.36, 0.7, 2]];
  return (
    <AbsoluteFill style={{ background: cor.creme }}>
      <Tela w={w} h={h}>
        <circle cx={lx} cy={ly} r={(V ? 640 : 800) * mola(f, 660, 16)} fill="#FFF9EE" />
        <g transform={`translate(0 ${(1 - entra) * (h / 2 - hz + 520)})`}>
          <circle cx={a.x} cy={hz - 60} r={V ? 300 : 290} fill="#F3D592" />
          <Estrada w={w} h={h} x={a.x} hz={hz} dist={distancia(240) + (f - 700) * 0.1} curva={Math.sin((f - 716) / 40) * 0.25 * (1 - vai(f, 800, 860))} larg={a.larg * 0.9}
            pista="#2B2F4C" faixa={cor.creme} chao={cor.verdeClaro} morro="#4F9A7C" copa={cor.verde} />
        </g>
        {FG.map(([t0, x, y, r, c], i) => <Fogo key={i} f={f} t0={t0} x={x * w} y={y * h} r={r * 210} c={pal[c]} c2={cor.ouro} chao={hz} />)}
        <g transform={`translate(${a.x} ${(V ? 700 : 470) + (1 - vai(f, 726, 752, Easing.out(Easing.back(1.2)))) * 1000}) scale(${V ? 1.16 : 1.05})`}>
          <Carro f={f} placa="2027" anda={0.8} junta={vai(f, 780, 796, Easing.out(Easing.back(2)))} farol={0.3} />
        </g>
        <g transform={`translate(${lx} ${ly})`}><LogoMola f={f} ini={664} largura={lw} /></g>
      </Tela>
      <Titulo fonte={FONTE} espaco="0.3em" f={f} ini={732} x={V ? 0 : -430} y={V ? -575 : -315} w={w} h={h} passo={1.5}
        linhas={[{ t: "Seguimos", tam: V ? 138 : 104, c: noite.tinta }, { t: "juntos", tam: V ? 188 : 136, c: cor.vermelho }, { t: "em 2027!", tam: V ? 128 : 96, c: noite.tinta }]} />
    </AbsoluteFill>
  );
};

export const AnoNovoVideo: React.FC = () => {
  const f = useCurrentFrame();
  const { width: w, height: h } = useVideoConfig();
  const V = h > w;
  const p = { f, w, h, V };
  const { tam, passo, y } = medidas(V);
  const diag = Math.hypot(w, h);
  // a câmera entra pelo buraco do "0"
  const z = Math.exp(vai(f, 98, 122, Easing.in(Easing.quad)) * 3.6), c = 1 - vai(f, 98, 118);
  const furo = `polygon(${new Array(48).fill(0).map((_, i) => {
    const g = (i / 48) * Math.PI * 2, px = Math.cos(g) * tam * 0.062 * z, py = Math.sin(g) * tam * 0.225 * z, q = 0.24; // q = inclinação do "0"
    return `${w / 2 - 0.5 * passo * c + px * Math.cos(q) - py * Math.sin(q)}px ${h / 2 + (y - tam * 0.345) * c + px * Math.sin(q) + py * Math.cos(q)}px`;
  }).join(",")})`;
  const contagem = vai(f, 354, 366, Easing.inOut(Easing.quad));
  const fim = vai(f, 656, 672, Easing.inOut(Easing.quad));
  return (
    <AbsoluteFill style={{ background: noite.fundo }}>
      <Audio src={staticFile("anonovo-trilha.wav")} />
      {f < 124 && <CenaAno {...p} />}
      {f >= 98 && f < 368 && <AbsoluteFill style={{ clipPath: f < 124 ? furo : undefined }}><CenaViagem {...p} /></AbsoluteFill>}
      {f >= 354 && f < 540 && <AbsoluteFill style={{ clipPath: f < 368 ? `circle(${contagem * diag}px at 50% ${h * 0.62}px)` : undefined }}><CenaContagem {...p} /></AbsoluteFill>}
      {f >= 540 && f < 674 && <CenaVirada {...p} />}
      {f >= 656 && <AbsoluteFill style={{ clipPath: f < 674 ? `circle(${fim * diag}px at ${w / 2 + 1.5 * passo * (1 - fim)}px ${h / 2 + y - 60}px)` : undefined }}><CenaFinal {...p} /></AbsoluteFill>}
    </AbsoluteFill>
  );
};
