# Real Soccer x11

Sala de Haxball **real soccer 11 contra 11** para o Headless Host, no mapa HaxEleven RSx11 [1800, 1200].

## O que tem na sala

- **Bolas paradas:** lateral, escanteio, tiro de meta e tiro livre, com barra de força e 15 s para cobrar.
  Se ninguém cobrar, a bola é revertida para o outro time.
- **Curva:**
  - tiro livre: andar de lado na hora do chute faz a bola curvar;
  - escanteio: curva fixa para o gol (dá gol olímpico).
- **Impedimento** (regra 11), com as linhas amarela e vermelha animadas e uma pausa para todo mundo ver.
- **Faltas:** segurar quem está com a bola por 3 s. Dentro da área é pênalti.
- **Pênalti:**
  - só o goleiro e o cobrador ficam na área;
  - o goleiro fica preso na linha;
  - a força é fixa e o tempo para cobrar é de 7 s, desenhado no gramado;
  - paradinha anula a cobrança.
- **Disputa de pênaltis** quando a partida termina empatada:
  - os melhores da partida batem primeiro;
  - 5 cobranças para cada time e depois morte súbita;
  - quem não está batendo espera no spec.
- **Stamina:** segure o X por 1 s e solte para ter 4 s de arrancada.
- **Powershot:** ficar com a bola carrega o chute, e a cor da bola mostra a força.
- **xG:** a chance de gol de cada chute. Golaços e gols de pênalti são recriados em branco no campo.
- **Eventos aleatórios:**
  - vento forte no escanteio e no tiro livre;
  - falta perfeita;
  - super stamina;
  - chuva;
  - VAR: o bot erra uma decisão de propósito e o VAR corrige.
- **Chat do time:** `t mensagem` só o seu time vê. Pedir a bola (X duas vezes rápido) avisa o time.
- **`!afk`:** vai para o spec e ninguém te coloca no time até você digitar `!afk` de novo.
- **Goleiros:** a partida começa sozinha quando os dois times têm goleiro (`!gk`) e pausa se um goleiro sair.
- **Estatísticas** (extensão opcional):
  - passes, desarmes, defesas, km corridos e o craque da partida;
  - comando `!stats`;
  - súmula de cada partida no Discord.

## Como abrir a sala

### Pelo gerador (mais fácil)

1. Abra o `gerador/index.html` no navegador. Também dá para publicar a pasta no GitHub Pages.
2. Pegue um token em https://www.haxball.com/headlesstoken e cole no gerador.
3. Configure:
   - nome, senhas, minutos de jogo e bandeira;
   - se a sala aparece na lista;
   - se as estatísticas vêm junto, e o webhook do Discord.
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
| `!placar`, `!xg` | placar e xG da partida |
| `t <mensagem>` | chat do time (só o seu time vê; no spec, só o spec) |
| `!afk` / `!afks` | entra/sai do AFK / lista quem está AFK |
| `!stats` | seus números na partida (com a extensão de estatísticas) |
| `!admin <senha>` | vira admin |
| `!ajuda` | lista tudo, inclusive os comandos de admin |

## Alterar o gerador depois de mexer na sala

O `gerador/index.html` tem uma cópia dos dois scripts dentro dele. Depois de mudar o `sala-x11.js`
ou o `estatisticas.js`, troque o conteúdo dos blocos `<script type="text/plain" id="src">` (sala)
e `<script type="text/plain" id="statsSrc">` (estatísticas) pelos arquivos novos.
