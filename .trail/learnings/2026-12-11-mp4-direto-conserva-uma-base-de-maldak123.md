---
title: MP4 direto conserva uma base de alta qualidade apenas quando precisa comprimir novamente
author: Maldak123
date: 2026-12-11
branch: refact/bot-discord
id: l-93c020d8
scope: repo
status: active
touches:
  - bot-discord/clipes/gerar.js
---

## Decided
No modo somente MP4, clipes/gerar.js codifica primeiro o arquivo final em CRF 20 e faststart. Se ele exceder o limite, renderiza novamente uma base CRF 12 e aplica as tentativas existentes. O objetivo e economizar uma codificacao no caso que cabe de primeira sem usar uma fonte mais comprimida para as tentativas seguintes.

## Tried and ruled out
Foi considerado reaproveitar o MP4 CRF 20 rejeitado como base das novas compressoes. Essa opcao foi descartada para evitar perdas adicionais de transcodificacao em relacao a base CRF 12 anterior. A base compartilhada continua necessaria para gif+mp4, cujas janelas podem ser diferentes.

## Watch out
O caso acima do limite agora inclui uma tentativa direta e uma nova renderizacao: pode custar mais CPU que antes, portanto medir sua frequencia em replays reais antes de afirmar ganho na VPS. O benchmark local foi sintetico e curto, nao representa 22 jogadores. GIF exclusivo deve renderizar so sua janela; o fallback precisa aceitar a base de 540p e cortar pela mesma janela. Os testes em testes/midia.test.js limitam threads so no ambiente de testes; o bot nao recebeu quota ou teto de threads.
