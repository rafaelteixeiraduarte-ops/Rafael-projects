import { AbsoluteFill, Audio, Easing, random, staticFile } from "remotion";
import { Tela, cor, mix, vai } from "../natal/pecas";
import { Fecho, Texto, useP, usaFonte } from "./base";

// Videogame: o banco corre pelos 12 meses, a mola lança para a fase 2027. 18 s, 120 bpm.
const FONTE = usaFonte("PressStart", "press-start-2p");
const PX = 12; // tamanho do pixel
const r = Math.round;

const PAL: Record<string, string> = { k: "#1B1730", r: "#C22A30", R: "#8C171F", c: "#FBF1DF", w: "#fff", o: "#EDB23E", O: "#B97814", s: "#AEB8C2", S: "#69727E", l: "#F0803C", g: "#3E9A5B", G: "#24693F" };
const BANCO = [
  "....kkkkkk....",
  "...krrrrrrk...",
  "...krwkrwkk...",
  "...krwkrwkk...",
  "...krrrrrrk...",
  "....kkkkkk....",
  ".....sk.sk....",
  "...kkkkkkkk...",
  "..krrrrrrrrk..",
  "..krRrrrrRrk..",
  "..krRccccRrk..",
  "..krRrrrrRrk..",
  "..krRrrrrRrk..",
  "..krRccccRrk..",
  "..kkkkkkkkkk..",
  ".krrrrrrrrrrk.",
  ".krrrrrrrrrrk.",
  ".kkkkkkkkkkkk.",
];
const PES = [["...kkk..kkk...", "...kkkk.kkkk.."], ["....kkkk......", "....kkkkk....."], ["..kkk....kkk..", "..kkkk...kkkk."]];
const ESTRELA = ["....k....", "...kok...", "kkkkokkkk", "kooowoook", ".kooooOk.", "..koooOk.", ".kooooOk.", ".kookkOk.", "..kk..kk."];
const CONE = ["....kk....", "...kllk...", "...kllk...", "..kccccK..", "..kllllk..", ".kllllllk.", ".kccccccK.", "kllllllllk", "kkkkkkkkkk"];
const CHAPEU = ["......c.......", ".....kok......", ".....kck......", "....kooOk.....", "....kccck.....", "...kooooOk...."];
const Sprite: React.FC<{ s: string[]; x: number; y: number }> = ({ s, x, y }) => ( // x = centro, y = pé
  <g transform={`translate(${r(x) - Math.floor(s[0].length / 2)} ${r(y) - s.length})`}>
    {s.flatMap((l, j) => {
      const o: React.ReactNode[] = [];
      for (let i = 0; i < l.length;) { let n = i; while (n < l.length && l[n] === l[i]) n++; if (l[i] !== ".") o.push(<rect key={j + "-" + i} x={i} y={j} width={n - i + 0.03} height={1.03} fill={PAL[l[i].replace("K", "k")] ?? PAL.k} />); i = n; }
      return o;
    })}
  </g>
);

const MolaPx: React.FC<{ x: number; y: number; a: number }> = ({ x, y, a }) => ( // a = altura em pixels
  <g transform={`translate(${r(x)} ${r(y)})`} fill={PAL.r}>
    <rect x={-9} y={-2} width={18} height={2} fill={PAL.k} />
    {[1, 2, 3].map((i) => <g key={i}><rect x={-7} y={-2 - r((a * i) / 4)} width={14} height={1.6} fill={i % 2 ? PAL.r : PAL.R} /><rect x={i % 2 ? 6 : -8} y={-2 - r((a * i) / 4)} width={2} height={Math.max(1, r(a / 4))} fill={PAL.R} /></g>)}
    <rect x={-10} y={-4 - r(a)} width={20} height={3} fill={PAL.k} /><rect x={-9} y={-3.5 - r(a)} width={18} height={1.6} fill={PAL.o} />
  </g>
);

const Chao: React.FC<{ y: number; W: number; H: number; d: number; ano: number }> = ({ y, W, H, d, ano }) => (
  <g>
    <rect x={-W / 2 - 1} y={y} width={W + 2} height={H} fill={ano ? "#5A3F8F" : "#A65B34"} />
    <rect x={-W / 2 - 1} y={y} width={W + 2} height={4} fill={ano ? "#EDB23E" : PAL.g} /><rect x={-W / 2 - 1} y={y + 4} width={W + 2} height={1} fill={ano ? PAL.O : PAL.G} />
    {new Array(Math.ceil(W / 16) + 2).fill(0).flatMap((_, i) => [0, 1, 2, 3, 4].map((j) => <rect key={i + "-" + j} x={r(-W / 2 + i * 16 - (d % 16) + (j % 2) * 8)} y={y + 9 + j * 8} width={7} height={2} fill={ano ? "#472F78" : "#7E4023"} />))}
  </g>
);

export const Jogo: React.FC = () => {
  const p = useP(), { f, w, h, V } = p;
  const W = w / PX, H = h / PX, ch = V ? 44 : 26, xj = V ? -16 : -34, vel = 1.2;
  const t = (i: number) => 60 + i * 15; // batida em que o item i passa pelo jogador
  const parado = f >= 246, d = Math.min(f, 246) * vel;
  let alt = 0;
  for (let i = 1; i < 12; i += 2) { const q = (f - t(i)) / 13; if (Math.abs(q) < 1) alt = 30 * (1 - q * q); }
  // mola: comprime e lança
  const xm = xj + (250 - Math.min(f, 246)) * vel - 4 * vel;
  const cai = vai(f, 238, 252, Easing.linear);
  if (f >= 238 && f < 252) alt = 12 + Math.sin(cai * Math.PI) * 24;
  const comp = f < 252 ? 1 : f < 264 ? 1 - 0.75 * Math.sin(vai(f, 252, 264, Easing.linear) * Math.PI * 0.5) : 1.6;
  if (f >= 252 && f < 264) alt = 12 * comp + 1;
  const voo = vai(f, 264, 290, Easing.in(Easing.quad));
  if (f >= 264) alt = 14 + voo * H * 1.2;
  const pego = Math.max(0, Math.min(12, Math.floor((f - 60) / 15) + 1));
  const cam = vai(f, 268, 296, Easing.in(Easing.cubic)) * H; // câmera sobe
  const noite = f >= 296, fase2 = f >= 372;
  const y2 = V ? 40 : 24, desce = vai(f, 372, 387, Easing.in(Easing.quad)), quique = f >= 387 ? Math.abs(Math.sin(((f - 387) / 15) * Math.PI)) * 9 : 0;
  const S = "8px 8px 0 #1B1730";
  const tm = V ? 58 : 64;
  return (
    <AbsoluteFill style={{ background: noite ? "#3A2F73" : "#86CFE6", imageRendering: "pixelated" }}>
      <Audio src={staticFile("anonovo-jogo.wav")} />
      <Tela w={w} h={h}>
        <g transform={`scale(${PX})`} shapeRendering="crispEdges">
          {!noite && <g transform={`translate(0 ${r(cam)})`}>
            <rect x={-W / 2} y={-H * 1.5} width={W} height={H} fill="#3A2F73" />
            {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={-W / 2} y={-H / 2 - 4 - i * 9} width={W} height={3 + i * 1.6} fill="#3A2F73" />)}
            {/* nuvens */}
            {[0, 1, 2, 3].map((i) => { const x = r((((i * 47 - d * 0.18) % (W + 50)) + W + 50) % (W + 50) - W / 2 - 25), y = r(-H * 0.24 + (i % 3) * (V ? 14 : 7)); return <g key={i} fill="#fff"><rect x={x} y={y} width={24} height={5} /><rect x={x + 5} y={y - 4} width={12} height={4} /><rect x={x - 3} y={y + 2} width={30} height={3} /></g>; })}
            {/* morros em degraus */}
            {[0, 1, 2, 3, 4].map((i) => { const x = r((((i * 44 - d * 0.4) % (W + 70)) + W + 70) % (W + 70) - W / 2 - 35); return <g key={i} fill="#5FB57A">{[0, 1, 2, 3, 4, 5].map((j) => <rect key={j} x={x - 26 + j * 4} y={ch - (j + 1) * 4} width={52 - j * 8} height={4.1} />)}</g>; })}
            <Chao y={ch} W={W} H={H} d={d} ano={0} />
            {new Array(12).fill(0).map((_, i) => {
              const x = xj + (t(i) - Math.min(f, 246)) * vel, alto = i % 2 === 1, foi = f - t(i);
              return x < W / 2 + 12 && x > -W / 2 - 12 && <g key={i}>
                {alto && <Sprite s={CONE} x={x} y={ch} />}
                {foi < 0 ? <Sprite s={ESTRELA} x={x} y={ch - (alto ? 38 : 8) + r(Math.sin(f / 5 + i))} /> : foi < 10 && [0, 1, 2, 3].map((k) => <rect key={k} x={r(xj + Math.cos(k * 1.57 + 0.8) * foi * 1.6)} y={r(ch - (alto ? 44 : 12) + Math.sin(k * 1.57 + 0.8) * foi * 1.6)} width={2} height={2} fill="#fff" />)}
              </g>;
            })}
            {f > 170 && <MolaPx x={xm} y={ch} a={9 * comp} />}
            {f < 292 && <><Sprite s={BANCO} x={xj} y={ch - 2 - alt} /><Sprite s={alt > 0 ? PES[2] : parado ? PES[0] : PES[Math.floor(f / 4) % 2]} x={xj} y={ch - alt} /></>}
          </g>}
          {noite && <>
            {new Array(50).fill(0).map((_, i) => <rect key={i} x={r((random("jx" + i) - 0.5) * W)} y={r((random("jy" + i) - 0.5) * H)} width={1} height={1} fill={i % 4 ? "#fff" : PAL.o} opacity={Math.floor(f / 8 + i) % 5 ? 0.9 : 0.25} />)}
            {fase2 && <>
              {[[387, V ? -0.3 : -0.4, V ? -0.28 : -0.08, PAL.o], [402, V ? 0.3 : 0.44, V ? -0.33 : 0.02, "#7FD0E8"], [417, V ? 0.02 : -0.27, V ? -0.4 : 0, "#F0666B"], [432, V ? -0.33 : 0.1, V ? -0.36 : -0.04, "#fff"]].map(([t0, x, y, c], i) => { const q = f - Number(t0); return q > 0 && q < 26 && <g key={i} transform={`translate(${r(Number(x) * W)} ${r(Number(y) * H)})`} fill={String(c)}>{new Array(16).fill(0).map((_, k) => { const R = Math.min(q, 14) * (k % 2 ? 1 : 0.6), a = (k * Math.PI) / 8; return <rect key={k} x={r(Math.cos(a) * R)} y={r(Math.sin(a) * R + q * q * 0.01)} width={q > 18 ? 1 : 2} height={q > 18 ? 1 : 2} />; })}</g>; })}
              <Chao y={y2} W={W} H={H} d={0} ano={1} />
              <g transform={`translate(${V ? 19 : 34} ${y2})`}><rect x={0} y={-40} width={2} height={40} fill="#fff" /><rect x={2} y={-40 + r(26 * (1 - vai(f, 388, 402, Easing.linear)))} width={20} height={12} fill={PAL.r} /><text x={12} y={-31.5 + r(26 * (1 - vai(f, 388, 402, Easing.linear)))} textAnchor="middle" fontFamily={FONTE} fontSize={4.4} fill="#fff">2027</text></g>
              {(() => { const y = r(mix(-H, y2, desce) - quique); return <><Sprite s={BANCO} x={V ? -12 : -14} y={y - 2} /><Sprite s={PES[quique > 2 || desce < 1 ? 2 : 0]} x={V ? -12 : -14} y={y} /><Sprite s={CHAPEU} x={V ? -12 : -14} y={y - 20} /></>; })()}
            </>}
          </>}
        </g>
      </Tela>
      {/* placar */}
      {f < 270 && <div style={{ position: "absolute", left: V ? 70 : 90, right: V ? 70 : 90, top: V ? 150 : 60, display: "flex", justifyContent: "space-between", fontFamily: FONTE, fontSize: V ? 44 : 46, color: "#fff", textShadow: "6px 6px 0 #1B1730" }}>
        <span>FASE 2026</span><span>{String(pego).padStart(2, "0")}/12</span>
      </div>}
      {f < 48 && Math.floor(f / 8) % 4 !== 3 && <Texto {...p} modo="digita" fonte={FONTE} ini={0} y={V ? -330 : -200} altura={1.5} sombra={S} linhas={[{ t: "APERTE", tam: V ? 96 : 92, c: "#fff" }, { t: "START", tam: V ? 96 : 92, c: "#FFD75E" }]} />}
      <Texto {...p} modo="digita" fonte={FONTE} ini={66} fim={236} y={V ? -480 : -365} altura={1.5} sombra="6px 6px 0 #1B1730" linhas={V ? [{ t: "12 MESES,", tam: 72, c: "#fff" }, { t: "12 CONQUISTAS", tam: 72, c: "#fff" }] : [{ t: "12 MESES, 12 CONQUISTAS", tam: 58, c: "#fff" }]} />
      <Texto {...p} modo="digita" fonte={FONTE} ini={300} fim={370} y={0} altura={1.7} sombra={S} linhas={[{ t: "FASE 2026", tam: V ? 96 : 104, c: "#fff" }, { t: "COMPLETA!", tam: V ? 96 : 104, c: "#FFD75E" }, { t: "TIME UNIDO", tam: tm, c: "#9FE0B4" }, { t: "+ 2027", tam: tm, c: "#9FE0B4" }]} />
      <Texto {...p} modo="digita" fonte={FONTE} ini={390} y={V ? -330 : -300} altura={1.45} sombra={S} linhas={V ? [{ t: "FELIZ", tam: 118, c: "#fff" }, { t: "2027!", tam: 168, c: "#FFD75E" }] : [{ t: "FELIZ 2027!", tam: 124, c: "#FFD75E" }]} />
      <Fecho {...p} ini={450} fundo={cor.creme} atras={<g shapeRendering="crispEdges" fill={cor.vermelho}>{new Array(Math.ceil(w / 48)).fill(0).flatMap((_, i) => [0, 1].map((j) => (i + j) % 2 === 0 && <g key={i + "-" + j}><rect x={-w / 2 + i * 48} y={h / 2 - 96 + j * 48} width={48} height={48} /><rect x={-w / 2 + i * 48} y={-h / 2 + j * 48} width={48} height={48} /></g>))}</g>}>
        <Texto {...p} modo="digita" fonte={FONTE} ini={486} y={150} altura={1.6} linhas={V ? [{ t: "MELHOR NO MODO", tam: 54, c: "#3B2C63" }, { t: "MULTIJOGADOR", tam: 54, c: "#3B2C63" }] : [{ t: "MELHOR NO MODO MULTIJOGADOR", tam: 50, c: "#3B2C63" }]} />
      </Fecho>
    </AbsoluteFill>
  );
};
