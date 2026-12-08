import React from "react";
import { AbsoluteFill, staticFile } from "remotion";
import { Video } from "@remotion/media";

/**
 * Overlay transparente (WebM VP9 com alpha) gerado no HyperFrames — HUDs, painéis de dados,
 * light leaks. Renderize em hyperframes/ com:  npx hyperframes render --format webm --output ../public/overlays/<nome>.webm
 */
export const Overlay: React.FC<{ src: string; opacidade?: number; modo?: React.CSSProperties["mixBlendMode"] }> = ({ src, opacidade = 1, modo = "normal" }) => (
  <AbsoluteFill style={{ opacity: opacidade, mixBlendMode: modo, pointerEvents: "none" }}>
    <Video src={staticFile(src)} muted style={{ width: "100%", height: "100%", objectFit: "cover" }} />
  </AbsoluteFill>
);
