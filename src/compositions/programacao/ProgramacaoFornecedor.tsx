import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ARQUIVO_LOGO } from "../tachis/marca";
import { Cabecalho, Caixa, Fonte, Fundo, Seta, clamp, cores, fonte, useCena } from "./comum";
import { Legenda, LegendasProg } from "./LegendasProg";

// Vídeo explicativo: Programação de Fornecedor (Supplier Schedules) no IFS Cloud.
// Base: documentação IFS Cloud 26R2, seção 8.4.1.1 BDR for Supplier Schedules.
// 106 s a 30 fps, 1920x1080.

export const DURACAO_PROG = 106; // segundos

const LEGENDAS: Legenda[] = [
  { inicio: 0.8, fim: 3.78, texto: "Programação de fornecedor no IFS Cloud." },
  { inicio: 3.68, fim: 6.55, texto: "Passo a passo pelo BDR da documentação." },
  { inicio: 6.6, fim: 10.94, texto: "Hoje o MRP gera uma requisição para cada necessidade." },
  { inicio: 10.84, fim: 14.52, texto: "Na programação, o fornecedor recebe um documento contínuo." },
  { inicio: 14.42, fim: 17.7, texto: "Entregas firmes perto e previsão mais longe." },
  { inicio: 18.4, fim: 22.09, texto: "O MRP gera a programação quando o material é Schedule." },
  { inicio: 22.2, fim: 25.18, texto: "O aprovador revisa e aprova a programação." },
  { inicio: 26.0, fim: 28.89, texto: "As linhas firmes viram linhas do pedido de compra." },
  { inicio: 29.6, fim: 32.66, texto: "O fornecedor recebe por EDI ou relatório." },
  { inicio: 32.6, fim: 35.7, texto: "O template define os horizontes da programação." },
  { inicio: 36.6, fim: 40.79, texto: "Perto: entregas firmes, dia a dia, que viram pedido." },
  { inicio: 40.69, fim: 45.23, texto: "Longe: fabricação, matéria-prima e plano, só como previsão." },
  { inicio: 46.6, fim: 50.1, texto: "Parte 1 do BDR: os cadastros que valem para todos." },
  { inicio: 50.6, fim: 54.54, texto: "O material passa a ter Tipo Fornec. Padrão = Schedule." },
  { inicio: 54.6, fim: 58.37, texto: "Depois: pedido de compra, aprovador e tipos de linha." },
  { inicio: 58.6, fim: 61.28, texto: "Por fim, o template com os horizontes." },
  { inicio: 64.6, fim: 68.3, texto: "Parte 2: o acordo de programação com o fornecedor." },
  { inicio: 68.6, fim: 72.58, texto: "Termos: frequência, dias de buffer e template." },
  { inicio: 72.6, fim: 75.82, texto: "Tolerância: quanto a programação pode variar." },
  { inicio: 76.6, fim: 80.54, texto: "Validar e ativar: só com o acordo ativo o MRP gera." },
  { inicio: 82.6, fim: 86.28, texto: "Em cada material: o pedido de compra e a quantidade máxima." },
  { inicio: 86.8, fim: 91.37, texto: "No MS do banco: time fences em zero e criar em todo o horizonte." },
  { inicio: 94.6, fim: 97.53, texto: "Antes da primeira programação, confira o checklist." },
  { inicio: 98.8, fim: 105.8, texto: "Fonte: documentação IFS Cloud 26R2, BDR 8.4.1.1." },
];

// ---------- Cena 1: abertura ----------
const CenaAbertura: React.FC<{ duracao: number }> = ({ duracao }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const op = useCena(duracao);
  const logo = spring({ frame: frame - 4, fps, config: { damping: 12 } });
  const barra = interpolate(frame, [18, 45], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const titulo = spring({ frame: frame - 24, fps, config: { damping: 15 } });
  const sub = spring({ frame: frame - 40, fps, config: { damping: 15 } });
  const brilho = interpolate(frame, [20, 55], [-30, 130], clamp);
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", fontFamily: fonte, opacity: op }}>
      <div style={{ position: "relative", overflow: "hidden", padding: "6px 30px", opacity: logo, transform: `scale(${0.7 + logo * 0.3})` }}>
        <Img src={staticFile(ARQUIVO_LOGO)} style={{ height: 120, objectFit: "contain" }} />
        <div
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: `${brilho}%`,
            width: 110,
            background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.7), transparent)",
            transform: "skewX(-20deg)",
          }}
        />
      </div>
      <div style={{ marginTop: 26, height: 8, width: 760 * barra, borderRadius: 4, background: `linear-gradient(90deg, ${cores.principal}, ${cores.destaque})` }} />
      <div
        style={{
          marginTop: 40,
          fontSize: 104,
          fontWeight: 900,
          color: cores.texto,
          opacity: titulo,
          transform: `translateY(${(1 - titulo) * 40}px)`,
        }}
      >
        Programação de <span style={{ color: cores.principal }}>Fornecedor</span>
      </div>
      <div
        style={{
          marginTop: 18,
          fontSize: 40,
          fontWeight: 600,
          color: cores.textoSuave,
          letterSpacing: 2,
          opacity: sub,
          transform: `translateY(${(1 - sub) * 20}px)`,
        }}
      >
        IFS Cloud 26R2 · BDR for Supplier Schedules (8.4.1.1)
      </div>
    </AbsoluteFill>
  );
};

// ---------- Cena 2: requisição × programação ----------
const DocMini: React.FC<{ inicio: number; i: number }> = ({ inicio, i }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - inicio, fps, config: { damping: 11 } });
  return (
    <div
      style={{
        width: 120,
        height: 150,
        borderRadius: 12,
        background: "#FFFFFF",
        boxShadow: "0 10px 24px rgba(40,20,20,0.18)",
        border: `3px solid ${cores.textoSuave}66`,
        padding: 14,
        boxSizing: "border-box",
        opacity: s,
        transform: `translateY(${(1 - s) * -120}px) rotate(${(i % 2 ? 1 : -1) * (1 - s) * 18}deg)`,
      }}
    >
      <div style={{ fontSize: 22, fontWeight: 900, color: cores.principal }}>REQ</div>
      {[0, 1, 2].map((k) => (
        <div key={k} style={{ height: 8, borderRadius: 4, background: "#D9D4D4", marginTop: 14, width: `${90 - k * 20}%` }} />
      ))}
    </div>
  );
};

const CenaComparacao: React.FC<{ duracao: number }> = ({ duracao }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const op = useCena(duracao);
  const direita = spring({ frame: frame - 4 * fps, fps, config: { damping: 15 } });
  const linha = interpolate(frame, [4.6 * fps, 7.5 * fps], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const rotulos = spring({ frame: frame - 8 * fps, fps, config: { damping: 14 } });
  return (
    <AbsoluteFill style={{ fontFamily: fonte, opacity: op }}>
      <Cabecalho rotulo="REQUISIÇÃO × PROGRAMAÇÃO" titulo="Duas formas de comprar pelo MRP" />
      <div style={{ position: "absolute", top: 300, left: 120, width: 700 }}>
        <div style={{ fontSize: 44, fontWeight: 900, color: cores.texto }}>Requisição</div>
        <div style={{ fontSize: 30, color: cores.textoSuave, marginTop: 6 }}>uma por necessidade</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 22, marginTop: 34 }}>
          {new Array(8).fill(0).map((_, i) => (
            <DocMini key={i} i={i} inicio={10 + i * 7} />
          ))}
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          top: 300,
          left: 900,
          width: 900,
          opacity: direita,
          transform: `translateX(${(1 - direita) * 120}px)`,
        }}
      >
        <div style={{ fontSize: 44, fontWeight: 900, color: cores.principal }}>Programação de fornecedor</div>
        <div style={{ fontSize: 30, color: cores.textoSuave, marginTop: 6 }}>um documento contínuo</div>
        <div
          style={{
            marginTop: 34,
            height: 322,
            borderRadius: 20,
            background: "#FFFFFF",
            boxShadow: "0 20px 50px rgba(40,20,20,0.2)",
            padding: 34,
            boxSizing: "border-box",
          }}
        >
          <div style={{ fontSize: 26, fontWeight: 800, color: cores.texto }}>Programação · COPO · espuma 114L</div>
          <div style={{ position: "relative", marginTop: 60, height: 70 }}>
            <div style={{ position: "absolute", left: 0, top: 0, height: 70, width: `${32 * linha}%`, borderRadius: "12px 0 0 12px", background: cores.principal }} />
            <div
              style={{
                position: "absolute",
                left: "32%",
                top: 0,
                height: 70,
                width: `${68 * Math.max(0, (linha - 0.32) / 0.68)}%`,
                borderRadius: "0 12px 12px 0",
                background: "repeating-linear-gradient(135deg, #CFC9C9 0 16px, #E3DEDE 16px 32px)",
              }}
            />
          </div>
          <div style={{ display: "flex", marginTop: 22, opacity: rotulos, transform: `translateY(${(1 - rotulos) * 16}px)` }}>
            <div style={{ width: "32%", fontSize: 28, fontWeight: 800, color: cores.principal }}>Firme</div>
            <div style={{ width: "68%", fontSize: 28, fontWeight: 800, color: cores.textoSuave }}>Previsão (plano)</div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- Cena 3: o fluxo ----------
const CenaFluxo: React.FC<{ duracao: number }> = ({ duracao }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const op = useCena(duracao);
  const t = (s: number) => Math.round(s * fps);
  const passos = [
    { t: t(0.6), titulo: "MRP", sub: "material = Schedule", destaque: true },
    { t: t(2.0), titulo: "Programação", sub: "status Entered" },
    { t: t(4.2), titulo: "Aprovador", sub: "status Approved" },
    { t: t(7.6), titulo: "Linhas firmes", sub: "Delivery Authorized" },
    { t: t(9.0), titulo: "Pedido de compra", sub: "linhas liberadas" },
    { t: t(11.4), titulo: "Fornecedor", sub: "EDI DELSCH · CALLOFF", destaque: true },
  ];
  const ponto = interpolate(frame, [t(11.8), t(13.4)], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  return (
    <AbsoluteFill style={{ fontFamily: fonte, opacity: op }}>
      <Cabecalho rotulo="COMO FUNCIONA" titulo="Do MRP até o fornecedor" />
      <Fonte texto="IFS Cloud 26R2 · Procurement" />
      <div style={{ position: "absolute", top: 400, left: 0, right: 0, display: "flex", justifyContent: "center", alignItems: "center", gap: 8 }}>
        {passos.map((p, i) => (
          <div key={p.titulo} style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <Caixa inicio={p.t} titulo={p.titulo} sub={p.sub} destaque={p.destaque} largura={240} altura={170} />
            {i < passos.length - 1 ? <Seta inicio={passos[i + 1].t - 6} /> : null}
          </div>
        ))}
      </div>
      {/* pulso que percorre o fluxo depois que tudo aparece */}
      <div
        style={{
          position: "absolute",
          top: 610,
          left: 160 + 1540 * ponto,
          width: 28,
          height: 28,
          borderRadius: 14,
          background: cores.principal,
          boxShadow: `0 0 0 ${10 + 8 * Math.sin(frame / 3)}px ${cores.principal}33`,
          opacity: ponto > 0 && ponto < 1 ? 1 : 0,
        }}
      />
      <div style={{ position: "absolute", top: 670, left: 160, right: 160, height: 6, borderRadius: 3, background: "#D9D4D4" }}>
        <div style={{ height: 6, borderRadius: 3, width: `${ponto * 100}%`, background: cores.principal }} />
      </div>
    </AbsoluteFill>
  );
};

// ---------- Cena 4: template ----------
const CenaTemplate: React.FC<{ duracao: number }> = ({ duracao }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const op = useCena(duracao);
  const t = (s: number) => Math.round(s * fps);
  const horizontes = [
    { nome: "Firme", detalhe: "5 × 1 dia", blocos: 5, largura: 66, cor: cores.principal, inicio: t(3.8), pedido: true },
    { nome: "Fabricação", detalhe: "4 × 5 dias", blocos: 4, largura: 130, cor: "#6E6A6A", inicio: t(8.0) },
    { nome: "Matéria-prima", detalhe: "1 × 20 dias", blocos: 1, largura: 270, cor: "#9A9595", inicio: t(9.4) },
    { nome: "Plano", detalhe: "1 × 60 dias", blocos: 1, largura: 420, cor: "#BDB7B7", inicio: t(10.8) },
  ];
  const selo = spring({ frame: frame - t(5.6), fps, config: { damping: 10 } });
  return (
    <AbsoluteFill style={{ fontFamily: fonte, opacity: op }}>
      <Cabecalho rotulo="PASSO 7 · SCHEDULE TEMPLATE" titulo="O template: firme perto, plano longe" />
      <Fonte texto="Exemplo da documentação IFS" />
      <div style={{ position: "absolute", top: 380, left: 140, display: "flex", alignItems: "flex-end", gap: 18 }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginRight: 6 }}>
          <div style={{ fontSize: 26, fontWeight: 800, color: cores.texto }}>HOJE</div>
          <div style={{ width: 6, height: 190, background: cores.texto, borderRadius: 3, marginTop: 8 }} />
        </div>
        {horizontes.map((h) => {
          const r = spring({ frame: frame - h.inicio, fps, config: { damping: 15 } });
          return (
            <div key={h.nome} style={{ display: "flex", flexDirection: "column", opacity: r }}>
              <div style={{ fontSize: 32, fontWeight: 900, color: h.pedido ? cores.principal : cores.texto }}>{h.nome}</div>
              <div style={{ fontSize: 24, color: cores.textoSuave, marginBottom: 14 }}>{h.detalhe}</div>
              <div style={{ display: "flex", gap: 6 }}>
                {new Array(h.blocos).fill(0).map((_, k) => {
                  const b = spring({ frame: frame - h.inicio - k * 4, fps, config: { damping: 14 } });
                  return (
                    <div
                      key={k}
                      style={{
                        width: h.largura,
                        height: 110,
                        borderRadius: 10,
                        background: h.cor,
                        transformOrigin: "bottom",
                        transform: `scaleY(${b})`,
                      }}
                    />
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
      <div
        style={{
          position: "absolute",
          top: 640,
          left: 180,
          display: "flex",
          alignItems: "center",
          gap: 18,
          opacity: selo,
          transform: `scale(${0.8 + selo * 0.2})`,
          transformOrigin: "left center",
        }}
      >
        <div style={{ padding: "12px 24px", borderRadius: 999, background: cores.principal, color: "#FFFFFF", fontSize: 30, fontWeight: 800 }}>
          Delivery Authorized = Sim
        </div>
        <div style={{ fontSize: 30, fontWeight: 700, color: cores.texto }}>só esse horizonte vira linha do pedido</div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- Cenas 5 e 6: os passos do BDR ----------
type Passo = { n: number; titulo: string; sub: string; opcional?: boolean; t: number };

const LinhaPasso: React.FC<{ p: Passo }> = ({ p }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - p.t, fps, config: { damping: 15 } });
  const check = interpolate(frame, [p.t + 12, p.t + 24], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 24,
        height: 70,
        padding: "0 26px",
        borderRadius: 16,
        background: p.opcional ? "rgba(255,255,255,0.55)" : "#FFFFFF",
        border: p.opcional ? `3px dashed ${cores.textoSuave}88` : "3px solid transparent",
        boxShadow: p.opcional ? "none" : "0 8px 20px rgba(40,20,20,0.10)",
        opacity: s,
        transform: `translateX(${(1 - s) * -80}px)`,
      }}
    >
      <div
        style={{
          width: 46,
          height: 46,
          borderRadius: 23,
          background: p.opcional ? cores.textoSuave : cores.principal,
          color: "#FFFFFF",
          fontSize: 24,
          fontWeight: 900,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexShrink: 0,
        }}
      >
        {p.n}
      </div>
      <div style={{ fontSize: 32, fontWeight: 800, color: cores.texto, width: 470 }}>{p.titulo}</div>
      <div style={{ fontSize: 27, color: cores.textoSuave, flex: 1 }}>{p.sub}</div>
      {p.opcional ? (
        <div style={{ fontSize: 22, fontWeight: 800, color: cores.textoSuave, letterSpacing: 2 }}>OPCIONAL</div>
      ) : (
        <svg width={40} height={40}>
          <path
            d="M 6 21 L 16 31 L 34 9"
            fill="none"
            stroke={cores.principal}
            strokeWidth={6}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray={50}
            strokeDashoffset={50 * (1 - check)}
          />
        </svg>
      )}
    </div>
  );
};

const CenaPassos: React.FC<{ duracao: number; rotulo: string; titulo: string; passos: Passo[]; largura?: number; extra?: React.ReactNode }> = ({
  duracao,
  rotulo,
  titulo,
  passos,
  largura = 1680,
  extra,
}) => {
  const op = useCena(duracao);
  return (
    <AbsoluteFill style={{ fontFamily: fonte, opacity: op }}>
      <Cabecalho rotulo={rotulo} titulo={titulo} />
      <Fonte texto="BDR for Supplier Schedules · 8.4.1.1" />
      <div style={{ position: "absolute", top: 262, left: 120, width: largura, display: "flex", flexDirection: "column", gap: 12 }}>
        {passos.map((p) => (
          <LinhaPasso key={p.n} p={p} />
        ))}
      </div>
      {extra}
    </AbsoluteFill>
  );
};

const StatusAcordo: React.FC<{ ativa: number }> = ({ ativa }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const entra = spring({ frame: frame - 20, fps, config: { damping: 14 } });
  const v = spring({ frame: frame - ativa, fps, config: { damping: 9 } });
  return (
    <div
      style={{
        position: "absolute",
        top: 330,
        right: 110,
        width: 330,
        padding: 30,
        borderRadius: 22,
        background: "#2B2D31",
        color: "#FFFFFF",
        fontFamily: fonte,
        opacity: entra,
        transform: `translateY(${(1 - entra) * 40}px)`,
        boxShadow: "0 20px 50px rgba(40,20,20,0.25)",
      }}
    >
      <div style={{ fontSize: 24, color: "rgba(255,255,255,0.7)", letterSpacing: 2 }}>STATUS DO ACORDO</div>
      <div style={{ position: "relative", height: 76, marginTop: 20 }}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: 999,
            background: "#6E6A6A",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            fontSize: 36,
            fontWeight: 900,
            opacity: 1 - v,
          }}
        >
          Planned
        </div>
        <div
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: 999,
            background: cores.principal,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            fontSize: 36,
            fontWeight: 900,
            opacity: v,
            transform: `scale(${0.7 + v * 0.3})`,
          }}
        >
          Active ✓
        </div>
      </div>
      <div style={{ fontSize: 24, marginTop: 22, lineHeight: 1.3, color: "rgba(255,255,255,0.85)" }}>
        Só com o acordo ativo o MRP gera programação.
      </div>
    </div>
  );
};

// ---------- Cena 7: por material e MS ----------
const Cartao: React.FC<{ inicio: number; n: string; titulo: string; linhas: string[]; escuro?: boolean }> = ({ inicio, n, titulo, linhas, escuro }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - inicio, fps, config: { damping: 14 } });
  return (
    <div
      style={{
        width: 780,
        height: 470,
        borderRadius: 26,
        padding: 44,
        boxSizing: "border-box",
        background: escuro ? "#2B2D31" : "#FFFFFF",
        boxShadow: "0 24px 60px rgba(40,20,20,0.18)",
        opacity: s,
        transform: `translateY(${(1 - s) * 80}px)`,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ width: 60, height: 60, borderRadius: 30, background: cores.principal, color: "#FFF", fontSize: 30, fontWeight: 900, display: "flex", justifyContent: "center", alignItems: "center" }}>
          {n}
        </div>
        <div style={{ fontSize: 42, fontWeight: 900, color: escuro ? "#FFFFFF" : cores.texto }}>{titulo}</div>
      </div>
      {linhas.map((l, i) => {
        const li = spring({ frame: frame - inicio - 14 - i * 10, fps, config: { damping: 15 } });
        return (
          <div
            key={i}
            style={{
              display: "flex",
              gap: 16,
              marginTop: i === 0 ? 40 : 22,
              fontSize: 32,
              lineHeight: 1.25,
              color: escuro ? "rgba(255,255,255,0.9)" : cores.texto,
              opacity: li,
              transform: `translateX(${(1 - li) * 30}px)`,
            }}
          >
            <div style={{ width: 12, height: 32, marginTop: 4, background: cores.principal, transform: "skewX(-15deg)", flexShrink: 0 }} />
            <div>{l}</div>
          </div>
        );
      })}
    </div>
  );
};

const CenaMaterialMS: React.FC<{ duracao: number }> = ({ duracao }) => {
  const { fps } = useVideoConfig();
  const op = useCena(duracao);
  return (
    <AbsoluteFill style={{ fontFamily: fonte, opacity: op }}>
      <Cabecalho rotulo="POR MATERIAL E NO MS" titulo="Dois ajustes que fecham o cadastro" />
      <div style={{ position: "absolute", top: 300, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 60 }}>
        <Cartao
          inicio={Math.round(0.4 * fps)}
          n="1"
          titulo="Dados de pedido"
          linhas={["Pedido de compra ligado ao material", "Data de início e quantidade máxima", "Atingiu o limite? Ligue um novo pedido"]}
        />
        <Cartao
          inicio={Math.round(4.4 * fps)}
          n="2"
          titulo="MS Nível 1 do banco"
          escuro
          linhas={["Time Fence Demanda = 0", "Time Fence Planejamento = 0", "Create S/P Req Entire Horizon"]}
        />
      </div>
    </AbsoluteFill>
  );
};

// ---------- Cena 8: checklist ----------
const CenaChecklist: React.FC<{ duracao: number }> = ({ duracao }) => {
  const { fps } = useVideoConfig();
  const op = useCena(duracao);
  const itens: Passo[] = [
    { n: 1, titulo: "Módulo ativo no IFS", sub: "TI", t: 0 },
    { n: 2, titulo: "Material = Schedule", sub: "PCM", t: 0 },
    { n: 3, titulo: "Pedido e aprovador", sub: "Compras", t: 0 },
    { n: 4, titulo: "Tipos de linha e template", sub: "PCM · Compras", t: 0 },
    { n: 5, titulo: "Acordo validado e ativo", sub: "Compras", t: 0 },
    { n: 6, titulo: "MS do banco com TF = 0", sub: "PCM", t: 0 },
  ].map((p, i) => ({ ...p, t: Math.round((0.3 + i * 0.5) * fps) }));
  return (
    <AbsoluteFill style={{ fontFamily: fonte, opacity: op }}>
      <Cabecalho rotulo="CHECKLIST" titulo="Antes da primeira programação" />
      <div style={{ position: "absolute", top: 262, left: 120, width: 1680, display: "flex", flexDirection: "column", gap: 12 }}>
        {itens.map((p) => (
          <LinhaPasso key={p.n} p={p} />
        ))}
      </div>
    </AbsoluteFill>
  );
};

// ---------- Cena 9: fechamento ----------
const CenaFinal: React.FC<{ duracao: number }> = ({ duracao }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const entrada = interpolate(frame, [0, 10], [0, 1], clamp);
  const saida = interpolate(frame, [duracao - 15, duracao], [1, 0], clamp);
  const logo = spring({ frame: frame - 6, fps, config: { damping: 12 } });
  const texto = spring({ frame: frame - 22, fps, config: { damping: 15 } });
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", fontFamily: fonte, opacity: entrada * saida }}>
      <div style={{ opacity: logo, transform: `scale(${0.7 + logo * 0.3})` }}>
        <Img src={staticFile(ARQUIVO_LOGO)} style={{ height: 130, objectFit: "contain" }} />
      </div>
      <div style={{ marginTop: 34, fontSize: 40, fontWeight: 800, color: cores.texto, opacity: texto }}>PCM · Treinamento IFS Cloud</div>
      <div style={{ marginTop: 14, fontSize: 28, color: cores.textoSuave, letterSpacing: 4, opacity: texto }}>
        PROGRAMAÇÃO DE FORNECEDOR · BDR 8.4.1.1
      </div>
    </AbsoluteFill>
  );
};

// Volume da trilha: entra e sai suave, baixa por baixo da narração.
const Trilha: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <Audio
      src={staticFile("tachis-trilha.wav")}
      loop
      volume={(f) =>
        interpolate(f, [0, fps, (DURACAO_PROG - 3) * fps, DURACAO_PROG * fps], [0, 0.12, 0.12, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      }
    />
  );
};

// Narração HeyGen (voz Murilo, pt-BR), já alinhada com as legendas.
const Narracao: React.FC = () => <Audio src={staticFile("prog-narracao.wav")} volume={1} />;

export const ProgramacaoFornecedor: React.FC = () => {
  const { fps } = useVideoConfig();
  const s = (seg: number) => Math.round(seg * fps);
  const passos1: Passo[] = [
    { n: 1, titulo: "Supply Code no material", sub: "Tipo Fornec. Padrão = Schedule", t: s(3.8) },
    { n: 2, titulo: "Mensagem EDI no fornecedor", sub: "ORDERS · DELSCH · CALLOFF", opcional: true, t: s(5.2) },
    { n: 3, titulo: "Cabeçalho do pedido de compra", sub: "onde as linhas firmes viram pedido", t: s(8.0) },
    { n: 4, titulo: "Aprovador", sub: "obrigatório no acordo", t: s(9.2) },
    { n: 5, titulo: "Template de tolerância", sub: "se checar por faixa de dias", opcional: true, t: s(10.4) },
    { n: 6, titulo: "Tipo de linha", sub: "Delivery Authorized ou não", t: s(11.2) },
    { n: 7, titulo: "Template da programação", sub: "horizontes e períodos", t: s(12.0) },
  ];
  const passos2: Passo[] = [
    { n: 8, titulo: "Cabeçalho do acordo", sub: "fornecedor e sites", t: s(0.8) },
    { n: 9, titulo: "Padrão de emissão", sub: "ex.: segunda e quinta", opcional: true, t: s(2.2) },
    { n: 10, titulo: "Termos do acordo", sub: "frequência, buffer, template", t: s(4.0) },
    { n: 11, titulo: "Checagem de tolerância", sub: "cumulativa ou por faixa", t: s(8.0) },
    { n: 12, titulo: "Materiais no acordo", sub: "material de compra", t: s(10.0) },
    { n: 13, titulo: "Validar o acordo", sub: "mostra o que falta", t: s(12.0) },
    { n: 14, titulo: "Ativar o acordo", sub: "Planned → Active", t: s(13.2) },
  ];
  return (
    <AbsoluteFill style={{ backgroundColor: cores.fundo }}>
      <Fundo />
      <Trilha />
      <Narracao />
      <Sequence durationInFrames={s(6)}>
        <CenaAbertura duracao={s(6)} />
      </Sequence>
      <Sequence from={s(6)} durationInFrames={s(12)}>
        <CenaComparacao duracao={s(12)} />
      </Sequence>
      <Sequence from={s(18)} durationInFrames={s(14)}>
        <CenaFluxo duracao={s(14)} />
      </Sequence>
      <Sequence from={s(32)} durationInFrames={s(14)}>
        <CenaTemplate duracao={s(14)} />
      </Sequence>
      <Sequence from={s(46)} durationInFrames={s(18)}>
        <CenaPassos duracao={s(18)} rotulo="BDR · PARTE 1" titulo="Cadastros que valem para todos" passos={passos1} />
      </Sequence>
      <Sequence from={s(64)} durationInFrames={s(18)}>
        <CenaPassos
          duracao={s(18)}
          rotulo="BDR · PARTE 2"
          titulo="O acordo com o fornecedor"
          passos={passos2}
          largura={1250}
          extra={<StatusAcordo ativa={s(14.2)} />}
        />
      </Sequence>
      <Sequence from={s(82)} durationInFrames={s(12)}>
        <CenaMaterialMS duracao={s(12)} />
      </Sequence>
      <Sequence from={s(94)} durationInFrames={s(5)}>
        <CenaChecklist duracao={s(5)} />
      </Sequence>
      <Sequence from={s(99)} durationInFrames={s(7)}>
        <CenaFinal duracao={s(7)} />
      </Sequence>
      <LegendasProg legendas={LEGENDAS} />
    </AbsoluteFill>
  );
};
