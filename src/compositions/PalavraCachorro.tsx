import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Boneco, calma, mix } from "./BonecoPalavra";
import { Texto, Versiculo, trava } from "./PalavraAmanha";
import { mistura } from "./PersonagemPalavra";

// Story bíblico (Provérbios 17:22): uma nuvem chove só em cima dele. Um
// cachorrinho chega com a bola, ele ri, e a nuvem vai embora.

const CHAO = 1610;
const ESC = 1.42;
const X = 350;

export const Cachorro: React.FC<{ f: number; corre: number; senta: number; bola: boolean; feliz: number }> = ({ f, corre, senta, bola, feliz }) => {
  const p = f / 2.4;
  const perna = (d: number) => Math.sin(p + d) * 24 * corre;
  const abana = Math.sin(f / 1.8) * 24;
  return (
    <g transform={`translate(0 ${-Math.abs(Math.sin(p)) * 12 * corre})`} strokeLinecap="round" strokeLinejoin="round">
      <path d={`M 66 ${-74 + 34 * senta} q 34 -16 ${34 + abana * 0.4} ${-52 + abana * 0.3}`} stroke="#c9803f" strokeWidth={17} fill="none" />
      <g stroke="#b06d31" strokeWidth={19} fill="none">
        <path d={`M 48 -50 L ${52 + perna(0.8)} -8`} opacity={1 - senta} />
        <path d={`M -44 -50 L ${-44 + perna(3.6)} -8`} />
      </g>
      <g transform={`rotate(${26 * senta} -46 -60)`}>
        <rect x={-66} y={-98} width={142} height={66} rx={33} fill="#e09a52" />
        <path d="M -52 -44 Q 4 -24 58 -44 Q 40 -32 6 -32 H -36 Q -48 -34 -52 -44 Z" fill="#fff0da" />
      </g>
      <g stroke="#e09a52" strokeWidth={20} fill="none">
        <path d={senta > 0.5 ? "M 34 -22 Q 56 -30 40 -8 L 14 -8" : `M 44 -50 L ${46 + perna(2.4)} -8`} />
        <path d={`M -50 -54 L ${-52 + perna(0)} -8`} />
      </g>
      <g transform={`translate(-70 -112) rotate(${Math.sin(f / 7) * 5 + 8 * feliz})`}>
        <rect x={-8} y={18} width={48} height={16} rx={8} fill="#e8475c" transform="rotate(38 16 26)" />
        <ellipse cx={0} cy={-6} rx={44} ry={38} fill="#e09a52" />
        <ellipse cx={-34} cy={8} rx={30} ry={21} fill="#fff0da" />
        <ellipse cx={-60} cy={-1} rx={9} ry={7} fill="#2b1c18" />
        {bola ? <circle cx={-52} cy={22} r={19} fill="#7ddf5b" /> : <path d="M -46 20 q -2 26 9 26 q 11 -2 7 -26 Z" fill="#ff7d8f" />}
        <path d="M -54 17 Q -36 26 -20 14" stroke="#2b1c18" strokeWidth={4} fill="none" />
        <circle cx={-18} cy={-14} r={6} fill="#2b1c18" />
        <circle cx={-20} cy={-16} r={2} fill="#fff" />
        <path d={`M 8 -38 Q 54 -40 ${46 + Math.sin(f / 3) * 6 * (corre + 0.3)} 22 Q 22 26 8 -8 Z`} fill="#a9622b" />
      </g>
    </g>
  );
};

const Cenario: React.FC = () => {
  const f = useCurrentFrame();
  const l = interpolate(f, [220, 340, 446, 486], [0, 0.26, 0.45, 1], trava);
  const c = (a: string, b: string) => mistura(l, a, b);
  const zoom = interpolate(f, [0, 94, 150, 460, 590], [1.1, 1.15, 1, 1, 1.1], calma);

  const chega = interpolate(f, [196, 250], [0, 1], { ...trava });
  const dx = 1240 - 620 * chega;
  const corre = interpolate(f, [196, 200, 244, 254], [1, 1, 1, 0], trava);
  const soltou = f >= 272;
  const pulo = f > 276 && f < 344 ? Math.abs(Math.sin((f - 276) / 7)) * 38 : f > 446 ? Math.abs(Math.sin((f - 446) / 8)) * 16 : 0;
  const senta = interpolate(f, [344, 360], [0, 1], calma);
  const perto = interpolate(f, [344, 366], [0, 1], calma);
  const agacha = interpolate(f, [330, 360], [0, 1], calma);
  const ri = f > 366 ? Math.abs(Math.sin(f / 4.5)) : 0;
  const nuvem = interpolate(f, [330, 420], [0, 1], calma);
  const chuva = interpolate(f, [270, 340], [1, 0], trava);
  const by = f < 272 ? 0 : interpolate(f, [272, 282], [0, 1], trava);

  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
      <defs>
        <linearGradient id="ceuCo" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c("#34343f", "#a99bff")} />
          <stop offset="0.82" stopColor={c("#5f5f6c", "#ffe3f0")} />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#ceuCo)" />
      <g transform={`translate(440 ${CHAO}) scale(${zoom}) translate(-440 ${-CHAO})`}>
        <circle cx={800} cy={1220 + 140 * (1 - l)} r={116} fill="#fffbe4" opacity={interpolate(l, [0.4, 1], [0, 1], trava)} />
        <path d="M -300 1760 V 1470 Q 60 1370 380 1470 T 980 1440 T 1500 1470 V 1760 Z" fill={c("#4b4c57", "#b8a0f0")} />
        {/* árvores redondas */}
        {[[70, 1470, 1], [930, 1450, 1.15], [1060, 1480, 0.85]].map(([x, y, s], i) => (
          <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
            <path d="M 0 150 V 30" stroke={c("#3c3a42", "#8a5a6a")} strokeWidth={18} />
            <circle r={70} fill={c("#454853", ["#ff9ec4", "#ffb7a3", "#ff9ec4"][i])} />
            <circle cx={-20} cy={-20} r={30} fill={c("#50535f", "#ffd0e2")} />
          </g>
        ))}
        <path d={`M -300 2400 V ${CHAO - 20} H 1500 V 2400 Z`} fill={c("#3a3c45", "#69c98a")} />
        {Array.from({ length: 18 }, (_, i) => (
          <path key={i} transform={`translate(${10 + ((i * 71) % 1070)} ${CHAO + 86 + ((i * 53) % 200)})`} d="M -12 0 Q -8 -14 -16 -24 M 0 0 V -30 M 12 0 Q 8 -14 16 -24" stroke={c("#4b4e59", "#46a468")} strokeWidth={5} strokeLinecap="round" fill="none" />
        ))}
        {/* poça */}
        <ellipse cx={X} cy={CHAO + 46} rx={150} ry={20} fill={c("#565b6c", "#9fd8ee")} opacity={interpolate(f, [420, 480], [0.8, 0], trava)} />
        {[0, 1, 2].map((i) => {
          const t = ((f + i * 9) % 27) / 27;
          return <ellipse key={i} cx={X - 90 + i * 86} cy={CHAO + 44} rx={34 * t} ry={7 * t} stroke="#aeb8cc" strokeWidth={3} fill="none" opacity={(1 - t) * chuva} />;
        })}

        <Boneco
          x={X}
          y={CHAO + 40}
          esc={ESC}
          hy={-107 + 58 * agacha - 3 * ri * agacha}
          pes={[mix(agacha, { x: 13, y: 0 }, { x: 40, y: 0 }), mix(agacha, { x: -14, y: 0 }, { x: 2, y: 0 })]}
          inclina={interpolate(f, [0, 240, 280, 330, 360, 480], [12, 12, 4, 6, 8, 5], calma) - ri * 4}
          mao={mix(agacha, { x: 12, y: 13 }, { x: 56 + Math.sin(f / 5) * 5, y: -30 + Math.cos(f / 5) * 4 })}
          maoFundo={mix(agacha, { x: 20, y: 12 }, { x: 74 + Math.sin(f / 5 + 1) * 6, y: -52 })}
          calca={["#2f3a5e", "#43538a"]}
          sapato={["#3a2420", "#64402f"]}
          roupa={{ cor: c("#5d6f8a", "#3d6bff"), luz: c("#8193ab", "#8fb0ff"), manga: c("#4c5c74", "#2a50d6"), mangaFundo: c("#3f4d62", "#1f3fae") }}
          cabeca={{ f, humor: interpolate(f, [0, 220, 262, 300, 350], [0, 0.03, 0.4, 0.75, 1], trava), noite: 0.3 * (1 - l), giro: interpolate(f, [0, 200, 244, 330, 366], [18, 18, 4, 10, -2], calma) - ri * 7, olharY: f < 200 || (f > 250 && f < 400) ? 1.5 : 0, fechado: f > 374 && f < 440 ? Math.floor(f / 24) % 2 === 0 : f > 500 }}
        />

        {/* bola no chão */}
        {soltou ? <circle cx={interpolate(by, [0, 1], [496, 470]) + 390 * interpolate(f, [282, 330], [0, 1], calma)} cy={CHAO + 40 - 90 * (1 - by) - (f > 282 ? Math.abs(Math.sin((f - 282) / 5)) * 34 * Math.exp(-(f - 282) / 14) : 0)} r={24} fill="#7ddf5b" stroke="#4fae34" strokeWidth={4} /> : null}
        {/* cachorro */}
        <g transform={`translate(${dx - 32 * perto} ${CHAO + 52 - pulo}) scale(1.3)`}>
          <Cachorro f={f} corre={corre} senta={senta} bola={!soltou} feliz={perto} />
        </g>
        {/* respingos da corrida */}
        {corre > 0 && f > 196 ? [0, 1, 2].map((i) => {
          const t = ((f + i * 5) % 15) / 15;
          return <circle key={i} cx={dx + 90 + 60 * t} cy={CHAO + 44 - 46 * Math.sin(t * Math.PI)} r={8 * (1 - t) + 3} fill="#aeb8cc" opacity={0.8 * (1 - t)} />;
        }) : null}

        {/* nuvem de chuva só dele */}
        {Array.from({ length: 30 }, (_, i) => {
          const t = ((f * 1.15 + i * 13) % 34) / 34;
          const x = X - 130 + ((i * 67) % 270);
          return <path key={i} d={`M ${x} ${1190 + 440 * t} l -5 34`} stroke="#aeb8cc" strokeWidth={5} strokeLinecap="round" opacity={0.75 * chuva} />;
        })}
        <g transform={`translate(${X + 10 + Math.sin(f / 26) * 10 - 40 * nuvem} ${1130 - 60 * nuvem}) scale(${1.25 * (1 - 0.7 * nuvem)})`} opacity={interpolate(nuvem, [0.6, 1], [1, 0], trava)} fill={c("#22232b", "#ffffff")}>
          <circle r={76} cy={-10} /><circle cx={84} cy={18} r={54} /><circle cx={-86} cy={16} r={58} /><circle cx={-40} cy={-24} r={56} /><rect x={-142} y={18} width={280} height={56} rx={28} />
        </g>
        {/* risos em forma de coração e brilho */}
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const t = interpolate(f, [376 + i * 30, 446 + i * 30], [0, 1], trava);
          return t > 0 && t < 1 ? <path key={i} transform={`translate(${470 + Math.sin(t * 5 + i * 2) * 40 + (i % 3 - 1) * 70} ${1350 - 230 * t}) scale(${0.5 + 0.35 * t})`} opacity={interpolate(t, [0, 0.15, 0.7, 1], [0, 1, 1, 0], trava)} d="M 0 36 C -46 6 -42 -32 -18 -34 C -8 -34 -2 -28 0 -20 C 2 -28 8 -34 18 -34 C 42 -32 46 6 0 36 Z" fill={["#ff5f7e", "#fff3d6", "#ffc93f"][i % 3]} /> : null;
        })}
      </g>
    </svg>
  );
};

export const PalavraCachorro: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#34343f" }}>
    <Audio src={staticFile("palavra-cachorro.wav")} />
    <Cenario />
    <AbsoluteFill style={{ backgroundImage: `url(${staticFile("grao.png")})`, opacity: 0.045 }} />
    <Sequence durationInFrames={94}>
      <Texto linhas={["Dia ruim?"]} dura={94} tamanho={160} claro modo="peso" />
    </Sequence>
    <Sequence from={96} durationInFrames={236}>
      <Versiculo dura={236} tamanho={122} grande={["“O coração", "bem disposto", "é remédio", "eficiente...”"]} resto={[]} fonte="Provérbios 17:22" quandoFonte={84} />
    </Sequence>
    <Sequence from={340} durationInFrames={112}>
      <Texto linhas={["Rir também", "é bênção."]} dura={112} tamanho={136} passo={7} claro />
    </Sequence>
    <Sequence from={464}>
      <Texto linhas={["Hoje, deixe", "a alegria", "entrar."]} dura={136} tamanho={134} passo={6} fica />
    </Sequence>
  </AbsoluteFill>
);
