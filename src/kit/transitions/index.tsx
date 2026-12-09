import React from "react";
import { AbsoluteFill, random } from "remotion";
import { linearTiming, type TransitionPresentation, type TransitionPresentationComponentProps } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";

type Vazio = Record<string, never>;

/* ---------- FLASH DE LUZ: estoura para branco e revela o próximo plano ---------- */
const FlashComp: React.FC<TransitionPresentationComponentProps<Vazio>> = ({ children, presentationDirection, presentationProgress: p }) => {
  const saindo = presentationDirection === "exiting";
  // saída: brilho sobe até o pico no meio; entrada: começa estourada e desce
  const brilho = saindo ? 1 + 2.2 * Math.min(1, p / 0.5) ** 2 : 1 + 2.2 * Math.max(0, 1 - (p - 0.5) / 0.5) ** 2;
  const visivel = saindo ? p < 0.5 : p >= 0.5;
  return <AbsoluteFill style={{ opacity: visivel ? 1 : 0, filter: `brightness(${brilho}) saturate(${1 / Math.sqrt(brilho)})` }}>{children}</AbsoluteFill>;
};
export const flash = (): TransitionPresentation<Vazio> => ({ component: FlashComp, props: {} });

/* ---------- MERGULHO NO PRETO: sai para o preto e volta ---------- */
const DipComp: React.FC<TransitionPresentationComponentProps<Vazio>> = ({ children, presentationDirection, presentationProgress: p }) => {
  const op = presentationDirection === "exiting" ? Math.max(0, 1 - p / 0.5) : Math.max(0, (p - 0.5) / 0.5);
  return <AbsoluteFill style={{ opacity: op }}>{children}</AbsoluteFill>;
};
export const mergulhoPreto = (): TransitionPresentation<Vazio> => ({ component: DipComp, props: {} });

/* ---------- ZOOM ATRAVÉS: o plano A avança para a câmera, B chega desacelerando ---------- */
const ZoomComp: React.FC<TransitionPresentationComponentProps<Vazio>> = ({ children, presentationDirection, presentationProgress: p }) => {
  const saindo = presentationDirection === "exiting";
  const e = (x: number) => x * x * x; // acelera
  const d = (x: number) => 1 - (1 - x) ** 3; // desacelera
  const scale = saindo ? 1 + 0.35 * e(Math.min(1, p / 0.5)) : 1.25 - 0.25 * d(Math.max(0, (p - 0.5) / 0.5));
  const blur = saindo ? 8 * e(Math.min(1, p / 0.5)) : 8 * (1 - d(Math.max(0, (p - 0.5) / 0.5)));
  const visivel = saindo ? p < 0.5 : p >= 0.5;
  return <AbsoluteFill style={{ opacity: visivel ? 1 : 0, scale: String(scale), filter: `blur(${blur}px)` }}>{children}</AbsoluteFill>;
};
export const zoomAtraves = (): TransitionPresentation<Vazio> => ({ component: ZoomComp, props: {} });

/* ---------- GLITCH: separação RGB + tremor, corte no meio ---------- */
const GlitchComp: React.FC<TransitionPresentationComponentProps<Vazio>> = ({ children, presentationDirection, presentationProgress: p }) => {
  const saindo = presentationDirection === "exiting";
  const intensidade = Math.sin(Math.PI * p); // pico no meio
  const passo = Math.floor(p * 12);
  const dx = (random(`gx${passo}`) - 0.5) * 18 * intensidade;
  const dy = (random(`gy${passo}`) - 0.5) * 4 * intensidade;
  const off = 5 * intensidade;
  const visivel = saindo ? p < 0.5 : p >= 0.5;
  return (
    <AbsoluteFill
      style={{
        opacity: visivel ? 1 : 0,
        translate: `${dx}px ${dy}px`,
        filter: `drop-shadow(${off}px 0 0 rgba(255,0,60,0.75)) drop-shadow(${-off}px 0 0 rgba(0,220,255,0.75)) contrast(${1 + 0.15 * intensidade})`,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};
export const glitch = (): TransitionPresentation<Vazio> => ({ component: GlitchComp, props: {} });

/* ---------- DISSOLVE (estilo C) ---------- */
export const dissolve = () => fade();

/** Durações padrão (frames a 30 fps) — use com <TransitionSeries.Transition timing={...}> */
export const tempos = {
  flash: () => linearTiming({ durationInFrames: 14 }),
  mergulhoPreto: () => linearTiming({ durationInFrames: 20 }),
  zoomAtraves: () => linearTiming({ durationInFrames: 16 }),
  glitch: () => linearTiming({ durationInFrames: 10 }),
  dissolve: () => linearTiming({ durationInFrames: 20 }),
  dissolveLongo: () => linearTiming({ durationInFrames: 30 }),
};
