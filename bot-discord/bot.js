// Bot de estatísticas da sala Real Soccer x11.
// Lê as súmulas que a sala manda para o canal (webhook), soma tudo e responde os comandos.
// Também faz os GIFs dos gols e dos !gif a partir das recs que a sala manda (clipes.js).
// Comandos:
//   /stats  /ranking  /premiacao            (todo mundo)
//   /vincular  /desvincular  /semvinculo  /importar   (só admin: permissão "Gerenciar servidor")
// Como rodar: veja o LEIA-ME.md.

const fs = require("fs");
const path = require("path");
const {
  Client, GatewayIntentBits, Partials, Events, SlashCommandBuilder, PermissionFlagsBits,
  EmbedBuilder, MessageFlags,
} = require("discord.js");
const E = require("./ranking");
const clipes = require("./clipes");
const { enviar, preenchido } = require("./destinos");

const config = JSON.parse(fs.readFileSync(path.join(__dirname, "config.json"), "utf8"));
const MIN_JOGOS = config.minJogos || 3;
const DIA = 24 * 3600 * 1000;

// ---------- Banco de dados (um arquivo JSON) ----------
const ARQUIVO = path.join(__dirname, "dados.json");
let db = { partidas: {}, vinculos: {}, ultimaPremiacao: null, cargoCom: [] };
if (fs.existsSync(ARQUIVO)) db = Object.assign(db, JSON.parse(fs.readFileSync(ARQUIVO, "utf8")));
const jaLidas = new Set(Object.values(db.partidas).map((m) => m.messageId));

function salvar() {
  const tmp = ARQUIVO + ".tmp";
  fs.writeFileSync(tmp, JSON.stringify(db));
  fs.renameSync(tmp, ARQUIVO);       // troca de uma vez: o arquivo nunca fica pela metade
}

// ---------- Ler as súmulas do canal ----------
async function lerMensagem(msg, reagir) {
  if (msg.channelId !== config.canalSumulas || !msg.webhookId || jaLidas.has(msg.id)) return false;
  if (config.webhookId && msg.webhookId !== config.webhookId) return false;   // só o webhook da sala
  const anexo = msg.attachments.find((a) => a.name === "partida.json");
  if (!anexo) return false;
  let m;
  try { m = await (await fetch(anexo.url)).json(); } catch (e) { console.warn("Súmula ilegível:", msg.id, e.message); return false; }
  if (!E.sumulaValida(m)) { console.warn("Arquivo não é uma súmula da sala:", msg.id); return false; }
  jaLidas.add(msg.id);
  if (db.partidas[m.id]) return false;
  m.messageId = msg.id;
  db.partidas[m.id] = m;
  salvar();
  if (reagir) msg.react("✅").catch(() => {});
  console.log(`Partida ${m.id} contada (${m.score.red} x ${m.score.blue}, ${m.players.length} jogadores)`);
  repassarSumula(msg);
  return true;
}

// Servidor central: a súmula chega num canal que só o bot vê e a mensagem dela (sem o partida.json) é
// repassada para o repassarSumulas (normalmente o webhook do canal de resultados do servidor principal).
// Só as das últimas 24 h: o /importar relê o canal inteiro e não pode repostar tudo de novo.
function repassarSumula(msg) {
  if (!preenchido(config.repassarSumulas) || Date.now() - msg.createdTimestamp > DIA) return;
  enviar(client, config.repassarSumulas, {
    content: msg.content || undefined, embeds: msg.embeds.map((e) => e.toJSON()), allowedMentions: { parse: [] },
  }).catch((e) => console.warn("Não consegui repassar a súmula:", e.message));
}

// Lê as mensagens antigas do canal (as que chegaram com o bot desligado).
// completo = false: para quando chega numa mensagem que já tinha sido lida.
async function importarHistorico(completo) {
  const canal = await client.channels.fetch(config.canalSumulas);
  let antes, novas = 0;
  for (;;) {
    const pagina = await canal.messages.fetch({ limit: 100, before: antes });
    if (!pagina.size) break;
    let conhecidas = 0;
    for (const msg of pagina.values()) {
      if (jaLidas.has(msg.id)) conhecidas++;
      else if (await lerMensagem(msg, false)) novas++;
    }
    if (conhecidas && !completo) break;
    antes = pagina.last().id;
  }
  return novas;
}

// ---------- Mostrar jogadores ----------
const quem = (t) => (t.discord ? `<@${t.discord}> (${t.nick})` : `**${t.nick}**`);
const COR = 0x2ECC71;

function embedRanking(categoria, nomePeriodo) {
  const faixa = E.periodo(nomePeriodo);
  const soma = E.somar(db, faixa);
  const c = E.CATEGORIAS[categoria];
  const lista = E.ranking(soma, categoria, MIN_JOGOS).slice(0, 10);
  const medalha = ["🥇", "🥈", "🥉"];
  const linhas = lista.map((t, i) => `${medalha[i] || `\`${i + 1}.\``} ${quem(t)} · ${c.texto(t)}`);
  return new EmbedBuilder().setColor(COR)
    .setTitle(`${c.nome} · ${faixa.nome}`)
    .setDescription(linhas.join("\n") || "Ninguém ainda nesse período.")
    .setFooter({ text: E.pl(soma.partidas.length, "partida", "partidas") + (c.aceita ? ` · mínimo de ${MIN_JOGOS} jogos` : "") });
}

function embedPremiacao(nomePeriodo) {
  const faixa = E.periodo(nomePeriodo);
  const soma = E.somar(db, faixa);
  const premios = E.premiacao(soma, MIN_JOGOS);
  const emb = new EmbedBuilder().setColor(0xF1C40F).setTitle(`🏆 Premiação · ${faixa.nome}`)
    .setFooter({ text: `${E.pl(soma.partidas.length, "partida", "partidas")} · nota média com mínimo de ${MIN_JOGOS} jogos` });
  if (!soma.partidas.length) return { emb: emb.setDescription("Nenhuma partida nesse período."), premios };
  emb.addFields(premios.map((p) => ({
    name: p.titulo + (p.sobre ? ` · ${p.sobre}` : ""),
    value: p.vencedores.length ? p.vencedores.map((t) => `${quem(t)} · ${p.texto(t)}`).join("\n").slice(0, 1024) : "—",
  })));
  return { emb, premios };
}

// ---------- Premiação automática toda segunda-feira ----------
async function premiacaoDaSemana() {
  if (!preenchido(config.canalPremiacao)) return;
  const chave = E.chaveDaSemana(Date.now() - 7 * DIA);
  if (db.ultimaPremiacao === chave) return;
  const { emb, premios } = embedPremiacao("semana-passada");
  db.ultimaPremiacao = chave;
  salvar();
  if (!E.somar(db, E.periodo("semana-passada")).partidas.length) return;
  await enviar(client, config.canalPremiacao, { content: "🏆 **Premiação da semana!**", embeds: [emb], allowedMentions: { parse: [] } });
  // Cargo de craque da semana: sai de quem tinha, vai para os vencedores (vinculados)
  if (config.cargoCraqueDaSemana) {
    const guild = await client.guilds.fetch(preenchido(config.servidorPublico) ? config.servidorPublico : config.servidor);
    const novos = premios[0].vencedores.filter((t) => t.discord).map((t) => t.discord);
    for (const id of db.cargoCom) {
      if (!novos.includes(id)) await guild.members.fetch(id).then((m) => m.roles.remove(config.cargoCraqueDaSemana)).catch(() => {});
    }
    for (const id of novos) await guild.members.fetch(id).then((m) => m.roles.add(config.cargoCraqueDaSemana)).catch((e) => console.warn("Cargo:", e.message));
    db.cargoCom = novos;
    salvar();
  }
}

// ---------- Comandos ----------
const opcaoPeriodo = (o, padrao) => o.setName("periodo").setDescription(`Período (padrão: ${E.PERIODOS[padrao].toLowerCase()})`)
  .addChoices(...Object.entries(E.PERIODOS).map(([value, name]) => ({ name, value })));

const comandos = [
  new SlashCommandBuilder().setName("stats").setDescription("Estatísticas de um jogador")
    .addUserOption((o) => o.setName("jogador").setDescription("Jogador do Discord (vazio = você)"))
    .addStringOption((o) => o.setName("nick").setDescription("Ou procure pelo nick do Haxball").setAutocomplete(true))
    .addStringOption((o) => opcaoPeriodo(o, "geral")),
  new SlashCommandBuilder().setName("ranking").setDescription("Top 10 de uma estatística")
    .addStringOption((o) => o.setName("categoria").setDescription("O que comparar").setRequired(true)
      .addChoices(...Object.entries(E.CATEGORIAS).map(([value, c]) => ({ name: c.nome, value }))))
    .addStringOption((o) => opcaoPeriodo(o, "geral")),
  new SlashCommandBuilder().setName("premiacao").setDescription("Os melhores do período")
    .addStringOption((o) => opcaoPeriodo(o, "semana")),
  new SlashCommandBuilder().setName("vincular").setDescription("Liga um jogador da sala a uma conta do Discord")
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild)
    .addUserOption((o) => o.setName("usuario").setDescription("Conta do Discord").setRequired(true))
    .addStringOption((o) => o.setName("jogador").setDescription("Nick na sala (escolha da lista)").setRequired(true).setAutocomplete(true)),
  new SlashCommandBuilder().setName("desvincular").setDescription("Desfaz um vínculo")
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild)
    .addStringOption((o) => o.setName("jogador").setDescription("Nick na sala").setRequired(true).setAutocomplete(true)),
  new SlashCommandBuilder().setName("semvinculo").setDescription("Jogadores da sala que ainda não foram vinculados")
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild),
  new SlashCommandBuilder().setName("importar").setDescription("Relê todas as súmulas do canal")
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild),
].map((c) => c.toJSON());

const ehAdmin = (i) => i.memberPermissions && i.memberPermissions.has(PermissionFlagsBits.ManageGuild);

function descreverAuth(v) {
  const outros = [...v.nicks.keys()].filter((n) => n !== v.nick);
  const dono = db.vinculos[v.auth];
  return `${v.nick} · ${E.pl(v.jogos, "jogo", "jogos")}` + (outros.length ? ` · também: ${outros.slice(0, 3).join(", ")}` : "") +
    (dono ? " · já vinculado" : "");
}

async function autocompletar(i) {
  const campo = i.options.getFocused(true);
  const busca = campo.value.toLowerCase();
  let vistos = E.jogadoresVistos(db);
  if (i.commandName === "desvincular") vistos = vistos.filter((v) => db.vinculos[v.auth]);
  const achados = vistos.filter((v) => [...v.nicks.keys()].some((n) => n.toLowerCase().includes(busca))).slice(0, 25);
  await i.respond(achados.map((v) => ({ name: descreverAuth(v).slice(0, 100), value: v.auth.slice(0, 100) })));
}

async function responder(i) {
  const cmd = i.commandName;
  if (["vincular", "desvincular", "semvinculo", "importar"].includes(cmd) && !ehAdmin(i)) {
    return i.reply({ content: "Só admin pode usar esse comando.", flags: MessageFlags.Ephemeral });
  }

  if (cmd === "stats") {
    const usuario = i.options.getUser("jogador"), auth = i.options.getString("nick");
    const nomePeriodo = i.options.getString("periodo") || "geral";
    const faixa = E.periodo(nomePeriodo);
    const soma = E.somar(db, faixa);
    let chave;
    if (auth) chave = db.vinculos[auth] ? "d:" + db.vinculos[auth] : "a:" + auth;
    else chave = "d:" + (usuario || i.user).id;
    const t = soma.jogadores.get(chave);
    if (!t) {
      const alvo = auth ? "esse jogador" : usuario ? `<@${usuario.id}>` : "você";
      const dica = !auth && !Object.values(db.vinculos).includes((usuario || i.user).id)
        ? " A conta ainda não foi vinculada a um jogador da sala: peça para um admin usar /vincular." : "";
      return i.reply({ content: `Nenhuma partida de ${alvo} em: ${faixa.nome.toLowerCase()}.${dica}`, allowedMentions: { parse: [] } });
    }
    const emb = new EmbedBuilder().setColor(COR).setTitle(`📊 ${t.nick} · ${faixa.nome}`).setDescription(E.ficha(t));
    if (t.discord) emb.setDescription(`<@${t.discord}>\n` + E.ficha(t));
    return i.reply({ embeds: [emb], allowedMentions: { parse: [] } });
  }

  if (cmd === "ranking") {
    return i.reply({ embeds: [embedRanking(i.options.getString("categoria"), i.options.getString("periodo") || "geral")],
      allowedMentions: { parse: [] } });
  }

  if (cmd === "premiacao") {
    return i.reply({ embeds: [embedPremiacao(i.options.getString("periodo") || "semana").emb], allowedMentions: { parse: [] } });
  }

  if (cmd === "vincular") {
    const usuario = i.options.getUser("usuario"), auth = i.options.getString("jogador");
    const v = E.jogadoresVistos(db).find((x) => x.auth === auth);
    if (!v) return i.reply({ content: "Escolha o jogador da lista que aparece enquanto você digita o nick.", flags: MessageFlags.Ephemeral });
    const antes = db.vinculos[auth];
    db.vinculos[auth] = usuario.id;
    salvar();
    const outros = Object.entries(db.vinculos).filter(([a, id]) => id === usuario.id && a !== auth).length;
    return i.reply({
      content: `✅ **${v.nick}** (${E.pl(v.jogos, "jogo", "jogos")}) agora é <@${usuario.id}>.` +
        (antes && antes !== usuario.id ? ` Antes estava com <@${antes}>.` : "") +
        (outros ? ` Essa conta já tinha ${outros} outro${outros > 1 ? "s" : ""} jogador${outros > 1 ? "es" : ""} da sala (outro PC/navegador): as estatísticas somam juntas.` : ""),
      flags: MessageFlags.Ephemeral, allowedMentions: { parse: [] },
    });
  }

  if (cmd === "desvincular") {
    const auth = i.options.getString("jogador");
    if (!db.vinculos[auth]) return i.reply({ content: "Esse jogador não está vinculado.", flags: MessageFlags.Ephemeral });
    const id = db.vinculos[auth];
    delete db.vinculos[auth];
    salvar();
    return i.reply({ content: `Vínculo com <@${id}> desfeito.`, flags: MessageFlags.Ephemeral, allowedMentions: { parse: [] } });
  }

  if (cmd === "semvinculo") {
    const lista = E.jogadoresVistos(db).filter((v) => !db.vinculos[v.auth]).sort((a, b) => b.jogos - a.jogos).slice(0, 30);
    const linhas = lista.map((v) => `• ${descreverAuth(v)}`);
    return i.reply({
      content: lista.length ? `**Ainda sem vínculo** (use /vincular):\n${linhas.join("\n")}`.slice(0, 2000) : "Todo mundo já está vinculado. 👌",
      flags: MessageFlags.Ephemeral,
    });
  }

  if (cmd === "importar") {
    await i.deferReply({ flags: MessageFlags.Ephemeral });
    const novas = await importarHistorico(true);
    return i.editReply(`Li o canal inteiro: ${novas} partida${novas === 1 ? "" : "s"} nova${novas === 1 ? "" : "s"}. Total: ${Object.keys(db.partidas).length}.`);
  }
}

// ---------- Ligar o bot ----------
const client = new Client({
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent],
  partials: [Partials.Message, Partials.Channel],
});

client.once(Events.ClientReady, async () => {
  console.log(`Bot ligado como ${client.user.tag}`);
  // GIFs primeiro: funcionam mesmo sem as estatísticas
  if (clipes.iniciar(client, config, db, salvar)) console.log("GIFs dos lances: ligados.");
  else console.log("GIFs dos lances: desligados (preencha canalGols ou canalGifs, e canalReplays, no config.json).");
  // Comandos no servidor central e, se tiver, no principal (lá o bot pode ficar sem permissão nenhuma:
  // os comandos funcionam assim mesmo)
  for (const id of [config.servidor, config.servidorPublico].filter(preenchido)) {
    try {
      const guild = await client.guilds.fetch(id);
      await guild.commands.set(comandos);
    } catch (e) { console.warn(`Não consegui registrar os comandos no servidor ${id} (o bot está nele?):`, e.message); }
  }
  if (!config.canalSumulas || /^ID_/.test(config.canalSumulas)) {
    console.log("Estatísticas: desligadas (sem canalSumulas no config.json).");
    return;
  }
  try {
    const novas = await importarHistorico(false);
    console.log(`${novas} partida(s) que chegaram com o bot desligado foram contadas. Total: ${Object.keys(db.partidas).length}.`);
  } catch (e) { console.warn("Não consegui ler o canal das súmulas:", e.message); }
  await premiacaoDaSemana().catch((e) => console.warn("Premiação:", e.message));
  setInterval(() => premiacaoDaSemana().catch((e) => console.warn("Premiação:", e.message)), 3600 * 1000);
});

client.on(Events.MessageCreate, (msg) => {
  lerMensagem(msg, true).catch((e) => console.warn(e));
  clipes.mensagem(msg);
});

// Apagou a súmula no canal = a partida deixa de contar
client.on(Events.MessageDelete, (msg) => {
  const m = Object.values(db.partidas).find((x) => x.messageId === msg.id);
  if (!m) return;
  delete db.partidas[m.id];
  jaLidas.delete(msg.id);
  salvar();
  console.log(`Partida ${m.id} removida (mensagem apagada).`);
});

client.on(Events.InteractionCreate, async (i) => {
  try {
    if (i.isAutocomplete()) return await autocompletar(i);
    if (i.isChatInputCommand()) return await responder(i);
  } catch (e) {
    console.error(e);
    const r = { content: "Deu erro nesse comando: " + e.message, flags: MessageFlags.Ephemeral };
    if (i.isRepliable()) (i.deferred || i.replied ? i.followUp(r) : i.reply(r)).catch(() => {});
  }
});

client.login(config.token);
