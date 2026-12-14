/**
 * Fontes do kit carregadas de public/fonts (arquivos locais: o render não depende da internet).
 * Todas são Google Fonts sob licença OFL (uso comercial livre).
 */
import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

const carregar = (family: string, arquivos: { file: string; weight: string; style?: string }[]) => {
  for (const a of arquivos) {
    loadFont({ family, url: staticFile(`fonts/${a.file}`), weight: a.weight, style: a.style ?? "normal" }).catch((e) => console.error(e));
  }
  return `"${family}"`;
};

/** Legenda principal (estilos A e C) */
export const fonteLegenda = carregar("Montserrat", [
  { file: "Montserrat-500.ttf", weight: "500" },
  { file: "Montserrat-600.ttf", weight: "600" },
  { file: "Montserrat-700.ttf", weight: "700" },
]);
/** Palavra de impacto: sans extended em caixa alta */
export const fonteImpacto = carregar("Unbounded", [
  { file: "Unbounded-700.ttf", weight: "700" },
  { file: "Unbounded-800.ttf", weight: "800" },
]);
/** Títulos de capítulo / filme: serifa clássica espaçada */
export const fonteTitulo = carregar("Cinzel", [
  { file: "Cinzel-400.ttf", weight: "400" },
  { file: "Cinzel-600.ttf", weight: "600" },
]);
/** Lower-thirds, rótulos de dados, HUD (estilo B) */
export const fonteDados = carregar("Oswald", [
  { file: "Oswald-500.ttf", weight: "500" },
  { file: "Oswald-600.ttf", weight: "600" },
  { file: "Oswald-700.ttf", weight: "700" },
]);
/** Frases de suspense / máquina de escrever */
export const fonteSuspense = carregar("Inter", [
  { file: "Inter-300i.ttf", weight: "300", style: "italic" },
  { file: "Inter-400i.ttf", weight: "400", style: "italic" },
]);
/** Manuscrito (cartas, rascunhos) — Homemade Apple, Apache 2.0 */
export const fonteManuscrita = carregar("Homemade Apple", [{ file: "HomemadeApple-400.woff2", weight: "400" }]);
