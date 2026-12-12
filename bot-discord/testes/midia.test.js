const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const Module = require("node:module");
const { spawn, spawnSync } = require("node:child_process");
const { test } = require("node:test");
const { createCanvas } = require("@napi-rs/canvas");
const R = require("../clipes/renderizador");

let ffmpeg;
try { ffmpeg = require("ffmpeg-static"); } catch { /* usa o binário do sistema */ }
ffmpeg ||= "ffmpeg";

// Replay válido e determinístico, sem servidor, rede ou tempo de espera real.
function replay() {
  const sala = R.API.Room.sandbox({}, { requestAnimationFrame: () => 0, cancelAnimationFrame: () => {} });
  try {
    sala.setSimulationSpeed(0);
    sala.setCurrentStadium(R.API.Utils.getDefaultStadiums()[0], 0);
    sala.startGame(0);
    sala.startRecording();
    const dados = R.API.Replay.readAll(sala.stopRecording());
    // As propriedades enumeráveis são os campos serializados da biblioteca.
    const total = Object.keys(dados).find((k) => typeof dados[k] === "number" && dados[k] !== 3);
    assert.ok(total);
    dados[total] = 180;
    const bytes = R.API.Replay.writeAll(dados);
    assert.equal(R.API.Replay.readAll(bytes).totalFrames, 180);
    return bytes;
  } finally {
    sala.destroy();
  }
}

const bytes = replay();
const lances = (tipo = "gol") => ({
  tipo: "lances-x11", gifAntes: 0.1,
  lances: [{ tipo, jogo: 1, tempo: 0, time: 1, autor: "Teste", placar: "1 x 0", indice: 7 }],
});
const config = {
  ffmpeg, alturaVideo: 720, fpsVideo: 30,
  segundosAntesDoGol: 0.1, segundosDepoisDoGol: 0.2,
  videoSegundosAntesDoGol: 0.1, videoSegundosDepoisDoGol: 0.4,
};

function ambiente(t, opcoes = {}) {
  const pasta = fs.mkdtempSync(path.join(os.tmpdir(), "teste-midia-"));
  t.after(() => fs.rmSync(pasta, { recursive: true, force: true }));
  const textura = path.join(pasta, "textura.png");
  const canvas = createCanvas(8, 8);
  canvas.getContext("2d").fillRect(0, 0, 8, 8);
  fs.writeFileSync(textura, canvas.toBuffer("image/png"));
  const processos = [], leitores = [], filhos = [];
  let consultasVideo = 0;
  const arquivo = path.resolve(__dirname, "../clipes/gerar.js");
  const mod = new Module(arquivo, module);
  mod.filename = arquivo;
  mod.paths = Module._nodeModulePaths(path.dirname(arquivo));
  const carregar = mod.require.bind(mod);
  // Mantém replay, Canvas e codecs reais. Injeta apenas texturas locais,
  // observação do trabalho executado e condições de falha/tamanho.
  mod.require = (nome) => {
    if (nome === "./recursos") return {
      garantirTexturas: async () => Object.fromEntries(["grass", "concrete", "concrete2", "typing"].map((n) => [n, textura])),
    };
    if (nome === "./renderizador") return {
      ...R,
      abrir: (...args) => {
        const r = R.abrir(...args);
        const estado = { largura: args[1].largura, frames: [], fechado: false };
        leitores.push(estado);
        const desenhar = r.desenhar, irPara = r.irPara, fechar = r.fechar;
        let frame;
        r.irPara = (f) => { frame = f; return irPara(f); };
        r.desenhar = (...a) => {
          estado.frames.push(frame);
          if (opcoes.falharDesenho && frame >= 2) throw new Error("falha de desenho simulada");
          return desenhar(...a);
        };
        r.fechar = () => { estado.fechado = true; return fechar(); };
        return r;
      },
    };
    if (nome === "fs") return {
      ...fs,
      existsSync: (p) => opcoes.semGifsicle && String(p).includes("gifsicle") ? false : fs.existsSync(p),
      statSync: (p, ...args) => {
        const stat = fs.statSync(p, ...args);
        if (String(p).endsWith(".gif") && opcoes.gifGrande) return { ...stat, size: Infinity };
        if (/lance-\d+\.mp4$/.test(p)) {
          consultasVideo++;
          if (opcoes.todosVideosGrandes || (opcoes.primeiroVideoGrande && consultasVideo === 1)) return { ...stat, size: Infinity };
        }
        return stat;
      },
    };
    if (nome === "child_process") return {
      spawn: (programa, args, options) => {
        processos.push({ programa, args });
        // Só limita as threads nos testes para que a suíte seja leve em CI.
        const parametros = programa === ffmpeg
          ? ["-filter_threads", "1", "-filter_complex_threads", "1", ...args.slice(0, -1), "-threads", "1", args.at(-1)]
          : args;
        const filho = spawn(programa, parametros, options);
        filhos.push(new Promise((ok) => filho.once("close", ok)));
        return filho;
      },
    };
    return carregar(nome);
  };
  mod._compile(fs.readFileSync(arquivo, "utf8"), arquivo);
  async function gerar(cfg = {}, pedidos = lances(), aoFicarPronto) {
    const r = await mod.exports.gerarClipes(bytes, pedidos, { ...config, ...cfg }, aoFicarPronto);
    t.after(() => fs.rmSync(r.pasta, { recursive: true, force: true }));
    await Promise.all(filhos);
    assert.ok(leitores.every((l) => l.fechado), "todos os leitores devem ser liberados");
    assert.ok(fs.readdirSync(r.pasta).every((n) => !n.startsWith("bruto-")), "não deve sobrar vídeo intermediário");
    return r.clipes;
  }
  return { gerar, processos, leitores };
}

function decodificar(arquivo) {
  const r = spawnSync(ffmpeg, ["-v", "error", "-threads", "1", "-i", arquivo, "-threads", "1", "-f", "framemd5", "-"], { encoding: "utf8" });
  assert.equal(r.status, 0, r.stderr);
  return {
    texto: r.stdout,
    frames: r.stdout.split("\n").filter((l) => /^\s*0,/.test(l)),
  };
}

for (const [altura, fps] of [[720, 30], [1080, 60]]) {
  test(`MP4 ${altura}p/${fps} fps é entregue em uma codificação`, { timeout: 30000 }, async (t) => {
    const a = ambiente(t), entregues = [];
    const [c] = await a.gerar({ alturaVideo: altura, fpsVideo: fps, presetMp4Direto: fps === 60 ? "superfast" : "veryfast" }, lances(), (c) => entregues.push(c));
    assert.ok(c.video, c.erro);
    assert.equal(c.indice, 7);
    assert.equal(entregues.length, 1);
    assert.equal(c.qualidadeVideo.altura, altura);
    assert.equal(c.qualidadeVideo.crf, 20);
    assert.ok(c.qualidadeVideo.tamanho <= 9.5 * 1024 * 1024);
    assert.equal(a.processos.length, 1);
    assert.ok(a.processos[0].args.includes(fps === 60 ? "superfast" : "veryfast"));
    assert.ok(a.processos[0].args.includes("+faststart"));
    const d = decodificar(c.video);
    assert.match(d.texto, new RegExp(`#dimensions 0: ${Math.round(altura * 16 / 9)}x${altura}`));
    assert.match(d.texto, new RegExp(`#tb 0: 1/${fps}`));
    assert.equal(d.frames.length, Math.floor(0.4 * fps) + 1);
    const conteudo = fs.readFileSync(c.video);
    assert.ok(conteudo.indexOf(Buffer.from("moov")) < conteudo.indexOf(Buffer.from("mdat")), "metadados devem anteceder o vídeo para streaming");
  });
}

test("MP4 acima do limite refaz uma base CRF 12 antes das tentativas", { timeout: 30000 }, async (t) => {
  const a = ambiente(t, { primeiroVideoGrande: true });
  const [c] = await a.gerar();
  assert.ok(c.video, c.erro);
  assert.equal(a.processos.length, 3);
  assert.deepEqual(a.processos.map((p) => p.args[p.args.indexOf("-crf") + 1]), ["20", "12", "20"]);
  assert.equal(decodificar(c.video).frames.length, 13);
});

test("MP4 é limitado ao fim da gravação", { timeout: 30000 }, async (t) => {
  const a = ambiente(t);
  const [c] = await a.gerar({ videoSegundosDepoisDoGol: 20 });
  assert.ok(c.video, c.erro);
  assert.equal(decodificar(c.video).frames.length, 91);
  assert.equal(a.processos.length, 1);
});

test("GIF desenha apenas sua janela, mesmo com MP4 configurado mais longo", { timeout: 30000 }, async (t) => {
  const a = ambiente(t);
  const [c] = await a.gerar({ formatoGol: "gif", videoSegundosDepoisDoGol: 2 });
  assert.ok(c.gif, c.erro);
  assert.equal(c.video, undefined);
  const frames = a.leitores.filter((l) => l.largura > 2).flatMap((l) => l.frames);
  assert.equal(Math.max(...frames), 12);
  assert.ok(decodificar(c.gif).frames.length > 0);
});

test("gif+mp4 conserva as duas janelas e entrega ambos os arquivos", { timeout: 30000 }, async (t) => {
  const a = ambiente(t);
  const [c] = await a.gerar({ formatoGol: "gif+mp4" });
  assert.ok(c.gif, c.erro);
  assert.ok(c.video, c.erro);
  const frames = a.leitores.filter((l) => l.largura > 2).flatMap((l) => l.frames);
  assert.equal(Math.max(...frames), 24);
  assert.equal(decodificar(c.video).frames.length, 13);
  assert.ok(decodificar(c.gif).frames.length > 0);
});

test("pedido !gif funciona sem gifsicle usando apenas FFmpeg", { timeout: 30000 }, async (t) => {
  const a = ambiente(t, { semGifsicle: true });
  const [c] = await a.gerar({}, lances("gif"));
  assert.ok(c.gif, c.erro);
  assert.equal(c.video, undefined);
  assert.equal(c.qualidade.largura, 640);
  assert.ok(a.processos.every((p) => p.programa === ffmpeg));
  assert.ok(decodificar(c.gif).frames.length > 0);
});

test("GIF que não cabe usa MP4 540p sem ampliar nem prolongar a janela", { timeout: 30000 }, async (t) => {
  const a = ambiente(t, { gifGrande: true });
  const [c] = await a.gerar({ formatoGol: "gif", videoSegundosDepoisDoGol: 2 });
  assert.ok(c.video, c.erro);
  assert.equal(c.gif, undefined);
  assert.equal(c.qualidadeVideo.altura, 540);
  assert.match(c.aviso, /só o MP4/);
  const d = decodificar(c.video);
  assert.match(d.texto, /#dimensions 0: 960x540/);
  assert.equal(d.frames.length, 7);
});

test("nenhum MP4 é entregue quando todas as qualidades excedem o limite", { timeout: 30000 }, async (t) => {
  const a = ambiente(t, { todosVideosGrandes: true });
  const [c] = await a.gerar();
  assert.equal(c.video, undefined);
  assert.match(c.erro, /grande demais/);
});

test("falha no desenho é reportada e libera leitor e processo", { timeout: 10000 }, async (t) => {
  const a = ambiente(t, { falharDesenho: true });
  const [c] = await a.gerar();
  assert.equal(c.video, undefined);
  assert.match(c.erro, /falha de desenho simulada/);
});

test("binário ausente é reportado sem deixar promessa pendente", { timeout: 10000 }, async (t) => {
  const a = ambiente(t);
  const [c] = await a.gerar({ ffmpeg: path.join(os.tmpdir(), "ffmpeg-inexistente-bot-x11") });
  assert.equal(c.video, undefined);
  assert.match(c.erro, /ENOENT/);
});

test("gols desativados e momentos ausentes não iniciam codificações", async (t) => {
  const a = ambiente(t);
  assert.equal((await a.gerar({ golsAutomaticos: false })).length, 0);
  assert.equal(a.leitores.length, 0, "sem gols elegíveis, dispensa até o leitor de indexação");
  const pedidos = lances();
  pedidos.lances[0].jogo = 99;
  const [c] = await a.gerar({}, pedidos);
  assert.match(c.erro, /não achei esse momento/);
  assert.equal(a.processos.length, 0);
});

test("perfil mede uma renderização direta", async (t) => {
  const a = ambiente(t), logs = [];
  t.mock.method(console, "log", (tag, json) => logs.push([tag, json]));
  const [c] = await a.gerar({ perfil: true });
  assert.ok(c.video, c.erro);
  const registro = (tag) => JSON.parse(logs.find(([nome]) => nome === tag)[1]);
  assert.ok(registro("[perfil-replay]").mapaMs >= 0);
  const m = registro("[perfil-clipe]");
  assert.equal(m.framesEnviados, 13);
  assert.equal(m.bytesPipe, 1280 * 720 * 4 * 13);
  assert.ok(m.escritaPipeMs >= 0);
  assert.equal(m.bytesMp4, fs.statSync(c.video).size);
  assert.equal(m.tentativas, 1);
  assert.equal(m.fallbackMp4, false);
  assert.ok(m.desenhoMs > 0 && m.desenhoMs <= m.renderComEncoderMs);
  for (const etapa of ["campoMs", "placarMs", "faixaMs", "pixelsMs"]) assert.ok(m[etapa] > 0, etapa);
  assert.ok(m.campoMs + m.placarMs + m.faixaMs + m.pixelsMs <= m.desenhoMs);
  assert.ok(m.avancoCameraMs > 0 && m.fimEncoderMs > 0);
  assert.ok(m.esperaDrainMs >= 0);
  assert.ok(m.avancoCameraMs + m.desenhoMs + m.esperaDrainMs + m.fimEncoderMs <= m.renderComEncoderMs);
  assert.equal(m.conversaoMs, 0);
});

test("o worker de replay inicia sem carregar WebRTC", () => {
  const worker = require.resolve("../clipes/gerar");
  const script = `
    const Module = require("node:module");
    const carregar = Module._load;
    Module._load = function (nome, ...args) {
      if (nome.includes("node-datachannel")) throw new Error("WebRTC indisponível");
      return carregar.call(this, nome, ...args);
    };
    require(process.argv[1]);
  `;
  const r = spawnSync(process.execPath, ["-e", script, worker], { encoding: "utf8" });
  assert.equal(r.status, 0, r.stderr);
});

test("perfil registra tamanho e duração do GIF entregue", async (t) => {
  const a = ambiente(t, { semGifsicle: true }), logs = [];
  t.mock.method(console, "log", (tag, json) => logs.push([tag, json]));
  const [c] = await a.gerar({ formatoGol: "gif", perfil: true });
  const m = JSON.parse(logs.find(([tag]) => tag === "[perfil-clipe]")[1]);
  assert.equal(m.tentativasGif.length, m.tentativas);
  const ultima = m.tentativasGif.at(-1);
  assert.equal(ultima.motor, "ffmpeg");
  assert.equal(ultima.bytes, fs.statSync(c.gif).size);
  assert.ok(ultima.coube && ultima.bytes <= ultima.limiteBytes);
  assert.ok(ultima.duracaoMs > 0 && ultima.duracaoMs <= m.conversaoMs);
});

test("GIF pode começar em perda 90", async (t) => {
  let bin;
  try { bin = (await import("gifsicle")).default; } catch { /* opcional */ }
  if (!bin || !fs.existsSync(bin)) return t.skip("gifsicle indisponível");
  const a = ambiente(t);
  const [c] = await a.gerar({ formatoGol: "gif", perdaInicialGif: 90 });
  assert.ok(c.gif, c.erro);
  assert.equal(c.qualidade.perda, 90);
  assert.deepEqual(a.processos.filter((p) => p.programa === bin)
    .map((p) => p.args.find((arg) => arg.startsWith("--lossy="))), ["--lossy=90"]);
});
