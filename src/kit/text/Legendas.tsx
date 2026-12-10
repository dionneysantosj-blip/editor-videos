import React, { useMemo } from "react";
import { AbsoluteFill, Easing, interpolate, Sequence, useCurrentFrame, useVideoConfig } from "remotion";
import { createTikTokStyleCaptions, type Caption, type TikTokPage } from "@remotion/captions";
import { cores } from "../theme";
import { fonteLegenda } from "../fonts";
import { useFormato } from "../format";

export type LegendasProps = {
  legendas: Caption[];
  /** "blocos" = estilo A/B (1–4 palavras). "palavra" = estilo C (uma por vez) */
  modo?: "blocos" | "palavra";
  /** janela de agrupamento no modo blocos */
  msPorBloco?: number;
  /** cor base do texto */
  cor?: string;
  /** palavras (sem acento/caixa importam pouco) que ficam amarelas */
  destaques?: string[];
  /** trechos em segundos onde a legenda some (ex.: enquanto entra uma palavra de impacto) */
  ocultar?: { inicio: number; fim: number }[];
  /** deslocamento vertical extra (px), positivo desce */
  deslocamento?: number;
  /** tamanho da fonte em px (base 1080p); padrão 46 (blocos) / 56 (palavra) */
  tamanho?: number;
  /** peso da fonte; padrão 600 (blocos) / 700 (palavra). "Legenda de cinema": 500 */
  peso?: number;
};

const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]/g, "");

export const Legendas: React.FC<LegendasProps> = ({ legendas, modo = "blocos", msPorBloco = 900, cor = cores.branco, destaques = [], ocultar = [], deslocamento = 0, tamanho, peso }) => {
  const { fps } = useVideoConfig();
  const { pages } = useMemo(() => {
    // quebra o bloco no fim de frase (. ? ! :) e em pausas > 300 ms, para a legenda respirar com a fala
    const marcadas = legendas.map((c, i) => {
      const prox = legendas[i + 1];
      const fimFrase = /[.?!:…]$/.test(c.text.trim());
      const pausa = prox ? prox.startMs - c.endMs > 300 : false;
      return fimFrase || pausa ? { ...c, pageBreakAfter: true } : c;
    });
    return createTikTokStyleCaptions({ captions: marcadas, combineTokensWithinMilliseconds: modo === "palavra" ? 0 : msPorBloco });
  }, [legendas, modo, msPorBloco]);
  const destaqueSet = useMemo(() => new Set(destaques.map(norm)), [destaques]);
  const maxMs = modo === "palavra" ? 1400 : 2600;

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {pages.map((page, i) => {
        const prox = pages[i + 1];
        const fimMs = Math.min(prox ? prox.startMs : Infinity, page.startMs + maxMs);
        // se a página começa durante um trecho oculto, ela só aparece quando o trecho termina (se ainda houver fala)
        let ini = page.startMs / 1000;
        for (let k = 0; k < ocultar.length; k++) {
          const o = ocultar.find((x) => ini >= x.inicio && ini < x.fim);
          if (!o) break;
          ini = o.fim;
        }
        if (ini * 1000 >= fimMs - 250) return null;
        const startFrame = Math.round(ini * fps);
        const corte = ocultar.find((o) => o.inicio > ini && o.inicio * 1000 < fimMs);
        const endFrame = Math.round(((corte ? corte.inicio * 1000 : fimMs) / 1000) * fps);
        const dur = endFrame - startFrame;
        if (dur <= 0) return null;
        return (
          <Sequence key={i} from={startFrame} durationInFrames={dur} name={`legenda ${page.text.trim()}`}>
            <Pagina page={page} modo={modo} cor={cor} destaqueSet={destaqueSet} deslocamento={deslocamento} tamanhoPx={tamanho} peso={peso} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};

const Pagina: React.FC<{ page: TikTokPage; modo: "blocos" | "palavra"; cor: string; destaqueSet: Set<string>; deslocamento: number; tamanhoPx?: number; peso?: number }> = ({ page, modo, cor, destaqueSet, deslocamento, tamanhoPx, peso }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const { u, linhaLegenda, larguraTexto, vertical } = useFormato();
  const entrada = modo === "palavra" ? 4 : 6;
  const ent = Math.min(entrada, Math.max(1, durationInFrames - 2));
  const saiIni = Math.max(ent + 0.5, durationInFrames - 3);
  const op = interpolate(frame, [0, ent, saiIni, Math.max(saiIni + 0.5, durationInFrames)], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const blur = interpolate(frame, [0, entrada], [8, 0], { extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) });
  const sobe = interpolate(frame, [0, entrada + 4], [u(10), 0], { extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) });
  const tamanho = tamanhoPx ? u(tamanhoPx) : modo === "palavra" ? u(vertical ? 64 : 56) : u(vertical ? 58 : 46);
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: linhaLegenda + deslocamento,
        translate: `0 calc(-50% + ${sobe}px)`,
        display: "flex",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          maxWidth: larguraTexto,
          textAlign: "center",
          fontFamily: fonteLegenda,
          fontWeight: peso ?? (modo === "palavra" ? 700 : 600),
          fontSize: tamanho,
          lineHeight: 1.15,
          color: cor,
          opacity: op,
          filter: `blur(${blur}px)`,
          whiteSpace: "pre-wrap",
          textShadow: "0 0 3px rgba(0,0,0,0.9), 0 2px 12px rgba(0,0,0,0.85), 0 0 36px rgba(0,0,0,0.7)",
        }}
      >
        {page.tokens.map((t, j) => {
          const destaque = destaqueSet.has(norm(t.text));
          return (
            <span key={j} style={destaque ? { color: cores.amarelo, textShadow: `0 0 18px ${cores.amarelo}88, 0 2px 14px rgba(0,0,0,0.7)` } : undefined}>
              {t.text}
            </span>
          );
        })}
      </div>
    </div>
  );
};
