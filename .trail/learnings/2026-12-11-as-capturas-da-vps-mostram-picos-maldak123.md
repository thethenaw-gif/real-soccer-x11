---
title: As capturas da VPS mostram picos durante maior processamento do Discord
author: Maldak123
date: 2026-12-11
branch: refact/bot-discord
id: l-26be40f8
scope: repo
status: active
touches:
  - ".env"
---

## Decided
Usar bot-discord/testes_vps/apenas_sala.png, apenas_bot_discord.png e ambos_rodando.png como referência global dos testes já realizados. O usuário esclareceu que os picos são os momentos de maior processamento. Os dois cenários com Discord chegam visualmente perto de 100% de CPU; a sala sozinha fica majoritariamente perto de 1%, com pico visível perto de 8%. O próximo levantamento deve detalhar CPU por processo/etapa e a regularidade da sala durante o processamento.

## Tried and ruled out
A necessidade de iniciar a investigação coletando novamente apenas telas globais dos três cenários deixou de se aplicar, pois as imagens já existem. Elas não substituem um perfil da geração de mídia.

## Watch out
As capturas usam Mean e Interval Auto, têm datas diferentes e mostram outro nome de instância no teste do Discord sozinho. Não subtrair percentuais sem confirmar ambientes/cargas equivalentes, nem atribuir todo o consumo ao FFmpeg sem medir. A hipótese de mídia vem de bot-discord/clipes.js e clipes/gerar.js; ver bot-discord/MAPEAMENTO.md, seção de evidências. Nenhuma otimização foi implementada nesta etapa.
