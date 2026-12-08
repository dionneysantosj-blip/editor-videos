import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { cores } from "../theme";
import { fonteLegenda, fonteSuspense } from "../fonts";
import { useFormato } from "../format";

export type MaquinaEscreverProps = {
  texto: string;
  /** caracteres por segundo */
  cps?: number;
  /** "suspense" = Inter light itálico (ex.: "Fica até o final") | "legenda" = Montserrat */
  fonte?: "suspense" | "legenda";
  cor?: string;
  tamanho?: number;
};

/** Texto digitado letra a letra com cursor piscando. */
export const MaquinaEscrever: React.FC<MaquinaEscreverProps> = ({ texto, cps = 22, fonte = "suspense", cor = cores.branco, tamanho = 44 }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const { u, linhaLegenda } = useFormato();
  const n = Math.min(texto.length, Math.floor((frame / fps) * cps));
  const digitando = n < texto.length;
  const cursorVisivel = digitando || Math.floor(frame / (fps * 0.45)) % 2 === 0;
  const op = interpolate(frame, [durationInFrames - 6, durationInFrames], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          top: linhaLegenda,
          left: 0,
          right: 0,
          translate: "0 -50%",
          textAlign: "center",
          fontFamily: fonte === "suspense" ? fonteSuspense : fonteLegenda,
          fontStyle: fonte === "suspense" ? "italic" : "normal",
          fontWeight: fonte === "suspense" ? 300 : 600,
          fontSize: u(tamanho),
          color: cor,
          opacity: op,
          whiteSpace: "pre",
          textShadow: "0 2px 16px rgba(0,0,0,0.7)",
        }}
      >
        {texto.slice(0, n)}
        <span style={{ opacity: cursorVisivel ? 1 : 0, fontStyle: "normal", fontWeight: 300 }}>|</span>
        {/* reserva o espaço do texto completo para não "andar" o centro */}
        <span style={{ visibility: "hidden" }}>{texto.slice(n)}</span>
      </div>
    </AbsoluteFill>
  );
};
