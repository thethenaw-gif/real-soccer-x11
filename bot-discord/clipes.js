// Vídeos e GIFs dos lances, feitos a partir da própria rec, com o desenho do HaxBall.
// Quem desenha é clipes/gerar.js, num processo separado (assim os comandos do bot não travam).
//
// Dois jeitos de a sala mandar a rec (o bot aceita os dois):
//  - Pedaços (canalPedacos, opcional): uns segundos depois de cada gol a sala manda o pedaço da rec
//    até ali. O bot faz o vídeo do gol na hora. No fim da partida chega o último pedaço: o bot junta todos,
//    posta o replay completo no canal de replays e faz os !gif.
//  - Rec inteira (canalReplays): a sala manda o replay no fim da partida e o bot faz tudo de uma vez.
const fs = require("fs");
const os = require("os");
const path = require("path");
const { fork } = require("child_process");
const { EmbedBuilder } = require("discord.js");
const { enviar, preenchido } = require("./destinos");

const RED = 1, BLUE = 2;
const COR = { [RED]: 0xE56E56, [BLUE]: 0x5689E5 };
const TAG = { [RED]: "🔴", [BLUE]: "🔵" };
const TEMPO_MAX = 30 * 60 * 1000;           // uma rec não pode levar mais que isso para virar vídeos (folga para partidas com muitos gols)
const PASTA_PEDACOS = path.join(__dirname, "pedacos");   // pedaços das partidas em andamento (apagados quando a partida acaba)
const MAX_ARQUIVO = 9.5 * 1024 * 1024;

let client, config, db, salvar;
const fila = [];
let trabalhando = false, atual = null;

const cfgGifs = () => config.gifs || {};
const limpar = (s) => String(s ?? "").replace(/[*_`~|\\]/g, "").slice(0, 80);
const vazio = (v) => !v || /^ID_/.test(v);
const espera = (ms) => new Promise((ok) => setTimeout(ok, ms));

function iniciar(c, cfg, banco, salvarBanco) {
  client = c; config = cfg; db = banco; salvar = salvarBanco;
  db.clipesFeitos = db.clipesFeitos || [];
  db.partidasFechadas = db.partidasFechadas || [];
  if (vazio(config.canalReplays)) config.canalReplays = "";
  if (vazio(config.canalPedacos)) config.canalPedacos = "";
  if (vazio(config.canalGifs)) config.canalGifs = "";
  if (vazio(config.canalGols)) config.canalGols = "";
  if ((!config.canalGifs && !config.canalGols) || (!config.canalReplays && !config.canalPedacos)) { config.canalReplays = config.canalPedacos = ""; return false; }
  limparPedacosVelhos();
  // O que chegou com o bot desligado (últimas 24 h), na ordem em que chegou
  for (const canalId of [config.canalPedacos, config.canalReplays].filter(Boolean)) {
    client.channels.fetch(canalId).then((canal) => canal.messages.fetch({ limit: canalId === config.canalPedacos ? 100 : 20 })).then((msgs) => {
      const dia = Date.now() - 24 * 3600 * 1000;
      [...msgs.values()].reverse().filter((m) => m.createdTimestamp > dia).forEach((m) => mensagem(m));
    }).catch((e) => console.warn("[clipes] Não consegui ler o canal", canalId + ":", e.message));
  }
  return true;
}

// Chamado a cada mensagem nova no servidor
function mensagem(msg) {
  if (!msg.webhookId || !msg.attachments.some((a) => a.name.endsWith(".hbr2"))) return;
  let tipo = null;
  if (config.canalPedacos && msg.channelId === config.canalPedacos) {
    if (config.webhookPedacos && msg.webhookId !== config.webhookPedacos) return;
    tipo = "pedaco";
  } else if (config.canalReplays && msg.channelId === config.canalReplays) {
    if (config.webhookReplays && msg.webhookId !== config.webhookReplays) return;      // só o webhook da sala
    tipo = "rec";
  } else return;
  if (db.clipesFeitos.includes(msg.id) || atual === msg.id || fila.some((f) => f.msg.id === msg.id)) return;
  fila.push({ tipo, msg });
  proximo();
}

async function proximo() {
  if (trabalhando || !fila.length) return;
  trabalhando = true;
  const { tipo, msg } = fila.shift();
  atual = msg.id;
  try {
    if (tipo === "pedaco") await processarPedaco(msg);
    else await processarRec(msg);
  } catch (e) {
    console.warn("[clipes] Erro na mensagem", msg.id, e.message);
  }
  db.clipesFeitos.push(msg.id);
  if (db.clipesFeitos.length > 500) db.clipesFeitos.splice(0, db.clipesFeitos.length - 500);
  salvar();
  trabalhando = false;
  atual = null;
  proximo();
}

async function baixar(url, destino) {
  let erro;
  for (let i = 0; i < 3; i++) {
    try {
      const r = await fetch(url);
      if (!r.ok) throw new Error(`download respondeu ${r.status}`);
      fs.writeFileSync(destino, Buffer.from(await r.arrayBuffer()));
      return;
    } catch (e) { erro = e; await espera(2000); }
  }
  throw erro;
}

async function lerLances(msg, pasta) {
  const anexo = msg.attachments.find((a) => a.name === "lances.json");
  if (!anexo) return null;
  const arq = path.join(pasta, "lances-" + msg.id + ".json");
  await baixar(anexo.url, arq);
  let lances = null;
  try { lances = JSON.parse(fs.readFileSync(arq, "utf8")); } catch (e) { lances = null; }
  fs.rmSync(arq, { force: true });
  if (!lances || lances.tipo !== "lances-x11" || !Array.isArray(lances.lances)) return null;
  lances.lances.forEach((l, i) => { l.indice = i; });    // número de cada lance na partida (para não repetir)
  return lances;
}

// Roda o gerador num processo separado. dados: { rec, lances } (rec inteira) ou { pecas, ... } (pedaços).
// aoFicarPronto (opcional): chamado com cada lance assim que o gerador termina ele
function gerar(dados, aoFicarPronto) {
  return new Promise((ok, falha) => {
    const filho = fork(path.join(__dirname, "clipes", "gerar.js"), [], { stdio: ["ignore", "inherit", "inherit", "ipc"] });
    // Prioridade mínima (ele e o ffmpeg): a sala do HaxBall na mesma VPS sempre passa na frente.
    // O vídeo só demora um pouco mais se a VPS estiver ocupada.
    try { os.setPriority(filho.pid, 19); } catch (e) { /* sistema não deixou: segue normal */ }
    const prazo = setTimeout(() => { filho.kill(); falha(new Error("demorou demais")); }, TEMPO_MAX);
    filho.on("message", (r) => {
      if (r.clipe) { if (aoFicarPronto) aoFicarPronto(r.clipe); return; }
      clearTimeout(prazo);
      r.ok ? ok(r) : falha(new Error(r.erro));
    });
    filho.once("exit", (c) => { clearTimeout(prazo); if (c) falha(new Error("o gerador parou (código " + c + ")")); });
    filho.send({ ...dados, config: cfgGifs() });
  });
}

const apagarPastas = (r) => r && [r.pasta, ...(r.pastas || [])].filter(Boolean).forEach((p) => fs.rmSync(p, { recursive: true, force: true }));

// Posta um lance pronto: gols no canalGols (se tiver), !gif no canalGifs (ID de canal ou link de webhook).
// Devolve true se postou.
async function postarUm(c, partida) {
  if (c.erro && !c.video && !c.gif) { console.warn("[clipes] Lance pulado:", c.erro); return false; }
  try {
    await postar(c, partida);
    return true;
  } catch (e) { console.warn("[clipes] Não consegui postar:", e.message); return false; }
}

// Posta os lances prontos. Devolve os índices dos que foram postados.
async function postarLances(clipes, partida) {
  const postados = [];
  for (const c of clipes) if (await postarUm(c, partida)) postados.push(c.indice);
  return postados;
}

// ---------- Rec inteira (do jeito antigo) ----------
async function processarRec(msg) {
  const pasta = fs.mkdtempSync(path.join(os.tmpdir(), "rec-"));
  let resultado = null, postando = Promise.resolve();
  try {
    const anexo = msg.attachments.find((a) => a.name.endsWith(".hbr2"));
    const rec = path.join(pasta, "partida.hbr2");
    await baixar(anexo.url, rec);
    const lances = await lerLances(msg, pasta);
    const link = await repassarReplay(msg, rec, anexo.name);
    const inicio = Date.now();
    // Cada lance é postado assim que fica pronto, em ordem, enquanto o gerador já faz o próximo
    resultado = await gerar({ rec, lances }, (c) => { postando = postando.then(() => postarUm(c, link ? `[Replay completo](${link})` : "")); });
    const ok = resultado.clipes.filter((c) => c.gif || c.video);
    console.log(`[clipes] Rec ${msg.id}: ${ok.length}/${resultado.clipes.length} lance(s) em ${Math.round((Date.now() - inicio) / 1000)} s`);
  } finally {
    await postando.catch(() => {});            // termina de postar antes de apagar os arquivos
    fs.rmSync(pasta, { recursive: true, force: true });
    apagarPastas(resultado);
  }
}

// Servidor central: o replay chega num canal que só o bot vê e é repassado (com o card da sala) para o
// repassarReplays (normalmente o webhook do canal de replays do servidor principal).
// Devolve o link do replay que os jogadores conseguem abrir (ou "" se não tiver).
async function repassarReplay(msg, rec, nome) {
  if (!preenchido(config.repassarReplays)) return mesmoServidor(config.canalGols || config.canalGifs) ? msg.url : "";
  try {
    const r = await enviar(client, config.repassarReplays, {
      content: msg.content || undefined, embeds: msg.embeds.map((e) => e.toJSON()),
      files: [{ attachment: rec, name: nome }], allowedMentions: { parse: [] },
    });
    return r.url || "";
  } catch (e) { console.warn("[clipes] Não consegui repassar o replay:", e.message); return ""; }
}
// O link de uma mensagem do canal de replays só abre para quem está no mesmo servidor
const mesmoServidor = (destino) => !/^https:/.test(String(destino || ""));

// ---------- Pedaços ----------
const pastaDa = (partida) => path.join(PASTA_PEDACOS, partida);
const lerJson = (arq, padrao) => { try { return JSON.parse(fs.readFileSync(arq, "utf8")); } catch (e) { return padrao; } };

function limparPedacosVelhos() {
  if (!fs.existsSync(PASTA_PEDACOS)) return;
  const limite = Date.now() - 3 * 24 * 3600 * 1000;
  for (const nome of fs.readdirSync(PASTA_PEDACOS)) {
    const p = path.join(PASTA_PEDACOS, nome);
    try { if (fs.statSync(p).mtimeMs < limite) fs.rmSync(p, { recursive: true, force: true }); } catch (e) { /* segue */ }
  }
}

// Baixa e guarda um pedaço (o .hbr2 e o que a sala mandou junto)
async function guardarPedaco(msg, info) {
  const pasta = pastaDa(info.partida);
  fs.mkdirSync(pasta, { recursive: true });
  const anexo = msg.attachments.find((a) => a.name.endsWith(".hbr2"));
  await baixar(anexo.url, path.join(pasta, info.pedaco + ".hbr2"));
  fs.writeFileSync(path.join(pasta, info.pedaco + ".json"), JSON.stringify({ jogoInicial: info.jogoInicial || 1, msg: msg.id }));
}

// Pedaços que faltam no disco (o bot estava desligado e a pasta sumiu, ou chegaram fora de ordem): procura no canal
async function buscarPedacos(partida, faltando) {
  const canal = await client.channels.fetch(config.canalPedacos);
  let antes;
  for (let pagina = 0; pagina < 5 && faltando.size; pagina++) {
    const msgs = await canal.messages.fetch({ limit: 100, before: antes });
    if (!msgs.size) break;
    for (const m of msgs.values()) {
      const a = m.attachments.find((x) => x.name.startsWith(`pedaco-${partida}-`) && x.name.endsWith(".hbr2"));
      if (!a) continue;
      const n = Number(a.name.slice(`pedaco-${partida}-`.length, -5));
      if (!faltando.has(n)) continue;
      const pasta = fs.mkdtempSync(path.join(os.tmpdir(), "ped-"));
      try {
        const info = await lerLances(m, pasta);
        if (info && info.partida === partida && info.pedaco === n) { await guardarPedaco(m, info); faltando.delete(n); }
      } finally { fs.rmSync(pasta, { recursive: true, force: true }); }
    }
    antes = msgs.last().id;
  }
}

// Os pedaços 0..ate que estão no disco, em ordem, e os que faltam
async function pedacosAte(partida, ate, procurar) {
  const pasta = pastaDa(partida);
  const faltando = () => new Set([...Array(ate + 1).keys()].filter((n) => !fs.existsSync(path.join(pasta, n + ".hbr2"))));
  if (procurar && faltando().size) {
    // O último pedaço pode chegar antes do anterior (são enviados um atrás do outro): espera um pouco e procura no canal
    for (let i = 0; i < 3 && faltando().size; i++) await espera(10000);
    if (faltando().size) await buscarPedacos(partida, faltando()).catch((e) => console.warn("[clipes] Procurando pedaços:", e.message));
  }
  const falta = faltando();
  const pecas = [];
  for (let n = 0; n <= ate; n++) {
    if (falta.has(n)) continue;
    const info = lerJson(path.join(pasta, n + ".json"), {});
    pecas.push({ n, arq: path.join(pasta, n + ".hbr2"), jogoInicial: info.jogoInicial || 1 });
  }
  return { pecas, falta };
}

async function processarPedaco(msg) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "ped-"));
  let info;
  try { info = await lerLances(msg, tmp); } finally { fs.rmSync(tmp, { recursive: true, force: true }); }
  if (!info || !(info.versao >= 2) || !/^[\w-]{1,40}$/.test(String(info.partida)) || !Number.isInteger(info.pedaco) || info.pedaco < 0 || info.pedaco > 999) {
    return console.warn("[clipes] Mensagem no canal de pedaços sem um lances.json válido:", msg.id);
  }
  if (db.partidasFechadas.includes(info.partida)) return;      // pedaço atrasado de uma partida que já acabou
  await guardarPedaco(msg, info);
  const pasta = pastaDa(info.partida);
  const arqEstado = path.join(pasta, "estado.json");
  const estado = lerJson(arqEstado, { feitos: [] });
  const inicio = Date.now();
  const resultados = [];
  try {
    if (!info.final) {
      // Gol(s) novo(s): o vídeo sai agora. Usa este pedaço e o anterior (para o "antes" do lance não ficar cortado).
      // O que não sair agora (faltou pedaço, deu erro) é feito de novo no fim da partida.
      const fazer = info.lances.filter((l) => l.tipo === "gol" && !estado.feitos.includes(l.indice));
      if (!fazer.length || cfgGifs().golsAutomaticos === false) return;
      const { pecas } = await pedacosAte(info.partida, info.pedaco, false);
      const usar = pecas.filter((p) => p.n >= info.pedaco - 1);
      const r = await gerar({ pecas: usar, lances: fazer, gifAntes: info.gifAntes, juntarEm: null });
      resultados.push(r);
      const campo = config.canalReplays ? `Replay completo no fim da partida em <#${config.canalReplays}>` : "";
      estado.feitos.push(...await postarLances(r.clipes, campo));
      fs.writeFileSync(arqEstado, JSON.stringify(estado));
      console.log(`[clipes] Partida ${info.partida}, pedaço ${info.pedaco}: ${r.clipes.filter((c) => c.video || c.gif).length} gol(s) em ${Math.round((Date.now() - inicio) / 1000)} s`);
      return;
    }

    // Fim da partida: junta tudo, posta o replay e faz o que faltou (os !gif e algum gol que não saiu)
    const { pecas, falta } = await pedacosAte(info.partida, info.pedaco, true);
    const junto = path.join(pasta, "partida.hbr2");
    const r1 = falta.size ? { juntou: false, motivo: "faltam pedaços" } : await gerar({ pecas, lances: [], juntarEm: junto });
    const inteiro = r1.juntou && fs.existsSync(junto);
    if (!inteiro) console.warn(`[clipes] Partida ${info.partida}: replay em partes (${r1.motivo}${falta.size ? ": " + [...falta].join(", ") : ""}).`);
    const msgReplay = await postarReplay(info, inteiro ? junto : null, pecas, falta).catch((e) => {
      console.warn("[clipes] Não consegui postar o replay:", e.message); return null;
    });
    const fazer = info.lances.filter((l) => !estado.feitos.includes(l.indice));
    if (fazer.length) {
      const r = await gerar({ pecas: inteiro ? [{ arq: junto, jogoInicial: pecas[0].jogoInicial }] : pecas,
        lances: fazer, gifAntes: info.gifAntes, juntarEm: null });
      resultados.push(r);
      await postarLances(r.clipes, msgReplay ? `[Replay completo](${msgReplay.url})` : "");
    }
    console.log(`[clipes] Partida ${info.partida} acabou: replay ${msgReplay ? "postado" : "NÃO postado"}${inteiro ? "" : " (em partes)"}, ` +
      `${fazer.length} lance(s) no fim, em ${Math.round((Date.now() - inicio) / 1000)} s`);
    db.partidasFechadas.push(info.partida);
    if (db.partidasFechadas.length > 200) db.partidasFechadas.splice(0, db.partidasFechadas.length - 200);
    fs.rmSync(pasta, { recursive: true, force: true });
  } finally {
    resultados.forEach(apagarPastas);
  }
}

// O replay completo no canal de replays, com o card que a sala mandou
async function postarReplay(info, junto, pecas, falta) {
  const destino = preenchido(config.repassarReplays) ? config.repassarReplays : config.canalReplays;
  if (!destino) return null;
  const cartao = info.cartao && typeof info.cartao === "object" ? { ...info.cartao } : { title: "🎥 Replay da partida", color: 0x8E8E93 };
  cartao.fields = Array.isArray(cartao.fields) ? cartao.fields.slice(0, 5) : [];
  const dia = new Date().toISOString().slice(0, 16).replace(/[-:T]/g, "");
  const arquivos = [];
  if (junto && fs.statSync(junto).size <= MAX_ARQUIVO) {
    arquivos.push({ attachment: junto, name: `replay-${dia}.hbr2` });
  } else if (junto) {
    cartao.fields.push({ name: "Arquivo", value: "O replay passou de 10 MB e não coube no Discord." });
  } else {
    // Não deu para juntar: manda os pedaços (cada um abre sozinho no HaxBall, em ordem)
    let total = 0;
    for (const p of pecas.slice(0, 10)) {
      total += fs.statSync(p.arq).size;
      if (total > MAX_ARQUIVO) break;
      arquivos.push({ attachment: p.arq, name: `replay-${dia}-parte${p.n + 1}.hbr2` });
    }
    cartao.fields.push({ name: "⚠️ Replay em partes", value: "Não consegui juntar a gravação num arquivo só. Abra as partes em ordem." +
      (falta.size ? ` Faltaram as partes ${[...falta].map((n) => n + 1).join(", ")}.` : "") });
  }
  return enviar(client, destino, { embeds: [cartao], files: arquivos, allowedMentions: { parse: [] } });
}

// O card de cada lance. partida: o texto do campo "Partida" (link do replay), ou "" para não ter o campo
async function postar(c, partida) {
  // O gerador só faz o que é para postar (gol: MP4; !gif: GIF; ver formatoGol/formatoGif no config.json)
  const embed = new EmbedBuilder().setTimestamp(new Date());
  const placar = c.placar ? `🔴 **Red ${limpar(c.placar)} Blue** 🔵` : "";
  const quando = c.quando ? ` · \`${c.quando}\`` : "";
  if (c.tipo === "gol") {
    const titulo = !c.autor ? `⚽ GOL do ${c.time === BLUE ? "Blue" : "Red"}!`
      : c.contra ? `⚽ Gol contra de ${limpar(c.autor)}` : `⚽ GOL de ${limpar(c.autor)}!`;
    embed.setTitle(`${TAG[c.time] || ""} ${titulo}`.trim()).setColor(COR[c.time] || 0x8E8E93);
    const linhas = [placar + quando];
    if (c.assist) linhas.push(`🅰️ Assistência: ${limpar(c.assist)}`);
    embed.setDescription(linhas.filter(Boolean).join("\n") || "Gol!");
  } else {
    embed.setTitle(`🎬 Lance pedido por ${limpar(c.por) || "alguém"}`).setColor(0xFFD60A);
    embed.setDescription((placar + quando) || "Lance da partida");
  }
  if (partida) embed.addFields({ name: "Partida", value: partida, inline: true });
  const arquivos = [];
  if (c.gif) { arquivos.push({ attachment: c.gif, name: "lance.gif" }); embed.setImage("attachment://lance.gif"); }
  if (c.video) arquivos.push({ attachment: c.video, name: "lance.mp4" });
  if (!arquivos.length) return;
  const destino = c.tipo === "gol" ? config.canalGols || config.canalGifs : config.canalGifs || config.canalGols;
  await enviar(client, destino, { embeds: [embed], files: arquivos, allowedMentions: { parse: [] } });
}

module.exports = { iniciar, mensagem };
