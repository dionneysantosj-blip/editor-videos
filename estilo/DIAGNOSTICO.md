# Diagnóstico de estilo: nicho espaço, ciência e mistério

Análise de 5 vídeos de referência. Ferramentas: Whisper (faster-whisper, PT), detecção de cena (FFmpeg), loudness EBU R128, espectrograma e análise quadro a quadro.

## 1. Os 5 vídeos

| ID | Tema | Duração | Formato | Ritmo de cortes | Fala | Arquétipo |
|---|---|---|---|---|---|---|
| ac6e3b80 | Escala Kardashev | 2:14 | 16:9 | ~3,8 s/plano | 173 ppm | **A: Doc-cinemático com legenda em blocos** |
| 2762977b | Paradoxo de Fermi / Grande Filtro | 1:25 | 16:9 1080p | ~5 s/plano | 179 ppm | **A** |
| 983c9df9 | Ciência de Interestelar | 8:59 | 16:9 24 fps | ~3,1 s/plano | 186 ppm | **B: Video-ensaio com motion graphics (HUD)** |
| 955d9d24 | Kepler-452b | 1:08 | 16:9 | ~5,6 s, dissolves | 161 ppm | **C: Contemplativo, uma palavra por vez** |
| 48f9efda | TRAPPIST-1e | 1:19 | 16:9 | planos longos, dissolves | 162 ppm | **C** |

Os 5 seguem a mesma estrutura de roteiro: **gancho com pergunta ou fato chocante → contexto → escalada em níveis ou fatos → "mas existe algo ainda mais absurdo/perturbador" → reflexão existencial → pergunta final (CTA de comentário)**. A narração é rápida (160–186 palavras por minuto), com voz grave e sem pausas mortas.

## 2. Edição e ritmo
- **O corte acompanha a fala.** Cada troca de plano cai no início de uma palavra-chave ("Nível 1", "Sol", "vento"). O B-roll é literal: a palavra dita aparece na tela no mesmo instante.
- **Movimento constante.** Nenhum plano fica parado: há sempre push-in ou zoom lento (Ken Burns de 100→108%), deriva lateral ou rotação suave de planeta. Isso dá a sensação de "fluido".
- **Três velocidades:**
  - A: cortes secos a cada 2–5 s, com ocasionais flashes de luz.
  - B: cortes de 3 s com janelas de grafismo sobrepostas.
  - C: dissolves longos de 0,5–1 s, quase sem corte seco, ritmo de documentário.
- **Respiro dramático.** Antes de uma revelação ("Pensa nisso.", "Nível 2"), entra tela preta ou um plano escuro com o texto sozinho, e a trilha cai por 0,5–1 s.
- **Loop de retenção.** Por volta dos 0:10–0:15 entra um "Fica até o final e descubra…" em texto de máquina de escrever.

## 3. Tipografia
| Função | Estilo observado | Fontes equivalentes (gratuitas) |
|---|---|---|
| Legenda principal | Sans geométrica semibold, centralizada, branca, de 1 a 4 palavras | **Montserrat SemiBold** / Poppins SemiBold |
| Palavra-chave de impacto ("CIVILIZAÇÃO", "ENERGIA", "GRANDE FILTRO", "DESAPARECER") | Sans **extended** em caixa alta, tracking largo, **amarelo-lima com glow** | **Unbounded Bold**, Archivo Expanded, Syncopate Bold |
| Título de filme ou capítulo ("INTERESTELAR") | Serifa clássica, caixa alta, tracking de +300 | **Cinzel** / Cormorant SC |
| Lower-third e rótulos de dados (B) | Condensada bold em caixa alta + barra vertical amarela | **Oswald SemiBold** / Bebas Neue |
| Frases de suspense ("Fica até o final") | Fina, em itálico, com cursor de digitação | Inter Light Italic / JetBrains Mono |

**Cores:** branco #F2F2F2 · amarelo-lima #E6F13A (glow) · âmbar #F5A623 (HUD do tipo B) · fundos azul-petróleo e preto.
**Animações de texto:** máquina de escrever com cursor `|`; palavra-chave entrando com o tracking abrindo, de 0% para 100% de opacidade, com leve blur→foco; troca de palavra seca, sincronizada com a fala (tipo C).

## 4. Motion graphics (estilo B)
- HUD circular de instrumento: um mostrador com ponteiro animado entre "FÍSICA" e "ROTEIRO".
- Círculo de destaque, ou "lupa", sobre um objeto, com rótulo ("GRAVIDADE").
- Pontos orbitando uma linha (os 12 planetas de Gargântua) e marcador com etiqueta.
- Barras comparativas (PAI × FILHA), sequência binária animada (1 0 1 1…) e split de 4 quadros com moldura.
- Linhas finas de 1–2 px, ícones minimalistas, tudo em âmbar e branco sobre o vídeo escurecido.

## 5. VFX e tratamento de imagem
- **Grade cinematográfica:** pretos levemente esmagados, sombras azul-petróleo, altas-luzes quentes, saturação contida (−10 a −15%).
- **Vinheta forte** (≈ 30–40%) e **grão de filme** fino em todos os planos.
- **Lens flare e anamorphic streaks** em estrelas e sóis; leve **aberração cromática** nas bordas.
- Material de arquivo antigo (1964) com textura de película, contraste alto e frame tremido.
- **Flash de luz ou relâmpago** como transição de impacto (frame branco de 1–2 quadros + exposição caindo).
- Glow e bloom nas palavras-chave em amarelo.

## 6. Transições
1. Corte seco no beat da palavra (o principal recurso).
2. Dissolve longo, de 12 a 24 frames (estilo C).
3. Dip to black, de 6 a 10 frames, antes de uma revelação.
4. Flash branco ou de luz, de 2 a 4 frames, com SFX de impacto.
5. Zoom-through: zoom rápido que continua no plano seguinte (warp e hiperespaço).
6. Glitch ou RGB split curto em momentos de "anomalia".

## 7. Áudio e SFX
- **Trilha:** drone ou pad ambiente grave e contínuo (estilo Interstellar/Zimmer), com sidechain ducking sob a voz.
- **SFX visíveis no espectrograma:** whooshes, sub-drops e impacts nos cortes-chave; risers antes das revelações; ticks e glitch na entrada de textos; "boom" grave no título-chave.
- **Silêncio dramático:** a trilha corta por 0,5–1 s antes da frase de impacto.
- **Loudness:** as referências variam de −12,5 a −19,6 LUFS. O padrão recomendado é **−14 LUFS integrado, pico −1 dBTP**.

## 8. Padrão para as próximas edições (resumo operacional)
- Saída em 1080p a 30 fps (24 fps para o tipo ensaio), em 16:9 ou 9:16 conforme o pedido.
- Legenda em blocos de 1 a 4 palavras sincronizados por palavra (Whisper word-timestamps), em Montserrat SemiBold branca.
- 1 palavra-chave por frase em Unbounded caixa alta, amarelo-lima com glow.
- Troca de B-roll a cada 2–4 s, sempre com movimento (zoom de 4–8%).
- LUT teal & orange suave, vinheta, grão e flares.
- SFX: whoosh em cada corte importante, impact no título, riser antes da revelação, silêncio antes do clímax.
- Trilha em drone cinematográfico com ducking de −18 dB sob a voz; master em −14 LUFS.
