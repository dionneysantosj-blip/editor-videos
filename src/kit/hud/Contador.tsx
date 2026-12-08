import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { cores } from "../theme";
import { entraSai } from "../util";
import { fonteDados } from "../fonts";
import { useFormato } from "../format";

export type ContadorProps = {
  de?: number;
  ate: number;
  casas?: number;
  prefixo?: string;
  sufixo?: string;
  legenda?: string;
  /** segundos para chegar ao valor final */
  duracaoContagem?: number;
  x?: number;
  y?: number;
};

/** Número que conta até o valor (ex.: "23 ANOS", "1.400 anos-luz", "60%"). */
export const Contador: React.FC<ContadorProps> = ({ de = 0, ate, casas = 0, prefixo = "", sufixo = "", legenda, duracaoContagem = 1.2, x = 50, y = 50 }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const { u } = useFormato();
  const v = interpolate(frame, [0, duracaoContagem * fps], [de, ate], { extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) });
  const op = entraSai(frame, durationInFrames, 6, 8);
  const num = v.toLocaleString("pt-BR", { minimumFractionDigits: casas, maximumFractionDigits: casas });
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: `${x}%`, top: `${y}%`, translate: "-50% -50%", textAlign: "center", opacity: op }}>
        <div style={{ fontFamily: fonteDados, fontWeight: 700, fontSize: u(120), color: cores.ambar, lineHeight: 1, textShadow: "0 4px 24px rgba(0,0,0,0.6)", fontVariantNumeric: "tabular-nums" }}>
          {prefixo}
          {num}
          {sufixo}
        </div>
        {legenda ? <div style={{ fontFamily: fonteDados, fontWeight: 500, fontSize: u(30), color: cores.branco, letterSpacing: "0.12em", textTransform: "uppercase", marginTop: u(6) }}>{legenda}</div> : null}
      </div>
    </AbsoluteFill>
  );
};
