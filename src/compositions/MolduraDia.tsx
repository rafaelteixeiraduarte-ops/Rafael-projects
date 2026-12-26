import { ComponentProps, ReactNode } from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { Boneco } from "./BonecoPalavra";
import { Texto, Versiculo } from "./PalavraAmanha";

// Base dos stories "Palavra" do dia a dia (20 s): som, grão e os quatro textos.
type T = { linhas: string[]; tamanho: number; escuro?: boolean };
export const MolduraDia: React.FC<{ som: string; fundo: string; gancho: T; verso: Omit<ComponentProps<typeof Versiculo>, "dura">; aplica: T; final: T; children: ReactNode }> = ({ som, fundo, gancho, verso, aplica, final, children }) => (
  <AbsoluteFill style={{ backgroundColor: fundo }}>
    <Audio src={staticFile(`${som}.wav`)} />
    {children}
    <AbsoluteFill style={{ backgroundImage: `url(${staticFile("grao.png")})`, opacity: 0.045 }} />
    <Sequence durationInFrames={94}><Texto linhas={gancho.linhas} tamanho={gancho.tamanho} dura={94} claro modo="peso" /></Sequence>
    <Sequence from={96} durationInFrames={246}><Versiculo dura={246} {...verso} /></Sequence>
    <Sequence from={350} durationInFrames={106}><Texto linhas={aplica.linhas} tamanho={aplica.tamanho} dura={106} passo={6} claro={!aplica.escuro} /></Sequence>
    <Sequence from={466}><Texto linhas={final.linhas} tamanho={final.tamanho} dura={134} passo={6} claro={!final.escuro} fica /></Sequence>
  </AbsoluteFill>
);

export type Gente = ComponentProps<typeof Boneco>;
export const PARADO: Gente["pes"] = [{ x: 12, y: 0 }, { x: -13, y: 0 }];
export const coracao = "M 0 16 C -30 -4 -18 -26 0 -10 C 18 -26 30 -4 0 16 Z";
export const Sombra: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 74 }) => <ellipse cx={x} cy={y} rx={r} ry={10} fill="#10121f" opacity={0.25} />;
