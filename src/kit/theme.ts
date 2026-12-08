/**
 * Identidade visual do nicho (espaço / ciência / mistério).
 * Fonte da verdade: estilo/DIAGNOSTICO.md
 */
export const cores = {
  branco: "#F2F2F2",
  amarelo: "#E6F13A", // palavra de impacto (glow) — estilos A/C
  ambar: "#F5A623", // HUD / lower-thirds — estilo B
  petroleo: "#0B2A33", // sombras
  preto: "#050608",
  laranjaQuente: "#FF9A3C", // altas-luzes
} as const;

/** Curvas de animação padrão do kit */
export const curvas = {
  /** saída suave tipo "expo out" — entrada de textos e zooms */
  suave: [0.16, 1, 0.3, 1] as const,
  /** entrada e saída balanceadas — movimento de câmera */
  camera: [0.45, 0, 0.55, 1] as const,
  /** pancada rápida — impactos */
  impacto: [0.7, 0, 0.2, 1] as const,
};

export type Estilo = "A" | "B" | "C";
