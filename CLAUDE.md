# Editor de vídeos — nicho espaço / ciência / mistério

Kit de edição cinematográfica (Remotion + HyperFrames) construído a partir da análise de 5 vídeos de referência.
**Leia primeiro `estilo/DIAGNOSTICO.md`**: é a fonte da verdade do estilo.

## Regras do usuário (obrigatórias)
- **Não executar comandos nem renderizar sem pedido explícito.** Pré-produção = só ler, planejar e responder. Não criar vídeos de teste.
- Texto na tela = **apenas palavras de impacto** do roteiro (sem legenda corrida), salvo pedido contrário.
- Mídia do usuário (desde o Vídeo 6): pasta **`VERTICAL - COSMONAUTA`** no computador dele (DIONNEY, OneDrive), acessada pelo Remote Control.
  Transferência sem limite de tamanho: no computador, `gh release create video-N --repo dionneysantosj-blip/cosmonauta-midias <arquivos>`
  (repo **privado**); aqui, baixar os assets com `gh api -H "Accept: application/octet-stream" repos/dionneysantosj-blip/cosmonauta-midias/releases/assets/<id>`
  para `public/projetos/<slug>/cenas-orig/` e conferir os tamanhos. **Nunca** pôr mídias neste repo (é público).
  Fallback: Google Drive (conector, limite de 10 MB por arquivo).
- Clipe mais curto que o trecho de fala → desacelerar o necessário para cobrir (avisar se < 70%).
- Documentos de cada projeto em `projetos/<slug>/` (roteiro, mapa de cenas, plano de edição).

## Divisão de trabalho
- **O usuário envia** narração + imagens/vídeos prontos (e depois o roteiro). **Claude faz só a edição.**
- **Formatos:** sempre os dois — `16x9` (1920×1080) e `9x16` (1080×1920), 30 fps.
- **Estilos** (independentes, combináveis conforme o tema):
  - **A — documentário cinematográfico:** corte seco no beat da palavra (2–5 s), legenda em blocos, `PalavraImpacto` amarela com glow, flash/zoom, mergulho no preto antes de revelação.
  - **B — vídeo-ensaio com grafismo:** cortes ~3 s, `Rotulo` (lower-third âmbar), `CirculoDestaque`, `Mostrador`, `Contador`, overlays HyperFrames (HUD), glitch.
  - **C — contemplativo:** dissolves longos (`dissolveLongo`), planos lentos (intensidade 0,03–0,06), legenda `modo="palavra"`, uma única palavra de impacto, SFX discretos.

## Fluxo para cada vídeo novo
1. Mídia do usuário em `public/projetos/<slug>/` (`narracao.wav|mp3`, `broll/…`).
2. Transcrever com tempo por palavra:
   `python3 -I scripts/transcrever.py public/projetos/<slug>/narracao.wav` → `legendas.json`, `transcricao.txt`, `pausas.json`.
   (requer `pip install faster-whisper`; primeira execução baixa o modelo `small`.)
3. **Plano de edição** (mostrar ao usuário e esperar aprovação antes de renderizar): para cada trecho — tempo do corte, mídia, movimento, transição, textos (impacto/rótulos/HUD), SFX. Cortes caem no início de palavras-chave; use `pausas.json` para respiros.
4. Criar `src/videos/<slug>/<Nome>.tsx` usando `src/kit` e registrar em `src/Root.tsx` **no formato que o usuário pedir** (ele informa vertical/horizontal a cada vídeo).
5. Conferir quadros: `npx remotion still <Id>-16x9 /tmp/x.jpg --frame=N --scale=0.5`.
6. Render + master: `npx remotion render <Id>-16x9 out/<Id>-16x9.mp4` e `scripts/masterizar.sh out/<Id>-16x9.mp4` (−14 LUFS, −1 dBTP). Repetir para `9x16`.
7. Commit + push (o container é temporário).

## Kit (`src/kit`)
| Peça | Uso |
|---|---|
| `FilmLook` | envolve a montagem: grade teal/orange, vinheta, grão (`arquivo` = tremor de película) |
| `Montagem` + `Cena` | B-roll a partir dos pontos de corte (`ate` em segundos); transição centralizada no corte: `corte`, `flash`, `mergulhoPreto`, `zoomAtraves`, `glitch`, `dissolve`, `dissolveLongo` |
| `Shot` | imagem/vídeo com movimento contínuo (`aproximar`, `afastar`, `deriva-esq/dir`, `subir`, `descer`), `foco` para o recorte vertical |
| `Legendas` | blocos (A/B) ou palavra a palavra (C); `destaques` em amarelo; `ocultar` durante palavras de impacto |
| `PalavraImpacto` | Unbounded caixa alta, tracking abrindo, glow, linhas `acima`/`abaixo` |
| `MaquinaEscrever` | gancho "Fica até o final…" com cursor |
| `TituloCapitulo` | Cinzel espaçada, `centro` ou `canto` |
| `Rotulo`, `CirculoDestaque`, `Mostrador`, `Contador` | grafismos do estilo B (âmbar #F5A623, Oswald) |
| `Overlay` | WebM transparente vindo do HyperFrames |
| `Narracao`, `Trilha`, `Sfx` | áudio; `Trilha` faz ducking automático pela fala e aceita `silencios`; `Sfx` alinha o **pico** ao segundo `em` (risers terminam em `em`) |

Fontes locais em `public/fonts` (OFL): Montserrat (legenda), Unbounded (impacto), Cinzel (títulos), Oswald (dados), Inter itálico (suspense).
SFX originais sintetizados em `public/sfx` (`python3 -I scripts/gerar_sfx.py` regenera, inclusive `drone-trilha.wav`, que não vai para o git).

## HyperFrames (grafismos do estilo B)
- Projetos: `hyperframes/` (16:9) e `hyperframes-9x16/` (vertical, área segura de Reels/TikTok/Shorts).
- CLI: `node .agents/skills/hyperframes/scripts/plugin-cli.mjs <comando>` (equivale a `npx hyperframes`). Blocos prontos: `catalog --query "<inglês>"`, `add <nome>`.
- GSAP fica em `assets/gsap.min.js` (a CDN é bloqueada neste ambiente); troque URLs de CDN dos blocos novos por esse caminho.
- Render transparente: `render --format webm --output ../public/overlays/<nome>[-9x16].webm` → `<Overlay src="overlays/…"/>`.

## Ambiente (nuvem)
- Remotion usa o Chromium local configurado em `remotion.config.ts` (o download do navegador é bloqueado).
- `fonts.gstatic.com` não é acessível pelo navegador do render → por isso as fontes são locais.
