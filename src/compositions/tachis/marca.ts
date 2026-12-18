import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

// Identidade visual do vídeo Tachi-S.
// Logo: public/tachis-logo.png (fundo transparente).
// Cor da marca tirada da logo oficial: vermelho #A11F24.

export const TEM_LOGO = true;
export const ARQUIVO_LOGO = "tachis-logo.png";

export const cores = {
  fundo: "#ECE7E7",
  fundoClaro: "#FFFFFF",
  principal: "#A11F24",
  destaque: "#5E0F12",
  texto: "#1C1C1C",
  textoSuave: "#6E6A6A",
  sobreVermelho: "#FFFFFF",
};

// Fonte Barlow (licença OFL), guardada em public/fonts para o vídeo sair igual em qualquer computador.
for (const peso of ["600", "700", "800", "900"]) {
  loadFont({
    family: "Barlow",
    url: staticFile(`fonts/barlow-${peso}-latin.woff2`),
    weight: peso,
  });
}

export const fonte = "Barlow, sans-serif";
