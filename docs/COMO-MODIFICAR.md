# Sala Real Soccer x11: guia do código

A sala é o arquivo `sala/sala-x11.js` (~2600 linhas, com o mapa no fim). As estatísticas são uma extensão opcional,
`sala/estatisticas.js` (~400 linhas), colada **depois** da sala. Os dois rodam no
Haxball Headless (https://www.haxball.com/headless), colados no console do navegador; o gerador
(`gerador/index.html`) junta tudo e preenche a configuração.
Documentação oficial da API: https://github.com/haxball/haxball-issues/wiki/Headless-Host

O código está dividido em seções marcadas assim:

```
// ===================== NOME DA SEÇÃO =====================
```

Para achar uma parte, procure pelo nome da seção ou da função (Ctrl+F).
O mapa ocupa ~280 linhas no **fim** do arquivo (função `mapaDoEstadio`), com um item por linha.

## Onde fica cada coisa

| Seção | O que faz | Funções principais |
|---|---|---|
| CONFIGURAÇÃO | tudo que dá para ajustar sem mexer no resto (tempos, senhas, liga/desliga) | `CONFIG` |
| EXTENSÕES | ganchos para scripts extras (como o `estatisticas.js`) ouvirem a partida | `onX11`, `emit`, `X11` |
| GEOMETRIA DO MAPA | posições fixas: linhas do campo, áreas, escanteio, tiro de meta, lateral | `FIELD`, `BOX`, `CORNER`, `GOALKICK_X`, `THROW_Y` |
| CHAT DO TIME E AFK | `t mensagem` só para o time, aviso de "pediu a bola" no chat do time, `!afk` | `teamChat`, `afk`, `trackKickTaps` |
| AVATARES | 🚩 impedimento, 👋 pedir bola, ⚽/👟 gol, GK/❌ na pausa | `updateAvatars`, `trackKickTaps` |
| STAMINA | segurar X por 1s e soltar = 4s de arrancada, depois 4s de cooldown (🔋 ⚡ ⏳) | `staminaTick`, `staminaAvatar` |
| COR / PESO DA BOLA | cor da bola e força do chute (powershot) | `setBall`, `resetBall` |
| BARRA DE FORÇA | barrinha que aparece nas cobranças | `showPowerBar`, `powerBarValue` |
| CRONÔMETRO | número de 7 a 1 desenhado em cima da bola no pênalti | `showClock`, `hideClock` |
| BOLA PARADA | lateral, escanteio, tiro de meta, tiro livre, pênalti | ver abaixo |
| ANIMAÇÕES | linhas que crescem (golaço, impedimento), andam com os frames do jogo | `startAnim`, `animTick` |
| IMPEDIMENTO | regra 11, linhas amarela/vermelha | `recordOffside`, `checkOffside`, `callOffside` |
| FALTAS | segurar quem está com a bola, pênalti | `foulTick`, `callFoul` |
| PÊNALTI | só goleiro e cobrador na área, cobrador atrás da bola, goleiro preso na linha, força fixa, sem paradinha | `setupPenalty`, `penaltyRunTick`, `clearPenaltySetup` |
| VAR | evento (~1 a cada 55 jogos): o bot erra de propósito (impedimento, lateral, escanteio/tiro de meta), o jogo segue 3 s e o VAR corrige | `scheduleVar`, `varRoll`, `startVar`, `varTick`, `finishVar` |
| xG E GOLAÇOS | chance de gol de cada chute, placar de xG, recriação de golaço e pênalti | `computeXg`, `recordShot`, `showShotScene` |
| EVENTOS ALEATÓRIOS | de bola parada (vento forte no escanteio/tiro livre, falta perfeita) e da partida, que duram um tempo (super stamina, chuva) | `RANDOM_EVENTS`, `rollRandomEvent`, `MATCH_EVENTS`, `matchEventTick` |
| DISPUTA DE PÊNALTIS | empate no fim: fila por nota (melhores primeiro, goleiro por último), 5 cobranças + morte súbita; em campo só o cobrador e o goleiro (o resto vai para o spec e volta no fim); a bola não marca gol para o Haxball durante a disputa (o script confere a linha) | `startShootout`, `nextShootoutKick`, `shootoutTick`, `shootoutResult` |
| FIM DE JOGO | acréscimo, fim da partida, estatísticas | `endMatch` |
| EVENTOS | o que acontece em cada evento do jogo | `room.onGameTick` (roda 60x por segundo), `room.onPlayerBallKick`, `room.onTeamGoal` |
| COMANDOS | !gk, !p, !lado, !centro, comandos de admin | `COMMANDS` |
| MAPA | o estádio | `mapaDoEstadio` |

## Exemplo: bug no escanteio

Caminho de um escanteio no código:

1. **A bola sai pela linha de fundo** → `checkBallOut`: decide se é escanteio ou tiro de meta
   pelo último toque.
2. **Começa a cobrança** → `startRestart("corner", ...)`: posiciona a bola em `CORNER`,
   coloca o círculo (raio 750 no escanteio) e deixa a bola escura.
3. **A cada frame, esperando a cobrança** → `restartTick`: libera depois de 2s (`LOCK_TICKS`),
   mostra a barra depois de 1s (`BAR_DELAY`) e conta os 10s para reverter.
4. **Alguém chuta** → `room.onPlayerBallKick` → `endRestart`: anuncia a potência,
   aplica a comba (`startCurve` / `curveTick`) e devolve a bola ao normal.
5. **Ninguém cobrou a tempo** → `restartTimeout`: escanteio vira tiro de meta.

## Três cuidados para quem for mexer

1. **Não reposicionar a bola a cada frame.** Na sala real os comandos do host chegam alguns
   frames atrasados. Se o script mandar a bola para o lugar o tempo todo, o comando atrasado
   anula o chute e a bola parece "colada". Esse bug já aconteceu; o comentário em `restartTick`
   explica.
2. **Não mudar a ordem dos discos do mapa.** O script usa os discos pelo número
   (0 = bola, 1 = círculo da bola parada, 2 = bloqueio, 26 = pele da bola, 28 a 46 = barra de força).
   Os discos das linhas do impedimento são adicionados no fim, pelo próprio script.
3. **A detecção do X apertado** (para o 👋) depende de `kickingDamping: 0.9599` no mapa.
   Se trocarem o mapa, mantenham esse valor diferente de `damping`.

## Criar um evento aleatório novo

Na seção EVENTOS ALEATÓRIOS:

1. Adicione um item em `RANDOM_EVENTS` com o nome, as cobranças em que vale (`kinds`),
   a chance e a mensagem.
2. No lugar onde o efeito acontece, verifique `restart.event === "nome-do-evento"`.
   Exemplo: o vento forte é aplicado em `startCurve`, que recebe o evento da cobrança.

Eventos da partida (duram um tempo; sorteados uma vez no começo de cada partida, com o minuto em que vão cair) ficam em `MATCH_EVENTS`:
cada um tem `chance`, `duration`, `start` (o que liga) e `end` (o que desliga).
Para saber se um está ativo em qualquer parte do código: `matchEventActive("rain")`.
Admin pode forçar para testar: `!evento chuva`, `!evento stamina`, `!evento vento` (escanteio/tiro livre atual ou o próximo), `!evento perfeita` (tiro livre atual ou o próximo), `!evento var` (a próxima decisão sai errada), `!evento fim`.

## Cercados invisíveis do mapa (usados no pênalti)

O mapa tem linhas invisíveis que só bloqueiam quem tem o "bit" certo no `cGroup`:

| Bit | Onde fica | Uso |
|---|---|---|
| `c0` | contorno da grande área da esquerda + meia-lua | jogadores que não podem entrar na área |
| `c1` | contorno da grande área da direita + meia-lua | idem, do outro lado |
| `c2` | linha na boca do gol da direita (x = 1785) | segura o goleiro entre a linha e a rede |
| `c3` | linha na boca do gol da esquerda (x = -1785) | idem |

No fim da cobrança, `clearPenaltySetup` devolve o `cGroup` normal de cada jogador.

## Limite de 255 discos

O Haxball guarda a quantidade de discos (mapa + jogadores em campo) em 1 byte: no máximo 255.
Hoje são 222 discos no mapa (47 originais + impedimento + cronômetro + recriação de golaço + 70 gotas de chuva)
e até 22 jogadores = 244. O script se recusa a abrir a sala se passar do limite.
Para criar algo novo que use discos, diminua `RAIN_DROPS` (cada gota usa 2 discos).

## Não use setInterval/setTimeout para animar

A aba do headless quase sempre fica em segundo plano, e o Chrome desacelera os timers dela para
no máximo 1 vez por segundo. Uma animação feita com `setInterval` de 50 ms anda 1 passo e "morre".
Use `startAnim(nome, frames, atualizar, quandoTerminar)`: ela anda junto com os frames do jogo
(`onGameTick`, 60 por segundo), que não sofrem isso. Com o jogo pausado não há frames, então
anime antes de pausar (como o impedimento faz). `setTimeout` só para coisas em que 1 segundo de
atraso não importa (ex.: tirar a pausa depois de 3 s).

## Estatísticas (extensão) e Discord

As estatísticas ficam fora da sala, em `sala/estatisticas.js`. A sala só avisa o que aconteceu,
pelos ganchos da seção EXTENSÕES (`emit("goal", ...)`), e a extensão escuta com `onX11`:

| Evento | Quando | Na extensão |
|---|---|---|
| `touch` | a bola mudou de dono (`registerTouch`) | passe certo/errado, desarme, interceptação, defesa |
| `kick` | chute (`onPlayerBallKick`) | chute ao gol ou começo de um passe |
| `restart` | começou uma bola parada (`startRestart`) | passe no ar que virou cobrança do adversário |
| `goal` | gol (`onTeamGoal`) | gols, assistências, gols sofridos |
| `foul`, `offside`, `sprint` | falta, impedimento, arrancada da stamina | contadores |
| `tick` | todo frame com a bola rolando | distância, tempo em campo, posse |
| `matchEnd`, `gameStart`, `gameStop`, `join` | fim da partida, início, parada, entrada | súmula, replay, auth do jogador |

A extensão também define `X11.rating` (a nota usada na fila dos pênaltis; sem ela a sala usa
gols e assistências) e os comandos `!stats`/`!eu`.

No fim da partida, `buildMatchReport` monta a súmula. Quando o jogo para, `sendReport` manda a súmula
para `STATS.discordWebhook`, com o replay. Se o envio falhar, ela fica guardada no navegador e vai junto
com a próxima. O bot que lê as súmulas fica na pasta `bot-discord/` (veja o README de lá).

Para criar outra extensão, faça um arquivo que use `onX11(...)` e cole depois da sala.
Não declare de novo nomes que a sala já usa (`const`/`function` com o mesmo nome dá erro).

## Curva (comba)

`startCurve` dá uma "gravidade" na bola depois do chute de uma bola parada:

- tiro livre: quem anda de lado na hora do chute faz a bola curvar para esse lado
  (`CONFIG.freekickCurve`; 0,02 ≈ 2 a 3 m de curva num chute de 17 m);
- escanteio: curva fixa puxando para o gol (`CONFIG.cornerCurve`, dá gol olímpico);
- tiro de meta: curva leve pelo movimento do goleiro;
- evento "vento forte": curva bem maior no escanteio e no tiro livre.
