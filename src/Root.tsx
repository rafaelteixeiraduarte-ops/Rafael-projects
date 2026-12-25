import { Composition } from "remotion";
import { Intro, introSchemaDefaults } from "./compositions/Intro";
import { NatalVideo } from "./compositions/natal/NatalVideo";
import { AnoNovoVideo } from "./compositions/anonovo/AnoNovoVideo";
import { TachisVideo } from "./compositions/tachis/TachisVideo";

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
      {(["pt", "es", "ja"] as const).flatMap((idioma) =>
        (["", "Horizontal"] as const).map((lado) => (
          <Composition
            key={idioma + lado}
            id={`TachisNatal${idioma === "pt" ? "" : idioma.toUpperCase()}${lado}`}
            component={NatalVideo}
            defaultProps={{ idioma }}
            durationInFrames={840}
            fps={30}
            width={lado ? 1920 : 1080}
            height={lado ? 1080 : 1920}
          />
        )),
      )}
      <Composition
        id="TachisAnoNovo"
        component={AnoNovoVideo}
        durationInFrames={900}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="TachisAnoNovoHorizontal"
        component={AnoNovoVideo}
        durationInFrames={900}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
