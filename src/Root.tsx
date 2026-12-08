import React from "react";
import { Folder } from "remotion";

/**
 * Registro dos vídeos. Cada vídeo novo:
 *  - componente em src/videos/<slug>/
 *  - <Composition id="<Nome>-16x9" ... {...FORMATOS.horizontal} /> e/ou "<Nome>-9x16" ({...FORMATOS.vertical}), 30 fps
 * Ver CLAUDE.md.
 */
export const RemotionRoot: React.FC = () => {
  return <Folder name="Videos">{null}</Folder>;
};
