import {
  AbsoluteFill,
  Audio,
  Easing,
  Sequence,
  continueRender,
  delayRender,
  interpolate,
  random,
  staticFile,
  useCurrentFrame,
} from "remotion";

// Receita vista de cima, como se a câmera estivesse sobre a mesa.
// Os tempos dos efeitos sonoros ficam em scripts/biscoito-audio.py.
export const BISCOITO_FRAMES = 1110;

const C = {
  mesa: "#FFC629",
  azul: "#1D4E9E",
  azulEscuro: "#143A78",
  cacau: "#43200F",
  branco: "#FFFDF6",
  po: "#FFFFFF",
  poSombra: "#E9E4D6",
  manteiga: "#FFE27A",
  gema: "#FF9D1C",
  massa: "#FBE9B7",
  massaSombra: "#E8CE8C",
  dourado: "#D98B34",
  forno: "#B5380F",
};

if (typeof window !== "undefined" && typeof FontFace !== "undefined") {
  const handle = delayRender("fontes");
  Promise.all(
    [
      ["Bagel Fat One", "bagel-fat-one-latin-400-normal.woff2"],
      ["Figtree", "figtree-latin-700-normal.woff2"],
    ].map(([nome, arq]) =>
      new FontFace(nome, `url(${staticFile(`biscoito/${arq}`)})`)
        .load()
        .then((f) => (document.fonts as unknown as Set<FontFace>).add(f)),
    ),
  ).then(() => continueRender(handle));
}

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const sai = Easing.bezier(0.16, 1, 0.3, 1);
const t = (f: number, a: number, b: number, de = 0, ate = 1, easing = sai) =>
  interpolate(f, [a, b], [de, ate], { ...clamp, easing });
const quique = (f: number, a: number) =>
  interpolate(f, [a, a + 14], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.7)) });

const Texto: React.FC<{
  titulo: string;
  detalhe?: string;
  cor?: string;
  parado?: boolean;
  tamanho?: number;
}> = ({ titulo, detalhe, cor = C.cacau, parado, tamanho = 112 }) => {
  const f = useCurrentFrame() + (parado ? 100 : 0);
  return (
    <div style={{ position: "absolute", top: 250, left: 80, right: 80, textAlign: "center", color: cor }}>
      <div
        style={{
          fontFamily: "Bagel Fat One",
          fontSize: tamanho,
          lineHeight: 1.02,
          whiteSpace: "pre-line",
          opacity: t(f, 0, 6),
          translate: `0px ${t(f, 0, 14, 50, 0)}px`,
        }}
      >
        {titulo}
      </div>
      {detalhe ? (
        <div
          style={{
            fontFamily: "Figtree",
            fontWeight: 700,
            fontSize: 54,
            lineHeight: 1.2,
            marginTop: 26,
            whiteSpace: "pre-line",
            opacity: t(f, 8, 16),
            translate: `0px ${t(f, 8, 22, 30, 0)}px`,
          }}
        >
          {detalhe}
        </div>
      ) : null}
    </div>
  );
};

// Pano xadrez sob a tigela
const Pano: React.FC<{ y?: number }> = ({ y = 1130 }) => (
  <g transform={`translate(540 ${y}) rotate(-9)`}>
    <rect x={-470} y={-420} width={940} height={840} rx={14} fill={C.branco} />
    {[-400, -240, -80, 80, 240, 400].map((x) => (
      <rect key={x} x={x - 40} y={-420} width={80} height={840} fill={C.azul} opacity={0.32} />
    ))}
    {[-340, -180, -20, 140, 300].map((yy) => (
      <rect key={yy} x={-470} y={yy - 20} width={940} height={80} fill={C.azul} opacity={0.32} />
    ))}
  </g>
);

const Tela: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute" }}>
    {children}
  </svg>
);

const Biscoito: React.FC<{
  r: number;
  assado?: number;
  sulcos?: number;
  virado?: boolean;
}> = ({ r, assado = 1, sulcos = 1, virado }) => {
  const borda = assado > 0 ? C.dourado : C.massaSombra;
  return (
    <g>
      <circle cx={r * 0.05} cy={r * 0.09} r={r} fill={C.cacau} opacity={0.22} />
      <circle r={r} fill={C.massaSombra} />
      <circle r={r} fill={borda} opacity={virado ? 1 : assado * 0.75} />
      <circle r={r * (virado ? 0.9 : 0.93)} cy={-r * 0.02} fill={virado ? "#E9A650" : C.massa} />
      {virado ? (
        <circle r={r * 0.55} fill="#F0B766" />
      ) : (
        [-0.42, -0.14, 0.14, 0.42].map((x) => (
          <line
            key={x}
            x1={x * r}
            x2={x * r}
            y1={-r * 0.55 * sulcos}
            y2={r * 0.55 * sulcos}
            stroke={C.massaSombra}
            strokeWidth={r * 0.12}
            strokeLinecap="round"
            opacity={sulcos}
          />
        ))
      )}
    </g>
  );
};

const Abertura: React.FC = () => {
  const f = useCurrentFrame();
  const mordida = f >= 36;
  const treme = mordida ? Math.sin((f - 36) * 1.6) * t(f, 36, 50, 16, 0) : 0;
  return (
    <AbsoluteFill style={{ backgroundColor: C.mesa }}>
      <Tela>
        <Pano />
        <defs>
          <mask id="mordida">
            <rect x={-500} y={-500} width={1000} height={1000} fill="#fff" />
            {mordida
              ? [[235, -300, 95], [330, -210, 105], [350, -80, 80], [130, -355, 70]].map(([x, y, r]) => (
                  <circle key={x} cx={x} cy={y} r={r} fill="#000" />
                ))
              : null}
          </mask>
        </defs>
        <g transform={`translate(${540 + treme} 1130) rotate(${t(f, 0, 90, -10, 4, Easing.linear)}) scale(${t(f, 0, 90, 1, 1.07, Easing.linear)})`}>
          <g mask="url(#mordida)">
            <Biscoito r={345} />
          </g>
          {mordida
            ? new Array(16).fill(0).map((_, i) => {
                const a = -1.5 + random(`a${i}`) * 1.5;
                const d = t(f, 36, 62, 0, 90 + random(`d${i}`) * 230);
                return (
                  <circle
                    key={i}
                    cx={250 + Math.cos(a) * d}
                    cy={-220 + Math.sin(a) * d}
                    r={7 + random(`r${i}`) * 15}
                    fill={i % 3 ? C.massa : C.dourado}
                  />
                );
              })
            : null}
        </g>
      </Tela>
      <Texto parado tamanho={150} titulo={"Derrete\nna boca"} detalhe="Biscoito de Maizena" />
    </AbsoluteFill>
  );
};

const Potinho: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <g>
    <circle cx={8} cy={14} r={142} fill={C.cacau} opacity={0.2} />
    <circle r={142} fill={C.azul} />
    <circle r={120} fill={C.azulEscuro} />
    {children}
  </g>
);

const Po: React.FC<{ r: number; semente: string; graos?: boolean }> = ({ r, semente, graos }) => (
  <g>
    <circle r={r} fill={C.po} />
    <path d={`M ${-r * 0.55} ${r * 0.3} Q 0 ${r * 0.75} ${r * 0.6} ${r * 0.15}`} stroke={C.poSombra} strokeWidth={r * 0.13} fill="none" strokeLinecap="round" />
    <path d={`M ${-r * 0.4} ${-r * 0.3} Q ${-r * 0.05} ${-r * 0.6} ${r * 0.3} ${-r * 0.35}`} stroke={C.poSombra} strokeWidth={r * 0.09} fill="none" strokeLinecap="round" />
    {graos
      ? new Array(34).fill(0).map((_, i) => {
          const a = random(semente + i) * 6.28;
          const d = Math.sqrt(random(semente + "d" + i)) * r * 0.9;
          return <rect key={i} x={Math.cos(a) * d} y={Math.sin(a) * d} width={7} height={7} fill="#CFC8B5" />;
        })
      : null}
  </g>
);

const INGREDIENTES: { nome: string; qtd: string; arte: React.ReactNode }[] = [
  { nome: "Maizena", qtd: "250 g", arte: <Potinho><Po r={110} semente="m" /></Potinho> },
  {
    nome: "Manteiga macia",
    qtd: "100 g",
    arte: (
      <Potinho>
        <g transform="rotate(-18)">
          <rect x={-82} y={-44} width={164} height={96} rx={12} fill="#E5B93C" />
          <rect x={-82} y={-52} width={164} height={88} rx={12} fill={C.manteiga} />
          <line x1={30} x2={30} y1={-52} y2={36} stroke="#E5B93C" strokeWidth={5} />
        </g>
      </Potinho>
    ),
  },
  { nome: "Açúcar", qtd: "½ xícara", arte: <Potinho><Po r={98} semente="a" graos /></Potinho> },
  {
    nome: "Ovo",
    qtd: "1",
    arte: (
      <Potinho>
        <g transform="rotate(28)">
          <path d="M0 -88 C 48 -88 70 -20 70 18 C 70 60 38 84 0 84 C -38 84 -70 60 -70 18 C -70 -20 -48 -88 0 -88 Z" fill="#E9A878" />
          <ellipse cx={-24} cy={-22} rx={13} ry={28} fill="#F6CBA8" transform="rotate(16 -24 -22)" />
        </g>
      </Potinho>
    ),
  },
  {
    nome: "Baunilha",
    qtd: "1 colher (chá)",
    arte: (
      <Potinho>
        <g transform="rotate(35)">
          <rect x={-20} y={-104} width={40} height={42} rx={7} fill={C.branco} />
          <rect x={-46} y={-66} width={92} height={160} rx={22} fill="#7A3B18" />
          <rect x={-46} y={-20} width={92} height={70} fill={C.branco} />
          <circle cy={15} r={18} fill={C.mesa} />
        </g>
      </Potinho>
    ),
  },
  { nome: "Sal", qtd: "1 pitada", arte: <Potinho><Po r={48} semente="s" graos /></Potinho> },
];

const Ingredientes: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: C.mesa }}>
      <Texto titulo="Separe tudo" />
      {INGREDIENTES.map((ing, i) => {
        const ini = i * 22 + 2;
        return (
          <div
            key={ing.nome}
            style={{
              position: "absolute",
              left: 80 + (i % 2) * 460,
              top: 440 + Math.floor(i / 2) * 385,
              width: 460,
              textAlign: "center",
              color: C.cacau,
              opacity: t(f, ini, ini + 3),
              scale: String(quique(f, ini)),
            }}
          >
            <svg width={270} height={250} viewBox="-155 -145 310 305" style={{ display: "block", margin: "0 auto" }}>
              {ing.arte}
            </svg>
            <div style={{ fontFamily: "Bagel Fat One", fontSize: 54, lineHeight: 1.05 }}>{ing.nome}</div>
            <div style={{ fontFamily: "Figtree", fontWeight: 700, fontSize: 44, lineHeight: 1.15 }}>{ing.qtd}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

const mancha = (r: number, onda: number, fase: number) => {
  const p = new Array(72).fill(0).map((_, i) => {
    const a = (i / 72) * Math.PI * 2;
    const q = r + onda * (Math.sin(a * 5 + fase) + 0.6 * Math.sin(a * 3 - fase * 1.4));
    return `${(Math.cos(a) * q).toFixed(1)} ${(Math.sin(a) * q).toFixed(1)}`;
  });
  return `M ${p.join(" L ")} Z`;
};

const Colher: React.FC<{ ang: number; op: number }> = ({ ang, op }) => {
  // A ponta gira dentro da tigela e o cabo aponta sempre para a mão, embaixo à direita.
  const x = Math.cos(ang) * 135;
  const y = Math.sin(ang) * 135;
  return (
    <g opacity={op} transform={`translate(${x} ${y}) rotate(${-38 + Math.cos(ang) * 7})`}>
      <rect x={-17} y={40} width={34} height={560} rx={17} fill="#8E4A20" />
      <ellipse rx={56} ry={80} fill="#A85A29" />
      <ellipse rx={36} ry={57} fill="#8E4A20" />
    </g>
  );
};

const cai = (f: number, a: number) => ({
  e: t(f, a, a + 10, 2.1, 1, Easing.in(Easing.quad)),
  o: t(f, a, a + 4),
});

const Tigela: React.FC = () => {
  const f = useCurrentFrame();
  const entra = quique(f, 0);
  const mexendo = (a: number, b: number) => Math.min(t(f, a, a + 6), t(f, b, b + 6, 1, 0));
  const colher = Math.max(mexendo(40, 108), mexendo(172, 230), mexendo(250, 322));
  const ang = f * 0.24;
  const creme = t(f, 42, 75);
  const ovo = cai(f, 124);
  const ovoSome = t(f, 180, 210, 1, 0);
  const massa = t(f, 255, 325);
  const bola = t(f, 324, 340);
  const raio = interpolate(bola, [0, 1], [270 * Math.max(0.01, creme), 225]);
  const cor =
    f < 240
      ? interpolateCor(t(f, 178, 215), "#FFF0AE", "#FFD977")
      : interpolateCor(massa, "#FFD977", C.massa);
  return (
    <AbsoluteFill style={{ backgroundColor: C.mesa }}>
      <Tela>
        <Pano />
        <g transform={`translate(540 1130) scale(${entra})`}>
          <circle cx={14} cy={26} r={400} fill={C.cacau} opacity={0.24} />
          <circle r={400} fill={C.branco} />
          <circle r={400} fill="none" stroke={C.azul} strokeWidth={16} />
          <circle r={350} fill="#E8DFC8" />
          <circle r={325} cy={8} fill="#F4EDDB" />
          <g transform={`rotate(${f < 324 ? f * 2 : 648})`}>
            <path d={mancha(raio + 6, 14 * (1 - bola), f * 0.09)} fill={C.massaSombra} transform="translate(5 12)" opacity={creme} />
            <path d={mancha(raio, 14 * (1 - bola), f * 0.09)} fill={cor} />
            {bola < 1 && creme > 0.3
              ? [80, 140, 200].map((r, i) => (
                  <path
                    key={r}
                    d={`M ${r} 0 A ${r} ${r} 0 0 1 ${-r * 0.6} ${r * 0.8}`}
                    transform={`rotate(${i * 120})`}
                    stroke={C.massaSombra}
                    strokeWidth={13}
                    strokeLinecap="round"
                    fill="none"
                    opacity={0.75 * (1 - bola)}
                  />
                ))
              : null}
          </g>
          {/* manteiga e açúcar */}
          {[[-95, -60, -15, 8], [85, -85, 20, 14], [5, 85, 5, 20]].map(([x, y, g, a]) => {
            const q = cai(f, a);
            return (
              <g key={a} opacity={q.o * t(f, 52, 72, 1, 0)} transform={`translate(${x} ${y}) rotate(${g}) scale(${q.e})`}>
                <rect x={-62} y={-44} width={124} height={100} rx={12} fill="#E5B93C" />
                <rect x={-62} y={-52} width={124} height={96} rx={12} fill={C.manteiga} />
              </g>
            );
          })}
          {new Array(90).fill(0).map((_, i) => {
            const a = random(`ac${i}`) * 6.28;
            const d = Math.sqrt(random(`ad${i}`)) * 215;
            const ini = 25 + random(`at${i}`) * 10;
            return (
              <rect key={i} x={Math.cos(a) * d} y={Math.sin(a) * d - t(f, ini, ini + 7, 90, 0)} width={13} height={13} fill={C.po} stroke="#D8CFB6" strokeWidth={2} opacity={t(f, ini, ini + 2) * t(f, 55, 80, 1, 0)} />
            );
          })}
          {/* ovo, baunilha e sal */}
          <g opacity={ovo.o * ovoSome} transform={`translate(-40 -20) scale(${ovo.e})`}>
            <path d={mancha(135, 9, 2)} fill={C.branco} opacity={0.75} />
            <circle r={66} fill={C.gema} />
            <ellipse cx={-22} cy={-24} rx={16} ry={11} fill="#FFD08A" />
          </g>
          {[[130, 100, 26], [165, 60, 16], [100, 145, 14]].map(([x, y, r], i) => (
            <circle key={r} cx={x} cy={y} r={r * t(f, 146 + i * 3, 154 + i * 3)} fill="#7A3B18" opacity={ovoSome} />
          ))}
          {new Array(26).fill(0).map((_, i) => (
            <rect key={i} x={40 + random(`sx${i}`) * 130} y={-170 + random(`sy${i}`) * 120} width={9} height={9} fill={C.po} opacity={t(f, 162 + i * 0.3, 165 + i * 0.3) * ovoSome} />
          ))}
          {/* Maizena aos poucos */}
          {[[-70, -70, 240], [85, -30, 260], [-15, 80, 280]].map(([x, y, a]) => {
            const q = cai(f, a);
            return (
              <g key={a} opacity={q.o * t(f, a + 18, a + 36, 1, 0)} transform={`translate(${x} ${y}) scale(${q.e})`}>
                <Po r={105} semente="z" />
              </g>
            );
          })}
          {bola > 0 ? (
            <g opacity={bola}>
              <ellipse cx={-75} cy={-90} rx={62} ry={34} fill="#FFF7DC" transform="rotate(-35 -75 -90)" />
            </g>
          ) : null}
          <Colher ang={ang} op={colher} />
        </g>
      </Tela>
      <Sequence durationInFrames={120}>
        <Texto titulo="Bata até virar creme" detalhe="Manteiga + açúcar" />
      </Sequence>
      <Sequence from={120} durationInFrames={120}>
        <Texto titulo="Junte o ovo" detalhe="Mais a baunilha e o sal" />
      </Sequence>
      <Sequence from={240}>
        <Texto titulo="Maizena aos poucos" detalhe="Amasse até soltar das mãos" />
      </Sequence>
    </AbsoluteFill>
  );
};

const interpolateCor = (p: number, a: string, b: string) => {
  const h = (s: string, i: number) => parseInt(s.slice(1 + i * 2, 3 + i * 2), 16);
  return `rgb(${[0, 1, 2].map((i) => Math.round(h(a, i) + (h(b, i) - h(a, i)) * p)).join(",")})`;
};

const Garfo: React.FC = () => (
  <g>
    {[-39, -13, 13, 39].map((x) => (
      <rect key={x} x={x - 7} y={-75} width={14} height={120} rx={7} fill="#C9D2DC" />
    ))}
    <path d="M -46 35 L 46 35 Q 46 105 14 118 L -14 118 Q -46 105 -46 35 Z" fill="#C9D2DC" />
    <rect x={-14} y={105} width={28} height={420} rx={14} fill="#B4BFCB" />
  </g>
);

const Assadeira: React.FC = () => {
  const f = useCurrentFrame();
  const forno = t(f, 146, 162);
  const assado = t(f, 165, 238, 0, 1, Easing.linear);
  const pronto = f >= 246;
  // garfo: uma prensada por fileira, a cada 15 quadros
  const passo = Math.max(0, Math.min(3, Math.floor((f - 70) / 15)));
  const y0 = 810 + passo * 185;
  const garfoY = interpolate(f, [70 + passo * 15, 77 + passo * 15], [Math.max(810, y0 - 185), y0], { ...clamp, easing: sai });
  const aperta = interpolate(f - 70 - passo * 15, [4, 8, 13], [1.18, 0.96, 1.18], clamp);
  const seg = t(f, 165, 238, 0, 15, Easing.linear);
  return (
    <AbsoluteFill style={{ backgroundColor: interpolateCor(forno, C.mesa, C.forno) }}>
      <Tela>
        <g opacity={forno}>
          {[700, 850, 1000, 1150, 1300, 1450].map((y, i) => (
            <rect key={y} x={0} y={y} width={1080} height={16} fill="#FF8A1F" opacity={0.55 + 0.35 * Math.sin(f * 0.15 + i)} />
          ))}
        </g>
        <g transform={`translate(540 1090) scale(${t(f, 0, 16, 0.85, 1)})`}>
          <rect x={-384} y={-396} width={780} height={820} rx={44} fill={C.cacau} opacity={0.25} />
          <rect x={-390} y={-410} width={780} height={820} rx={44} fill="#5E6B7A" />
          
          <rect x={-356} y={-376} width={712} height={752} rx={26} fill="#7A899A" />
        </g>
        {new Array(12).fill(0).map((_, i) => {
          const lin = Math.floor(i / 3);
          const x = 540 + ((i % 3) - 1) * 225;
          const y = 813 + lin * 185;
          const am = t(f, 75 + lin * 15, 79 + lin * 15);
          return (
            <g key={i} transform={`translate(${x} ${y}) scale(${quique(f, 16 + i * 4)})`}>
              <Biscoito r={50 + am * 24} assado={assado} sulcos={am} />
              {am < 1 ? <ellipse cx={-16} cy={-20} rx={13} ry={8} fill="#FFF7DC" opacity={1 - am} /> : null}
            </g>
          );
        })}
        <g opacity={Math.min(t(f, 62, 69), t(f, 130, 138, 1, 0))}>
          {[-1, 0, 1].map((c) => (
            <g key={c} transform={`translate(${540 + c * 225} ${garfoY}) scale(${aperta})`}>
              <Garfo />
            </g>
          ))}
        </g>
      </Tela>
      <Sequence durationInFrames={150}>
        <Texto titulo={"Bolinhas\nde 2 cm"} detalhe="Achate de leve com o garfo" />
      </Sequence>
      <Sequence from={150}>
        <Texto
          cor={C.branco}
          tamanho={150}
          titulo="180 °C"
          detalhe={pronto ? "Pronto!" : `${Math.floor(seg)} min no forno preaquecido`}
        />
        <div
          style={{
            position: "absolute", top: 1530, left: 80, right: 80, textAlign: "center",
            color: C.branco, fontFamily: "Bagel Fat One", fontSize: 76,
          }}
        >
          De 12 a 15 minutos
        </div>
      </Sequence>
    </AbsoluteFill>
  );
};

const Dica: React.FC = () => {
  const f = useCurrentFrame();
  const giro = t(f, 20, 36, 0, 1, Easing.inOut(Easing.cubic));
  const volta = t(f, 60, 74, 0, 1, Easing.inOut(Easing.cubic));
  const p = giro - volta;
  const largura = Math.max(0.03, Math.abs(Math.cos(p * Math.PI)));
  return (
    <AbsoluteFill style={{ backgroundColor: C.azul }}>
      <Tela>
        <circle cx={540} cy={1130} r={420} fill={C.azulEscuro} />
        {/* vapor some enquanto o biscoito esfria */}
        {f >= 60
          ? [-130, 0, 130].map((x, i) => (
              <path
                key={x}
                d={`M ${540 + x} 800 q ${40 * Math.sin(f * 0.12 + i)} -45 0 -90 q ${-40 * Math.sin(f * 0.12 + i)} -45 0 -90`}
                stroke={C.branco} strokeWidth={18} strokeLinecap="round" fill="none"
                opacity={t(f, 68, 76, 0, 0.9) * t(f, 85, 112, 1, 0)}
              />
            ))
          : null}
        <g transform={`translate(540 1130) scale(${largura} 1)`}>
          <Biscoito r={300} virado={p > 0.5} />
        </g>
      </Tela>
      <Sequence durationInFrames={60}>
        <Texto cor={C.branco} titulo={"Dourou embaixo?\nTire do forno"} detalhe="Em cima ele fica clarinho" />
      </Sequence>
      <Sequence from={60}>
        <Texto cor={C.branco} titulo={"Sai mole, firma\nao esfriar"} detalhe="Espere antes de mexer" />
      </Sequence>
    </AbsoluteFill>
  );
};

const PILHA = [[-185, 95], [185, 95], [0, 190], [0, -170], [-160, -90], [160, -90], [0, 10]];

const Final: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: C.mesa }}>
      <Tela>
        <Pano />
        <g transform="translate(540 1130)">
          <circle cx={12} cy={24} r={400} fill={C.cacau} opacity={0.24} />
          <circle r={400} fill={C.branco} />
          <circle r={372} fill="none" stroke={C.azul} strokeWidth={14} />
          {PILHA.map(([x, y], i) => (
            <g key={i} transform={`translate(${x} ${y}) rotate(${random(`g${i}`) * 180}) scale(${quique(f, 2 + i * 4)})`}>
              <Biscoito r={130} />
            </g>
          ))}
        </g>
      </Tela>
      <Texto tamanho={132} titulo="Rende uns 40" detalhe="Salve para fazer depois" />
    </AbsoluteFill>
  );
};

export const BiscoitoMaizena: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.mesa }}>
    <Audio src={staticFile("biscoito/trilha.wav")} />
    <Sequence name="Abertura" durationInFrames={90}><Abertura /></Sequence>
    <Sequence name="Ingredientes" from={90} durationInFrames={180}><Ingredientes /></Sequence>
    <Sequence name="Tigela" from={270} durationInFrames={360}><Tigela /></Sequence>
    <Sequence name="Assadeira e forno" from={630} durationInFrames={270}><Assadeira /></Sequence>
    <Sequence name="Dica" from={900} durationInFrames={120}><Dica /></Sequence>
    <Sequence name="Final" from={1020} durationInFrames={90}><Final /></Sequence>
  </AbsoluteFill>
);
