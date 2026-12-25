import { AbsoluteFill, Audio, Sequence, interpolate, interpolateColors, staticFile, useCurrentFrame } from "remotion";
import { Boneco, calma, mix } from "./BonecoPalavra";
import { Texto, Versiculo, trava } from "./PalavraAmanha";
import { mistura } from "./PersonagemPalavra";

// Story bíblico (Marcos 4:39): o barquinho sacode na tempestade. O vento para,
// o mar vira espelho e ele respira.

const MAR = 1500;
const ESC = 1.25;
const RAIOS = [30, 118, 206];

const Cenario: React.FC = () => {
  const f = useCurrentFrame();
  const forca = interpolate(f, [0, 214, 340], [1, 1, 0], calma);
  const l = interpolate(f, [214, 340, 430, 484], [0, 0.34, 0.45, 1], trava);
  const c = (a: string, b: string) => mistura(l, a, b);
  const zoom = interpolate(f, [0, 94, 150, 480, 590], [1.12, 1.16, 1, 1, 1.05], calma);
  const raio = RAIOS.reduce((s, r) => Math.max(s, f >= r && f < r + 9 ? (f - r < 2 ? 1 : f - r < 4 ? 0.25 : 0.8 * (1 - (f - r - 4) / 5)) : 0), 0);

  const h = 12 + 58 * forca;
  const onda = (x: number, k: number) => Math.sin(x / 150 + f / (11 + k * 2) + k * 1.9) * h * (0.75 + 0.12 * k) + Math.sin(x / 67 - f / 9 + k) * h * 0.22;
  const camada = (y: number, k: number) => `M -300 2300 ${Array.from({ length: 61 }, (_, i) => `L ${-300 + i * 30} ${y + onda(-300 + i * 30, k)}`).join(" ")} V 2300 Z`;

  const bx = 520 + Math.sin(f / 40) * 14;
  const by = MAR + 26 + onda(bx, 1) * 0.9;
  const rot = ((onda(bx + 90, 1) - onda(bx - 90, 1)) / 180) * 44;

  const segura = interpolate(f, [300, 356], [1, 0], calma);
  const abre = interpolate(f, [470, 498], [0, 1], calma);
  const humor = interpolate(f, [0, 214, 330, 420], [0, 0, 0.5, 1], trava);
  const salta = interpolate(f, [498, 548], [0, 1], trava);

  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
      <defs>
        <linearGradient id="ceuB" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={interpolateColors(raio, [0, 1], [c("#23272f", "#62cfd0"), "#7f8ea6"])} />
          <stop offset="0.78" stopColor={interpolateColors(raio, [0, 1], [c("#4a5260", "#fdeecb"), "#c3cede"])} />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#ceuB)" />
      <g transform={`translate(520 ${MAR}) scale(${zoom}) translate(-520 ${-MAR})`}>
        <circle cx={800} cy={1490 - 270 * l} r={96} fill="#fff9e0" opacity={interpolate(l, [0.15, 0.5], [0, 1], trava)} />
        {raio > 0 ? <path d={f < 100 ? "M 850 960 L 790 1110 L 846 1104 L 776 1290" : f < 200 ? "M 190 990 L 250 1130 L 196 1128 L 262 1300" : "M 930 980 L 880 1110 L 930 1104 L 872 1270"} stroke="#fff8d4" strokeWidth={11} strokeLinejoin="round" strokeLinecap="round" fill="none" opacity={raio} /> : null}
        {/* nuvens pesadas que se abrem */}
        {[
          { x: 150, y: 1010, e: 1.25, d: -1 },
          { x: 520, y: 980, e: 1.05, d: -1 },
          { x: 900, y: 1010, e: 1.3, d: 1 },
        ].map((n, i) => (
          <g key={i} transform={`translate(${n.x + n.d * 420 * interpolate(f, [230, 400], [0, 1], calma) + Math.sin(f / 30 + i) * 12} ${n.y}) scale(${n.e})`}>
            <path d="M -170 40 C -210 0 -160 -60 -110 -44 C -90 -100 0 -104 24 -58 C 70 -90 140 -56 134 -8 C 184 0 180 50 140 50 H -140 Q -160 50 -170 40 Z" fill={interpolateColors(raio, [0, 1], [c("#363c48", "#ffffff"), "#9aa6ba"])} />
          </g>
        ))}
        {/* chuva */}
        {Array.from({ length: 46 }, (_, i) => {
          const t = ((f * (1.5 + (i % 4) * 0.12) * 26 + i * 97) % 620) / 620;
          return <path key={i} d={`M ${((i * 71) % 1160) - 20 - t * 110} ${1010 + t * 560} l -11 52`} stroke="#b9c6d8" strokeWidth={4} strokeLinecap="round" opacity={0.5 * interpolate(f, [214, 280], [1, 0], trava)} />;
        })}

        <path d={camada(MAR - 40, 0)} fill={c("#39424f", "#8fdcd4")} />
        {/* golfinho */}
        {salta > 0 && salta < 1 ? (
          <g transform={`translate(${770 + 200 * salta} ${MAR + 40 - Math.sin(salta * Math.PI) * 190}) rotate(${-52 + 104 * salta})`}>
            <path d="M -72 8 C -50 -30 10 -44 52 -14 L 78 -6 L 54 6 C 20 26 -30 24 -72 8 Z" fill="#4f86b8" />
            <path d="M -8 -30 Q -14 -58 -34 -60 Q -26 -40 -30 -24 Z M -66 8 L -104 -12 Q -92 8 -104 30 Z M 12 14 Q 4 34 -14 40 Q -8 24 -8 14 Z" fill="#3d6f9e" />
            <path d="M 52 2 C 24 22 -20 20 -48 12 C -10 16 24 8 52 2 Z" fill="#e8f5fa" />
            <circle cx={42} cy={-9} r={3.4} fill="#1a2c44" />
          </g>
        ) : null}
        {/* barco */}
        <g transform={`translate(${bx} ${by}) rotate(${rot})`}>
          {/* mastro e vela */}
          <path d="M 66 -20 V -330" stroke={c("#4f3b30", "#8a5236")} strokeWidth={13} strokeLinecap="round" />
          <path d={`M 76 -318 Q ${212 + 34 * forca * Math.sin(f / 5)} ${-210 + 20 * forca} 200 -92 L 76 -72 Z`} fill={c("#9a9a98", "#fff8ea")} />
          <path d={`M 76 -214 Q ${160 + 18 * forca * Math.sin(f / 5)} -170 201 -132 L 200 -92 L 76 -72 Z`} fill={c("#8c5350", "#f0645a")} />
          <Boneco
            x={-46}
            y={14}
            esc={ESC}
            hy={-46}
            pes={[{ x: 46, y: 0 }, { x: 30, y: 0 }]}
            inclina={interpolate(f, [0, 214, 356, 480], [15, 15, 2, -7], calma) - rot * 0.55}
            mao={mix(segura, { x: 30, y: -8 }, { x: 62, y: -34 })}
            maoFundo={mix(abre, mix(segura, { x: 38, y: -8 }, { x: 78, y: -58 }), { x: 56, y: -112 })}
            dobraFundo={1 - 1.7 * abre}
            calca={["#33405e", "#4a5c84"]}
            sapato={["#3a2420", "#64402f"]}
            roupa={{ cor: c("#a87a35", "#ffb52e"), luz: c("#c19a58", "#ffd877"), manga: c("#8c6429", "#dd911a"), mangaFundo: c("#765321", "#bb7610") }}
            cabeca={{ f, humor, noite: 0.35 * (1 - l), suor: f < 240, giro: interpolate(f, [0, 214, 300, 356, 480], [6, 6, -10, -4, -8], calma) - rot * 0.2, olharY: f > 230 && f < 330 ? -2 : 0, fechado: f > 520 }}
          />
          <path d="M -178 -62 Q -160 60 -100 62 H 120 Q 188 58 214 -70 Q 120 -36 20 -36 T -178 -62 Z" fill={c("#5d4335", "#c4693c")} />
          <path d="M -178 -62 Q -80 -36 20 -36 T 214 -70 L 209 -44 Q 110 -10 20 -10 T -172 -36 Z" fill={c("#8a7762", "#fff0d2")} />
        </g>
        {/* respingos */}
        {[-1, 1].map((d) => Array.from({ length: 6 }, (_, i) => {
          const t = ((f + i * 5 + (d > 0 ? 13 : 0)) % 30) / 30;
          return <circle key={`${d}${i}`} cx={bx + d * (150 + 90 * t + i * 9)} cy={by + 14 - Math.sin(t * Math.PI) * (70 + i * 14)} r={7 - i * 0.6} fill="#dbe8f0" opacity={forca * (1 - t) * 0.85} />;
        }))}
        <path d={camada(MAR + 58, 1)} fill={c("#2f3946", "#4cbcbc")} />
        <path d={camada(MAR + 170, 2)} fill={c("#27303c", "#2f9fa8")} />
        <path d={camada(MAR + 300, 3)} fill={c("#1f2731", "#1f7f8e")} />
        {Array.from({ length: 9 }, (_, i) => (
          <path key={i} d={`M ${90 + ((i * 227) % 900) + Math.sin(f / 30 + i) * 12} ${MAR + 104 + i * 30} h ${50 + (i % 3) * 30}`} stroke="#d9fbf4" strokeWidth={6} strokeLinecap="round" opacity={0.55 * interpolate(l, [0.35, 1], [0, 1], trava)} />
        ))}
      </g>
    </svg>
  );
};

export const PalavraBarco: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#23272f" }}>
    <Audio src={staticFile("palavra-barco.wav")} />
    <Cenario />
    <AbsoluteFill style={{ backgroundImage: `url(${staticFile("grao.png")})`, opacity: 0.045 }} />
    <Sequence durationInFrames={94}>
      <Texto linhas={["Tudo está", "balançando?"]} dura={94} tamanho={134} claro modo="peso" />
    </Sequence>
    <Sequence from={96} durationInFrames={240}>
      <Versiculo dura={240} tamanho={136} tamanhoResto={80} grande={["“Aquiete-se!", "Acalme-se!”"]} resto={["O vento se aquietou,", "e fez-se completa", "bonança."]} fonte="Marcos 4:39" quandoFonte={116} />
    </Sequence>
    <Sequence from={344} durationInFrames={110}>
      <Texto linhas={["Jesus está", "no barco", "com você."]} dura={110} tamanho={134} passo={6} claro />
    </Sequence>
    <Sequence from={466}>
      <Texto linhas={["Essa onda", "vai passar."]} dura={134} tamanho={140} passo={7} fica />
    </Sequence>
  </AbsoluteFill>
);
