# Mapeamento do bot Discord para VPS com 1 OCPU

Levantamento iniciado em 11/12/2026, na branch `refact/bot-discord`, criada a partir de `vps`. As seções 1 a 9 preservam o diagnóstico inicial; suas referências de linhas descrevem o código anterior às mudanças. A primeira etapa de implementação e sua validação estão na seção 11.

O maior candidato a consumo de CPU é a geração de mídia: simulação dos replays, desenho dos quadros e codificação de vídeos/GIFs. Os comandos também têm trabalho que cresce com o histórico acumulado. As fotos de testes da VPS fornecidas pelo usuário mostram CPU próxima de 100% nos períodos de maior processamento do Discord (seção 8). Ainda falta um perfil por processo e etapa para atribuir esse consumo dentro do fluxo de mídia.

## 1. Arquitetura e comunicação com a sala

```mermaid
flowchart TD
    Sala["sala/sala-x11.js: jogo, gols e pedidos !gif"]
    Stats["sala/estatisticas.js: extensão de estatísticas"]
    Discord["Discord: webhooks, canais e anexos"]
    Bot["bot.js: Gateway, comandos e persistência"]
    Ranking["ranking.js: agregações e premiação"]
    Fila["clipes.js: fila de replays/pedaços"]
    Filho["clipes/gerar.js: processo filho com prioridade 19"]
    Render["node-haxball + Canvas: replay e quadros RGBA"]
    Encode["FFmpeg / gifsicle: arquivos finais"]
    Destinos["destinos.js: canais e webhooks de saída"]
    Banco[(dados.json)]
    Sala -->|replay .hbr2 + lances.json| Discord
    Sala -. eventos da extensão .-> Stats
    Stats -->|partida.json| Discord
    Discord --> Bot
    Bot --> Ranking
    Bot --> Banco
    Bot --> Fila
    Fila --> Filho
    Filho --> Render
    Render --> Encode
    Encode -->|caminhos dos arquivos via IPC| Fila
    Fila --> Destinos
    Bot --> Destinos
    Destinos --> Discord
```

A integração entre os dois bots passa pelo Discord. O bot Discord não importa nem executa `sala-x11.js`. Rodam como processos separados, mas competem pela capacidade da mesma VPS. Na sala há um fluxo em tempo real em `room.onGameTick` (`../sala/sala-x11.js:4032`), cuja regularidade precisa ser observada durante os benchmarks.

Contratos que uma futura otimização precisa preservar:

| Entrada | Produtor | Consumidor / contrato |
|---|---|---|
| Súmula `partida.json` | `../sala/estatisticas.js:319-339` | `bot.js:36-53`; validação em `ranking.js:188-191`: `v: 1`, `id`, `date`, `players` com `auth` e `name` |
| Replay inteiro `.hbr2` + `lances.json` | `../sala/sala-x11.js:3603-3647` | `clipes.js:100-111,152-171`; metadados com `tipo: "lances-x11"`, `versao: 1`, `gifAntes`, `lances` |
| Pedaços `.hbr2` + `lances.json` | `../sala/sala-x11.js:3660-3682` | `clipes.js:252-307`; `versao >= 2`, `partida`, `pedaco`, `final`, `jogoInicial`; último pedaço pode carregar `cartao` |
| Gols e pedidos de clipes | `../sala/sala-x11.js:3644-3647` | `clipes/gerar.js:204-220`; posição por jogo/tempo e informações para o card; `clipes.js:109` atribui `indice` pela posição no array |

A extensão de estatísticas é opcional no projeto; seu envio ocorre em `../sala/estatisticas.js:395`. O mecanismo de carregamento dela na execução efetiva da VPS precisa ser confirmado. Os webhooks e canais configurados determinam quais entradas chegam ao bot.

## 2. Inventário dos módulos

| Arquivo | Responsabilidade e principais trechos |
|---|---|
| `bot.js` | Entrada do processo. Configuração/banco: 19-33. Súmulas/importação: 36-82. Embeds/premiação: 88-136. Comandos/autocomplete: 139-258. Cliente, inicialização e eventos: 261-317. |
| `ranking.js` | Períodos em UTC-3: 5-52. Soma por jogador/vínculo: 60-94. Categorias e ordenação: 99-127. Prêmios: 130-151. Ficha: 154-168. Índice reconstruído de jogadores: 172-185. Validação: 188-191. |
| `destinos.js` | Envia por canal ou `WebhookClient`; reaproveita clientes e o ID do servidor do webhook: 5-33. |
| `clipes.js` | Inicializa canais/recuperação: 32-50. Filtra entradas e mantém fila: 53-85. Downloads: 87-111. Processo filho: 115-130. Replay inteiro: 152-185. Pedaços e recuperação: 190-307. Publicação: 310-359. |
| `clipes/gerar.js` | Perfis de qualidade: 18-44. Binários/subprocessos: 47-64,131-136. Indexação do replay: 67-101. Renderização/encoding: 106-128,142-180. Orquestração dos clipes: 184-261. Pedaços: 269-295. Entrada IPC: 300-312. |
| `clipes/renderizador.js` | Adapta o renderizador de navegador para Node e Canvas: 4-24. Texturas: 30-34. Leitor, câmera e desenho: 38-147. Placar simples/marca: 150-194. Faixa antiga e corte de texto: 203-298. |
| `clipes/juntar.js` | Interpreta e regrava os dados do replay: 14-27,77-92. Compara estados físicos nas emendas: 30-74,97-102. Testa compensação de 0 a 3 frames e monta o resultado: 105-118. |
| `clipes/placar.js` | Fonte e placar novo. Fundo pré-renderizado por tamanho: 147-160. Números, nomes, animações e relógio: 202-303. |
| `clipes/faixa.js` | Aparência do jogador: 26-34. Medição de texto: 37-48. Disco/avatar: 51-74. Card de gol e animações: 78-254. |
| `clipes/recursos.js` | Extrai ZIP com `zlib`: 16-34. Download com timeout/repetição: 36-49. Localiza `res.dat`: 52-58. Baixa/extrai texturas e guarda no disco: 61-94. |
| `clipes/testar.js` | Ferramenta manual offline; recebe replay e metadados opcionais, gera mídia e copia para `gifs-teste/`: 8-29. Não é uma suíte automatizada de regressão. |

Arquivos de suporte: `package.json` define a execução e os pacotes; `config.example.json` documenta os parâmetros; `README.md` descreve instalação, canais, formatos e comandos. A fonte do placar e sua licença ficam referenciadas em `clipes/fontes/`.

## 3. Ciclo de vida, eventos e tarefas

### Inicialização

1. `node bot.js` carrega `discord.js`, ranking, destinos e o controlador de clipes. Lê `config.json` e todo o `dados.json` sincronicamente; monta o `Set` `jaLidas` (`bot.js:9-27`).
2. Cria o cliente com intents `Guilds`, `GuildMessages`, `MessageContent` e partials de mensagem/canal. Não configura caches ou sweepers próprios (`bot.js:261-264`).
3. No `ClientReady`, inicializa os clipes e registra os comandos nos servidores configurados, em toda inicialização (`bot.js:266-278`).
4. Recupera súmulas em páginas de 100 mensagens. No modo incremental, para após uma página com mensagens já conhecidas (`bot.js:67-82,283-286`).
5. Verifica a premiação e agenda nova verificação a cada hora (`bot.js:287-288`). Sem canal de súmulas configurado, retorna antes dessas etapas (`bot.js:279-282`).

Os módulos pesados de renderização ficam no processo filho. O processo principal carrega `clipes.js`, que não importa Canvas ou `node-haxball` diretamente.

### Durante a execução

| Gatilho | Trabalho |
|---|---|
| `MessageCreate` | Tenta importar a súmula e encaminha a mensagem ao filtro de replays/pedaços (`bot.js:291-294`). |
| `MessageDelete` | Procura a mensagem em todas as partidas; remove a partida e salva o banco (`bot.js:297-303`). |
| Comando `/stats`, `/ranking`, `/premiacao` | Agrega o histórico do período a cada consulta; ranking ordena jogadores; premiação faz um ranking por categoria (`bot.js:88-113,190-216`; `ranking.js:60-94,122-151`). |
| Autocomplete | Reconstrói jogadores e nicks a partir de todas as partidas, depois filtra e limita a 25 respostas (`bot.js:175-182`). |
| `/importar` | Relê todo o canal. Cada nova súmula provoca um salvamento completo (`bot.js:48,67-82,253-256`). |
| Temporizador de premiação | Verifica uma vez por hora; retorna cedo se não configurado ou já premiado. Quando premia, agrega duas vezes a semana passada (`bot.js:116-134`). |
| Replay/pedaço | Entra em fila sequencial; um item é processado por vez; cada chamada a `gerar` cria um processo filho (`clipes.js:53-85,115-130`). |

Não foi encontrado polling contínuo de aplicação em espera. O cliente Discord mantém sua conexão; os loops intensivos identificados pertencem ao processamento de mídia e às consultas sobre o histórico.

### Geração de mídia

1. Baixa o replay e os metadados. O download passa inteiro pela memória e a escrita é síncrona (`clipes.js:87-111`).
2. Cria `clipes/gerar.js` via `fork`, tenta prioridade 19 e estabelece prazo de 30 minutos (`clipes.js:19,115-130`).
3. O filho carrega Canvas, `node-haxball`, renderizador, fonte e texturas. As texturas têm cache no disco, mas são carregadas como imagens em cada processo (`clipes/gerar.js:184-194`; `clipes/renderizador.js:4-33`).
4. `mapear` percorre a gravação, buscando posições de jogo/tempo, gols e bases do placar. Consulta frames de seis em seis, sem desenhar; isso não demonstra que a biblioteca deixe de simular os frames intermediários (`clipes/gerar.js:67-94`).
5. Para cada lance, abre um leitor/renderizador, posiciona e aquece a câmera, desenha os frames e transmite RGBA ao FFmpeg respeitando `drain` (`clipes/gerar.js:106-128`).
6. Codifica um MP4 base com `libx264`, `veryfast`, CRF 12. Para MP4 final, recodifica em outra chamada ao FFmpeg; há até sete perfis de qualidade (`clipes/gerar.js:29-36,115-116,170-180`).
7. Para GIF, calcula paleta e tenta combinações de resolução/fps/perda. Com gifsicle são até sete perfis; sem ele, ou após falha, existem seis perfis de fallback (`clipes/gerar.js:18-44,138-167`).
8. Publica arquivos e remove temporários. No replay inteiro, publica cada lance pronto enquanto o filho prepara o seguinte; nos pedaços, a chamada retorna o lote (`clipes.js:152-169,274-297`; `clipes/gerar.js:269-310`).

No modo em pedaços, também há validação das emendas por simulação. No encerramento pode haver uma chamada para juntar e outra para gerar os clipes restantes; a segunda volta a passar por `gerarDePedacos` (`clipes.js:283-295`).

## 4. Estado e crescimento ao longo do tempo

| Estado | Local e política atual |
|---|---|
| Partidas, vínculos e premiação | `dados.json`, também inteiro em memória; sem retenção de partidas no código (`bot.js:24-32`). |
| IDs de súmulas conhecidas | `jaLidas`, construído das partidas e atualizado na inclusão/exclusão (`bot.js:27,44,301`). |
| Mensagens de mídia processadas | `db.clipesFeitos`, limitado a 500 IDs (`clipes.js:79-80`). |
| Partidas encerradas no modo pedaços | `db.partidasFechadas`, limitado a 200 IDs (`clipes.js:301-302`). |
| Fila de mídia | Array em memória com objetos de mensagem, sem limite explícito de tamanho (`clipes.js:24,63-71`). |
| Pedaços em andamento | `pedacos/<partida>/`, com `.hbr2`, metadados e `estado.json`; remove no encerramento. Limpeza de diretórios com mais de três dias ocorre na inicialização (`clipes.js:193-208,262-278,303`). |
| Texturas | `clipes/cache/`, reaproveitadas no disco (`clipes/recursos.js:61-94`). |
| Renderização | Cache de fundo do placar e `WeakMap` para a aparência do autor; vivem dentro do filho (`clipes/placar.js:147-160`; `clipes/renderizador.js:117-135`). |
| Arquivos intermediários | Diretórios temporários `rec-*`, `ped-*`, `clipes-*`; há limpeza no caminho normal, mas falhas/encerramentos exigem revisão (`clipes.js:132,152-169,252-305`). |

Definindo **M** como partidas armazenadas, **K** como partidas do período, **A** como registros de jogadores no histórico e **J** como jogadores agregados:

- `salvar`: serializa e regrava o banco inteiro; custo cresce com os bytes de todo o histórico.
- `somar`: varre M partidas, ordena K por data e acumula os jogadores do período. A ordenação também determina o nick mais recente (`ranking.js:62-77`).
- `jogadoresVistos`: visita A registros, reconstrói mapas e ordena jogadores; é chamado novamente em cada autocomplete (`ranking.js:172-185`).
- `ranking`: filtra e ordena até J jogadores. A premiação repete isso para oito prêmios (`ranking.js:122-151`).
- Exclusão de mensagem: busca linear em M mesmo se a mensagem apagada for de outro canal (`bot.js:297-302`).

## 5. Dependências e ambiente

Versões abaixo são as faixas declaradas no repositório, não versões instaladas ou uma indicação de atualização.

| Dependência | Faixa | Uso e avaliação pendente |
|---|---|---|
| `discord.js` | `^14.16.3` | Cliente Gateway, interações, builders e webhooks no processo principal. Medir custo real de inicialização, eventos, caches e memória antes de escolher ajustes ou substituição. |
| `@napi-rs/canvas` | `^1.2.1` | Canvas nativo, imagens, texto e fonte nos clipes. Compatibilidade do binário com arquitetura/libc da VPS precisa ser validada. |
| `node-haxball` | `^2.3.1` | API de replay e renderizador importado de `examples/renderers/defaultRenderer.js`. Mudanças afetam imagem, leitura e emendas; `juntar.js` identifica campos do replay por heurística. |
| `ffmpeg-static` | `^5.2.0`, opcional | Fornece o caminho do FFmpeg. Sem o pacote, o código tenta `ffmpeg` do sistema; `gifs.ffmpeg` também permite caminho explícito (`clipes/gerar.js:47-50`). |
| `gifsicle` | `^7.0.1`, opcional | Otimização de GIF com perda; sem ele há caminho somente FFmpeg. Retirá-lo muda o fluxo de qualidade/tentativas e precisa de comparação. |

Também usa módulos nativos do Node, `fetch`, `FormData`/anexos do ecossistema Discord, fontes do sistema e recursos do HaxBall. Download e extração de texturas já usam `fetch` e `zlib`, sem pacote ZIP adicional.

Constatações do checkout no início do mapeamento, antes da instalação descrita na seção 11:

- Não há `bot-discord/package-lock.json` nem `bot-discord/node_modules`; os cinco pacotes acima não foram resolvidos pelo Node a partir desta pasta.
- `../package-lock.json` pertence ao manifesto da raiz, que declara `dotenv`, `haxball.js` e `node-datachannel`. Ele não fixa a árvore do bot Discord.
- São duas bibliotecas distintas: a sala usa `haxball.js` e o bot de mídia usa `node-haxball`. O propósito e a API precisam ser comparados antes de qualquer tentativa de unificação.
- O bot declara Node `>=18`. O lockfile da raiz registra `haxball.js@5.1.1` com engine `>=22.18.0`; o runtime compartilhado precisa atender aos dois projetos e aos pacotes efetivamente resolvidos.
- O Node local consultado foi `v22.23.3`, Linux x64. Isso não informa a arquitetura, o sistema ou o runtime da VPS Oracle.
- `package.json` oferece `start` e `testar-gif`; não há comando de suíte automatizada. Não foram instalados pacotes nem executado login no Discord nesta etapa.
- Não há configuração versionada de cgroups/systemd, contêiner ou ecosystem do PM2 nos arquivos levantados. O README sugere PM2, mas isso não comprova a configuração real da VPS.

A árvore transitiva, tamanho instalado, scripts de instalação e bibliotecas nativas ainda precisam ser auditados numa instalação controlada e reproduzível. Quantidade/tamanho de pacotes, memória residente e CPU são medidas diferentes: remover um pacote sem execução frequente pode reduzir instalação sem reduzir CPU em espera.

## 6. Prioridades para a futura otimização

As prioridades são hipóteses orientadas pelo código. A implementação permanece para uma próxima etapa.

| Prioridade | Evidência | Investigação proposta |
|---|---|---|
| P0 — CPU da mídia e regularidade da sala | `clipes.js:115-130`; `clipes/gerar.js:53-64,106-128,170-180` | Medir a árvore inteira de processos. Há prioridade baixa, mas não quota explícita de CPU ou limites de threads nos argumentos do FFmpeg. Prioridade muda a disputa por CPU; não reduz o trabalho total necessário. |
| P1 — Codificações repetidas | `clipes/gerar.js:106-128,170-180,238-246` | Avaliar produzir o MP4 final com menos etapas e reduzir tentativas de qualidade, preservando corte, imagem e limite de arquivo. Hoje um MP4 bem-sucedido normalmente exige ao menos duas codificações. |
| P1 — Trabalho fora do intervalo útil | `clipes/gerar.js:228-246` | No formato somente GIF, `ate` usa o maior fim entre GIF e vídeo. Com os padrões de gol, desenha até +7 s, embora o GIF corte em +3 s. Verificar eliminação desses frames excedentes. |
| P1 — Indexação e processos repetidos | `clipes/gerar.js:67-94,184-202,269-295`; `clipes.js:283-295` | Medir abertura/simulação, carregamento de texturas e junções repetidas. Avaliar reaproveitamento limitado de índices/recursos; um processo permanente também retém memória e exige tratamento de falhas. |
| P1 — Autocomplete e agregações | `bot.js:175-181`; `ranking.js:60-94,172-185` | Avaliar índices de jogadores, datas e mensagens; cache por revisão do banco e período. Invalidar ao importar, excluir, vincular/desvincular e ao mudar o período. |
| P2 — Persistência completa e síncrona | `bot.js:29-33,48`; `clipes.js:79-81` | Medir serialização e bloqueio do processo principal. Avaliar consolidação de gravações/importações e I/O assíncrono, mantendo atomicidade e recuperação. |
| P2 — Textos e overlays por frame | `clipes/placar.js:202-303`; `clipes/faixa.js:37-42,90-99,210-254` | Medir preparação de layout e métricas de texto repetidas. Já há cache do fundo do placar e da aparência do autor; expandir apenas onde o perfil justificar. |
| P2 — Cliente Discord e dependências | `bot.js:261-288`; `destinos.js:9-29`; `package.json` | Auditar transitivas, caches, eventos e registro de comandos na inicialização. Comparar alternativas somente com cenários equivalentes e evidência de ganho. |
| P3 — Ajustes pequenos | `bot.js:116-124`; `clipes.js:63-71` | Evitar a segunda agregação da premiação; avaliar índices para deduplicação/fila. A frequência e os limites atuais podem tornar o ganho pequeno. |

Reduzir qualidade ou quantidade de mídia é uma decisão funcional separada das melhorias que preservam a saída. O código já aceita MP4 em 720p/30 fps, desligar gols automáticos e escolher formatos. Em duração igual, 720p/30 representa cerca de 22% dos pixels por segundo de 1080p/60; isso é uma comparação geométrica, não uma previsão de redução de CPU. Nenhum desses parâmetros foi alterado.

O formato `gif+mp4`, GIFs e processamento durante a partida precisam entrar nos cenários de maior carga. Manter mídia com o mesmo nível de qualidade também deve fazer parte da comparação.

## 7. Pontos de correção que podem distorcer as medições

São achados estáticos, ainda sem reprodução de execução:

- **Limpeza de processos:** o timeout chama `filho.kill()`; não há encerramento explícito do grupo de processos FFmpeg/gifsicle. O handler de `exit` considera apenas código verdadeiro e não trata sinal; saída sem resultado pode deixar a promessa pendente após limpar o timer (`clipes.js:121-127`). Isso pode comprometer a fila e a interpretação dos testes de carga.
- **Falha registrada como concluída:** `proximo` registra o ID em `clipesFeitos` mesmo quando o processamento lança erro (`clipes.js:73-81`). Medir apenas a vazão pode esconder perda de clipes.
- **Fallback MP4 do GIF:** a renderização exclusiva de GIF usa altura 540; o fallback passa essa altura para `virarMp4`, cuja tabela só tem 720 e 1080 e ignora perfis acima da base. Nesse caminho não há perfil elegível (`clipes/gerar.js:29-36,170-180,187,241-246`).
- **Downloads sem prazo explícito:** downloads de anexos e súmulas não passam `AbortSignal`, enquanto o download de recursos usa timeout de 30 s (`clipes.js:87-98`; `bot.js:42`; `clipes/recursos.js:36-49`). Espera de rede deve ser medida separadamente de CPU.
- **Fila sem limite:** prioridade baixa ou quota pode aumentar o atraso e acumular itens se a produção da sala superar o processamento. O prazo atual de 30 minutos pode precisar ser reavaliado junto com a vazão, sem simplesmente mascarar lentidão.

## 8. Evidências dos testes existentes na VPS

Foram analisadas as três imagens em `testes_vps/`. O usuário esclareceu que os picos correspondem aos momentos de maior processamento. Os números abaixo são aproximações visuais dos gráficos, não dados brutos exportados.

| Cenário / imagem | CPU fora dos picos | CPU nos picos visíveis | Memória observada |
|---|---|---|---|
| [Apenas sala](testes_vps/apenas_sala.png) | Em torno de 1%, com oscilações | Até aproximadamente 8% | Próxima de 18%, estável |
| [Apenas bot Discord](testes_vps/apenas_bot_discord.png) | Próxima de 0-2% na maior parte dos trechos após processamento | Aproximadamente 95-100% nos trechos mais intensos | Estabiliza perto de 19%; picos perto de 29% |
| [Ambos rodando](testes_vps/ambos_rodando.png) | Próxima de 0-3% na maior parte do trecho após processamento | Trecho próximo de 100% | Aproximadamente 19-21% fora do pico; máximo perto de 30% |

As capturas já atendem à comparação inicial dos três cenários no nível global da instância. O consumo baixo fora dos picos desloca a prioridade inicial para o trabalho executado durante o processamento intenso. O bot Discord sozinho já apresenta picos próximos do teto mostrado no painel; os dois processos juntos também atingem esse patamar.

Limites da evidência:

- O painel mostra `Statistic Mean` e `Interval Auto`. As capturas não fornecem séries brutas ou resolução temporal explícita; não permitem calcular segundos de CPU por clipe nem reconstruir picos mais curtos.
- Os gráficos não separam processo principal, filho de renderização, FFmpeg e gifsicle. A atribuição à geração de mídia continua sendo uma hipótese sustentada pelo mapeamento; os picos, por si, não distinguem essas etapas de importação ou outras tarefas.
- Os testes têm janelas e datas diferentes, e a captura do Discord sozinho usa outro nome de instância. Shape, capacidade e carga equivalentes ainda precisam ser confirmados; não cabe subtrair os percentuais para obter o custo exato de cada bot.
- A CPU agregada próxima de 100% indica pouca folga durante essas amostras, mas não demonstra que houve atraso na sala. Isso exige observação dos ticks e da experiência em jogo durante os picos.
- A memória recua após o processamento e fica aproximadamente estável nas janelas exibidas. Isso não demonstra ausência de vazamento em execução prolongada.

**Próximo passo ajustado:** aproveitar as capturas como referência global e detalhar uma execução de maior processamento, com o replay/configuração registrados. Medir CPU e tempo por etapa da geração de mídia, incluindo os subprocessos, e observar a regularidade da sala em paralelo. Avaliar primeiro a dupla codificação do MP4, as tentativas de compressão e os frames excedentes já identificados na seção 6. Não é necessário repetir apenas a coleta das mesmas telas para começar essa investigação.

Limitar CPU/threads pode ajudar a reservar capacidade para a sala, mas isso precisa ser validado: também pode alongar a geração e acumular fila. O objetivo de reduzir consumo deve ser avaliado por segundos totais de CPU para uma saída equivalente, além do percentual de pico.

## 9. Roteiro de medição complementar antes de refatorar

1. Registrar shape Oracle, arquitetura, CPUs visíveis/quota real, memória, SO/libc, Node, FFmpeg, configuração de processos e recursos habilitados. Não equiparar automaticamente 1 OCPU a um número fixo de CPUs lógicas.
2. Preparar instalação isolada com versões resolvidas e árvore transitiva registradas. Usar cópias de replay, metadados e banco; não publicar mensagens nos benchmarks offline.
3. Usar as três capturas da seção 8 como referência global existente. Complementar com medição por processo e cenários equivalentes, separando custo de conexão/eventos do custo de mídia.
4. Medir importação incremental e completa; `/stats`, `/ranking`, `/premiacao` e autocomplete com históricos de tamanhos crescentes. Incluir exclusão de súmula e mudança de vínculo.
5. Medir o mesmo replay em MP4, GIF e ambos, com um e muitos lances; repetir para pedaços, emendas válidas/inválidas e recuperação de partes ausentes. Separar primeira execução com download de texturas e execução com cache.
6. Registrar CPU user/system acumulada e por clipe de todos os processos, duração, pico de memória, threads, I/O, tentativas de encoding, tamanho dos arquivos, atraso/vazão da fila e atraso do event loop. Observar também intervalos/atrasos do tick da sala.
7. Comparar primeiro com a mesma qualidade e conteúdo. Depois avaliar perfis reduzidos separadamente, incluindo efeitos na imagem, latência de publicação e estabilidade da fila.
8. Validar regressões: totais e rankings, empates, auths vinculadas, último nick, UTC-3 e virada de período, exclusão de súmulas, placar acumulado/troca de cores no intervalo, emendas e ausência de publicação duplicada.

O critério de sucesso precisa combinar redução de segundos de CPU por carga equivalente com regularidade da sala e entrega correta dos resultados. Não há porcentagem de economia comprovada nesta etapa.

## 10. Estado do mapeamento inicial

- Branch de trabalho: `refact/bot-discord`.
- Entrega desta etapa: este documento de mapeamento.
- Foram incorporadas as fotos dos testes existentes e a explicação do usuário sobre os picos. O refactor foi iniciado após autorização posterior; ver seção 11. Não houve deploy na VPS.
- Alterações locais que já existiam, incluindo o `.env` da raiz, foram preservadas; seu conteúdo não foi usado no levantamento.

## 11. Primeira etapa implementada: geração de mídia

### Mudanças

- **MP4 direto:** `clipes/gerar.js:112-138,253-268`. No modo somente MP4, renderiza diretamente em CRF 20, `veryfast`, resolução/fps configurados e `+faststart`. Se couber, dispensa o intermediário CRF 12 e a recodificação. Os bytes/tamanho podem diferir da codificação em duas etapas.
- **Fallback preservando a fonte:** se o MP4 direto exceder o limite, renderiza novamente em CRF 12 e segue a sequência de compressão anterior. Essa exceção pode consumir mais CPU que antes; a frequência dela precisa ser medida com replays reais. O modo `gif+mp4` continua usando uma base compartilhada.
- **Janela exclusiva de GIF:** `clipes/gerar.js:240-247`. Para apenas GIF, o fim da renderização passa a ser o fim de sua própria janela. Não desenha a cauda adicional configurada para vídeo.
- **Fallback de GIF funcional em 540p:** `clipes/gerar.js:180-192,266-268`. Quando o GIF não cabe, tenta MP4 na altura da base sem ampliar para 720p. Usa a mesma janela do GIF, que é a disponível na base.
- **Erros de processamento:** `clipes/gerar.js:54-67,112-138,276-280`. Rejeições do produtor de frames encerram o subprocesso e chegam ao tratamento do clipe; o leitor é liberado em `finally`, inclusive se a renderização falhar. A espera por `drain` também observa erros de escrita. O intermediário é removido em `finally`.

Nenhum parâmetro de qualidade, duração ou formato foi alterado no `config.example.json`. Esta etapa não aplica quota de CPU, limite de threads ou redução de resolução na execução do bot.

### Dependências

Foi gerado `package-lock.json` próprio, permitido pela exceção no `.gitignore` desta pasta. As faixas do manifesto foram mantidas; a primeira instalação resolveu `discord.js@14.28.1`, `@napi-rs/canvas@1.2.1`, `node-haxball@2.3.1`, `ffmpeg-static@5.3.0` e `gifsicle@7.0.1`. O lockfile contém 317 entradas de pacotes além da raiz, incluindo variantes/plataformas e transitivas opcionais; isso não corresponde a 317 bibliotecas carregadas pelo processo principal.

Canvas, renderizador e os dois binários carregaram no ambiente local Linux x64 / Node 22.23.3. Isso não valida os binários para a arquitetura da VPS. A instalação reproduzível passa a ser `npm ci` nesta pasta; configurações, banco e `node_modules` continuam ignorados pelo Git.

Nenhuma biblioteca foi substituída apenas pelo número de pacotes. A inspeção da dependência instalada mostrou que o inicializador de `node-haxball` carrega também sua infraestrutura de rede/WebRTC; avaliar um caminho dedicado a replay requer um estudo separado de compatibilidade. FFmpeg e gifsicle continuam opcionais conforme o manifesto existente.

### Validação

`npm test` executa 12 testes em `testes/midia.test.js`, sem novos pacotes de teste. Usa replay sintético válido gerado pela API, Canvas/renderizador reais, texturas locais e codecs reais. Observação de processos, condições de erro e verificação de tamanho são injetadas apenas no teste; não há acesso ao Discord.

Foram verificados MP4 720p/30 e 1080p/60, streaming `faststart`, contagem de frames, fim da gravação, GIF exclusivo, GIF+MP4, pedido `!gif` sem gifsicle, fallback de tamanho com base CRF 12, fallback MP4 540p, impossibilidade de caber no limite, erro de desenho, binário ausente e nenhuma codificação quando não há lance elegível. Os leitores e intermediários também são verificados. `node --check` e `git diff --check` passaram.

### Comparação local indicativa

Comparação com `HEAD` anterior às mudanças, em três pares sequenciais antes/depois, usando a mesma instalação e o apoio dos testes: replay sintético curto, sem 22 jogadores, MP4 720p/30 com janela de 2 s, texturas locais e uma thread de FFmpeg por execução. CPU medida com `/usr/bin/time`, incluindo o Node e os filhos aguardados. Não houve outro teste rodando em paralelo. Medianas:

| Medida | Antes | Depois |
|---|---:|---:|
| Chamadas ao FFmpeg por MP4 que cabe | 2 | 1 |
| Tempo do gerador | 876 ms | 487 ms |
| CPU user + system do processo e filhos | 1,99 s | 1,43 s |
| Tamanho do MP4 | 42.791 bytes | 44.041 bytes |

Essa amostra mostrou cerca de 28% menos segundos de CPU e 44% menos tempo do gerador, mantendo os parâmetros de resolução/fps/CRF. O cenário é sintético e curto, com textura simples e sem tráfego do Discord. Esses percentuais não são estimativas para a VPS, uma partida completa, 1080p/60 ou casos de arquivo grande. O pico de memória variou entre execuções e não sustenta uma conclusão de redução de memória.

### Próxima validação na VPS

Executar o mesmo replay representativo antes/depois, confirmar a arquitetura e registrar quantos MP4 cabem na primeira tentativa, CPU total, duração/fila e regularidade da sala. Os picos podem continuar chegando a 100% mesmo com menos trabalho total; esta etapa não impõe um teto de utilização. Agregações de ranking, persistência e redução da árvore de dependências permanecem nas próximas etapas do diagnóstico.
