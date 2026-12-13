import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { cores } from "../theme";
import { fonteDados } from "../fonts";
import { useFormato } from "../format";

/**
 * Tipografia cinética empilhada (estilo "documentário de shorts"):
 * cada linha entra no tempo exato da palavra narrada; palavras-chave grandes em amarelo,
 * palavras de ligação pequenas em branco. Fonte condensada (Oswald) em caixa alta.
 *
 * `inicio` = segundo absoluto em que a <Sequence> que envolve o componente começa;
 * os tempos das linhas também são absolutos (iguais aos da transcrição).
 */
export type Trecho = { txt: string; destaque?: boolean; tamanho?: number; cor?: string };
export type LinhaLettering = { em: number; trechos: Trecho[] };

export const LetteringEmpilhado: React.FC<{
  inicio: number;
  linhas: LinhaLettering[];
  posicao?: "canto" | "centro" | "direita";
  /** tamanho da palavra-destaque em px (1080p) */
  grande?: number;
  pequeno?: number;
  corDestaque?: string;
}> = ({ inicio, linhas, posicao = "canto", grande = 118, pequeno = 44, corDestaque = cores.amarelo }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const { u } = useFormato();
  const sai = interpolate(frame, [durationInFrames - 9, durationInFrames], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const alinhar = posicao === "centro" ? "center" : posicao === "direita" ? "flex-start" : "flex-start";
  const caixa: React.CSSProperties =
    posicao === "centro"
      ? { left: "50%", top: "50%", translate: "-50% -50%", alignItems: "center" }
      : posicao === "direita"
        ? { left: "54%", top: "50%", translate: "0 -50%", alignItems: "flex-start" }
        : { left: "6%", top: "8%", alignItems: "flex-start" };

  return (
    <AbsoluteFill style={{ pointerEvents: "none", opacity: sai }}>
      <div style={{ position: "absolute", display: "flex", flexDirection: "column", gap: u(26), ...caixa }}>
        {linhas.map((l, i) => {
          const f0 = Math.round((l.em - inicio) * fps);
          const p = interpolate(frame, [f0, f0 + 9], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) });
          if (frame < f0) return <div key={i} style={{ height: 0 }} />;
          return (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "baseline",
                justifyContent: alinhar,
                gap: u(12),
                opacity: p,
                translate: `0 ${(1 - p) * u(22)}px`,
                filter: `blur(${(1 - p) * 8}px)`,
                lineHeight: 1.22,
              }}
            >
              {l.trechos.map((t, j) => (
                <span
                  key={j}
                  style={{
                    fontFamily: fonteDados,
                    fontWeight: t.destaque ? 700 : 600,
                    fontSize: u(t.tamanho ?? (t.destaque ? grande : pequeno)),
                    color: t.cor ?? (t.destaque ? corDestaque : cores.branco),
                    textTransform: "uppercase",
                    letterSpacing: t.destaque ? "0.01em" : "0.04em",
                    textShadow: t.destaque
                      ? `0 0 ${u(26)}px ${t.cor ?? corDestaque}55, 0 4px 18px rgba(0,0,0,0.75)`
                      : "0 3px 14px rgba(0,0,0,0.8)",
                    whiteSpace: "nowrap",
                  }}
                >
                  {t.txt}
                </span>
              ))}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
