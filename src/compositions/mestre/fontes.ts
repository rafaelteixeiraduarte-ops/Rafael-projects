import { continueRender, delayRender, staticFile } from "remotion";

const FONTES: [string, string, string][] = [
  ["Bevan", "400", "mestre/Bevan-400.woff2"],
  ["Lexend", "600", "mestre/Lexend-600.woff2"],
  ["Lexend", "700", "mestre/Lexend-700.woff2"],
];

export const loadFont = () => {
  if (typeof document === "undefined") return;
  const espera = delayRender("Carregando fontes do Mestre das TV's");
  Promise.all(
    FONTES.map(async ([familia, weight, arquivo]) => {
      const fonte = new FontFace(familia, `url(${staticFile(arquivo)})`, {
        weight,
      });
      (document.fonts as unknown as Set<FontFace>).add(await fonte.load());
    }),
  ).then(() => continueRender(espera));
};
