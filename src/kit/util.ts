import { interpolate } from "remotion";

/**
 * Opacidade de entrada/saída segura para qualquer duração
 * (encurta os fades proporcionalmente quando o elemento é muito curto).
 */
export const entraSai = (frame: number, dur: number, entrada: number, saida: number) => {
  const k = Math.min(1, (dur - 1) / (entrada + saida));
  const e = Math.max(0.5, entrada * k);
  const s = Math.max(0.5, saida * k);
  return interpolate(frame, [0, e, Math.max(e + 0.01, dur - s), Math.max(e + 0.02, dur)], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
};
