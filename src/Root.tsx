import { Composition } from "remotion";
import { Intro, introSchemaDefaults } from "./compositions/Intro";
import { TachisVideo } from "./compositions/tachis/TachisVideo";
import { DURACAO_INV, InventarioColetor } from "./compositions/inventario/InventarioColetor";
import { DURACAO_PROG, ProgramacaoFornecedor } from "./compositions/programacao/ProgramacaoFornecedor";

// Cada <Composition> é um vídeo que pode ser renderizado.
// 16:9 para YouTube, 9:16 para Reels / Shorts / TikTok.
export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Intro"
        component={Intro}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={introSchemaDefaults}
      />
      <Composition
        id="IntroVertical"
        component={Intro}
        durationInFrames={150}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={introSchemaDefaults}
      />
      <Composition
        id="Tachis"
        component={TachisVideo}
        durationInFrames={900}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="ProgramacaoFornecedor"
        component={ProgramacaoFornecedor}
        durationInFrames={DURACAO_PROG * 30}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="InventarioColetor"
        component={InventarioColetor}
        durationInFrames={Math.round(DURACAO_INV * 30)}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
