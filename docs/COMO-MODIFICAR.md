# Sala Real Soccer x11: guia do código

A sala é o arquivo `sala/sala-x11.js` (~3200 linhas, com o mapa no fim). As estatísticas são uma extensão opcional,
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
| ESTADO | `S` (o tempo atual, zera a cada tempo) e `M` (a partida inteira: placar somado, cartões, expulsos) | `freshState`, `newMatch`, `totalScore` |
| GEOMETRIA DO MAPA | posições fixas: linhas do campo, áreas, escanteio, tiro de meta, lateral | `FIELD`, `BOX`, `CORNER`, `GOALKICK_X`, `THROW_Y` |
| CHAT DO TIME E AFK | `t mensagem` só para o time, aviso de "pediu a bola" no chat do time, `!afk` | `teamChat`, `afk`, `trackKickTaps` |
| AVATARES | 🚩 impedimento, 👋 pedir bola, ⚽/👟 gol, GK/❌ na pausa | `updateAvatars`, `trackKickTaps` |
| STAMINA | segurar X por 1,5 s e soltar = 3 s de arrancada, depois 4 s de cooldown (o avatar mostra só os segundos). A mesma função aplica as forças da chuva, neve, carrinho, empurrão, estrela e batata quente | `staminaTick`, `staminaAvatar` |
| COR / PESO DA BOLA | cor da bola e força do chute (powershot). O chute normal é 20% mais fraco (`normalKickStrength`); `kickMass` deixa o power e as cobranças com a força antiga | `setBall`, `resetBall`, `kickMass` |
| BARRA DE FORÇA | barrinha que aparece nas cobranças (também no lateral) | `showPowerBar`, `powerBarValue` |
| CRONÔMETRO | número de 7 a 1 desenhado em cima da bola no pênalti | `showClock`, `hideClock` |
| BOLA PARADA | lateral, escanteio, tiro de meta, tiro livre, pênalti | ver abaixo |
| ANIMAÇÕES | linhas que crescem (golaço, impedimento), andam com os frames do jogo | `startAnim`, `animTick` |
| IMPEDIMENTO | regra 11, linhas amarela/vermelha | `recordOffside`, `checkOffside`, `callOffside` |
| FALTAS | segurar quem está com a bola, pênalti | `foulTick`, `callFoul` |
| CARRINHO E CARTÕES | X correndo perto de quem tem a bola; limpo / aviso / amarelo / vermelho; expulso não volta na partida | `canSlide`, `startSlide`, `slideTick`, `applySlideFoul`, `giveYellow`, `giveRed` |
| PÊNALTI | só goleiro e cobrador na área, cobrador atrás da bola, goleiro preso na linha, força fixa, sem paradinha | `setupPenalty`, `penaltyRunTick`, `clearPenaltySetup` |
| VAR | evento (~1 a cada 55 jogos): o bot erra de propósito (lateral, escanteio/tiro de meta) ou não vê uma falta de carrinho; o jogo segue 3 s e o VAR corrige. Não revisa impedimento | `scheduleVar`, `varRoll`, `startVar`, `varTick`, `finishVar` |
| xG E GOLAÇOS | chance de gol de cada chute, placar de xG, recriação de golaço e pênalti | `computeXg`, `recordShot`, `showShotScene` |
| EVENTOS ALEATÓRIOS | de bola parada (ventania, falta perfeita, pressão da torcida no pênalti) e da partida, que duram um tempo (super stamina, chuva, neve, cachorro, OVNI, estrela, batata quente, volta no tempo, terremoto, vírus, caos absoluto e os lendários: fim do mundo, universo paralelo, mutação genética, boss fight, juiz rigoroso/deixa correr, sem power, empurrão) + votação no intervalo | `RANDOM_EVENTS`, `MATCH_EVENTS`, `matchEventTick`, `openVote` |
| DISPUTA DE PÊNALTIS | empate no fim (placar somado): fila por nota (melhores primeiro, goleiro por último), 5 cobranças + morte súbita, todas no mesmo gol (sorteado); em campo só o cobrador e o goleiro (o resto vai para o spec e volta no fim); a bola não marca gol para o Haxball durante a disputa (o script confere a linha) | `startShootout`, `nextShootoutKick`, `shootoutTick`, `shootoutResult` |
| REPLAY E GIF NO DISCORD | replay da partida inteira + `lances.json` (gols e `!gif`) para `replayWebhook`, ou em pedaços para `replayPiecesWebhook`; posições recentes para a volta no tempo | `sendReplay`, `scheduleCut`, `cutPiece`, `sendPiece`, `postToDiscord`, `gifRecordTick` |
| FIM DE JOGO | acréscimo, fim do 1º tempo (troca de lado), fim da partida | `endFirstHalf`, `endMatch` |
| EVENTOS | o que acontece em cada evento do jogo | `room.onGameTick` (roda 60x por segundo), `room.onPlayerBallKick`, `room.onTeamGoal` |
| COMANDOS | !gk, !p, !lado, !centro, !afk, !gif, !cartoes, comandos de admin (!swap, !carrinho...) | `COMMANDS` |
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

- **De bola parada** (sorteado em cada cobrança): um item em `RANDOM_EVENTS` com o nome, as cobranças em
  que vale (`kinds`), a chance e a mensagem. Onde o efeito acontece, verifique `restart.event === "nome"`
  (ex.: a pressão da torcida muda o tempo em `restartSecondsFor`).
- **Da partida** (dura um tempo): um item em `MATCH_EVENTS` com `name`, `label` (nome na votação),
  `chance` (por partida), `duration` (s), `start` e `end`. Opcionais: `tick` (roda todo frame enquanto o
  evento está ativo) e `ready` (se devolver false na hora sorteada, o evento espera 10 s e tenta de novo).
  Para saber se está ativo em qualquer parte do código: `matchEventActive("nome")`.
  Para entrar na votação do intervalo, ponha o nome em `VOTE_POOL`.
- Os efeitos de velocidade (chuva, neve, empurrão, estrela, congelado) ficam todos em `staminaTick`, que
  junta tudo numa única "gravidade" por jogador.
- Cachorro, OVNI e estrela são discos extras do mapa (`FX`). Eles andam sozinhos (velocidade com
  `damping: 1`), então quase não mandam comandos pela rede.
- As luzes do OVNI (`UFO_LIGHTS`: quantidade, cores e de quanto em quanto tempo piscam) são gotas da chuva
  emprestadas, desenhadas por cima do disco do OVNI. Elas andam com a mesma velocidade dele e só recebem
  comando quando trocam de cor ou quando o OVNI muda de direção.

Vários eventos podem estar ativos ao mesmo tempo (`S.events`); o sorteio normal só começa um novo quando
não tem nenhum ativo, e o "caos absoluto" liga três de uma vez com `startMatchEvent(ev, true)`.

Admin pode forçar para testar: `!evento chuva | neve | stamina | cachorro | ovni | estrela | batata | tempo | terremoto | virus |
caos | fimdomundo | paralelo | mutacao | boss |
rigoroso | deixa | sempower | empurrao | vento | perfeita | pressao | var | fim`.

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
Hoje são 233 discos no mapa (47 originais + impedimento + cronômetro + recriação de golaço + 69 gotas de chuva/neve +
cachorro, OVNI, estrela, 4 paredes do fim do mundo, o chefão e as 5 bolas extras) e até 22 jogadores = 255, o limite.
A espada do chefão não tem discos próprios: ela pega emprestados os discos dos flocos de neve, porque chuva/neve e
boss fight nunca acontecem juntos (`BOSS_SWORD`, `FX.sword`). Ela é desenhada com linhas (joints de 3 de largura,
lado a lado): cada peça é um par de flocos com uma linha colorida por cima da linha branca do par, e os fios da lâmina
fecham na ponta com linhas que ligam pares diferentes. Por isso a neve não usa os flocos da espada (`FX.swordDrops`).
Para mudar o desenho, mexa em `BOSS_SWORD` (u = ao longo da espada, v = para o lado). Os olhos do chefão também (`BOSS_EYES`, `FX.eyes`: 2 flocos,
cada um vira o branco do olho + a pupila), e a barra de vida embaixo dele (`BOSS_BAR`, `FX.bar`). A barra é feita de linhas (joints), como a barra de força:
cada linha empilhada usa 6 discos (começo, fim do fundo cinza e uma ponta por cor); a cor que não está em uso fica com
tamanho zero. Essas linhas coloridas ligam flocos de pares diferentes, então a neve não usa esses 3 flocos (`FX.barDrops`).

**Regra dos discos da chuva:** chuva e neve só acontecem sozinhas (os eventos sorteados esperam o anterior acabar,
o `!evento` do admin encerra os outros e o caos não sorteia clima). Então qualquer outro evento pode pegar emprestados
os 138 discos das gotas, como o boss faz. Os cuidados estão no comentário "REGRA DOS DISCOS DA CHUVA" no código, antes
de `RAIN`. Hoje o boss usa 66 (espada 26, rosto 30, olhos 4, barra 6); sobram 72 para outros eventos. O rosto
(`BOSS_FACE`, `FX.face`: sobrancelhas, boca e nariz) é feito de discos, não de linhas, porque o Haxball desenha as
linhas antes dos discos e o chefão cobriria. As expressões ficam em `BOSS_FACE.moods`. O OVNI usa mais 10 (luzes e cúpula) e o Kakalvo 16 (o desenho dele, `DOG_DRAW`: corpo, pernas, rabo,
orelha e focinho; a cabeça é um disco que não colide com nada, criado antes das gotas para o olho, que são 2 gotas,
aparecer por cima; a cabeçada na bola é feita pelo script). Desenho que anda: coloque SEMPRE o desenho inteiro no mesmo
frame. Na sala real cada comando chega com um atraso um pouco diferente, e se só uma parte for atualizada o desenho
"desmonta" (aconteceu com o Kakalvo). Para mudar só a cor, mande só `color`, sem posição (como as luzes do OVNI). E depois
que o desenho entrou, mude o rumo mandando SÓ a velocidade (`dogSteer`, `ufoSteer`): mandar a posição de novo faz ele
voltar para trás, porque o comando chega alguns frames depois e a posição já está velha. Como o desenho do Kakalvo tem linhas próprias, a chuva cai
com 43 gotas e a neve com 45 flocos (os outros têm linhas da espada, da barra do boss ou do Kakalvo). O disco do chefão (`BOSS_DISC`) é criado antes dos flocos, porque o
Haxball desenha os discos na ordem: assim a espada e os olhos aparecem por cima dele. Dá para fazer o mesmo com outro evento que nunca
aconteça junto com a chuva. O script se recusa a abrir a sala se passar do limite.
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
| `card` | cartão amarelo ou vermelho (carrinho) | conta os cartões |
| `matchEnd`, `gameStart`, `gameStop`, `join` | fim da partida, início de cada tempo, parada, entrada | súmula, auth do jogador (o 2º tempo continua somando) |

A extensão também define `X11.rating` (a nota usada na fila dos pênaltis; sem ela a sala usa
gols e assistências) e os comandos `!stats`/`!eu`.

No fim da partida, `buildMatchReport` monta a súmula. Quando o jogo para, `sendReport` manda a súmula
para `STATS.discordWebhook` (o replay vai separado, pelo `CONFIG.replayWebhook` da sala). Se o envio falhar, ela fica guardada no navegador e vai junto
com a próxima. O bot que lê as súmulas fica na pasta `bot-discord/` (veja o README de lá).

Para criar outra extensão, faça um arquivo que use `onX11(...)` e cole depois da sala.
Não declare de novo nomes que a sala já usa (`const`/`function` com o mesmo nome dá erro).

## Curva (comba)

`startCurve` dá uma "gravidade" na bola logo depois do chute. Os estilos ficam em `CURVE_STYLE`:

- tiro livre: quem anda de lado na hora do chute faz a bola curvar para esse lado
  (`CONFIG.freekickCurve`; 0,02 ≈ 2 a 3 m de curva num chute de 17 m);
- power no vermelho (bola rolando): mesma ideia, curva média (`CONFIG.powerCurve`; 0,04 ≈ 2 m em 20 m);
- escanteio: curva fixa puxando para o gol (`CONFIG.cornerCurve` = 0,045, a antiga curva do vento; dá gol olímpico);
- tiro de meta: curva leve pelo movimento do goleiro;
- evento "ventania": multiplica a curva do chute por `CONFIG.strongCurveMultiplier` (1,5).

## Dois tempos e !swap

A partida tem `CONFIG.halves` tempos de `CONFIG.matchMinutes` minutos. No fim do 1º tempo (`endFirstHalf`)
o jogo para, todos trocam de time (`swapTeams`, o mesmo do `!swap`, inclusive os goleiros) e o 2º tempo
começa sozinho. Como o Haxball zera o placar quando o jogo recomeça, a sala guarda o placar da partida
em `M.goals` por time ("A" começou de Red, "B" de Blue) e mostra o **placar geral** nas mensagens e no
`!placar`. `totalScore()` dá esse placar pela cor de agora. Empate no placar geral vai para os pênaltis.
No fim da partida os times trocam de novo (`CONFIG.autoSwap`). Os eventos aleatórios e o VAR continuam
com a chance por partida (dividida entre os tempos).

## Carrinho e cartões

`trackKickTaps` vê quando o jogador aperta o X. Se `canSlide` deixa (correndo, até `tackleRange` da bola,
um adversário com a bola, não é goleiro, sem cooldown), `startSlide` dá a velocidade do carrinho na direção
da bola. `slideTick` olha o que ele acerta primeiro: a bola (limpo) ou um adversário (falta). A falta é
classificada em `lastMan` (vermelho), `offBall` (amarelo) ou `dispute` (`tackleWarnings` avisos, depois
amarelo). Cartões e expulsos ficam em `M.cards` / `M.sentOff`, pela auth do jogador, e valem nos 2 tempos.
A extensão de estatísticas recebe o evento `card` e conta os cartões na súmula.

## Replay e !gif

Com `CONFIG.replayWebhook`, a sala grava do começo do 1º tempo até o fim da partida e manda o `.hbr2`
(`sendReplay`). Com `CONFIG.replayPiecesWebhook`, a gravação vai em pedaços (veja abaixo). Partida interrompida pelo admin só manda se teve gol ou `!gif` (o card sai como "interrompida"), para os GIFs saírem mesmo assim.

Junto com o replay vai o `lances.json`, montado em `M.lances` durante a partida:

- cada gol (no `onTeamGoal`): `{ tipo: "gol", jogo, tempo, time, autor, assist, contra, placar, quando }`;
- cada `!gif`: `{ tipo: "gif", jogo, tempo, por, placar, quando }`.

`jogo` é o tempo da partida (1 ou 2: cada tempo é um "Começar jogo" dentro do mesmo replay) e `tempo` é o
relógio do jogo (`room.getScores().time`). Com isso o bot (`bot-discord/clipes`) acha o frame exato no replay
e desenha o GIF com o renderizador do HaxBall. A sala não desenha nada: o `!gif` só marca o momento.

### Pedaços da gravação (vídeo do gol na hora)

Com `CONFIG.replayPiecesWebhook`, a gravação vai em pedaços para um canal privado do bot. O HaxBall não deixa
pegar a gravação no meio sem parar, então `scheduleCut` (chamado em cada gol) marca um corte para
`CONFIG.replayCutSeconds` depois do gol (outro gol antes disso adia o corte: um pedaço para os dois).
`cutPiece` faz `stopRecording()` e `startRecording()` na mesma hora e manda o pedaço com `sendPiece`. Se o corte
cair no intervalo entre os tempos (sem jogo rolando), ele espera e corta quando o 2º tempo começar.

Cada pedaço vai com um `lances.json` versão 2: os lances até ali e mais `partida` (um id da partida),
`pedaco` (0, 1, 2...), `final`, `jogoInicial` (em que tempo o pedaço começa) e, no último, `cartao` (o card do
replay, o mesmo do jeito antigo). Os pedaços são enviados um atrás do outro (`pieceChain`), em ordem.
No fim da partida `sendReplay` manda o último pedaço em vez do replay inteiro: quem posta o replay é o bot,
que junta os pedaços (`bot-discord/clipes/juntar.js`) e confere cada emenda antes.

`gifRecordTick` guarda as posições a cada 5 frames (12 por segundo) dos últimos segundos, para a volta no tempo.
