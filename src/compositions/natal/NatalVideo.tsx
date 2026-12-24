import { AbsoluteFill, Audio, Easing, continueRender, delayRender, interpolate, interpolateColors, random, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Arvore, Banco, Estrela, Laco, Luzes, Neve, Tela, Titulo, Traco, batida, clamp, cor, mix, mola, peles, pontosEstrela, vai } from "./pecas";
import { LogoMola } from "./LogoMola";
import { fontes, textos, type Idioma } from "./textos";
import { CENTRO, MolaViraArvore } from "./MolaViraArvore";

// Vídeo de Natal da Tachi-S: 28 s, 120 bpm (1 compasso = 60 quadros).
// Os quadros abaixo contam a partir da entrada da melodia (ABERTURA = 120).
// -120-0  a logo aparece e a mola dela se solta
//   0-120  a mola vira árvore        120-240  o banco cai e ganha gorro
// 240-360  a família de bancos         360-480  todos entram no presente
// 480-720  o presente estoura, a mola vira a logo

const carrega = (nome: string, arquivo: string) => {
  const espera = delayRender(`fonte ${nome}`);
  new FontFace(nome, `url(${staticFile(`fontes/${arquivo}`)})`).load()
    .then((ft) => { (document.fonts as unknown as { add: (x: FontFace) => void }).add(ft); continueRender(espera); });
};
if (typeof document !== "undefined") {
  carrega("Berkshire Swash", "berkshire-swash.woff2");
  carrega("Kaisei Decol", "kaisei-decol.woff2");
}

const ABERTURA = 120;

type P = { f: number; w: number; h: number; V: boolean; idioma: Idioma };

const linhas = (idioma: Idioma, chave: keyof (typeof textos)["pt"], V: boolean) =>
  textos[idioma][chave].map(([t, emPe, deitado, c]) => ({ t, tam: V ? emPe : deitado, c }));

const posArvore = (V: boolean) => (V ? { x: 0, y: 270, s: 1.35 } : { x: 440, y: 45, s: 1.08 });

// ---------- 1. A mola da logo vira árvore ----------
// Aqui os quadros começam em -120 (4 s de abertura antes da melodia entrar).
const CenaArvore: React.FC<P> = ({ f, w, h, V, idioma }) => {
  const a = posArvore(V);
  const largLogo = V ? 920 : 1200;
  const k = largLogo / 1764;
  const sx = (CENTRO.x - 882) * k;
  const suave = Easing.inOut(Easing.cubic);
  const anda = vai(f, -38, -14, suave); // o símbolo vai para o lugar da árvore e cresce
  const m = vai(f, -12, 26, Easing.inOut(Easing.sin)); // a mola se abre
  const fundo = vai(f, -32, -10, Easing.inOut(Easing.quad));
  const resto = interpolate(f, [24, 54], [0, 6], clamp);
  const partes = (i: number) => (i === 0 ? Math.min(1, resto) : i <= 4 ? 1 : Math.min(1, Math.max(0, resto - (i - 5))));
  const ex = mix(sx, a.x, anda), ey = mix(0, a.y, anda);
  // a árvore é uma mola: estica e comprime quando a estrela chega
  const pulo = 1 + (f > 55 ? Math.exp(-(f - 55) / 14) * Math.sin((f - 55) / 2.6) * -0.13 : 0) + batida(f + 120) * 0.02 * vai(f, 80, 90);
  return (
    <AbsoluteFill style={{ background: cor.creme }}>
      {f < -8 && (
        <Tela w={w} h={h}>
          <circle r={(V ? 640 : 800) * mola(f, -130, 18)} fill="#FFF9EE" />
          <Neve f={f + 120} w={w} h={h} c="#E9D9BC" o={0.8} />
          <LogoMola f={f} ini={-122} largura={largLogo} simbolo={f < -40} letrasSaem={-44} />
        </Tela>
      )}
      {fundo > 0 && (
        <AbsoluteFill style={{ background: cor.vermelho, clipPath: fundo < 1 ? `circle(${fundo * Math.hypot(w, h)}px at ${ex + w / 2}px ${ey + h / 2}px)` : undefined }}>
          <Tela w={w} h={h}>
            {[5, 4, 3, 2, 1].map((i) => (
              <circle key={i} cx={a.x} cy={a.y} r={i * 210 + batida(f + 120) * 14 * vai(f, 40, 60)} fill={i % 2 ? "#AB272C" : cor.vermelho} />
            ))}
            <Neve f={f + 120} w={w} h={h} o={0.7} />
          </Tela>
        </AbsoluteFill>
      )}
      <Tela w={w} h={h}>
        {f >= -40 && f < 26 && (
          <MolaViraArvore m={m} x={ex} y={ey} escala={mix(k, V ? 1.75 : 1.5, anda)} arvore={a}
            c={interpolateColors(f, [-31, -24], [cor.vermelho, cor.creme])} fundo={f < -27 ? cor.creme : cor.vermelho} />
        )}
        {f >= 26 && (
          <g transform={`translate(${a.x} ${a.y + 410 * a.s}) scale(${a.s * (2 - pulo)} ${a.s * pulo}) translate(0 -410)`}>
            <ellipse cy={412} rx={250 * vai(f, 40, 60)} ry={20} fill={cor.vinho} opacity={0.6} />
            <Arvore f={f} p={interpolate(f, [36, 60], [0.4, 1], clamp)} partes={partes} enfeites={60} arame={cor.creme} sombra="#CDA98A" borda={cor.vinho} luz="#fff" tronco={cor.vinho} estrela={mola(f, 55, 8, 160)} />
          </g>
        )}
      </Tela>
      <Titulo f={f} ini={18} fim={104} x={V ? 0 : -430} y={V ? -600 : 0} w={w} h={h}
        fonte={fontes[idioma]} linhas={linhas(idioma, "chegou", V)} />
    </AbsoluteFill>
  );
};

// ---------- 2, 3 e 4. Bancos e presente ----------
const Confete: React.FC<{ f: number; ini: number; x: number; y: number; n?: number }> = ({ f, ini, x, y, n = 110 }) => {
  const t = f - ini;
  if (t < 0 || t > 110) return null;
  const cs = [cor.vermelho, cor.ouro, cor.verdeClaro, cor.verde, cor.ouroClaro];
  return (
    <g>
      {new Array(n).fill(0).map((_, i) => {
        const ang = -Math.PI / 2 + (random(`a${i}`) - 0.5) * 2.6;
        const v = 22 + random(`v${i}`) * 52;
        const freio = (1 - Math.exp(-t * 0.06)) / 0.06;
        const px = x + Math.cos(ang) * v * freio + Math.sin(t / 8 + i) * 14;
        const py = y + Math.sin(ang) * v * freio + 0.16 * t * t;
        const g = t * (6 + random(`g${i}`) * 14) + i * 40;
        return (
          <g key={i} transform={`translate(${px} ${py}) rotate(${g}) scale(1 ${Math.cos(t / 5 + i)})`}>
            {i % 6 === 0 ? <Estrela r={18} c={cs[i % 5]} /> : i % 3 === 0 ? <circle r={11} fill={cs[i % 5]} /> : <rect x={-16} y={-7} width={32} height={14} rx={3} fill={cs[i % 5]} />}
          </g>
        );
      })}
    </g>
  );
};

const posArte = (V: boolean) => (V ? { x: 0, chao: 570 } : { x: 445, chao: 400 });

const CenaBancos: React.FC<P> = ({ f, w, h, V, idioma }) => {
  const { x: ax, chao } = posArte(V);
  const sGrande = V ? 1.18 : 1;
  const sMedio = V ? 0.76 : 0.67;
  const passo = V ? 322 : 282;
  const diag = Math.hypot(w, h);

  // câmera abre do banco sozinho para a família
  const abre = vai(f, 236, 258, Easing.bezier(0.7, 0, 0.2, 1));
  const ouro = vai(f, 238, 262, Easing.inOut(Easing.cubic));
  const s0 = mix(sGrande, sMedio, abre);

  // banco cai e amassa
  const quedaP = interpolate(f, [122, 136], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  const amassa = f >= 136 ? Math.exp(-(f - 136) / 6) * Math.cos((f - 136) / 2.6) * 0.14 : -0.05;
  const gorroP = interpolate(f, [146, 160], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  const gorroMexe = f >= 160 ? Math.exp(-(f - 160) / 12) * Math.sin((f - 160) / 3) * 34 + Math.sin(f / 10) * 5 : -20;

  // o presente
  const caixa = mola(f, 360, 13, 110);
  const tampaP = interpolate(f, [394, 408], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  const bate = f >= 408 ? Math.exp(-(f - 408) / 5) * Math.cos((f - 408) / 2.4) * 0.09 : 0;
  const treme = interpolate(f, [440, 480], [0, 1], clamp);
  const giroCx = Math.sin(f * 1.5) * treme * treme * 5;
  const incha = 1 + treme * treme * 0.12;
  const sCx = V ? 1.25 : 1;
  const L = 330, A = 400; // meia largura e altura da caixa

  const entra = [0, 1, 2].map((i) => interpolate(f, [362 + i * 5, 386 + i * 5], [0, 1], { ...clamp, easing: Easing.inOut(Easing.quad) }));
  const inclina = Math.sin(vai(f, 300, 330) * Math.PI * 0.5) * 6 * (1 - entra[0]);

  let camada: "frente" | "dentro" = "frente";
  const banco = (ordem: number, x: number, esc: number, nasce: number, el: React.ReactNode, giro: number, sy = 0) => {
    const e = entra[ordem];
    if (e >= 1 || (e < 0.5 ? "frente" : "dentro") !== camada) return null;
    return (
      <g transform={`translate(${ax + mix(x, (ordem - 1) * 40, e)} ${chao - Math.sin(e * Math.PI) * (V ? 620 : 420) - e * 40}) rotate(${giro + e * (ordem - 1) * 30}) scale(${esc * nasce * mix(1, 0.5, e) * (1 + sy)} ${esc * nasce * mix(1, 0.5, e) * (1 - sy) * (1 - batida(f) * 0.025 * vai(f, 176, 190))})`}>
        {el}
      </g>
    );
  };
  const nE = mola(f, 254, 10), nD = mola(f, 264, 10);
  // na subida do pulo os bancos passam na frente da caixa; na descida, caem dentro dela
  const bancos = (onde: "frente" | "dentro") => {
    camada = onde;
    return (
      <>
        {f > 252 && banco(0, -passo, sMedio, nE, <Banco estrutura pele={peles.verde} chapeu="rena" chapeuP={mola(f, 268, 8)} />, inclina)}
        {f > 262 && banco(2, passo * 0.94, sMedio * 0.76, nD, <Banco pele={peles.verde} chapeu="noel" mexe={Math.sin(f / 7) * 8} />, -inclina)}
        {f < 396 && banco(1, 0, s0, 1, (
          <g transform={`translate(0 ${-(1 - quedaP) * (V ? 1700 : 1300)})`}>
            <Banco pele={peles.creme} chapeu="noel" chapeuP={f >= 146 ? 1 : 0} chapeuY={-(1 - gorroP) * 900}
              laco={mola(f, 185, 9)} mexe={gorroMexe} />
          </g>
        ), 0, amassa)}
      </>
    );
  };

  return (
    <AbsoluteFill style={{ background: cor.verde }}>
      <Tela w={w} h={h}>
        <circle cx={ax} cy={chao - 480} r={(V ? 470 : 420) * mola(f, 118, 14)} fill="#1B5748" />
        <Neve f={f + 60} w={w} h={h} />
        {/* fundo dourado com anéis (sem raios: lembrariam a bandeira do Sol Nascente) */}
        {ouro > 0 && (
          <g>
            <clipPath id="ouro"><circle cx={ax} cy={chao - 300} r={ouro * diag} /></clipPath>
            <g clipPath="url(#ouro)">
              <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={cor.ouro} />
              {[6, 5, 4, 3, 2, 1].map((i) => (
                <circle key={i} cx={ax} cy={chao - 300} r={i * 200 + batida(f) * 14 + treme * treme * 90} fill={i % 2 ? cor.ouroClaro : cor.ouro} />
              ))}
            </g>
          </g>
        )}
        {/* chão de neve */}
        <path d={`M ${-w / 2} ${chao - 30} Q ${-w / 5} ${chao - 95} 0 ${chao - 45} T ${w / 2} ${chao - 60} V ${h / 2} H ${-w / 2} Z`} fill={cor.creme}
          transform={`translate(0 ${(1 - mola(f, 116, 15)) * 500})`} />
        {f > 236 && <Luzes f={f} w={w + 40} y={V ? -h / 2 + 40 : -h / 2 + 4} p={mola(f, 250, 12) * (1 - vai(f, 470, 480))} fio={cor.verdeEscuro} />}

        {/* interior da caixa, atrás dos bancos */}
        {f >= 360 && f < 408 && (
          <g transform={`translate(${ax} ${chao + (1 - caixa) * 1100}) scale(${sCx})`}>
            <path d={`M ${-L} ${-A} L ${-L + 45} ${-A - 60} H ${L - 45} L ${L} ${-A} Z`} fill={cor.vinho} />
          </g>
        )}

        {bancos("dentro")}

        {/* coração */}
        {f > 310 && f < 372 && (
          <g transform={`translate(${ax + 6} ${(V ? -184 : -258) - Math.sin(f / 8) * 5}) scale(${0.8 * mola(f, 312, 8, 180) * (1 + batida(f) * 0.14) * (1 - vai(f, 360, 370))})`}>
            <path d="M 0 48 C -78 -4 -60 -64 -26 -60 C -10 -58 0 -44 0 -34 C 0 -44 10 -58 26 -60 C 60 -64 78 -4 0 48 Z" fill={cor.vermelho} />
          </g>
        )}

        {/* caixa */}
        {f >= 360 && (
          <g transform={`translate(${ax} ${chao + (1 - caixa) * 1100}) rotate(${giroCx}) scale(${sCx * incha * (1 + bate)} ${sCx * incha * (1 - bate)})`}>
            <rect x={-L} y={-A} width={L * 2} height={A} rx={14} fill={cor.vermelho} />
            <rect x={-L} y={-A} width={L * 2} height={70} fill={cor.vinho} opacity={0.45 * tampaP} />
            {new Array(15).fill(0).map((_, i) => (
              <circle key={i} cx={-L + 70 + (i % 5) * 130} cy={-A + 110 + Math.floor(i / 5) * 115} r={13} fill={cor.creme} opacity={0.3} />
            ))}
            <Traco d={`M 0 ${-A} V 0`} p={vai(f, 414, 424)} c={cor.creme} l={74} cap="butt" />
            {f >= 392 && (
              <g transform={`translate(0 ${-(1 - tampaP) * 1300}) rotate(${(1 - tampaP) * -14})`}>
                <rect x={-L - 28} y={-A - 60} width={L * 2 + 56} height={100} rx={14} fill="#B62A30" />
                <Traco d={`M 0 ${-A - 60} V ${-A + 40}`} p={vai(f, 411, 415)} c={cor.creme} l={74} cap="butt" />
                <g transform={`translate(0 ${-A - 78}) scale(${mola(f, 425, 8, 150) * 1.25})`}><Laco c={cor.creme} s={cor.cremeSombra} /></g>
              </g>
            )}
          </g>
        )}
        {bancos("frente")}
      </Tela>
      <Titulo f={f} ini={140} fim={232} x={V ? 0 : -450} y={V ? -640 : 0} w={w} h={h}
        fonte={fontes[idioma]} linhas={linhas(idioma, "lugar", V)} />
      <Titulo f={f} ini={258} fim={356} x={V ? 0 : -450} y={V ? -500 : 20} w={w} h={h}
        fonte={fontes[idioma]} linhas={linhas(idioma, "lado", V)} />
      <Titulo f={f} ini={376} fim={468} x={V ? 0 : -450} y={V ? -510 : 20} w={w} h={h}
        fonte={fontes[idioma]} linhas={linhas(idioma, "obrigado", V)} />
    </AbsoluteFill>
  );
};

// ---------- 5. Logo e Feliz Natal ----------
const CenaFinal: React.FC<P> = ({ f, w, h, V, idioma }) => {
  const { x: ax, chao } = posArte(V);
  const vaiLugar = vai(f, 536, 556, Easing.bezier(0.7, 0, 0.2, 1));
  const lx = mix(0, V ? 0 : -430, vaiLugar);
  const ly = mix(V ? -60 : 0, V ? 34 : 206, vaiLugar);
  const lw = mix(V ? 900 : 1150, V ? 720 : 640, vaiLugar);
  const morro = mola(f, 560, 15, 90);
  const cy = V ? 690 : 400;
  const e = V ? 0.6 : 0.56;
  const cx = V ? 0 : ax + 15;
  const pulsa = `1 ${1 - batida(f) * 0.03 * (1 - vai(f, 660, 690))}`;
  const topo = V ? cy - 45 : cy - 30;
  return (
    <AbsoluteFill style={{ background: cor.creme }}>
      <Tela w={w} h={h}>
        <circle cx={lx} cy={V ? -200 : 0} r={(V ? 760 : 900) * mola(f, 482, 16)} fill="#FFF9EE" />
        <Neve f={f} w={w} h={h} c="#E9D9BC" o={0.8} />
        <circle cx={V ? 0 : 500} cy={(V ? 905 : 420) + (1 - morro) * 900} r={V ? 750 : 575} fill="#F3D592" />
        <Luzes f={f} w={w + 40} y={V ? -h / 2 + 40 : -h / 2 + 4} p={mola(f, 552, 12)} fio={cor.verdeEscuro} />
        <g transform={`translate(0 ${(1 - morro) * 700})`}>
          <path d={`M ${-w / 2} ${topo + 40} Q ${cx - 200} ${topo - 90} ${cx + 180} ${topo - 10} T ${w / 2 + 40} ${topo + 10} V ${h / 2} H ${-w / 2} Z`} fill={cor.verde} />
          <path d={`M ${-w / 2} ${topo + 110} Q ${cx - 60} ${topo + 10} ${w / 2 + 40} ${topo + 80} V ${h / 2} H ${-w / 2} Z`} fill={cor.verdeEscuro} />
        </g>
        {f > 560 && (
          <g transform={`translate(0 ${(1 - morro) * 700})`}>
            <g transform={`translate(${cx + (V ? 326 : 268)} ${cy - 20}) scale(${(V ? 0.62 : 0.68) * mola(f, 572, 11)}) translate(0 -410)`}>
              <Arvore f={f} p={vai(f, 574, 606, Easing.linear)} enfeites={600} arame="#B9282E" sombra={cor.vinho} borda="#4E0B10" luz="#E0676B" tronco={cor.marrom} estrela={mola(f, 604, 8, 160)} />
            </g>
            <g transform={`translate(${cx - (V ? 370 : 330)} ${cy + 10}) scale(${e * mola(f, 576, 10)}) scale(${pulsa})`}><Banco estrutura pele={peles.verde} chapeu="rena" /></g>
            <g transform={`translate(${cx - (V ? 130 : 108)} ${cy + 26}) scale(${e * mola(f, 582, 10)}) scale(${pulsa})`}><Banco pele={peles.creme} chapeu="noel" laco={1} mexe={Math.sin(f / 10) * 6} /></g>
            <g transform={`translate(${cx + (V ? 84 : 92)} ${cy + 36}) scale(${e * 0.74 * mola(f, 588, 10)}) scale(${pulsa})`}><Banco pele={peles.verde} chapeu="noel" mexe={Math.sin(f / 8) * 6} /></g>
          </g>
        )}
        <g transform={`translate(${lx} ${ly})`}><LogoMola f={f} ini={488} largura={lw} /></g>
        {/* brilhos na nota final */}
        {[[-0.4, -0.7], [0.42, -0.55], [-0.45, -0.1], [0.45, -0.18]].map(([a, b], i) => {
          const t = interpolate(f, [656 + i * 5, 668 + i * 5, 690 + i * 5], [0, 1, 0], clamp);
          const px = V ? a * w * 1.02 : -430 + a * 1000, py = V ? b * 960 : b * 560;
          return <path key={i} transform={`translate(${px} ${py}) scale(${t}) rotate(${f * 2})`} d="M 0 -46 Q 6 -6 46 0 Q 6 6 0 46 Q -6 6 -46 0 Q -6 -6 0 -46 Z" fill={cor.ouro} />;
        })}
        <Confete f={f} ini={480} x={ax} y={chao - 350} />
      </Tela>
      <Titulo f={f} ini={540} x={V ? 0 : -430} y={V ? -490 : -225} w={w} h={h} passo={1.8}
        fonte={fontes[idioma]} linhas={linhas(idioma, "feliz", V)} />
      <Titulo f={f} ini={572} x={V ? 0 : -430} y={V ? -146 : 44} w={w} h={h}
        fonte={fontes[idioma]} linhas={linhas(idioma, "ano", V)} />
    </AbsoluteFill>
  );
};

export const NatalVideo: React.FC<{ idioma: Idioma }> = ({ idioma }) => {
  const f = useCurrentFrame() - ABERTURA;
  const { width: w, height: h } = useVideoConfig();
  const V = h > w;
  const p = { f, w, h, V, idioma };
  const a = posArvore(V);
  const ex = a.x + w / 2, ey = a.y - 372 * a.s + h / 2;
  const diag = Math.hypot(w, h);
  const recorte = (ini: number) => {
    const t = vai(f, ini, ini + 18, Easing.in(Easing.cubic));
    return `polygon(${pontosEstrela(20 + t * diag * 2.3, t * 70).map(([x, y]) => `${x + ex}px ${y + ey}px`).join(",")})`;
  };
  const arte = posArte(V);
  const estouro = vai(f, 480, 494, Easing.out(Easing.cubic));
  return (
    <AbsoluteFill style={{ background: cor.vermelho }}>
      <Audio src={staticFile("natal-trilha.wav")} />
      {f < 126 && <CenaArvore {...p} />}
      {f >= 102 && f < 126 && <AbsoluteFill style={{ background: cor.ouro, clipPath: recorte(102) }} />}
      {f >= 107 && f < 496 && (
        <AbsoluteFill style={{ clipPath: f < 126 ? recorte(107) : undefined }}><CenaBancos {...p} /></AbsoluteFill>
      )}
      {f >= 480 && (
        <AbsoluteFill style={{ clipPath: f < 496 ? `circle(${estouro * diag}px at ${arte.x + w / 2}px ${arte.chao - 300 + h / 2}px)` : undefined }}>
          <CenaFinal {...p} />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
