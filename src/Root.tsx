import { Composition } from "remotion";
import { Intro, introSchemaDefaults } from "./compositions/Intro";
import { TachisVideo } from "./compositions/tachis/TachisVideo";
import { GalochaVideo } from "./compositions/galocha/GalochaVideo";
import { PisaNaPoca } from "./compositions/galocha/PisaNaPoca";
import { GalochaNarra } from "./compositions/galocha/GalochaNarra";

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
        id="Galocha"
        component={GalochaVideo}
        durationInFrames={345}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="PisaNaPoca"
        component={PisaNaPoca}
        durationInFrames={1800}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="GalochaNarra"
        component={GalochaNarra}
        durationInFrames={90}
        calculateMetadata={({ props }) => ({ durationInFrames: Math.max(1, props.boca.length) })}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{ boca: new Array(90).fill(0.3), quadro: [30, 60] as [number, number], trocas: [30] }}
      />
    </>
  );
};
