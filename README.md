# Real Soccer x11

Sala de Haxball **real soccer 11 contra 11** para o Headless Host, no mapa HaxEleven RSx11 [1800, 1200].

## O que tem na sala

- **Dois tempos de 11 minutos** (+ acréscimos). No intervalo os times trocam de lado sozinhos e o placar
  geral soma os dois tempos. Empate no fim vai para os pênaltis.
- **Bolas paradas:** escanteio, tiro de meta e tiro livre com barra de força. No lateral não tem barra:
  a força só sobe enquanto alguém do time que cobra está encostado na bola (leva 4 s para chegar ao máximo e
  depois desce e sobe de novo); se a pessoa sair de perto, a força volta devagar para zero. A cor da bola mostra (branca > verde > amarela > vermelha) e é preciso
  acertar a hora. São 15 s para cobrar, com aviso nos 7 s finais (pênalti: 10 s); se ninguém cobrar, a
  bola vai para o outro time. Quem está dentro da zona proibida é teleportado para o lado dela que dá para o meio do
  campo no tiro de meta e no escanteio; no tiro livre, para a borda mais perto. No lateral a zona é uma linha reta,
  paralela à lateral e a 200 da linha (de uma linha de fundo à outra): o adversário não passa dela e quem estava entre
  ela e a lateral vai para logo antes da linha, na mesma altura do campo. Quem ficou fora do campo volta para dentro
  (sem cair dentro da zona). Vale também
  para o goleiro que estiver longe do próprio gol. No lateral, a bola não sai do lugar empurrada pelo corpo: só com chute.
- **Curva:**
  - tiro livre e chute com o power no vermelho: andar de lado na hora do chute faz a bola curvar;
  - escanteio: curva fixa para o gol (dá gol olímpico).
- **Carrinho** (desligado por padrão; `!carrinho on`): aperte o X correndo perto de quem está com a bola.
  Pegou a bola primeiro, é limpo. Pegou o jogador, é falta: 2 avisos e depois amarelo. Carrinho fora da
  jogada é amarelo, e como último homem é vermelho. Dois amarelos expulsam, e o expulso só volta na
  próxima partida.
- **Impedimento** (regra 11), com as linhas amarela e vermelha animadas e uma pausa para todo mundo ver.
- **Faltas:** segurar quem está com a bola por 3 s. Dentro da área é pênalti.
- **Pênalti:**
  - só o goleiro e o cobrador ficam na área;
  - o goleiro fica preso na linha;
  - a força é fixa e o tempo para cobrar é de 7 s, desenhado no gramado;
  - paradinha anula a cobrança.
- **Disputa de pênaltis** quando a partida termina empatada:
  - os melhores da partida batem primeiro;
  - 5 cobranças para cada time e depois morte súbita, todas no mesmo gol (sorteado);
  - quem não está batendo espera no spec.
- **Stamina:** segure o X por 1,5 s e solte para ter 3 s de arrancada. O avatar mostra só os segundos.
- **Powershot:** ficar com a bola carrega o chute, e a cor da bola mostra a força.
- **xG:** a chance de gol de cada chute. Golaços e gols de pênalti são recriados em branco no campo.
- **Eventos aleatórios** (cada um com a sua chance no CONFIG):
  - na bola parada: ventania no escanteio e no tiro livre, falta perfeita, pressão da torcida no pênalti
    (só 5 s para bater);
  - clima: chuva (bola e jogadores mais lentos), neve (flocos brancos; o gramado congela: todo mundo
    escorrega e a bola desliza mais);
  - em campo: 🐕 o cachorro Kakalvo (desenhado com linhas, com olho) entra pela lateral, corre até a bola, dá UMA cabeçada nela e sai correndo (se a bola parar ou ele não alcançar em 7 s, vai embora sem encostar), 🛸 um OVNI com luzes coloridas piscando em volta mergulha e leva a bola (que cai em outro lugar) ou um jogador de linha (fica 10 s no spec e volta
    num ponto aleatório), 50% cada; goleiro nunca é levado, ⭐ uma estrela
    dá um poder (velocidade, chute cheio ou bola grudada) por 30 s a quem pegar;
  - festa: 💣 batata quente (a bomba passa encostando no adversário; quem estiver com ela no fim fica congelado por 10 s),
    ⏪ volta no tempo (todo mundo volta 5 s), 🌋 terremoto (trancos aleatórios na bola e nos jogadores por 6 s),
    🦠 vírus (um jogador infectado deixa lento quem chegar perto dele, mesmo sem encostar, e passa adiante);
  - regras: juiz rigoroso (falta com 1,5 s), juiz deixa o jogo correr, sem power, super stamina,
    empurrão da torcida (o time que perde por 2 fica mais rápido);
  - VAR: o bot erra de propósito um lateral ou um escanteio/tiro de meta, e o VAR corrige.
  - 🌀 **caos absoluto** (raríssimo, ~1 em 200 partidas): três eventos ao mesmo tempo (nunca chuva nem neve:
    elas só acontecem sozinhas).
  - 💀 **lendários** (~1 em 1000 partidas cada): **fim do mundo** (paredes escuras fecham o campo até ficar
    minúsculo), **universo paralelo** (todos trocam de time, de posição e de lado; o placar geral acompanha),
    **mutação genética** (cada jogador vira gigante, nanico, turbo ou lesma) e **boss fight** (um chefão gigante da cor da vida dele: verde, amarelo,
    laranja e vermelho, igual à barra de vida embaixo dele. O rosto muda junto: calmo, irritado e furioso, furioso
    também logo depois de levar bolada, e sorriso malvado quando mata alguém. No vermelho ele entra em fúria e fica
    1,5x mais rápido. Ele persegue o jogador mais perto, com os olhos 𓁹 𓁹 olhando para ele, e gira uma espada
    (lâmina prateada, guarda dourada, cabo e pomo) sem parar: quem encostar na espada morre e só volta na próxima
    partida; o goleiro escapa. Com a bola e 5 bolas extras brancas, que não fazem gol mas carregam power igual à
    bola, tirem os 60 de vida dele em 90 s; bolada com power tira até 4. O time que tirar mais vida ressuscita os
    seus mortos e ganha a bola de ouro: por 30 s, todo chute dele sai com power cheio).
- **🗳️ Votação da torcida** (10% dos intervalos, `halftimeVoteChance`): no intervalo o bot sorteia 3 eventos, e todo mundo vota com `!votar 1/2/3`.
  O mais votado acontece no 2º tempo.
- **Chat do time:** `t mensagem` só o seu time vê. Pedir a bola (X duas vezes rápido) mostra 👋 no avatar.
- **`!afk`:** vai para o spec e ninguém te coloca no time até você digitar `!afk` de novo.
- **Goleiros:** a partida começa sozinha quando os dois times têm goleiro (`!gk`) e pausa se um goleiro sair.
- **Estatísticas** (extensão opcional):
  - passes, desarmes, defesas, km corridos e o craque da partida;
  - comando `!stats`;
  - súmula de cada partida no Discord.
- **Discord** (opcional, pelos webhooks do gerador). Cada coisa vai para um canal, em cards:
  - `#replays`: o replay de cada partida, com o placar, os gols (minuto, autor e assistência) e o arquivo .hbr2;
  - `#gifs`: um vídeo de **cada gol** (1080p, 60 fps, com o placar da partida e um cartão de GOL animado com a
    bolinha do autor) e um GIF de cada `!gif`, feitos a partir do próprio replay, com o desenho do HaxBall (grama,
    uniformes, avatares, nomes, "Red Scores!"). Quem faz é o bot (`bot-discord`, na VPS), quando a partida acaba,
    postando cada um assim que fica pronto. O bot pode ficar num servidor à parte e postar no servidor principal
    só por webhooks, sem permissão nenhuma lá (ver `bot-discord`). Opcional: com o **webhook dos pedaços**, o
    vídeo do gol sai uns 40 s depois do gol, ainda durante a partida;
  - `#entradas` (**só para a staff**): quem entrou, saiu, levou kick ou ban, com nick, ID, auth e IP (o IP vem
    escondido como spoiler). Se o mesmo IP ou a mesma auth já entrou com outro nick desde que a sala abriu, o card
    avisa;
  - `#chat`: o log do chat, em blocos a cada 15 s, com hora, time, nick e mensagem. O chat do time e os comandos
    aparecem marcados, e o começo, os gols e o fim de cada partida também entram, para facilitar achar as coisas;
  - `#súmulas`: a súmula das estatísticas (ver `bot-discord`).

  Para pegar o link de um canal: editar o canal > Integrações > Webhooks > Novo webhook > Copiar URL. A sala junta
  as mensagens e respeita o limite do Discord sozinha; se o Discord cair, ela guarda e manda depois. O horário do
  chat usa o `timeZone` do CONFIG (padrão: horário de Brasília), porque a VPS costuma estar em outro fuso.
  IP é dado pessoal: deixe o `#entradas` visível só para quem modera a sala.

## Como abrir a sala

### Pelo gerador (mais fácil)

1. Abra o `gerador/index.html` no navegador. Também dá para publicar a pasta no GitHub Pages.
2. Pegue um token em https://www.haxball.com/headlesstoken e cole no gerador.
3. Configure:
   - nome, senhas, minutos de jogo e bandeira;
   - se a sala aparece na lista;
   - os webhooks do Discord (replays, entradas, chat e súmulas), se for usar;
   - se as estatísticas vêm junto.
4. Aperte **Copiar script**.
5. Abra https://www.haxball.com/headless, aperte F12 > **Console**, cole e aperte Enter.
   O link da sala aparece no console.

### Na mão

1. Abra https://www.haxball.com/headless > F12 > **Console**.
2. Cole o `sala/sala-x11.js`. Antes, troque `token` e as senhas no `CONFIG` do começo do arquivo.
3. Se quiser as estatísticas, cole o `sala/estatisticas.js` em seguida. O webhook do Discord fica no `STATS` do começo desse arquivo.

## Pastas

| Pasta | O que é |
|---|---|
| `sala/` | `sala-x11.js` (a sala), `estatisticas.js` (extensão opcional) e o mapa `.hbs` |
| `gerador/` | página que monta o script pronto para colar |
| `bot-discord/` | bot que lê as súmulas, faz ranking e premiação (veja o README de lá) |
| `bots-teste/` | bots que entram na sala e jogam, para testar (veja o README de lá) |
| `docs/` | `COMO-MODIFICAR.md`: onde fica cada coisa no código e os cuidados para mexer |

## Comandos na sala

| Comando | O que faz |
|---|---|
| `!gk` | vira goleiro do seu time |
| `!p` | pausa (3 por time). Com o jogo pausado, os dois goleiros digitam `!p` para voltar |
| `!lado` / `!centro` | posição do tiro de meta (goleiro) |
| `!placar`, `!xg` | placar geral (somando os tempos) e xG da partida |
| `!gif` | marca o lance: no fim da partida o bot posta os últimos 8 segundos em GIF no Discord |
| `!votar 1/2/3` | vota no evento do 2º tempo (no intervalo) |
| `!cartoes` | cartões da partida |
| `t <mensagem>` | chat do time (só o seu time vê; no spec, só o spec) |
| `!afk` / `!afks` | entra/sai do AFK / lista quem está AFK |
| `!stats` | seus números na partida (com a extensão de estatísticas) |
| `!versao` | mostra qual versão do script a sala está rodando e a força do powershot |
| `!admin <senha>` | vira admin |
| `!swap` | admin, com o jogo parado: troca todo mundo de time (no intervalo e no fim é automático) |
| `!carrinho on/off` | admin: liga ou desliga o carrinho |
| `!evento <nome>` | admin: força um evento para testar (`!evento` sozinho lista os nomes; `!evento ouro` dá a bola de ouro ao seu time; `!evento ovni jogador` ou `!evento ovni bola` escolhe o alvo do OVNI) |
| `!ajuda` | lista tudo, inclusive os comandos de admin |

## Alterar o gerador depois de mexer na sala

O `gerador/index.html` tem uma cópia dos dois scripts dentro dele. Depois de mudar o `sala-x11.js`
ou o `estatisticas.js`, troque o conteúdo dos blocos `<script type="text/plain" id="src">` (sala)
e `<script type="text/plain" id="statsSrc">` (estatísticas) pelos arquivos novos.
