import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { cores } from "../theme";
import { fonteDados } from "../fonts";
import { useFormato } from "../format";

export type RotuloProps = {
  titulo: string;
  linha2?: string;
  /** posição do canto superior esquerdo em % da tela */
  x?: number;
  y?: number;
};

/**
 * Lower-third / etiqueta de dado (estilo B): barra âmbar vertical que cresce,
 * caixa escura translúcida e texto condensado em caixa alta.
 * Ex.: "KIP THORNE / consultor científico", "ROTAÇÃO REDUZIDA".
 */
export const Rotulo: React.FC<RotuloProps> = ({ titulo, linha2, x = 6, y = 70 }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const { u } = useFormato();
  const ease = Easing.bezier(0.16, 1, 0.3, 1);
  const barra = interpolate(frame, [0, 8], [0, 1], { extrapolateRight: "clamp", easing: ease });
  const revela = interpolate(frame, [4, 16], [0, 100], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });
  const sai = interpolate(frame, [durationInFrames - 8, durationInFrames], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: `${x}%`, top: `${y}%`, display: "flex", alignItems: "stretch", opacity: sai }}>
        <div style={{ width: u(5), backgroundColor: cores.ambar, scale: `1 ${barra}`, transformOrigin: "top" }} />
        <div style={{ clipPath: `inset(0 ${100 - revela}% 0 0)`, backgroundColor: "rgba(8,10,12,0.72)", padding: `${u(8)}px ${u(16)}px` }}>
          <div style={{ fontFamily: fonteDados, fontWeight: 600, fontSize: u(30), color: cores.branco, letterSpacing: "0.04em", textTransform: "uppercase", lineHeight: 1.1 }}>{titulo}</div>
          {linha2 ? <div style={{ fontFamily: fonteDados, fontWeight: 500, fontSize: u(19), color: cores.ambar, marginTop: u(2) }}>{linha2}</div> : null}
        </div>
      </div>
    </AbsoluteFill>
  );
};
