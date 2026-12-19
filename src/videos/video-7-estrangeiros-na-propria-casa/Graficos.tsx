import React, { useMemo } from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { cores, fonteDados, fonteImpacto, fonteLegenda, useFormato } from "../../kit";

const ease = Easing.bezier(0.16, 1, 0.3, 1);
const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
/** relógio absoluto (segundos da narração) a partir do início da <Sequence> */
const useAbs = (t0: number) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return t0 + frame / fps;
};
/** PRNG determinístico (o render usa vários processos: nada de Math.random) */
const rng = (seed: number) => () => {
  seed = (seed * 1664525 + 1013904223) % 4294967296;
  return seed / 4294967296;
};
type P3 = [number, number, number];
/** "fundo" = só o grafismo (vai dentro do FilmLook); "texto" = só os letreiros (por cima, sem a grade de cor) */
export type Parte = "tudo" | "fundo" | "texto";
const rotY = (p: P3, a: number): P3 => [p[0] * Math.cos(a) + p[2] * Math.sin(a), p[1], -p[0] * Math.sin(a) + p[2] * Math.cos(a)];
const rotX = (p: P3, a: number): P3 => [p[0], p[1] * Math.cos(a) - p[2] * Math.sin(a), p[1] * Math.sin(a) + p[2] * Math.cos(a)];

/** escurece a cena entre `de` e `ate` (segundos absolutos) — fade da imagem para o preto */
export const ApagarEntre: React.FC<{ t0: number; de: number; ate: number }> = ({ t0, de, ate }) => {
  const t = useAbs(t0);
  const o = interpolate(t, [de, ate], [0, 1], { ...cl, easing: Easing.bezier(0.45, 0, 0.55, 1) });
  return <AbsoluteFill style={{ backgroundColor: "#000", opacity: o }} />;
};

/** poeira de estrelas em paralaxe atrás dos letterings 3D */
const Poeira: React.FC<{ t: number; n?: number; seed?: number; cor?: string; op?: number }> = ({ t, n = 90, seed = 3, cor = "#BFD8FF", op = 1 }) => {
  const { width, height } = useVideoConfig();
  const { u } = useFormato();
  const pts = useMemo(() => {
    const r = rng(seed);
    return Array.from({ length: n }, () => ({ x: r(), y: r(), z: 0.2 + r() * 0.8, f: r() * 6 }));
  }, [n, seed]);
  return (
    <svg width={width} height={height} style={{ position: "absolute", inset: 0, opacity: op }}>
      {pts.map((p, i) => {
        const x = ((p.x + t * 0.012 * p.z) % 1) * width;
        const y = p.y * height;
        return <circle key={i} cx={x} cy={y} r={u(1.2 + p.z * 1.8)} fill={cor} opacity={(0.15 + p.z * 0.45) * (0.7 + 0.3 * Math.sin(t * 2 + p.f))} />;
      })}
    </svg>
  );
};

/* ------------------------------------------------------------------ */
/* Lettering 3D: palavras chegando do fundo num plano em perspectiva   */
/* ------------------------------------------------------------------ */
export type Palavra3D = { txt: string; em: number; linha: number; destaque?: boolean };

const extrusao = (u: (n: number) => number, cor: string, camadas = 10) =>
  Array.from({ length: camadas }, (_, i) => `${u(i * 0.9)}px ${u(i * 1.1)}px 0 ${cor}`).join(", ");

export const Lettering3D: React.FC<{
  t0: number;
  palavras: Palavra3D[];
  /** tamanho (px 1080p) de cada linha */
  tamanhos: number[];
  /** linhas em destaque amarelo */
  corDestaque?: string;
}> = ({ t0, palavras, tamanhos, corDestaque = cores.amarelo }) => {
  const t = useAbs(t0);
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const { u } = useFormato();
  const sai = interpolate(frame, [durationInFrames - 10, durationInFrames], [1, 0], cl);
  const vida = t - t0;
  // câmera: o plano gira devagar e se aproxima
  const ry = interpolate(vida, [0, 4], [-16, -4], cl);
  const rx = interpolate(vida, [0, 4], [14, 6], cl);
  const z = interpolate(vida, [0, 4], [-120, 40], cl);
  const linhas = Array.from(new Set(palavras.map((p) => p.linha))).sort();
  return (
    <AbsoluteFill style={{ pointerEvents: "none", opacity: sai }}>
      <Poeira t={vida} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 55% 40% at 50% 50%, rgba(40,70,120,0.22), rgba(0,0,0,0) 70%)" }} />
      <AbsoluteFill style={{ perspective: u(1300), alignItems: "center", justifyContent: "center" }}>
        <div
          style={{
            transformStyle: "preserve-3d",
            transform: `translateZ(${u(z)}px) rotateX(${rx}deg) rotateY(${ry}deg)`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: u(30),
          }}
        >
          {linhas.map((l) => (
            <div key={l} style={{ display: "flex", gap: u(tamanhos[l] * 0.32), alignItems: "baseline", transformStyle: "preserve-3d" }}>
              {palavras
                .filter((p) => p.linha === l)
                .map((p, i) => {
                  const k = interpolate(t, [p.em - 0.05, p.em + 0.45], [0, 1], { ...cl, easing: ease });
                  const cor = p.destaque ? corDestaque : cores.branco;
                  const sombra = p.destaque ? "#5E6410" : "#2A3240";
                  return (
                    <span
                      key={i}
                      style={{
                        fontFamily: fonteImpacto,
                        fontWeight: 800,
                        fontSize: u(tamanhos[l]),
                        lineHeight: 1.15,
                        letterSpacing: p.destaque ? `${0.02 + (1 - k) * 0.25}em` : "0.02em",
                        textTransform: "uppercase",
                        color: cor,
                        opacity: k,
                        transform: `translateZ(${u((1 - k) * -700)}px) rotateX(${(1 - k) * 40}deg)`,
                        filter: `blur(${(1 - k) * 10}px)`,
                        textShadow: `${extrusao(u, sombra)}, 0 0 ${u(40)}px ${cor}${p.destaque ? "77" : "33"}, 0 ${u(18)}px ${u(30)}px rgba(0,0,0,0.9)`,
                        whiteSpace: "nowrap",
                        display: "inline-block",
                      }}
                    >
                      {p.txt}
                    </span>
                  );
                })}
            </div>
          ))}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/* DNA 3D se rompendo pelo UV                                          */
/* ------------------------------------------------------------------ */
export const DnaRompendo: React.FC<{ t0: number; impacto: number; parte?: Parte }> = ({ t0, impacto, parte = "tudo" }) => {
  const t = useAbs(t0);
  const { width, height } = useVideoConfig();
  const { u } = useFormato();
  const N = 34;
  const cx = width * 0.56;
  const cy = height * 0.5;
  const R = u(140);
  const passo = u(19);
  const ang0 = (t - t0) * 1.3;
  const quebra = interpolate(t, [impacto, impacto + 1.3], [0, 1], { ...cl, easing: Easing.out(Easing.cubic) });
  const flash = interpolate(t, [impacto - 0.05, impacto + 0.06, impacto + 0.7], [0, 1, 0], cl);
  const raio = interpolate(t, [impacto - 0.45, impacto], [0, 1], { ...cl, easing: Easing.in(Easing.quad) });
  const ic = N * 0.52;
  const aleat = useMemo(() => {
    const r = rng(11);
    return Array.from({ length: N }, () => [r() - 0.5, r() - 0.5, r() - 0.5, r()]);
  }, []);
  const tilt = 0.32; // hélice inclinada na diagonal
  const proj = (p: P3) => {
    let q = rotY(p, 0);
    // inclina no plano da tela
    q = [q[0] * Math.cos(tilt) - q[1] * Math.sin(tilt), q[0] * Math.sin(tilt) + q[1] * Math.cos(tilt), q[2]];
    const s = 900 / (900 + q[2] / (u(1) || 1));
    return { X: cx + q[0] * s, Y: cy + q[1] * s, z: q[2], s };
  };
  const pares = Array.from({ length: N }, (_, i) => {
    const y = (i - (N - 1) / 2) * passo;
    const a = ang0 + i * 0.42;
    const perto = Math.max(0, 1 - Math.abs(i - ic) / 5); // 1 no ponto do impacto
    const lado = i < ic ? -1 : 1;
    // as duas metades se afastam ao longo do eixo; os pedaços do centro se soltam
    const afasta = quebra * (u(70) * lado + aleat[i][0] * u(60) * perto);
    const deriva: P3 = [aleat[i][1] * u(260) * perto * quebra, afasta, aleat[i][2] * u(260) * perto * quebra];
    const giro = quebra * perto * (aleat[i][3] - 0.5) * 3;
    const A: P3 = [R * Math.cos(a + giro) + deriva[0], y + deriva[1], R * Math.sin(a + giro) + deriva[2]];
    const B: P3 = [R * Math.cos(a + Math.PI - giro) + deriva[0] * 0.8, y + deriva[1], R * Math.sin(a + Math.PI - giro) + deriva[2] * 0.8];
    return { A: proj(A), B: proj(B), perto, i };
  });
  const corA = "#4FD8FF";
  const corB = "#8A7DFF";
  const entra = interpolate(t - t0, [0, 0.6], [0, 1], cl);
  const hit = proj([0, (ic - (N - 1) / 2) * passo, 0]);
  const letreiro = (
      <div
        style={{
          position: "absolute",
          left: "7%",
          bottom: "11%",
          display: "flex",
          flexDirection: "column",
          gap: u(4),
          opacity: interpolate(t, [impacto - 0.2, impacto + 0.25], [0, 1], cl),
          translate: `0 ${interpolate(t, [impacto - 0.2, impacto + 0.25], [u(20), 0], { ...cl, easing: ease })}px`,
        }}
      >
        <div style={{ fontFamily: fonteDados, fontWeight: 600, fontSize: u(40), letterSpacing: "0.06em", color: cores.branco, textTransform: "uppercase" }}>quebra o nosso</div>
        <div style={{ fontFamily: fonteDados, fontWeight: 700, fontSize: u(130), lineHeight: 1, color: cores.amarelo, textShadow: `0 0 ${u(26)}px ${cores.amarelo}55` }}>DNA</div>
      </div>
  );
  if (parte === "texto") return <AbsoluteFill style={{ pointerEvents: "none" }}>{letreiro}</AbsoluteFill>;
  return (
    <AbsoluteFill style={{ backgroundColor: "#020409", opacity: entra }}>
      <Poeira t={t - t0} n={70} seed={5} op={0.6} />
      <svg width={width} height={height} style={{ position: "absolute", inset: 0 }}>
        <defs>
          <filter id="dna-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation={u(5)} result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <linearGradient id="uv" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#C77DFF" stopOpacity={0} />
            <stop offset="1" stopColor="#E6CCFF" stopOpacity={1} />
          </linearGradient>
          <radialGradient id="dna-flash">
            <stop offset="0" stopColor="#FFFFFF" stopOpacity={0.9} />
            <stop offset="0.3" stopColor="#C77DFF" stopOpacity={0.45} />
            <stop offset="1" stopColor="#C77DFF" stopOpacity={0} />
          </radialGradient>
        </defs>
        <g filter="url(#dna-glow)">
          {/* degraus (pares de bases) — metade de cada cor; os do centro se partem */}
          {pares.map((p) => {
            const mx = (p.A.X + p.B.X) / 2;
            const my = (p.A.Y + p.B.Y) / 2;
            const fenda = p.perto * quebra;
            const gx = (p.B.X - p.A.X) * 0.5 * fenda * 0.6;
            const gy = (p.B.Y - p.A.Y) * 0.5 * fenda * 0.6;
            const zo = interpolate((p.A.z + p.B.z) / 2, [-R, R], [0.95, 0.35], cl);
            return (
              <g key={`r${p.i}`} opacity={zo}>
                <line x1={p.A.X} y1={p.A.Y} x2={mx - gx} y2={my - gy} stroke={corA} strokeWidth={u(4)} strokeLinecap="round" />
                <line x1={p.B.X} y1={p.B.Y} x2={mx + gx} y2={my + gy} stroke={corB} strokeWidth={u(4)} strokeLinecap="round" />
              </g>
            );
          })}
          {/* espinhas (fitas) */}
          {pares.slice(0, -1).map((p, k) => {
            const q = pares[k + 1];
            const rompe = Math.abs(k + 0.5 - ic) < 1.2 && quebra > 0.02;
            if (rompe) return null;
            const oa = interpolate(p.A.z, [-R, R], [1, 0.3], cl);
            const ob = interpolate(p.B.z, [-R, R], [1, 0.3], cl);
            return (
              <g key={`b${k}`}>
                <line x1={p.A.X} y1={p.A.Y} x2={q.A.X} y2={q.A.Y} stroke={corA} strokeWidth={u(7)} strokeLinecap="round" opacity={oa} />
                <line x1={p.B.X} y1={p.B.Y} x2={q.B.X} y2={q.B.Y} stroke={corB} strokeWidth={u(7)} strokeLinecap="round" opacity={ob} />
              </g>
            );
          })}
          {pares.map((p) => (
            <g key={`n${p.i}`}>
              <circle cx={p.A.X} cy={p.A.Y} r={u(7) * p.A.s} fill="#DDF7FF" opacity={interpolate(p.A.z, [-R, R], [1, 0.35], cl)} />
              <circle cx={p.B.X} cy={p.B.Y} r={u(7) * p.B.s} fill="#E6E1FF" opacity={interpolate(p.B.z, [-R, R], [1, 0.35], cl)} />
            </g>
          ))}
        </g>
        {/* raio UV vindo do alto à direita */}
        <line
          x1={width * 0.98}
          y1={-u(40)}
          x2={width * 0.98 + (hit.X - width * 0.98) * raio}
          y2={-u(40) + (hit.Y + u(40)) * raio}
          stroke="url(#uv)"
          strokeWidth={u(10)}
          opacity={raio > 0 ? interpolate(t, [impacto, impacto + 0.6], [1, 0.15], cl) : 0}
          filter="url(#dna-glow)"
        />
        <circle cx={hit.X} cy={hit.Y} r={u(260) * (0.4 + flash)} fill="url(#dna-flash)" opacity={flash} />
        {/* faíscas do rompimento */}
        {aleat.slice(0, 28).map((a, i) => {
          const k = interpolate(t, [impacto, impacto + 1.2], [0, 1], { ...cl, easing: Easing.out(Easing.quad) });
          const ang = a[3] * Math.PI * 2;
          const d = u(60 + 320 * Math.abs(a[0] * 2)) * k;
          return <circle key={`f${i}`} cx={hit.X + Math.cos(ang) * d} cy={hit.Y + Math.sin(ang) * d} r={u(3)} fill={i % 2 ? corA : "#E6CCFF"} opacity={(1 - k) * 0.9} />;
        })}
        <text x={width * 0.7} y={u(110)} fontFamily={fonteDados} fontWeight={600} fontSize={u(30)} letterSpacing="0.16em" fill="#D9B8FF" opacity={raio}>
          RADIAÇÃO UV
        </text>
      </svg>
      {parte === "tudo" ? letreiro : null}
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/* Células falhando com +5 °C                                          */
/* ------------------------------------------------------------------ */
export const CelulasFalhando: React.FC<{ t0: number; sobe: [number, number]; falham: [number, number]; parte?: Parte }> = ({ t0, sobe, falham, parte = "tudo" }) => {
  const t = useAbs(t0);
  const { width, height } = useVideoConfig();
  const { u } = useFormato();
  const vida = t - t0;
  const celulas = useMemo(() => {
    const r = rng(23);
    const lista: { x: number; y: number; z: number; r: number; f: number; ordem: number }[] = [];
    const pos: [number, number, number][] = [
      [0.5, 0.5, 0], [0.33, 0.38, 0.3], [0.67, 0.36, 0.25], [0.3, 0.68, 0.15], [0.7, 0.66, 0.2],
      [0.5, 0.22, 0.6], [0.16, 0.52, 0.7], [0.84, 0.52, 0.7], [0.5, 0.82, 0.55], [0.2, 0.22, 0.9], [0.82, 0.2, 0.9],
    ];
    pos.forEach((p, i) => lista.push({ x: p[0], y: p[1], z: p[2], r: 0.9 + r() * 0.25, f: r() * 6, ordem: r() }));
    const ordem = [...lista].sort((a, b) => a.ordem - b.ordem);
    ordem.forEach((c, k) => (c.ordem = k / (ordem.length - 1)));
    return lista.sort((a, b) => b.z - a.z);
  }, []);
  const temp = interpolate(t, sobe, [37, 42], { ...cl, easing: Easing.inOut(Easing.quad) });
  const quente = interpolate(temp, [37, 42], [0, 1], cl);
  const area = { x: width * 0.58, y: height * 0.5, w: width * 0.62, h: height * 0.78 };
  const cam = 1 + vida * 0.025;
  const blob = (cx: number, cy: number, raio: number, tremor: number, fase: number, n = 48) => {
    const pts: string[] = [];
    for (let k = 0; k <= n; k++) {
      const a = (k / n) * Math.PI * 2;
      const rr = raio * (1 + 0.05 * Math.sin(a * 3 + fase + vida * 1.5) + tremor * 0.045 * Math.sin(a * 5 + vida * 22 + fase) + tremor * 0.02 * Math.sin(a * 11 - vida * 31));
      pts.push(`${(cx + Math.cos(a) * rr).toFixed(1)},${(cy + Math.sin(a) * rr).toFixed(1)}`);
    }
    return `M${pts.join("L")}Z`;
  };
  const vermelho = "#FF4B3E";
  const tubo = { x: width * 0.12, y0: height * 0.22, y1: height * 0.74 };
  const nivel = tubo.y1 - (tubo.y1 - tubo.y0) * (0.25 + quente * 0.7);
  const letreiros = (
    <>
      <div style={{ position: "absolute", left: "6.2%", top: "9%", fontFamily: fonteDados, fontWeight: 700, fontSize: u(92), lineHeight: 1, color: quente > 0.6 ? vermelho : cores.branco, textShadow: `0 0 ${u(24)}px ${quente > 0.6 ? vermelho : "#FFFFFF"}55`, fontVariantNumeric: "tabular-nums" }}>
        {temp.toFixed(1).replace(".", ",")} °C
      </div>
      <div
        style={{
          position: "absolute",
          right: "6%",
          bottom: "9%",
          textAlign: "right",
          opacity: interpolate(t, [falham[0] - 0.3, falham[0] + 0.2], [0, 1], cl),
          fontFamily: fonteDados,
          textTransform: "uppercase",
        }}
      >
        <div style={{ fontWeight: 600, fontSize: u(40), letterSpacing: "0.06em", color: cores.branco }}>as células começam a</div>
        <div style={{ fontWeight: 700, fontSize: u(120), lineHeight: 1.05, color: vermelho, textShadow: `0 0 ${u(26)}px ${vermelho}55` }}>falhar.</div>
      </div>
    </>
  );
  if (parte === "texto") return <AbsoluteFill style={{ pointerEvents: "none" }}>{letreiros}</AbsoluteFill>;
  return (
    <AbsoluteFill style={{ backgroundColor: "#03060A", opacity: interpolate(vida, [0, 0.5], [0, 1], cl) }}>
      <svg width={width} height={height} style={{ position: "absolute", inset: 0 }}>
        <defs>
          <filter id="cel-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation={u(6)} result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          {[0, 1, 2, 3].map((b) => (
            <filter key={b} id={`cel-dof${b}`}>
              <feGaussianBlur stdDeviation={u(b * 3)} />
            </filter>
          ))}
          <radialGradient id="cel-in">
            <stop offset="0" stopColor="#7CF5D2" stopOpacity={0.05} />
            <stop offset="0.8" stopColor="#7CF5D2" stopOpacity={0.22} />
            <stop offset="1" stopColor="#7CF5D2" stopOpacity={0.5} />
          </radialGradient>
          <radialGradient id="cel-morta">
            <stop offset="0" stopColor="#3A1512" stopOpacity={0.1} />
            <stop offset="1" stopColor="#FF4B3E" stopOpacity={0.35} />
          </radialGradient>
        </defs>
        <g transform={`translate(${area.x} ${area.y}) scale(${cam}) translate(${-area.x} ${-area.y})`}>
          {celulas.map((c, i) => {
            const s = 1 / (1 + c.z * 0.9);
            const X = area.x + (c.x - 0.5) * area.w * s;
            const Y = area.y + (c.y - 0.5) * area.h * s;
            const raio = u(105) * c.r * s;
            const tf = falham[0] + (falham[1] - falham[0]) * c.ordem;
            const morre = interpolate(t, [tf, tf + 0.55], [0, 1], { ...cl, easing: Easing.in(Easing.quad) });
            const tremor = quente * 0.6 + interpolate(t, [tf - 0.4, tf], [0, 1], cl) * (1 - morre) * 1.2;
            const encolhe = 1 - morre * 0.22;
            const dof = Math.min(3, Math.round(c.z * 3.4));
            const cor = morre > 0.5 ? vermelho : "#7CF5D2";
            return (
              <g key={i} filter={`url(#cel-dof${dof})`} opacity={(1 - c.z * 0.45) * (1 - morre * 0.55)}>
                <path d={blob(X, Y, raio * encolhe, tremor, c.f)} fill={morre > 0.5 ? "url(#cel-morta)" : "url(#cel-in)"} stroke={cor} strokeWidth={u(3) * s} filter="url(#cel-glow)" />
                {/* núcleo */}
                <circle cx={X + raio * 0.12} cy={Y - raio * 0.08} r={raio * 0.32 * (1 - morre * 0.5)} fill={morre > 0.5 ? "#7A2620" : "#B7FFE9"} opacity={0.75 * (1 - morre * 0.6)} />
                {/* organelas */}
                {[0, 1, 2, 3, 4].map((k) => {
                  const a = c.f + k * 1.3 + vida * 0.4;
                  return <circle key={k} cx={X + Math.cos(a) * raio * 0.6} cy={Y + Math.sin(a) * raio * 0.55} r={raio * 0.07} fill={cor} opacity={0.6 * (1 - morre)} />;
                })}
                {/* rachadura na membrana quando falha */}
                {morre > 0.15 ? (
                  <path
                    d={`M${X - raio * 0.9},${Y - raio * 0.2} l${raio * 0.35},${raio * 0.12} l${raio * 0.2},${-raio * 0.18} l${raio * 0.3},${raio * 0.2}`}
                    stroke="#FFFFFF"
                    strokeWidth={u(2.5) * s}
                    fill="none"
                    opacity={morre}
                  />
                ) : null}
              </g>
            );
          })}
        </g>
        {/* termômetro */}
        <rect x={tubo.x - u(16)} y={tubo.y0} width={u(32)} height={tubo.y1 - tubo.y0} rx={u(16)} fill="none" stroke="#FFFFFF55" strokeWidth={u(3)} />
        <rect x={tubo.x - u(9)} y={nivel} width={u(18)} height={tubo.y1 - nivel} rx={u(9)} fill={quente > 0.6 ? vermelho : cores.laranjaQuente} filter="url(#cel-glow)" />
        <circle cx={tubo.x} cy={tubo.y1 + u(26)} r={u(30)} fill={quente > 0.6 ? vermelho : cores.laranjaQuente} filter="url(#cel-glow)" />
        {[37, 38, 39, 40, 41, 42].map((g, k) => {
          const y = tubo.y1 - (tubo.y1 - tubo.y0) * (0.25 + (k / 5) * 0.7);
          return (
            <g key={g}>
              <line x1={tubo.x + u(24)} y1={y} x2={tubo.x + u(40)} y2={y} stroke="#FFFFFF77" strokeWidth={u(2)} />
              <text x={tubo.x + u(50)} y={y + u(9)} fontFamily={fonteDados} fontWeight={500} fontSize={u(24)} fill="#FFFFFF99">
                {g}°
              </text>
            </g>
          );
        })}
      </svg>
      {parte === "tudo" ? letreiros : null}
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/* Bennu: asteroide 3D → poeira → as 5 letras do código genético        */
/* ------------------------------------------------------------------ */
const gerarAsteroide = (): { p: P3; n: P3; b: number }[] => {
  const r = rng(41);
  const pts: { p: P3; n: P3; b: number }[] = [];
  const pedras = Array.from({ length: 14 }, () => {
    const u2 = r() * 2 - 1;
    const th = r() * Math.PI * 2;
    const s = Math.sqrt(1 - u2 * u2);
    return { d: [s * Math.cos(th), u2, s * Math.sin(th)] as P3, k: 0.05 + r() * 0.08, w: 0.15 + r() * 0.15 };
  });
  for (let i = 0; i < 2800; i++) {
    const u2 = r() * 2 - 1;
    const th = r() * Math.PI * 2;
    const s = Math.sqrt(1 - u2 * u2);
    const d: P3 = [s * Math.cos(th), u2, s * Math.sin(th)];
    // forma de pião (crista no equador) + rugosidade + matacões
    let raio = 0.78 + 0.24 * (1 - Math.abs(u2)) ** 1.6 + (r() - 0.5) * 0.04;
    for (const pd of pedras) {
      const dot = d[0] * pd.d[0] + d[1] * pd.d[1] + d[2] * pd.d[2];
      if (dot > 1 - pd.w) raio += pd.k * ((dot - (1 - pd.w)) / pd.w);
    }
    pts.push({ p: [d[0] * raio, d[1] * raio * 0.92, d[2] * raio], n: d, b: r() });
  }
  return pts;
};

const LETRAS = [
  { l: "A", nome: "adenina" },
  { l: "G", nome: "guanina" },
  { l: "C", nome: "citosina" },
  { l: "T", nome: "timina" },
  { l: "U", nome: "uracila" },
];

export const BennuCodigo: React.FC<{ t0: number; poeira: number; letras: number; texto: number; parte?: Parte }> = ({ t0, poeira, letras, texto, parte = "tudo" }) => {
  const t = useAbs(t0);
  const vida = t - t0;
  const { width, height } = useVideoConfig();
  const { u } = useFormato();
  const pts = useMemo(gerarAsteroide, []);
  const graos = useMemo(() => {
    const r = rng(77);
    return Array.from({ length: 120 }, (_, i) => ({ a: r() * Math.PI * 2, d: r(), alvo: i % 5, j: r(), v: r() }));
  }, []);
  // o asteroide entra grande no centro e recua para a direita quando as letras chegam
  const recua = interpolate(t, [letras - 0.6, letras + 0.8], [0, 1], { ...cl, easing: Easing.inOut(Easing.cubic) });
  const cx = width * interpolate(recua, [0, 1], [0.55, 0.82]);
  const cy = height * interpolate(recua, [0, 1], [0.48, 0.3]);
  const R = u(interpolate(recua, [0, 1], [330, 170])) * (1 + vida * 0.015);
  const ang = vida * 0.55;
  const luz: P3 = [-0.6, -0.5, -0.62];
  const P = pts
    .map((q) => {
      const p = rotX(rotY(q.p, ang), 0.32);
      const n = rotX(rotY(q.n, ang), 0.32);
      const s = 3 / (3 + p[2]);
      const lam = Math.max(0, -(n[0] * luz[0] + n[1] * luz[1] + n[2] * luz[2]) * -1);
      return { X: cx + p[0] * R * s, Y: cy + p[1] * R * s, z: p[2], lam, b: q.b, s };
    })
    .filter((q) => q.z < 0.15)
    .sort((a, b) => b.z - a.z);
  const entra = interpolate(vida, [0, 0.7], [0, 1], cl);
  const dataOp = interpolate(vida, [0.15, 0.6], [0, 1], cl) * interpolate(t, [poeira + 0.2, poeira + 0.8], [1, 0], cl);
  const lx0 = width * 0.5 - u(380);
  const ly = height * 0.62;
  const passoL = u(190);
  const letreiros = (
    <>
      {/* rótulo do alvo */}
      <div style={{ position: "absolute", left: "7%", top: "12%", opacity: dataOp, fontFamily: fonteDados }}>
        <div style={{ fontWeight: 700, fontSize: u(150), lineHeight: 1, color: cores.amarelo, textShadow: `0 0 ${u(26)}px ${cores.amarelo}55` }}>2025</div>
        <div style={{ fontWeight: 600, fontSize: u(36), letterSpacing: "0.16em", color: cores.branco }}>ASTEROIDE BENNU</div>
        <div style={{ fontWeight: 500, fontSize: u(24), letterSpacing: "0.14em", color: "#FFFFFFAA", marginTop: u(6) }}>AMOSTRA DA SONDA OSIRIS-REx</div>
      </div>
      <div
        style={{
          position: "absolute",
          left: "7%",
          top: "12%",
          opacity: interpolate(t, [poeira + 0.3, poeira + 0.8], [0, 1], cl) * interpolate(t, [letras - 0.3, letras + 0.2], [1, 0], cl),
          fontFamily: fonteDados,
          textTransform: "uppercase",
        }}
      >
        <div style={{ fontWeight: 600, fontSize: u(40), letterSpacing: "0.06em", color: cores.branco }}>a poeira do</div>
        <div style={{ fontWeight: 700, fontSize: u(130), lineHeight: 1.05, color: cores.amarelo, textShadow: `0 0 ${u(26)}px ${cores.amarelo}55` }}>BENNU</div>
      </div>
      {/* as 5 letras */}
      {LETRAS.map((L, i) => {
        const k = interpolate(t, [letras + 0.35 + i * 0.12, letras + 0.85 + i * 0.12], [0, 1], { ...cl, easing: ease });
        return (
          <div
            key={L.l}
            style={{
              position: "absolute",
              left: lx0 + i * passoL,
              top: ly,
              translate: "-50% -50%",
              opacity: k,
              scale: `${0.7 + k * 0.3}`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: u(10),
            }}
          >
            <div
              style={{
                width: u(150),
                height: u(150),
                border: `${u(3)}px solid ${cores.amarelo}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: fonteImpacto,
                fontWeight: 800,
                fontSize: u(96),
                color: cores.amarelo,
                textShadow: `0 0 ${u(24)}px ${cores.amarelo}88, ${extrusao(u, "#5E6410", 6)}`,
                boxShadow: `0 0 ${u(30)}px ${cores.amarelo}44, inset 0 0 ${u(24)}px ${cores.amarelo}22`,
                backgroundColor: "rgba(0,0,0,0.45)",
              }}
            >
              {L.l}
            </div>
            <div style={{ fontFamily: fonteDados, fontWeight: 500, fontSize: u(24), letterSpacing: "0.14em", color: "#FFFFFFCC", textTransform: "uppercase" }}>{L.nome}</div>
          </div>
        );
      })}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: `${(ly / height) * 100 + 17}%`,
          textAlign: "center",
          fontFamily: fonteLegenda,
          fontWeight: 600,
          fontSize: u(40),
          letterSpacing: "0.04em",
          color: cores.branco,
          opacity: interpolate(t, [texto, texto + 0.5], [0, 1], cl),
          translate: `0 ${interpolate(t, [texto, texto + 0.5], [u(16), 0], { ...cl, easing: ease })}px`,
          textShadow: "0 3px 16px rgba(0,0,0,0.9)",
        }}
      >
        as cinco letras do código genético
      </div>
    </>
  );
  if (parte === "texto") return <AbsoluteFill style={{ pointerEvents: "none" }}>{letreiros}</AbsoluteFill>;
  return (
    <AbsoluteFill style={{ backgroundColor: "#030305", opacity: entra }}>
      <Poeira t={vida} n={110} seed={9} cor="#FFE6C8" op={0.7} />
      <svg width={width} height={height} style={{ position: "absolute", inset: 0 }}>
        <defs>
          <filter id="ben-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation={u(5)} result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <radialGradient id="ben-halo">
            <stop offset="0.55" stopColor="#FF9A3C" stopOpacity={0.12} />
            <stop offset="1" stopColor="#FF9A3C" stopOpacity={0} />
          </radialGradient>
        </defs>
        <circle cx={cx} cy={cy} r={R * 1.5} fill="url(#ben-halo)" />
        {/* superfície em nuvem de pontos iluminada */}
        {P.map((q, i) => {
          const v = Math.round(60 + 170 * q.lam * (0.75 + q.b * 0.25));
          return <circle key={i} cx={q.X} cy={q.Y} r={u(4.6) * q.s} fill={`rgb(${v + 20},${v},${Math.round(v * 0.85)})`} opacity={0.35 + 0.65 * q.lam} />;
        })}
        {/* anel de órbita / HUD */}
        <ellipse cx={cx} cy={cy} rx={R * 1.35} ry={R * 0.32} fill="none" stroke="#FFFFFF33" strokeWidth={u(1.5)} strokeDasharray={`${u(6)} ${u(10)}`} transform={`rotate(-12 ${cx} ${cy})`} />
        {/* poeira saindo da superfície e virando as 5 letras */}
        <g filter="url(#ben-glow)">
          {graos.map((g, i) => {
            const sai = interpolate(t, [poeira + g.j * 0.5, poeira + 0.9 + g.j * 0.5], [0, 1], { ...cl, easing: Easing.out(Easing.quad) });
            const vai = interpolate(t, [letras - 0.2 + g.v * 0.5, letras + 0.7 + g.v * 0.5], [0, 1], { ...cl, easing: Easing.inOut(Easing.cubic) });
            if (sai <= 0) return null;
            const ox = cx + Math.cos(g.a) * R * (1 + sai * (0.4 + g.d * 0.9));
            const oy = cy + Math.sin(g.a) * R * 0.8 * (1 + sai * (0.4 + g.d * 0.9));
            const tx = lx0 + g.alvo * passoL + Math.cos(g.a * 3) * u(40) * (1 - vai * 0.6);
            const ty = ly + Math.sin(g.a * 3) * u(40) * (1 - vai * 0.6);
            const x = ox + (tx - ox) * vai;
            const y = oy + (ty - oy) * vai;
            const op = (0.9 - vai * 0.5) * interpolate(t, [letras + 1.2, letras + 1.8], [1, 0.25], cl);
            return <circle key={i} cx={x} cy={y} r={u(2.5 + g.d * 2)} fill={i % 3 ? "#FFD29A" : "#FFFFFF"} opacity={op} />;
          })}
        </g>
      </svg>
      {parte === "tudo" ? letreiros : null}
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/* "de um mundo pro outro?" — trajetória entre dois mundos             */
/* ------------------------------------------------------------------ */
export const MundoOutro: React.FC<{ t0: number; de: number; ate: number }> = ({ t0, de, ate }) => {
  const t = useAbs(t0);
  const frame = useCurrentFrame();
  const { durationInFrames, width, height } = useVideoConfig();
  const { u } = useFormato();
  const sai = interpolate(frame, [durationInFrames - 8, durationInFrames], [1, 0], cl);
  const k = interpolate(t, [de, ate], [0, 1], { ...cl, easing: Easing.inOut(Easing.cubic) });
  const a = { x: width * 0.2, y: height * 0.6 };
  const b = { x: width * 0.8, y: height * 0.6 };
  const topo = height * 0.22;
  const ponto = (s: number) => ({ x: a.x + (b.x - a.x) * s, y: (1 - s) ** 2 * a.y + 2 * (1 - s) * s * topo + s * s * b.y });
  const N = 60;
  const trilha = Array.from({ length: Math.max(2, Math.round(N * k)) }, (_, i) => ponto((i / (N - 1)) * Math.min(1, k + 0.0001)));
  const pt = ponto(k);
  const opA = interpolate(t, [t0, t0 + 0.3], [0, 1], cl);
  const opB = interpolate(t, [ate - 0.35, ate], [0, 1], cl);
  const rot = (txt: string, x: number, op: number, destaque: boolean) => (
    <div
      style={{
        position: "absolute",
        left: x,
        top: height * 0.6 + u(110),
        translate: "-50% 0",
        opacity: op,
        fontFamily: fonteDados,
        fontWeight: destaque ? 700 : 600,
        fontSize: u(destaque ? 96 : 64),
        textTransform: "uppercase",
        color: destaque ? cores.amarelo : cores.branco,
        textShadow: destaque ? `0 0 ${u(26)}px ${cores.amarelo}55` : "0 3px 14px rgba(0,0,0,0.8)",
        whiteSpace: "nowrap",
      }}
    >
      {txt}
    </div>
  );
  return (
    <AbsoluteFill style={{ opacity: sai }}>
      <Poeira t={t - t0} n={60} seed={13} op={0.6} />
      <svg width={width} height={height} style={{ position: "absolute", inset: 0 }}>
        <defs>
          <radialGradient id="mo-a" cx="0.35" cy="0.35">
            <stop offset="0" stopColor="#FFB27A" />
            <stop offset="1" stopColor="#5A2410" />
          </radialGradient>
          <radialGradient id="mo-b" cx="0.35" cy="0.35">
            <stop offset="0" stopColor="#9FD8FF" />
            <stop offset="1" stopColor="#0E2A4A" />
          </radialGradient>
          <filter id="mo-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation={u(5)} result="bl" />
            <feMerge>
              <feMergeNode in="bl" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <circle cx={a.x} cy={a.y} r={u(70)} fill="url(#mo-a)" opacity={opA} />
        <circle cx={b.x} cy={b.y} r={u(70)} fill="url(#mo-b)" opacity={interpolate(t, [de, de + 0.3], [0.3, 1], cl)} />
        <polyline points={trilha.map((p) => `${p.x},${p.y}`).join(" ")} fill="none" stroke="#FFD29A" strokeWidth={u(3)} strokeDasharray={`${u(6)} ${u(9)}`} opacity={0.75} />
        {k > 0 && k < 1 ? <circle cx={pt.x} cy={pt.y} r={u(10)} fill="#FFFFFF" filter="url(#mo-glow)" /> : null}
        {k >= 1 ? <circle cx={b.x} cy={b.y} r={u(70) + u(40) * interpolate(t, [ate, ate + 0.6], [0, 1], cl)} fill="none" stroke="#9FD8FF" strokeWidth={u(2)} opacity={interpolate(t, [ate, ate + 0.6], [0.8, 0], cl)} /> : null}
      </svg>
      {rot("de um mundo", a.x, opA, false)}
      {rot("pro outro?", b.x, opB, true)}
    </AbsoluteFill>
  );
};
