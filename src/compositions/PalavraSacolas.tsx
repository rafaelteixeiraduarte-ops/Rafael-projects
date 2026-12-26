import { ComponentProps } from "react";
import { useCurrentFrame } from "remotion";
import { calma, passos } from "./BonecoPalavra";
import { Brilho, Ceu, Ele, Moldura, vai } from "./MolduraPalavra";
import { mistura } from "./PersonagemPalavra";

// Gálatas 6:2: uma senhora sobe a escada com sacolas pesadas. Ele vinha com pressa, mas
// para, pega as sacolas, e os dois chegam juntos em cima.

const CHAO = 1600;
const DX = 50;
const DY = 27;
const INC = DY / DX;
const TOPO = 1000;
const ALTO = -INC * TOPO;
const chao = (x: number) => (x < 0 ? 0 : x < TOPO ? -INC * x : ALTO);
const ladeira = (x: number) => vai(x, [0, 40, TOPO - 20, TOPO + 30], [0, 1, 1, 0]) * INC;
const DEGRAUS = Array.from({ length: TOPO / DX }, (_, i) => `V ${-DY * (i + 1)} H ${DX * (i + 1)}`).join(" ");

const Sacola: React.FC<{ x: number; y: number; cor: string; f: number; s?: number }> = ({ x, y, cor, f, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${Math.sin(f / 9 + x / 60) * 4}) scale(${s})`}>
    <path d="M -34 62 L -30 22 Q -26 0 0 -4 Q 26 0 30 22 L 34 62 Z" fill="none" stroke={cor} strokeWidth={8} />
    <circle cx={-20} cy={34} r={19} fill="#ff6b4a" /><circle cx={14} cy={30} r={20} fill="#ffb43c" /><path d="M 26 44 Q 50 -14 34 -30 M 20 40 Q 30 0 18 -22" stroke="#5fb35a" strokeWidth={9} strokeLinecap="round" fill="none" />
    <path d="M -44 40 H 44 L 38 124 Q 0 136 -38 124 Z" fill={cor} /><path d="M -30 62 H 30" stroke="#fff" strokeWidth={6} opacity={0.5} strokeLinecap="round" />
  </g>
);

const NaEscada: React.FC<ComponentProps<typeof Ele> & { sacolas?: number; tinta?: string }> = ({ sacolas = 0, tinta = "#fff", ...p }) => {
  const esc = p.esc ?? 1.5; const k = ladeira(p.x);
  const pes = passos(p.andado ?? 0, esc, 9 + 14 * (p.anda ?? 0)).map((q) => ({ x: q.x, y: q.y - q.x * k })) as [{ x: number; y: number }, { x: number; y: number }];
  const b = p.f / 8;
  const a = { x: 24, y: 16 + Math.sin(b) * 2 }; const o = { x: -6, y: 17 + Math.cos(b) * 2 };
  const R = ((p.inclina ?? 2) * Math.PI) / 180;
  const pos = (m: { x: number; y: number }) => ({ x: p.x + esc * (m.x * Math.cos(R) - m.y * Math.sin(R)), y: p.y + esc * (-114 + m.x * Math.sin(R) + m.y * Math.cos(R)) });
  return (
    <g>
      {sacolas > 0 ? <Sacola {...pos(a)} cor={tinta} f={p.f} s={0.86 * sacolas} /> : null}
      <Ele {...p} pes={pes} mao={sacolas > 0 ? o : p.mao} maoFundo={sacolas > 0 ? a : p.maoFundo} />
      {sacolas > 0 ? <Sacola {...pos(o)} cor={tinta} f={p.f + 20} s={0.95 * sacolas} /> : null}
    </g>
  );
};

export const PalavraSacolas: React.FC = () => {
  const f = useCurrentFrame();
  const l = vai(f, [342, 430], [0, 1], calma);
  const c = (a: string, b: string) => mistura(l, a, b);
  const vx = vai(f, [0, 336, 364, 500], [150, 560, 560, 1200]);
  const hx = vai(f, [120, 330, 364, 490], [-520, 400, 400, 1010]);
  const anda = vai(f, [328, 340, 362, 374, 488, 502], [1, 0, 0, 1, 1, 0]);
  const pega = vai(f, [344, 362], [0, 1], calma);
  const cam = vx - 80 * vai(f, [240, 330], [0, 1], calma);
  const camY = chao(cam);
  const fim = vai(f, [500, 524], [0, 1], calma);
  return (
    <Moldura som="palavra-sacolas" fundo="#1b2740" gancho={["Tem alguém", "cansado perto", "de você?"]} verso={["“Levem os fardos", "pesados uns", "dos outros...”"]} fonte="Gálatas 6:2" aplica={["Divide", "o peso."]} final={["Amor é", "carregar", "junto."]}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        <Ceu id="ceuSc" cores={[c("#1a2540", "#7a3a1c"), c("#33456b", "#e0863a"), c("#5c6f94", "#ffe6a6")]} />
        <Brilho id="solSc" cor="#fff2c0" x={800} y={1080} r={480} o={0.2 + 0.8 * l} />
        <circle cx={800} cy={1080 + 120 * (1 - l)} r={92} fill={c("#8fa0c0", "#fff6cf")} />
        <g transform={`translate(${-cam * 0.12} ${-camY * 0.14})`}><path d="M -200 2300 V 1480 Q 60 1330 300 1420 T 760 1380 T 1400 1430 V 2300 Z" fill={c("#3f517a", "#e8a05a")} /></g>
        <g transform={`translate(470 ${CHAO}) translate(${-cam} ${-camY})`}>
          {/* muro e casas coloridas atrás da escada */}
          {Array.from({ length: 13 }, (_, i) => {
            const bx = -760 + i * 210; const by = chao(bx + 100); const h = 330 + ((i * 97) % 90); const t = ["#d9604a", "#3f9d8c", "#f0b84a", "#4f86c4"][i % 4];
            return <g key={i} transform={`translate(${bx} ${by - h})`}><rect width={204} height={h + 700} fill={mistura(0.35 + 0.6 * l, "#2b3a5c", t)} /><rect x={-6} y={-14} width={216} height={22} fill={c("#4a5c86", "#fff0d0")} /><rect x={40} y={60} width={54} height={70} rx={6} fill={i % 3 === 0 || l > 0.5 ? "#ffe39a" : "#24304d"} /><rect x={118} y={60} width={54} height={70} rx={6} fill={i % 3 === 1 ? "#ffe39a" : c("#24304d", "#7fc4d6")} /></g>;
          })}
          <path d={`M -900 0 H 0 ${DEGRAUS} H 2100 V 1500 H -900 Z`} fill={c("#3a4a70", "#c9704a")} />
          <path d={`M -900 0 H 0 ${DEGRAUS} H 2100`} fill="none" stroke={c("#8fa3cc", "#fff0d0")} strokeWidth={8} />
          {/* porta de casa */}
          <g transform={`translate(1440 ${ALTO})`}><Brilho id="portaSc" cor="#ffe9a8" x={0} y={-150} r={240} o={l} /><rect x={-84} y={-330} width={168} height={330} rx={12} fill="#8a3f28" /><rect x={-66} y={-312} width={132} height={312} rx={8} fill={c("#5a2c1e", "#ffe9a8")} /><rect x={-100} y={-14} width={200} height={16} fill="#5fb35a" /></g>
          <ellipse cx={vx} cy={chao(vx) + 8} rx={70} ry={9} fill="#141c30" opacity={0.3 * (1 - ladeira(vx) / INC)} />
          <NaEscada f={f + 21} x={vx} y={chao(vx) + 8} esc={1.38} andado={vx * 1.3} anda={0.7 * anda} inclina={vai(f, [0, 340, 380], [21, 23, 7], calma)} sacolas={1 - pega} tinta="#7fa8e0" vence={0.75 * fim} humor={vai(f, [0, 320, 350, 380], [0.12, 0.05, 0.45, 1])} roupa={{ cor: "#b05aa0", luz: "#d68ac8", manga: "#924684", mangaFundo: "#743568" }} calca={["#4a3f5a", "#5f5273"]} sapato={["#2f2438", "#40324c"]} cabeca={{ penteado: "coque", corCabelo: "#e8e4e0", suor: f < 336, noite: 0.2 * (1 - l), giro: vai(f, [0, 330, 350, 380], [12, 12, -6, -6], calma), fechado: f > 545 }} />
          <NaEscada f={f} x={hx} y={chao(hx) + 8} esc={1.52} andado={hx * 1.25} anda={anda} inclina={vai(f, [120, 326, 344, 370], [11, 11, 14, 9], calma)} sacolas={pega} tinta="#7fa8e0" maoFundo={f > 334 ? { x: 20 + 46 * vai(f, [334, 346], [0, 1], calma), y: 12 - 6 * vai(f, [334, 346], [0, 1], calma) } : undefined} humor={vai(f, [120, 320, 344, 380], [0.55, 0.3, 0.7, 1])} roupa={{ cor: c("#3f8f86", "#17a08f"), luz: c("#66b8ae", "#5fd3c2"), manga: c("#34776f", "#12806f"), mangaFundo: c("#285e58", "#0d6357") }} cabeca={{ noite: 0.2 * (1 - l), giro: vai(f, [120, 300, 330, 500], [4, 4, -6, -8], calma), fechado: f > 540 }} />
        </g>
      </svg>
    </Moldura>
  );
};
