import { useVideoConfig } from "remotion";

export const FORMATOS = {
  horizontal: { width: 1920, height: 1080 },
  vertical: { width: 1080, height: 1920 },
} as const;
export type Formato = keyof typeof FORMATOS;

/**
 * Métricas responsivas: `u(x)` escala um valor pensado para 1080p horizontal
 * para o formato atual. No vertical o texto fica proporcionalmente maior
 * (tela de celular) e as margens seguras sobem para fugir da UI do app.
 */
export const useFormato = () => {
  const { width, height } = useVideoConfig();
  const vertical = height > width;
  const base = Math.min(width, height) / 1080;
  const u = (px: number) => px * base * (vertical ? 1.12 : 1);
  return {
    vertical,
    width,
    height,
    u,
    /** linha de base das legendas (distância do topo, em px) */
    linhaLegenda: vertical ? height * 0.62 : height * 0.5,
    /** área útil de texto */
    larguraTexto: vertical ? width * 0.84 : width * 0.7,
    margemSegura: vertical ? { topo: height * 0.12, base: height * 0.2, lado: width * 0.08 } : { topo: height * 0.08, base: height * 0.1, lado: width * 0.06 },
  };
};
