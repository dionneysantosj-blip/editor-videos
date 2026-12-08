import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { cores } from "../theme";
import { fonteDados } from "../fonts";
import { useFormato } from "../format";

export type CirculoDestaqueProps = {
  /** centro do círculo em % da tela */
  x?: number;
  y?: number;
  /** raio em px (referência 1080p) */
  raio?: number;
  rotulo?: string;
  cor?: string;
};

/** Círculo que se desenha ao redor de um objeto + rótulo (estilo B, ex.: "GRAVIDADE"). */
export const CirculoDestaque: React.FC<CirculoDestaqueProps> = ({ x = 50, y = 50, raio = 180, rotulo, cor = cores.branco }) => {
  const frame = useCurrentFrame();
  const { durationInFrames, width, height } = useVideoConfig();
  const { u } = useFormato();
  const r = u(raio);
  const circ = 2 * Math.PI * r;
  const desenho = interpolate(frame, [0, 16], [0, 1], { extrapolateRight: "clamp", easing: Easing.bezier(0.65, 0, 0.35, 1) });
  const opTexto = interpolate(frame, [10, 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const sai = interpolate(frame, [durationInFrames - 8, durationInFrames], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const cx = (x / 100) * width;
  const cy = (y / 100) * height;
  return (
    <AbsoluteFill style={{ pointerEvents: "none", opacity: sai }}>
      <svg width={width} height={height}>
        <circle cx={cx} cy={cy} r={r} fill="none" stroke={cor} strokeWidth={u(3)} strokeDasharray={circ} strokeDashoffset={circ * (1 - desenho)} transform={`rotate(-90 ${cx} ${cy})`} style={{ filter: "drop-shadow(0 0 8px rgba(0,0,0,0.6))" }} />
      </svg>
      {rotulo ? (
        <div
          style={{
            position: "absolute",
            left: cx,
            top: cy - r * 0.55,
            translate: "-50% -50%",
            fontFamily: fonteDados,
            fontWeight: 700,
            fontSize: u(64),
            color: cores.ambar,
            letterSpacing: "0.02em",
            opacity: opTexto,
            textShadow: "0 2px 16px rgba(0,0,0,0.7)",
            whiteSpace: "nowrap",
          }}
        >
          {rotulo}
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
