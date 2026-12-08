import React from "react";
import { AbsoluteFill, random, useCurrentFrame } from "remotion";

export type LookProps = {
  /** 0–1: força da grade teal & orange */
  grade?: number;
  /** 0–1: escurecimento das bordas */
  vinheta?: number;
  /** 0–1: opacidade do grão de filme */
  grao?: number;
  /** liga leve tremor de película (material de arquivo) */
  arquivo?: boolean;
  children: React.ReactNode;
};

/**
 * Tratamento cinematográfico aplicado sobre todo o vídeo:
 * contraste/saturação contidos, sombras azul-petróleo, altas-luzes quentes,
 * vinheta forte e grão animado. Envolva a timeline inteira com <FilmLook>.
 */
export const FilmLook: React.FC<LookProps> = ({ grade = 1, vinheta = 0.55, grao = 0.07, arquivo = false, children }) => {
  const frame = useCurrentFrame();
  const jitterX = arquivo ? (random(`jx${frame}`) - 0.5) * 4 : 0;
  const jitterY = arquivo ? (random(`jy${frame}`) - 0.5) * 3 : 0;
  return (
    <AbsoluteFill style={{ backgroundColor: "#000", overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          filter: `contrast(${1 + 0.1 * grade}) saturate(${1 - 0.14 * grade}) brightness(${1 - 0.03 * grade})`,
          translate: `${jitterX}px ${jitterY}px`,
        }}
      >
        {children}
      </AbsoluteFill>
      {/* sombras azul-petróleo */}
      <AbsoluteFill style={{ backgroundColor: "#0e4a5c", mixBlendMode: "soft-light", opacity: 0.35 * grade, pointerEvents: "none" }} />
      {/* altas-luzes quentes (gradiente vindo de cima) */}
      <AbsoluteFill
        style={{
          background: "radial-gradient(120% 80% at 50% 0%, rgba(255,154,60,0.9), rgba(255,154,60,0) 60%)",
          mixBlendMode: "soft-light",
          opacity: 0.25 * grade,
          pointerEvents: "none",
        }}
      />
      {/* vinheta */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 75% 70% at 50% 50%, rgba(0,0,0,0) 45%, rgba(0,0,0,${vinheta}) 100%)`,
          pointerEvents: "none",
        }}
      />
      {grao > 0 ? <Grao opacidade={grao} /> : null}
    </AbsoluteFill>
  );
};

/** Grão de filme: ruído fractal com semente nova a cada frame. */
export const Grao: React.FC<{ opacidade?: number }> = ({ opacidade = 0.07 }) => {
  const frame = useCurrentFrame();
  const seed = Math.floor(random(`g${frame}`) * 1000);
  return (
    <AbsoluteFill style={{ opacity: opacidade, mixBlendMode: "overlay", pointerEvents: "none" }}>
      <svg width="100%" height="100%" preserveAspectRatio="none">
        <filter id={`grao-${frame}`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed={seed} stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#grao-${frame})`} />
      </svg>
    </AbsoluteFill>
  );
};
