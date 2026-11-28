# Bot de estatísticas da sala x11

## Como funciona

1. No fim de cada partida, a sala manda uma **súmula** para um canal do Discord pelo webhook.
   A súmula tem uma mensagem com o placar, os gols e o craque, o arquivo `partida.json` com os
   números de cada jogador e o replay.
2. O bot lê esse canal, soma tudo em `dados.json` e responde aos comandos.
3. Cada jogador é identificado pela **auth** do Haxball, uma chave fixa do navegador dele. Trocar de
   nick não zera nada. Você liga cada auth a uma conta do Discord com `/vincular`, e ninguém precisa
   se cadastrar.

Se o bot estiver desligado, as súmulas continuam chegando no canal. Quando ele liga de novo, lê as
que faltaram. Para anular uma partida, **apague a mensagem da súmula** no canal.

## Instalação (uma vez só)

### 1. Criar o bot

1. Entre em https://discord.com/developers/applications > **New Application** e dê um nome.
2. Na aba **Bot**:
   - aperte **Reset Token** e copie o token. Ele vai no `config.json`; não mostre para ninguém;
   - ligue **Message Content Intent**. Sem isso o bot não enxerga o arquivo da súmula.
3. Na aba **OAuth2 > URL Generator**:
   - marque `bot` e `applications.commands`;
   - em permissões, marque View Channels, Send Messages, Embed Links, Read Message History e Add Reactions,
     além de Manage Roles se for usar o cargo de craque da semana;
   - abra o link gerado e adicione o bot ao seu servidor.

### 2. Canal e webhook

1. Crie um canal, por exemplo `#súmulas`. Deixe os membros só lendo: o certo é só o webhook postar lá.
2. Edite o canal: **Integrações > Webhooks > Novo webhook > Copiar URL do webhook**.
3. Cole essa URL no gerador da sala, no campo **Webhook das súmulas**.

### 3. Pegar os IDs

No Discord, vá em **Configurações > Avançado > Modo desenvolvedor** e ligue. Depois clique com o
botão direito no servidor ou no canal > **Copiar ID**.

### 4. config.json

Copie `config.example.json` para `config.json` e preencha:

| Campo | O que é |
|---|---|
| `token` | token do bot (passo 1) |
| `servidor` | ID do servidor |
| `canalSumulas` | ID do canal das súmulas |
| `webhookId` | opcional: o número que vem depois de `/webhooks/` na URL do webhook. Com ele, o bot só aceita súmulas desse webhook |
| `canalPremiacao` | opcional: ID do canal onde o bot posta a premiação da semana toda segunda-feira |
| `cargoCraqueDaSemana` | opcional: ID de um cargo que vai para o craque da semana e sai de quem tinha antes. O cargo do bot precisa estar **acima** dele na lista de cargos |
| `minJogos` | mínimo de jogos para entrar nos rankings de média (nota e precisão de passe). Padrão: 3 |

### 5. Rodar

É preciso ter o Node.js 18 ou mais novo. Na pasta do bot:

```bash
npm install
```

```bash
npm start
```

Para deixar ligado direto num servidor (uma VPS ou máquina na nuvem), use o pm2:

```bash
npm install -g pm2
```

```bash
pm2 start bot.js --name bot-x11
```

```bash
pm2 save
```

## Comandos

| Comando | Quem usa | O que faz |
|---|---|---|
| `/stats` | todos | ficha completa (vazio = você; ou `jogador:@fulano`, ou `nick:`) |
| `/ranking categoria periodo` | todos | top 10: gols, assistências, km, passes, desarmes, defesas, nota média, craque… |
| `/premiacao periodo` | todos | os vencedores de cada prêmio |
| `/vincular @pessoa jogador` | admin | liga o jogador da sala à conta. No campo `jogador`, comece a digitar o nick e escolha da lista |
| `/desvincular jogador` | admin | desfaz um vínculo |
| `/semvinculo` | admin | lista quem joga e ainda não foi vinculado |
| `/importar` | admin | relê o canal inteiro (por exemplo, depois de perder o `dados.json`) |

Os períodos são: esta semana, semana passada, este mês, mês passado e geral. A semana começa na
segunda-feira e todos usam o horário de Brasília.

"Admin" é quem tem a permissão **Gerenciar servidor**.

Se a mesma pessoa joga de dois PCs ou navegadores, ela tem duas auths. Vincule as duas à mesma conta
e as estatísticas somam juntas.

## Prêmios

| Prêmio | Critério |
|---|---|
| ⭐ Craque | mais vezes craque da partida (desempate: nota média) |
| ⚽ Artilheiro | mais gols |
| 👟 Garçom | mais assistências |
| 🎯 Maestro | mais passes certos |
| 🛡️ Xerife | mais desarmes + interceptações |
| 🧤 Paredão | mais defesas |
| 🏃 Maratonista | mais km corridos |
| 📈 Mais regular | melhor nota média (com o mínimo de jogos) |

Para mudar os prêmios, edite `PREMIOS` em `ranking.js`.

## O que a sala conta

| Estatística | Como |
|---|---|
| passe certo / errado | chute ou cobrança, e o próximo toque é de um companheiro / de um adversário. Bola que sai e vira cobrança do adversário também é passe errado. Chute ao gol não é passe |
| passe decisivo | passe certo que deixou o companheiro chutar ao gol |
| interceptação | pegou um passe do adversário |
| desarme | tomou a bola do pé do adversário (pegar bola solta não conta) |
| chute / no gol / xG | chutes em direção ao gol, com a chance de gol de cada um |
| defesa | o goleiro tocou num chute que ia no gol. Se foi outro jogador, conta como bloqueio |
| km | soma do quanto o boneco andou (campo de 105 m). Correndo, ~17 km/h |
| nota | 6 é um jogo normal. Sobe com gols, assistências, passes, desarmes e defesas; cai com passes errados, faltas e gols sofridos |
| craque | maior nota entre quem jogou pelo menos 30% da partida |

Só contam partidas que **terminam** (não as reiniciadas com `!reiniciar`) e que têm pelo menos
`minPlayers` jogadores em cada time. O padrão é 5; o valor fica no `STATS` do `sala/estatisticas.js`.

## Backup

O `dados.json` tem tudo. Se ele se perder, o próprio canal é o backup: rode `/importar` e refaça os
vínculos. Os vínculos só existem no `dados.json`, então vale copiar esse arquivo de vez em quando.
