import "@fontsource/anton/400.css";
import "@fontsource/kaushan-script/400.css";
import { continueRender, delayRender } from "remotion";

const espera = delayRender("fontes");
Promise.all([document.fonts.load("100px Anton"), document.fonts.load("100px 'Kaushan Script'")]).then(() =>
  continueRender(espera),
);

export const IMPACTO = "Anton";
export const MANUSCRITA = "'Kaushan Script'";
