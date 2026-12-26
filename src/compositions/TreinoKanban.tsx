import { AbsoluteFill, Audio, Easing, Sequence, continueRender, delayRender, interpolate, staticFile, useCurrentFrame } from "remotion";
import { CSSProperties, ReactNode } from "react";
import { Boneco, passos } from "./BonecoPalavra";
import { trava } from "./PalavraAmanha";

// Treinamento (122 s): como montar o kanban automático no IFS Cloud.
// Regras conferidas no manual público IFS Cloud 25R2 (docs.ifs.com). Números fictícios.

const F = "Barlow Semi Condensed";
if (typeof document !== "undefined") {
  const espera = delayRender("fontes do treino");
  Promise.all(
    [500, 700].map((w) => new FontFace(F, `url(${staticFile(`fonts/barlow-${w}.woff2`)})`, { weight: String(w) }).load()),
  ).then((l) => {
    l.forEach((x) => (document.fonts as unknown as Set<FontFace>).add(x));
    continueRender(espera);
  });
}

const C = { parede: "#e2ebe8", chao: "#b4c5c0", tinta: "#0f2f2e", suave: "#47625f", linha: "#c3d1cd", amarelo: "#ffc31f", azul: "#1d66ad", azulEsc: "#144a80", vermelho: "#c02d1b", verde: "#17724a", branco: "#ffffff" };
const solta = { ...trava, easing: Easing.bezier(0.16, 1, 0.3, 1) };
const vaivem = { ...trava, easing: Easing.bezier(0.45, 0, 0.35, 1) };
const entra = (f: number, a: number, d = 18) => interpolate(f, [a, a + d], [0, 1], solta);
const M = 64; // margem lateral

/* ---------- textos ---------- */

const Titulo: React.FC<{ f: number; de?: number; ate?: number; tam?: number; topo?: number; children: ReactNode }> = ({ f, de = 0, ate = 9999, tam = 92, topo = 330, children }) => {
  if (f < de || f >= ate) return null;
  const t = entra(f, de, 16);
  return (
    <div style={{ position: "absolute", left: M, right: M, top: topo, textWrap: "balance", fontSize: tam, lineHeight: 1.04, fontWeight: 700, letterSpacing: "-0.015em", color: C.tinta, opacity: t, transform: `translateY(${(1 - t) * 34}px)` }}>
      {children}
    </div>
  );
};

const Nota: React.FC<{ f: number; de: number; ate?: number; topo?: number; cor?: string; children: ReactNode }> = ({ f, de, ate = 9999, topo = 1420, cor = C.tinta, children }) => {
  if (f < de || f >= ate) return null;
  const t = entra(f, de);
  return (
    <div style={{ position: "absolute", left: M, right: M, top: topo, textWrap: "balance", fontSize: 60, lineHeight: 1.14, fontWeight: 700, color: cor, opacity: t, transform: `translateY(${(1 - t) * 26}px)` }}>
      {children}
    </div>
  );
};

// explicação em palavras simples, logo abaixo do título do passo
const Simples: React.FC<{ f: number; children: ReactNode }> = ({ f, children }) => (
  <div style={{ position: "absolute", left: M, right: M, top: 438, fontSize: 50, lineHeight: 1.16, fontWeight: 500, textWrap: "balance", color: C.azulEsc, opacity: entra(f, 8) }}>{children}</div>
);

const PASSOS = [630, 900, 1230, 1680, 1920, 2190];
const Passo: React.FC = () => {
  const f = useCurrentFrame();
  if (f < PASSOS[0] || f >= PASSOS[5]) return null;
  const n = PASSOS.filter((p) => f >= p).length;
  const t = entra(f, PASSOS[n - 1], 16);
  return (
    <div style={{ position: "absolute", left: M, right: M, top: 176, display: "flex", alignItems: "center", gap: 28 }}>
      <div style={{ width: 118, height: 118, borderRadius: 14, background: C.amarelo, display: "grid", placeItems: "center", fontSize: 92, fontWeight: 700, lineHeight: 1, transform: `rotate(${(1 - t) * -14}deg) scale(${0.8 + 0.2 * t})` }}>{n}</div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 46, fontWeight: 700, marginBottom: 14 }}>Passo {n} de 5</div>
        <div style={{ display: "flex", gap: 10 }}>
          {[1, 2, 3, 4, 5].map((i) => <div key={i} style={{ flex: 1, height: 12, borderRadius: 6, background: i < n ? C.tinta : C.linha, overflow: "hidden" }}><div style={{ height: "100%", width: i === n ? `${t * 100}%` : "0%", background: C.tinta }} /></div>)}
        </div>
      </div>
    </div>
  );
};

/* ---------- telas desenhadas ---------- */

const Tela: React.FC<{ f: number; nome: string; ingles: string; topo?: number; chip?: ReactNode; children: ReactNode }> = ({ f, nome, ingles, topo = 580, chip, children }) => {
  const t = entra(f, 4, 22);
  return (
    <div style={{ position: "absolute", left: 44, right: 44, top: topo, opacity: t, transform: `translateY(${(1 - t) * 90}px)`, borderRadius: 22, overflow: "hidden", background: C.branco, border: `3px solid ${C.tinta}`, boxShadow: "0 26px 50px rgba(15,47,46,.18)" }}>
      <div style={{ background: C.amarelo, color: C.tinta, fontSize: 30, fontWeight: 700, padding: "9px 32px", letterSpacing: "0.02em" }}>TELA ILUSTRATIVA · SIMULAÇÃO</div>
      <div style={{ background: C.tinta, color: C.branco, padding: "22px 32px 24px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ fontSize: 50, fontWeight: 700, lineHeight: 1.1 }}>{nome}</div>
          <div style={{ fontSize: 35, fontWeight: 500, color: "#c5dbd6" }}>No IFS em inglês: {ingles}</div>
        </div>
        {chip}
      </div>
      <div style={{ padding: "14px 32px 28px" }}>{children}</div>
    </div>
  );
};

const Campo: React.FC<{ f: number; de: number; rotulo: string; valor: ReactNode; destaque?: boolean; ultimo?: boolean }> = ({ f, de, rotulo, valor, destaque, ultimo }) => {
  const t = entra(f, de, 14);
  const foco = interpolate(f, [de - 6, de, de + 34, de + 46], [0, 1, 1, destaque ? 1 : 0], trava);
  return (
    <div style={{ position: "relative", padding: "15px 18px 17px", margin: "0 -18px", borderBottom: ultimo ? "none" : `2px solid ${C.linha}` }}>
      <div style={{ position: "absolute", inset: "4px 0", borderRadius: 12, background: "#fff0bf", opacity: foco }} />
      <div style={{ position: "relative", fontSize: 36, fontWeight: 500, color: C.suave, lineHeight: 1.15 }}>{rotulo}</div>
      <div style={{ position: "relative", fontSize: 50, fontWeight: 700, lineHeight: 1.16, minHeight: 58, clipPath: `inset(0 ${(1 - t) * 100}% 0 0)` }}>{valor}</div>
    </div>
  );
};

const Chip: React.FC<{ on: number; a: string; b: string }> = ({ on, a, b }) => (
  <div style={{ fontSize: 40, fontWeight: 700, borderRadius: 12, padding: "10px 22px", background: on > 0.5 ? "#c9f2d9" : "#dfe5e3", color: on > 0.5 ? "#0d5434" : "#3b4b49", transform: `scale(${1 + 0.12 * Math.sin(Math.min(1, on) * Math.PI)})` }}>{on > 0.5 ? b : a}</div>
);

// dedo que toca: chega, aperta no quadro "toque" e sai
const Toque: React.FC<{ f: number; toque: number; x: number; y: number }> = ({ f, toque, x, y }) => {
  const o = interpolate(f, [toque - 24, toque - 14, toque + 14, toque + 24], [0, 1, 1, 0], trava);
  const vem = interpolate(f, [toque - 24, toque - 4], [1, 0], solta);
  const aperta = interpolate(f, [toque - 4, toque, toque + 6], [1, 0.86, 1], trava);
  const onda = interpolate(f, [toque, toque + 20], [0, 1], solta);
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <circle cx={x} cy={y} r={24 + 74 * onda} fill="none" stroke={C.amarelo} strokeWidth={12 * (1 - onda)} opacity={f >= toque ? 1 : 0} />
      <g transform={`translate(${x + 70 * vem} ${y + 120 * vem}) scale(${aperta * 1.25})`} opacity={o}>
        <path d="M -13 2 Q -13 -13 0 -13 Q 13 -13 13 2 V 46 L 48 54 Q 62 58 60 74 L 54 112 Q 50 128 34 128 H 4 Q -8 128 -16 118 L -44 80 Q -50 70 -42 63 Q -33 57 -24 65 L -13 76 Z" fill={C.branco} stroke={C.tinta} strokeWidth={6} strokeLinejoin="round" />
      </g>
    </svg>
  );
};

/* ---------- fábrica ---------- */

const Caixa: React.FC<{ x: number; y: number; n: number; esc?: number }> = ({ x, y, n, esc = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${esc})`}>
    <path d="M -66 -106 H 66 L 60 0 H -60 Z" fill={C.azul} />
    <path d="M -72 -112 H 72 V -98 H -72 Z" fill={C.azulEsc} />
    <rect x={-56} y={-90} width={112} height={76} rx={5} fill="#0c3259" />
    {Array.from({ length: 50 }, (_, i) => (i < n ? <circle key={i} cx={-49.5 + (i % 10) * 11} cy={-22 - Math.floor(i / 10) * 14.6} r={5} fill={C.amarelo} /> : null))}
  </g>
);

const ALMOX = 0;
const LINHA = 680;
const CHAO = 1520;

const Fabrica: React.FC<{ f: number; caixas: number[]; usa?: number; cam: number; op: number; anda: number; leva: number; poe: number; y?: number }> = ({ f, caixas, usa = 0, cam, op, anda, leva, poe, y = 0 }) => {
  const E = 1.36;
  const pe = CHAO + 62;
  const rolo = passos(op - 300, E, 24 * anda);
  const cx = op + 176;
  const alvo = { x: 1186, y: CHAO - 148 };
  const box = { x: cx + 6 + (alvo.x - cx - 6) * poe, y: pe - 66 + (alvo.y - pe + 66) * poe - Math.sin(poe * Math.PI) * 90 };
  const pega = usa * (0.5 + 0.5 * Math.sin(f / 4));
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <g transform={`translate(0 ${y})`}>
        <rect y={CHAO - 26} width={1080} height={900} fill={C.chao} />
        <rect y={CHAO - 26} width={1080} height={10} fill="#8fa6a0" />
        <g transform={`translate(${-cam} 0)`}>
          <path d={`M -40 ${CHAO + 118} H 1900`} stroke={C.amarelo} strokeWidth={18} />
          {/* almoxarifado */}
          <g transform={`translate(0 ${CHAO})`}>
            <path d="M 40 0 V -420 M 296 0 V -420" stroke={C.tinta} strokeWidth={14} />
            {[-14, -154, -294].map((h, i) => (
              <g key={h}>
                <rect x={30} y={h} width={276} height={14} fill="#d8742a" />
                <Caixa x={104} y={h} n={50} esc={0.86} />
                {i === 1 && leva > 0 ? null : <Caixa x={232} y={h} n={50} esc={0.86} />}
              </g>
            ))}
            <rect x={40} y={-506} width={256} height={66} rx={8} fill={C.tinta} />
            <text x={168} y={-458} textAnchor="middle" fontSize={44} fontWeight={700} fill={C.branco}>ALMOX</text>
          </g>
          {/* bancada da linha */}
          <g transform={`translate(0 ${CHAO})`}>
            <path d="M 1130 -140 V 0 M 1520 -140 V 0" stroke={C.tinta} strokeWidth={14} />
            <rect x={1130} y={-62} width={390} height={12} fill={C.suave} />
            <rect x={1100} y={-150} width={450} height={18} rx={4} fill={C.tinta} />
            <path d="M 1190 -430 V -400 M 1460 -430 V -400" stroke={C.tinta} strokeWidth={6} />
            <rect x={1170} y={-506} width={310} height={76} rx={8} fill={C.tinta} />
            <text x={1325} y={-453} textAnchor="middle" fontSize={46} fontWeight={700} fill={C.branco}>LINHA-E14</text>
          </g>
          {caixas.map((n, i) => (i === 0 && poe > 0 && poe < 1 ? null : <Caixa key={i} x={1186 + i * 140} y={CHAO - 150} n={i === 0 && poe >= 1 ? 50 : n} />))}
          <Pessoa f={f} x={1664} y={CHAO + 20} lado={-1} moreno cor={["#3f6f5d", "#5b9079", "#315848"]} mao={{ x: 58 + 14 * pega, y: -36 - 16 * pega }} />
          {/* operador e carrinho */}
          <Pessoa f={f} x={op} y={pe} lado={1} cor={["#d8742a", "#ef9450", "#b45c1c"]} mao={{ x: 66, y: -34 }} pes={anda > 0.05 ? rolo : undefined} />
          <path d={`M ${op + 88} ${pe - 212} H ${op + 104} V ${pe - 44}`} stroke={C.tinta} strokeWidth={11} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <rect x={op + 94} y={pe - 62} width={176} height={18} rx={5} fill={C.tinta} />
          {[op + 124, op + 240].map((x) => <g key={x} transform={`translate(${x} ${pe - 22}) rotate(${((op - 300) / 22) * 57.3})`}><circle r={22} fill={C.tinta} /><circle r={9} fill={C.linha} /><rect x={-2} y={-18} width={4} height={36} fill={C.linha} /></g>)}
          {leva > 0 && poe < 1 ? <Caixa x={box.x} y={box.y} n={50} esc={0.92 + 0.08 * poe} /> : null}
        </g>
      </g>
    </svg>
  );
};

const Pessoa: React.FC<{ f: number; x: number; y: number; lado: number; moreno?: boolean; cor: string[]; mao: { x: number; y: number }; pes?: ReturnType<typeof passos> }> = ({ f, x, y, lado, moreno, cor, mao, pes }) => {
  const E = 1.36;
  const g = (5 * Math.PI) / 180;
  const hx = 1 * Math.cos(g) + 147 * Math.sin(g);
  const hy = 1 * Math.sin(g) - 147 * Math.cos(g);
  return (
    <g>
      <ellipse cx={x} cy={y + 3} rx={70} ry={10} fill={C.tinta} opacity={0.22} />
      <Boneco x={x} y={y} esc={E} lado={lado} gira={0} pes={pes ?? [{ x: 12, y: 0 }, { x: -13, y: 0 }]} inclina={5} mao={mao} maoFundo={{ x: mao.x - 4, y: mao.y - 6 }} calca={["#27414f", "#385a6b"]} sapato={["#1a2a2a", "#33494a"]} roupa={{ cor: cor[0], luz: cor[1], manga: cor[2], mangaFundo: cor[2] }} cabeca={{ f, humor: 0.8, noite: 0, giro: 0, penteado: moreno ? "curto" : "topete", tomPele: moreno ? "moreno" : "claro" }} />
      <g transform={`translate(${x + hx * E * lado} ${y + (hy - 107) * E}) rotate(${5 * lado}) scale(${E * lado} ${E})`}>
        <path d="M -37 4 Q -39 -39 0 -41 Q 39 -39 38 4 Z" fill={C.branco} />
        <path d="M -7 -40 Q 0 -45 7 -40 L 8 4 H -8 Z" fill="#d5dfdc" />
        <path d="M -39 2 H 40 Q 57 4 57 11 H -39 Z" fill="#d5dfdc" />
      </g>
    </g>
  );
};

const Saldo: React.FC<{ n: number; topo: number; o?: number }> = ({ n, topo, o = 1 }) => {
  const baixo = n < 100;
  return (
    <div style={{ position: "absolute", left: M, right: M, top: topo, opacity: o }}>
      <div style={{ display: "flex", alignItems: "baseline", gap: 22, color: baixo ? C.vermelho : C.tinta }}>
        <span style={{ fontSize: 176, fontWeight: 700, lineHeight: 0.9, fontVariantNumeric: "tabular-nums" }}>{Math.round(n)}</span>
        <span style={{ fontSize: 52, fontWeight: 700 }}>peças na linha</span>
      </div>
      <div style={{ position: "relative", height: 40, marginTop: 20, borderRadius: 10, background: C.branco, border: `3px solid ${C.tinta}` }}>
        <div style={{ height: "100%", borderRadius: 6, width: `${(n / 150) * 100}%`, background: baixo ? C.vermelho : C.verde }} />
        <div style={{ position: "absolute", left: "66.667%", top: -16, bottom: -16, width: 8, marginLeft: -4, background: C.tinta }} />
      </div>
      <div style={{ position: "relative", height: 48, marginTop: 14, fontSize: 38, fontWeight: 700 }}>
        <span style={{ position: "absolute", right: "33.333%", transform: "translateX(4px)" }}>ponto de reposição: 100</span>
        <span style={{ position: "absolute", right: 0 }}>150</span>
      </div>
    </div>
  );
};

/* ---------- cenas ---------- */

const Abertura: React.FC = () => {
  const f = useCurrentFrame();
  const n = interpolate(f, [20, 130], [50, 0], trava);
  return (
    <AbsoluteFill>
      <Fabrica f={f} caixas={[Math.round(n), 50, 50]} usa={1} cam={LINHA} op={300} anda={0} leva={0} poe={0} />
      <div style={{ position: "absolute", left: M, right: M, top: 230, fontSize: 168, fontWeight: 700, lineHeight: 0.94, letterSpacing: "-0.025em" }}>A linha pede sozinha</div>
      <div style={{ position: "absolute", left: M, right: M, top: 610, fontSize: 64, fontWeight: 700, lineHeight: 1.14, color: C.azulEsc }}>Kanban automático no IFS Cloud, montado em 5 passos</div>
    </AbsoluteFill>
  );
};

const CICLO = ["A linha usa as peças", "O saldo cai abaixo do mínimo", "A rotina do IFS percebe", "Nasce a tarefa de transporte", "O operador separa, leva e executa"];
const Ciclo: React.FC = () => {
  const f = useCurrentFrame();
  const v = [14, 66, 112, 156, 200];
  const at = v.filter((a) => f >= a).length - 1;
  const n = interpolate(f, [14, 100], [50, 0], trava);
  const n2 = interpolate(f, [100, 112], [50, 42], trava);
  const cam = interpolate(f, [150, 176, 206, 262], [LINHA, ALMOX, ALMOX, LINHA], vaivem);
  const op = interpolate(f, [206, 266], [300, 960], vaivem);
  return (
    <AbsoluteFill>
      <Titulo f={f} topo={190} tam={104}>Como funciona</Titulo>
      <Fabrica f={f} caixas={[Math.round(n), Math.round(n2), 50]} usa={f < 112 ? 1 : 0} cam={cam} op={op} anda={interpolate(f, [206, 214, 258, 266], [0, 1, 1, 0], trava)} leva={f > 190 ? 1 : 0} poe={interpolate(f, [270, 288], [0, 1], vaivem)} y={40} />
      {f >= 170 && f < 222 ? (
        <div style={{ position: "absolute", left: 500, width: 470, top: 1010, borderRadius: 16, padding: "20px 28px 24px", background: C.amarelo, border: `4px solid ${C.tinta}`, opacity: Math.min(entra(f, 170, 10), interpolate(f, [212, 221], [1, 0], trava)), transform: `translateY(${(1 - entra(f, 170, 14)) * -40}px)` }}>
          <div style={{ fontSize: 40, fontWeight: 500 }}>Novo pedido:</div>
          <div style={{ fontSize: 56, fontWeight: 700, lineHeight: 1.1 }}>levar 1 caixa</div>
        </div>
      ) : null}
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <path d={`M ${M + 28} 376 V 832`} stroke={C.linha} strokeWidth={10} />
        <path d={`M ${M + 28} 376 V ${376 + 114 * interpolate(f, v, [0, 1, 2, 3, 4], trava)}`} stroke={C.tinta} strokeWidth={10} />
        {v.map((a, i) => <circle key={i} cx={M + 28} cy={376 + i * 114} r={i === at ? 28 : 20} fill={i <= at ? (i === at ? C.amarelo : C.tinta) : C.branco} stroke={i <= at ? C.tinta : "#8fa6a0"} strokeWidth={7} />)}
      </svg>
      {CICLO.map((t, i) => <div key={t} style={{ position: "absolute", left: M + 88, right: 30, top: 340 + i * 114, fontSize: 60, lineHeight: "72px", fontWeight: i === at ? 700 : 500, color: i <= at ? C.tinta : "#5b736f" }}>{t}</div>)}
    </AbsoluteFill>
  );
};

const P1: React.FC = () => {
  const f = useCurrentFrame();
  const on = interpolate(f, [102, 110], [0, 1], trava);
  return (
    <AbsoluteFill>
      <Titulo f={f}>Ligue a lista de tarefas</Titulo>
      <Simples f={f}>Site é a sua fábrica dentro do IFS. Você liga uma vez só em cada uma.</Simples>
      <Tela f={f} nome="Tipos de tarefa" ingles="Warehouse Task Type Setup" topo={600}>
        <Campo f={f} de={24} rotulo="Site (fábrica)" valor="SITE-01" />
        <Campo f={f} de={44} rotulo="Tipo de tarefa" valor="Transport Task (Transporte)" />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "26px 0 8px" }}>
          <div><div style={{ fontSize: 36, fontWeight: 500, color: C.suave }}>Status</div><div style={{ fontSize: 50, fontWeight: 700, color: on > 0.5 ? C.verde : C.tinta }}>{on > 0.5 ? "Ativo" : "Inativo"}</div></div>
          <div style={{ width: 170, height: 92, borderRadius: 46, background: on > 0.5 ? C.verde : "#93a5a1", position: "relative" }}><div style={{ position: "absolute", top: 9, left: 9 + 78 * on, width: 74, height: 74, borderRadius: 37, background: C.branco }} /></div>
        </div>
      </Tela>
      <Nota f={f} de={122} topo={1310}>Assim o pedido aparece na lista de trabalho do almoxarifado.</Nota>
      <Toque f={f} toque={102} x={900} y={1174} />
    </AbsoluteFill>
  );
};

const P2: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Titulo f={f}>Crie o circuito da peça</Titulo>
      <Simples f={f}>Circuito é a regra: qual peça, de onde ela sai e para onde ela vai.</Simples>
      <Tela f={f} nome="Circuito Kanban" ingles="Kanban Circuit" topo={590}>
        <Campo f={f} de={36} rotulo="Material" valor="ESP-E14-001" />
        <Campo f={f} de={78} rotulo="Local de uso (para onde vai)" valor="LINHA-E14" />
        <Campo f={f} de={120} rotulo="Origem (de onde sai)" valor="Grupo de local ALMOX" />
        <Campo f={f} de={162} rotulo="Ordem de reposição" valor="Tarefa de Transporte" />
        <Campo f={f} de={204} rotulo="Tipo de sinal" valor="Automático (Ponto de Reposição)" destaque ultimo />
      </Tela>
      <Nota f={f} de={232} topo={1540}>O sinal automático é o que faz a linha pedir sozinha.</Nota>
    </AbsoluteFill>
  );
};

const Conta: React.FC<{ f: number; de: number; itens: [string, string][] }> = ({ f, de, itens }) => (
  <div style={{ position: "absolute", left: 44, right: 44, top: 1390, display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
    {itens.map(([a, b], i) => {
      const t = entra(f, de + i * 7, 14);
      const fim = i === itens.length - 1;
      return (
        <div key={i} style={{ opacity: t, transform: `translateY(${(1 - t) * 24}px)`, textAlign: "center", color: fim ? C.azulEsc : C.tinta }}>
          <div style={{ fontSize: 88, fontWeight: 700, lineHeight: 1 }}>{a}</div>
          <div style={{ fontSize: 36, fontWeight: 700, lineHeight: 1.1, marginTop: 10, whiteSpace: "pre-line" }}>{b}</div>
        </div>
      );
    })}
  </div>
);

const P3: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Titulo f={f}>Diga as quantidades</Titulo>
      <Simples f={f}>Ponto de reposição é o mínimo da linha. Abaixo dele, o sistema pede.</Simples>
      <Tela f={f} nome="Quantidades" ingles="Kanban Circuit" topo={590}>
        <Campo f={f} de={20} rotulo="Peças por caixa" valor="50" />
        <Campo f={f} de={40} rotulo="Número de caixas" valor="3 (máximo de 150 peças)" />
        <Campo f={f} de={60} rotulo="Ponto de reposição" valor="100" destaque ultimo />
      </Tela>
      {f < 268 ? (
        <>
          <Nota f={f} de={84} topo={1284}>De onde vem o ponto de 100?</Nota>
          <Conta f={f} de={100} itens={[["200", "usadas\npor dia"], ["×", ""], ["0,25", "do dia\naté repor"], ["+", ""], ["50", "de\nsegurança"], ["=", ""], ["100", "ponto"]]} />
        </>
      ) : (
        <>
          <Nota f={f} de={268} topo={1284}>E as 3 caixas?</Nota>
          <Conta f={f} de={282} itens={[["100", "ponto"], ["+", ""], ["50", "do lote"], ["=", ""], ["150", "máximo"], ["÷", ""], ["50", "por caixa"], ["=", ""], ["3", "caixas"]]} />
        </>
      )}
    </AbsoluteFill>
  );
};

const Botao: React.FC<{ texto: string; ingles: string; forte: boolean; aperta: number }> = ({ texto, ingles, forte, aperta }) => (
  <div style={{ flex: 1, borderRadius: 16, padding: "24px 10px 26px", textAlign: "center", background: forte ? C.azul : C.branco, color: forte ? C.branco : C.azulEsc, border: `4px solid ${C.azul}`, transform: `scale(${1 - 0.05 * aperta})` }}>
    <div style={{ fontSize: 50, fontWeight: 700, lineHeight: 1.1 }}>{texto}</div>
    <div style={{ fontSize: 36, fontWeight: 500 }}>{ingles}</div>
  </div>
);
const aperto = (f: number, t: number) => interpolate(f, [t - 3, t, t + 7], [0, 1, 0], trava);

const P4: React.FC = () => {
  const f = useCurrentFrame();
  const ok = entra(f, 74, 12);
  return (
    <AbsoluteFill>
      <Titulo f={f}>Valide e depois ative</Titulo>
      <Simples f={f}>Validar é pedir para o sistema procurar erros no cadastro.</Simples>
      <Tela f={f} nome="Circuito Kanban" ingles="Kanban Circuit" topo={590} chip={<Chip on={interpolate(f, [130, 138], [0, 1], trava)} a="Inativo" b="Ativo" />}>
        <Campo f={f} de={-60} rotulo="Material" valor="ESP-E14-001" />
        <Campo f={f} de={-60} rotulo="Local de uso" valor="LINHA-E14" ultimo />
        <div style={{ display: "flex", gap: 24, marginTop: 18 }}>
          <Botao texto="1. Validar" ingles="Validate Circuit" forte={f < 74} aperta={aperto(f, 70)} />
          <Botao texto="2. Ativar" ingles="Activate" forte={f >= 74} aperta={aperto(f, 130)} />
        </div>
        <div style={{ height: 66, marginTop: 22, fontSize: 44, fontWeight: 700, color: C.verde, opacity: ok }}>Validação sem erros</div>
      </Tela>
      <Nota f={f} de={152} topo={1420}>Circuito inativo ou suspenso não pede nada.</Nota>
      <Toque f={f} toque={70} x={290} y={1170} />
      <Toque f={f} toque={130} x={790} y={1170} />
    </AbsoluteFill>
  );
};

const P5: React.FC = () => {
  const f = useCurrentFrame();
  const volta = interpolate(f, [70, 130, 150, 210], [0, 0.5, 0.5, 1], vaivem);
  return (
    <AbsoluteFill>
      <Titulo f={f}>Agende a conferência</Titulo>
      <Simples f={f}>Rotina é um programa que roda sozinho, no horário que você marcar.</Simples>
      <Tela f={f} nome="Rotina agendada" ingles="Kanban Reorder Point Request" topo={600}>
        <Campo f={f} de={30} rotulo="O que ela faz" valor="Compara o saldo com o ponto" />
        <Campo f={f} de={56} rotulo="Repetir" valor="A cada 30 minutos (exemplo)" destaque ultimo />
      </Tela>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <g transform="translate(224 1310)" opacity={entra(f, 62)}>
          {[130, 210].map((a) => <circle key={a} r={138 + 46 * interpolate(f, [a, a + 24], [0, 1], solta)} fill="none" stroke={C.amarelo} strokeWidth={26} opacity={interpolate(f, [a, a + 2, a + 26], [0, 1, 0], trava)} />)}
          <circle r={138} fill={C.branco} stroke={C.tinta} strokeWidth={14} />
          <path d={`M 0 0 L 0 -118 A 118 118 0 ${volta % 1 > 0.5 ? 1 : 0} 1 ${118 * Math.sin((volta % 1) * 2 * Math.PI)} ${-118 * Math.cos((volta % 1) * 2 * Math.PI)} Z`} fill={C.amarelo} />
          {Array.from({ length: 12 }, (_, i) => <path key={i} transform={`rotate(${i * 30})`} d={`M 0 -122 V ${i % 3 ? -110 : -98}`} stroke={C.tinta} strokeWidth={8} />)}
          <path transform={`rotate(${volta * 360})`} d="M 0 14 V -92" stroke={C.tinta} strokeWidth={14} strokeLinecap="round" />
          <path transform={`rotate(${270 + volta * 30})`} d="M 0 10 V -58" stroke={C.tinta} strokeWidth={14} strokeLinecap="round" />
          <circle r={13} fill={C.tinta} />
        </g>
      </svg>
      {f >= 100 ? <div style={{ position: "absolute", left: 420, right: 44, top: 1190, fontSize: 70, fontWeight: 700, lineHeight: 1.08, opacity: entra(f, 100), color: C.vermelho }}>É o passo mais esquecido.</div> : null}
      {f >= 134 ? <div style={{ position: "absolute", left: 420, right: 44, top: 1366, fontSize: 54, fontWeight: 500, lineHeight: 1.14, opacity: entra(f, 134) }}>Sem ela, o saldo cai e nenhuma tarefa nasce.</div> : null}
    </AbsoluteFill>
  );
};

const Funciona: React.FC = () => {
  const f = useCurrentFrame();
  const n = interpolate(f, [70, 130, 250, 285, 420, 470], [150, 100, 100, 88, 88, 78], trava);
  const poe = interpolate(f, [552, 572], [0, 1], vaivem);
  const inteiro = Math.round(n);
  const cam = interpolate(f, [396, 424, 446, 532], [LINHA, ALMOX, ALMOX, LINHA], vaivem);
  const op = interpolate(f, [446, 540], [300, 960], vaivem);
  const naoPede = f >= 150 && f < 282;
  const tk = entra(f, 318, 20);
  const total = inteiro + (poe >= 1 ? 50 : 0);
  return (
    <AbsoluteFill>
      <Titulo f={f} ate={136} topo={190}>Agora veja funcionando: a linha começa cheia</Titulo>
      <Titulo f={f} de={136} ate={282} topo={190}>Com 100, o sistema ainda não pede</Titulo>
      <Titulo f={f} de={282} ate={396} topo={190}>Com 88, ele pede uma caixa de 50</Titulo>
      <Titulo f={f} de={396} ate={572} topo={190}>O operador separa, leva e executa</Titulo>
      <Titulo f={f} de={572} topo={190}>78 + 50 = 128. Linha abastecida!</Titulo>
      <Saldo n={total} topo={430} />
      <Fabrica f={f} caixas={[Math.max(0, inteiro - 100), Math.min(50, Math.max(0, inteiro - 50)), Math.min(50, inteiro)]} usa={(f > 70 && f < 130) || (f > 250 && f < 285) || (f > 420 && f < 470) ? 1 : 0} cam={cam} op={op} anda={interpolate(f, [446, 456, 530, 540], [0, 1, 1, 0], trava)} leva={f > 436 ? 1 : 0} poe={poe} y={110} />
      {naoPede ? (
        <div style={{ position: "absolute", left: M, right: M, top: 790, padding: "26px 32px", borderRadius: 18, background: C.tinta, color: C.branco, textWrap: "balance", fontSize: 54, lineHeight: 1.16, fontWeight: 700, opacity: entra(f, 150) }}>Só pede quando o saldo fica abaixo de 100.</div>
      ) : null}
      {f >= 318 ? (
        <div style={{ position: "absolute", left: 44, right: 44, top: 770, borderRadius: 18, overflow: "hidden", background: C.branco, border: `3px solid ${C.tinta}`, opacity: tk, transform: `translateY(${(1 - tk) * -50}px)`, boxShadow: "0 18px 34px rgba(15,47,46,.18)" }}>
          <div style={{ background: C.amarelo, fontSize: 30, fontWeight: 700, padding: "7px 28px" }}>TELA ILUSTRATIVA · SIMULAÇÃO</div>
          <div style={{ padding: "16px 28px 20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ fontSize: 50, fontWeight: 700, lineHeight: 1.15 }}>Tarefa de Transporte 5601</div>
              <div style={{ fontSize: 42, fontWeight: 500, lineHeight: 1.25 }}>50 peças, de A-01-02 para LINHA-E14</div>
            </div>
            <Chip on={interpolate(f, [566, 574], [0, 1], trava)} a="Criada" b="Executada" />
          </div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

const CONFERE = ["A rotina está agendada?", "O circuito está ativo?", "O saldo está abaixo do ponto?", "Tem uma caixa inteira vazia?", "Tem saldo livre na origem?", "Nenhuma tarefa antiga aberta?"];
const NaoGerou: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Titulo f={f} topo={200} tam={124}>Não gerou a tarefa? Confira:</Titulo>
      {CONFERE.map((t, i) => {
        const a = 26 + i * 25;
        const k = entra(f, a, 14);
        const v = interpolate(f, [a + 10, a + 20], [0, 1], trava);
        return (
          <div key={t} style={{ position: "absolute", left: M, right: 30, top: 530 + i * 128, display: "flex", alignItems: "center", gap: 28, opacity: k, transform: `translateX(${(1 - k) * 50}px)` }}>
            <svg width={76} height={76}><rect x={4} y={4} width={68} height={68} rx={12} fill={C.branco} stroke={C.tinta} strokeWidth={7} /><path d="M 19 39 L 33 54 L 58 23" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - v} fill="none" stroke={C.verde} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" opacity={v > 0 ? 1 : 0} /></svg>
            <span style={{ fontSize: 64, fontWeight: 700 }}>{t}</span>
          </div>
        );
      })}
      <Nota f={f} de={196} topo={1360} cor={C.vermelho}>E o saldo da linha precisa estar certo: o consumo tem que ter baixa no sistema.</Nota>
    </AbsoluteFill>
  );
};

const Fecho: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: C.amarelo }}>
      <Titulo f={f} topo={330} tam={150}>Teste com 3 materiais primeiro</Titulo>
      <Nota f={f} de={18} topo={860}>Use o ambiente de teste. Deu certo? Aí sim, ligue para todos.</Nota>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {[0, 1, 2].map((i) => <g key={i} opacity={entra(f, 26 + i * 8)}><Caixa x={226 + i * 314} y={1400 + (1 - entra(f, 26 + i * 8)) * 60} n={50} esc={2} /></g>)}
      </svg>
      <div style={{ position: "absolute", left: M, right: M, top: 1490, fontSize: 38, lineHeight: 1.25, fontWeight: 500 }}>Baseado no manual do IFS Cloud 25R2. Números fictícios. Os nomes das telas podem mudar no seu sistema.</div>
    </AbsoluteFill>
  );
};

const ANTES: [string, string][] = [["Material cadastrado", "A peça já existe no IFS."], ["Locais cadastrados", "O almoxarifado e o ponto da linha."], ["Consumo com baixa", "Usou a peça, o saldo da linha diminui."], ["Estoque próprio", "Material consignado não entra."]];
const Antes: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Titulo f={f} topo={210} tam={124}>Antes de começar, tenha pronto:</Titulo>
      {ANTES.map(([a, b], i) => {
        const k = entra(f, 14 + i * 22, 16);
        return (
          <div key={a} style={{ position: "absolute", left: M, right: M, top: 590 + i * 220, paddingTop: 30, borderTop: `5px solid ${C.tinta}`, opacity: k, transform: `translateY(${(1 - k) * 30}px)` }}>
            <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.05 }}>{a}</div>
            <div style={{ fontSize: 52, fontWeight: 500, lineHeight: 1.25, color: C.suave }}>{b}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

const Forma: React.FC<{ f: number; de: number; topo: number; nome: string; ingles: string; texto: string }> = ({ f, de, topo, nome, ingles, texto }) => {
  const k = entra(f, de, 16);
  return (
    <div style={{ position: "absolute", left: M, right: 40, top: topo, opacity: k, transform: `translateY(${(1 - k) * 30}px)` }}>
      <div style={{ fontSize: 62, fontWeight: 700, lineHeight: 1.08 }}>{nome}</div>
      <div style={{ fontSize: 48, fontWeight: 500, lineHeight: 1.2 }}>{texto}</div>
      <div style={{ fontSize: 36, fontWeight: 500, lineHeight: 1.35, color: C.suave }}>No IFS em inglês: {ingles}</div>
    </div>
  );
};
const Faixa: React.FC<{ f: number; de: number; topo: number; cor: string; children: ReactNode }> = ({ f, de, topo, cor, children }) => (
  <div style={{ position: "absolute", left: 0, right: 0, top: topo, background: cor, color: C.branco, fontSize: 50, fontWeight: 700, padding: `16px ${M}px 18px`, clipPath: `inset(0 ${(1 - entra(f, de, 20)) * 100}% 0 0)` }}>{children}</div>
);
const Outras: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Titulo f={f} topo={190} tam={104}>Outras formas de pedir no automático</Titulo>
      <Faixa f={f} de={16} topo={460} cor={C.azul}>Para abastecer a linha</Faixa>
      <Forma f={f} de={34} topo={572} nome="Kanban com leitura" texto="O operador lê o cartão e o pedido sai na hora." ingles="Electronic" />
      <Forma f={f} de={100} topo={800} nome="Reabastecer zona" texto="O sistema completa o local quando ele baixa." ingles="Refill Putaway Zones" />
      <Faixa f={f} de={170} topo={1040} cor={C.tinta}>Para comprar ou fabricar</Faixa>
      <Forma f={f} de={188} topo={1152} nome="Ponto de pedido" texto="Estoque geral abaixo do mínimo: gera o pedido." ingles="Order Proposal" />
      <Forma f={f} de={254} topo={1380} nome="MRP" texto="Olha o que será produzido e pede o que vai faltar." ingles="Material Requirements Planning" />
    </AbsoluteFill>
  );
};

const CENAS: [React.FC, number, number][] = [[Abertura, 0, 150], [Ciclo, 150, 300], [Antes, 450, 180], [P1, 630, 270], [P2, 900, 330], [P3, 1230, 450], [P4, 1680, 240], [P5, 1920, 270], [Funciona, 2190, 630], [NaoGerou, 2820, 300], [Outras, 3120, 390], [Fecho, 3510, 150]];

export const TreinoKanban: React.FC = () => {
  const raiz: CSSProperties = { background: C.parede, color: C.tinta, fontFamily: `"${F}"` };
  return (
    <AbsoluteFill style={raiz}>
      <Audio src={staticFile("treino-kanban.wav")} />
      {CENAS.map(([Cena, de, dura]) => <Sequence key={de} from={de} durationInFrames={dura}><Cena /></Sequence>)}
      <Passo />
    </AbsoluteFill>
  );
};
