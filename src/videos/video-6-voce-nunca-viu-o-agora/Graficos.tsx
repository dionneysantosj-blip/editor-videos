import React, { useMemo } from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { cores, fonteDados, fonteLegenda, useFormato } from "../../kit";

const ease = Easing.bezier(0.16, 1, 0.3, 1);
const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const useAbs = (t0: number) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return t0 + frame / fps;
};

/** PRNG determinístico (o render é feito por vários processos: nada de Math.random) */
const rng = (seed: number) => () => {
  seed = (seed * 1664525 + 1013904223) % 4294967296;
  return seed / 4294967296;
};

type P3 = [number, number, number];

/** nuvem de pontos com forma de cérebro: dois hemisférios + cerebelo */
const gerarCerebro = (): { pts: P3[]; arestas: [number, number][] } => {
  const r = rng(7);
  const pts: P3[] = [];
  const elipsoide = (n: number, cx: number, cy: number, cz: number, rx: number, ry: number, rz: number, cortaX?: number) => {
    for (let i = 0; i < n; i++) {
      const u = r() * 2 - 1;
      const th = r() * Math.PI * 2;
      const s = Math.sqrt(1 - u * u);
      let x = s * Math.cos(th);
      const y = u;
      const z = s * Math.sin(th);
      if (cortaX !== undefined && Math.sign(x) === Math.sign(cortaX) && Math.abs(x) > 0.55) x *= 0.55 / Math.abs(x); // face medial achatada
      const k = 0.94 + r() * 0.1; // sulcos
      pts.push([cx + x * rx * k, cy - y * ry * k, cz + z * rz * k]);
    }
  };
  elipsoide(330, -0.27, 0.05, 0, 0.42, 0.5, 0.78, 1);
  elipsoide(330, 0.27, 0.05, 0, 0.42, 0.5, 0.78, -1);
  elipsoide(90, 0, -0.42, -0.55, 0.42, 0.2, 0.26);
  const arestas: [number, number][] = [];
  for (let i = 0; i < pts.length; i++) {
    let melhor = -1;
    let dm = 1e9;
    for (let j = 0; j < pts.length; j++) {
      if (j === i) continue;
      const d = (pts[i][0] - pts[j][0]) ** 2 + (pts[i][1] - pts[j][1]) ** 2 + (pts[i][2] - pts[j][2]) ** 2;
      if (d < dm && d > 0.004) {
        dm = d;
        melhor = j;
      }
    }
    if (melhor >= 0 && i % 2 === 0) arestas.push([i, melhor]);
  }
  return { pts, arestas };
};

/**
 * Cérebro 3D (nuvem de pontos girando) recebendo três sinais com velocidades diferentes:
 * visão e tato chegam primeiro e ESPERAM; o som (mais lento) chega por último; então tudo
 * se junta (clarão) e surge o quadro "AGORA", montado depois.
 */
export const CerebroSinais: React.FC<{
  t0: number;
  /** segundos absolutos */
  partida: number;
  chegadas: [number, number, number];
  junta: number;
  monta: number;
  x?: number;
}> = ({ t0, partida, chegadas, junta, monta, x = 68 }) => {
  const t = useAbs(t0);
  const { width, height } = useVideoConfig();
  const { u } = useFormato();
  const { pts, arestas } = useMemo(gerarCerebro, []);
  const cx = (width * x) / 100;
  const cy = height * 0.46;
  const R = u(345);
  const entra = interpolate(t - t0, [0.2, 1.4], [0, 1], { ...cl, easing: ease });
  const ang = 0.35 + (t - t0) * 0.32;
  const tilt = -0.22;
  const proj = (p: P3) => {
    const x1 = p[0] * Math.cos(ang) + p[2] * Math.sin(ang);
    const z1 = -p[0] * Math.sin(ang) + p[2] * Math.cos(ang);
    const y2 = p[1] * Math.cos(tilt) - z1 * Math.sin(tilt);
    const z2 = p[1] * Math.sin(tilt) + z1 * Math.cos(tilt);
    const s = 2.6 / (2.6 + z2);
    return { X: cx + x1 * R * s * (0.85 + entra * 0.15), Y: cy + y2 * R * s * (0.85 + entra * 0.15), z: z2 };
  };
  const P = pts.map(proj);
  const flash = interpolate(t, [junta, junta + 0.25, junta + 1.4], [0, 1, 0.25], cl);
  const cor = "#7FD6FF";

  // entradas dos sentidos: ponto de origem, cor e rótulo
  const fontes = [
    { nome: "visão", cor: "#FFE14D", ox: cx - u(400), oy: cy - u(340), chega: chegadas[0] },
    { nome: "tato", cor: "#FF8A5C", ox: cx - u(430), oy: cy + u(290), chega: chegadas[1] },
    { nome: "som", cor: "#B58CFF", ox: cx + u(430), oy: cy + u(250), chega: chegadas[2] },
  ];
  const ultimo = Math.max(...chegadas);
  const quadro = interpolate(t, [monta, monta + 0.5], [0, 1], { ...cl, easing: ease });

  return (
    <AbsoluteFill style={{ pointerEvents: "none", opacity: entra }}>
      <svg width={width} height={height} style={{ position: "absolute", inset: 0 }}>
        <defs>
          <radialGradient id="cer-halo">
            <stop offset="0" stopColor={cor} stopOpacity={0.35 * (0.4 + flash)} />
            <stop offset="1" stopColor={cor} stopOpacity={0} />
          </radialGradient>
          <filter id="cer-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation={u(4)} result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <circle cx={cx} cy={cy} r={R * 1.35} fill="url(#cer-halo)" />
        {/* ligações */}
        {arestas.map(([a, b], i) => {
          const za = (P[a].z + P[b].z) / 2;
          const o = interpolate(za, [-0.9, 0.9], [0.65, 0.12], cl) * (0.6 + flash * 0.8);
          return <line key={`a${i}`} x1={P[a].X} y1={P[a].Y} x2={P[b].X} y2={P[b].Y} stroke={cor} strokeWidth={u(1.2)} opacity={o} />;
        })}
        {/* pontos */}
        <g filter="url(#cer-glow)">
          {P.map((p, i) => {
            const o = interpolate(p.z, [-0.9, 0.9], [1, 0.25], cl);
            const pis = 0.6 + 0.4 * Math.sin((t - t0) * 3 + i * 1.7);
            return <circle key={i} cx={p.X} cy={p.Y} r={u(3) * (1.3 - p.z * 0.4)} fill={flash > 0.5 ? "#FFFFFF" : cor} opacity={Math.min(1, o * (0.7 + 0.3 * pis) * (0.95 + flash * 0.6))} />;
          })}
        </g>
        {/* sinais dos sentidos */}
        {fontes.map((f, i) => {
          const pr = interpolate(t, [partida, f.chega], [0, 1], { ...cl, easing: Easing.inOut(Easing.quad) });
          const tx = cx + (f.ox - cx) * 0.18;
          const ty = cy + (f.oy - cy) * 0.18;
          const px = f.ox + (tx - f.ox) * pr;
          const py = f.oy + (ty - f.oy) * pr;
          const chegou = t >= f.chega;
          const esperando = chegou && t < junta;
          const somePulso = interpolate(t, [junta, junta + 0.35], [1, 0], cl);
          const pulsa = esperando ? 0.6 + 0.4 * Math.sin(t * 9) : 1;
          const opLab = interpolate(t, [partida - 0.6, partida], [0, 1], cl) * interpolate(t, [junta, junta + 0.5], [1, 0.25], cl);
          return (
            <g key={f.nome}>
              <line x1={f.ox} y1={f.oy} x2={tx} y2={ty} stroke={f.cor} strokeWidth={u(1.5)} strokeDasharray={`${u(4)} ${u(8)}`} opacity={0.35 * opLab} />
              <line x1={f.ox} y1={f.oy} x2={px} y2={py} stroke={f.cor} strokeWidth={u(3)} opacity={0.85 * opLab} filter="url(#cer-glow)" />
              <circle cx={f.ox} cy={f.oy} r={u(7)} fill="none" stroke={f.cor} strokeWidth={u(2)} opacity={opLab} />
              {t >= partida ? <circle cx={px} cy={py} r={u(11) * pulsa} fill={f.cor} opacity={somePulso} filter="url(#cer-glow)" /> : null}
              {esperando ? <circle cx={px} cy={py} r={u(24) + u(10) * Math.sin(t * 9)} fill="none" stroke={f.cor} strokeWidth={u(2)} opacity={0.6} /> : null}
              <text x={f.ox} y={f.oy + (f.oy < cy ? -u(22) : u(42))} textAnchor="middle" fontFamily={fonteDados} fontWeight={600} fontSize={u(30)} letterSpacing="0.12em" fill={f.cor} opacity={opLab}>
                {f.nome.toUpperCase()}
              </text>
              {f.chega === ultimo ? (
                <text x={f.ox} y={f.oy + u(76)} textAnchor="middle" fontFamily={fonteDados} fontWeight={500} fontSize={u(21)} letterSpacing="0.1em" fill="#FFFFFF" opacity={opLab * 0.75}>
                  O MAIS LENTO
                </text>
              ) : null}
            </g>
          );
        })}
      </svg>
      {/* o "agora" montado depois */}
      <div
        style={{
          position: "absolute",
          left: cx,
          top: cy + R * 0.95,
          translate: "-50% 0",
          opacity: quadro,
          scale: `${0.9 + quadro * 0.1}`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: u(6),
        }}
      >
        <div
          style={{
            border: `${u(3)}px solid ${cores.amarelo}`,
            padding: `${u(6)}px ${u(34)}px`,
            fontFamily: fonteDados,
            fontWeight: 700,
            fontSize: u(64),
            letterSpacing: "0.14em",
            color: cores.amarelo,
            textShadow: `0 0 ${u(22)}px ${cores.amarelo}88`,
            boxShadow: `0 0 ${u(30)}px ${cores.amarelo}44, inset 0 0 ${u(20)}px ${cores.amarelo}22`,
            backgroundColor: "rgba(0,0,0,0.35)",
          }}
        >
          AGORA
        </div>
        <div style={{ fontFamily: fonteDados, fontWeight: 500, fontSize: u(22), letterSpacing: "0.16em", color: "#FFFFFFCC" }}>MONTADO ~0,08 s DEPOIS</div>
      </div>
    </AbsoluteFill>
  );
};

/** cronômetro de tempo de reação (largada): conta até 0,100 s e marca a linha da largada falsa */
export const CronometroReacao: React.FC<{ t0: number; de: number; ate: number }> = ({ t0, de, ate }) => {
  const t = useAbs(t0);
  const { u } = useFormato();
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const op = interpolate(t, [de - 0.4, de], [0, 1], cl) * interpolate(frame, [durationInFrames - 8, durationInFrames], [1, 0], cl);
  const v = interpolate(t, [de, ate], [0, 0.1], cl);
  const fim = t >= ate;
  const pisca = fim ? 0.65 + 0.35 * Math.sin(t * 14) : 1;
  const vermelho = "#FF4B3E";
  return (
    <div style={{ position: "absolute", left: "6%", bottom: "12%", opacity: op, display: "flex", flexDirection: "column", gap: u(8) }}>
      <div style={{ fontFamily: fonteDados, fontWeight: 500, fontSize: u(24), letterSpacing: "0.18em", color: "#FFFFFFCC" }}>TEMPO DE REAÇÃO</div>
      <div
        style={{
          fontFamily: fonteDados,
          fontWeight: 700,
          fontSize: u(96),
          lineHeight: 1,
          color: fim ? vermelho : cores.branco,
          opacity: pisca,
          textShadow: `0 0 ${u(20)}px ${fim ? vermelho : "#FFFFFF"}66, 0 4px 18px rgba(0,0,0,0.8)`,
          fontVariantNumeric: "tabular-nums",
        }}
      >
        {v.toFixed(3).replace(".", ",")} s
      </div>
      <div style={{ width: u(380), height: u(6), backgroundColor: "#FFFFFF22", position: "relative" }}>
        <div style={{ position: "absolute", inset: 0, width: `${(v / 0.1) * 100}%`, backgroundColor: fim ? vermelho : cores.amarelo }} />
      </div>
      <div style={{ fontFamily: fonteDados, fontWeight: 600, fontSize: u(26), letterSpacing: "0.12em", color: vermelho, opacity: fim ? 1 : 0 }}>ABAIXO DISSO: LARGADA FALSA</div>
    </div>
  );
};

/** frase-tese em máquina de escrever: Montserrat branca, centralizada, até 2 linhas, cursor */
export const FraseTese: React.FC<{ texto: string; cps?: number; tamanho?: number; y?: number }> = ({ texto, cps = 17, tamanho = 46, y = 50 }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const { u } = useFormato();
  const n = Math.min(texto.length, Math.floor((frame / fps) * cps));
  const digitando = n < texto.length;
  const cursor = digitando || Math.floor(frame / (fps * 0.45)) % 2 === 0;
  const op = interpolate(frame, [durationInFrames - 8, durationInFrames], [1, 0], cl);
  return (
    <AbsoluteFill style={{ pointerEvents: "none", opacity: op }}>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 50% 22% at 50% 50%, rgba(0,0,0,0.5), rgba(0,0,0,0) 75%)" }} />
      <div
        style={{
          position: "absolute",
          top: `${y}%`,
          left: 0,
          right: 0,
          translate: "0 -50%",
          textAlign: "center",
          fontFamily: fonteLegenda,
          fontWeight: 500,
          fontSize: u(tamanho),
          lineHeight: 1.4,
          color: cores.branco,
          whiteSpace: "pre",
          textShadow: "0 2px 18px rgba(0,0,0,0.85)",
        }}
      >
        {texto.slice(0, n)}
        <span style={{ opacity: cursor ? 1 : 0, fontWeight: 300 }}>|</span>
        <span style={{ visibility: "hidden" }}>{texto.slice(n)}</span>
      </div>
    </AbsoluteFill>
  );
};
