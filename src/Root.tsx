import React from "react";
import { Composition, Folder } from "remotion";
import { FORMATOS } from "./kit/format";
import { DemoA } from "./videos/demo/DemoA";
import { DemoB } from "./videos/demo/DemoB";
import { DemoC } from "./videos/demo/DemoC";

const FPS = 30;

/**
 * Cada vídeo é registrado nos dois formatos: <Nome>-16x9 e <Nome>-9x16.
 * Novos vídeos: src/videos/<slug>/ + entrada aqui (ver CLAUDE.md).
 */
export const RemotionRoot: React.FC = () => {
  const demos = [
    { id: "DemoA", c: DemoA, dur: 21.5 },
    { id: "DemoB", c: DemoB, dur: 21.5 },
    { id: "DemoC", c: DemoC, dur: 21.5 },
  ];
  return (
    <Folder name="Demos-do-kit">
      {demos.map(({ id, c, dur }) => (
        <React.Fragment key={id}>
          <Composition id={`${id}-16x9`} component={c} durationInFrames={Math.round(dur * FPS)} fps={FPS} {...FORMATOS.horizontal} />
          <Composition id={`${id}-9x16`} component={c} durationInFrames={Math.round(dur * FPS)} fps={FPS} {...FORMATOS.vertical} />
        </React.Fragment>
      ))}
    </Folder>
  );
};
