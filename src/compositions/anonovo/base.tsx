import { AbsoluteFill, continueRender, delayRender, staticFile, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { Tela, mix, vai } from "../natal/pecas";
import { LogoMola } from "../natal/LogoMola";

/** Carrega uma fonte de public/fontes antes de renderizar. */
export const usaFonte = (nome: string, arquivo: string) => {
  if (typeof document !== "undefined") {
    const espera = delayRender("fonte " + nome);
    new FontFace(nome, `url(${staticFile(`fontes/${arquivo}.woff2`)})`).load().then((ft) => {
      (document.fonts as unknown as { add: (x: FontFace) => void }).add(ft);
      continueRender(espera);
    });
  }
  return nome;
};

export type P = { f: number; w: number; h: number; V: boolean };
export const useP = (): P => {
  const f = useCurrentFrame();
  const { width: w, height: h } = useVideoConfig();
  return { f, w, h, V: h > w };
};

type Linha = { t: string; tam: number; c: string; fonte?: string };
/** Texto com entrada própria: "sobe" (sai de trás da linha), "digita" ou "escreve" (à mão). */
export const Texto: React.FC<P & {
  ini: number; fim?: number; x?: number; y: number; linhas: Linha[]; fonte: string;
  modo: "sobe" | "digita" | "escreve"; sombra?: string; alinha?: "center" | "left"; altura?: number;
}> = ({ f, w, h, ini, fim = 9999, x = 0, y, linhas, fonte, modo, sombra, alinha = "center", altura = 1.12 }) => {
  if (f < ini || f > fim + 8) return null;
  const sai = modo === "digita" ? (f > fim ? 1 : 0) : vai(f, fim, fim + 8, Easing.in(Easing.cubic));
  let antes = 0;
  return (
    <div style={{ position: "absolute", left: w / 2 + x, top: h / 2 + y, translate: alinha === "center" ? "-50% -50%" : "0 -50%", textAlign: alinha, whiteSpace: "pre", fontFamily: fonte, opacity: 1 - sai }}>
      {linhas.map((l, i) => {
        const t0 = ini + (modo === "digita" ? antes * 1.2 : i * 9);
        antes += l.t.length;
        const p = vai(f, t0, t0 + (modo === "escreve" ? 8 + l.t.length * 1.1 : 15), modo === "escreve" ? Easing.linear : Easing.out(Easing.exp));
        const n = Math.floor((f - t0) / 1.2) + 1;
        const est = { fontSize: l.tam, lineHeight: altura, color: l.c, fontFamily: l.fonte ?? fonte, textShadow: sombra } as const;
        if (modo === "digita") return <div key={i} style={est}>{[...l.t].map((c, k) => <span key={k} style={{ opacity: k < n ? 1 : 0 }}>{c}</span>)}</div>;
        if (modo === "escreve") return <div key={i} style={{ ...est, clipPath: `inset(-20% ${mix(103, -5, p)}% -30% -5%)` }}>{l.t}</div>;
        return (
          <div key={i} style={{ overflow: "hidden", padding: "0.08em 0.1em 0.12em", margin: "-0.08em 0 -0.12em" }}>
            <div style={{ ...est, transform: `translateY(${(1 - p) * 125}%)` }}>{l.t}</div>
          </div>
        );
      })}
    </div>
  );
};

/** Fecho com a logo oficial, sempre sobre fundo claro. */
export const Fecho: React.FC<P & { ini: number; fundo: string; atras?: React.ReactNode; origem?: [number, number]; children: React.ReactNode }> = ({ f, w, h, V, ini, fundo, atras, origem = [0, 0], children }) => {
  if (f < ini) return null;
  const r = vai(f, ini, ini + 14, Easing.in(Easing.quad)) * Math.hypot(w, h);
  return (
    <AbsoluteFill style={{ clipPath: `circle(${r}px at ${w / 2 + origem[0]}px ${h / 2 + origem[1]}px)`, background: fundo }}>
      <Tela w={w} h={h}>
        {atras}
        <g transform={`translate(0 ${V ? -110 : -90})`}><LogoMola f={f} ini={ini + 8} largura={V ? 800 : 860} /></g>
      </Tela>
      {children}
    </AbsoluteFill>
  );
};
