import { Composition } from "remotion";
import { Intro, introSchemaDefaults } from "./compositions/Intro";
import { TachisVideo } from "./compositions/tachis/TachisVideo";
import { NatalTachis, DURACAO_NATAL } from "./compositions/natal/NatalTachis";
import { CafeNatalino, DURACAO_CAFE } from "./compositions/natal/CafeNatalino";
import {
  BrincadeiraChocolate,
  DURACAO_BRINCADEIRA,
} from "./compositions/natal/BrincadeiraChocolate";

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
        id="NatalTachis"
        component={NatalTachis}
        durationInFrames={DURACAO_NATAL}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CafeNatalino"
        component={CafeNatalino}
        durationInFrames={DURACAO_CAFE}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="BrincadeiraChocolate"
        component={BrincadeiraChocolate}
        durationInFrames={DURACAO_BRINCADEIRA}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
