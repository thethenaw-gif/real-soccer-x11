// Gera os GIFs dos lances de uma rec (.hbr2).
// Roda num processo separado (o bot chama com fork), porque desenhar trava o processo por alguns segundos.
//
// Entrada: a rec + o lances.json que a sala manda junto (gols com autor e os pedidos de !gif).
// Sem lances.json (rec antiga ou de outra sala): acha os gols sozinho pela mudança de placar.
const fs = require("fs");
const os = require("os");
const path = require("path");
const { spawn } = require("child_process");
const { performance } = require("perf_hooks");
const { once } = require("events");
const R = require("./renderizador");
const { garantirTexturas } = require("./recursos");

// O jogo roda a 60 quadros por segundo. O vídeo base sai a 60 quando vai ter MP4 (fica igual ao jogo)
// e a 30 quando é só GIF (o GIF usa 25 no máximo; desenhar 60 seria trabalho à toa).

// Do melhor para o pior: usa o primeiro que couber no limite do Discord.
// Com o gifsicle (compressão "lossy", que tira detalhes que o olho quase não vê), cabe bem mais.
const QUALIDADES_GIFSICLE = [
  { largura: 960, fps: 25, perda: 60 },
  { largura: 960, fps: 25, perda: 90 },
  { largura: 960, fps: 20, perda: 90 },
  { largura: 800, fps: 20, perda: 100 },
  { largura: 640, fps: 20, perda: 100 },
  { largura: 640, fps: 15, perda: 120 },
  { largura: 480, fps: 15, perda: 120 },
];
// MP4: do mais nítido para o mais leve. O vídeo é desenhado em 1080p (Full HD); se mesmo comprimindo mais
// não couber no limite, cai para 720p. crf = compressão do H.264 (menor = mais qualidade e mais pesado).
const QUALIDADES_MP4 = [
  { altura: 1080, crf: 20 },
  { altura: 1080, crf: 23 },
  { altura: 1080, crf: 26 },
  { altura: 720, crf: 20 },
  { altura: 720, crf: 23 },
  { altura: 720, crf: 26 },
  { altura: 720, crf: 30 },
];
const QUALIDADES = [            // sem o gifsicle instalado
  { largura: 640, fps: 20, cores: 128 },
  { largura: 640, fps: 15, cores: 96 },
  { largura: 560, fps: 15, cores: 64 },
  { largura: 480, fps: 15, cores: 64 },
  { largura: 480, fps: 12, cores: 48 },
  { largura: 400, fps: 12, cores: 48 },
];

function acharFfmpeg(config) {
  if (config.ffmpeg) return config.ffmpeg;
  try { return require("ffmpeg-static"); } catch (e) { return "ffmpeg"; }   // o do sistema (apt install ffmpeg)
}

// Roda um programa (ffmpeg ou gifsicle). entrada: função que escreve no stdin dele (opcional)
function executar(programa, args, entrada) {
  return new Promise((ok, falha) => {
    const p = spawn(programa, args, { stdio: [entrada ? "pipe" : "ignore", "ignore", "pipe"] });
    let erro = "";
    p.stderr.on("data", (d) => { erro += d; });
    p.on("error", falha);
    p.on("close", (c) => (c === 0 ? ok() : falha(new Error(path.basename(programa) + ": " + (erro.trim() || "código " + c)))));
    if (entrada) Promise.resolve().then(() => entrada(p.stdin)).catch((e) => {
      p.stdin.destroy();
      p.kill();
      falha(e);
    });
  });
}

const rodar = (ffmpeg, args, entrada) => executar(ffmpeg, ["-y", "-loglevel", "error", ...args], entrada);

// Passa pela rec toda (rápido, sem desenhar) e anota onde cada tempo/jogo está, e os gols
function mapear(bytes, opcoes) {
  const r = R.abrir(bytes, { ...opcoes, largura: 2, altura: 2 });
  const amostras = [];                // { frame, jogo, tempo }
  const gols = [];                    // { frame, jogo, time }
  let placar = null, jogo = 0;
  const fins = {};                    // jogo -> placar no fim daquele tempo
  for (let f = 0; f <= r.totalFrames; f += 6) {
    r.irPara(f);
    const gs = r.leitor.state.gameState;
    if (!gs) { placar = null; continue; }
    if (r.jogo !== jogo) { jogo = r.jogo; placar = null; }
    amostras.push({ frame: f, jogo, tempo: gs.timeElapsed });
    if (placar) {
      if (gs.redScore > placar[0]) gols.push({ frame: f, jogo, time: 1 });
      if (gs.blueScore > placar[1]) gols.push({ frame: f, jogo, time: 2 });
    }
    placar = [gs.redScore, gs.blueScore];
    fins[jogo] = placar;
  }
  r.fechar();
  // Placar de antes de cada tempo, pela cor do tempo: no intervalo a sala troca os times de cor
  const bases = { 1: [0, 0] };
  for (let j = 2; j <= jogo; j++) {
    const b = bases[j - 1], f = fins[j - 1] || [0, 0];
    bases[j] = [b[1] + f[1], b[0] + f[0]];
  }
  return { amostras, gols, bases, total: r.totalFrames };
}

// Primeiro frame do tempo "jogo" em que o relógio chegou em "tempo". null se a rec não tem esse momento
// (num pedaço de rec que começa no meio do tempo, os momentos de antes não estão nele).
function frameDoTempo(mapa, jogo, tempo) {
  const a = mapa.amostras.find((x) => x.jogo === jogo && x.tempo >= tempo - 0.05);
  return a && a.tempo - tempo <= 0.5 ? a.frame : null;
}

// Sem qualidadeFinal, grava uma base de alta qualidade para as conversões.
// Com qualidadeFinal, codifica diretamente o MP4 de entrega.
// gol (opcional): { info, frame } = a faixa de GOL aparece a partir desse frame
// mapa (opcional): o de mapear(), para o placar do vídeo somar os tempos da partida
async function gravarVideo(bytes, de, ate, opcoes, saida, fps, gol, mapa, qualidadeFinal = null, perfil = null) {
  const passo = 60 / fps;
  const ini = Math.max(0, de - 60);   // um segundo antes, para a câmera e o "Red Scores!" já estarem certos
  // As amostras já estão em ordem de frame. Reutiliza o índice para cada lance.
  let lo = 0, hi = mapa?.amostras.length || 0;
  while (lo < hi) {
    const meio = Math.floor((lo + hi) / 2);
    if (mapa.amostras[meio].frame < ini) lo = meio + 1;
    else hi = meio;
  }
  const amostra = mapa?.amostras[lo];
  const r = R.abrir(bytes, mapa ? { ...opcoes, bases: mapa.bases, jogoInicial: amostra ? amostra.jogo : 1 } : opcoes);
  try {
    r.irPara(ini);
    r.centralizar();
    for (let f = ini + 1; f < de; f++) { r.irPara(f); r.moverCamera(); if (f % passo === 0) r.desenhar(1 / fps); }
    let fimEntrada;
    const { width: w, height: h } = r.canvas;
    await rodar(opcoes.ffmpegBin, ["-f", "rawvideo", "-pix_fmt", "rgba", "-s", `${w}x${h}`, "-r", String(fps), "-i", "-",
      "-c:v", "libx264", "-preset", qualidadeFinal ? opcoes.presetMp4Direto : "veryfast", "-crf", String(qualidadeFinal ? qualidadeFinal.crf : 12),
      "-pix_fmt", "yuv420p", ...(qualidadeFinal ? ["-movflags", "+faststart"] : []), saida], async (stdin) => {
      stdin.on("error", () => {});
      for (let f = de; f <= ate; f++) {
        const inicioAvanco = perfil && performance.now();
        r.irPara(f);
        r.moverCamera();
        if (perfil) perfil.avancoCameraMs += performance.now() - inicioAvanco;
        if ((f - de) % passo) continue;
        const inicioDesenho = perfil && performance.now();
        const canvas = r.desenhar(1 / fps, gol ? { info: gol.info, t: (f - gol.frame) / 60 } : null, perfil);
        const inicioPixels = perfil && performance.now();
        const quadro = canvas.data();
        if (perfil) {
          const fim = performance.now();
          perfil.pixelsMs += fim - inicioPixels;
          perfil.desenhoMs += fim - inicioDesenho;
          perfil.framesEnviados++;
        }
        const inicioEscrita = perfil && performance.now();
        const aceito = stdin.write(quadro);
        if (perfil) {
          perfil.escritaPipeMs += performance.now() - inicioEscrita;
          perfil.bytesPipe += quadro.byteLength;
        }
        if (!aceito) {
          const inicioEspera = perfil && performance.now();
          await once(stdin, "drain");
          if (perfil) perfil.esperaDrainMs += performance.now() - inicioEspera;
        }
      }
      if (perfil) fimEntrada = performance.now();
      stdin.end();
    });
    if (perfil) perfil.fimEncoderMs += performance.now() - fimEntrada;
  } finally {
    r.fechar();
  }
}

let gifsicle;                  // caminho do programa gifsicle (pacote "gifsicle"), ou null se não tiver
async function acharGifsicle() {
  if (gifsicle !== undefined) return gifsicle;
  try { gifsicle = (await import("gifsicle")).default; } catch (e) { gifsicle = null; }
  if (gifsicle && !fs.existsSync(gifsicle)) gifsicle = null;
  return gifsicle;
}

const filtroGif = (largura, fps, cores) => `fps=${fps},scale=${largura}:-1:flags=lanczos,split[a][b];` +
  `[a]palettegen=max_colors=${cores}:stats_mode=full[p];[b][p]paletteuse=dither=none:diff_mode=rectangle`;

// corte: ["-ss", início, "-t", duração] (em segundos) para usar só um pedaço do vídeo base
async function virarGif(video, saida, limite, ffmpegBin, corte, perfil, perdaInicial) {
  const gs = await acharGifsicle();
  if (gs) {
    const base = saida.replace(/\.gif$/, "-base.gif");
    let feito = "";
    try {
      for (const q of QUALIDADES_GIFSICLE) {
        if (q.perda < perdaInicial) continue;
        const inicio = perfil && performance.now();
        if (perfil) perfil.tentativas++;
        const chave = `${q.largura}/${q.fps}`;
        if (chave !== feito) { await rodar(ffmpegBin, [...corte, "-i", video, "-vf", filtroGif(q.largura, q.fps, 256), "-loop", "0", base]); feito = chave; }
        const fimBase = perfil && performance.now();
        await executar(gs, ["-O2", `--lossy=${q.perda}`, "-o", saida, base]);
        const tamanho = fs.statSync(saida).size;
        if (perfil) perfil.tentativasGif.push({ motor: "gifsicle", ...q, bytes: tamanho, limiteBytes: limite,
          baseMs: fimBase - inicio, duracaoMs: performance.now() - inicio, coube: tamanho <= limite });
        if (tamanho <= limite) return { tamanho, ...q };
      }
    } catch (e) {
      console.warn("[clipes] gifsicle falhou, usando só o ffmpeg:", e.message);
    } finally {
      fs.rmSync(base, { force: true });
    }
  }
  for (const q of QUALIDADES) {
    const inicio = perfil && performance.now();
    if (perfil) perfil.tentativas++;
    await rodar(ffmpegBin, [...corte, "-i", video, "-vf", filtroGif(q.largura, q.fps, q.cores), "-loop", "0", saida]);
    const tamanho = fs.statSync(saida).size;
    if (perfil) perfil.tentativasGif.push({ motor: "ffmpeg", ...q, bytes: tamanho, limiteBytes: limite,
      duracaoMs: performance.now() - inicio, coube: tamanho <= limite });
    if (tamanho <= limite) return { tamanho, ...q };
  }
  return null;                        // nem o menor coube
}

// MP4 final: tenta do mais nítido para o mais leve até caber no limite. alturaBase = altura do vídeo desenhado.
async function virarMp4(video, saida, limite, ffmpegBin, corte, alturaBase, perfil) {
  const qualidades = QUALIDADES_MP4.filter((q) => q.altura <= alturaBase);
  // A base de um GIF tem 540p: o fallback não deve tentar ampliar para 720p.
  if (!qualidades.length) qualidades.push(...[20, 23, 26, 30].map((crf) => ({ altura: alturaBase, crf })));
  for (const q of qualidades) {
    if (perfil) perfil.tentativas++;
    const escala = q.altura < alturaBase ? ["-vf", `scale=-2:${q.altura}:flags=lanczos`] : [];
    await rodar(ffmpegBin, [...corte, "-i", video, ...escala, "-c:v", "libx264", "-preset", "veryfast", "-crf", String(q.crf),
      "-pix_fmt", "yuv420p", "-movflags", "+faststart", saida]);
    const tamanho = fs.statSync(saida).size;
    if (tamanho <= limite) return { tamanho, ...q };
  }
  return null;
}

// lances: o conteúdo do lances.json (ou null). config: a parte "gifs" do config.json do bot.
// aoFicarPronto (opcional): chamado com cada lance assim que ele fica pronto (o bot já posta, sem esperar os outros)
async function gerarClipes(bytes, lances, config = {}, aoFicarPronto = null) {
  const medir = config.perfil === true;
  const lista = Array.isArray(lances?.lances) ? lances.lances : null;
  // Sem metadados, apenas os gols automáticos podem produzir clipes.
  const elegiveis = config.golsAutomaticos === false ? (lista || []).filter((l) => l.tipo !== "gol") : lista;
  if (elegiveis?.length === 0) {
    return { pasta: fs.mkdtempSync(path.join(os.tmpdir(), "clipes-")), clipes: [] };
  }
  const limite = (config.limiteMB || 9.5) * 1024 * 1024;
  const opcoes = {
    largura: 960, altura: 540, zoom: config.zoom || 1,
    marca: config.marcaDagua || "", ffmpegBin: acharFfmpeg(config),
    placar: config.estiloPlacar === "simples" ? "simples" : "novo",       // "simples" = a barrinha antiga, no canto
    placarTamanho: Math.min(0.6, Math.max(0.1, Number(config.tamanhoPlacar) || 0.2)),
    faixaTamanho: Math.min(2, Math.max(0.5, Number(config.tamanhoFaixa) || 1)),
    faixaTema: config.corFaixa === "escuro" ? "escuro" : "claro",
    texturas: await R.carregarTexturas(await garantirTexturas()),
  };
  // Tempo mostrado antes/depois do gol: o GIF é mais curto (limite de 10 MB); o MP4 é leve e pode ser mais longo
  const antesGol = config.segundosAntesDoGol ?? 6, depoisGol = config.segundosDepoisDoGol ?? 3;
  const videoAntesGol = config.videoSegundosAntesDoGol ?? 8, videoDepoisGol = config.videoSegundosDepoisDoGol ?? 7;
  // Altura em que o MP4 é desenhado (1080 = Full HD; 720 deixa mais leve para a máquina). O GIF usa 540.
  const alturaVideo = [720, 1080].includes(config.alturaVideo) ? config.alturaVideo : 1080;
  const perdaInicialGif = config.perdaInicialGif === 90 ? 90 : 60;
  const presetMp4Direto = config.presetMp4Direto === "superfast" ? "superfast" : "veryfast";
  const opcoesVideo = { ...opcoes, presetMp4Direto, altura: alturaVideo, largura: Math.round(alturaVideo * 16 / 9),
    zoom: opcoes.zoom * alturaVideo / 540 };          // mesmo pedaço do campo, só que com mais pixels
  const inicioMapa = medir && performance.now();
  const mapa = mapear(bytes, opcoes);

  if (medir) console.log("[perfil-replay]", JSON.stringify({ framesReplay: mapa.total, mapaMs: performance.now() - inicioMapa }));

  // Lista de clipes: o que a sala mandou, ou os gols achados na rec
  let pedidos;
  if (elegiveis) {
    pedidos = elegiveis.map((l) => {
      const pelo = frameDoTempo(mapa, l.jogo, l.tempo);
      const frame = l.tipo === "gol" && pelo != null
        ? (mapa.gols.find((g) => g.jogo === l.jogo && Math.abs(pelo - g.frame) < 120) || {}).frame ?? pelo
        : pelo;
      const antes = l.tipo === "gol" ? antesGol : (lances.gifAntes || 8), depois = l.tipo === "gol" ? depoisGol : 1;
      const vAntes = l.tipo === "gol" ? videoAntesGol : antes, vDepois = l.tipo === "gol" ? videoDepoisGol : depois;
      return { ...l, frame, antes, depois, vAntes, vDepois };
    });
  } else {
    pedidos = mapa.gols.map((g) => ({ tipo: "gol", jogo: g.jogo, time: g.time, frame: g.frame, antes: antesGol, depois: depoisGol,
      vAntes: videoAntesGol, vDepois: videoDepoisGol }));
  }

  const pasta = fs.mkdtempSync(path.join(os.tmpdir(), "clipes-"));
  const prontos = [];
  const entregar = (c) => { prontos.push(c); if (aoFicarPronto) aoFicarPronto(c); };
  for (let i = 0; i < pedidos.length; i++) {
    const p = pedidos[i];
    if (p.frame == null) { entregar({ ...p, erro: NAO_ACHEI }); continue; }
    const janela = (antes, depois) => [Math.max(0, p.frame - Math.round(antes * 60)), Math.min(mapa.total, p.frame + Math.round(depois * 60))];
    // Formato de cada tipo de lance: gol = só MP4 e !gif = só GIF (padrão). "formato" vale para os dois, se usado.
    const formato = (p.tipo === "gol" ? config.formatoGol : config.formatoGif) || config.formato || (p.tipo === "gol" ? "mp4" : "gif");
    const jGif = janela(p.antes, p.depois), jVideo = janela(p.vAntes ?? p.antes, p.vDepois ?? p.depois);
    // O vídeo base cobre o GIF e o MP4; cada um usa o seu pedaço
    const de = formato === "gif" ? jGif[0] : formato === "mp4" ? jVideo[0] : Math.min(jGif[0], jVideo[0]);
    const ate = formato === "gif" ? jGif[1] : formato === "mp4" ? jVideo[1] : Math.max(jGif[1], jVideo[1]);
    const corte = (j) => ["-ss", ((j[0] - de) / 60).toFixed(3), "-t", ((j[1] - j[0]) / 60 + 0.001).toFixed(3)];
    const video = path.join(pasta, `lance-${i + 1}.mp4`), gif = path.join(pasta, `lance-${i + 1}.gif`);
    const bruto = path.join(pasta, `bruto-${i + 1}.mp4`);
    const perfil = medir ? { formato, presetMp4Direto: formato === "mp4" ? presetMp4Direto : null, escritaPipeMs: 0, bytesPipe: 0, indice: p.indice ?? i, framesEnviados: 0, tentativas: 0, fallbackMp4: false,
      avancoCameraMs: 0, esperaDrainMs: 0, fimEncoderMs: 0, tentativasGif: [],
      campoMs: 0, placarMs: 0, faixaMs: 0, pixelsMs: 0, desenhoMs: 0, renderComEncoderMs: 0, conversaoMs: 0, bytesGif: 0, bytesMp4: 0, sucesso: false } : null;
    try {
      const fps = formato === "gif" ? 30 : (config.fpsVideo === 30 ? 30 : 60);
      const gol = p.tipo === "gol" && config.animacaoGol !== false ? { info: p, frame: p.frame } : null;
      const comVideo = formato !== "gif";
      let inicio = medir && performance.now();
      let q = null, qv = null;
      if (formato === "mp4") {
        const qualidade = QUALIDADES_MP4.find((q) => q.altura <= alturaVideo);
        await gravarVideo(bytes, de, ate, opcoesVideo, video, fps, gol, mapa, qualidade, perfil);
        if (perfil) {
          perfil.renderComEncoderMs += performance.now() - inicio;
          perfil.tentativas++;
        }
        const tamanho = fs.statSync(video).size;
        if (tamanho <= limite) qv = { tamanho, ...qualidade };
      }
      if (!qv) {
        if (perfil) perfil.fallbackMp4 = formato === "mp4";
        inicio = medir && performance.now();
        // Um MP4 que não coube precisa da base de alta qualidade para as novas tentativas.
        // GIF e gif+mp4 continuam compartilhando essa base.
        await gravarVideo(bytes, de, ate, comVideo ? opcoesVideo : opcoes, bruto, fps, gol, mapa, null, perfil);
        if (perfil) {
          perfil.renderComEncoderMs += performance.now() - inicio;
          inicio = performance.now();
        }
        q = formato === "mp4" ? null : await virarGif(bruto, gif, limite, opcoes.ffmpegBin, corte(jGif), perfil, perdaInicialGif);
        if (comVideo || !q) {
          qv = await virarMp4(bruto, video, limite, opcoes.ffmpegBin, corte(comVideo ? jVideo : jGif), comVideo ? alturaVideo : opcoes.altura, perfil);
        }
      }
      if (perfil) {
        if (q || formato !== "mp4" || perfil.fallbackMp4) perfil.conversaoMs = performance.now() - inicio;
        perfil.bytesGif = q?.tamanho || 0;
        perfil.bytesMp4 = qv?.tamanho || 0;
        perfil.sucesso = !!(q || qv);
      }
      const temVideo = !!qv;
      const pronto = { ...p, qualidade: q, qualidadeVideo: qv };
      if (q) pronto.gif = gif;
      if (temVideo) pronto.video = video;
      if (!q && formato !== "mp4") pronto.aviso = "o GIF passou do limite do Discord; foi só o MP4";
      if (!pronto.gif && !pronto.video) pronto.erro = "o lance ficou grande demais para o Discord";
      entregar(pronto);
    } catch (e) {
      entregar({ ...p, erro: e.message });
    } finally {
      if (perfil) console.log("[perfil-clipe]", JSON.stringify(perfil));
      fs.rmSync(bruto, { force: true });
    }
  }
  return { pasta, clipes: prontos };
}

const NAO_ACHEI = "não achei esse momento na rec";

// Pedaços de rec (a sala manda um a cada gol). m = { pecas: [{ arq, jogoInicial }] em ordem, lances (só os que
// é para fazer), gifAntes, juntarEm (onde salvar o replay inteiro, ou null), config }.
// jogoInicial = em que tempo da partida (1 ou 2) o pedaço começa: o lance "jogo 2" vira o "jogo 1" de um pedaço
// que começa no 2º tempo.
async function gerarDePedacos(m) {
  const { juntar } = require("./juntar");
  const bytes = m.pecas.map((p) => new Uint8Array(fs.readFileSync(p.arq)));
  const j = juntar(bytes);
  const junto = j.ok && m.juntarEm ? (fs.writeFileSync(m.juntarEm, j.bytes), m.juntarEm) : null;
  const ajustar = (lances, ji) => ({ tipo: "lances-x11", gifAntes: m.gifAntes,
    lances: lances.map((l) => ({ ...l, jogo: l.jogo - ((ji || 1) - 1) })) });
  const saida = { junto, juntou: j.ok, motivo: j.motivo || null, pastas: [], clipes: [] };
  if (!m.lances.length) return saida;
  if (j.ok) {                                  // o normal: tudo emendado, cada lance com o "antes" completo
    const r = await gerarClipes(j.bytes, ajustar(m.lances, m.pecas[0].jogoInicial), m.config);
    saida.pastas.push(r.pasta);
    saida.clipes = r.clipes;
    return saida;
  }
  // A emenda não bateu: faz cada lance a partir do pedaço que tem ele (do último para o primeiro)
  let falta = m.lances;
  for (let i = bytes.length - 1; i >= 0 && falta.length; i--) {
    const r = await gerarClipes(bytes[i], ajustar(falta, m.pecas[i].jogoInicial), m.config);
    saida.pastas.push(r.pasta);
    const achados = r.clipes.filter((c) => c.erro !== NAO_ACHEI);
    saida.clipes.push(...achados);
    falta = falta.filter((l) => !achados.some((c) => c.indice === l.indice));
  }
  saida.clipes.push(...falta.map((l) => ({ ...l, erro: NAO_ACHEI })));
  return saida;
}

module.exports = { gerarClipes, gerarDePedacos };

// Rodando como processo filho do bot: recebe { rec, lances, config } (rec inteira) ou { pecas, ... } (pedaços)
if (require.main === module) {
  process.on("message", async (m) => {
    try {
      // Rec inteira: manda cada lance para o bot assim que fica pronto (ele posta na hora)
      const r = m.pecas ? await gerarDePedacos(m)
        : await gerarClipes(new Uint8Array(fs.readFileSync(m.rec)), m.lances, m.config, (c) => process.send({ clipe: c }));
      process.send({ ok: true, ...r });
    } catch (e) {
      process.send({ ok: false, erro: e.stack || e.message });
    }
    process.exit(0);
  });
}
