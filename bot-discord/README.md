# Bot da sala x11 (estatísticas e GIFs dos lances)

## Otimização de mídia e validação

O modo somente MP4 tenta gerar diretamente o arquivo final, mantendo resolução, fps,
`veryfast` e CRF 20. Quando o arquivo cabe no limite configurado, há uma codificação.
Se não couber, o bot renderiza novamente a base CRF 12 e usa a sequência de compressão
existente. Esse caso exige trabalho adicional para preservar a qualidade da fonte.
GIFs desenham apenas sua janela; `gif+mp4` mantém uma base compartilhada para os dois.

Para reproduzir as versões do `package-lock.json` deste bot, execute nesta pasta:

```bash
npm ci
npm test
```

A suíte usa replay sintético, renderizador, Canvas e codecs reais, com texturas locais.
Não faz login no Discord nem baixa recursos do HaxBall. Ela verifica resolução/fps,
janelas, limite de tamanho, fallback com e sem gifsicle e liberação de recursos em erros.
O FFmpeg vem do pacote opcional `ffmpeg-static` ou do sistema.

O diagnóstico e os resultados da primeira etapa estão em [MAPEAMENTO.md](MAPEAMENTO.md).

Para medir uma partida na VPS, adicione `"perfil": true` dentro de `gifs` no
`config.json` e execute na pasta do bot:

```bash
/usr/bin/time -f 'CPU usuário %U s, sistema %S s, duração %e s' node clipes/testar.js partida.hbr2 lances.json
```

O perfil vem desligado. A linha `[perfil-replay]` registra o tempo para mapear a
gravação. Cada `[perfil-clipe]` registra quadros enviados, tentativas de qualidade,
bytes finais e se o MP4 direto exigiu nova renderização. Os tempos são de relógio.
`campoMs`, `placarMs` (inclui marca d’água), `faixaMs` e `pixelsMs` detalham o tempo
acumulado de cada parte nos quadros enviados. Canvas pode executar desenho pendente
durante a extração de pixels. Esses tempos já estão incluídos em `desenhoMs`.
`desenhoMs` mede desenho e extração dos pixels dos quadros de saída e está incluído
em `renderComEncoderMs`, que também abrange a simulação, a câmera e a espera pelo
FFmpeg. `conversaoMs` mede as conversões posteriores. Em caso de erro, as etapas
interrompidas podem ficar com tempo zero. Para comparar CPU total antes/depois,
repita com o perfil desligado, o mesmo replay e as texturas já em cache.

### Comparar compressão na VPS
Com o mesmo replay, lances, resolução, limite e `fpsVideo: 60`, execute o teste
offline acima primeiro com os valores do exemplo e depois altere uma opção por vez em `gifs`:

- `perdaInicialGif: 90` começa o gifsicle em 960 px/25 fps com perda 90. O padrão 60 preserva mais detalhes quando cabe. O fallback por FFmpeg funciona com ambos os valores.
- `presetMp4Direto: "superfast"` experimenta uma codificação H.264 mais rápida só na tentativa direta. O padrão é `"veryfast"`. Um MP4 maior pode exigir outra renderização. Compare também `fallbackMp4`, o tamanho final e a aparência.

Use `perfil: true` para ver as tentativas e os bytes enviados ao FFmpeg (`bytesPipe`).
`escritaPipeMs` mede as chamadas síncronas de escrita e `esperaDrainMs` a espera posterior.
Compare os segundos de CPU com o comando acima e as texturas já em cache. Conserve
as saídas de cada execução separadamente, pois o teste reutiliza nomes em `gifs-teste/`.

## Como funciona

1. No fim de cada partida, a sala manda uma **súmula** para um canal do Discord pelo webhook.
   A súmula tem uma mensagem com o placar, os gols e o craque, e o arquivo `partida.json` com os
   números de cada jogador (inclusive cartões). O replay vai separado, pelo webhook de replays da sala.
2. O bot lê esse canal, soma tudo em `dados.json` e responde aos comandos.
3. Cada jogador é identificado pela **auth** do Haxball, uma chave fixa do navegador dele. Trocar de
   nick não zera nada. Você liga cada auth a uma conta do Discord com `/vincular`, e ninguém precisa
   se cadastrar.

Se o bot estiver desligado, as súmulas continuam chegando no canal. Quando ele liga de novo, lê as
que faltaram. Para anular uma partida, **apague a mensagem da súmula** no canal.

### Vídeos e GIFs dos lances

O bot desenha cada lance a partir da gravação da partida (`.hbr2`), com o **renderizador do próprio HaxBall**
(o mesmo código de desenho do jogo, que vem no pacote `node-haxball`): grama, uniformes, avatares, nomes e o
"Red Scores!". Por cima vai a barrinha do placar e do relógio, como no jogo. Junto com a gravação, a sala
manda um `lances.json` com os gols (autor, assistência, tempo, placar) e os pedidos de `!gif`.

A sala pode mandar a gravação de dois jeitos:

**Inteira, no fim da partida (o recomendado).** A sala manda o replay no canal de replays (`canalReplays`) e o
bot faz os lances depois que a partida acaba. Cada lance é postado assim que fica pronto: o primeiro gol sai
uns 30 segundos depois do fim da partida, e os outros vão chegando em seguida.

**Em pedaços (opcional: vídeo do gol logo depois do gol).** A sala usa o webhook de um canal privado (`canalPedacos`):
1. Uns 8 segundos depois de cada gol, a sala manda o pedaço da gravação até ali. O bot faz o vídeo do gol e
   posta no canal de GIFs. Chega uns 40 segundos depois do gol.
2. No fim da partida chega o último pedaço. O bot **junta os pedaços num replay só**, posta no canal de
   replays (com o placar e os gols, igual a sala fazia) e faz os `!gif`.
3. Antes de postar, o bot confere cada emenda: roda o replay montado até ali e compara com o começo do
   pedaço seguinte. Se algo não bater, ele não posta um replay errado: posta as partes separadas, com um aviso.
   Se faltar um pedaço (o bot estava desligado, por exemplo), ele procura no canal privado antes de desistir.

Cada lance vira um card no canal de GIFs: ⚽ gol de fulano (com assistência e placar) ou 🎬 lance pedido
por fulano, com o vídeo ou GIF e o link do replay.

As texturas (grama etc.) não vêm neste pacote: na primeira vez o bot baixa o `res.dat` do site do HaxBall, o
mesmo arquivo que o jogo baixa, e guarda em `clipes/cache/`.

Os gols saem em **MP4** (1080p, 60 quadros por segundo, 15 s, uns 7 a 8 MB) e os `!gif` em **GIF** (9 s).
Cada lance leva uns 15 a 40 segundos para ficar pronto, num processo separado e com prioridade baixa (os
comandos do bot e a sala não travam), e é postado assim que fica pronto, sem esperar os outros. O Discord aceita arquivos de até 10 MB: o MP4 começa na melhor qualidade
e só comprime mais (ou cai para 720p) se não couber. O GIF é comprimido com o gifsicle (vem no `npm install`)
e tenta 960 px a 25 quadros por segundo, baixando só se não couber. Dá para trocar o formato
de cada um com `formatoGol` e `formatoGif`.

O placar do vídeo é o da partida inteira: no 2º tempo ele soma o 1º tempo, pela cor de agora (no intervalo
a sala troca as cores dos times), do mesmo jeito que a sala mostra.

Nos gols, um cartão branco aparece embaixo na hora em que a bola entra: a bolinha do autor do gol (com o
uniforme e o avatar que ele usava), "GOL" e o nome, a assistência, o placar e o tempo do gol (desliga com
`"animacaoGol": false`). Avatar com emoji precisa da fonte de emoji na VPS (`fonts-noto-color-emoji`, abaixo).

## Instalação (uma vez só)

### 1. Criar o bot

1. Entre em https://discord.com/developers/applications > **New Application** e dê um nome.
2. Na aba **Bot**:
   - aperte **Reset Token** e copie o token. Ele vai no `config.json`; não mostre para ninguém;
   - ligue **Message Content Intent**. Sem isso o bot não enxerga o arquivo da súmula nem o replay.
3. Na aba **OAuth2 > URL Generator**:
   - marque `bot` e `applications.commands`;
   - em permissões, marque View Channels, Send Messages, Embed Links, Attach Files, Read Message History e Add Reactions,
     além de Manage Roles se for usar o cargo de craque da semana;
   - abra o link gerado e adicione o bot ao seu servidor.

### 2. Servidores, canais e webhooks

O bot pode ficar **sem permissão nenhuma no servidor principal** (o da comunidade). Para isso, use dois servidores:

- **Servidor central** (um servidor seu, só para o bot): a sala manda tudo para lá e o bot lê de lá.
- **Servidor principal**: o bot posta lá só por **webhooks**, sem precisar estar no servidor. Quem tem o
  token do bot (por exemplo, o dono da VPS) consegue, no máximo, postar nesses canais. Não consegue ler, apagar,
  expulsar nem mexer em cargo.

**No servidor central** (o bot entra com as permissões do passo 1):
1. Crie o canal `#súmulas` e, nele, um webhook: **Editar canal > Integrações > Webhooks > Novo webhook >
   Copiar URL do webhook**. A URL vai no campo **Webhook das súmulas** do gerador da sala.
2. Crie o canal `#replays` com um webhook. A URL vai no campo **Webhook dos replays** do gerador.

**No servidor principal** (quem é admin lá cria os webhooks e te passa as URLs):
1. No canal onde os jogadores veem os resultados, crie um webhook. A URL vai no `repassarSumulas`: o bot
   repassa cada súmula para lá (a mensagem com o placar, os gols e o craque; o arquivo de números fica só no central).
2. No canal de replays, crie um webhook. A URL vai no `repassarReplays`: o bot repassa o replay (o card e o
   arquivo `.hbr2`) para lá.
3. No canal dos vídeos dos gols, crie um webhook. A URL vai no `canalGols`.
4. No canal dos `!gif`, crie um webhook. A URL vai no `canalGifs`. (Pode ser o mesmo canal dos gols: aí use a
   mesma URL nos dois, ou deixe um deles vazio.)
5. Opcional: no canal da premiação da semana, um webhook. A URL vai no `canalPremiacao`.
6. Opcional, para os jogadores usarem `/stats`, `/ranking` e `/premiacao` no servidor principal: convide o bot
   para lá **sem marcar nenhuma permissão** no link de convite (passo 1, com `bot` e `applications.commands`) e
   coloque o ID do servidor principal em `servidorPublico`. Os comandos funcionam assim mesmo. Lá o bot só tem
   o que o cargo @everyone tem, como qualquer membro.

As URLs dos webhooks são como senhas: quem tem a URL posta no canal. Coloque direto no `config.json` e não
mande em chat aberto.

**Num servidor só** (o jeito simples, se o bot puder ficar no servidor principal): crie o `#súmulas` e o
`#replays` com webhook, como acima, e o `#gifs` sem webhook. Coloque os IDs dos canais no `config.json` e
deixe `repassarSumulas` e `repassarReplays` vazios. O bot precisa ver os canais e poder mandar mensagem e arquivo
no `#gifs`.

Modo em pedaços (opcional): em vez do webhook no `#replays`, crie um canal **privado** `#replays-bruto` com
webhook e cole a URL no campo **Webhook dos pedaços** do gerador. Aí quem posta o replay completo é o bot, no
`repassarReplays` (se tiver) ou no `canalReplays`.

### 3. Pegar os IDs

No Discord, vá em **Configurações > Avançado > Modo desenvolvedor** e ligue. Depois clique com o
botão direito no servidor ou no canal > **Copiar ID**.

### 4. config.json

Copie `config.example.json` para `config.json` e preencha:

| Campo | O que é |
|---|---|
| `token` | token do bot (passo 1) |
| `servidor` | ID do servidor onde o bot lê as súmulas e os replays (o central, se usar dois servidores) |
| `servidorPublico` | opcional: ID do servidor principal, para os comandos funcionarem lá também |
| `canalSumulas` | ID do canal das súmulas |
| `webhookId` | opcional: o número que vem depois de `/webhooks/` na URL do webhook. Com ele, o bot só aceita súmulas desse webhook |
| `canalPremiacao` | opcional: onde o bot posta a premiação da semana toda segunda-feira. ID de canal ou URL de webhook |
| `cargoCraqueDaSemana` | opcional: ID de um cargo que vai para o craque da semana e sai de quem tinha antes. Fica no `servidorPublico` (se tiver) ou no `servidor`. O bot precisa da permissão Gerenciar cargos lá, e o cargo dele precisa estar **acima** desse na lista de cargos |
| `minJogos` | mínimo de jogos para entrar nos rankings de média (nota e precisão de passe). Padrão: 3 |
| `canalPedacos` | ID do canal privado onde a sala manda os pedaços da gravação (vídeo do gol na hora) |
| `webhookPedacos` | opcional: o número do webhook dos pedaços. Com ele, o bot só aceita pedaços desse webhook |
| `canalReplays` | ID do canal onde a sala manda o replay. No modo em pedaços: onde o bot posta o replay completo (se não tiver `repassarReplays`) |
| `webhookReplays` | opcional, jeito antigo: o número do webhook dos replays. Com ele, o bot só lê replays desse webhook |
| `canalGols` | onde o bot posta os vídeos dos gols: ID de canal ou URL de webhook. Vazio = vão para o `canalGifs` |
| `canalGifs` | onde o bot posta os `!gif`: ID de canal ou URL de webhook. Vazio = vão para o `canalGols`. Os dois vazios = vídeos e GIFs desligados |
| `repassarReplays` | opcional: URL de webhook (ou ID de canal) para onde o bot repassa cada replay, com o card. O link "Replay completo" dos vídeos aponta para esse |
| `repassarSumulas` | opcional: URL de webhook (ou ID de canal) para onde o bot repassa a mensagem de cada súmula |
| `gifs.golsAutomaticos` | `true` = GIF de todo gol; `false` = só dos `!gif` |
| `gifs.formatoGol` | formato dos gols: `"mp4"` (padrão: vídeo 1080p, 60 quadros), `"gif"` ou `"gif+mp4"` (os dois) |
| `gifs.formatoGif` | formato dos `!gif`: `"gif"` (padrão), `"mp4"` ou `"gif+mp4"` |
| `gifs.segundosAntesDoGol` / `gifs.segundosDepoisDoGol` | tamanho do GIF do gol. Padrão: 6 antes e 3 depois. Quanto mais longo, menor a resolução para caber em 10 MB |
| `gifs.videoSegundosAntesDoGol` / `gifs.videoSegundosDepoisDoGol` | tamanho do MP4 do gol. Padrão: 8 antes e 7 depois (15 s, uns 7 a 8 MB em 1080p). Mais tempo = o bot comprime mais para caber |
| `gifs.marcaDagua` | opcional: texto no canto de cima do GIF, por exemplo o nome da sala |
| `gifs.animacaoGol` | `true` (padrão) = cartão de GOL embaixo na hora do gol, com autor, assistência, tempo e placar; `false` = sem |
| `gifs.estiloPlacar` | `"novo"` (padrão: o placar no alto, no meio, com as bolinhas, os nomes, o placar e o relógio, e uma animação quando sai gol) ou `"simples"` (a barrinha pequena antiga) |
| `gifs.tamanhoPlacar` | largura do placar novo em relação ao vídeo. Padrão: 0.2 (20%). Vai de 0.1 a 0.6 |
| `gifs.tamanhoFaixa` | tamanho do cartão de GOL. Padrão: 1 (8,5% da altura do vídeo). Vai de 0.5 a 2 (com `"simples"` fica a faixa antiga) |
| `gifs.corFaixa` | cor do cartão de GOL: `"claro"` (padrão: branco, com textos verde e vinho) ou `"escuro"` (verde, com textos creme e amarelo) |
| `gifs.alturaVideo` | resolução do MP4: `1080` (padrão, Full HD) ou `720` (desenha 2x mais rápido e pesa menos na máquina) |
| `gifs.fpsVideo` | quadros por segundo do MP4: `60` (padrão, igual ao jogo) ou `30` (arquivo menor). O GIF usa no máximo 25 |
| `gifs.limiteMB` | tamanho máximo do arquivo. Padrão: 9.5 (o Discord aceita 10 MB; servidor com boost aceita mais) |

Quanto tempo do `!gif` aparece no GIF é o `gifSeconds` do script da sala (padrão: 8 segundos antes do pedido).

### 5. Rodar

É preciso ter o Node.js 18 ou mais novo. Para os GIFs, a VPS precisa de fontes (para os nomes e o placar).
No Ubuntu/Debian:

```bash
sudo apt install -y fonts-liberation fonts-dejavu-core fonts-noto-color-emoji
```

O `npm install` já baixa um ffmpeg junto (pacote `ffmpeg-static`). Se ele falhar na sua VPS, instale o do
sistema com `sudo apt install -y ffmpeg`, que o bot usa no lugar.

Na pasta do bot:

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

### 6. Testar os GIFs sem o Discord

Pegue um replay da sala (`.hbr2`) e rode, na pasta do bot:

```bash
npm run testar-gif -- caminho/do/replay.hbr2
```

Ele acha os gols sozinho e salva os GIFs na pasta `gifs-teste/`. Se tiver o `lances.json` da mesma partida,
passe ele depois do replay para sair também os `!gif`.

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
