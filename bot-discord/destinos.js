// Onde o bot posta. Cada destino do config.json pode ser:
//  - o ID de um canal (o bot precisa estar no servidor e poder mandar mensagem nesse canal), ou
//  - o link de um webhook (https://discord.com/api/webhooks/...): o bot posta por ele SEM estar no servidor.
//    É o jeito de postar no servidor principal sem dar permissão nenhuma ao bot lá.
const { WebhookClient } = require("discord.js");

const ehWebhook = (v) => /^https:\/\/(?:\w+\.)?discord(?:app)?\.com\/api\/(?:v\d+\/)?webhooks\/\d+\/[\w-]+/.test(String(v || "").trim());
const preenchido = (v) => !!v && !/^ID_|^LINK_/.test(String(v));
const webhooks = new Map();       // link -> WebhookClient
const servidorDo = new Map();     // link -> ID do servidor do webhook (para montar o link da mensagem)

// Manda payload ({ content, embeds, files, allowedMentions }) para o destino.
// Devolve { url } da mensagem postada (url pode ser null se não deu para saber).
async function enviar(client, destino, payload) {
  destino = String(destino).trim();
  if (ehWebhook(destino)) {
    let w = webhooks.get(destino);
    if (!w) { w = new WebhookClient({ url: destino }); webhooks.set(destino, w); }
    // Aparece com o nome e a foto do bot
    const m = await w.send({ ...payload, username: client.user.username, avatarURL: client.user.displayAvatarURL() });
    if (!servidorDo.has(destino)) {
      const g = await fetch(destino).then((r) => r.json()).then((j) => j.guild_id || null).catch(() => null);
      servidorDo.set(destino, g);
    }
    const g = servidorDo.get(destino);
    return { url: g ? `https://discord.com/channels/${g}/${m.channel_id}/${m.id}` : null };
  }
  const canal = await client.channels.fetch(destino);
  const m = await canal.send(payload);
  return { url: m.url };
}

module.exports = { enviar, ehWebhook, preenchido };
