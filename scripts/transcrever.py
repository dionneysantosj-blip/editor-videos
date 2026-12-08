"""
Transcreve a narração com Whisper (local, gratuito) e gera as legendas do Remotion
com o tempo de CADA PALAVRA.

Uso:
  python3 -I scripts/transcrever.py public/projetos/<slug>/narracao.wav [--modelo small|medium]

Saídas (ao lado do áudio):
  legendas.json  -> Caption[] do @remotion/captions (importe no vídeo)
  transcricao.txt -> texto com tempos por frase (para o plano de edição)
  pausas.json     -> pausas >= 0,35 s entre palavras (pontos naturais de corte)
"""
import sys, os, json, subprocess, argparse
import numpy as np
from faster_whisper import WhisperModel

ap = argparse.ArgumentParser()
ap.add_argument("audio")
ap.add_argument("--modelo", default="small")
ap.add_argument("--idioma", default="pt")
a = ap.parse_args()

raw = subprocess.run(["ffmpeg", "-v", "error", "-i", a.audio, "-ac", "1", "-ar", "16000", "-f", "s16le", "-"], capture_output=True, check=True).stdout
audio = np.frombuffer(raw, np.int16).astype(np.float32) / 32768

m = WhisperModel(a.modelo, device="cpu", compute_type="int8")
segs, info = m.transcribe(audio, language=a.idioma, word_timestamps=True, vad_filter=True, beam_size=5)

caps, linhas, palavras = [], [], []
for s in segs:
    linhas.append(f"[{s.start:7.2f} – {s.end:7.2f}] {s.text.strip()}")
    for w in s.words or []:
        palavras.append(w)
        caps.append({
            "text": w.word if w.word.startswith(" ") else " " + w.word,
            "startMs": round(w.start * 1000),
            "endMs": round(w.end * 1000),
            "timestampMs": round((w.start + w.end) / 2 * 1000),
            "confidence": round(float(w.probability), 3),
        })
if caps:
    caps[0]["text"] = caps[0]["text"].lstrip()

pausas = [
    {"apos": palavras[i].word.strip(), "inicio": round(palavras[i].end, 3), "fim": round(palavras[i + 1].start, 3), "duracao": round(palavras[i + 1].start - palavras[i].end, 3)}
    for i in range(len(palavras) - 1)
    if palavras[i + 1].start - palavras[i].end >= 0.35
]

d = os.path.dirname(os.path.abspath(a.audio))
json.dump(caps, open(os.path.join(d, "legendas.json"), "w"), ensure_ascii=False, indent=1)
open(os.path.join(d, "transcricao.txt"), "w").write("\n".join(linhas) + "\n")
json.dump(pausas, open(os.path.join(d, "pausas.json"), "w"), ensure_ascii=False, indent=1)
dur = len(audio) / 16000
print(f"ok: {len(caps)} palavras, {len(linhas)} frases, {len(pausas)} pausas, {dur:.1f}s, {len(caps)/(dur/60):.0f} ppm -> {d}")
