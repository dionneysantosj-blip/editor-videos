import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { cores } from "../theme";
import { entraSai } from "../util";
import { fonteTitulo } from "../fonts";
import { useFormato } from "../format";

export type TituloCapituloProps = {
  titulo: string;
  subtitulo?: string;
  /** "centro" ou "canto" (topo-esquerdo, estilo assinatura de filme) */
  posicao?: "centro" | "canto";
};

/** Título em serifa clássica, caixa alta e tracking largo (ex.: "INTERESTELAR", "NÍVEL 2"). */
export const TituloCapitulo: React.FC<TituloCapituloProps> = ({ titulo, subtitulo, posicao = "centro" }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const { u, margemSegura } = useFormato();
  const op = entraSai(frame, durationInFrames, 14, 10);
  const tracking = interpolate(frame, [0, durationInFrames], [0.32, 0.42], { extrapolateRight: "clamp", easing: Easing.out(Easing.quad) });
  const canto = posicao === "canto";
  return (
    <AbsoluteFill
      style={{
        pointerEvents: "none",
        justifyContent: canto ? "flex-start" : "center",
        alignItems: canto ? "flex-start" : "center",
        padding: canto ? `${margemSegura.topo}px ${margemSegura.lado}px` : 0,
      }}
    >
      <div style={{ opacity: op, textAlign: canto ? "left" : "center" }}>
        <div
          style={{
            fontFamily: fonteTitulo,
            fontWeight: 400,
            fontSize: u(canto ? 34 : 78),
            letterSpacing: `${tracking}em`,
            marginRight: canto ? 0 : `-${tracking}em`,
            color: cores.branco,
            textTransform: "uppercase",
            textShadow: "0 2px 20px rgba(0,0,0,0.6)",
          }}
        >
          {titulo}
        </div>
        {subtitulo ? (
          <div style={{ fontFamily: fonteTitulo, fontSize: u(canto ? 18 : 28), letterSpacing: "0.3em", color: cores.branco, opacity: 0.7, marginTop: u(12), textTransform: "uppercase" }}>
            {subtitulo}
          </div>
        ) : null}
      </div>
    </AbsoluteFill>
  );
};
