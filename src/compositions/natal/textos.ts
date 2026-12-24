import { cor } from "./pecas";

// Textos de cada idioma: [frase, tamanho em pé, tamanho deitado, cor].
export type Idioma = "pt" | "es" | "ja";
type Linha = [string, number, number, string];
type Textos = Record<"chegou" | "lugar" | "lado" | "obrigado" | "feliz" | "ano", Linha[]>;

export const fontes: Record<Idioma, string> = { pt: "Berkshire Swash", es: "Berkshire Swash", ja: "Kaisei Decol" };

const { creme, ouro, vermelho, verde, verdeEscuro } = cor;

export const textos: Record<Idioma, Textos> = {
  pt: {
    chegou: [["Chegou", 190, 170, creme], ["o Natal!", 220, 200, ouro]],
    lugar: [["O melhor lugar", 122, 116, creme], ["do Natal", 190, 170, ouro]],
    lado: [["é ao lado de", 124, 104, verdeEscuro], ["quem a gente", 140, 122, verdeEscuro], ["ama", 230, 210, vermelho]],
    obrigado: [["Obrigado por", 124, 110, verdeEscuro], ["mais um ano", 150, 130, vermelho], ["juntos", 190, 170, vermelho]],
    feliz: [["Feliz", 250, 185, verde], ["Natal", 290, 215, verde]],
    ano: [["e um ótimo 2027!", 92, 72, verde]],
  },
  es: {
    chegou: [["¡Llegó", 190, 170, creme], ["la Navidad!", 164, 150, ouro]],
    lugar: [["El mejor lugar", 122, 116, creme], ["en Navidad", 172, 152, ouro]],
    lado: [["es junto a", 130, 112, verdeEscuro], ["quienes más", 146, 128, verdeEscuro], ["queremos", 186, 164, vermelho]],
    obrigado: [["Gracias por", 124, 110, verdeEscuro], ["un año más", 150, 130, vermelho], ["juntos", 190, 170, vermelho]],
    feliz: [["Feliz", 250, 185, verde], ["Navidad", 226, 178, verde]],
    ano: [["y próspero 2027", 92, 72, verde]],
  },
  // "O lugar especial do Natal é ao lado de quem é importante."
  // 特等席 = "o melhor assento da casa": o trocadilho com banco fica ainda melhor.
  ja: {
    chegou: [["クリスマスが", 134, 118, creme], ["やってきた！", 140, 124, ouro]],
    lugar: [["クリスマスの", 122, 110, creme], ["特等席は", 190, 168, ouro]],
    lado: [["大切な人の", 146, 128, verdeEscuro], ["となり", 236, 210, vermelho]],
    obrigado: [["今年も一年", 136, 118, verdeEscuro], ["ありがとう", 158, 138, vermelho], ["ございました", 126, 112, vermelho]],
    feliz: [["メリー", 210, 165, verde], ["クリスマス", 164, 138, verde]],
    ano: [["良いお年をお迎えください", 66, 54, verde]],
  },
};
