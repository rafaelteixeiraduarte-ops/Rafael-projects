// Roteiro em quadros (30 fps, 120 bpm = uma batida a cada 15 quadros)
export const T = {
  carga: 90, // os números entram no baú
  partida: 180, // cai na estrada
  aerea: 270, // cada frase da estrada fica 3 s
  frente: 360,
  ponte: 450, // a cidade aparece
  contagem: 540, // 5, 4, 3, 2, 1 (um por segundo)
  meiaNoite: 690,
  entregue: 870,
  marca: 942,
  fim: 1080,
} as const;
