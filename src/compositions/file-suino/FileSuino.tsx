import React from "react";
import { AbsoluteFill, Audio, Easing, Sequence, continueRender, delayRender, interpolate, random, spring, staticFile, useCurrentFrame } from "remotion";
import { Alho, Batata, COR as C, Cebola, Farelos, File, Limao, Maca, Medalhao, Panela, Pote, Prato, Salsinha, Tigela, Vapor } from "./arte";

// Fonte Bricolage Grotesque (licença OFL), guardada no projeto para não depender da internet.
const fontFamily = "Bricolage";
if (typeof document !== "undefined") {
  const espera = delayRender("Carregando a fonte");
  new FontFace(fontFamily, `url(${staticFile("file-suino/bricolage.woff2")})`, { weight: "200 800" })
    .load()
    .then((f) => { (document.fonts as unknown as Set<FontFace>).add(f); continueRender(espera); });
}

const S = (n: number) => Math.round(n * 30);
const TROCA = 12;
const som = (n: string) => staticFile(`file-suino/${n}`);
const go = (f: number, a: number, b: number, de = 0, ate = 1) =>
  interpolate(f, [a, b], [de, ate], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.3, 0, 0.2, 1) });
const pop = (f: number, em: number) => (f < em ? 0 : spring({ frame: f - em, fps: 30, config: { damping: 13, stiffness: 150 } }));

// Palco: desenho ocupa a tela toda, com o centro em (540, 960).
const Palco: React.FC<{ children: React.ReactNode; y?: number; escala?: number }> = ({ children, y = 940, escala = 1 }) => (
  <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, fontFamily }}>
    <g transform={`translate(540 ${y}) scale(${escala})`}>{children}</g>
  </svg>
);

const Titulo: React.FC<{ n?: number; children: React.ReactNode; cor: string }> = ({ n, children, cor }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", top: 190, left: 80, right: 80, color: cor, display: "flex", alignItems: "center", gap: 30, translate: `0px ${go(f, 6, 20, 60, 0)}px`, opacity: go(f, 6, 16) }}>
      {n && <div style={{ fontSize: 210, fontWeight: 800, lineHeight: 0.8, letterSpacing: -8 }}>{n}</div>}
      <div style={{ fontSize: 100, fontWeight: 800, lineHeight: 0.98, letterSpacing: -3, textWrap: "balance" }}>{children}</div>
    </div>
  );
};

// Legendas de baixo. Cada uma entra no seu tempo e troca a anterior.
const Falas: React.FC<{ itens: [number, string, string?][]; cor: string }> = ({ itens, cor }) => {
  const f = useCurrentFrame();
  const i = itens.reduce((a, [t], k) => (f >= S(t) ? k : a), -1);
  if (i < 0) return null;
  const [t, a, b] = itens[i];
  return (
    <div style={{ position: "absolute", top: 1400, left: 80, right: 110, color: cor, opacity: go(f, S(t), S(t) + 6), translate: `0px ${go(f, S(t), S(t) + 10, 34, 0)}px` }}>
      <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.04, letterSpacing: -2, textWrap: "balance" }}>{a}</div>
      {b && <div style={{ fontSize: 50, fontWeight: 600, lineHeight: 1.18, marginTop: 16, textWrap: "balance" }}>{b}</div>}
    </div>
  );
};

const Abertura = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: C.verde }}>
      <Palco y={1150} escala={go(f, 0, 110, 1.12, 1)}><g transform={`rotate(${go(f, 0, 110, -8, 0)})`}><Prato /></g></Palco>
      <div style={{ position: "absolute", top: 180, left: 80, right: 80, color: C.claro, fontWeight: 800, letterSpacing: -5, lineHeight: 0.92, fontSize: 150 }}>
        Filé mignon<br /><span style={{ color: C.mostarda }}>suíno</span>
      </div>
      <div style={{ position: "absolute", top: 1660, left: 80, right: 110, color: C.claro, fontSize: 54, fontWeight: 600, lineHeight: 1.15 }}>
        Prato de chef, para duas pessoas, com compra de mercado
      </div>
    </AbsoluteFill>
  );
};

const LISTA: [React.ReactNode, string, string][] = [
  [<g transform="scale(.36)"><File id="lista" /></g>, "Filé suíno", "500 g"],
  [<Batata />, "Batata", "300 g"],
  [<Maca />, "Maçã verde", "1"],
  [<Cebola />, "Cebola", "½ pequena"],
  [<Alho />, "Alho", "½ dente"],
  [<Salsinha />, "Salsinha", "1½ colher"],
  [<Pote cor="#E9A23B" tampa="#C0392B" texto="panko" />, "Panko", "½ xícara"],
  [<Pote cor="#FFE680" tampa={C.tomate} texto="most." />, "Mostarda", "3 colh. (chá)"],
  [<Pote cor="#FFFFFF" tampa="#3568B5" texto="creme" />, "Creme de leite", "55 ml"],
  [<Pote cor="#D98A1C" tampa="#6B4423" texto="mel" />, "Mel", "½ colher"],
  [<Pote cor="#B5321F" tampa="#7E1F13" texto="caldo" tinta="#fff" />, "Caldo em pó", "½ sachê"],
  [<Limao />, "Limão", "1 colh. (chá)"],
];
const Ingredientes = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: C.mostarda }}>
      <Titulo cor={C.tinta}>O que vai no prato</Titulo>
      <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, fontFamily }}>
        {LISTA.map(([d, nome, q], i) => (
          <g key={nome} transform={`translate(${215 + (i % 3) * 325} ${540 + Math.floor(i / 3) * 312})`}>
            <g transform={`scale(${pop(f, 14 + i * 5) * 0.82})`}>{d}</g>
            <g opacity={go(f, 18 + i * 5, 26 + i * 5)} textAnchor="middle" fill={C.tinta}>
              <text y={134} fontSize={42} fontWeight={800}>{nome}</text>
              <text y={180} fontSize={38} fontWeight={600}>{q}</text>
            </g>
          </g>
        ))}
      </svg>
      <div style={{ position: "absolute", top: 1705, left: 80, right: 80, fontSize: 39, fontWeight: 600, color: C.tinta, opacity: go(f, 80, 92), textAlign: "center" }}>
        E mais: margarina, azeite, sal, pimenta e tomilho
      </div>
    </AbsoluteFill>
  );
};

const Pure = () => {
  const f = useCurrentFrame();
  const m = go(f, S(3), S(4.3));
  return (
    <AbsoluteFill style={{ background: C.maca }}>
      <Titulo n={1} cor={C.verde}>Purê de batata e maçã</Titulo>
      <Palco>
        {/* Batata e maçã cozinham em panelas separadas e depois se juntam. */}
        {[0, 1].map((k) => (
          <g key={k} opacity={1 - go(f, S(3.2), S(3.7))} transform={`translate(${(k ? 1 : -1) * (1 - m) * 215} ${(k ? 1 : -1) * (1 - m) * 170}) scale(${k ? 0.56 : 0.72})`}>
            <Panela fundo="#C9D6D6">
              <circle r={330} fill="#DCEBEA" />
              {new Array(12).fill(0).map((_, i) => {
                const a = i * 2.4, r = 74 * Math.sqrt(i + 0.4);
                return <g key={i} transform={`translate(${Math.cos(a) * r} ${Math.sin(a) * r + Math.sin(f / 5 + i) * 5}) rotate(${i * 47}) scale(${pop(f, 16 + i * 2 + k * 8) * (k ? 1.35 : 1.1)})`}>
                  {k
                    ? <path d="M-52 20 C-40 -44 40 -44 52 20 Q0 -4 -52 20Z" fill="#F4F6CF" stroke="#C5D777" strokeWidth={8} />
                    : <rect x={-44} y={-40} width={88} height={80} rx={14} fill="#F1D27C" stroke="#DDB653" strokeWidth={6} />}
                </g>;
              })}
            </Panela>
          </g>
        ))}
        <g opacity={go(f, S(3.2), S(3.7))}><Panela fundo="#C9D6D6">
          <g transform={`scale(${m}) rotate(${go(f, S(3), S(7), -120, 60)})`}>
            <circle r={318} fill="#F6E3A1" />
            <path d="M0 0 C60 -40 110 30 50 90 C-40 170 -190 90 -180 -50 C-170 -210 60 -270 200 -140" stroke="#E5CB78" strokeWidth={22} fill="none" strokeLinecap="round" />
            <path d="M14 -8 C80 -50 140 40 70 110 C-40 210 -220 110 -210 -60" stroke="#FFF4CB" strokeWidth={16} fill="none" strokeLinecap="round" />
          </g>
          <g opacity={go(f, S(4.2), S(4.5)) * go(f, S(6), S(6.6), 1, 0)}>
            <rect x={-70} y={-150} width={110} height={76} rx={14} fill="#FFD84A" transform={`rotate(12) scale(${pop(f, S(4.2))})`} />
          </g>
        </Panela></g>
        <Vapor f={f} xs={[-140, 20, 170]} />
      </Palco>
      <Falas cor={C.verde} itens={[
        [0.6, "Cozinhe até amaciar", "Batata em água com sal. Em outra panela, a maçã sem casca, tampada, com 2 colheres de água."],
        [3.8, "Peneire e misture", "25 g de margarina e 40 ml de creme de leite quente. Sal só no fim."],
      ]} />
    </AbsoluteFill>
  );
};

const Crosta = () => {
  const f = useCurrentFrame();
  const mix = go(f, S(3.2), S(4.6));
  return (
    <AbsoluteFill style={{ background: C.tomate }}>
      <Titulo n={2} cor={C.claro}>Crosta de ervas</Titulo>
      <Palco>
        <Tigela>
          <g transform={`rotate(${mix * 200})`}>
            <Farelos n={520} cx={0} cy={0} rx={250} ry={250} seed="tig" ervas={0} p={go(f, 14, 40)} tam={1.5} />
            <g opacity={mix}><Farelos n={620} cx={0} cy={0} rx={256} ry={256} seed="mix" ervas={0.38} tam={1.5} /></g>
          </g>
          <g opacity={1 - mix}>
            <g transform={`translate(-100 -70) scale(${pop(f, S(1.4)) * 1.15})`}><Salsinha /></g>
            <g transform={`translate(110 -60) scale(${pop(f, S(1.9)) * 0.7}) rotate(20)`}><Alho /></g>
            <path d="M-120 130 C-40 90 60 170 150 110" stroke="#C9B21E" strokeWidth={34} strokeLinecap="round" fill="none" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - go(f, S(2.3), S(2.9))} opacity={f > S(2.3) ? 0.9 : 0} />
          </g>
        </Tigela>
      </Palco>
      <Falas cor={C.claro} itens={[
        [0.6, "½ xícara de panko", "1½ colher de salsinha, ½ colher de tomilho e ½ dente de alho ralado"],
        [3.4, "1 colher de azeite", "Misture com uma pitada de sal até virar uma farofa úmida."],
      ]} />
    </AbsoluteFill>
  );
};

const Selar = () => {
  const f = useCurrentFrame();
  const vira = go(f, S(2.5), S(3));
  const lado = Math.cos(vira * Math.PI);
  const dour = vira < 0.5 ? go(f, S(0.8), S(2.3), 0, 0.45) : go(f, S(3), S(4.5), 0.75, 1);
  return (
    <AbsoluteFill style={{ background: C.tinta }}>
      <Titulo n={3} cor={C.mostarda}>Sele na frigideira</Titulo>
      <Palco>
        <Panela r={390} fundo="#4A4B4E">
          <ellipse rx={345} ry={170} fill="#D9A92E" opacity={0.35} />
          {new Array(26).fill(0).map((_, i) => {
            const a = random(`b${i}`) * 6.28, t = ((f + i * 7) % 20) / 20;
            return <circle key={i} cx={Math.cos(a) * 320} cy={Math.sin(a) * 165} r={4 + t * 13} fill="none" stroke="#FFE7A0" strokeWidth={4} opacity={f > 20 ? 1 - t : 0} />;
          })}
          <g transform={`translate(${Math.sin(f * 1.7) * 2} ${-Math.sin(vira * Math.PI) * 150}) scale(.94 ${Math.max(0.12, Math.abs(lado)) * 0.94})`}><File id="selar" dourado={dour} /></g>
        </Panela>
        <Vapor f={f} xs={[-190, -30, 150]} y={-90} />
      </Palco>
      <Falas cor={C.claro} itens={[
        [0.6, "Bem quente, com azeite", "Tempere com sal e pimenta. 1 a 2 minutos de cada lado."],
        [3.2, "Não lave a frigideira", "Esse dourado do fundo vira o molho."],
      ]} />
    </AbsoluteFill>
  );
};

const Forno = () => {
  const f = useCurrentFrame();
  const temp = Math.round(go(f, S(4), S(6.2), 20, 63));
  const term = go(f, S(3.4), S(3.9));
  return (
    <AbsoluteFill style={{ background: C.rosa }}>
      <Titulo n={4} cor={C.tinta}>Crosta e forno a 200 °C</Titulo>
      <Palco>
        <rect x={-440} y={-270} width={900} height={580} rx={50} fill="#000" opacity={0.18} />
        <rect x={-450} y={-300} width={900} height={580} rx={50} fill="#5B5E63" />
        <rect x={-415} y={-265} width={830} height={510} rx={34} fill="#7B7F85" />
        <rect x={-415} y={-265} width={830} height={510} rx={34} fill="#FF7A1A" opacity={go(f, S(3.6), S(5)) * (0.3 + Math.sin(f / 7) * 0.05)} />
        <g transform="scale(1.1)"><File id="forno" dourado={1} mostarda={go(f, S(0.5), S(1.4))} crosta={go(f, S(1.7), S(3.1))} /></g>
        <g opacity={term} transform={`translate(${40 + (1 - term) * 160} ${-(1 - term) * 160})`}>
          <path d="M0 0 L150 -190" stroke="#E9EDF0" strokeWidth={14} strokeLinecap="round" />
          <circle cx={205} cy={-262} r={128} fill={C.tinta} /><circle cx={205} cy={-262} r={108} fill={C.claro} />
          <text x={205} y={-236} textAnchor="middle" fontSize={82} fontWeight={800} fill={temp >= 63 ? "#2C7A32" : C.tinta}>{temp}°</text>
        </g>
      </Palco>
      <Falas cor={C.tinta} itens={[
        [0.5, "Mostarda e crosta", "Camada fina de mostarda. Depois aperte a farofa por cima."],
        [3.4, "12 a 18 minutos", "Pronto quando o centro chegar a 63 °C."],
      ]} />
    </AbsoluteFill>
  );
};

const Descanso = () => {
  const f = useCurrentFrame();
  const c = go(f, S(2.2), S(3));
  return (
    <AbsoluteFill style={{ background: C.maca }}>
      <Titulo n={5} cor={C.verde}>Descanse e corte</Titulo>
      <Palco>
        <rect x={-430} y={-290} width={880} height={620} rx={60} fill="#000" opacity={0.16} />
        <rect x={-440} y={-320} width={880} height={620} rx={60} fill="#B97A41" />
        {[-220, -110, 10, 120, 220].map((y) => <path key={y} d={`M-400 ${y} C-200 ${y - 26} 160 ${y + 30} 400 ${y - 6}`} stroke="#A2662F" strokeWidth={7} fill="none" />)}
        <g opacity={1 - go(f, S(2.5), S(2.75))} transform="scale(1.05)"><File id="desc" dourado={1} mostarda={1} crosta={1} /></g>
        {[-1.5, -0.5, 0.5, 1.5].map((k, i) => (
          <g key={k} opacity={go(f, S(2.5), S(2.75))} transform={`translate(${k * (120 + c * 82)} ${i % 2 ? 14 : -14}) scale(.96)`}><Medalhao s={`d${i}`} /></g>
        ))}
        <g transform={`translate(${go(f, S(2), S(2.8), -260, 330)} ${-90 + Math.abs(Math.sin(f / 2.4)) * 70})`} opacity={go(f, S(1.8), S(2)) * go(f, S(2.9), S(3.1), 1, 0)}>
          <path d="M-22 -330 h44 v430 q-44 -20 -44 -90Z" fill="#E9EDF0" /><rect x={-26} y={-520} width={52} height={200} rx={22} fill={C.tinta} />
        </g>
      </Palco>
      <Falas cor={C.verde} itens={[
        [0.5, "Espere 5 a 8 minutos", "Assim o suco fica dentro da carne."],
        [2.7, "Fatias de 3 cm", "O centro fica levemente rosado."],
      ]} />
    </AbsoluteFill>
  );
};

const Molho = () => {
  const f = useCurrentFrame();
  const caldo = go(f, S(2.2), S(3));
  const grosso = go(f, S(4.4), S(5.6));
  const fim = go(f, S(7), S(8));
  return (
    <AbsoluteFill style={{ background: C.mostarda }}>
      <Titulo n={6} cor={C.tinta}>Molho na frigideira</Titulo>
      <Palco>
        <Panela>
          <circle r={330 * caldo} fill="#A4561C" />
          <circle r={330 * grosso} fill="#C07A24" />
          <g transform={`rotate(${f * 1.6})`}>
            <path d="M0 0 C70 -40 120 40 50 100 C-50 180 -210 90 -200 -60 C-190 -220 70 -290 220 -150" stroke="#F3CE84" strokeWidth={30} fill="none" strokeLinecap="round" opacity={fim} />
            {new Array(46).fill(0).map((_, i) => {
              const a = i * 2.4, r = 44 * Math.sqrt(i + 0.5);
              return <rect key={i} x={-15} y={-12} width={30} height={24} rx={7} fill={i % 2 ? "#FBEBC8" : "#EFCB87"} transform={`translate(${Math.cos(a) * r} ${Math.sin(a) * r}) rotate(${i * 50}) scale(${pop(f, 14 + (i % 12) * 2) * (1 - grosso * 0.35)})`} />;
            })}
          </g>
          {[[S(4.3), <Pote cor="#FFE680" tampa={C.tomate} texto="most." />, -110], [S(4.7), <Pote cor="#D98A1C" tampa="#6B4423" texto="mel" />, 110], [S(6.9), <Pote cor="#fff" tampa="#3568B5" texto="creme" />, -110], [S(7.3), <Limao />, 110]].map(([t, d, x], i) => (
            <g key={i} transform={`translate(${x} ${-20}) scale(${pop(f, t as number) * go(f, (t as number) + 36, (t as number) + 46, 1, 0)})`}>{d as React.ReactNode}</g>
          ))}
        </Panela>
        <Vapor f={f} xs={[-170, 150]} />
      </Palco>
      <Falas cor={C.tinta} itens={[
        [0.5, "Refogue ½ cebola", "Pequena, bem picadinha."],
        [2.2, "210 ml de caldo", "Meio sachê em 250 ml de água. Raspe o fundo e deixe engrossar."],
        [4.4, "Mostarda e mel", "1 colher (chá) de mostarda e ½ colher (sopa) de mel."],
        [6.9, "Desligue o fogo", "1 colher (sopa) de creme de leite e 1 colher (chá) de limão."],
      ]} />
    </AbsoluteFill>
  );
};

const Montagem = () => {
  const f = useCurrentFrame();
  const g = S(6.6);
  return (
    <AbsoluteFill style={{ background: C.verde }}>
      {f < g && <Titulo n={7} cor={C.mostarda}>Monte o prato</Titulo>}
      <Palco y={go(f, g, g + 16, 930, 1130)} escala={go(f, g, g + 60, 0.98, 1.1)}>
        <Prato pure={pop(f, 14)} med={[0, 1, 2].map((i) => go(f, S(1.8) + i * 9, S(1.8) + i * 9 + 9))} molho={go(f, S(3.4), S(4.3))} final={pop(f, S(4.9))} />
      </Palco>
      {f < g && <Falas cor={C.claro} itens={[
        [0.4, "Purê na base"], [1.8, "3 medalhões por cima"], [3.4, "Molho em volta", "Nunca sobre a crosta, para ela ficar crocante."], [4.9, "Maçã e salsinha"],
      ]} />}
      {f >= g && <div style={{ position: "absolute", top: 210, left: 80, right: 80, color: C.claro, fontSize: 200, fontWeight: 800, lineHeight: 0.88, letterSpacing: -8, scale: String(0.9 + pop(f, g) * 0.1), transformOrigin: "left top" }}>Bom<br /><span style={{ color: C.mostarda }}>apetite!</span></div>}
    </AbsoluteFill>
  );
};

const CENAS: [React.FC, number][] = [
  [Abertura, 3], [Ingredientes, 6.5], [Pure, 7.5], [Crosta, 6.5], [Selar, 6], [Forno, 7], [Descanso, 5.2], [Molho, 9.8], [Montagem, 10],
];
const INICIO = CENAS.map((_, i) => CENAS.slice(0, i).reduce((a, [, d]) => a + S(d), 0));
export const DURACAO = CENAS.reduce((a, [, d]) => a + S(d), 0);

// Cada cena sobe por cima da anterior.
const Entra: React.FC<{ children: React.ReactNode; primeira: boolean }> = ({ children, primeira }) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{ translate: primeira ? undefined : `0px ${go(f, 0, TROCA, 1920, 0)}px` }}>{children}</AbsoluteFill>;
};

const Efeito: React.FC<{ cena: number; t: number; som: string; v: number }> = ({ cena, t, som: s, v }) => (
  <Sequence from={INICIO[cena] + S(t)}><Audio src={som(s)} volume={v} /></Sequence>
);

export const FileSuino: React.FC = () => (
  <AbsoluteFill style={{ background: C.verde, fontFamily }}>
    {CENAS.map(([Cena, d], i) => (
      <Sequence key={i} from={INICIO[i]} durationInFrames={S(d) + (i < CENAS.length - 1 ? TROCA : 0)}>
        <Entra primeira={i === 0}><Cena /></Entra>
      </Sequence>
    ))}
    <Audio src={som("music-energetic-jazz-funk.mp3")} loop volume={(f) => interpolate(f, [0, 10, DURACAO - 60, DURACAO - 2], [0, 0.55, 0.55, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />
    {CENAS.slice(1).map((_, i) => <Efeito key={i} cena={i + 1} t={0} som="whoosh-soft.wav" v={0.35} />)}
    {[0, 1, 2, 3].map((i) => <Efeito key={i} cena={1} t={0.5 + i * 0.5} som="pop-1.wav" v={0.3} />)}
    <Efeito cena={3} t={1.4} som="pop-1.wav" v={0.35} /><Efeito cena={3} t={1.9} som="pop-1.wav" v={0.35} />
    <Efeito cena={4} t={0.6} som="chiado.wav" v={0.3} />
    <Efeito cena={5} t={6.2} som="bell-ding.wav" v={0.5} />
    <Efeito cena={6} t={2.5} som="impact-wood-light.wav" v={0.5} />
    <Efeito cena={7} t={2.2} som="chiado.wav" v={0.22} />
    {[1.8, 2.1, 2.4].map((t) => <Efeito key={t} cena={8} t={t + 0.25} som="impact-wood-light.wav" v={0.35} />)}
    <Efeito cena={8} t={6.6} som="bell-ding.wav" v={0.5} />
  </AbsoluteFill>
);
