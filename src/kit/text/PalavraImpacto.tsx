import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { cores } from "../theme";
import { entraSai } from "../util";
import { fonteImpacto, fonteLegenda } from "../fonts";
import { useFormato } from "../format";

export type PalavraImpactoProps = {
  palavra: string;
  /** linha pequena acima (ex.: "Qual nível de") */
  acima?: string;
  /** linha pequena abaixo (ex.: "da humanidade?") */
  abaixo?: string;
  cor?: string;
  /** tamanho relativo (1 = padrão) */
  escala?: number;
};

/**
 * Palavra-chave gigante em sans extended, caixa alta, com glow.
 * Entra com blur→foco e o espaçamento entre letras abre lentamente durante todo o plano.
 */
export const PalavraImpacto: React.FC<PalavraImpactoProps> = ({ palavra, acima, abaixo, cor = cores.amarelo, escala = 1 }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const { u, vertical, larguraTexto } = useFormato();
  const ease = Easing.bezier(0.16, 1, 0.3, 1);
  const op = entraSai(frame, durationInFrames, 8, 6);
  const blur = interpolate(frame, [0, 10], [14, 0], { extrapolateRight: "clamp", easing: ease });
  const tracking = interpolate(frame, [0, durationInFrames], [0.06, 0.16], { extrapolateRight: "clamp", easing: Easing.out(Easing.quad) });
  const sc = interpolate(frame, [0, 12], [1.1, 1], { extrapolateRight: "clamp", easing: ease });
  const opSub = interpolate(frame, [4, 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  // ajusta o tamanho ao comprimento da palavra para caber na largura útil
  const base = u(vertical ? 120 : 130) * escala;
  const caber = larguraTexto / (Math.max(palavra.length, 4) * 0.95 * (1 + 0.16));
  const tamanho = Math.min(base, caber);
  const sub: React.CSSProperties = { fontFamily: fonteLegenda, fontWeight: 600, fontSize: tamanho * 0.32, color: cor, opacity: opSub, textShadow: `0 0 12px ${cor}66` };
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", pointerEvents: "none" }}>
      {/* véu escuro atrás do texto para garantir leitura em fundos claros */}
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 55% 35% at 50% 50%, rgba(0,0,0,0.55), rgba(0,0,0,0) 70%)", opacity: op }} />
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: tamanho * 0.14, opacity: op, scale: String(sc) }}>
        {acima ? <div style={sub}>{acima}</div> : null}
        <div
          style={{
            fontFamily: fonteImpacto,
            fontWeight: 800,
            fontSize: tamanho,
            letterSpacing: `${tracking}em`,
            marginRight: `-${tracking}em`,
            textTransform: "uppercase",
            color: cor,
            filter: `blur(${blur}px)`,
            lineHeight: 1.05,
            textShadow: `0 0 ${u(18)}px ${cor}AA, 0 0 ${u(48)}px ${cor}55, 0 4px 20px rgba(0,0,0,0.6)`,
            whiteSpace: "nowrap",
          }}
        >
          {palavra}
        </div>
        {abaixo ? <div style={sub}>{abaixo}</div> : null}
      </div>
    </AbsoluteFill>
  );
};
