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
import { Cabecalho, Caixa, Fonte, Fundo, Seta, clamp, cores, fonte, useCena } from "../programacao/comum";
import { LegendasProg } from "../programacao/LegendasProg";
import { CENAS, DURACAO_INV, FRASES } from "./tempos";

// Vídeo explicativo: procedimento de inventário com coletor (WADACO) no IFS Applications 9.
// Base: apresentação "Inventario_Coletor_IFS9_TachiS" do PCM.
// Os tempos vêm da narração (tempos.ts): cada animação entra junto com a frase que fala dela.

export { DURACAO_INV };

// Quadro (relativo ao começo da cena) em que a frase i começa, mais um atraso opcional em segundos.
const useFrase = (cena: number) => {
  const { fps } = useVideoConfig();
  return (i: number, mais = 0) => Math.round((FRASES[i].inicio - CENAS[cena] + mais) * fps);
};

const VERDE = "#2E7D4F";

// ---------- Cena 0: abertura ----------
const CenaAbertura: React.FC<{ duracao: number }> = ({ duracao }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const op = useCena(duracao);
  const logo = spring({ frame: frame - 4, fps, config: { damping: 12 } });
  const barra = interpolate(frame, [18, 45], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const titulo = spring({ frame: frame - 24, fps, config: { damping: 15 } });
  const sub = spring({ frame: frame - 40, fps, config: { damping: 15 } });
  const brilho = interpolate(frame, [20, 55], [-30, 130], clamp);
  const foto = spring({ frame: frame - 30, fps, config: { damping: 14 } });
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", fontFamily: fonte, opacity: op, paddingRight: 560 }}>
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
      <div style={{ marginTop: 40, fontSize: 96, fontWeight: 900, color: cores.texto, opacity: titulo, transform: `translateY(${(1 - titulo) * 40}px)` }}>
        Inventário com <span style={{ color: cores.principal }}>Coletor</span>
      </div>
      <div style={{ marginTop: 18, fontSize: 40, fontWeight: 600, color: cores.textoSuave, letterSpacing: 2, opacity: sub, transform: `translateY(${(1 - sub) * 20}px)` }}>
        IFS Applications 9 · WADACO · Procedimento PCM
      </div>
      <Img
        src={staticFile("inv/coletor.png")}
        style={{
          position: "absolute",
          right: 10,
          top: 190,
          height: 660,
          opacity: foto,
          transform: `translateX(${(1 - foto) * 200}px) rotate(${8 - foto * 4}deg)`,
          mixBlendMode: "multiply",
        }}
      />
    </AbsoluteFill>
  );
};

// ---------- Cartão genérico ----------
const Cartao: React.FC<{
  inicio: number;
  n?: string;
  titulo: string;
  linhas: string[];
  escuro?: boolean;
  largura?: number;
  altura?: number;
  corN?: string;
}> = ({ inicio, n, titulo, linhas, escuro, largura = 520, altura = 420, corN = cores.principal }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - inicio, fps, config: { damping: 14 } });
  return (
    <div
      style={{
        width: largura,
        height: altura,
        borderRadius: 26,
        padding: 40,
        boxSizing: "border-box",
        background: escuro ? "#2B2D31" : "#FFFFFF",
        boxShadow: "0 24px 60px rgba(40,20,20,0.18)",
        opacity: s,
        transform: `translateY(${(1 - s) * 80}px)`,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        {n ? (
          <div style={{ width: 58, height: 58, borderRadius: 29, background: corN, color: "#FFF", fontSize: 30, fontWeight: 900, display: "flex", justifyContent: "center", alignItems: "center", flexShrink: 0 }}>
            {n}
          </div>
        ) : null}
        <div style={{ fontSize: 40, fontWeight: 900, lineHeight: 1.05, color: escuro ? "#FFFFFF" : cores.texto }}>{titulo}</div>
      </div>
      {linhas.map((l, i) => {
        const li = spring({ frame: frame - inicio - 12 - i * 8, fps, config: { damping: 15 } });
        return (
          <div
            key={i}
            style={{
              display: "flex",
              gap: 16,
              marginTop: i === 0 ? 34 : 18,
              fontSize: 30,
              lineHeight: 1.25,
              color: escuro ? "rgba(255,255,255,0.9)" : cores.texto,
              opacity: li,
              transform: `translateX(${(1 - li) * 30}px)`,
            }}
          >
            <div style={{ width: 12, height: 30, marginTop: 4, background: cores.principal, transform: "skewX(-15deg)", flexShrink: 0 }} />
            <div>{l}</div>
          </div>
        );
      })}
    </div>
  );
};

// ---------- Cena 1: a proposta ----------
const CenaProposta: React.FC<{ duracao: number }> = ({ duracao }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const op = useCena(duracao);
  const f = useFrase(1);
  const troca = spring({ frame: frame - f(2), fps, config: { damping: 14 } });
  const risco = interpolate(frame, [f(2, 0.8), f(2, 1.3)], [0, 1], clamp);
  const novo = spring({ frame: frame - f(2, 1.6), fps, config: { damping: 12 } });
  return (
    <AbsoluteFill style={{ fontFamily: fonte, opacity: op }}>
      <Cabecalho rotulo="A PROPOSTA" titulo="Contar direto no IFS, sem papel" />
      <div style={{ position: "absolute", top: 262, left: 120, display: "flex", alignItems: "center", gap: 26, opacity: troca }}>
        <div style={{ position: "relative", padding: "12px 26px", borderRadius: 999, background: "#FFFFFF", fontSize: 30, fontWeight: 800, color: cores.textoSuave }}>
          Folha de contagem + digitação
          <div style={{ position: "absolute", left: 18, top: "50%", height: 5, width: `${(100 - 8) * risco}%`, background: cores.principal, borderRadius: 3 }} />
        </div>
        <Seta inicio={f(2, 1.2)} largura={70} />
        <div style={{ padding: "12px 26px", borderRadius: 999, background: cores.principal, color: "#FFF", fontSize: 30, fontWeight: 800, opacity: novo, transform: `scale(${0.8 + novo * 0.2})` }}>
          Coletor online no IFS
        </div>
      </div>
      <div style={{ position: "absolute", top: 370, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 50 }}>
        <Cartao inicio={f(3)} n="1" titulo="Contar no coletor" linhas={["Lê local e peça", "Digita só a quantidade", "Entra no IFS na hora"]} />
        <Cartao inicio={f(4)} n="2" titulo="Validar por tolerância" linhas={["Limites do site", "Em % e em R$", "Fora do limite: rejeita"]} />
        <Cartao inicio={f(5)} n="3" titulo="Aprovar e segregar" escuro linhas={["Quem conta não ajusta", "Recontagem por outro", "Supervisor aprova"]} />
      </div>
    </AbsoluteFill>
  );
};

// ---------- Cena 2: o fluxo ----------
const CenaFluxo: React.FC<{ duracao: number }> = ({ duracao }) => {
  const frame = useCurrentFrame();
  const op = useCena(duracao);
  const f = useFrase(2);
  const passos = [
    { t: f(7), titulo: "Count report", sub: "PCM", destaque: true },
    { t: f(8), titulo: "Contagem", sub: "Operador · coletor" },
    { t: f(9), titulo: "Tolerância?", sub: "IFS automático" },
    { t: f(10), titulo: "Reconta, aprova ou cancela", sub: "Supervisor" },
    { t: f(11), titulo: "Ajusta saldo", sub: "IFS · M1 / M184 / M7" },
    { t: f(12), titulo: "Causas", sub: "PCM · indicadores", destaque: true },
  ];
  const ponto = interpolate(frame, [f(12, 1.0), f(12, 2.4)], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  // Atalho "Sim": dentro da tolerância vai direto para o ajuste.
  const atalho = interpolate(frame, [f(10, 0.2), f(10, 1.0)], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <AbsoluteFill style={{ fontFamily: fonte, opacity: op }}>
      <Cabecalho rotulo="O FLUXO" titulo="Do planejamento ao ajuste" />
      <Fonte texto="Proposta PCM · IFS Apps 9" />
      <div style={{ position: "absolute", top: 400, left: 0, right: 0, display: "flex", justifyContent: "center", alignItems: "center", gap: 6 }}>
        {passos.map((p, i) => (
          <div key={p.titulo} style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <Caixa inicio={p.t} titulo={p.titulo} sub={p.sub} destaque={p.destaque} largura={250} altura={180} />
            {i < passos.length - 1 ? <Seta inicio={passos[i + 1].t - 6} largura={40} /> : null}
          </div>
        ))}
      </div>
      {/* atalho: dentro da tolerância, o IFS ajusta direto */}
      <svg style={{ position: "absolute", top: 300, left: 0 }} width={1920} height={110}>
        <path
          d="M 809 100 C 809 20, 1413 20, 1413 100"
          fill="none"
          stroke={VERDE}
          strokeWidth={5}
          strokeDasharray={600}
          strokeDashoffset={600 * (1 - atalho)}
          strokeLinecap="round"
        />
        <polygon points="1401,86 1413,104 1425,86" fill={VERDE} opacity={atalho > 0.95 ? 1 : 0} />
        <text x={1111} y={30} textAnchor="middle" fontFamily={fonte} fontSize={26} fontWeight={800} fill={VERDE} opacity={atalho}>
          dentro da tolerância
        </text>
      </svg>
      <div
        style={{
          position: "absolute",
          top: 616,
          left: 160 + 1572 * ponto,
          width: 28,
          height: 28,
          borderRadius: 14,
          background: cores.principal,
          boxShadow: `0 0 0 ${10 + 8 * Math.sin(frame / 3)}px ${cores.principal}33`,
          opacity: ponto > 0 && ponto < 1 ? 1 : 0,
        }}
      />
      <div style={{ position: "absolute", top: 676, left: 160, right: 160, height: 6, borderRadius: 3, background: "#D9D4D4" }}>
        <div style={{ height: 6, borderRadius: 3, width: `${ponto * 100}%`, background: cores.principal }} />
      </div>
    </AbsoluteFill>
  );
};

// ---------- Linha de passo (lista numerada) ----------
type Passo = { n: number; titulo: string; sub: string; t: number; alerta?: boolean };

const LinhaPasso: React.FC<{ p: Passo; altura?: number; larguraTitulo?: number }> = ({ p, altura = 70, larguraTitulo = 470 }) => {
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
        height: altura,
        padding: "0 26px",
        borderRadius: 16,
        background: "#FFFFFF",
        border: p.alerta ? `3px solid ${cores.principal}` : "3px solid transparent",
        boxShadow: "0 8px 20px rgba(40,20,20,0.10)",
        opacity: s,
        transform: `translateX(${(1 - s) * -80}px)`,
      }}
    >
      <div
        style={{
          width: 46,
          height: 46,
          borderRadius: 23,
          background: cores.principal,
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
      <div style={{ fontSize: 32, fontWeight: 800, color: cores.texto, width: larguraTitulo, flexShrink: 0 }}>{p.titulo}</div>
      <div style={{ fontSize: 27, color: p.alerta ? cores.principal : cores.textoSuave, fontWeight: p.alerta ? 700 : 400, flex: 1 }}>{p.sub}</div>
      <svg width={40} height={40} style={{ flexShrink: 0 }}>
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
    </div>
  );
};

// ---------- Cena 3: etapa 1, gerar o count report ----------
const CenaCountReport: React.FC<{ duracao: number }> = ({ duracao }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const op = useCena(duracao);
  const f = useFrase(3);
  const passos: Passo[] = [
    { n: 1, titulo: "Abrir Create Count Report", sub: "no computador (IEE)", t: f(13, 1.2) },
    { n: 2, titulo: "Site, armazém e locais", sub: "a zona que será contada no dia", t: f(14) },
    { n: 3, titulo: "Só contagem cíclica", sub: "o IFS traz o que venceu a data", t: f(15) },
    { n: 4, titulo: "Congelar e dividir", sub: "locais congelados · um relatório por armazém", t: f(16) },
  ];
  const classes = [
    { c: "A", txt: "Mensal", sub: "~80% do valor" },
    { c: "B", txt: "Trimestral", sub: "~15% do valor" },
    { c: "C", txt: "Semestral", sub: "~5% do valor" },
  ];
  return (
    <AbsoluteFill style={{ fontFamily: fonte, opacity: op }}>
      <Cabecalho rotulo="ETAPA 1 · PCM" titulo="Planejar e gerar o count report" />
      <Fonte texto="Create Count Report · IFS Apps 9" />
      <div style={{ position: "absolute", top: 262, left: 120, width: 1680, display: "flex", flexDirection: "column", gap: 12 }}>
        {passos.map((p) => (
          <LinhaPasso key={p.n} p={p} />
        ))}
      </div>
      <div style={{ position: "absolute", top: 640, left: 120, display: "flex", alignItems: "center", gap: 24 }}>
        <div style={{ fontSize: 28, fontWeight: 800, color: cores.textoSuave, letterSpacing: 2, opacity: spring({ frame: frame - f(15, 0.6), fps, config: { damping: 15 } }) }}>
          FREQUÊNCIA ABC
        </div>
        {classes.map((c, i) => {
          const s = spring({ frame: frame - f(15, 0.8 + i * 0.3), fps, config: { damping: 12 } });
          return (
            <div
              key={c.c}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 16,
                padding: "14px 26px",
                borderRadius: 18,
                background: i === 0 ? cores.principal : "#FFFFFF",
                color: i === 0 ? "#FFF" : cores.texto,
                boxShadow: "0 8px 20px rgba(40,20,20,0.10)",
                opacity: s,
                transform: `scale(${0.7 + s * 0.3})`,
              }}
            >
              <div style={{ fontSize: 44, fontWeight: 900 }}>{c.c}</div>
              <div>
                <div style={{ fontSize: 28, fontWeight: 800 }}>{c.txt}</div>
                <div style={{ fontSize: 20, opacity: 0.75 }}>{c.sub}</div>
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// ---------- Cena 4: deixar o relatório fixo no coletor ----------
const CenaConfig: React.FC<{ duracao: number }> = ({ duracao }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const op = useCena(duracao);
  const f = useFrase(4);
  const passos: (Passo & { img: string })[] = [
    { n: 1, titulo: "Abrir a configuração", sub: "Coleta de Dados Almoxarifado › Configuração", t: f(18), img: "cfg-lista.png" },
    { n: 2, titulo: "Escolher a área", sub: "COUNT_PER_COUNT_REPORT · ex.: Inventário WIP", t: f(18, 1.8), img: "cfg-lista.png" },
    { n: 3, titulo: "Bloquear", sub: "botão direito › Bloquear", t: f(19, 0.9), img: "cfg-bloquear.png" },
    { n: 4, titulo: "Remover sessões incompletas", sub: "só antes de começar a contagem", t: f(19, 1.9), alerta: true, img: "cfg-remover.png" },
    { n: 5, titulo: "Editar", sub: "status: Pode ser Editado", t: f(19, 3.6), img: "cfg-editar.png" },
    { n: 6, titulo: "Gravar o nº do relatório", sub: "INV_LIST_NO · Valor Fixo = 2145 · Sempre · F12", t: f(20, 0.6), img: "cfg-valor.png" },
    { n: 7, titulo: "Liberar", sub: "status: Liberado → botão aparece no coletor", t: f(21), img: "cfg-liberar.png" },
  ];
  const atual = passos.reduce((acc, p, i) => (frame >= p.t ? i : acc), 0);
  const painel = spring({ frame: frame - f(18), fps, config: { damping: 14 } });
  return (
    <AbsoluteFill style={{ fontFamily: fonte, opacity: op }}>
      <Cabecalho rotulo="PARAMETRIZAR O COLETOR · TODO MÊS" titulo="O relatório fica fixo no botão" />
      <Fonte texto="Telas do IFS Applications 9 da Tachi-S" />
      <div style={{ position: "absolute", top: 256, left: 120, width: 760, display: "flex", flexDirection: "column", gap: 10 }}>
        {passos.map((p, i) => (
          <div key={p.n} style={{ opacity: i === atual || frame < p.t ? 1 : 0.6 }}>
            <LinhaPasso p={{ ...p, sub: "" }} altura={66} larguraTitulo={560} />
          </div>
        ))}
      </div>
      {/* print real da tela, troca a cada passo */}
      <div
        style={{
          position: "absolute",
          top: 256,
          left: 920,
          width: 880,
          height: 530,
          borderRadius: 22,
          background: "#FFFFFF",
          boxShadow: "0 24px 60px rgba(40,20,20,0.2)",
          padding: 18,
          boxSizing: "border-box",
          opacity: painel,
          transform: `translateY(${(1 - painel) * 50}px)`,
        }}
      >
        <div style={{ position: "relative", height: 420 }}>
          {passos.map((p, i) => {
            const prox = passos[i + 1];
            if (i > 0 && passos[i - 1].img === p.img) return null;
            // a imagem fica visível do passo dela até o próximo passo com imagem diferente
            let fim = Infinity;
            for (let k = i + 1; k < passos.length; k++) {
              if (passos[k].img !== p.img) {
                fim = passos[k].t;
                break;
              }
            }
            const entra = interpolate(frame, [p.t, p.t + 8], [0, 1], clamp);
            const sai = fim === Infinity ? 1 : interpolate(frame, [fim, fim + 8], [1, 0], clamp);
            const zoom = interpolate(frame, [p.t, (fim === Infinity ? p.t + 150 : fim)], [1, 1.06], clamp);
            void prox;
            return (
              <div key={p.n} style={{ position: "absolute", inset: 0, display: "flex", justifyContent: "center", alignItems: "center", opacity: i === 0 ? sai : entra * sai, overflow: "hidden", borderRadius: 10 }}>
                <Img src={staticFile(`inv/${p.img}`)} style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain", transform: `scale(${zoom})` }} />
              </div>
            );
          })}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 20 }}>
          <div style={{ width: 40, height: 40, borderRadius: 20, background: cores.principal, color: "#FFF", fontSize: 22, fontWeight: 900, display: "flex", justifyContent: "center", alignItems: "center", flexShrink: 0 }}>
            {passos[atual].n}
          </div>
          <div style={{ fontSize: 28, fontWeight: 700, color: passos[atual].alerta ? cores.principal : cores.texto }}>{passos[atual].sub}</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- Cena 5: contar no coletor ----------
const Campo: React.FC<{ rotulo: string; valor: string; inicio: number; lendo?: boolean }> = ({ rotulo, valor, inicio, lendo }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - inicio, fps, config: { damping: 14 } });
  const scan = interpolate(frame, [inicio, inicio + 18], [0, 1], clamp);
  const mostra = frame >= inicio + 16;
  return (
    <div style={{ marginTop: 18, opacity: s, transform: `translateY(${(1 - s) * 20}px)` }}>
      <div style={{ fontSize: 20, fontWeight: 800, color: cores.textoSuave, letterSpacing: 2 }}>{rotulo}</div>
      <div
        style={{
          position: "relative",
          marginTop: 6,
          height: 58,
          borderRadius: 10,
          border: `3px solid ${mostra ? "#2B2D31" : cores.principal}`,
          display: "flex",
          alignItems: "center",
          padding: "0 16px",
          fontSize: 30,
          fontWeight: 800,
          color: cores.texto,
          overflow: "hidden",
        }}
      >
        {mostra ? valor : ""}
        {lendo && scan > 0 && scan < 1 ? (
          <div style={{ position: "absolute", top: 0, bottom: 0, left: `${scan * 100}%`, width: 6, background: cores.principal, boxShadow: `0 0 18px ${cores.principal}` }} />
        ) : null}
      </div>
    </div>
  );
};

const CenaColetor: React.FC<{ duracao: number }> = ({ duracao }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const op = useCena(duracao);
  const f = useFrase(5);
  const tel = spring({ frame: frame - f(22), fps, config: { damping: 14 } });
  const etapas = [
    { n: "1", nome: "Entrar", sub: "Inventário Geral › botão da área", t: f(23) },
    { n: "2", nome: "Relatório", sub: "já vem fixo no botão", t: f(23, 1.8) },
    { n: "3", nome: "Local", sub: "lê a etiqueta do endereço", t: f(24) },
    { n: "4", nome: "Peça", sub: "lê a etiqueta da peça", t: f(24, 1.4) },
    { n: "5", nome: "Quantidade", sub: "digita, sem ver o saldo", t: f(25) },
    { n: "6", nome: "Confirmar", sub: "gravado no IFS na hora", t: f(25, 2.8) },
  ];
  const ativa = etapas.reduce((acc, e, i) => (frame >= e.t ? i : acc), -1);
  const menu = frame < f(23, 1.8);
  const qtdTxt = "48".slice(0, Math.max(0, Math.min(2, Math.floor((frame - f(25, 0.6)) / 8) + 1)));
  const ok = spring({ frame: frame - f(25, 2.8), fps, config: { damping: 10 } });
  const aviso = spring({ frame: frame - f(26), fps, config: { damping: 12 } });
  const menuCard = interpolate(frame, [f(23, 0.2), f(23, 0.6), f(24, -0.3), f(24)], [0, 1, 1, 0], clamp);
  const menu2 = interpolate(frame, [f(23, 1.6), f(23, 1.9)], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ fontFamily: fonte, opacity: op }}>
      <Cabecalho rotulo="ETAPA 2 · OPERADOR" titulo="Contar no coletor" />
      {/* coletor: foto real do Zebra (do PPT) com a tela animada por cima */}
      <div
        style={{
          position: "absolute",
          top: 215,
          left: 160,
          width: 450,
          height: 760,
          overflow: "hidden",
          opacity: tel,
          transform: `translateY(${(1 - tel) * 80}px) rotate(${(1 - tel) * -6}deg)`,
          WebkitMaskImage: "linear-gradient(to bottom, black 82%, transparent)",
          maskImage: "linear-gradient(to bottom, black 82%, transparent)",
        }}
      >
        <Img src={staticFile("inv/coletor.png")} style={{ position: "absolute", width: 1500, height: 1500, left: -855, top: -135, maxWidth: "none", }} />
        <div style={{ position: "absolute", left: 71, top: 140, width: 300, height: 453, overflow: "hidden", borderRadius: 4 }}>
          <div style={{ width: 376, height: 568, transform: `scale(${300 / 376})`, transformOrigin: "top left" }}>
            <div style={{ position: "relative", height: 568, borderRadius: 0, background: "#F7F5F5", padding: 24, boxSizing: "border-box", overflow: "hidden" }}>
          <div style={{ fontSize: 22, fontWeight: 900, color: "#FFF", background: cores.principal, margin: -24, marginBottom: 10, padding: "16px 24px" }}>
            {menu ? "D - INVENTÁRIO GERAL" : "Inventário WIP · 2145"}
          </div>
          {menu ? (
            ["Count per Count Report", "Rack Master", "Inventário WIP"].map((b, i) => {
              const sel = i === 2 && frame >= f(23, 1.0);
              return (
                <div
                  key={b}
                  style={{
                    marginTop: 18,
                    height: 70,
                    borderRadius: 14,
                    background: sel ? cores.principal : "#FFFFFF",
                    color: sel ? "#FFF" : cores.texto,
                    boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
                    display: "flex",
                    alignItems: "center",
                    padding: "0 20px",
                    fontSize: 26,
                    fontWeight: 800,
                    transform: `scale(${sel ? 1.03 : 1})`,
                  }}
                >
                  {b}
                </div>
              );
            })
          ) : (
            <>
              <Campo rotulo="LOCAL" valor="WIP-A-01-02" inicio={f(24)} lendo />
              <Campo rotulo="PEÇA" valor="7110-2245" inicio={f(24, 1.4)} lendo />
              <Campo rotulo="QUANTIDADE" valor={qtdTxt || " "} inicio={f(25)} />
              <div style={{ marginTop: 14, fontSize: 20, color: cores.textoSuave, opacity: frame >= f(25) ? 1 : 0 }}>Saldo do sistema: ••••</div>
              <div
                style={{
                  position: "absolute",
                  left: 24,
                  right: 24,
                  bottom: 24,
                  height: 66,
                  borderRadius: 14,
                  background: ok > 0.05 ? VERDE : "#2B2D31",
                  color: "#FFF",
                  fontSize: 26,
                  fontWeight: 900,
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  transform: `scale(${1 + ok * 0.04 - (ok > 0 ? 0 : 0)})`,
                }}
              >
                {ok > 0.05 ? "Gravado no IFS ✓" : "Confirmar"}
              </div>
            </>
          )}
        </div>
          </div>
        </div>
      </div>
      {/* etapas */}
      <div style={{ position: "absolute", top: 250, left: 720, width: 1080, display: "flex", flexDirection: "column", gap: 12 }}>
        {etapas.map((e, i) => {
          const s = spring({ frame: frame - e.t, fps, config: { damping: 15 } });
          const on = i === ativa;
          return (
            <div
              key={e.n}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 22,
                height: 64,
                padding: "0 24px",
                borderRadius: 16,
                background: on ? cores.principal : "#FFFFFF",
                boxShadow: "0 8px 20px rgba(40,20,20,0.10)",
                opacity: 0.35 + 0.65 * s,
                transform: `translateX(${(1 - s) * 40}px)`,
              }}
            >
              <div style={{ fontSize: 30, fontWeight: 900, color: on ? "#FFF" : cores.principal, width: 30 }}>{e.n}</div>
              <div style={{ fontSize: 32, fontWeight: 800, color: on ? "#FFF" : cores.texto, width: 230 }}>{e.nome}</div>
              <div style={{ fontSize: 26, color: on ? "rgba(255,255,255,0.85)" : cores.textoSuave }}>{e.sub}</div>
            </div>
          );
        })}
        <div
          style={{
            marginTop: 8,
            display: "flex",
            alignItems: "center",
            gap: 18,
            padding: "16px 24px",
            borderRadius: 16,
            background: "#2B2D31",
            color: "#FFF",
            opacity: aviso,
            transform: `scale(${0.85 + aviso * 0.15})`,
            transformOrigin: "left center",
          }}
        >
          <div style={{ width: 48, height: 48, borderRadius: 24, background: cores.principal, display: "flex", justifyContent: "center", alignItems: "center", fontSize: 30, fontWeight: 900 }}>
            ✕
          </div>
          <div style={{ fontSize: 28, fontWeight: 800 }}>
            Nunca usar <span style={{ color: "#FF8A8E" }}>Count Without Differences</span>
          </div>
        </div>
      </div>
      {/* prints reais do menu do coletor */}
      <div
        style={{
          position: "absolute",
          top: 340,
          left: 720,
          width: 1080,
          padding: 22,
          borderRadius: 22,
          background: "#FFFFFF",
          boxShadow: "0 30px 70px rgba(40,20,20,0.28)",
          boxSizing: "border-box",
          opacity: menuCard,
          transform: `translateY(${(1 - menuCard) * 40}px)`,
        }}
      >
        <div style={{ fontSize: 22, fontWeight: 800, color: cores.textoSuave, letterSpacing: 2, marginBottom: 12 }}>TELA REAL DO COLETOR</div>
        <div style={{ position: "relative", height: 330 }}>
          <Img src={staticFile("inv/menu1.png")} style={{ position: "absolute", left: 0, top: 0, width: 1036, opacity: 1 - menu2 }} />
          <Img src={staticFile("inv/menu2.png")} style={{ position: "absolute", left: 245, top: 0, height: 330, opacity: menu2 }} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- Cena 6: validação pela tolerância ----------
const Numero: React.FC<{ rotulo: string; valor: number; prefixo?: string; sufixo: string; inicio: number; vermelho?: boolean }> = ({
  rotulo,
  valor,
  prefixo = "",
  sufixo,
  inicio,
  vermelho,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - inicio, fps, config: { damping: 14 } });
  const n = Math.round(interpolate(frame, [inicio, inicio + 20], [0, Math.abs(valor)], { ...clamp, easing: Easing.out(Easing.cubic) }));
  return (
    <div
      style={{
        width: 360,
        padding: "28px 30px",
        borderRadius: 22,
        background: vermelho ? cores.principal : "#FFFFFF",
        color: vermelho ? "#FFF" : cores.texto,
        boxShadow: "0 16px 40px rgba(40,20,20,0.15)",
        opacity: s,
        transform: `translateY(${(1 - s) * 50}px)`,
        boxSizing: "border-box",
      }}
    >
      <div style={{ fontSize: 24, fontWeight: 700, opacity: 0.75 }}>{rotulo}</div>
      <div style={{ fontSize: 76, fontWeight: 900, marginTop: 6 }}>
        {valor < 0 ? "−" : ""}
        {prefixo}
        {n}
        <span style={{ fontSize: 38 }}>{sufixo}</span>
      </div>
    </div>
  );
};

const CenaValidacao: React.FC<{ duracao: number }> = ({ duracao }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const op = useCena(duracao);
  const f = useFrase(6);
  const limites = spring({ frame: frame - f(29), fps, config: { damping: 14 } });
  const carimbo = spring({ frame: frame - f(29, 2.6), fps, config: { damping: 8, mass: 0.8 } });
  const trava = spring({ frame: frame - f(30), fps, config: { damping: 13 } });
  return (
    <AbsoluteFill style={{ fontFamily: fonte, opacity: op }}>
      <Cabecalho rotulo="ETAPA 3 · IFS AUTOMÁTICO" titulo="O IFS valida cada diferença" />
      <Fonte texto="Exemplo da documentação IFS" />
      <div style={{ position: "absolute", top: 270, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 36 }}>
        <Numero rotulo="Saldo no local" valor={100} sufixo=" pç" inicio={f(28)} />
        <Numero rotulo="Contado" valor={80} sufixo=" pç" inicio={f(28, 1.0)} />
        <Numero rotulo="Diferença · 20%" valor={-20} sufixo=" pç" inicio={f(28, 2.2)} vermelho />
        <Numero rotulo="Valor (R$ 10 por pç)" valor={200} prefixo="R$ " sufixo="" inicio={f(28, 3.4)} vermelho />
      </div>
      <div
        style={{
          position: "absolute",
          top: 540,
          left: 140,
          display: "flex",
          gap: 20,
          alignItems: "center",
          opacity: limites,
          transform: `translateX(${(1 - limites) * -40}px)`,
        }}
      >
        <div style={{ fontSize: 30, fontWeight: 800, color: cores.textoSuave }}>Limites do site:</div>
        <div style={{ padding: "12px 24px", borderRadius: 999, background: "#2B2D31", color: "#FFF", fontSize: 30, fontWeight: 800 }}>máx. 2%</div>
        <div style={{ fontSize: 30, fontWeight: 800, color: cores.textoSuave }}>ou</div>
        <div style={{ padding: "12px 24px", borderRadius: 999, background: "#2B2D31", color: "#FFF", fontSize: 30, fontWeight: 800 }}>máx. R$ 150</div>
        <div style={{ fontSize: 26, color: cores.textoSuave }}>passou de um, rejeita</div>
      </div>
      <div
        style={{
          position: "absolute",
          top: 640,
          left: 1180,
          padding: "14px 40px",
          border: `8px solid ${cores.principal}`,
          borderRadius: 16,
          color: cores.principal,
          fontSize: 76,
          fontWeight: 900,
          letterSpacing: 6,
          opacity: Math.min(1, carimbo * 1.5),
          transform: `rotate(-8deg) scale(${2.2 - carimbo * 1.2})`,
        }}
      >
        REJEITADO
      </div>
      <div
        style={{
          position: "absolute",
          top: 650,
          left: 140,
          display: "flex",
          alignItems: "center",
          gap: 20,
          padding: "18px 28px",
          borderRadius: 18,
          background: "#FFFFFF",
          boxShadow: "0 12px 30px rgba(40,20,20,0.12)",
          opacity: trava,
          transform: `translateY(${(1 - trava) * 30}px)`,
        }}
      >
        <svg width={44} height={50} viewBox="0 0 44 50">
          <rect x={4} y={22} width={36} height={26} rx={6} fill={cores.principal} />
          <path d="M 12 22 V 14 A 10 10 0 0 1 32 14 V 22" fill="none" stroke={cores.principal} strokeWidth={6} />
        </svg>
        <div style={{ fontSize: 32, fontWeight: 800, color: cores.texto }}>Saldo continua 100 pç até alguém decidir</div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- Cena 7: recontar, aprovar ou cancelar ----------
const CenaDecisao: React.FC<{ duracao: number }> = ({ duracao }) => {
  const op = useCena(duracao);
  const f = useFrase(7);
  return (
    <AbsoluteFill style={{ fontFamily: fonte, opacity: op }}>
      <Cabecalho rotulo="ETAPA 4 · SUPERVISOR" titulo="Count Results: decidir linha a linha" />
      <div style={{ position: "absolute", top: 290, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 50 }}>
        <Cartao inicio={f(32)} n="↻" titulo="Recontar" linhas={["Primeira ação", "Outro operador", "Também sem ver o saldo"]} />
        <Cartao inicio={f(33)} n="✓" corN={VERDE} titulo="Aprovar" linhas={["Diferença explicada", "Alçada do PCM", "Acima: Controladoria"]} />
        <Cartao inicio={f(34)} n="✕" corN="#6E6A6A" titulo="Cancelar" escuro linhas={["Contagem errada", "Corrigir a causa", "Gerar nova contagem"]} />
      </div>
    </AbsoluteFill>
  );
};

// ---------- Cena 8: regras de ouro ----------
const CenaRegras: React.FC<{ duracao: number }> = ({ duracao }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const op = useCena(duracao);
  const f = useFrase(8);
  const regras = [
    { t: "Contagem cega", s: "operador não vê o saldo", i: f(35, 1.2) },
    { t: "Segregação", s: "quem conta não aprova", i: f(35, 2.2) },
    { t: "Limites cadastrados", s: "em % e em R$", i: f(35, 3.3) },
    { t: "Locais congelados", s: "nada se move na contagem", i: f(36) },
    { t: "Tudo etiquetado", s: "sem etiqueta, não se conta", i: f(36, 1.3) },
    { t: "Evidência J-SOX", s: "usuário e data no IFS", i: f(36, 2.6) },
  ];
  return (
    <AbsoluteFill style={{ fontFamily: fonte, opacity: op }}>
      <Cabecalho rotulo="REGRAS DE OURO" titulo="Seis regras que não se quebram" />
      <div style={{ position: "absolute", top: 270, left: 120, width: 1680, display: "flex", flexWrap: "wrap", gap: 30 }}>
        {regras.map((r, k) => {
          const s = spring({ frame: frame - r.i, fps, config: { damping: 13 } });
          return (
            <div
              key={r.t}
              style={{
                width: 540,
                height: 250,
                borderRadius: 24,
                padding: 36,
                boxSizing: "border-box",
                background: k % 2 === 0 ? "#FFFFFF" : "#2B2D31",
                boxShadow: "0 16px 40px rgba(40,20,20,0.14)",
                opacity: s,
                transform: `scale(${0.8 + s * 0.2})`,
              }}
            >
              <div style={{ width: 54, height: 54, borderRadius: 27, background: cores.principal, color: "#FFF", fontSize: 28, fontWeight: 900, display: "flex", justifyContent: "center", alignItems: "center" }}>
                {k + 1}
              </div>
              <div style={{ marginTop: 22, fontSize: 40, fontWeight: 900, color: k % 2 === 0 ? cores.texto : "#FFF" }}>{r.t}</div>
              <div style={{ marginTop: 8, fontSize: 28, color: k % 2 === 0 ? cores.textoSuave : "rgba(255,255,255,0.75)" }}>{r.s}</div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// ---------- Cena 9: meta e fechamento ----------
const CenaFinal: React.FC<{ duracao: number }> = ({ duracao }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f = useFrase(9);
  const troca = f(37, 5.6);
  const entrada = interpolate(frame, [0, 10], [0, 1], clamp);
  const saida = interpolate(frame, [duracao - 15, duracao], [1, 0], clamp);
  const metaOp = interpolate(frame, [troca - 10, troca], [1, 0], clamp);
  const logo = spring({ frame: frame - troca, fps, config: { damping: 12 } });
  const metas = [
    { v: 95, txt: "Acuracidade geral", i: f(37, 0.6) },
    { v: 98, txt: "Classe A", i: f(37, 3.2) },
  ];
  return (
    <AbsoluteFill style={{ fontFamily: fonte, opacity: entrada * saida }}>
      <AbsoluteFill style={{ opacity: metaOp }}>
        <Cabecalho rotulo="META" titulo="Acuracidade do inventário" />
        <div style={{ position: "absolute", top: 330, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 80 }}>
          {metas.map((m) => {
            const s = spring({ frame: frame - m.i, fps, config: { damping: 12 } });
            const n = Math.round(interpolate(frame, [m.i, m.i + 24], [0, m.v], { ...clamp, easing: Easing.out(Easing.cubic) }));
            return (
              <div key={m.txt} style={{ textAlign: "center", opacity: s, transform: `scale(${0.7 + s * 0.3})` }}>
                <div style={{ fontSize: 190, fontWeight: 900, color: cores.principal, lineHeight: 1 }}>
                  ≥{n}
                  <span style={{ fontSize: 100 }}>%</span>
                </div>
                <div style={{ fontSize: 40, fontWeight: 800, color: cores.texto, marginTop: 10 }}>{m.txt}</div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", opacity: logo }}>
        <div style={{ transform: `scale(${0.7 + logo * 0.3})` }}>
          <Img src={staticFile(ARQUIVO_LOGO)} style={{ height: 130, objectFit: "contain" }} />
        </div>
        <div style={{ marginTop: 34, fontSize: 40, fontWeight: 800, color: cores.texto }}>PCM · Inventário com coletor</div>
        <div style={{ marginTop: 14, fontSize: 28, color: cores.textoSuave, letterSpacing: 4 }}>IFS APPLICATIONS 9 · WADACO</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// Trilha baixa por baixo da narração.
const Trilha: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <Audio
      src={staticFile("tachis-trilha.wav")}
      loop
      volume={(fr) => interpolate(fr, [0, fps, (DURACAO_INV - 3) * fps, DURACAO_INV * fps], [0, 0.12, 0.12, 0], clamp)}
    />
  );
};

const CENAS_COMP: React.FC<{ duracao: number }>[] = [
  CenaAbertura,
  CenaProposta,
  CenaFluxo,
  CenaCountReport,
  CenaConfig,
  CenaColetor,
  CenaValidacao,
  CenaDecisao,
  CenaRegras,
  CenaFinal,
];

export const InventarioColetor: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ backgroundColor: cores.fundo }}>
      <Fundo />
      <Trilha />
      {/* Narração HeyGen (voz Murilo, pt-BR) */}
      <Audio src={staticFile("inv-narracao.wav")} />
      {CENAS_COMP.map((C, i) => {
        const de = Math.round(CENAS[i] * fps);
        const ate = Math.round(CENAS[i + 1] * fps);
        return (
          <Sequence key={i} from={de} durationInFrames={ate - de}>
            <C duracao={ate - de} />
          </Sequence>
        );
      })}
      <LegendasProg legendas={FRASES} />
    </AbsoluteFill>
  );
};
