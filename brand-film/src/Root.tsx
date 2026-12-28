import React from "react";
import { Composition, Folder } from "remotion";
import { VIDEO } from "./config/theme";
import { SCENES, TOTAL_FRAMES } from "./config/scenes";
import { BrandFilm, SCENE_COMPONENTS } from "./composition/BrandFilm";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="SarvopayaBrandFilm"
        component={BrandFilm}
        durationInFrames={TOTAL_FRAMES}
        fps={VIDEO.fps}
        width={VIDEO.width}
        height={VIDEO.height}
        defaultProps={{ showVoGuide: false }}
      />

      <Folder name="Scenes">
        {SCENES.map((scene, idx) => {
          const Component = SCENE_COMPONENTS[idx];
          return (
            <Composition
              key={scene.id}
              id={`Scene${scene.code}-${scene.title.replace(/[^a-zA-Z0-9]/g, "")}`}
              component={Component}
              durationInFrames={scene.durationFrames}
              fps={VIDEO.fps}
              width={VIDEO.width}
              height={VIDEO.height}
            />
          );
        })}
      </Folder>
    </>
  );
};
